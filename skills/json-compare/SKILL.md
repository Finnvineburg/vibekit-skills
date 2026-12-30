---
name: json-compare
description: "Compare nested JSON values, ignore volatile fields and export a JSON Patch."
---

# JSON Compare

Compare parsed values recursively. Key order is irrelevant in objects but significant in arrays. Escape slash and tilde in JSON Pointer paths.

## Verify the result

Apply the patch to a copy of the filtered input. Verify equality with the filtered target and state which keys were ignored.

## Project workflow

For a noisy API response, distinguish global ignored keys from exact JSON Pointer exclusions. Apply exclusions to both inputs before alignment. If requested, align top-level records by a unique string or numeric identifier. Reject duplicate or missing IDs. Preserve precise numbers. Export the aligned baseline and target with the patch, remove array elements in descending order and replay the patch against that baseline.

## Worked example

Input or setup

```text
Original {"id":1,"time":2}, updated {"id":3,"time":4}, ignore time
```

Expected result

```text
One replace operation at /id with value 3.
```
