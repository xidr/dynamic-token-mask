---
title: Adopted project principles
created: 2026-12-08
updated: 2026-12-08
tags: [principles, workflow]
status: active
---

# Adopted project principles

Use the linked local rule or decision to check what the maintainer has adopted.

## Module-specific rules

| Subject | Local rule and source |
|---|---|
| System independence | Keep the masking feature usable independently of the host game system. [Standalone module](../decisions/2026-10-22-standalone-module.md) |
| Soft game rules | Warn before confirmation and keep the result marked. Enforce permission and schema guards strictly. [Accepted warning policy](../decisions/2026-11-23-warn-not-block.md) |

## Principles adopted from the module template

- [Approved deployment](approved-deployment.md) — approval and revision checks. Read when: preparing or delivering a change to the live module.
- [Architecture first](architecture-first.md) — runtime planning checkpoint. Read when: planning changes to runtime contracts.
- [Public module API](public-module-api.md) — consumer-facing behavior. Read when: changing an entry point exposed to other modules or macros.
- [Refactor pilots and caller verification](refactor-pilot-and-caller-verification.md) — evidence for staged changes. Read when: rolling a changed contract out to multiple callers.
- [Regression evidence](regression-evidence.md) — reproduction and verification. Read when: fixing a bug or making a rendering claim.
- [Reuse existing owners](reuse-existing-owners.md) — shared responsibilities. Read when: changing behavior shared by several entry points.
- [Saved data compatibility](saved-data-compatibility.md) — legacy readers and migrations. Read when: changing reads, writes or migrations of stored masks.
- [Working and player-facing languages](languages.md) — working language and module locales. Read when: writing project material or changing localized controls.

For a new standing rule, record the maintainer’s approval, fill in the shared principle blank and register the local note here. See [Write project notes](../how-to/write-notes.md#templates).
