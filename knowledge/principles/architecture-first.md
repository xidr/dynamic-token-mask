---
title: "Architecture first"
created: 2026-12-08
updated: 2026-12-08
tags: [principles]
status: active
source: ../decisions/2026-12-08-module-architecture-and-principles.md
---

# Architecture first

Before a runtime change, trace the normal entry points, identify the current owner and compare caller expectations with the approved contract. If a contract is missing or changes, take that question through the [planner checkpoint](../how-to/architecture/run-the-architect.md#planning-checkpoint). Builders choose private implementation details within the agreed contract.

## Check

Name the contract, owner, affected callers and an observable check for each caller in the plan. Consult the [architecture task index](../architecture/_overview.md#task-index).

[Local adoption decision](../decisions/2026-12-08-module-architecture-and-principles.md)
