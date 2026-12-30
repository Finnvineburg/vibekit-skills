---
name: flexbox-generator
description: "Preview flexible layouts and copy container and child styles."
---

# CSS Flexbox Generator

Choose the main axis and wrap behavior before deciding alignment. Use justify-content on the main axis and align-items on the cross axis.

## Verify the result

Test narrow widths with long labels. Export the same gap, basis and wrapping rules used in the preview.

## Project workflow

Match the project’s breakpoint and spacing conventions. Check the exported rules in the actual parent container at narrow and wide widths. Report any clipping or order changes.

Check the basis, minimum width, gap and wrapping together. Test long labels at two widths. Keep the exported DOM order aligned with keyboard navigation.

## Worked example

Input or setup

```text
Three cards in a narrow container with wrapping enabled
```

Expected result

```text
Items wrap while keeping the requested spacing and order.
```
