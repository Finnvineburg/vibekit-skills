---
name: svg-path-editor
description: "Edit SVG path commands and drag points in a live vector preview."
---

# SVG Path Editor

Parse the path grammar, tracking relative coordinates and subpath starts. Preserve curve control points, close commands and arc flags when editing.

## Verify the result

Check the viewBox and verify endpoints after serialization. Export a standalone SVG and reusable path data.

## Project workflow

Look up the asset pipeline and the dimensions expected by its consumers. Write variants separately from the original. Inspect the decoded output and list dimensions, format and any missing dependencies.

Distinguish endpoints from control points. Map pointer positions through the viewBox transformation, inspect the updated path and check that closed shapes stay closed.

## Worked example

Input or setup

```text
M0 0 L20 10
```

Expected result

```text
A straight segment from the origin to 20,10.
```
