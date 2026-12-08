import assert from "node:assert/strict";
import {beforeEach, test} from "node:test";
import {constrainCircle, isSupportedStaticImage, toCircle, toRecord} from "../scripts/mask-geometry.mjs";
import {drawCrop} from "../scripts/mask-renderer.mjs";
import {MODULE_ID, validateMask} from "../scripts/mask-store.mjs";

const sourcePath = "portraits/Case%20Sensitive%20%D0%9B.png?rev=2";
const original = {src: sourcePath, centerX: 0.75, centerY: 0.4, radius: 0.2, imageWidth: 400, imageHeight: 200};
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+abroAAAAASUVORK5CYII=", "base64");

function element(properties = {}) {
  const handlers = new Map();
  return Object.assign({
    value: "",
    disabled: false,
    addEventListener(type, handler) { handlers.set(type, handler); },
    fire(type, event = {}) { handlers.get(type)?.({currentTarget: this, preventDefault() {}, ...event}); }
  }, properties);
}

function canvas() {
  const operations = [];
  const methods = ["clearRect", "drawImage", "beginPath", "rect", "ellipse", "moveTo", "lineTo",
    "closePath", "fill", "stroke", "arc", "clip", "getImageData"];
  const context = Object.fromEntries(methods.map(name => [name, (...args) => operations.push([name, ...args])]));
  return element({
    operations,
    getContext: () => context,
    getBoundingClientRect: () => ({left: 0, top: 0, width: 400, height: 200}),
    setPointerCapture() {}
  });
}

function view(path) {
  const fields = {
    '[name="shape"]': element({value: "circle"}),
    "file-picker": element({value: path, ownerDocument: {baseURI: "https://foundry.example/table/game"}}),
    ".mask-border-value": element(),
    ".mask-source": canvas(),
    ".mask-preview": canvas(),
    ".mask-workspace": element({hidden: true}),
    ".mask-current-source": element(),
    ".mask-status": element({classList: {toggle() {}}})
  };
  for (const name of ["centerX", "centerY", "radius", "radiusSlider", "borderEnabled", "borderColor", "borderWidth"]) fields['[name="' + name + '"]'] = element({name});
  for (const action of ["load", "reset", "remove", "save", "cancel"]) fields['[data-action="' + action + '"]'] = element();
  return {querySelector(selector) {
    assert.ok(Object.hasOwn(fields, selector), selector);
    return fields[selector];
  }};
}

// Model the Foundry view and its lifecycle. Use the module's real hooks and mask store.
const hooks = new Map();
globalThis.Hooks = {once: (name, callback) => hooks.set(name, callback), on() {}, callAll() {}};
globalThis.foundry = {applications: {api: {
  ApplicationV2: class {
    async render(options) {
      try {
        this._canRender();
      } catch (error) {
        this.warning = error.message;
        return this;
      }
      this.parts = {body: view((await this._prepareContext(options)).src)};
      this.element = {
        ownerDocument: {documentElement: {clientHeight: 950}},
        getBoundingClientRect: () => ({bottom: 550})
      };
      this.rendered = true;
      this._onRender({}, {isFirstRender: true});
      return this;
    }
    async close() {
      await this._preClose();
      this.rendered = false;
      this._onClose();
      return this;
    }
    _prepareContext() {}
    _onRender() {}
    _preClose() {}
    _onClose() {}
    setPosition() {}
  },
  HandlebarsApplicationMixin: base => base
}}};
const opener = {isConnected: true, focus() { this.didFocus = true; }};
globalThis.document = {activeElement: opener};
globalThis.createImageBitmap = () => Promise.reject(new Error("Unexpected decode"));

await import("../scripts/main.js");

let stored;
let menus;
let writeAttempts;
let rejectWrite;
let api;
let notifications;
beforeEach(() => {
  stored = {version: 1, masks: [{...original}]};
  menus = [];
  writeAttempts = 0;
  rejectWrite = false;
  notifications = [];
  globalThis.ui = {notifications: {success: message => notifications.push(message)}};
  opener.didFocus = false;
  globalThis.game = {
    ready: false,
    user: null,
    i18n: {localize: key => key},
    modules: new Map([[MODULE_ID, {}]]),
    settings: {
      register() {},
      registerMenu: (...args) => menus.push(args),
      get: () => stored,
      async set(_module, _key, value) {
        writeAttempts++;
        if (rejectWrite) throw new Error("Offline");
        stored = value;
      }
    }
  };
  hooks.get("init")();
  api = game.modules.get(MODULE_ID).api;
});

