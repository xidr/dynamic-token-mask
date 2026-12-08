---
title: Dynamic Token Mask architecture
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, module]
status: active
---

# Dynamic Token Mask architecture

The [manifest](../../module.json) loads [scripts/main.js](../../scripts/main.js) directly. Version 0.1.0 declares Foundry 14 as its minimum and leaves the verified version unset. It declares English and Russian, a stylesheet, and no required host system, package dependencies or compendium packs. The [module overview](../topics/module/_overview.md) records the Foundry builds and client roles actually exercised.

## Follow a mask edit

| Step | Owner and contract |
|---|---|
| Register storage and controls | On `init`, the entry script registers the world setting and exposes `masks` and `openEditor` on the module API. On `setup` it registers the restricted GM editor menu. [Storage contract](../reference/mask-storage.md) |
| Open and frame an image | The [file picker adapter](../../scripts/mask-file-picker.mjs) opens the editor for an exact resolved path. The [editor](../../scripts/mask-editor.mjs) uses [mask geometry](../../scripts/mask-geometry.mjs) and the renderer’s crop drawing for its preview. [Picker integration](../reference/file-picker-integration.md) · [Portrait mask editor](../features/portrait-mask-editor.md) |
| Save once for the world | The [mask store](../../scripts/mask-store.mjs) checks the GM’s expected snapshot in the write queue. Setting changes notify clients which paths changed. Concurrent GM clients have separate queues. [Schema, authority and concurrency limits](../reference/mask-storage.md) |
| Redraw affected art | At `ready`, the entry script initializes the store and creates the [canvas renderer](../../scripts/mask-renderer.mjs) and [prototype thumbnail adapter](../../scripts/prototype-mask-preview.mjs). A mask change refreshes matching picker rows, previews and tokens. Foundry owns the original art and token transforms. [Static crops](../features/static-token-renderer.md) · [Ring subjects](../features/native-dynamic-rings.md) · [Previews and transitions](../features/native-token-previews-and-transitions.md) |

Source trace checked on 2026-12-08 against module revision `7bdd703`. To observe this path in Foundry, follow the [editor smoke check](../how-to/develop-and-validate.md#editor-smoke-check).
