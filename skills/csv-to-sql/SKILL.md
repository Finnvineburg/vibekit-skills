---
name: csv-to-sql
description: "Turn CSV headers and rows into typed DDL and SQL inserts."
---

# CSV to SQL

Validate row widths and quote identifiers for the selected dialect. Keep leading-zero identifiers as text, and infer numeric types from all records.

## Verify the result

Escape string literals and provide parameterized inserts with separate values for application use. Check the generated row count without touching a live database.

## Project workflow

Check the target dialect and its parameter syntax. Prepare a fixture with a padded ID, a quoted name and a negative quantity. Emit import.sql, prepared.sql and parameters.json. Only run a database test in an isolated disposable database when requested. Verify decoded field values, not just insert success.

Inspect the entire column before inferring its type. Keep padded IDs as text. Bind values separately from SQL and check row count and stored types in a disposable database.

## Worked example

Input or setup

```text
id,amount followed by 001,-5
```

Expected result

```text
A text ID, numeric amount and a parameterized insert.
```
