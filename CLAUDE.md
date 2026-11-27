# ai-marketplace

## Commit types
Files under `plugins/<plugin>/` (SKILL.md, hooks, plugin.json...) are the shipped product, even when they are Markdown.
release-please only releases a plugin on `feat`, `fix` or a breaking change.

- New skill, or new behavior in a skill/hook → `feat(<skill or plugin>)`
- Correction of an existing skill/hook behavior → `fix(<skill or plugin>)`
- `docs` only for files that are not shipped in a plugin (root `README.md`, this file)

## OpenCode
The root `package.json` and `opencode/` make the repo an OpenCode plugin. They are shipped product too: use `feat`/`fix(<plugin>)` with the plugin whose behavior changes. OpenCode tracks `#main`, so release-please doesn't need to release them. Run `npm test` after changing them.
