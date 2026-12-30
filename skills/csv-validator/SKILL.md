---
name: csv-validator
description: "Find malformed quotes, ragged rows and duplicate column names."
---

# CSV Validator

Parse the entire file with the chosen delimiter, allowing newlines inside quoted fields. Compare field counts with the header and inspect duplicate names.

## Verify the result

Report record positions and expected widths without printing sensitive row content. Test quoted commas and escaped quotes.

## Project workflow

Inspect header, delimiter, missing-value and quoting conventions in the target importer. Check row count and column order on a copy. Report unexpected coercion by column and record number.

A quoted cell can span several lines. Count parsed records including the header, verify the separator and check duplicate column names before importing.

## Worked example

Input or setup

```text
Two headers followed by a three-cell record
```

Expected result

```text
A width error identifying record 2.
```
