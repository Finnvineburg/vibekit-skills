---
name: xml-viewer
description: "Browse XML nodes, search attributes and copy indexed XPath expressions."
---

# XML Tree Viewer

Parse with DTD and external resource processing disabled. Build paths using namespace URIs and local names. Index siblings from one among matching names.

## Verify the result

Resolve sample paths against the same document. Preserve text, attributes and the distinction between repeated sibling elements.

## Project workflow

Locate the consuming parser and a sample of its namespace and whitespace conventions. Test a copy with the same parser. Report the element path or source line when validation fails.

XPath positions count matching siblings from one. Include namespace URIs for namespaced elements. Resolve the copied expression on the original document and confirm it selects the expected node.

## Worked example

Input or setup

```text
<r><item>A</item><item>B</item></r>
```

Expected result

```text
The second item is selected by /r[1]/item[2].
```
