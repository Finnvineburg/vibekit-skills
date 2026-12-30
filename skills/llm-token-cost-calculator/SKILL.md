---
name: llm-token-cost-calculator
description: "Estimate monthly LLM spend from model calls and traffic assumptions when reviewing an AI application."
---

# LLM Cost Calculator

## Inspect

Locate SDK clients, provider adapters, model aliases, retries, cached inputs, tools and output limits. Trace the number of calls per request without collecting private prompts. Separate background tasks from interactive requests.

## Implement

Prefer supplied input and output counts per request, including explicit zeroes. For either missing count, use a matching tokenizer or label the estimate and its assumptions. Compute tokens times rate per million divided by one million for each billing class, then multiply by calls and monthly volume. Use supplied or verified dated rates with currency and model IDs.

## Verify

Return a per-route table with typical and peak scenarios, assumptions and sensitivity to retries. Check totals against any available aggregate usage. Flag unknown prices and avoid treating an output cap as observed usage.

## Project workflow

Use billed token counts from aggregate usage for each direction. An explicit zero overrides the corresponding estimate. Document cached usage, retries and rates separately.

## Worked example

Input or setup

```text
1,000 input and 250 output tokens at USD 2 and USD 8 per million
```

Expected result

```text
One request costs USD 0.004. At 10,000 requests the total is USD 40.
```
