---
name: chmod-calculator
description: "Translate octal file modes into permission bits and readable access rules."
---

# Chmod Calculator

Separate owner, group and others. Decode read, write and execute as 4, 2 and 1 with a separate special-bit digit.

## Verify the result

Round-trip the symbolic mode and explain directory traversal separately from file execution. Do not apply permission changes as part of a calculation.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

On a directory, execute allows traversal. Check group membership and parent access separately. Explain special bits before proposing a permission change.

## Worked example

Input or setup

```text
rwxr-x---
```

Expected result

```text
0750 gives full access to the owner, read and execute to the group and none to others.
```
