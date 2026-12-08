---
title: Rules and resolution
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# Rules and resolution

At `dc9a20d` the saved frame describes source pixels. Foundry supplies the native destination texture and transforms. The shape and inward border apply to the same sampled square in each consumer. [Geometry](../../scripts/mask-geometry.mjs) · [drawCrop and createCrop](../../scripts/mask-renderer.mjs)

## From a saved frame to pixels

1. Compute the center as `(centerX × imageWidth, centerY × imageHeight)` and the pixel radius as `radius × min(imageWidth, imageHeight)`. The source square has side twice that radius. Store validation requires that the full square fit. The editor's `toCircle`, `constrainCircle` and `toRecord` convert between normalized records and an editable frame in pixels. [Validation](../../scripts/mask-store.mjs) · [Geometry tests](../../tests/mask-geometry.test.mjs)
2. Clip the output to a circle, square, flat-topped hexagon or pointy-topped hexagon. Draw the source square into that outline. The editor uses `traceMaskPath` for its overlay, `containsMaskPoint` for hit testing and `maskRightExtent` to position the resize handle. Switching shape preserves the sampled square. [Editor painting and dragging](../../scripts/mask-editor.mjs)
3. For an enabled border, `drawMaskBorder` fills the band between the outer path and a scaled inner path. Its perpendicular width is the configured percentage of the **output square's side**. For hexagons the inset accounts for the apothem, so sloping sides have the same thickness. The allowed range is 0.5–10%. [Border calculation](../../scripts/mask-geometry.mjs) · [Output-frame tests](../../tests/mask-renderer.test.mjs)

## Where each caller draws

| Caller | Sample source and destination | On change or release |
|---|---|---|
| Editor | Decoded bitmap and local draft. The output preview is capped at 256 px. | Edits repaint locally. Save commits the validated record. Close releases the bitmap. |
| Ordinary placed token | Exact portrait path, matching cached base and saved dimensions, with the original portrait installed on the mesh. The derived square is the rounded-up sampling diameter, at least one pixel. | Matching mask changes release and reapply. Installation rechecks selection, mesh, portrait and original texture after crop creation. |
| Held drag and scene configuration | Each clone selects its own portrait or ring subject and uses the corresponding mesh path. Config refresh also compares the prepared portrait's cached base. A drag can inherit a native base. | Both track previously unmasked paths so a first save can update the open preview. Refresh requests a native redraw for a stale selection. The scene sheet also handles a rapid return to its original portrait. Destruction releases each clone's reference. |
| Prototype Appearance thumbnail | The displayed image's literal `src` selects the mask. After decoding, the displayed image and the crop source must both have natural dimensions that match the saved width and height. Shared drawing produces a data URL capped at 256 px for CSS. A ring-enabled sheet shows the native thumbnail. | Rerender, ring toggle, matching mask change and close invalidate prior work. Foundry retains its image element and source. |
| Native ring mesh | An implicit subject samples the original portrait. An explicit subject samples its own installed subject base. Both use the native subject rectangle and resolution, centering the crop in a square of side two thirds of the shorter native pixel dimension. | Subject or ownership changes can require a native redraw. Removal restores the installed native subject wrapper when still owned. [Ring subject implementation](diagrams/04-component-implementation/ring-subject-selection.md) |
| Native image transition | The incoming concrete ordinary portrait path selects the mask. The filter samples a derived square after native target preparation. Foundry supplies the outgoing mesh, effect and timing. | Completion or teardown releases the context's reference. A later draw selects the settled art. [Transition workflow](diagrams/03-workflows/interrupted-transition.md) |

For a mesh or transition, `createCrop` checks the selected cache base and intrinsic dimensions. It accepts a static image element, bitmap or PIXI SVG resource, checks any ring frame against the GPU texture-size limit and tests canvas readability before upload. A failed crop leaves native art available. Crops are shared by base identity, canonical mask and output frame. The final reference releases the derived texture and its base. [Renderer](../../scripts/mask-renderer.mjs) · [Prototype adapter](../../scripts/prototype-mask-preview.mjs) · [Observed results by role](migration-baseline.md)
