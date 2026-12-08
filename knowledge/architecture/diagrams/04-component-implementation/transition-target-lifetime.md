---
title: Transition target lifetime
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Transition target lifetime

How does an interrupted transition avoid replacing or restoring a newer target? At `b288b0f`, `MaskRenderer.transition` accepts a masked incoming portrait on an ordinary placed token. The named animation must belong to that token and drive `progress` on exactly one attached native filter’s own uniforms. The entry script supplies the Foundry class and animation lookup. [Native target decision](../../../decisions/2026-11-24-native-token-transition-targets.md) · [MaskRenderer.transition and #frameTarget](../../../../scripts/mask-renderer.mjs)

```mermaid
flowchart TD
  Match["transition finds one matching filter"] --> Track["#frameTarget records state in #transitions and registers cleanup"]
  Track -->|Prepare| Wait["Await animation.wait"]
  Wait --> Ready{"current(), source base and native target present?"}
  Ready -->|No| Skip["Leave installed target alone"]
  Ready -->|Yes| Crop["Save original target, #acquire crop and await entry.ready"]
  Crop --> Check{"current(), crop ready and target still original?"}
  Check -->|No| Skip
  Check -->|Yes| Install["filter.targetTexture = state.entry.texture"]
  Track -->|Context completes or renderer clears| Release["#releaseTarget removes state from #transitions"]
  Release --> Entry{"State acquired an entry?"}
  Entry -->|No| Done["Return"]
  Entry -->|Yes| Own{"Live mesh and filter still hold this crop and original is live?"}
  Own -->|Yes| Restore["filter.targetTexture = original"]
  Own -->|No| Drop["#releaseEntry drops one reference"]
  Restore --> Drop
  Drop -->|Last reference| Free["Evict entry and destroy derived texture if ready"]
```

`current()` checks the tracked state, the token’s named context, the live non-ring token, its mesh and the attached filter. Completion can remove the state during either await. An exception in preparation also calls `#releaseTarget`. If the last reference disappears before crop creation finishes, `#acquire` destroys the late texture when it arrives. The settled mesh reacquires independently through `drawToken`. Mask edits refresh placeables and tracked previews while an active transition keeps its existing target. [Acquisition and release](../../../../scripts/mask-renderer.mjs)

The interruption tests complete an older target load and an older crop after a newer transition takes over. They check that the newer endpoint survives and that cleanup releases the obsolete crop. [Interruption and late-completion tests](../../../../tests/mask-renderer.test.mjs)

[Parent workflow](../03-workflows/interrupted-transition.md) · [State and authority](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
