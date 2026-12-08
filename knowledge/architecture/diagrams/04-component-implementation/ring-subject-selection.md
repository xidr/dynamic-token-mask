---
title: Ring subject selection
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Ring subject selection

Which pixels does a ring token use when its prepared subject differs from its stored subject? At `b288b0f`, `MaskRenderer.apply` releases the previous crop and calls `#applyMask`. On a ring-enabled token, `maskPath` uses the stored subject path when present and falls back to `doc.texture.src`. The renderer looks up exactly that key. [MaskRenderer.apply, maskPath and #applyMask](../../../../scripts/mask-renderer.mjs)

```mermaid
flowchart TD
  Start["#applyMask: src = maskPath(doc)"] --> Guard{"Mask at src and valid native subject?"}
  Guard -->|No| Native["Keep installed texture"]
  Guard -->|Yes| Stored{"Stored ring subject path?"}
  Stored -->|Yes| Explicit{"src equals prepared subject?"}
  Explicit -->|Yes| Subject["base = original.baseTexture"]
  Explicit -->|No| Native
  Stored -->|No| Implicit{"#getBase(src) equals portrait.baseTexture?"}
  Implicit -->|Yes| Portrait["base = portrait.baseTexture"]
  Implicit -->|No| Native
  Subject --> Frame["ringFrame(original) sizes the crop to the native frame"]
  Portrait --> Frame
  Frame -->|Invalid frame| Native
  Frame -->|Valid frame| Acquire["#acquire(base, mask, frame), then await entry.ready"]
  Acquire --> Own{"Still owns token state?"}
  Own -->|No| Stop["Return without touching newer state"]
  Own -->|Yes| Current{"Crop ready and selection, token and textures still valid?"}
  Current -->|No| Release["#releaseCrop(token)"]
  Current -->|Yes| Install["mesh.texture = entry.texture, then request refreshMesh"]
```

The native guard requires a dynamic ring, its installed subject base matching the prepared subject’s cached base, and a non-video subject. With explicit B, a missing B mask leaves native B visible even if portrait A has a mask. With implicit B, the renderer samples A inside B’s native rectangle and preserves its resolution. An ordinary portrait takes a separate path through `#applyMask` and requires `mesh.texture === token.texture`. Ring-enabled prototype sheets retain their native thumbnail and ring transitions retain their native composed target. [Frame and crop rules](../../rules-and-resolution.md) · [Renderer source](../../../../scripts/mask-renderer.mjs)

The renderer tests compare source pixels and frame dimensions, then change the subject or replace the mesh while a crop is pending. The ring feature note records earlier Foundry observations for GM and owning player. [Selection, frame and pending-crop tests](../../../../tests/mask-renderer.test.mjs) · [Native ring observations](../../../features/native-dynamic-rings.md)

[Parent workflow](../03-workflows/change-ring-subject.md) · [Foundry integration](../../foundry-integration.md) · [Evidence and pending checks](../../migration-baseline.md)
