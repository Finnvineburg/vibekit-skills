---
name: hex-decoder
description: "Translate pairs of hex digits into UTF-8 text and inspect bytes."
---

# Hex Decoder

Normalize supported byte separators and optional prefixes, then reject odd-length or invalid digits. Decode each pair as one byte.

## Verify the result

Verify leading zero bytes and multibyte sequences. Preserve a byte-level view when the selected text encoding is invalid.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

Normalize only documented separators. Require two hexadecimal digits per byte and identify malformed pairs before decoding. Check the binary result before interpreting text.

## Worked example

Input or setup

```text
48 69
```

Expected result

```text
Hi
```
