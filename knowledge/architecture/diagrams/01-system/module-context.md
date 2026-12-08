---
title: Module context
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Module context

Source revision `dc9a20d`. Each client reads the same persisted record and builds its own texture. The API also supports client-side reads. The GM branch illustrates a write. See the [manifest](../../../../module.json) and the [init and ready handlers](../../../../scripts/main.js).

```mermaid
flowchart TD
    GM[GM] -->|Choose image and frame| M[Dynamic Token Mask on GM client]
    API[Macro or module] -->|Call masks or openEditor| M
    M -->|Save collection| W[Foundry world setting]
    W -->|Setting change| M
    W -->|Setting change| P[Dynamic Token Mask on player client]
    M -->|Install crop| G[GM token mesh]
    P -->|Install crop| T[Player token mesh]
```

[Parent view](../../_overview.md) · [Next level](../02-subsystems/mask-components.md) · [Owning subject](../../current-system-map.md) · [Evidence and pending checks](../../migration-baseline.md)
