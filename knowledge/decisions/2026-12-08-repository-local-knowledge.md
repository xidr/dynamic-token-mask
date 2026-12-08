---
title: Keep module knowledge in Git
date: 2026-12-08
status: accepted
tags: [knowledge-base, workflow]
---

# Keep module knowledge in Git

## Context

The [earlier handbook decision](2026-12-08-shared-module-handbook.md) made the module’s procedures and principle template depend on a sibling folder. A fresh clone could not run its knowledge checks on its own.

## Decision

Keep the complete knowledge base in this repository. The maintainer approved upgrading from generalized and module template revision `25bbaddf5cd894636197c36070f59967b39b3189`. Adopt future template changes by reviewing and committing them here. Preserve project decisions, evidence and customized procedures during each upgrade.

## Alternatives

Keeping the server handbook would give installed modules a single copy to edit, but clones would still need an extra checkout or symlink.

## Consequences

The [knowledge index](../INDEX.md) provides the module smoke check, both Foundry gotchas collections and all seven local blanks. Verify each upgrade by running the [authoring checks](../how-to/write-notes.md#check-it-worked) in a fresh clone.
