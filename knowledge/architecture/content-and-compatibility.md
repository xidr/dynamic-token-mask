---
title: Content and compatibility
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# Content and compatibility

At `dc9a20d` the unit of persistence is one world collection under `dynamic-token-mask.masks`. The unit of lookup is one exact, concrete image path. Distinct directories, query strings and spellings can identify separate masks. The store rejects blank paths and wildcards. The editor additionally checks the URL and image bytes. [MaskStore and validateMask](../../scripts/mask-store.mjs) · [Image validation](../../scripts/mask-geometry.mjs)

## Read a legacy circle

Suppose a version 1 world contains a portrait with dimensions, center and radius, and no shape or border. At ready, `MaskStore.initialize` reads and validates the whole collection to seed its change baseline. On a token draw, `get(doc.texture.src)` reads it again and returns a fresh record. The absent shape selects the circle default in `traceMaskPath`. The absent border draws no band. A macro receives the same record, and opening it in the editor supplies circle and default border controls. Reading through any of these paths leaves the stored version intact. [Store](../../scripts/mask-store.mjs) · [Crop calculation](rules-and-resolution.md) · [Legacy-circle and lazy-upgrade tests](../../tests/mask-store.test.mjs)

| Stored version | Accepted representation and next write |
|---|---|
| 1 | Circle records may omit shape. The reader also accepts an explicit circle and returns the canonical record with shape omitted. A polygon requires version 2. A stored border field requires version 3. |
| 2 | Every stored entry names its shape, including circles. An API circle still omits shape after validation. A saved polygon raises a version 1 collection to at least 2 and serializes shapes across the collection. |
| 3 | Every entry names its shape and may carry a border. An enabled border or a customized disabled border requires version 3. The canonical disabled black border at 2% is omitted. Colors are normalized to lowercase. Later edits and removals retain the collection version. |

The editor uses this canonical form for its expected snapshot. An unchanged save returns a copy without writing. Unsupported versions, duplicate keys and invalid records fail the collection read, including the read before a queued write. That protects the existing setting from partial rewrites. [Storage reference](../reference/mask-storage.md) · [Read and persist implementation](../../scripts/mask-store.mjs)

## Public operations

| Operation on `api.masks` | Result |
|---|---|
| `get(src)`, `has(src)`, `list()` | A fresh validated record or null, a presence flag, or an array of fresh records. Reads require access to world settings and have no GM guard in the store. |
| `save(record, {expected}?)` | Validates and copies the input before queuing. Resolves to the saved canonical record. The ready GM client writes the whole collection only when it changes. |
| `remove(src, {expected}?)` | Under the same queue and permission check, resolves to true after deleting a saved entry or false for an absent entry when the expectation permits it. |
| `expected` for either writer | Omission permits any current record. Null requires absence. A supplied record must match the canonical current value for the key. A mismatch rejects with `MaskConflictError`. The queue orders writes within one client. |

[API registration and callers](foundry-integration.md) · [Conditional save implementation](diagrams/04-component-implementation/conditional-save.md) · [Storage tests](../../tests/mask-store.test.mjs) · [Evidence and open checks](migration-baseline.md)
