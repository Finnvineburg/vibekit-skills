---
name: diff-checker
description: "Compare two files line by line and download a unified patch."
---

# Text Diff Checker

Use a line-aware diff algorithm. Preserve whitespace and trailing newlines by default. State explicitly when comparing normalized text.

## Verify the result

Apply the unified patch to a temporary copy and compare with the target. Keep additions and deletions identifiable without color.

## Project workflow

Use the runtime and parser versions pinned by the repository. Exercise an isolated fixture with the existing test command. If a construct is unsupported, return a diagnostic and preserve the source.

Use trimming to review incidental spacing only. Keep exact whitespace for patches intended for application. Check the patch against a copy of the original file.

## Worked example

Input or setup

```text
One line changes from draft to ready
```

Expected result

```text
A unified patch with one removal and one addition.
```
