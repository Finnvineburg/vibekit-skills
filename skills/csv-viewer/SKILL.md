---
name: csv-viewer
description: "Search local CSV data, page through rows and export selected columns."
---

# CSV Viewer

Parse quoted values without automatic numeric conversion. Apply literal filters before pagination and select columns by exact header name.

## Verify the result

Compare the filtered total against the exported file. Preserve embedded line breaks, protect formulas and distinguish page rows from the full result.

## Project workflow

Inspect header, delimiter, missing-value and quoting conventions in the target importer. Check row count and column order on a copy. Report unexpected coercion by column and record number.

Filtering applies before pagination. The export includes the entire filtered set using the chosen column order. Confirm its parsed row count and review spreadsheet protection before import.

## Worked example

Input or setup

```text
A filter matching 32 rows with a 25-row page size
```

Expected result

```text
Two preview pages and 32 rows in the filtered export.
```
