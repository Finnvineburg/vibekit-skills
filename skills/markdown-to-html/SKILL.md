---
name: markdown-to-html
description: "Render GitHub-flavored Markdown and export sanitized HTML."
---

# Markdown to HTML

Use a GFM parser for tables, task lists and fenced code blocks. Sanitize the generated markup with an allowlist before embedding.

## Verify the result

Check nested lists, escaped code and links in the rendered document. Preserve heading order and report stripped active content.

## Project workflow

Inspect the project renderer, link base and supported extensions. Check the rendered example in that dialect before replacing any documentation. Flag unsupported constructs and retain the editable source.

Render Markdown using the destination dialect, sanitize the produced markup and inspect links and code fences. Keep untrusted source out of executable templates.

## Worked example

Input or setup

```text
A heading followed by a GitHub-style table
```

Expected result

```text
An h1 and a table with header cells.
```
