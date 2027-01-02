# Portfolio collaboration

Start at [AGENTS.md](AGENTS.md). The [public project index](src/projects.js) owns display IDs, categories and statuses. [Story content](src/stories.js) and [project sections](src/project-sections.js) own public copy. [PROJECT_STATUS.md](PROJECT_STATUS.md) records public milestones. The owner-only Portfolio Control Centre owns workstreams, ownership, private decisions and outstanding work. The owner can share its location or connect its private repository. Independent project instructions and release records remain canonical for their respective apps.

## Start, verify and hand off

1. Match the task to a project ID. Read the control record and relevant source instructions. Check repository, branch, base revision, local changes, recent handoffs and open work. A contribution alone does not establish ownership. Confirm authorization before editing an uncertain or shared workstream.
2. Use a separate checkout for parallel work. Keep changes inside the authorized scope and preserve existing project decisions. Escalate product changes, paid services, release approval or ownership changes to the portfolio owner. Use free services within their actual limits and label any fallback.
3. Run the project's applicable checks and record the command, conditions and observed outcome. For public portfolio changes run `node scripts/check.mjs` and verify affected routes, keyboard controls and responsive views.
4. Record the project ID, task, scope, authorization, starting and resulting revisions, changes, checks, decisions, open issues and reproducible next step. Use the existing private milestone inbox where available. Add a public-safe entry to [PROJECT_STATUS.md](PROJECT_STATUS.md) for meaningful site changes. The designated reviewer handles publication.

Public source and Git history are visible. Keep private records, access details, real profile data, logs and credentials in their authorized private workspaces. Use a separate, explicitly private GitHub repository for durable shared control records if the owner approves. Use the local Control Centre until a private remote is available.

## Native instruction discovery

- [Codex](https://developers.openai.com/cookbook/examples/codex/prompting/readme) loads AGENTS.md from the project hierarchy in a repository coding session.
- [Claude Code](https://code.claude.com/docs/en/how-claude-code-works) loads CLAUDE.md. This repo imports AGENTS.md from it.
- [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) loads GEMINI.md and its imports. [Antigravity](https://antigravity.google/docs/customization-discovery/) discovers AGENTS.md and GEMINI.md in supported workspace sessions.

These entry points require repository access. For a standalone Claude or Gemini chat used for portfolio work, connect or open the source repository and set this file as the standing portfolio reference once. Start each task by opening that reference and the project source. If the environment cannot fetch either reference, use its repository coding environment. Agents can report which file loaded. Git history and CI cannot establish which model performed the work.

## Validation scope

The source check validates registry IDs, categories, statuses, page fields, checkable local assets and demos, and existing scorecard totals. CI runs it for pull requests with read-only permissions. Remote link availability is a point-in-time smoke check. Verify approved scope, ownership, sensitive changes and deployment through review. Local checks cannot prove a deploy points at a given commit, identify arbitrary secrets, or enforce access in other repositories.

Run "node scripts/check-review.mjs <base-commit>" on a tracked review diff. It requires a milestone update for project content changes and flags common credential patterns and private paths in the diff. It does not verify that a record is truthful or replace secret scanning and review.
