---
name: json-minifier
description: "Remove insignificant JSON whitespace and measure bytes saved."
---

# JSON Minifier

Validate the document first. Strip whitespace only outside strings and preserve escapes, duplicate keys and number spellings.

## Verify the result

Parse the compact result again. Confirm the token stream is unchanged and report original and final UTF-8 byte counts.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Only remove insignificant separators outside strings. Check escape sequences, precise decimals and duplicate names before publishing the compact form. The size comparison uses UTF-8 bytes.

## Worked example

Input or setup

```text
{ "label": "two words" }
```

Expected result

```text
{"label":"two words"}
```
