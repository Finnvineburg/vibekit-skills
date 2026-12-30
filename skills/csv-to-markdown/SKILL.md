---
name: csv-to-markdown
description: "Convert quoted CSV or TSV into a Markdown table with aligned headings."
---

# CSV to Markdown

Use a CSV parser that preserves embedded separators and escaped quotes. Convert line breaks inside cells to inline breaks and escape pipes.

## Verify the result

Render a Markdown preview and compare the row and field counts. Preserve leading zeros and empty cells.

## Project workflow

Inspect header, delimiter, missing-value and quoting conventions in the target importer. Check row count and column order on a copy. Report unexpected coercion by column and record number.

Parse CSV quoting before building the table. Escape literal pipes and preserve empty trailing fields. Render the result and compare the column count for every row.

## Worked example

Input or setup

```text
A quoted city containing a comma
```

Expected result

```text
One city cell inside a Markdown table.
```
