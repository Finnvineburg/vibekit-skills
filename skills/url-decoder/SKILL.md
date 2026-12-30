---
name: url-decoder
description: "Encode URI components or decode percent escapes one layer at a time."
---

# URL Decoder & Encoder

Distinguish complete URLs from components. Interpret plus as space only for form data. Decode UTF-8 once without visiting the address.

## Verify the result

Check the round trip of reserved characters and nested escapes. Report malformed sequences without leaking query secrets.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

Use form mode for form-encoded query values. A literal plus in a path should stay a plus. Decode one layer at a time and identify malformed percent sequences.

## Worked example

Input or setup

```text
a%252Fb
```

Expected result

```text
One pass gives a%2Fb. A second gives a/b.
```