function startWorld(isGM) {
  game.user = {isGM};
  hooks.get("setup")();
  game.ready = true;
  hooks.get("ready")();
}

function mockImage(t, decode = () => ({width: 400, height: 200, close() {}})) {
  t.mock.method(globalThis, "fetch", async path => {
    assert.equal(path, sourcePath);
    return {ok: true, blob: async () => new Blob([png])};
  });
  t.mock.method(globalThis, "createImageBitmap", decode);
}

async function openImage(options) {
  const editor = await api.openEditor("", options);
  const field = editor.parts.body.querySelector("file-picker");
  field.value = sourcePath;
  field.fire("input");
  await editor.loadImage();
  return editor;
}

function runAction(editor, action) {
  return editor.constructor.DEFAULT_OPTIONS.actions[action].call(editor);
}

function numeric(editor, name, value) {
  const input = editor.parts.body.querySelector('[name="' + name + '"]');
  input.valueAsNumber = value;
  input.fire("input");
  input.fire("blur");
  return input.value;
}

test("the editor entry points require a ready GM world", async () => {
  assert.equal(await api.openEditor(), null);
  assert.equal(menus.length, 0);
  startWorld(false);
  assert.equal(await api.openEditor(), null);
  assert.equal(menus.length, 0);
  startWorld(true);
  const [[namespace, key, menu]] = menus;
  assert.deepEqual([namespace, key, menu.restricted], [MODULE_ID, "portraitEditor", true]);
  assert.ok((await api.openEditor()) instanceof menu.type);
});

test("loading an image refits the editor only if its content extends below the viewport", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await api.openEditor();
  const body = editor.parts.body;
  const workspace = body.querySelector(".mask-workspace");
  const selector = body.querySelector('[name="shape"]');
  const status = body.querySelector(".mask-status");
  assert.equal(selector.disabled, true);
  let loadedBottom = 980;
  t.mock.method(editor.element, "getBoundingClientRect", () => ({bottom: workspace.hidden ? 550 : loadedBottom}));
  const fit = t.mock.method(editor, "setPosition", () => {
    assert.equal(status.textContent, "DTM.Ready");
    loadedBottom = 950;
  });

  body.querySelector("file-picker").value = sourcePath;
  const loading = editor.loadImage();
  assert.equal(selector.disabled, true);
  await loading;
  assert.equal(selector.disabled, false);
  assert.equal(fit.mock.callCount(), 1);
  await editor.loadImage();
  assert.equal(fit.mock.callCount(), 1);
  await editor.close();
});

test("loads the exact path, previews the saved crop, bounds edits, and preserves the mask on cancel", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await openImage();
  const body = editor.parts.body;
  assert.equal(body.querySelector(".mask-current-source").textContent, sourcePath);
  assert.equal(body.querySelector('[name="centerX"]').value, 75);
  assert.equal(body.querySelector('[name="radius"]').value, 20);
  const preview = body.querySelector(".mask-preview");
  assert.deepEqual(preview.operations.map(([name]) => name), ["beginPath", "arc", "clip", "drawImage", "getImageData"]);
  assert.deepEqual(preview.operations[3].slice(2), [260, 40, 80, 80, 0, 0, 80, 80]);

  assert.equal(numeric(editor, "centerY", 130), 80);
  const image = body.querySelector(".mask-source");
  image.fire("pointerdown", {button: 0, pointerId: 1, clientX: 300, clientY: 160});
  image.fire("pointermove", {pointerId: 1, clientX: -100, clientY: 10});
  image.fire("pointerup", {pointerId: 1});
  assert.equal(body.querySelector('[name="centerX"]').value, 10);
  assert.equal(body.querySelector('[name="centerY"]').value, 20);
  image.fire("pointerdown", {button: 0, pointerId: 2, clientX: 80, clientY: 40});
  image.fire("pointermove", {pointerId: 2, clientX: 60, clientY: 40});
  image.fire("pointerup", {pointerId: 2});
  assert.equal(body.querySelector('[name="radius"]').value, 10);

  await editor.close();
  assert.deepEqual(api.masks.get(sourcePath), original);
  assert.equal(writeAttempts, 0);
  assert.equal(opener.didFocus, true);
  const reopened = await openImage();
  assert.equal(reopened.parts.body.querySelector('[name="centerX"]').value, 75);
  await reopened.close();
});

