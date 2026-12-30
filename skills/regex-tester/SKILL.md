---
name: regex-tester
description: "Highlight JavaScript matches, inspect captures and export a regression test."
---

# Regex Tester

Compile the supplied pattern with explicit flags in a time-limited environment. Collect capture groups, offsets and named matches, advancing on empty matches.

## Verify the result

Confirm positive and negative samples and test multiline and Unicode behavior. Export examples in the target engine’s syntax.

## Project workflow

Locate the project’s matching call site and its test runner. Create regression cases for AB-12, cd-3 and EF-7 using the project’s syntax. Instantiate a fresh expression per test to avoid shared lastIndex. For a standalone Node fixture use node --test. Report whole matches, captured groups and the failing example on disagreement.

Use the same engine and flags as the project. Export one positive and one negative fixture, assert captures and offsets, then run the focused test. Bound the execution time for unfamiliar expressions.

## Worked example

Input or setup

```text
Pattern [A-Z]{2}-[0-9]+ with g on AB-12 cd-3 EF-7
```

Expected result

```text
Match AB-12 and EF-7. Reject cd-3.
```
