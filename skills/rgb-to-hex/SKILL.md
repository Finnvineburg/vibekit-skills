---
name: rgb-to-hex
description: "Convert a color palette into hex, RGB and CSS variables."
---

# RGB to Hex Converter

Validate each RGB channel as an integer from 0 through 255. Expand shorthand hex and preserve any alpha channel separately.

## Verify the result

Check round trips for black, leading-zero channels and transparent colors. Use stable variable names for multiple colors.

## Project workflow

Match the project’s breakpoint and spacing conventions. Check the exported rules in the actual parent container at narrow and wide widths. Report any clipping or order changes.

Convert each channel to two hexadecimal digits. Multiply fractional alpha by 255 and round once. Check the reverse conversion with one byte of alpha precision.

## Worked example

Input or setup

```text
rgb(255 0 0 / 0.5)
```

Expected result

```text
#FF000080
```
