---
name: html-viewer
description: "Preview HTML at desktop or mobile widths with scripts and network access disabled."
---

# HTML Viewer

Keep untrusted markup in an isolated preview. Block scripts, navigation, forms and remote resources. Use the requested viewport width.

## Verify the result

Inspect overflow and missing content. Explain which dependencies were blocked and keep the original source separate from the preview.

## Project workflow

Compare a narrow and a wide viewport with identical HTML. Inspect overflow and clipped text. In static mode, isolate the preview from scripts, navigation and network requests. Distinguish simulation from a real device check.

## Worked example

Input or setup

```text
A card with a heading and an external image
```

Expected result

```text
The heading renders in a mobile frame with remote artwork blocked.
```
