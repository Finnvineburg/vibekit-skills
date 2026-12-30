---
name: mermaid-viewer
description: "Preview Mermaid diagrams and download the rendered SVG."
---

# Mermaid Viewer

Use a local, isolated Mermaid renderer in strict mode. Disable links, external assets and diagram-level security overrides.

## Verify the result

Verify that the SVG has a viewBox and readable labels. On failure report the first syntax problem and preserve the source.

## Project workflow

Inspect the project renderer, link base and supported extensions. Check the rendered example in that dialect before replacing any documentation. Flag unsupported constructs and retain the editable source.

Use self-contained diagram source. Remove remote resources, click handlers and configuration directives. Check labels, arrows and text clipping in the standalone SVG.

## Worked example

Input or setup

```text
graph LR followed by A --> B
```

Expected result

```text
Two nodes and a directed edge in an SVG.
```
