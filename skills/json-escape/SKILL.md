---
name: json-escape
description: "Escape literal text for JSON or decode a quoted string in one pass."
---

# JSON Escape & Unescape

Use a JSON string serializer for raw text. When unescaping, parse one complete quoted string and reject object or array input.

## Verify the result

Round-trip quotes, backslashes, line breaks and Unicode. Keep exactly one encoding layer unless the user requests more.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Identify whether the input is raw text or already a JSON literal. Apply exactly one escape or unescape operation and compare the recovered text character by character.

## Worked example

Input or setup

```text
A line break and a quoted word in a message
```

Expected result

```text
One quoted JSON string with escaped newline and quotes.
```
