---
name: webhook-signature-tester
description: "Implement Stripe or HMAC webhook verification before parsing or processing incoming events."
---

# Webhook Signature Tester

## Inspect

Trace middleware order and the first body read. Locate the provider SDK and server-only signing secret reference. Keep the original request bytes and reject missing configuration.

## Implement

For Stripe call the official constructEvent method with raw body, Stripe-Signature and endpoint secret using timestamp tolerance. For custom HMAC match the documented payload format and compare equal-length digests in constant time. Authenticate before decoding data. Deduplicate by verified event ID with durable storage and handle pending retries.

## Verify

Test valid signed fixtures, changed bytes, stale timestamps where supported, missing headers and duplicate deliveries. Ensure errors reveal neither secrets nor payloads and unauthenticated requests produce no side effects.

## Project workflow

Use the raw body bytes captured before parsing. Verify the signed timestamp with a fixed test clock and the provider SDK. Keep test secrets separate from production credentials.

## Worked example

Input or setup

```text
A fixture body and a copy with one extra space
```

Expected result

```text
Only the original byte sequence should match the fixture signature.
```
