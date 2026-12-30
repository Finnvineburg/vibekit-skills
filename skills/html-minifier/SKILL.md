---
name: html-minifier
description: "Compact HTML while preserving significant whitespace and raw text."
---

# HTML Minifier

Use a markup-aware minifier. Keep pre, textarea, inline word boundaries and raw script or style content intact. Preserve conditional comments.

## Verify the result

Compare decoded text and DOM structure before publishing. Use UTF-8 byte counts for savings and state the whitespace policy.

## Project workflow

Use the runtime and parser versions pinned by the repository. Exercise an isolated fixture with the existing test command. If a construct is unsupported, return a diagnostic and preserve the source.

Inspect inline text boundaries, preformatted regions and embedded scripts. Compare the rendered text in a local fixture and keep a readable source file for edits.

## Worked example

Input or setup

```text
Two inline spans separated by one space
```

Expected result

```text
The visible space remains after compression.
```
