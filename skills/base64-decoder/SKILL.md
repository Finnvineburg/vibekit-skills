---
name: base64-decoder
description: "Decode UTF-8 or binary bytes and encode text as Base64 or Base64URL."
---

# Base64 Decoder & Encoder

Normalize the selected alphabet and validate the padding. Treat decoded content as bytes first, then apply strict UTF-8 when text is requested.

## Verify the result

Re-encode the bytes to verify the payload. Return a binary file or hex view when the input is not text.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

Decode into bytes first. Use strict UTF-8 decoding for text and keep a binary download when decoding fails. Compare re-encoded bytes using the same alphabet and padding convention.

## Worked example

Input or setup

```text
SGVsbG8=
```

Expected result

```text
Hello
```
