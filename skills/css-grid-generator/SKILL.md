---
name: css-grid-generator
description: "Arrange tracks, move cells and export a responsive grid layout."
---

# CSS Grid Generator

Start with explicit columns, row sizes and gaps. Use minmax for shrinkable tracks and translate visual cell order into accessible DOM order.

## Verify the result

Check the smallest layout for horizontal overflow. Verify that exported CSS and markup reproduce the preview and reading order.

## Project workflow

Match the project’s breakpoint and spacing conventions. Check the exported rules in the actual parent container at narrow and wide widths. Report any clipping or order changes.

Choose auto-fit for changing container widths and fixed columns for explicit tracks. Verify the minimum track size against the narrowest viewport and inspect the final row.

## Worked example

Input or setup

```text
Six cards on three fixed tracks
```

Expected result

```text
Two rows with three items each and the specified gap.
```
