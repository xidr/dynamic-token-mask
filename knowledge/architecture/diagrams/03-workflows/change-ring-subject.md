---
title: Change a ring subject’s mask
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Change a ring subject’s mask

Source revision `dc9a20d`. Consider a placed token with portrait A and an explicitly selected ring subject B. A GM changes B's mask while the owner holds a drag. A token can match this update even when its portrait A has no saved mask. [Renderer update, maskPath and apply](../../../../scripts/mask-renderer.mjs)

```mermaid
sequenceDiagram
    participant S as Receiving client store
    participant R as MaskRenderer
    participant T as Placed token and held clone
    participant C as Crop cache
    S-->>R: Changed paths include B
    R->>T: Read each object's stored selection
    T-->>R: Enabled ring with explicit B
    R->>R: Release previous crop for each match
    R->>S: Get mask for B
    alt B has an eligible mask and native subject
      R->>C: Acquire using B base, mask and ring frame
      C-->>R: Derived subject texture
      R->>T: Install on each still-current mesh
    else B mask removed
      R->>T: Keep restored native B
    end
```

Changing the token's subject field itself enters via `updateToken`. If B was already the prepared implicit subject, `subjectChanged` waits for relevant animation contexts and requests redraw if the drawn state is still current and stored ownership changed. Replacing a mask while dragging and switching the document's subject while dragging are different actions. Foundry canceled the held gesture on a remote subject switch in the recorded run. [Native ring observations](../../../features/native-dynamic-rings.md) · [Renderer regressions](../../../../tests/mask-renderer.test.mjs)

[Parent view](../02-subsystems/mask-components.md) · [Ring subject selection](../04-component-implementation/ring-subject-selection.md) · [Foundry integration](../../foundry-integration.md) · [Evidence and pending checks](../../migration-baseline.md)
