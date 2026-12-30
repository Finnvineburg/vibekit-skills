---
name: ai-fallback-router-builder
description: "Wrap a single-model invocation in bounded retries and cross-provider fallback when improving AI reliability."
---

# AI Fallback Router

## Inspect

Identify provider adapters, response types, streaming boundaries, idempotency requirements, data residency and total latency budget. Choose only approved alternatives supporting the same contract.

## Implement

Introduce an ordered adapter list with per-call timeouts and cancellation. Retry timeouts, throttling and transient server errors with capped exponential backoff and jitter. Respect Retry-After. Propagate auth and invalid request failures. Avoid replay after partial streaming or side effects. Validate every provider result.

## Verify

Use fake clocks and mock providers to test transient recovery, permanent failure, exhaustion, cancellation and successful fallback. Log provider, latency and attempts without prompt content or credentials.

## Project workflow

Share a deadline across attempts. Inject a timeout and a permanent input error separately. A permanent error should end the sequence, and an already completed side effect must not run twice.

## Worked example

Input or setup

```text
Primary times out and a fallback succeeds
```

Expected result

```text
Return a single successful result within the request deadline.
```
