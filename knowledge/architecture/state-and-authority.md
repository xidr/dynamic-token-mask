---
title: "State and authority"
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# State and authority

| State | Owner and lifetime | Reader or writer |
|---|---|---|
| Loaded snapshot and draft frame | One [MaskEditor](../../scripts/mask-editor.mjs) window, from `loadImage` | The GM edits locally. `persist` sends the original snapshot as the expectation and adopts the returned record after success. |
| Saved collection | Restricted, hidden world setting `dynamic-token-mask.masks`, with entries keyed by the exact `src` string | [MaskStore](../../scripts/mask-store.mjs) reads the collection through Foundry settings. Its write guard requires a GM in a ready world. Save writes the whole collection. |
| Pending operations | One promise queue per store instance | `#write` checks the current record after earlier local writes settle. A failed operation rejects its caller and leaves the queue available. Two GMs can read the same old collection and overwrite each other's changes, even for different paths. |
| Change baseline | One map per client | `initialize` seeds it at ready. Setting `onChange` compares records, updates the baseline and emits changed paths locally. |
| Visible crop | One client's renderer, while eligible | [MaskRenderer](../../scripts/mask-renderer.mjs) owns derived texture references. Foundry supplies the original token art and transform. On removal the renderer restores the original texture if its crop is still installed, then releases its crop reference. On reload the ready handler reads persisted masks and processes local placeables. |

Closing an editor releases its bitmap and draft. A successful Save or Remove survives close and reload through the world setting. A held drag, scene preview or transition can share a crop with a placed token while retaining its own reference. The renderer restores a native mesh or filter target only if it still owns the assignment, then destroys the derived texture when its last reference is released. The prototype adapter separately owns a temporary CSS value on the displayed thumbnail. [Removal and reload](diagrams/03-workflows/remove-and-reload.md) · [Target lifetime](diagrams/04-component-implementation/transition-target-lifetime.md) · [Prototype adapter](../../scripts/prototype-mask-preview.mjs)

[Save workflow](diagrams/03-workflows/save-from-picker.md) · [Conditional save implementation](diagrams/04-component-implementation/conditional-save.md) · [Storage evidence](../reference/mask-storage.md) · [Architecture overview](_overview.md)
