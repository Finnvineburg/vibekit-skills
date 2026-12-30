---
name: markdown-to-pdf
description: "Preview technical notes and download a paginated PDF locally."
---

# Markdown to PDF

Parse Markdown structure before rendering. Choose page size, margins and a font with coverage for the source. Keep code lines and tables within page bounds.

## Verify the result

Open the result and inspect page breaks, headings, long URLs and missing glyphs. Confirm the PDF contains searchable text.

## Project workflow

Inspect the project renderer, link base and supported extensions. Check the rendered example in that dialect before replacing any documentation. Flag unsupported constructs and retain the editable source.

A horizontal rule starts a new page. Check the chosen paper size, font coverage, wide tables and code wrapping in the resulting PDF. Report unsupported blocks explicitly.

## Worked example

Input or setup

```text
Two headings separated by a horizontal rule
```

Expected result

```text
Two pages with selectable heading text.
```
