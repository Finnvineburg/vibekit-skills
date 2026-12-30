---
name: readme-launch-writer
description: "Create or refresh a repository README with verified setup instructions and architecture notes."
---

# README Generator

## Inspect

Read manifests, CI jobs, example environment files, license and main entrypoints. Determine the supported package manager, required services, public project name and audience.

## Implement

Preserve existing project history and contributor guidance. Add a concise overview, badges backed by real metadata, runnable quickstart, environment table without secrets, architecture map, test commands and deployment notes. Mark optional steps clearly.

## Verify

Validate relative links and referenced commands. Exercise safe setup steps in an isolated workspace when feasible and report any dependencies or credentials needed to complete verification.

## Project workflow

Verify the package manager, runtime and environment names against the project. Run the shortest path in a disposable copy and record the observed success signal.

## Worked example

Input or setup

```text
A repository with a lockfile and a dev script
```

Expected result

```text
A fresh checkout can install dependencies and start the development server from the documented directory.
```
