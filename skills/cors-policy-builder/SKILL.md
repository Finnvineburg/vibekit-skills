---
name: cors-policy-builder
description: "Replace wildcard CORS with a strict allowlist in Next.js, Express, Hono or Cloudflare Workers applications."
---

# CORS Policy Builder

## Inspect

Inspect application middleware and proxy headers together. List required origins by scheme, hostname and port, actual methods, allowed request headers and any credential requirements.

## Implement

Match complete normalized origins using an explicit set. Reflect an origin only after membership succeeds. Handle OPTIONS before protected logic, append Vary Origin and omit access headers for unapproved origins. Remove conflicting downstream wildcards. Keep authorization and CSRF controls independent.

## Verify

Test allowed and unapproved preflights and actual requests, missing origin, null origin and a lookalike hostname. Check credential handling and cache variation at the final response.

## Project workflow

Test OPTIONS and the actual method with the same requested headers. Compare the exact scheme, host and port. Check cache variation when the response depends on Origin.

## Worked example

Input or setup

```text
A browser app on one allowed HTTPS origin
```

Expected result

```text
The allowed origin receives the intended CORS headers. An unrelated origin does not.
```