test("the radius slider follows the bounded circle before blur", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await openImage();
  const body = editor.parts.body;
  assert.equal(numeric(editor, "centerX", 80.04), 80.04);

  const slider = body.querySelector('[name="radiusSlider"]');
  slider.value = slider.valueAsNumber = 50;
  slider.fire("input");
  assert.equal(slider.value, 39.92);
  assert.equal(body.querySelector('[name="radius"]').value, 39.92);
  await editor.close();
});

function selectShape(editor, shape) {
  const input = editor.parts.body.querySelector('[name="shape"]');
  input.value = shape;
  input.fire("change");
}

test("switching shapes keeps the source frame and a shape-only save survives reopening", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await openImage();
  const body = editor.parts.body;
  const selector = body.querySelector('[name="shape"]');
  const preview = body.querySelector(".mask-preview");
  assert.equal(selector.value, "circle");
  for (const shape of ["square", "hex-flat", "hex-pointy", "circle"]) {
    preview.operations.length = 0;
    selectShape(editor, shape);
    assert.equal(body.querySelector('[name="centerX"]').value, 75);
    assert.equal(body.querySelector('[name="centerY"]').value, 40);
    assert.equal(body.querySelector('[name="radius"]').value, 20);
    assert.deepEqual(preview.operations.find(([name]) => name === "drawImage").slice(2),
      [260, 40, 80, 80, 0, 0, 80, 80]);
    assert.equal(preview.operations[1][0], shape === "circle" ? "arc" : "moveTo");
  }
  await runAction(editor, "save");
  assert.equal(editor.rendered, false);
  assert.equal(writeAttempts, 0);
  assert.equal(stored.version, 1);
  const changed = await openImage();
  selectShape(changed, "hex-flat");
  await runAction(changed, "save");
  assert.equal(stored.version, 2);
  assert.deepEqual(api.masks.get(sourcePath), {...original, shape: "hex-flat"});
  const canceled = await openImage();
  assert.equal(canceled.parts.body.querySelector('[name="shape"]').value, "hex-flat");
  selectShape(canceled, "square");
  await runAction(canceled, "cancel");

  const reopened = await openImage();
  assert.equal(reopened.parts.body.querySelector('[name="shape"]').value, "hex-flat");
  assert.equal(writeAttempts, 1);
  await runAction(reopened, "remove");
  assert.equal(api.masks.get(sourcePath), null);
  assert.equal(reopened.rendered, true);
  assert.equal(reopened.parts.body.querySelector(".mask-status").textContent, "DTM.Removed");
  assert.deepEqual(notifications, ["DTM.Saved", "DTM.Saved"]);
  await reopened.loadImage();
  assert.equal(reopened.parts.body.querySelector('[name="shape"]').value, "circle");
  await reopened.close();
});

test("polygon hit tests and the pointy hexagon handle follow the outline", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await openImage();
  const body = editor.parts.body;
  const image = body.querySelector(".mask-source");

  selectShape(editor, "square");
  image.fire("pointerdown", {button: 0, pointerId: 1, clientX: 335, clientY: 115});
  image.fire("pointermove", {pointerId: 1, clientX: 325, clientY: 105});
  image.fire("pointerup", {pointerId: 1});
  assert.equal(body.querySelector('[name="centerX"]').value, 72.5);
  assert.equal(body.querySelector('[name="centerY"]').value, 35);

  image.operations.length = 0;
  selectShape(editor, "hex-pointy");
  const handleOffset = 40 * Math.sqrt(3) / 2;
  const [center, handle] = image.operations.filter(([name]) => name === "arc");
  assert.ok(Math.abs(center[1] - 290 * 1.6) < 1e-10);
  assert.ok(Math.abs(center[2] - 70 * 1.6) < 1e-10);
  assert.ok(Math.abs(handle[1] - (290 + handleOffset) * 1.6) < 1e-10);
  assert.equal(handle[2], center[2]);
  const rightEdge = image.operations.filter(([name, x]) => name === "lineTo" && Math.abs(x - handle[1]) < 1e-10);
  assert.equal(rightEdge.length, 4);
  assert.ok(rightEdge[0][2] < handle[2] && handle[2] < rightEdge[1][2]);

  image.fire("pointerdown", {button: 0, pointerId: 2, clientX: 325, clientY: 96});
  image.fire("pointermove", {pointerId: 2, clientX: 305, clientY: 76});
  image.fire("pointerup", {pointerId: 2});
  assert.equal(body.querySelector('[name="centerX"]').value, 72.5);
  assert.equal(body.querySelector('[name="centerY"]').value, 35);

  const handleX = 290 + handleOffset;
  image.fire("pointerdown", {button: 0, pointerId: 3, clientX: handleX, clientY: 70});
  image.fire("pointermove", {pointerId: 3, clientX: handleX - handleOffset / 4, clientY: 70});
  image.fire("pointerup", {pointerId: 3});
  assert.equal(body.querySelector('[name="radius"]').value, 15);
  assert.equal(body.querySelector('[name="radiusSlider"]').value, 15);
  assert.equal(body.querySelector('[name="centerX"]').value, 72.5);
  assert.equal(body.querySelector('[name="centerY"]').value, 35);

  editor.reset();
  assert.equal(body.querySelector('[name="shape"]').value, "hex-pointy");
  assert.equal(body.querySelector('[name="centerX"]').value, 50);
  assert.equal(body.querySelector('[name="centerY"]').value, 50);
  assert.equal(body.querySelector('[name="radius"]').value, 50);
  assert.equal(writeAttempts, 0);
  await editor.close();
});

