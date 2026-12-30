---
name: agents-md-generator
description: "Write AGENTS.md and optional Claude Code guidance from verified repository conventions when setting up or refreshing agent instructions."
---

# AGENTS.md Generator

## Inspect

Inspect the nearest existing instruction files, root package.json, workspaces, lockfiles, CI jobs, and build configuration. Prefer the packageManager field when lockfiles disagree. Map each package to its source, test, and generated directories.

## Implement

Write a concise AGENTS.md with scoped paths, setup, working-directory-specific dev and validation commands, framework boundaries, and project-specific pitfalls. Keep manually maintained rules. For Claude Code, update CLAUDE.md with shared guidance or an @AGENTS.md import without duplicating conflicting instructions.

## Verify

Cross-check every script against its package and CI. Run applicable non-mutating checks and report unverified commands or conflicts by path.

## Project workflow

Put shared setup at the root. Keep package-only test commands and generated paths next to the package. Check each working directory against the workspace manifest before recommending a command.

## Worked example

Input or setup

```text
pnpm workspace with apps/web and a root test script
```

Expected result

```text
List the root install command and the verified web-only test command in AGENTS.md.
```
