# ai-marketplace

A personal Claude Code plugin marketplace.

## Installation

```bash
# 1. Register this marketplace (run once, from any directory)
/plugin marketplace add https://github.com/adericbourg/ai-marketplace

# 2. Install a plugin
/plugin install web-development@ai-marketplace
```

## Using with OpenCode

The repo root is also an OpenCode plugin (`opencode/plugin.mjs`). It registers every skill below and the `development-tools` commit gate.

```bash
opencode plugin add @dietrichgebert/ponytail             # required: the commit gate waits for its ponytail-review skill
opencode plugin add github:adericbourg/ai-marketplace#main
```

- **Updates:** OpenCode checks unpinned Git plugins for updates at startup. To install them without being asked, set `"update": "auto"` in `~/.config/opencode/opencode.json`. Otherwise, run `opencode plugin update`. In both cases, restart OpenCode to activate the update.
- **Skill names:** OpenCode has no `plugin:skill` namespacing, so the git skills carry an `ad-` prefix to avoid clashing with other skills.

## Plugins

### `web-development`

Web development helpers.

| Skill | When to use |
|---|---|
| `web-eco-design` | When designing, building, or reviewing a web service and you want to apply eco-design / sustainability / green-IT best practices. Covers all 10 stages of the Designers Éthiques eco-design guide, plus curated tools and reference frameworks. |
| `low-tech-web` | When deliberately building a minimal, resilient or long-lived site under hard constraints (poor/intermittent network, old or low-power devices, off-grid power, no-build/no-JS, strict page-weight budgets). |

### `development-tools`

Development tools.

Depends on the `ponytail` marketplace. Register it before installing:

```bash
/plugin marketplace add DietrichGebert/ponytail
```

| Skill | When to use |
|---|---|
| `ad-commit` | When creating a git commit — whether explicitly requested, part of finishing a task, or automatic — to get the message language, format, signing, and attribution right. |
| `ad-pull-request` | When creating a pull-request (or merge-request) — whether explicitly requested or as the final step of finishing a task — to get the title language, format, and description content right. |
| `ad-plan-test` | When writing an implementation plan that writes code or changes tests, to list the names of the tests it creates and updates so the plan reviewer sees the real scope of the change. |

### `documentation`

Documentation helpers.

| Skill | When to use |
|---|---|
| `obsidian-sheet` | When you want to save, capture, or summarize the current conversation as a note (sheet) in an Obsidian knowledge base. Takes the vault directory as argument, or reads it from memory / CLAUDE.md. Without vault access (e.g. Claude Chat), it outputs the note for you to paste. |
| `tech-writing` | When writing, editing, or reviewing software engineering documentation (READMEs, how-to guides, runbooks, ADRs, design docs, API docs, code comments) that must be clear, concise and scannable. Ends with a verification checklist. Follows the input language, English by default. |
| `design-doc-checklist` | When writing or finalizing a tech design doc, to validate that all necessary topics are covered (error handling, authentication, testing, observability, backup, cost, incident management...). Topics that don't apply must still be named, with a one-sentence rationale. |
