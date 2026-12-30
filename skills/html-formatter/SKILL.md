---
name: html-formatter
description: "Indent HTML documents and fragments with adjustable formatting."
---

# HTML Formatter

Use a markup-aware formatter and preserve preformatted text, inline boundaries, templates, script bodies and string literals.

## Verify the result

Compare structure and text before and after formatting. Inspect the whitespace between inline siblings and avoid silently repairing malformed input.

## Project workflow

Use the runtime and parser versions pinned by the repository. Exercise an isolated fixture with the existing test command. If a construct is unsupported, return a diagnostic and preserve the source.

Keep whitespace in preformatted text and inline sibling boundaries. Compare the parsed text of sensitive elements and preview a representative page width.

## Worked example

Input or setup

```text
A preformatted block with two adjacent spaces
```

Expected result

```text
Indent surrounding markup while keeping both spaces in the block.
```
