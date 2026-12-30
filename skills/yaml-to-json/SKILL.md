---
name: yaml-to-json
description: "Convert YAML and JSON with duplicate key and alias checks."
---

# YAML to JSON

Use a safe YAML 1.2 parser with a bounded alias budget and unique string keys. Refuse unsupported tags or values that JSON cannot represent.

## Verify the result

Check quoted numbers, booleans and nulls after reparsing. Explain any comments or anchors that cannot survive the conversion.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Quote IDs, dates and strings that resemble booleans or numbers. Check the YAML dialect, reject conflicting mapping keys and compare the types in the resulting JSON.

## Worked example

Input or setup

```text
code: "001"
```

Expected result

```text
The code remains a string with both leading zeros.
```
