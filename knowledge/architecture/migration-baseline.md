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

**Automated evidence.** On 2026-12-08, `node --test` passed all six files. Running each file separately with `node --test --test-isolation=none` reported 78 passing cases with zero failures or skips. The manifest, scripts and tests matched `dc9a20d`. The [store tests](../../tests/mask-store.test.mjs) exercise exact-path identity, queue ordering, conditional writes and invalid collections using injected settings. The [picker](../../tests/mask-file-picker.test.mjs), [editor](../../tests/mask-editor.test.mjs) and [renderer tests](../../tests/mask-renderer.test.mjs) exercise the UI and rendering owners with substitutes for Foundry.

**Historical runtime evidence.** On 2026-11-23 the GM saved from the picker and saw two matching placed tokens update. The player saw both crops and saw them again after rejoining. Returning to the scene after a separate player reload timed out. The first UI release report identifies the build and roles but gives no commit for this run. Later checks at `6505b71` covered border changes, reload and removal for both roles. [Picker observations](../features/file-picker-mask-controls.md#first-ui-release) · [Border observations](../how-to/verify-mask-borders.md#check-it-worked)

## Caller evidence

Checked on 2026-12-08 against `dc9a20d`. All 15 hook registrations in the entry script are covered by the [integration inventory](foundry-integration.md). The three routes below were followed from the overview to source and regression tests.

| Checkpoint walk from the overview | Evidence and outcome |
|---|---|
| [Explicit ring subject](diagrams/04-component-implementation/ring-subject-selection.md) | The stored subject selects B. Its mask and cached subject base produce a crop in the installed native frame. Removing B’s mask restores native B. On Foundry 14.369 at `cabdfef`, GM and owning player saw explicit-subject replacement and removal on placed tokens and held clones. [Ring results](../features/native-dynamic-rings.md) |
| [Legacy read](content-and-compatibility.md#read-a-legacy-circle) | At ready and on exact-path lookup the store validates version 1. Its canonical circle reaches ordinary crop drawing without a setting write. A subsequent polygon or customized border can raise the stored version. [Store regression cases](../../tests/mask-store.test.mjs) |
| [Interrupted transition](diagrams/03-workflows/interrupted-transition.md) | An obsolete context cannot install its late crop on the new target. On Foundry 14.369 at `4d249b2`, GM and owning player observed the final cropped B or native C persist past the superseded fade. [Renderer tests](../../tests/mask-renderer.test.mjs) · [Fade results](../features/native-token-previews-and-transitions.md#foundry-14369-post-merge-verification) |

## Documentation review

On 2026-12-08 the architect reviewed the documentation at `a2dc0b2` (originally reviewed at `6c3ab0b` before rebasing) against the pinned source and repeated the affected traces after corrections. The README and knowledge index lead to the architecture overview. Following **Next level** from module context reaches the GM’s exact path, the player’s setting-change and redraw sequence, then the store’s expected-record check. The explicit ring, legacy read and interrupted fade routes above reach their implementation and tests. The removal workflow also explains who rereads the setting on reload and when a client keeps native art. [Four-level walkthrough](_overview.md#follow-a-mask-edit) · [Removal and reload](diagrams/03-workflows/remove-and-reload.md)

All nine Mermaid diagrams rendered in the standalone viewer. The review checked labels, arrow direction and reading order in one module context, one subsystem view, four workflows and three contracts. It also checked the links back to each parent and owning subject. The knowledge checks passed for 80 indexed notes, six local templates, one shared blank and 13 decisions. Three diagram corrections affected how a reader would trace the code.

| Reader question | Correction verified against the source |
|---|---|
| Which components share the crop geometry? | Added the prototype thumbnail’s call to shared drawing alongside the editor and token renderer. [Subsystem diagram](diagrams/02-subsystems/mask-components.md) · [thumbnailContent](../../scripts/prototype-mask-preview.mjs) |
| Who decides whether a fade may use a crop? | The renderer looks up the named Foundry animation, matches the token and filter, then reads the native target after preparation. The interruption diagram now assigns those checks to their owner. [Interrupted transition](diagrams/03-workflows/interrupted-transition.md) · [MaskRenderer.transition and #frameTarget](../../scripts/mask-renderer.mjs) |
| What does mask removal restore? | The renderer restores the original texture only while its crop is still installed, then releases the reference. The mesh remains Foundry’s. [Removal workflow](diagrams/03-workflows/remove-and-reload.md) · [MaskRenderer.#releaseCrop](../../scripts/mask-renderer.mjs) |

The [Level 4 component implementation diagrams](diagrams/04-component-implementation/_overview.md) were rechecked at `b288b0f`. The store and renderer traces match the source, all three diagrams rendered, and each links back to its parent workflow. All 78 Node tests passed. The earlier Foundry observations below retain their original revisions.

### Design concern

Each GM client serializes its own edits. Two GMs can both pass the expected-record check against the same collection before either write arrives. The last whole-collection write can then discard the other GM’s change, even for different paths. The implementation establishes this limit. A simultaneous two-GM session has yet to document the observed outcome. [State and authority](state-and-authority.md) · [MaskStore.#write and #persist](../../scripts/mask-store.mjs)

### Remaining evidence by caller

The live observations cited here come from earlier revisions on Foundry 14.369. This review used source, Node tests and local diagram rendering.

| Caller or role | Outstanding evidence |
|---|---|
| GM and player | A fresh run at the pinned revision would check GM picker save and removal, propagation to the player and scene return after a player browser reload. The early picker run timed out on scene return. Both roles later passed border reload and removal at `6505b71`. [Picker results](../features/file-picker-mask-controls.md#first-ui-release) · [Border results](../how-to/verify-mask-borders.md#check-it-worked) |
| Owning player | Foundry permissions prevented configuring tokens and placing prototypes in the recorded world. Sheet preview and placement observations apply to the GM. The GM’s rapid scene-preview return was verified at `32a07d9`. [Preview results](../features/native-token-previews-and-transitions.md) · [Scene preview repair](../bugs/fixed/stale-scene-token-preview.md) |
| GM prototype editor | Loading an external portrait through CORS has automated coverage. Its thumbnail appearance with a readable cross-origin image still needs a live observation. [Prototype tests](../../tests/prototype-mask-preview.test.mjs) |
| External module or macro | The public API and its permission checks are traced. Specific third-party callers have no inventory in this repository. [Public operations](content-and-compatibility.md#public-operations) |

[Start the four-level trace](diagrams/01-system/module-context.md) · [Architecture overview](_overview.md)
