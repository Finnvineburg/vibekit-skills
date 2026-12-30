---
name: json-to-csv
description: "Flatten selected JSON rows to CSV or convert a CSV file back to JSON."
---

# JSON to CSV

Select the target array, union all row keys and preserve nested values with an unambiguous path convention. Keep imported IDs as strings.

## Verify the result

Verify quoting with a CSV parser. Prevent spreadsheet formulas in untrusted cells and disclose any protective prefixes.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Choose the record array, flatten nested names deliberately and import ID columns as text. Negative numbers stay numeric. Formula-like strings are prefixed with an apostrophe for spreadsheet use.

## Worked example

Input or setup

```text
[{"user":{"id":"001"},"balance":-5}]
```

Expected result

```text
Columns user.id and balance with the values 001 and -5.
```
