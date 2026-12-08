---
title: Ring subject selection
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Ring subject selection

Source revision `dc9a20d`. `maskPath` reads stored subject intent from `doc._source.ring.subject.texture`. Foundry can infer a different prepared subject from the original portrait. The selector determines both the lookup key and which source pixels enter the crop. [MaskRenderer, maskPath and ringFrame](../../../../scripts/mask-renderer.mjs)

```mermaid
flowchart TD
    A{Ring enabled?} -->|No| P[Look up portrait path and sample portrait base]
    A -->|Yes| B{Stored subject path?}
    B -->|Yes| E[Look up explicit subject path]
    B -->|No| I[Look up original portrait path]
    E --> X[Require prepared subject equals stored path and sample installed subject base]
    I --> Y[Require cached portrait base and sample original portrait]
    X --> F[Fit crop to native subject frame]
    Y --> F
    F --> G[Recheck selection and mesh before install]
```

Each ring branch requires a mask at the selected key, a native dynamic ring, and an installed non-video subject base matching the cache for the prepared subject. A missing explicit mask leaves native B visible even if portrait A has a mask. With an implicit subject the crop can sample A while occupying the native B rectangle. The canvas preserves the native subject's dimensions and resolution. A failed guard or superseded selection abandons the crop. Ring-enabled prototype sheets show the native thumbnail and ring transitions retain the native composed target. [Shared crop rules](../../rules-and-resolution.md) · [Selection and frame tests](../../../../tests/mask-renderer.test.mjs) · [Native ring observations](../../../features/native-dynamic-rings.md)

[Parent workflow](../03-workflows/change-ring-subject.md) · [Foundry integration](../../foundry-integration.md) · [Evidence and pending checks](../../migration-baseline.md)
