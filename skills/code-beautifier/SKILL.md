---
name: code-beautifier
description: "Format JavaScript, CSS, HTML or JSON with automatic language detection."
---

# Code Beautifier

Identify the source language from the extension or parser, using an explicit override for ambiguous fragments. Apply a suitable local formatter.

## Verify the result

Verify syntax, string literals and significant whitespace. Avoid evaluating source or converting between languages.

## Project workflow

Use the runtime and parser versions pinned by the repository. Exercise an isolated fixture with the existing test command. If a construct is unsupported, return a diagnostic and preserve the source.

Choose the language explicitly for ambiguous snippets. Preserve comments, literals and significant whitespace. Run a parser for the intended dialect before using the output.

## Worked example

Input or setup

```text
An object with quoted JSON keys
```

Expected result

```text
The JSON formatter is selected and the object is indented.
```
