---
name: webp-to-png
description: "Batch convert local images to PNG or WebP with transparent backgrounds."
---

# WebP to PNG Converter

Decode each source locally at native resolution, respect orientation and retain transparency. Confirm the requested encoder is available.

## Verify the result

Check output signatures and dimensions for every file. Report any lossy conversion or flattened animation.

## Project workflow

Look up the asset pipeline and the dimensions expected by its consumers. Write variants separately from the original. Inspect the decoded output and list dimensions, format and any missing dependencies.

Re-encoding preserves decoded pixels. It cannot recover detail already lost during compression. Inspect the output at native size and verify transparent edges and batch count.

## Worked example

Input or setup

```text
Two transparent WebP icons
```

Expected result

```text
Two PNGs with the original dimensions and alpha channel.
```
