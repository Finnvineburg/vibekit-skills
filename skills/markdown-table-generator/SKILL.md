---
name: markdown-table-generator
description: "Turn spreadsheet rows into a Markdown table with aligned columns."
---

# Markdown Table Generator

Parse quoted separators before splitting cells. Escape literal pipes, replace embedded line breaks with breaks and align the delimiter row to the requested columns.

## Verify the result

Render the result with a GitHub-compatible parser and check that every row has the same number of cells.

## Project workflow

Inspect the project renderer, link base and supported extensions. Check the rendered example in that dialect before replacing any documentation. Flag unsupported constructs and retain the editable source.

Parse the original delimiter and quoted fields first. Escape Markdown pipes after parsing. Render the output with the repository’s Markdown engine and verify header and data cell counts.

## Worked example

Input or setup

```text
Two spreadsheet columns with a pipe inside a cell
```

Expected result

```text
Two aligned columns with the literal pipe escaped.
```
