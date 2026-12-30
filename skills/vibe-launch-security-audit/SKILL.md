---
name: vibe-launch-security-audit
description: "Review a local application before release for exposed secrets, missing access checks, permissive CORS and weak response headers."
---

# Launch Security Audit

## Inspect

Map publicly reachable handlers, server-only modules, generated client bundles, environment exposure and host configuration. Inspect local sources for credential patterns and log file locations only. Compare each sensitive handler against expected authentication and resource ownership checks.

## Implement

Prioritize concrete findings by impact. Propose targeted server-side access checks and explicit origin allowlists. Inventory legitimate resource hosts before drafting CSP. Stage report-only policies where needed and scope HSTS to verified HTTPS hosts. Recommend rotation for committed secrets.

## Verify

Test changes with local unauthorized and cross-user fixtures and inspect built headers. Report evidence by file and line, outstanding deployment checks and unverified assumptions. Keep external scans and deployment outside this review.

## Project workflow

Attach a dated artifact or repeatable command to each completed item. Keep unresolved dependencies and items outside the review scope visible in the release decision.

## Worked example

Input or setup

```text
Production release with untested backup restoration
```

Expected result

```text
Mark restoration as pending and name the owner and verification task.
```
