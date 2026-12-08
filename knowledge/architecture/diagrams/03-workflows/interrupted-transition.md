---
title: Interrupted image transition
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Interrupted image transition

Source revision `dc9a20d`. A token is fading toward a masked portrait when another update selects a different destination. Each recognized animation context has its own target reference. [updateToken](../../../../scripts/main.js) · [MaskRenderer.transition and #frameTarget](../../../../scripts/mask-renderer.mjs)

```mermaid
sequenceDiagram
    participant F as Foundry
    participant R as MaskRenderer
    participant C as Crop cache
    participant T as Native filter
    F->>R: updateToken for incoming portrait A
    R->>F: Look up named animation
    R->>R: Match token and one filter with animated progress
    F-->>R: Native preparation completes
    R->>T: Read prepared target
    R->>C: Acquire A crop for this context
    F->>R: B supersedes the named context for A
    C-->>R: A crop finishes
    R->>R: Check context, mesh, filter and native target
    Note over R,T: Superseded A cannot replace B
    F-->>R: Old context promise fulfills
    R->>C: Release old context reference if acquired
    F->>R: Draw settled token for B
    R->>R: Apply B mask if eligible
```

Completion can precede crop creation. In that ordering an unused late texture is destroyed. If A was already installed, cleanup restores the live native target only while the same attached filter still holds A's crop. An unmasked B keeps native art. If a context has a queued chain, fulfillment of its promise triggers another scan of the token's active contexts. Ring compositions and unrecognized filters stay under Foundry's control. [Target lifetime](../04-component-implementation/transition-target-lifetime.md) · [Interruption and late-completion tests](../../../../tests/mask-renderer.test.mjs) · [Historical fades by role](../../../features/native-token-previews-and-transitions.md#foundry-14369-post-merge-verification)

[Parent view](../02-subsystems/mask-components.md) · [State and authority](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
