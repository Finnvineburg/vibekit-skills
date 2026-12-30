---
name: xml-to-json
description: "Convert elements, attributes and repeated XML tags to JSON."
---

# XML to JSON

Parse with entity resolution disabled. Choose a documented prefix for attributes. Keep text as strings and group repeated sibling tags in order.

## Verify the result

Check that identifiers retain leading zeros and that mixed content has an explicit ordering strategy.

## Project workflow

Inspect the resulting JSON paths and types. Preserve source text such as 0017 as a string. Test absent, singleton and repeated children against the expected consumer schema. Preserve order for mixed text and inline elements.

## Worked example

Input or setup

```text
<r><id>001</id><id>002</id></r>
```

Expected result

```text
An id array containing two strings with leading zeros.
```
