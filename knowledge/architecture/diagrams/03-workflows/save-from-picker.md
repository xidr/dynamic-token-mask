---
title: Save from the picker
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Save from the picker

Source revision `dc9a20d`. The GM clicks the row control. [MaskEditor.loadImage](../../../../scripts/mask-editor.mjs) fetches and checks the bytes, decodes the bitmap and then reads the record. The diagram follows a successful save that changes the collection. The GM also receives a local refresh. Setting propagation establishes no ordering between the two clients' redraws. [Picker observations](../../../features/file-picker-mask-controls.md#first-ui-release)

```mermaid
sequenceDiagram
    participant E as GM picker and editor
    participant S as GM store
    participant W as Foundry setting
    participant P as Player store
    participant R as Player renderer
    E->>S: get(exact row path)
    S-->>E: Saved snapshot or null
    E->>S: save(draft, expected snapshot)
    S->>S: Check authority and reread collection
    S->>W: Set changed collection
    W-->>P: onChange(collection)
    P->>R: Local hook with changed paths
    R->>P: get(matching token path)
    P-->>R: Validated mask record
    R->>R: Install crop on eligible mesh
```

[Parent view](../02-subsystems/mask-components.md) · [Next level · How the store saves a mask](../04-component-implementation/conditional-writes.md) · [Owning subject](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
