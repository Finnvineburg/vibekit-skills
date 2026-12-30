---
name: html-decoder
description: "Decode named and numeric HTML entities or escape plain text."
---

# HTML Entity Decoder

Decode one layer with a standards-aware entity parser in the relevant text context. Treat the result as text, never as executable markup.

## Verify the result

Verify ampersands, named entities and supplementary character references. Avoid double-decoding nested entities.

## Project workflow

Use the runtime and parser versions pinned by the repository. Exercise an isolated fixture with the existing test command. If a construct is unsupported, return a diagnostic and preserve the source.

Nested encodings require separate passes. Inspect each result as text and use the destination’s escaping rules before insertion into HTML.

## Worked example

Input or setup

```text
&amp;lt;
```

Expected result

```text
One layer gives &lt; as text.
```
