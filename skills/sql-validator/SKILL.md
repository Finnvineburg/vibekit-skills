---
name: sql-validator
description: "Parse SQL by dialect and inspect statements without running queries."
---

# SQL Syntax Validator

Select the correct database dialect and use a local parser. Preserve string literals and comments and never run the query for a syntax check.

## Verify the result

Report the offending position if available. Distinguish grammar support from schema validity, permissions or runtime behavior.

## Project workflow

Select the database dialect first. Parsing checks syntax only. Validate object names and permissions against a disposable schema separately before adopting a query.

## Worked example

Input or setup

```text
SELECT id FROM accounts
```

Expected result

```text
A parsed SELECT statement for the selected dialect.
```
