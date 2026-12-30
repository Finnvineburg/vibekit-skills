---
name: unicode-converter
description: "Inspect Unicode code points and convert text to or from escaped sequences."
---

# Unicode Converter

Iterate over Unicode scalars rather than individual UTF-16 units. Preserve combining marks and joiners, and distinguish code point notation from JSON escapes.

## Verify the result

Round-trip a supplementary character and a combining sequence. Reject isolated surrogates or values above U+10FFFF.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

Iterate by Unicode code point and validate surrogate pairs. Combining marks can form a single visible character from multiple points. Round-trip the exact sequence before normalizing.

## Worked example

Input or setup

```text
U+1F600
```

Expected result

```text
One grinning face represented by two UTF-16 code units.
```
