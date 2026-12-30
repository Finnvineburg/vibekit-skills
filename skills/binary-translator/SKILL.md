---
name: binary-translator
description: "Translate UTF-8 text into groups of eight bits and back."
---

# Binary Translator

Encode Unicode text as UTF-8 bytes before converting each byte to eight binary digits. Validate every group before decoding.

## Verify the result

Check that leading zeros survive. Reject truncated groups and invalid UTF-8 and verify a round trip with non-ASCII input.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

Group bits into complete bytes before decoding the entire byte sequence as UTF-8. Report the first invalid group and verify that re-encoding restores the input bytes.

## Worked example

Input or setup

```text
01000001
```

Expected result

```text
The UTF-8 byte for A.
```
