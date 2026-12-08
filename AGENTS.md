# Shared agent instructions

Codex reads CODEX.md. Antigravity reads GEMINI.md. Delegated roles follow their assignment.

## User-assigned role

The user chooses the role for each planner or architect chat. If the assignment is unclear, ask which role the user wants before starting either workflow.

- [Work as a planner](knowledge/how-to/work-as-a-planner.md) when the user asks you to plan a feature.
- [Work as an architect](knowledge/how-to/architecture/work-as-an-architect.md) when the user assigns architecture design, documentation, review, or a decision.

When a plan needs an architecture decision, the planner gives the user a prompt for a separate architect chat. The user brings the agreed decision back to the original planner chat and asks the planner to continue.

## What this is

Dynamic Token Mask is a standalone Foundry VTT 14 module. A JavaScript service stores one mask per exact image path in a world setting. Read README.md for implementation status. Foundry loads the local `main` checkout directly. The [environment note](knowledge/reference/environment.md) identifies the installed path. Use `git rev-parse HEAD` there to identify the deployed revision. For live checks, obtain the designated world, host and server URL from the operator and use the GM and player roles specified by the scenario.

## Commands

- Worktree setup and build: none. Foundry loads browser JavaScript directly. Tests use Node's built-in runner.
- Run: Foundry reads the live module checkout. After an approved merge, reload an authorized test world to exercise changes.
- Test (full): `node --test`. Test (targeted): `node --test tests/mask-store.test.mjs`.
- Lint: none configured. Run `node --check` on each changed JavaScript file.
- Manifest paths, JSON and translation keys: run the checks in `knowledge/how-to/develop-and-validate.md` after manifest or UI changes.

## Hard rules

- Be concise when answering the user. Lead with the answer or outcome and include only the details the user needs to understand it, verify it, or decide what to do next.
- Use English for chat unless asked otherwise. Write project notes, comments and commits in English.
- After plan approval, work in a linked task worktree on `task/<slug>`. Reuse the worktree assigned to the task at its existing path, including an IDE-managed worktree. If none is assigned, create `.worktree/<task-name>/` at the root of the module’s main checkout. Preserve unrelated changes. The user approves merges and handles pushes.
- Run the full suite before committing changes beyond Markdown. Start bug fixes with a failing test or document why the runner cannot reproduce the issue. Preserve existing test coverage.
- Foundry can serve the entire module directory. Keep secrets, private material, personal identifiers and rule-book content outside it. Keep rule books outside Data/.
- Keep the module system-independent, English and Russian translation keys aligned, and module UI CSS scoped under `.dynamic-token-mask`.
- Verify rendering in a designated test world before claiming compatibility. Obtain permission before restarting Foundry or enabling the module in a campaign. Leave unrelated systems, modules and worlds alone.
- For authorized browser validation, follow [Use Playwright MCP for Foundry checks](knowledge/how-to/use-playwright-mcp-for-foundry.md). Use isolated GM and player sessions when comparing roles, collect HTML snapshots and rendered canvas screenshots as applicable, and record observed results and pending steps by role. Keep browser profiles and artifacts outside Foundry `Data/`.
- For new soft game-rule boundaries, warn inline before confirmation and keep a visible marker on the result. Enforce technical, security, permission, idempotency and schema guards strictly.
- Apply the [adopted principles](knowledge/principles/_overview.md) in planning, implementation and review. Before a runtime feature plan, follow the [architecture checkpoint](knowledge/how-to/architecture/run-the-architect.md#planning-checkpoint).
- Confirm IDE project targeting before using symbol inspections. See `knowledge/reference/ide-tools.md`.

## Knowledge base

Start at [knowledge/INDEX.md](knowledge/INDEX.md) in the current checkout. Use its reading hints to find the relevant topic overview and notes. Search with rg, favor recent evidence, and flag contradictions. Keep project records and verification evidence in this vault. The index also links the shared Foundry module handbook for reusable procedures and gotchas.
Use topics for area overviews, reference for contracts, how-to for procedures, decisions for dated choices, features for delivered behavior, bugs for open reports and bugs/fixed for resolved reports. File surprises in gotchas.md.
Use the six local templates and the shared principle blank listed in the index. For the project agent documenting existing architecture, start at the [assignment](knowledge/architecture/_overview.md#project-agent-assignment) and follow [Document existing architecture](knowledge/how-to/architecture/document-existing-architecture.md). Use relative Markdown links with `.md` extensions. Follow the [authoring guide](knowledge/how-to/write-notes.md) and run its [checks](knowledge/how-to/write-notes.md#check-it-worked) for knowledge-base changes. Verify topic claims against code and date the evidence. Ask before large restructures. At finish, update the README and notes as applicable, then list changed files.

## Shared with other tools

AGENTS.md routes Codex to CODEX.md and Gemini to GEMINI.md. Mirror What this is, Commands, Hard rules and Knowledge base byte-for-byte in AGENTS.md and GEMINI.md. Both workflows use What to check in .agents/agents/reviewer.md.
