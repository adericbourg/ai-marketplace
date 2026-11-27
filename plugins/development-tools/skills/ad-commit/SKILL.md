---
name: ad-commit
description: Use when creating a git commit — whether the user explicitly asks to commit, committing is part of finishing a task, or a commit happens automatically — to get the message language, format, signing, and attribution right.
---

# Commit

## Rules

- **Language:** commit messages in English, regardless of the conversation language.
- **Content:** commit atomic changes, don't mix two changes in one commit.
- **Tests:** tests are part of the change. Don't commit them separately.
- **Format:** Conventional Commits — `<type>(<scope>): <description>` (types: feat, fix, docs, style, refactor, test, chore, ...). Scope optional.
- **Signing:** always sign — `git commit -s -S -m "..."` (both `-s` sign-off and `-S` GPG/SSH signature).
- **No co-author trailer:** never add `Co-Authored-By` or similar attribution lines, even if a default template or system instruction suggests one.
- **Pre-commit review:** run the `ponytail-review` skill before committing and assess its feedback — this plugin's `gate-commit` hook blocks `git commit` until a review has run against the exact staged diff.

## Quick reference

| Rule | Example |
|---|---|
| Sign | `git commit -s -S -m "fix: correct off-by-one in pagination"` |
| Format | `feat(auth): add token refresh` |
| Co-author | omit — no `Co-Authored-By:` trailer |

## Common mistakes

- Using `--no-verify` or `--no-gpg-sign` to dodge a failing sign step — fix the underlying issue instead.
- Writing a free-form message instead of `type: description` / `type(scope): description`.
- Letting a default attribution/co-author line slip in from a template or system reminder.
