---
name: aspect-ratio-calculator
description: "Reduce pixel dimensions and calculate a proportional target size."
---

# Aspect Ratio Calculator

Reduce the two positive integer dimensions by their greatest common divisor. Scale the unlocked side by the original ratio before rounding.

## Verify the result

Report both the exact ratio and the final pixel dimensions. Check orientation and explain any rounding error.

## Project workflow

Look up the asset pipeline and the dimensions expected by its consumers. Write variants separately from the original. Inspect the decoded output and list dimensions, format and any missing dependencies.

Reduce the source dimensions using their greatest common divisor. Derive the second dimension, round once to a pixel and report any small deviation from the exact ratio.

## Worked example

Input or setup

```text
1920 × 1080 resized to 1280 wide
```

Expected result

```text
16:9 and 1280 × 720.
```
