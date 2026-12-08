---
title: Remove a mask and reload
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Remove a mask and reload

Source revision `dc9a20d`. A GM with an open editor removes the loaded record. This source trace follows a player who has the matching ordinary token on canvas and reloads the browser after removal. [Editor actions](../../../../scripts/mask-editor.mjs) · [Store operations](../../../../scripts/mask-store.mjs)

```mermaid
sequenceDiagram
    participant E as GM editor
    participant S as GM store
    participant W as World setting
    participant P as Player store
    participant R as Player renderer
    E->>S: remove(path, expected snapshot)
    S->>S: Check ready GM and current record
    S->>W: Persist collection without path
    W-->>P: onChange with new collection
    P-->>R: Local hook includes removed path
    R->>R: Restore original if crop still installed
    R->>R: Release crop reference
    R->>P: Look up path again
    P-->>R: No record
    Note over P,R: Player reloads after removal (source trace)
    P->>W: Read collection at ready
    R->>P: Look up path on ready or draw
    P-->>R: No record, native portrait stays
```

A stale snapshot rejects the removal before the setting write. A successful removal clears the editor snapshot. Cancel discards further local edits and retains any completed write. An API caller may also remove an already absent key and receive false. On reload, a path still in the collection is eligible for a newly derived crop. [Entry script](../../../../scripts/main.js) · [Store tests](../../../../tests/mask-store.test.mjs)

In the historical Foundry 14.369 check at `6505b71`, both roles reloaded with the mask still saved and saw the crop return. They then observed restoration of the native portraits on removal. [GM and owning-player observations](../../../how-to/verify-mask-borders.md#check-it-worked)

[Parent view](../02-subsystems/mask-components.md) · [Next level · How the store removes a mask](../04-component-implementation/conditional-writes.md) · [State and authority](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
