---
name: token-counter
description: "Count text tokens with o200k_base or cl100k_base and check a context budget."
---

# AI Token Counter

Select an encoding that matches the requested model. Treat embedded special-token syntax as text unless specifically instructed otherwise.

## Verify the result

Compare the encoded count to the context limit. State whether chat wrappers, tool schemas and output reservations are included.

## Project workflow

Compare the exact same input across encodings. Reserve output tokens in each context window, report overflow separately and apply the supplied input and output rates per million. State whether cost assumes full reserve use. Do not equate a tokenizer with a particular model price.

## Worked example

Input or setup

```text
hello world with cl100k_base, a 10-token limit and 3 reserved
```

Expected result

```text
Two input tokens and five tokens left.
```
