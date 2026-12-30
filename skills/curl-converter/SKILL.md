---
name: curl-converter
description: "Translate common cURL requests into fetch and Python requests code."
---

# cURL Converter

Tokenize the command without launching a shell. Extract the method, URL, headers and body. Reject unsupported flags and redact credentials by default.

## Verify the result

Check quoting, repeated data flags and inferred POST behavior. Return code only and do not send the request.

## Project workflow

Identify the exact input convention from a call site or sample. Keep source order for batches. Report ambiguous units or malformed records with their position and avoid silently guessing a replacement.

Check the method, URL, headers and body as inert data. Review payloads separately for secrets. Avoid shell expansion and never send the request during conversion.

## Worked example

Input or setup

```text
A POST with a JSON body and a bearer header
```

Expected result

```text
Equivalent fetch and Python requests with masked authorization values.
```
