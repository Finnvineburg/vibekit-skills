---
name: json-viewer
description: "Search a collapsible JSON tree and copy paths for nested values."
---

# JSON Tree Viewer

Traverse parsed JSON with a depth and output budget. Label object keys and array indices distinctly and expose each selected path.

## Verify the result

Check matches in keys and scalar values. Include falsy values and report truncation rather than silently omitting branches.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Search for a distinctive key or value and expand the matching branch. Copy its path and resolve it in the original document. Use the text export for trees beyond the preview limit.

## Worked example

Input or setup

```text
{"items":[{"id":"001"}]}
```

Expected result

```text
The first identifier has the path $.items[0].id.
```
