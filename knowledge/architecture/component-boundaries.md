---
title: "Component boundaries"
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# Component boundaries

| Responsibility | Owner | Handoff |
|---|---|---|
| Compose the runtime | [Entry script](../../scripts/main.js), `init`, `setup`, `ready` | Injects Foundry settings, write permission and notification into the store. Registers the GM menu and connects change listeners. |
| Open an exact row path | [MaskFilePicker.render](../../scripts/mask-file-picker.mjs) | Filters eligible rows and passes the original `row.dataset.path` and opener to the editor. |
| Hold the draft | [MaskEditor.loadImage and persist](../../scripts/mask-editor.mjs) | Decodes a supported static image, reads the saved record, keeps the snapshot and draft locally, and submits both on save. |
| Draw a shared crop | [drawCrop](../../scripts/mask-renderer.mjs) and [mask geometry](../../scripts/mask-geometry.mjs) | Editor and canvas renderer use the same clipping and inward-border geometry. |
| Persist a world mask | [MaskStore.save](../../scripts/mask-store.mjs) | Validates the record, checks permission and expectation in the queue, then persists a changed collection. |
| Refresh consumers | [Change-hook registration](../../scripts/main.js) | Passes changed paths to picker indicators, prototype thumbnails and the canvas renderer on the receiving client. |
| Update ordinary token art | [MaskRenderer.update](../../scripts/mask-renderer.mjs) | Rechecks matching placeables and tracked previews. Installs an eligible derived texture on the mesh and requests a mesh refresh. |

[Subsystem handoffs](diagrams/02-subsystems/mask-components.md) · [Implementation baseline](migration-baseline.md) · [Architecture overview](_overview.md)
