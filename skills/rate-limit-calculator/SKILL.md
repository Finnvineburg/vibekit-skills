---
name: rate-limit-calculator
description: "Add per-principal Redis rate limiting to API routes when controlling bursts or sustained request volume."
---

# Rate Limit Calculator

## Inspect

Locate the entry middleware, authentication boundary, trusted proxy settings and existing Redis adapter. Derive a per-principal request budget and burst allowance from traffic targets and upstream quotas.

## Implement

Use the installed atomic limiter or a compatible Upstash sliding window or token bucket. Namespace keys by route and stable authenticated identity, otherwise use a trusted client address. Keep tokens out of keys. Return 429 with Retry-After rounded up to seconds. Set explicit store-outage behavior according to route risk.

## Verify

Test a burst, parallel requests, a fresh identity, window expiry and a simulated store failure with an isolated clock or test store. Document parameters and how to adjust the quota.

## Project workflow

Simulate calls just before and after a reset using an injected clock. Include the expected retry interval and explain how distributed instances share counters.

## Worked example

Input or setup

```text
60 requests per minute with a short burst
```

Expected result

```text
Document whether the burst is allowed and when the next request can proceed.
```