test("a shape-only save makes other loaded editors stale for save and removal", async t => {
  const exact = {...original, centerX: 0.202};
  stored = {version: 1, masks: [exact]};
  startWorld(true);
  mockImage(t);
  const first = await openImage();
  const stale = await openImage();
  selectShape(first, "square");
  selectShape(stale, "hex-pointy");
  await runAction(first, "save");

  const body = stale.parts.body;
  for (const action of ["save", "remove"]) {
    await runAction(stale, action);
    assert.equal(stale.rendered, true);
    assert.equal(body.querySelector(".mask-status").textContent, "DTM.Conflict");
    assert.equal(body.querySelector('[name="shape"]').value, "hex-pointy");
  }
  assert.deepEqual(notifications, ["DTM.Saved"]);
  assert.deepEqual(api.masks.get(sourcePath), {...exact, shape: "square"});
  assert.equal(writeAttempts, 1);

  await stale.loadImage();
  assert.equal(body.querySelector('[name="shape"]').value, "square");
  await stale.close();
});

test("save and remove use the loaded image, and failed writes preserve the saved mask", async t => {
  startWorld(true);
  mockImage(t);
  const errors = t.mock.method(console, "error", () => {});
  const editor = await openImage();
  const body = editor.parts.body;
  numeric(editor, "radius", 15);

  const path = body.querySelector("file-picker");
  path.value = "portraits/Other.png";
  path.fire("input");
  assert.equal(body.querySelector('[data-action="save"]').disabled, true);
  await runAction(editor, "save");
  assert.equal(writeAttempts, 0);
  path.value = sourcePath;
  path.fire("input");

  rejectWrite = true;
  await runAction(editor, "save");
  assert.equal(editor.rendered, true);
  assert.equal(body.querySelector(".mask-status").textContent, "DTM.SaveFailed");
  assert.deepEqual(api.masks.get(sourcePath), original);
  assert.deepEqual(notifications, []);
  assert.equal(body.querySelector('[data-action="save"]').disabled, false);
  rejectWrite = false;
  await runAction(editor, "save");
  assert.equal(api.masks.get(sourcePath).radius, 0.15);

  const reopened = await openImage();
  rejectWrite = true;
  await runAction(reopened, "remove");
  assert.equal(reopened.parts.body.querySelector(".mask-status").textContent, "DTM.RemoveFailed");
  assert.equal(api.masks.get(sourcePath).radius, 0.15);
  assert.equal(errors.mock.callCount(), 2);
  rejectWrite = false;
  await runAction(reopened, "remove");
  assert.equal(api.masks.get(sourcePath), null);
  await reopened.close();
});

