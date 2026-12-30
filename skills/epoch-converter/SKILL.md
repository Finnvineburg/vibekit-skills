---
name: epoch-converter
description: "Convert Unix timestamps or ISO dates in bulk to UTC and local time."
---

# Epoch Converter

Determine the unit explicitly for ambiguous timestamps. Scale seconds by 1,000 and require an offset on date strings to avoid host-dependent parsing.

## Verify the result

Round-trip milliseconds, including negative values. Label the local time zone and keep the original row order.

## Project workflow

Use explicit IANA time zones for regional comparisons. Test both sides of a daylight saving transition, keeping the original epoch instant fixed across zones. Report the UTC offset for each converted time.

## Worked example

Input or setup

```text
1700000000 seconds or 1700000000000 milliseconds
```

Expected result

```text
Both give 2023-11-14T22:13:20.000Z.
```
