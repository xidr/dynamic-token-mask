---
title: Use the shared module handbook
date: 2026-12-08
status: replaced
replaced_by: 2026-12-08-repository-local-knowledge.md
tags: [knowledge-base, workflow]
---

# Use the shared module handbook

## Context

The modules directory has a shared handbook for reusable Foundry guidance. Dynamic Token Mask has six customized note blanks, local authoring checks and dated evidence from GM and player sessions. The maintainer approved integrating the module with the handbook on 2026-12-08 using module template revision `75731e9526578c6d1723465d5150a36be01a48cc`.

## Decision

Link reusable procedures, gotchas and the principle blank to their owners in the handbook. Keep the six existing blanks in this vault. Use the shared principle blank for a new locally approved rule and record the approval in the module. This extends the template inventory in [Common conventions for module knowledge](2026-11-23-v13-knowledge-conventions.md).

## Alternatives

Copying the handbook into the module would give standalone checkouts a local copy but require maintaining two versions of each shared procedure. Switching entirely to shared blanks would discard the project-specific prompts in the six existing blanks.

## Consequences

The [knowledge index](../INDEX.md) leads to both collections. Module-specific procedures, decisions and verification evidence stay at their existing paths. At the time, a linked checkout needed access to the handbook as a sibling for its documentation checks. [Keep module knowledge in Git](2026-12-08-repository-local-knowledge.md) supersedes this arrangement.
