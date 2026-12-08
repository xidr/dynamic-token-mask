---
title: Foundry integration
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# Foundry integration

At `dc9a20d`, Foundry loads one entry script on each client. The following tables map its registrations to the first component that acts and the resulting change. [Hook registrations](../../scripts/main.js)

## Opening or changing a mask

| Entry point | Owner, timing and outcome |
|---|---|
| World settings menu | During `setup` the GM client registers the restricted `portraitEditor` menu with `MaskEditor` as its application class. The editor starts with an empty source. The GM selects or enters a path and loads it. Rendering and loading require a ready GM. [Editor constructor, _canRender and loadImage](../../scripts/mask-editor.mjs) |
| File picker | During `init` the module creates `MaskFilePicker`. On `renderFilePicker`, a ready GM gets a control beside eligible PNG, JPEG and WebP file rows. The resolved URL screens the extension. The click handler rechecks permission and opens the editor with the exact row path and opener. First render starts the load. `closeFilePicker` removes controls and releases row references. [Picker adapter](../../scripts/mask-file-picker.mjs) · [Picker tests](../../tests/mask-file-picker.test.mjs) |
| Macro or module | After this module's `init` handler runs, `game.modules.get("dynamic-token-mask").api` exposes `openEditor(src?, options?)` and `masks`. Supplying a path starts a load on first render. The helper awaits render and returns the rendered editor or null. The editor enforces the same permission gate. Consumers can call `get`, `has` and `list` once world settings are available. Direct `save` and `remove` bypass the editor and enforce ready-GM authority inside the store queue. [Registration](../../scripts/main.js) · [openMaskEditor](../../scripts/mask-editor.mjs) · [Public store contract](content-and-compatibility.md) |
| Editor actions | `loadImage` fetches the exact path, checks the static image bytes, decodes the bitmap and reads its snapshot. Save and Remove require that the loaded path still matches the input and recheck GM authority. Both pass the loaded snapshot. Remove requires a saved record. A stale write reports a conflict. Cancel closes the editor, aborts an outstanding load and discards draft edits. A pending write must settle before close. [MaskEditor.persist and close](../../scripts/mask-editor.mjs) · [Editor tests](../../tests/mask-editor.test.mjs) |
| World setting change or reload | `init` registers the hidden world setting. Its `onChange` computes changed paths and emits `dynamic-token-mask.masksChanged` on each receiving client. The listener calls the picker, thumbnail and renderer. At `ready`, `initialize` reads the saved collection, then the entry script creates the two rendering adapters and applies masks to existing placeables. Later draws cover tokens as they appear. [Removal and reload](diagrams/03-workflows/remove-and-reload.md) |

## Drawing and cleanup

| Foundry event | Owner and effect on this client |
|---|---|
| `drawToken` | `MaskRenderer.apply` releases the previous crop, records the drawn selection for a drag or scene preview and applies the current exact-path mask when eligible. At ready, existing tokens enter this same path. [Portrait and ring selection](diagrams/04-component-implementation/ring-subject-selection.md) |
| `refreshToken` | `refreshPreview` compares a tracked drag or scene preview's drawn selection and loaded bases with its model. It requests a native redraw for a mismatch and suppresses repeated requests for the same pending state. Movement alone can keep the current crop. [Preview handling](../../scripts/mask-renderer.mjs) |
| `renderTokenConfig` / `closeTokenConfig` | `watchConfig` listens for portrait changes. On a rapid return to the original path, its queued check can request a final native draw on the still-current, rendered, ordinary scene preview. This also covers a previous draw that may still be loading. `closeConfig` detaches the listener and invalidates the queued check. Foundry owns Apply and Cancel. [Scene preview repair](../bugs/fixed/stale-scene-token-preview.md) |
| `renderPrototypeTokenConfig` / `closePrototypeTokenConfig` | `PrototypeMaskPreview.render` reads the Appearance thumbnail's literal `src`. A concrete path is tracked even without a mask. A ring toggle schedules a fresh render. For a masked ordinary portrait, the adapter decodes the displayed image or a CORS-readable copy, rechecks sheet, image, path and dimensions, then sets CSS `content`. A rerender or close restores the previous CSS value only while the adapter still owns it. [Thumbnail adapter](../../scripts/prototype-mask-preview.mjs) · [Thumbnail tests](../../tests/prototype-mask-preview.test.mjs) |
| `updateToken` | For a rendered document, a ring subject texture edit calls `subjectChanged`. An explicit/implicit ownership switch can require redraw even if the prepared subject path stayed the same. The hook also passes the active token, animation lookup and native filter class to `transition`. [Ring selection](diagrams/04-component-implementation/ring-subject-selection.md) · [Interrupted transition](diagrams/03-workflows/interrupted-transition.md) |
| `destroyToken` / `canvasTearDown` | `release(token, false)` drops preview and ring tracking and releases the token crop without requesting a mesh refresh. `clear` also detaches scene-sheet listeners, invalidates pending chain callbacks and releases active transition targets and remaining token crops. [Renderer release and clear](../../scripts/mask-renderer.mjs) |

[Module map](current-system-map.md) · [Historical GM and player observations](migration-baseline.md) · [Architecture overview](_overview.md)
