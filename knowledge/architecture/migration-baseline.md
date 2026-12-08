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
| Picker and GM editor | [Picker render and close](../../scripts/mask-file-picker.mjs), [editor loadImage and persist](../../scripts/mask-editor.mjs). The [opening and editing inventory](foundry-integration.md#opening-or-changing-a-mask) covers settings, row controls, public opening, save, removal and cancel. |
| Store reads and writes | [MaskStore](../../scripts/mask-store.mjs) exposes get, has, list, save and remove. The [compatibility trace](content-and-compatibility.md) follows all five operations and three stored versions. |
| Canvas and sheet consumers | [Hook registrations](../../scripts/main.js) cover draw, update, refresh and destroy token, canvas teardown, and render/close for scene and prototype configurations. The [drawing and cleanup inventory](foundry-integration.md#drawing-and-cleanup) links the handlers to their owners. [Crop consumers](rules-and-resolution.md#where-each-caller-draws) identify their inputs and lifetime. |

**Automated evidence.** On 2026-12-08 the six test files passed with the runtime sources at `dc9a20d`. Running each file in its own Node process confirmed 78 passing cases. A diagnostic run combining the fixtures in one process encountered shared-global collisions. The [store tests](../../tests/mask-store.test.mjs) exercise exact-path identity, queue ordering, conditional writes and invalid collections using injected settings. The [picker](../../tests/mask-file-picker.test.mjs), [editor](../../tests/mask-editor.test.mjs) and [renderer tests](../../tests/mask-renderer.test.mjs) exercise the UI and rendering owners with substitutes for Foundry.

**Historical runtime evidence.** On 2026-11-23 the GM saved from the picker and saw two matching placed tokens update. The player saw both crops and saw them again after rejoining. Returning to the scene after a separate player reload timed out. The first UI release report identifies the build and roles but gives no commit for this run. Later checks at `6505b71` covered border changes, reload and removal for both roles. [Picker observations](../features/file-picker-mask-controls.md#first-ui-release) · [Border observations](../how-to/verify-mask-borders.md#check-it-worked)

## Caller evidence

Checked on 2026-12-08 against `dc9a20d`. All 15 hook registrations in the entry script are covered by the [integration inventory](foundry-integration.md). The three routes below were followed from the overview to source and regression tests. All five additional Level 3 and Level 4 diagrams rendered in the standalone Mermaid viewer. All 78 automated cases passed again across six isolated test files.

| Checkpoint walk from the overview | Evidence and outcome |
|---|---|
| [Explicit ring subject](diagrams/04-contracts/ring-subject-selection.md) | The stored subject selects B. Its mask and cached subject base produce a crop in the installed native frame. Removing B’s mask restores native B. On Foundry 14.369 at `cabdfef`, GM and owning player saw explicit-subject replacement and removal on placed tokens and held clones. [Ring results](../features/native-dynamic-rings.md) |
| [Legacy read](content-and-compatibility.md#read-a-legacy-circle) | At ready and on exact-path lookup the store validates version 1. Its canonical circle reaches ordinary crop drawing without a setting write. A subsequent polygon or customized border can raise the stored version. [Store regression cases](../../tests/mask-store.test.mjs) |
| [Interrupted transition](diagrams/03-workflows/interrupted-transition.md) | An obsolete context cannot install its late crop on the new target. On Foundry 14.369 at `4d249b2`, GM and owning player observed the final cropped B or native C persist past the superseded fade. [Renderer tests](../../tests/mask-renderer.test.mjs) · [Fade results](../features/native-token-previews-and-transitions.md#foundry-14369-post-merge-verification) |

**Boundaries of the evidence.** Registration and local tests establish the public API contract. Specific third-party modules and macros have no caller inventory outside this repository. Historical sheet tests covered the GM. Foundry permissions blocked the owning player from configuring tokens or placing a prototype. External CORS-readable thumbnails have automated coverage only. The ordinary scene-sheet rapid-return repair was later observed on the GM client at `32a07d9`. A simultaneous two-GM write and a fresh live run at `dc9a20d` remain unobserved. [Preview results](../features/native-token-previews-and-transitions.md) · [Scene preview repair](../bugs/fixed/stale-scene-token-preview.md) · [Prototype tests](../../tests/prototype-mask-preview.test.mjs)

[Start the four-level trace](diagrams/01-system/module-context.md) · [Architecture overview](_overview.md)
