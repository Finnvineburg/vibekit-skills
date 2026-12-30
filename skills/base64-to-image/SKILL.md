---
name: base64-to-image
description: "Decode image data, inspect dimensions and copy a reusable data URL."
---

# Base64 to Image

Split a data URL at its first comma and validate the Base64 payload. Determine the format from the bytes and reject a conflicting MIME type.

## Verify the result

Verify the image decoder accepts the file. Re-encode the unchanged bytes and compare with normalized input.

## Project workflow

Look up the asset pipeline and the dimensions expected by its consumers. Write variants separately from the original. Inspect the decoded output and list dimensions, format and any missing dependencies.

Check the declared media type against the file signature, remove transport whitespace and confirm the bytes decode locally. Preserve the original data for download and add descriptive alt text before publishing.

## Worked example

Input or setup

```text
A PNG data URL for a 128 × 128 icon
```

Expected result

```text
A decoded preview, original PNG bytes and a reusable image tag.
```
