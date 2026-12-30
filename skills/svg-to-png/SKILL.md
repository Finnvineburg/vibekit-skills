---
name: svg-to-png
description: "Render an SVG at several widths and save transparent PNG files."
---

# SVG to PNG Converter

Treat the SVG as an image, disable external resources and script execution, and derive the height from its viewBox or intrinsic aspect ratio.

## Verify the result

Decode the exported PNGs to verify dimensions and transparency. Flag missing external fonts or linked artwork.

## Project workflow

For batches, account for equal filenames and validate dimensions for every requested width. Keep a separate output directory per source and include the selected background in the export notes. Stop on invalid or external artwork before shipping an incomplete archive.

## Worked example

Input or setup

```text
A 120 × 60 SVG exported at widths 64 and 128
```

Expected result

```text
Two PNGs sized 64 × 32 and 128 × 64.
```
