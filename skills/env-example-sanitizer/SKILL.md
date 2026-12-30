---
name: env-example-sanitizer
description: "Synchronize .env.example with local environment keys when onboarding or refreshing a repository template."
---

# .env Sanitizer

## Inspect

Inspect environment loaders and existing examples. Parse the intended .env files locally as data, accounting for export prefixes, quoted multiline values and duplicate keys. Never source them or log values.

## Implement

Keep stable key order and reviewed public documentation. Replace all values, including URLs and comments that could contain credentials, with empty strings or safe type examples such as false and 0. Include required keys observed in the code. Flag removed keys separately if still referenced.

## Verify

Reparse the output and compare key sets without revealing values. Check that no nontrivial source value appears and only the template changed.

## Project workflow

Use the application settings schema to identify public defaults. Clear ambiguous values, credentials and embedded connection strings. Compare the final key list with the original without logging the original values.

## Worked example

Input or setup

```text
API_KEY=demo and PORT=3000
```

Expected result

```text
Keep the API_KEY name with an empty value and retain a documented safe port.
```