test("Save stays open while pending, then closes and notifies once after restoring opener focus", async t => {
  startWorld(true);
  mockImage(t);
  const pickerButton = {isConnected: true, focus: t.mock.fn()};
  const editor = await openImage({opener: pickerButton});
  const body = editor.parts.body;
  numeric(editor, "radius", 15);
  const notify = t.mock.method(ui.notifications, "success", () => {
    assert.equal(editor.rendered, false);
    assert.equal(pickerButton.focus.mock.callCount(), 1);
    assert.equal(api.masks.get(sourcePath).radius, 0.15);
  });
  const started = Promise.withResolvers();
  const release = Promise.withResolvers();
  const {set} = game.settings;
  t.mock.method(game.settings, "set", async (...args) => {
    started.resolve();
    await release.promise;
    return set(...args);
  });

  const saving = runAction(editor, "save");
  await started.promise;
  try {
    assert.equal(editor.rendered, true);
    for (const action of ["save", "remove", "cancel"]) {
      assert.equal(body.querySelector('[data-action="' + action + '"]').disabled, true);
      await runAction(editor, action);
    }
    assert.equal(editor.rendered, true);
    assert.equal(pickerButton.focus.mock.callCount(), 0);
    assert.equal(notify.mock.callCount(), 0);
    assert.deepEqual(api.masks.get(sourcePath), original);
  } finally {
    release.resolve();
    await saving;
  }
  assert.equal(editor.rendered, false);
  assert.equal(writeAttempts, 1);
  assert.deepEqual(notify.mock.calls.map(call => call.arguments), [["DTM.Saved"]]);
  const reopened = await openImage();
  assert.equal(reopened.parts.body.querySelector('[name="radius"]').value, 15);
  await reopened.close();
});

for (const firstRemoves of [false, true]) {
  const firstAction = firstRemoves ? "remove" : "save";
  const secondAction = firstRemoves ? "save" : "remove";
  test(`a queued editor ${secondAction} reports a conflict after a pending ${firstAction}`, async t => {
    startWorld(true);
    mockImage(t);
    const first = await openImage();
    const second = await openImage();
    numeric(first, "radius", 15);
    numeric(second, "radius", 10);

    const started = Promise.withResolvers();
    const release = Promise.withResolvers();
    const {set} = game.settings;
    t.mock.method(game.settings, "set", async (...args) => {
      started.resolve();
      await release.promise;
      return set(...args);
    });

    const pending = runAction(first, firstAction);
    await started.promise;
    const competing = runAction(second, secondAction);
    release.resolve();
    await Promise.all([pending, competing]);

    const body = second.parts.body;
    assert.equal(first.rendered, firstRemoves);
    assert.equal(second.rendered, true);
    assert.deepEqual(notifications, firstRemoves ? [] : ["DTM.Saved"]);
    assert.equal(body.querySelector(".mask-status").textContent, "DTM.Conflict");
    assert.equal(body.querySelector('[name="radius"]').value, 10);
    assert.deepEqual(api.masks.get(sourcePath), firstRemoves ? null : {...original, radius: 0.15});
    assert.equal(writeAttempts, 1);
    if (first.rendered) await first.close();
    await second.close();
  });
}

test("an unsupported image keeps the previous draft tied to its exact path", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await openImage();
  numeric(editor, "radius", 15);
  const body = editor.parts.body;
  const path = body.querySelector("file-picker");
  path.value = "portraits/Animated.png";
  t.mock.method(globalThis, "fetch", async () => ({ok: true, blob: async () => new Blob(["GIF89a"])}));
  await editor.loadImage();
  assert.equal(body.querySelector(".mask-status").textContent, "DTM.Unsupported");
  assert.equal(body.querySelector(".mask-current-source").textContent, sourcePath);
  assert.equal(body.querySelector('[name="radius"]').value, 15);
  await editor.persist(true);
  assert.equal(writeAttempts, 0);
  assert.deepEqual(api.masks.get(sourcePath), original);
  await editor.close();
});

test("closing during decode disposes the late image without changing the saved mask", async t => {
  startWorld(true);
  const decoded = Promise.withResolvers();
  const decoding = Promise.withResolvers();
  mockImage(t, () => {
    decoding.resolve();
    return decoded.promise;
  });
  const editor = await api.openEditor();
  editor.parts.body.querySelector("file-picker").value = sourcePath;
  const loading = editor.loadImage();
  await decoding.promise;
  await editor.close();
  let disposed = false;
  decoded.resolve({width: 400, height: 200, close() { disposed = true; }});
  await loading;
  assert.equal(disposed, true);
  assert.equal(writeAttempts, 0);
  assert.deepEqual(api.masks.get(sourcePath), original);
});

test("geometry can reopen tiny saved masks and constrain circles against resized rectangular art", () => {
  const tiny = {...original, radius: 0.00001};
  assert.deepEqual(toRecord(sourcePath, toCircle(tiny, 400, 200), 400, 200), tiny);
  const resized = toRecord(sourcePath, toCircle({...original, centerX: 0.9}, 80, 160), 80, 160);
  assert.deepEqual(validateMask(resized), {...original, centerX: 0.8, imageWidth: 80, imageHeight: 160});
  const bounded = constrainCircle({x: -20, y: 300, radius: 400}, 400, 200);
  assert.deepEqual(bounded, {x: 100, y: 100, radius: 100});
});

