---
name: png-to-ico
description: "Package several icon resolutions into a single Windows ICO file."
---

# PNG to ICO

Fit a local image into square transparent canvases and encode each requested size as PNG. Build little-endian icon directory entries with accurate offsets.

## Verify the result

Read the header and every directory entry back. Verify the count, dimensions including 256 encoded as zero, and PNG signatures.

## Project workflow

Look up the asset pipeline and the dimensions expected by its consumers. Write variants separately from the original. Inspect the decoded output and list dimensions, format and any missing dependencies.

Check the smallest resolution at actual size. Verify the directory offsets and remember that a zero width byte denotes 256 pixels. Keep transparent padding around non-square art.

## Worked example

Input or setup

```text
A square transparent icon with 16, 32 and 256 pixel exports
```

Expected result

```text
One ICO directory with three embedded PNGs.
```
