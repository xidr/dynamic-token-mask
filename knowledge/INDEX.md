# Index

Use the **Read when** hints to find the notes you need. The [authoring guide](how-to/write-notes.md) covers links, templates and validation.

## Start here

| Task | Read |
|---|---|
| Understand the module or trace a mask from editor to token | [Module overview](topics/module/_overview.md) · [Architecture](architecture/_overview.md) · [Verification and open checks](architecture/migration-baseline.md#documentation-review) |
| Document the module architecture | [Project agent assignment](architecture/_overview.md#project-agent-assignment) · [Document existing architecture](how-to/architecture/document-existing-architecture.md) |
| Check a project rule or investigate a known failure | [Adopted principles](principles/_overview.md) · [Dynamic Token Mask gotchas](gotchas.md) |
| Test a change or repeat the editor smoke check | [Develop and validate](how-to/develop-and-validate.md) |
| Find reusable Foundry procedures, gotchas and note blanks | [Module smoke check](how-to/check-a-foundry-module.md) · [Gotchas](#gotchas) · [Templates](#templates) |

## Project guides

- [Adopted principles](principles/_overview.md) — local rules and their approval sources. Read when: planning or reviewing a change.
- [Architecture](architecture/_overview.md) — manifest, hooks, storage and rendering ownership. Read when: tracing a mask change through the module.

## Topics

- [Gemini Swarm](topics/gemini-swarm-workflow.md) — models, roles and user approvals. Read when: planning or reviewing in Antigravity.
- [Model calibration](topics/model-calibration/_overview.md) — finished tasks by tool. Read when: recording a finished task or comparing builder tiers.
- [Module](topics/module/_overview.md) — scope, implementation and open design questions. Read when: changing module behavior.

## Reference

- [Environment](reference/environment.md) — checkout paths, live-directory constraints and languages. Read when: locating or configuring the module.
- [File picker integration](reference/file-picker-integration.md) — v14 hooks, row paths and adapter lifecycle. Read when: changing the picker integration.
- [IDE tools](reference/ide-tools.md) — project targeting and connection checks. Read when: inspecting symbols through the IDE.
- [Mask storage](reference/mask-storage.md) — implemented schema, API, validation and concurrency limits. Read when: calling or changing the mask store.
- [Working agreements](reference/working-agreements.md) — project approvals and handling soft rule boundaries. Read when: designing an interactive flow or handing off work.

## How-to

- [Check an enabled Foundry module](how-to/check-a-foundry-module.md) — runtime and content smoke cases. Read when: selecting a representative action.
- [Check and commit](how-to/commit-and-test.md) — checks by change type. Read when: preparing a tested revision.
- [Deploy to live](how-to/deploy-to-live.md) — installed revision and client checks. Read when: verifying an approved deployment.
- [Develop and validate](how-to/develop-and-validate.md) — local checks and runtime validation. Read when: testing a module change.
- [Merge a task branch](how-to/merge-a-task-branch.md) — approval, checks and cleanup. Read when: preparing or carrying out an approved merge.
- [Run live Foundry checks](how-to/run-live-foundry-checks/run-live-foundry-checks.md) — fixture, role and persistence evidence. Read when: planning or reporting a live check.
- [Use Playwright MCP for Foundry checks](how-to/use-playwright-mcp-for-foundry.md) — isolated browser sessions, stdio fallback and GM/player evidence. Read when: verifying Foundry controls or rendered token art.
- [Verify mask borders in Foundry](how-to/verify-mask-borders.md) — GM and owning-player checks for the border controls and native render paths. Read when: verifying borders in a designated world.
- [Verify mask shapes in Foundry](how-to/verify-mask-shapes.md) — GM and owning-player checks for all four outlines. Read when: verifying mask shapes in a designated world.
- [Verify native dynamic rings in Foundry](how-to/verify-native-dynamic-rings.md) — subject matrix, native ring baseline and both client roles. Read when: verifying ring framing and artwork in a designated world.
- [Verify native token previews and transitions in Foundry](how-to/verify-native-token-previews-and-transitions.md) — role-based checks for held drags, configuration and image transitions. Read when: verifying native token workflows in a designated world.
- [Verify static token masks in Foundry](how-to/verify-static-token-masks.md) — GM and player runtime checks. Read when: verifying the renderer in a designated world.
- [Verify the portrait mask editor in Foundry](how-to/verify-portrait-mask-editor.md) — preview, persistence and error checks. Read when: verifying the editor in a designated world.
- [Work as a planner](how-to/work-as-a-planner.md) — feature scope, architecture handoff and plan approval. Read when: the user assigns you the planner role.
- [Write project notes](how-to/write-notes.md) — templates and index coverage. Read when: writing, moving or reviewing notes.

## Architecture procedures

- [Design a new architecture](how-to/architecture/design-a-new-architecture.md) — target design procedure. Read when: designing a new capability or changing ownership.
- [Document existing architecture](how-to/architecture/document-existing-architecture.md) — source and caller tracing. Read when: starting the project-agent documentation assignment.
- [Resolve a planner’s architecture question](how-to/architecture/resolve-a-planner-architecture-question.md) — design decision handoff. Read when: settling a caller or ownership question.
- [Review architecture documentation](how-to/architecture/review-architecture-documentation.md) — evidence and navigation checks. Read when: checking architecture claims against the implementation.
- [Run the planner’s architecture checkpoint](how-to/architecture/run-the-architect.md) — existing contract assessment. Read when: preparing a runtime feature plan.
- [Work as the project architect](how-to/architecture/work-as-an-architect.md) — architect assignment guide. Read when: choosing a design, documentation or review assignment.

## Features

- [Colored mask borders](features/colored-mask-borders.md) — optional inward borders for all four shapes. Read when: changing, using or verifying mask borders.
- [File picker mask controls](features/file-picker-mask-controls.md) — GM edit buttons, indicators and validation. Read when: using or verifying picker controls.
- [Native dynamic rings](features/native-dynamic-rings.md) — implicit and explicit subjects, crop lifetime and runtime evidence. Read when: changing or verifying native ring masking.
- [Native token previews and transitions](features/native-token-previews-and-transitions.md) — crop behavior in drags, configuration and native animation. Read when: changing or verifying native token previews or transitions.
- [Per-image mask storage](features/per-image-mask-storage.md) — shipped behavior and limits. Read when: changing how masks are stored or updated.
- [Portrait mask editor](features/portrait-mask-editor.md) — GM image framing, crop preview and shared-mask editing. Read when: changing or using the editor.
- [Static token renderer](features/static-token-renderer.md) — shared crops for ordinary static scene tokens. Read when: changing or verifying token rendering.

## Open bugs

No open bug records.

## Gotchas

- [Foundry gotchas](reference/foundry-gotchas.md) — behavior across packages. Read when: investigating a recurring Foundry trap.
- [Gotchas](gotchas.md) — resolved paths, concurrent writers, application windows and preview textures. Read when: looking up known traps.
- [Module integration gotchas](reference/module-gotchas.md) — pack translations, host readiness and item drops. Read when: investigating module integration.

## Decisions

- [Adopt the module architecture workflow and principles](decisions/2026-12-08-module-architecture-and-principles.md) — local adoption and project-agent responsibility. Read when: checking the scope of the template upgrade.
- [Augment native file picker rows](decisions/2026-11-23-native-file-picker-rows.md) — hook-based integration, exact paths and window ownership. Read when: changing the picker integration.
- [Common conventions for module knowledge](decisions/2026-11-23-v13-knowledge-conventions.md) (replaced in part by [Use the shared module handbook](decisions/2026-12-08-shared-module-handbook.md)) — the successor added the principle blank, which is now tracked locally. The link and decision conventions still apply. Read when: writing, moving or reviewing notes.
- [Draw borders inside the mask outline](decisions/2026-11-24-inward-mask-borders.md) — shared crop geometry and lazy version 3 migration. Read when: changing how borders are drawn or stored.
- [Frame targets in native token transitions](decisions/2026-11-24-native-token-transition-targets.md) — filter identity and texture lifetimes. Read when: changing how native transitions get their crops.
- [Keep module knowledge in Git](decisions/2026-12-08-repository-local-knowledge.md) — repository ownership and template upgrades. Read when: upgrading this vault.
- [Keep the square sampling frame for all mask shapes](decisions/2026-11-24-mask-shapes-square-frame.md) — common geometry and lazy storage migration. Read when: changing shape framing or the mask schema.
- [Knowledge base and workflow setup](decisions/2026-11-23-kb-and-workflow-setup.md) (replaced in part by [Common conventions for module knowledge](decisions/2026-11-23-v13-knowledge-conventions.md)) — the successor adopts relative Markdown links, `INDEX.md`, six templates and standardized decision records. Read when: tracing Codex and Gemini roles, approvals or calibration.
- [Select mask sources for native dynamic rings](decisions/2026-11-24-native-dynamic-ring-subjects.md) — portrait and subject identity and native texture ownership. Read when: changing how ring subjects are resolved or restored.
- [Share crop drawing and check editor snapshots in the write queue](decisions/2026-11-23-portrait-editor-preview-and-writes.md) — shared preview drawing and conditional writes. Read when: changing how the editor draws crops or saves and removes masks.
- [Standalone module](decisions/2026-10-22-standalone-module.md) — independent module and repository. Read when: tracing the module's relationship to Foundry systems.
- [Use derived mesh textures for static token crops](decisions/2026-11-23-static-token-mesh-crops.md) — crop framing and resource ownership. Read when: changing how the renderer builds or releases a crop.
- [Use the shared module handbook](decisions/2026-12-08-shared-module-handbook.md) (replaced by [Keep module knowledge in Git](decisions/2026-12-08-repository-local-knowledge.md)) — former server handbook arrangement. Read when: history only.
- [Warnings for soft game rules](decisions/2026-11-23-warn-not-block.md) — inline warnings and persistent markers. Read when: adding a soft game-rule boundary.

## Templates

- [Bug-Report template](templates/bug.md)
- [Decision template](templates/decision.md)
- [Feature template](templates/feature.md)
- [How-To template](templates/how-to.md)
- [Principle template](templates/principle.md)
- [Reference template](templates/reference.md)
- [Topic template](templates/topic.md)

Retired records belong in `archive/`. Open `knowledge/` as an Obsidian vault.
