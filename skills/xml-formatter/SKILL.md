---
name: xml-formatter
description: "Indent XML, check well-formedness and locate errors by line."
---

# XML Formatter & Validator

Parse without DTDs or external entities. Preserve namespaces, CDATA and significant whitespace, especially under xml:space and mixed content.

## Verify the result

Reparse the result and compare element order, attributes and text. Report the first malformed tag with line and column.

## Project workflow

Reindent element-only content. Compare significant whitespace, namespace bindings and CDATA before and after formatting. Include a case with adjacent inline elements separated by a single space. Keep signed XML byte-for-byte intact.

## Worked example

Input or setup

```text
<root><price> 9 </price></root>
```

Expected result

```text
Indent the child while keeping both spaces around 9.
```
