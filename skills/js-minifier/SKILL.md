---
name: js-minifier
description: "Minify JavaScript locally and compare compressed file size."
---

# JavaScript Minifier

Use a syntax-aware minifier with the correct module setting. Leave public names and license notices intact unless requested otherwise.

## Verify the result

Parse the result, compare byte sizes and run existing trusted project tests. Do not execute arbitrary pasted code.

## Project workflow

Use the runtime and parser versions pinned by the repository. Exercise an isolated fixture with the existing test command. If a construct is unsupported, return a diagnostic and preserve the source.

Match the target JavaScript version, preserve required notices and compare behavior using the project’s existing tests. Keep public names stable when other files consume them.

## Worked example

Input or setup

```text
A small function with a license comment
```

Expected result

```text
A smaller script with the required license comment retained.
```
