---
name: ad-plan-test
description: Use when writing an implementation plan (plan mode, a plan file, writing-plans) that writes code or changes tests, to list the tests the change creates and updates so the plan reviewer sees the real scope of the change. Not for plans that touch no code.
---

# Plan tests

A reviewer reads a plan's test list to see what the change really does. Give them that list.

## Rules

- **Scope:** only when the plan writes code or changes tests. Otherwise add nothing.
- **Section:** add a `## Tests` section with two lists, **New** and **Updated**, grouped by test file.
- **Names only:** the exact test names as they will appear in code, following the project's naming convention. No bodies, assertions, setup or explanations.
- **Renames:** write `oldName → newName`.
- **No test change:** write `None` and one line saying why, so the reviewer knows it was considered.

## Example

```markdown
## Tests

**New**
- `src/test/.../InvoiceServiceTest.java`
  - `total_ofEmptyInvoice_returnsZero`

**Updated**
- `src/test/.../InvoiceMapperTest.java`
  - `map_ofInvoice_mapsAllFields`
  - `map_ofNullCurrency_throws → map_ofNullCurrency_defaultsToEuro`
```
