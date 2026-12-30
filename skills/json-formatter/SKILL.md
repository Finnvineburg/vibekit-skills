---
name: json-formatter
description: "Validate, indent or compact JSON and check the change in byte size."
---

# JSON Formatter & Validator

Parse strict JSON without evaluating JavaScript. Use a lossless formatter if large integers, duplicate keys or precise decimals might otherwise change.

## Verify the result

Check that only insignificant whitespace changed. Report syntax failures with a source position.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Keep number tokens as written and reject duplicate names before sorting. Verify a 64-bit ID through the downstream reader. Use quoted IDs when a consuming application only supports double precision.

## Worked example

Input or setup

```text
{"id":9007199254740993,"name":"Ada"}
```

Expected result

```text
Indent the object and retain every digit of the ID.
```
