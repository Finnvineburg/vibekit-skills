---
name: dockerfile-vibe-optimizer
description: "Containerize Node or Python applications with multi-stage builds and a minimal non-root runtime."
---

# Dockerfile Generator

## Inspect

Inspect runtime version constraints, package manager, lockfiles, native dependencies, build artifacts, bind address and port. Identify which files are needed at runtime.

## Implement

Separate dependency installation and build stages from the final runtime. Use compatible base distributions, deterministic installs and production dependencies. Copy necessary files with appropriate ownership. Run under a non-root UID with an exec-form command. Exclude secrets, local caches and VCS data in .dockerignore.

## Verify

For trusted local sources build a test image if available. Verify the final user, startup, service binding and graceful termination without production secrets. Report any untested platform dependencies and image size.

## Project workflow

Validate the start command and production dependency set against the package manifest. Check that the runtime can read its assets and that local secrets never enter the build context.

## Worked example

Input or setup

```text
A Node application built into dist/server.js
```

Expected result

```text
The runtime stage starts the built entry point as a non-root user.
```
