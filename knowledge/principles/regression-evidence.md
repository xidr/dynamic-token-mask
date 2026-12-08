---
title: "Regression evidence"
created: 2026-12-08
updated: 2026-12-08
tags: [principles]
status: active
source: ../decisions/2026-12-08-module-architecture-and-principles.md
---

# Regression evidence

This module adopts the handbook’s [regression evidence principle](../../../knowledge-base/principles/regression-evidence.md). Follow the [agent hard rules](../../AGENTS.md#hard-rules) for reproducing failures. Record why a runner cannot reproduce a live-only issue and exercise the affected path in a designated world.

## Check

Attach before-and-after evidence to the bug record. For rendering, identify the deployed revision, Foundry build, role, action and observed result. Use [local validation](../how-to/develop-and-validate.md) for module commands and runtime checks.

[Local adoption decision](../decisions/2026-12-08-module-architecture-and-principles.md)
