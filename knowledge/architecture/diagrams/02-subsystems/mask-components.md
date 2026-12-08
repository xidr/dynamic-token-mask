---
title: Mask components
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Mask components

Source revision `dc9a20d`. The [entry script](../../../../scripts/main.js) composes these owners. The store callback publishes one local hook per changed collection with a nonempty path difference. The [renderer](../../../../scripts/mask-renderer.mjs) rereads the mask before drawing.

```mermaid
flowchart TD
    Picker[File picker adapter] -->|Exact path and opener| E[Editor]
    E -->|Draft and expected record| S[Mask store]
    E -->|Preview frame| D[Shared crop drawing and geometry]
    S -->|Persist collection| W[Foundry settings]
    W -->|onChange value| S
    S -->|Changed paths| H[Local change hook]
    H -->|Update indicators| Picker
    H -->|Update thumbnail| P[Prototype preview]
    H -->|Refresh matching tokens| R[Canvas renderer]
    R -->|Draw derived art| D
```

The prototype adapter also calls the shared crop drawing function for an eligible thumbnail. The [workflow index](../03-workflows/_overview.md) follows removal and reload, a ring subject update and an interrupted fade. [PrototypeMaskPreview](../../../../scripts/prototype-mask-preview.mjs)

[Parent view](../01-system/module-context.md) · [Next level](../03-workflows/save-from-picker.md) · [Owning subject](../../component-boundaries.md) · [Evidence and pending checks](../../migration-baseline.md)
