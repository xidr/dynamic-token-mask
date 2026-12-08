---
title: "Implementation baseline"
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# Implementation baseline

Source inspected on 2026-12-08 at `dc9a20d7b1d1f0af8991acab8e12c5cb29665be6`. The [manifest](../../module.json), scripts and tests have no changes from the earlier trace at `7bdd703`. The manifest declares a minimum of Foundry 14. The observations below identify build 14.369. The cited picker report does not identify a host-system version.

| Entry points | Source and coverage |
|---|---|
| Startup and public consumers | [Entry script](../../scripts/main.js) registers the world setting and exposes `masks` and `openEditor` at init, the restricted GM menu at setup, and local renderer and prototype adapter at ready. |
| Picker and GM editor | [Picker render and close](../../scripts/mask-file-picker.mjs), [editor loadImage and persist](../../scripts/mask-editor.mjs). Batch 1 traces one ordinary placed token from picker click through save. |
| Store reads and writes | [MaskStore](../../scripts/mask-store.mjs) exposes get, has, list, save and remove. Batch 1 traces conditional save and setting change handling. |
| Canvas and sheet consumers | [Hook registrations](../../scripts/main.js) cover draw, update, refresh and destroy token, canvas teardown, and render/close for scene and prototype configurations. The change hook fans out to picker, prototype and renderer. |

**Automated evidence.** On 2026-12-08 the six test files passed with the runtime sources at `dc9a20d`. Running each file in its own Node process confirmed 78 passing cases. A diagnostic run combining the fixtures in one process encountered shared-global collisions. The [store tests](../../tests/mask-store.test.mjs) exercise exact-path identity, queue ordering, conditional writes and invalid collections using injected settings. The [picker](../../tests/mask-file-picker.test.mjs), [editor](../../tests/mask-editor.test.mjs) and [renderer tests](../../tests/mask-renderer.test.mjs) exercise the UI and rendering owners with substitutes for Foundry.

**Historical runtime evidence.** On 2026-11-23 the GM saved from the picker and saw two matching placed tokens update. The player saw both crops and saw them again after rejoining. Returning to the scene after a separate player reload timed out. The first UI release report identifies the build and roles but gives no commit for this run. Later checks at `6505b71` covered border changes, reload and removal for both roles. [Picker observations](../features/file-picker-mask-controls.md#first-ui-release) · [Border observations](../how-to/verify-mask-borders.md#check-it-worked)

**Coverage still open.** Settings and API callers, schema compatibility, drag and sheet previews, ring subjects and transitions need separate caller traces. The representative save establishes the ordinary placed-token path. A fresh live run at this baseline and a simultaneous two-GM write have no observation in this batch.

[Start the four-level trace](diagrams/01-system/module-context.md) · [Architecture overview](_overview.md)
