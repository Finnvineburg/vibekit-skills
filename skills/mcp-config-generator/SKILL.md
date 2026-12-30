---
name: mcp-config-generator
description: "Configure local Codex and Claude MCP entries for requested Playwright, GitHub, PostgreSQL or filesystem integrations."
---

# MCP Config Builder

## Inspect

Locate the intended configuration scope, inspect existing server names and identify the installed clients. Use Codex config.toml and the project .mcp.json for shared Claude settings. Preserve unrelated servers and comments.

## Implement

Merge only requested entries. For stdio use an installed executable and an argument array. Limit filesystem roots to approved directories. Prefer a read-only database connection through an environment-aware launcher. For GitHub HTTP use the official endpoint and reference a token via environment configuration. Keep secret values out of files and output.

## Verify

Parse TOML and JSON, check for duplicate keys and confirm executable availability. List required environment variable names and any untested connections. Start only trusted servers within the requested scope.

## Project workflow

Keep machine-specific paths and credentials outside tracked configuration. Validate the argument array against the installed client and identify the intended project root before enabling a server.

## Worked example

Input or setup

```text
A local files server scoped to a docs directory
```

Expected result

```text
Use a command with separate arguments and the resolved docs path.
```
