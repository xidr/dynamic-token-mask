---
title: Adopt the module architecture workflow and principles
date: 2026-12-08
status: accepted
tags: [architecture, principles, knowledge-base]
---

# Adopt the module architecture workflow and principles

## Context

The first handbook upgrade supplied a mask-edit trace and a principles index. The maintainer approved completing the module template at revision `75731e9526578c6d1723465d5150a36be01a48cc` on 2026-12-08 and assigned the documentation of existing architecture to the agent working in Dynamic Token Mask.

## Decision

Adopt architecture-first planning, reuse of existing owners, public API compatibility, saved-data compatibility, and pilot and caller verification for refactors. Record the module’s existing language, regression-evidence and approved-deployment commitments alongside these five principles. The [principles catalog](../principles/_overview.md) gives the scope and check for each.

Install the eight architecture subject pages, four diagram indexes and six procedures under `knowledge/`. The project agent owns the findings and diagrams. Its [assignment](../architecture/_overview.md#project-agent-assignment) starts with the existing dated trace.

## Alternatives

Keeping only the earlier overview would leave the next agent without subject pages or a documentation procedure. Importing template examples as module findings would give readers diagrams without project evidence.

## Consequences

The module keeps its local Codex and Gemini workflows, role configurations, six note blanks, validation and release procedures. Empty archive space is tracked so fresh checkouts have the full record layout. The [shared handbook decision](2026-12-08-shared-module-handbook.md) originally governed reusable guidance and the principle blank. [Keep module knowledge in Git](2026-12-08-repository-local-knowledge.md) records their current ownership. A complete template installation can be verified before the project agent completes the architecture evidence.

## Applying the template to this checkout

| Template item | Location used by Dynamic Token Mask |
|---|---|
| Vault, agent instructions and roles | The vault is `knowledge/`. The agent entry points and the nine Codex configuration and role files keep the module’s [approved workflows](2026-11-23-kb-and-workflow-setup.md), local checks and model settings. |
| General and module-specific gotchas | [Local gotchas](../gotchas.md) retain module evidence and link to both Foundry gotchas collections. |
| Validation, commits, merge and deployment | [Local commands](../how-to/develop-and-validate.md), [live-check evidence](../how-to/use-playwright-mcp-for-foundry.md) and [the local merge runbook](../how-to/merge-a-task-branch.md) own project details. The [knowledge index](../INDEX.md#how-to) lists the commit, deployment, browser and live-check procedures. |
| Module guide and smoke checklist | The [module overview](../topics/module/_overview.md) and [editor smoke check](../how-to/develop-and-validate.md#editor-smoke-check) identify the representative runtime contribution and lead to the common module checklist. |
| Record directories and blanks | Existing records track the nonempty directories. `archive/.gitkeep` tracks the empty archive. The [template inventory](../INDEX.md#templates) lists the six customized blanks and the local principle blank. |
