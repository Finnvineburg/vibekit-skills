---
name: gitignore-vibe-cleaner
description: "Update .gitignore for the detected stack and identify already tracked sensitive paths without printing secret values."
---

# .gitignore Generator

## Inspect

Inspect manifests and ignore files for Node, Next.js, Python, Supabase and macOS artifacts. Use git ls-files to check tracked filenames including environment files, private keys, local databases and service credentials. Never print contents.

## Implement

Merge missing patterns into the closest appropriate .gitignore. Ignore .env* before allowing a verified, sanitized .env.example. Keep migrations, lockfiles, and source files tracked. Preserve existing negation order.

## Verify

Use git check-ignore -v --no-index on representative paths. Report tracked sensitive paths separately because ignore rules do not untrack files. Recommend rotation for exposed secrets. Leave the index and history unchanged.

## Project workflow

Patterns only affect untracked paths. Inspect the index and check each path with git check-ignore -v. Report tracked exceptions without deleting or untracking files.

## Worked example

Input or setup

```text
.env.local, .env.example and dist/app.js
```

Expected result

```text
Exclude the local settings and build file while retaining the example.
```
