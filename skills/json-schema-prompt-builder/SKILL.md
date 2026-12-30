---
name: json-schema-prompt-builder
description: "Generate JSON Schema from a sample JSON object or build strict structured output schemas for model responses."
---

# JSON Schema Generator

## Inspect

Inspect consumers, existing validators, provider SDK version, representative payloads and error handling. Derive a single object contract including nested arrays and nullability. Resolve ambiguous empty arrays from actual types.

## Implement

For a standalone schema, return the schema without a provider wrapper. Compare array element shapes independently of key order. For structured model responses, use the installed provider's supported strict schema option. Mark all object fields required and set additionalProperties to false recursively where required. Represent optional data with explicit null when appropriate. Validate at runtime before passing values to business logic.

## Verify

Test nested valid data, unexpected keys, absent fields, refusals and truncated output. Limit retries and return typed errors for invalid responses. Check inferred application types against the contract.

## Project workflow

Root arrays and scalars can receive a plain schema. Only generate provider envelopes for compatible object roots. With an empty array, request a representative item or use a known declared type rather than inferring its structure.

Root arrays and scalars produce standalone schemas. For provider wrappers, use an object with a named collection. Confirm type consistency across every item and supply a representative value for empty arrays.

## Worked example

Input or setup

```text
[{"id":"001"},{"id":"002"}]
```

Expected result

```text
A standalone array schema whose items require a string id.
```
