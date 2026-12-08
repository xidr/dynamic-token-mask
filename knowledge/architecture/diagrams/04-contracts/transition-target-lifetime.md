---
title: Transition target lifetime
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Transition target lifetime

Source revision `dc9a20d`. The renderer handles a concrete, masked incoming portrait on an ordinary placed token. The animation must belong to this token and drive `progress` on exactly one attached native transition filter's own uniforms. The entry script supplies the Foundry class and animation lookup. [Native target decision](../../../decisions/2026-11-24-native-token-transition-targets.md) · [MaskRenderer.transition](../../../../scripts/mask-renderer.mjs)

```mermaid
flowchart TD
    A[Recognized context] --> B[Wait for native target preparation]
    B --> C{Still current with base and target?}
    C -->|No| D[Leave native filter alone]
    C -->|Yes| E[Remember native target and acquire crop]
    E --> F{Context current and target unchanged?}
    F -->|Yes and crop ready| G[Install crop via filter setter]
    F -->|No or crop unavailable| H[Leave installed target alone]
    G --> R[Release on completion or teardown]
    H --> R
    R --> S[Restore only an owned target with a live original]
    S --> T[Drop reference and destroy crop at zero refs]
```

`#frameTarget` records the context before awaiting native preparation. Current identity includes the token's named context, the mesh and the attached filter. `#releaseTarget` deletes the context state, conditionally restores the filter and releases its reference once. A late crop completion with zero references disposes of the derived texture. The settled mesh reacquires independently through `drawToken`. A world mask change refreshes placeables and tracked previews. It does not rebuild a target already held by an active context. [Renderer acquisition and release](../../../../scripts/mask-renderer.mjs) · [Interruption and cleanup tests](../../../../tests/mask-renderer.test.mjs)

[Parent workflow](../03-workflows/interrupted-transition.md) · [State and authority](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
