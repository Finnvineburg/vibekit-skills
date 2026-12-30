---
name: xml-schema-validator
description: "Validate an XML document against an XSD locally with libxml2."
---

# XML Schema Validator

Load a local schema with external entity and network resolution disabled. Validate namespace bindings and separate malformed schemas from invalid instances.

## Verify the result

Report failing lines and constraints. Test one expected pass and one rejected value for the same XSD.

## Project workflow

Locate the consuming parser and a sample of its namespace and whitespace conventions. Test a copy with the same parser. Report the element path or source line when validation fails.

Validate the schema itself, match namespace URIs and then check the instance. Supply a self-contained XSD. Test a valid value alongside the rejected one.

## Worked example

Input or setup

```text
An XSD positiveInteger element containing -2
```

Expected result

```text
A validation failure identifying the line and type constraint.
```
