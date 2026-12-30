---
name: xml-to-csv
description: "Choose repeating XML rows and flatten their fields into a CSV file."
---

# XML to CSV

Parse safely without external entities, select the repeating record element and collect the union of attributes and nested fields across rows.

## Verify the result

Quote delimiters, embedded quotes and newlines. Guard spreadsheet formulas and reparse the output to verify row counts.

## Project workflow

Use the repeated element as the row boundary. Profile empty fields and leading zeros per column and compare the row count with the XML source. Check missing children in both the first and final rows.

## Worked example

Input or setup

```text
Two person elements with id attributes
```

Expected result

```text
Two data records with a separate attribute column.
```
