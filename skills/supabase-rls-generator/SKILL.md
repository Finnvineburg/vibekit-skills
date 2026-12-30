---
name: supabase-rls-generator
description: "Generate Supabase RLS migrations from SQL or Prisma ownership relationships when adding row-level access controls."
---

# Supabase RLS Generator

## Inspect

Inspect SQL migrations, Prisma mappings, foreign keys, grants, existing policies and any membership-table RLS. Establish whether auth.uid() maps directly to a user column or via protected org membership. If ownership is ambiguous, document the missing mapping and stop before writing permissive SQL.

## Implement

Write a new migration enabling RLS on the schema-qualified table. Scope policies to authenticated. Use USING on select and delete, WITH CHECK on insert, and both on update. Restrict write roles and check both old and new ownership. Never rely on client-editable metadata. Account for permissive policies combining via OR.

## Verify

In a disposable local database test two users, an anonymous request, a cross-owner update and a revoked membership. Report untested cases, indexes needed for predicates and any conflicting grants. Leave remote deployment separate.

## Project workflow

Check both the existing row and proposed row. Use two synthetic users and a disposable database. Include an ownership reassignment attempt and inspect any overlapping permissive policies.

## Worked example

Input or setup

```text
Two users own separate notes
```

Expected result

```text
Each user can update only their own note and cannot change its owner.
```
