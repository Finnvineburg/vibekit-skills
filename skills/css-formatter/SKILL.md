---
name: css-formatter
description: "Format CSS with a custom indentation style."
---

# CSS Formatter

Use a CSS-aware parser that preserves custom properties, quoted URLs, media queries and calc operators. Respect the repository indentation style.

## Verify the result

Compare selector order, specificity and declaration values. Keep fallbacks and repeated declarations in their original order.

## Project workflow

Match the project’s breakpoint and spacing conventions. Check the exported rules in the actual parent container at narrow and wide widths. Report any clipping or order changes.

Preserve property order, duplicate declarations and custom property text. Check fallback values and quoted strings against the original cascade.

## Worked example

Input or setup

```text
.card{padding:8px;color:red}
```

Expected result

```text
Two declarations formatted under the same selector.
```
