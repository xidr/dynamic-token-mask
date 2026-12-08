---
title: Module overview
created: 2026-10-22
updated: 2026-12-08
tags: [module, scope]
status: active
source: Project setup conversation, 2026-10-22, and scripts/main.js, scripts/mask-renderer.mjs, scripts/mask-editor.mjs, scripts/mask-file-picker.mjs and scripts/prototype-mask-preview.mjs
---

# Module overview

Last verified on 2026-12-08 against the editor code and Node tests. A successful save closes the editor, restores opener focus and requests a single local Foundry success notification. Pending, failed and stale saves keep the editor open. A successful removal shows inline feedback. The live save-and-close checks are pending. [Editor verification](../../how-to/verify-portrait-mask-editor.md#save-and-close)

On 2026-11-24, Foundry 14.369 GM and owning-player checks at `d7e85f4` covered all four shapes in eligible native rendering. They found a stale portrait on rapid return to the original image in the GM's ordinary scene-token preview. The repair at `f41382b` passed the full Node suite and independent review. The live rerun at `32a07d9` confirmed rapid and whitespace-padded returns in the GM sheet and the expected placed crops after Cancel and Apply on both clients. Optional inward borders, schema version 3 and fractional editor widths passed code and Node checks at `caaa2b7`. Foundry 14.369 checks at `6505b71` confirmed GM border controls and native sheet updates, plus placed crops, reload, removal, drags, fades and ring subjects for both roles. The supplemental placed-crop matrix at `32a07d9` passed for both roles across all four shapes and three widths. All 12 crops matched fresh-canvas references pixel for pixel. The wide editor footer needed repositioning at 1400×950. [Border results](../../how-to/verify-mask-borders.md#check-it-worked) [Shape results](../../how-to/verify-mask-shapes.md#check-it-worked) · [Scene preview repair](../../bugs/fixed/stale-scene-token-preview.md) The preceding native ring renderer was verified at `cabdfef` in separate Foundry 14.369 GM and owning-player sessions. [Native dynamic rings](../../features/native-dynamic-rings.md)

On 2026-11-24, the GM and owning player tested the preceding native token workflow batch on Foundry 14.369. The native token workflow checks covered drags for both roles and configuration previews for the GM. Both clients showed the expected art during completed native fades and settled on the requested portraits after interrupted fades. [Runtime results by role](../../features/native-token-previews-and-transitions.md#foundry-14369-post-merge-verification) The first UI release was verified on 2026-11-23 in a Foundry 14.369 test world with GM and player clients. [Picker release verification](../../features/file-picker-mask-controls.md#first-ui-release) · [Renderer verification](../../features/static-token-renderer.md#first-ui-release)

**TL;DR:** Dynamic Token Mask stores one circle, square or regular hexagon per image path. Hexagons can be flat-topped or pointy-topped. The shape clips a square crop and can carry an optional inward border. Foundry applies the token’s existing transforms to that crop. GMs manage masks through the API or the [Portrait Mask Editor](../../features/portrait-mask-editor.md), including through per-image buttons in the [built-in file picker](../../features/file-picker-mask-controls.md). Saving from the picker updated matching indicators in two open GM pickers and matching token textures on both clients. Foundry 14.369 testing confirmed shared crops and removal in GM and player sessions, with persistence across reconnects and browser reloads. The editor preview matched sampled token pixels for opaque and transparent PNG crops in both sessions. The editor refits its window when loading a portrait pushes the footer below the viewport. See [editor-actions-below-viewport](../../bugs/fixed/editor-actions-below-viewport.md).

## Details

- ID: `dynamic-token-mask`; title: Dynamic Token Mask; initial manifest version: `0.1.0`.
- Target: Foundry VTT 14. The manifest specifies minimum 14 and deliberately makes no verified-version claim.
- `scripts/main.js` registers the mask store and GM editor menu, exposes the module API and connects the renderer and picker adapter to Foundry hooks. The editor uses a localized Handlebars template and module-scoped styles.
- The renderer handles eligible drag and scene-configuration clones and recognized native transition targets. A sheet adapter crops the prototype Appearance thumbnail. [Native token previews and transitions](../../features/native-token-previews-and-transitions.md)
- The canvas renderer uses the portrait mask for implicit dynamic ring subjects and the subject mask for explicit subjects. When a subject has no applicable mask, Foundry supplies native art. [Native dynamic rings](../../features/native-dynamic-rings.md)
- A hidden world setting supports legacy circle and polygon collections and upgrades to version 3 when a mask with non-default border settings is first saved. See [mask storage](../../reference/mask-storage.md). No dependencies or build pipeline have been introduced.
- The project has its own Git repository, initialized on `main`; no remote was configured during setup.

For hook and state ownership, follow the [architecture overview](../../architecture/_overview.md). For a representative runtime check, follow the [editor smoke check](../../how-to/develop-and-validate.md#editor-smoke-check). Check [Dynamic Token Mask gotchas](../../gotchas.md) before changing these paths.

## Open design questions

- Should the editor offer a token-specific preview? The current square preview shows the crop before Foundry applies token fit and scale. On a rectangular footprint or with nonuniform scale, the circle can render as an ellipse.
- Which other token modules need explicit compatibility testing?

## In this area

- [Circular mask design](circular-mask-design.md) — original design and subsequent implementation notes. Read when: changing crop behavior or the editor.

## Related

- [Colored mask borders](../../features/colored-mask-borders.md)
- [Environment](../../reference/environment.md)
- [Develop and validate](../../how-to/develop-and-validate.md)
- [Standalone module](../../decisions/2026-10-22-standalone-module.md)
- [File picker integration](../../reference/file-picker-integration.md)
- [Native token previews and transitions](../../features/native-token-previews-and-transitions.md)
- [Portrait mask editor](../../features/portrait-mask-editor.md)
- [Static token renderer](../../features/static-token-renderer.md)
- [Verify mask shapes in Foundry](../../how-to/verify-mask-shapes.md)
