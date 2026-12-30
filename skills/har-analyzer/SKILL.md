---
name: har-analyzer
description: "Find slow or failed HTTP requests and export a private summary."
---

# HAR Analyzer

Read log.entries locally. Rank entries by total elapsed time. Avoid summing parallel durations as if they were page load time.

## Verify the result

Strip cookies, query strings, bodies, headers and private paths before sharing. Confirm errors and slow requests against the original indices.

## Project workflow

Use startedDateTime for the start offset and time for duration. If start times are absent, report durations without a timeline. Group by hostname only in a private local view. Export request index, method, status, duration and flags only. Treat status zero as a failed request.

## Worked example

Input or setup

```text
One slow 200 response and a fast 503 response
```

Expected result

```text
Report one slow request and one failed request with original entry indices.
```
