---
name: json-stringify
description: "Turn a JSON value into a JavaScript string literal and decode it again."
---

# JSON Stringify

Parse the input as a JSON value before serializing. Distinguish an encoded JSON document from plain text and preserve types across the extra quoting layer.

## Verify the result

Parse twice to verify object, number, boolean and null inputs. Escape embedded delimiters without evaluating the resulting source.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Parse the outer string first. Confirm the resulting value contains a complete JSON document before parsing a second time. Preserve numeric tokens and escaped text.

## Worked example

Input or setup

```text
An object containing a message with quotes
```

Expected result

```text
A quoted string that parses back into the same JSON document.
```
