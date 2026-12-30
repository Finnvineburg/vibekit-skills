---
name: cron-expression-builder
description: "Create a macOS launchd calendar plist and equivalent cron entry for a local recurring job."
---

# Cron & launchd Builder

## Inspect

Resolve the intended local time, weekdays, executable, argument list and working directory. Check paths exist and determine whether the job needs a user session. Flag daylight-saving ambiguities.

## Implement

Write a uniquely labeled plist with absolute ProgramArguments, separate arguments, and StartCalendarInterval dictionaries for the specified days. Escape XML values. Use Sunday 0. Avoid shell interpolation. Include writable log paths if needed. Generate the corresponding five-field cron line with appropriately quoted arguments.

## Verify

Use plutil -lint where available. Compare the next three nominal fire times against the requested schedule and explain sleep/wake differences. Leave installation and job execution to explicit requests.

## Project workflow

Read the scheduler time zone and field count. List the next three runs in that zone, including a boundary near a clock change when applicable. Validate launchd output separately.

## Worked example

Input or setup

```text
A weekday job at 09:00
```

Expected result

```text
Use 0 9 * * 1-5 for a five-field cron schedule.
```
