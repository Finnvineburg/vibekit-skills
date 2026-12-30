---
name: json-path-finder
description: "Explore a JSON tree, copy a path and inspect the selected value."
---

# JSON Path Finder

Walk arrays by numeric index and objects by own property. Use quoted bracket notation for punctuation or empty keys. Never evaluate expressions in a path.

## Verify the result

Resolve each generated path against the original document and confirm the target value. Distinguish a missing key from an explicit null.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Quote keys containing dots or other path punctuation. Index arrays from zero and verify the path against the source. Distinguish a missing property from a present null value.

## Worked example

Input or setup

```text
{"a.b":[false]}
```

Expected result

```text
$["a.b"][0] selects false.
```
