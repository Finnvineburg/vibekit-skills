---
name: json-to-csharp
description: "Infer nested C# models with nullable properties and JSON name attributes."
---

# JSON to C# Classes

Merge all sample object shapes. Preserve original field names with JsonPropertyName and resolve collisions after sanitizing C# identifiers.

## Verify the result

Verify arrays and nested types, mark missing or null fields nullable and deserialize representative samples with System.Text.Json.

## Project workflow

Check the consumer’s schema or typed model and a representative fixture. Reject duplicate keys and preserve number tokens through serialization. If the runtime would round an identifier, use a lossless parser or flag the field before writing.

Evaluate every sample record. Mark missing or null values nullable and retain original keys with JsonPropertyName. Deserialize both complete and sparse examples in the project.

## Worked example

Input or setup

```text
[{"id":1,"name":"Ada"},{"id":2}]
```

Expected result

```text
An integer ID and a nullable Name property.
```
