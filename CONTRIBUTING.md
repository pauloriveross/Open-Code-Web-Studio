# Contributing to OpenCode Web Studio

Thanks for your interest in improving the studio. This template is designed to be customized, so contributions of all sizes are welcome.

## What Lives Here

- `.opencode/agents/` — agent definitions (markdown with frontmatter)
- `.opencode/commands/` — slash commands
- `.opencode/skills/` — reusable knowledge
- `.opencode/plugin/` — TypeScript plugins
- `docs/rules/` — path-scoped rules
- `docs/templates/` — document templates

## Adding a New Agent

1. Decide the tier: Director (T1), Department Lead (T2), or Specialist (T3).
2. Create the file at `.opencode/agents/tier-{1,2,3}-agnostic/<name>.md`.
3. Frontmatter (valid keys only):
   ```yaml
   ---
   description: One-line summary, front-loaded with trigger keywords
   mode: subagent
   model: anthropic/claude-sonnet-4-6
   temperature: 0.2
   permission:
     edit: ask
     bash: ask
   color: "#RRGGBB"
   ---
   ```
4. Body = system prompt. Follow the `Question → Options → Decision → Draft → Approve` protocol.
5. Document delegation relationships in a `Delegation Map` section at the bottom.
6. Validate against `https://opencode.ai/config.json` — unknown frontmatter fields are silently dropped (or passed to `options`).

## Adding a New Command

1. Create `.opencode/commands/<name>.md`.
2. Frontmatter: `description` only.
3. Body = the prompt the model receives when the user invokes `/name`.
4. Group by category (onboarding, product, design, architecture, stories, reviews, qa, production, release, content, team).

## Adding a New Skill

1. Create `.opencode/skills/<name>/SKILL.md`.
2. Frontmatter: `name`, `description` (required), optional `license`, `compatibility`, `metadata`.
3. The `description` is effectively required: skills without one are filtered out. Front-load trigger keywords.
4. Body = the knowledge to inject.

## Adding a New Plugin

1. Create `.opencode/plugin/<name>.ts`.
2. Export a function matching `Plugin` from `@opencode-ai/plugin`:
   ```ts
   import type { Plugin } from "@opencode-ai/plugin"
   export default (async ({ client, project, directory, $ }) => {
     return {
       "tool.execute.before": async (input, output) => { /* ... */ },
     }
   }) satisfies Plugin
   ```
3. Register it in `.opencode/plugin/index.ts` by importing and adding to the returned hooks.
4. `opencode` auto-discovers any `*.ts` file in `.opencode/plugin/` and `.opencode/plugins/`.
5. Run `npm run typecheck` to verify.

## Adding a New Path-Scoped Rule

1. Create `docs/rules/<area>.md` with the standards.
2. Add the path → rule mapping in `.opencode/plugin/path-scoped-rules.ts`.

## Adding a New Template

1. Create the file under `docs/templates/<name>.md`.
2. Include placeholders in `{{double-braces}}`.
3. Reference it from the relevant command prompt.

## Style

- Markdown, no comments in code unless asked.
- Sentence case for headings.
- Active voice. "React renders the component" not "The component is rendered by React."
- One blank line between sections.

## Pull Requests

- One logical change per PR.
- Include before/after rationale in the PR description.
- Reference any related issue.
- All commands must still validate against the opencode schema.

## Reporting Issues

Use [GitHub Issues](../../issues). For security vulnerabilities, see [SECURITY.md](SECURITY.md).
