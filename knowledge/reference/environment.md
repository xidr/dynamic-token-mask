---
title: Environment
created: 2026-10-22
updated: 2026-12-08
tags: [foundry, paths]
status: active
source: Project setup conversation and existing server knowledge, 2026-10-22
---

# Environment

**TL;DR:** This repository is also the live module installation. Keep public-safe documentation here and keep private material outside Foundry's served data tree.

## Details

| Purpose | Path |
| --- | --- |
| Module project | `/opt/foundry-dev/foundrydata/Data/modules/dynamic-token-mask` |
| Foundry application | `/opt/foundry-dev/foundryvtt` |
| Foundry data | `/opt/foundry-dev/foundrydata` |
| Other modules | `/opt/foundry-dev/foundrydata/Data/modules` |
| Dark Heresy system and existing server knowledge | `/opt/foundry-dev/foundrydata/Data/systems/dark-heresy` |
| Rule books, outside served data | `/opt/foundry-dev/books` |

Historical server knowledge (2026-10-22) records Foundry VTT 14.367 and the `foundry` systemd service, running as user `foundry`. Recheck the installed version and service state when needed; setup did not restart or enable anything.

The user's table uses Russian and English. This module is system-independent; Dark Heresy-specific rules and deployment conventions are not module requirements. No dedicated module test world has been selected.

Foundry serves files from its data directories, including Markdown notes. Do not store credentials, private campaign details, personal IDs, PDFs or extracted rule-book text here. Do not assume `.gitignore` provides HTTP access protection.

## Worktree handbook links

The installed module and the shared handbook are siblings under `Data/modules/`. Module links use the same layout in a linked worktree. For a new project-root worktree this puts the handbook link in `.worktree/knowledge-base`. For an already assigned worktree it uses that checkout’s existing parent. Run the command from the task checkout. If the sibling path is occupied by a different file or directory, report the conflict to the user before changing it.

```bash
handbook=/opt/foundry-dev/foundrydata/Data/modules/knowledge-base
checkout=$(git rev-parse --show-toplevel)
sibling=$(dirname "$checkout")/knowledge-base
test -f "$handbook/INDEX.md" && { test "$sibling" -ef "$handbook" || ln -sT -- "$handbook" "$sibling"; }
```

## Related

- [Develop and validate](../how-to/develop-and-validate.md)
- [IDE tools](ide-tools.md)
