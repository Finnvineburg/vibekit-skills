---
name: jwt-inspector-generator
description: "Review JWT validation, expiry and claim handling in local authentication code."
---

# JWT Inspector

## Inspect

Trace issuance, storage, refresh and every token consumption path. Identify expected issuer, audience, allowed algorithms, trusted keys, clock skew and access-token lifetime. Use synthetic fixtures and never print live tokens.

## Implement

Decode synthetic header and claims locally. Show expiry in UTC and local time, and flag a missing or malformed numeric date. Distinguish decoding from signature verification. Check that trusted library verification with an explicit algorithm allowlist precedes use of claims. Confirm expiration is required, not-before is honored and tenant authorization derives from verified data. Review refresh revocation and key rotation behavior.

## Verify

Test valid, expired, wrong-audience, missing-expiry and invalid-signature fixtures locally. Report affected call sites and focused remediation with no token material.

## Project workflow

Decode only local fixtures. Compare NumericDate values in seconds and show the time zone. Validate trust using the application’s configured verification library before using claims for authorization.

## Worked example

Input or setup

```text
Synthetic exp claim of 1735689600
```

Expected result

```text
UTC expiry is 2025-01-01T00:00:00Z. The decoded claims remain unverified.
```
