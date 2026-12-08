---
title: Dynamic Token Mask architecture
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, module]
status: active
---

# Dynamic Token Mask architecture

The [manifest](../../module.json) loads [scripts/main.js](../../scripts/main.js) directly. Version 0.1.0 declares Foundry 14 as its minimum and leaves the verified version unset. It declares English and Russian, a stylesheet, and no required host system, package dependencies or compendium packs. The [module overview](../topics/module/_overview.md) records the Foundry builds and client roles actually exercised.

## Project agent assignment

Document Dynamic Token Mask’s existing architecture from this module’s checkout. Follow [Document existing architecture](../how-to/architecture/document-existing-architecture.md) and the [adopted principles](../principles/_overview.md). Record the commit you inspect in the [implementation baseline](migration-baseline.md).

Start with the dated mask-edit trace below. Check its callers against current source, then populate the applicable subject pages and diagram levels. Link each finding to a source path and symbol, relevant decision, test or dated GM/player observation. Identify the revision for each kind of evidence. Record any untraced paths or unanswered questions. Use the delivery plan when a future change has approval.

Finish by following [Review architecture documentation](../how-to/architecture/review-architecture-documentation.md) and running the [knowledge checks](../how-to/write-notes.md#check-it-worked). Return the documented revision, changed pages, and remaining gaps.

## Task index

- [Architecture delivery plan](refactor-plan.md) — approved work and its pilot callers. Read when: planning an approved change to an architecture contract.
- [Component boundaries](component-boundaries.md) — responsibilities and handoffs. Read when: finding a component owner and the callers that depend on it.
- [Content and compatibility](content-and-compatibility.md) — record identities and consumers. Read when: checking an existing saved mask or a consumer contract.
- [Foundry integration](foundry-integration.md) — registrations and runtime dependencies. Read when: tracing a hook, setting, control or public API.
- [Implementation baseline](migration-baseline.md) — revision and evidence inventory. Read when: recording what a specific revision and test actually establish.
- [Module map](current-system-map.md) — package scope and entry points. Read when: identifying the package boundary and its entry points.
- [Rules and resolution](rules-and-resolution.md) — inputs, calculations and outcomes. Read when: tracing a framing or crop calculation.
- [State and authority](state-and-authority.md) — permissions, persistence and visibility. Read when: identifying readers, writers and state lifetimes.

## Diagrams

- [Level 1 · Module in Foundry](diagrams/01-system/_overview.md) — package context. Read when: mapping the module, its users and its Foundry environment.
- [Level 2 · Subsystems](diagrams/02-subsystems/_overview.md) — component interactions. Read when: mapping responsibilities and handoffs between components.
- [Level 3 · Workflows](diagrams/03-workflows/_overview.md) — action sequences. Read when: tracing one action to its visible or persisted result.
- [Level 4 · Component implementation](diagrams/04-component-implementation/_overview.md) — source symbols, branches and observable results. Read when: tracing how the store or renderer delivers a guarantee to its caller.

## Procedures

Use the [architect assignment guide](../how-to/architecture/work-as-an-architect.md) to choose between documenting existing code, designing a change and reviewing a baseline. For a runtime feature plan, start with the [planner checkpoint](../how-to/architecture/run-the-architect.md#planning-checkpoint).

## Verified starting points

### Trace a caller

- A ring with explicit subject B uses B’s mask and source pixels. Follow [ring subject selection](diagrams/04-component-implementation/ring-subject-selection.md) to compare it with an implicit subject and an ordinary portrait.
- A legacy circle keeps its stored version when read. Follow [read a legacy circle](content-and-compatibility.md#read-a-legacy-circle) from world startup to the first token draw or API read.
- A superseded fade can finish loading after the next update. Follow the [interrupted image transition](diagrams/03-workflows/interrupted-transition.md) to see who can still install or restore its target.
- For other callers start with the [Foundry event inventory](foundry-integration.md) and [crop consumers](rules-and-resolution.md#where-each-caller-draws).

### Follow a mask edit

Start with the [module context](diagrams/01-system/module-context.md) and follow **Next level** through the components, picker save and the store’s conditional-write implementation. The workflow traces use `dc9a20d`. Level 4 was checked at `b288b0f`, with the same runtime code and tests. The [implementation baseline](migration-baseline.md) distinguishes source evidence from observed client behavior.

| Step | Owner and contract |
|---|---|
| Register storage and controls | On `init`, the entry script registers the world setting and exposes `masks` and `openEditor` on the module API. On `setup` it registers the restricted GM editor menu. [Storage contract](../reference/mask-storage.md) |
| Open and frame an image | The [file picker adapter](../../scripts/mask-file-picker.mjs) opens the editor for an exact resolved path. The [editor](../../scripts/mask-editor.mjs) uses [mask geometry](../../scripts/mask-geometry.mjs) and the renderer’s crop drawing for its preview. [Picker integration](../reference/file-picker-integration.md) · [Portrait mask editor](../features/portrait-mask-editor.md) |
| Save once for the world | The [mask store](../../scripts/mask-store.mjs) checks the GM’s expected snapshot in the write queue. Setting changes notify clients which paths changed. Concurrent GM clients have separate queues. [Schema, authority and concurrency limits](../reference/mask-storage.md) |
| Redraw affected art | At `ready`, the entry script initializes the store and creates the [canvas renderer](../../scripts/mask-renderer.mjs) and [prototype thumbnail adapter](../../scripts/prototype-mask-preview.mjs). A mask change refreshes matching picker rows, previews and tokens. Foundry owns the original art and token transforms. [Static crops](../features/static-token-renderer.md) · [Ring subjects](../features/native-dynamic-rings.md) · [Previews and transitions](../features/native-token-previews-and-transitions.md) |

Source trace rechecked on 2026-12-08 at `dc9a20d`. The [documentation review](migration-baseline.md#documentation-review) records the reader routes, diagram checks and limits of the live evidence. To observe this path in Foundry, follow the [editor smoke check](../how-to/develop-and-validate.md#editor-smoke-check).
