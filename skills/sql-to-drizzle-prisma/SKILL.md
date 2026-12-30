---
name: sql-to-drizzle-prisma
description: "Translate local PostgreSQL CREATE TABLE migrations into Drizzle or Prisma schema definitions."
---

# SQL to Drizzle & Prisma

## Inspect

Read migrations in application order and locate the target ORM configuration. Reconcile renamed columns, enum definitions, nullable defaults, precision, composite constraints, indexes and foreign keys against later ALTER statements.

## Implement

Merge into the target schema with database name mappings and correct identity/default handling. Use the project's import and relation conventions. Preserve explicit nullability. Report any unrepresentable expression or extension alongside its source location and retain its SQL.

## Verify

Run the existing type check or Prisma validation locally and inspect a schema diff for unexpected drops, type changes or missing constraints. Leave generated migrations unapplied.

## Project workflow

Compare nullability, decimal precision and defaults column by column. Record unsupported constraints separately. Generate a migration diff against a disposable schema and inspect unexpected drops.

## Worked example

Input or setup

```text
CREATE TABLE items (price NUMERIC(8,2) NOT NULL)
```

Expected result

```text
Keep precision 8, scale 2 and a required price in both models.
```
