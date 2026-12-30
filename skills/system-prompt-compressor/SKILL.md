---
name: system-prompt-compressor
description: "Shorten long system prompt files and measure savings while preserving operational requirements."
---

# Prompt Compressor

## Inspect

Locate the source template and its rendering code. Inventory exact strings, variables, examples, precedence, refusal conditions and output syntax. Record a baseline with the project tokenizer when available.

## Implement

Edit the source only. Remove duplicated introductory phrases and redundant prose. Keep negations, modality, scope, exceptions, delimiters, embedded code and decision order intact. Keep each rule next to its qualifying conditions.

## Verify

Render identical fixtures before and after. Compare required variables, golden outputs and failure cases. Revert ambiguous edits. Report the token delta and percentage with tokenizer name or approximation method.

## Project workflow

Build one case per exception, required output field and refusal condition. Compare outcomes before comparing token counts. Restore any wording required to keep the cases passing.

## Worked example

Input or setup

```text
Two repeated formatting instructions and one exception
```

Expected result

```text
Keep one formatting instruction and preserve the exception verbatim.
```
