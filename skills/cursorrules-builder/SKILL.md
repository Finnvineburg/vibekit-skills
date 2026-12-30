---
name: cursorrules-builder
description: "Audit project conventions and generate Cursor or Windsurf rules when a repository needs editor guardrails."
---

# Cursor & Windsurf Rules

## Inspect

Compare the formatter, lint config, strictness flags, route tree, and two representative features. Identify where types, styles, and tests live and which directories are generated.

## Implement

Merge short imperative rules into the requested .cursorrules or .windsurfrules file. Respect existing scoped rules. Tie each constraint to observed paths, imports, runtime boundaries, naming or an actual validation command. Include one representative example with real project paths.

## Verify

Check for contradictions with active configuration and ensure paths resolve. Report which conventions were inferred and any formatter or linter that could not run.

## Project workflow

Check the editor configuration already present. Match a real component with the proposed glob and verify a generated file falls outside it.

## Worked example

Input or setup

```text
A UI package with generated API types
```

Expected result

```text
Apply the UI conventions only to component files. Leave the generated types alone.
```
