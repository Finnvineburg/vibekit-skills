---
name: json-to-table
description: "Preview JSON records as a table and export Markdown, HTML or CSV."
---

# JSON to Table

Select a list of objects and build a stable union of keys. Keep false and zero separate from absent fields, and serialize nested structures explicitly.

## Verify the result

Escape the target markup and guard spreadsheet formulas. Verify the row count, column order and handling of missing cells.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Use the union of keys across rows. Keep zero and false distinct from missing values. Escape markup and check nested column names for collisions.

## Worked example

Input or setup

```text
[{"ok":false},{"count":0}]
```

Expected result

```text
Two columns and two rows with both false and zero visible.
```
