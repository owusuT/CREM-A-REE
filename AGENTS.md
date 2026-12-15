# Website workspace instructions

Read `WEBSITE_EVALUATION.md` before working on these websites. It records the project inventory, design preferences, structure, repository boundaries, known limitations, and verification workflow. Update it when those facts change.

## Required completion workflow

- Keep the Google Stitch API key local to this Windows user. This rule applies to every repository in this workspace, including explicit requests to push, open pull requests, or deploy. Never put the key or its encrypted copy in Git, GitHub, browser code, build artifacts, logs, or documentation.
- Local tools that need Stitch can read the Windows user-encrypted file at `%LOCALAPPDATA%\Hawker\website-dev\stitch.dpapi` with PowerShell's `ConvertTo-SecureString`. Pass the recovered value only to the process using Stitch. Before a push, review the staged files and outgoing commits for credentials without printing secret values.

- Identify the owning repository, branch, remote, and existing user changes before editing. This workspace contains separate repositories. Do not mix their files, histories, or publishing destinations.
- Fetch the intended remote and check for incoming changes. Preserve unrelated local work. Reconcile relevant incoming changes without overwriting either side; never force-push or reset user work.
- Review the result against the user's request and the website guide. Fix issues introduced by the change and check whether any necessary corrections remain before finishing.
- Use appropriate checks: relevant builds or syntax checks, final diff review, and `git diff --check`. For visual or interactive changes, verify the affected page and controls in the browser on desktop and narrow mobile widths, including overflow and console errors.
- Always commit completed authorized changes and push to the correct GitHub remote and branch unless the user explicitly requests local-only work. This is a standing instruction; do not ask again for routine pushes. Stage specific task files, not every file in the mixed workspace.
- Verify that the intended remote branch matches the local commit after pushing and inspect the final Git status. Check relevant configured deployment results. Do not confuse a pushed repository with a live website.
- If no changes are necessary, verify that state without creating empty commits. Report any remaining issues or blockers accurately. Do not claim GitHub, tests, or deployment succeeded without checking.
- These checks run as part of each task; no scheduled background monitoring is implied.

## Design and structure

Prefer lightweight HTML/CSS/JavaScript when sufficient, distinct branding for each business, large clear titles, readable supporting text, thoughtful spacing, and useful calls to action. Use authentic, plain-language copy that shows each business's craft. Make navigation, forms, and buttons work and remain readable on narrow screens. Keep concepts and demos clearly labelled. Keep shared page styling consistent and new page links relative for static hosting.

## graphify

- **graphify** (`~/.Codex/skills/graphify/SKILL.md`) — any input to a knowledge graph. Trigger: `/graphify`.
- When the user types `/graphify`, use the installed graphify skill or instructions before doing anything else.

## Chrome extension interface preference

- When building Chrome extensions, prefer a browser-wide side panel opened from the toolbar icon for interfaces used while browsing. Keep the open form and any draft in view as the user navigates or switches tabs in the same Chrome window.
- Make the side panel readable at narrow widths. Stack the title and settings button, allow action buttons to wrap, and prevent horizontal overflow.