test("the same crop source and circular clip apply when preview resolution is capped", () => {
  const surface = canvas();
  const image = {};
  const mask = {src: sourcePath, centerX: 0.75, centerY: 0.5, radius: 0.4, imageWidth: 1000, imageHeight: 500};
  drawCrop(surface, image, mask, 256);
  assert.equal(surface.width, 256);
  assert.equal(surface.height, 256);
  assert.deepEqual(surface.operations[1], ["arc", 128, 128, 128, 0, 2 * Math.PI]);
  assert.deepEqual(surface.operations[3], ["drawImage", image, 550, 50, 400, 400, 0, 0, 256, 256]);
});

test("static container detection rejects GIF, animated PNG and animated WebP", () => {
  const supports = bytes => isSupportedStaticImage(Uint8Array.from(bytes).buffer);
  assert.equal(supports(png), true);
  assert.equal(supports([0xff, 0xd8, 0xff, 0xd9]), true);
  assert.equal(supports(Buffer.from("RIFF\x0c\0\0\0WEBPVP8L\0\0\0\0")), true);
  assert.equal(supports(Buffer.from("GIF89a")), false);
  const apng = Buffer.concat([png.subarray(0, 33), Buffer.from("\0\0\0\0acTL\0\0\0\0"), png.subarray(33)]);
  assert.equal(supports(apng), false);
  assert.equal(supports(Buffer.from("RIFF\x14\0\0\0WEBPANIM\0\0\0\0VP8L\0\0\0\0")), false);
  assert.equal(supports(Buffer.from("RIFF\x16\0\0\0WEBPVP8X\x01\0\0\0\x02\0VP8L\0\0\0\0")), false);
  assert.equal(supports(png.subarray(0, -1)), false);
});

test("border-only edits preview immediately, save, cancel and reopen with disabled preferences intact", async t => {
  startWorld(true);
  mockImage(t);
  const editor = await openImage();
  const body = editor.parts.body;
  const enabled = body.querySelector('[name="borderEnabled"]');
  const color = body.querySelector('[name="borderColor"]');
  const width = body.querySelector('[name="borderWidth"]');
  assert.equal(enabled.checked, false);
  assert.equal(color.value, "#000000");
  assert.equal(width.value, 2);
  assert.equal(width.disabled, true);
  enabled.checked = true;
  enabled.fire("change");
  assert.equal(color.disabled, false);
  color.value = "#ff5500";
  color.fire("input");
  body.querySelector(".mask-source").operations.length = 0;
  numeric(editor, "borderWidth", 2.04);
  assert.equal(body.querySelector(".mask-preview").getContext("2d").fillStyle, "#ff5500");
  const fills = body.querySelector(".mask-source").operations.filter(([op, rule]) => op === "fill" && rule === "evenodd");
  assert.equal(fills.length, 2);
  await runAction(editor, "save");
  const border = {enabled: true, color: "#ff5500", widthPercent: 2.04};
  assert.deepEqual(api.masks.get(sourcePath), {...original, border});
  const saved = await openImage();
  const savedBody = saved.parts.body;
  const savedEnabled = savedBody.querySelector('[name="borderEnabled"]');
  assert.equal(savedEnabled.checked, true);
  savedEnabled.checked = false;
  savedEnabled.fire("change");
  assert.equal(savedBody.querySelector('[name="borderWidth"]').disabled, true);
  await runAction(saved, "save");
  assert.deepEqual(api.masks.get(sourcePath), {...original, border: {...border, enabled: false}});
  const canceled = await openImage();
  const canceledEnabled = canceled.parts.body.querySelector('[name="borderEnabled"]');
  canceledEnabled.checked = true;
  canceledEnabled.fire("change");
  await runAction(canceled, "cancel");
  const reopened = await openImage();
  const controls = reopened.parts.body;
  assert.equal(controls.querySelector('[name="borderEnabled"]').checked, false);
  assert.equal(controls.querySelector('[name="borderColor"]').value, border.color);
  assert.equal(controls.querySelector('[name="borderWidth"]').value, border.widthPercent);
  assert.equal(controls.querySelector(".mask-border-value").textContent, "2.04%");
  await reopened.close();
});
