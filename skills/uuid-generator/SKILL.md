---
name: uuid-generator
description: "Generate random v4 or time-ordered v7 identifiers in bulk for SQL or JSON."
---

# UUID Generator

Use the runtime UUID implementation with secure randomness. For v7, preserve the 48-bit Unix millisecond prefix. Do not reuse sample identifiers.

## Verify the result

Check the requested count, distinctness, variant and version nibbles. Use quoted literals for SQL lists.

## Project workflow

Check version and variant with a UUID library. Normalize compact or uppercase representations before counting duplicates. Interpret the leading 48 bits as Unix milliseconds only for version 7. Invalid IDs do not contribute to the duplicate count.

## Worked example

Input or setup

```text
Three v7 IDs for a seed fixture
```

Expected result

```text
Three distinct values in the requested format with a version 7 nibble.
```
