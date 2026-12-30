# VibeKit developer skills

[VibeKit](https://runvibekit.com/) pairs 76 browser tools with project skills for Codex and Claude Code. Each skill includes a worked example, expected result and verification steps.

Skills and code are [MIT licensed](LICENSE). Original data and charts use [CC BY 4.0](DATA-LICENSE.md). Third-party terms remain in effect.

For more examples, see the [fixture library](https://github.com/Finnvineburg/vibekit-test-data), [benchmark runner](https://github.com/Finnvineburg/vibekit-benchmarks) and [JSON precision checks](https://github.com/Finnvineburg/vibekit-json-precision).

## Install one skill

From your project, review the [JSON comparison skill](skills/json-compare/SKILL.md) and back up any local changes before installing.

```sh
npx skills add Finnvineburg/vibekit-skills --skill json-compare --agent codex claude-code --copy
```

Replace json-compare with another directory name below. For manual installation, copy the selected folder into .agents/skills/ for Codex or .claude/skills/ for Claude Code. No service account or VibeKit API is required.

## Run a first example

Ask your agent to compare two snapshots, ignoring only /meta/time.

```json
[{"id":7,"plan":"Free","meta":{"time":1}},{"id":7,"plan":"Pro","meta":{"time":2}}]
```

Use the first item as the original and the second as the update. Expect one replace operation at /plan. Check the result in [JSON Compare](https://runvibekit.com/tools/json-compare/).

## Verify the files

Clone the repository and run `node verify.mjs` with Node 22 or newer. It checks skill names, example sections, file checksums and 20 input and expected-output pairs. Compare your own output byte for byte with the first JSON case using `node verify.mjs json 1 result.json`. Use the exact text without a final line break. This checks the fixtures and your supplied file without executing an agent. [Run the cases interactively](https://runvibekit.com/reference/).

Review the output before applying changes. Keep secrets and production inputs out of shared examples. [Contributing](CONTRIBUTING.md)


## Config & Rules

| Skill | Try it in your browser |
| --- | --- |
| [AGENTS.md Generator](skills/agents-md-generator/SKILL.md) | [Open AGENTS.md Generator](https://runvibekit.com/tools/agents-md-generator/) |
| [Cursor & Windsurf Rules](skills/cursorrules-builder/SKILL.md) | [Open Cursor & Windsurf Rules](https://runvibekit.com/tools/cursorrules-builder/) |
| [MCP Config Builder](skills/mcp-config-generator/SKILL.md) | [Open MCP Config Builder](https://runvibekit.com/tools/mcp-config-generator/) |
| [.gitignore Generator](skills/gitignore-vibe-cleaner/SKILL.md) | [Open .gitignore Generator](https://runvibekit.com/tools/gitignore-vibe-cleaner/) |
| [.env Sanitizer](skills/env-example-sanitizer/SKILL.md) | [Open .env Sanitizer](https://runvibekit.com/tools/env-example-sanitizer/) |

## Database & Auth

| Skill | Try it in your browser |
| --- | --- |
| [Supabase RLS Generator](skills/supabase-rls-generator/SKILL.md) | [Open Supabase RLS Generator](https://runvibekit.com/tools/supabase-rls-generator/) |
| [SQL to Drizzle & Prisma](skills/sql-to-drizzle-prisma/SKILL.md) | [Open SQL to Drizzle & Prisma](https://runvibekit.com/tools/sql-to-drizzle-prisma/) |
| [Webhook Signature Tester](skills/webhook-signature-tester/SKILL.md) | [Open Webhook Signature Tester](https://runvibekit.com/tools/webhook-signature-tester/) |
| [Rate Limit Calculator](skills/rate-limit-calculator/SKILL.md) | [Open Rate Limit Calculator](https://runvibekit.com/tools/rate-limit-calculator/) |
| [Cron & launchd Builder](skills/cron-expression-builder/SKILL.md) | [Open Cron & launchd Builder](https://runvibekit.com/tools/cron-expression-builder/) |
| [SQL Syntax Validator](skills/sql-validator/SKILL.md) | [Open SQL Syntax Validator](https://runvibekit.com/tools/sql-validator/) |

## AI & Prompts

| Skill | Try it in your browser |
| --- | --- |
| [LLM Cost Calculator](skills/llm-token-cost-calculator/SKILL.md) | [Open LLM Cost Calculator](https://runvibekit.com/tools/llm-token-cost-calculator/) |
| [JSON Schema Generator](skills/json-schema-prompt-builder/SKILL.md) | [Open JSON Schema Generator](https://runvibekit.com/tools/json-schema-prompt-builder/) |
| [Prompt Guardrails](skills/prompt-injection-sanitizer/SKILL.md) | [Open Prompt Guardrails](https://runvibekit.com/tools/prompt-injection-sanitizer/) |
| [Prompt Compressor](skills/system-prompt-compressor/SKILL.md) | [Open Prompt Compressor](https://runvibekit.com/tools/system-prompt-compressor/) |
| [AI Fallback Router](skills/ai-fallback-router-builder/SKILL.md) | [Open AI Fallback Router](https://runvibekit.com/tools/ai-fallback-router-builder/) |
| [AI Token Counter](skills/token-counter/SKILL.md) | [Open AI Token Counter](https://runvibekit.com/tools/token-counter/) |

## Security & Launch

| Skill | Try it in your browser |
| --- | --- |
| [Launch Security Audit](skills/vibe-launch-security-audit/SKILL.md) | [Open Launch Security Audit](https://runvibekit.com/tools/vibe-launch-security-audit/) |
| [JWT Inspector](skills/jwt-inspector-generator/SKILL.md) | [Open JWT Inspector](https://runvibekit.com/tools/jwt-inspector-generator/) |
| [CORS Policy Builder](skills/cors-policy-builder/SKILL.md) | [Open CORS Policy Builder](https://runvibekit.com/tools/cors-policy-builder/) |
| [README Generator](skills/readme-launch-writer/SKILL.md) | [Open README Generator](https://runvibekit.com/tools/readme-launch-writer/) |
| [Dockerfile Generator](skills/dockerfile-vibe-optimizer/SKILL.md) | [Open Dockerfile Generator](https://runvibekit.com/tools/dockerfile-vibe-optimizer/) |

## XML

| Skill | Try it in your browser |
| --- | --- |
| [XML Formatter & Validator](skills/xml-formatter/SKILL.md) | [Open XML Formatter & Validator](https://runvibekit.com/tools/xml-formatter/) |
| [XML to JSON](skills/xml-to-json/SKILL.md) | [Open XML to JSON](https://runvibekit.com/tools/xml-to-json/) |
| [XML to CSV](skills/xml-to-csv/SKILL.md) | [Open XML to CSV](https://runvibekit.com/tools/xml-to-csv/) |
| [XML Schema Validator](skills/xml-schema-validator/SKILL.md) | [Open XML Schema Validator](https://runvibekit.com/tools/xml-schema-validator/) |
| [XML Tree Viewer](skills/xml-viewer/SKILL.md) | [Open XML Tree Viewer](https://runvibekit.com/tools/xml-viewer/) |

## Developer Utils

| Skill | Try it in your browser |
| --- | --- |
| [Epoch Converter](skills/epoch-converter/SKILL.md) | [Open Epoch Converter](https://runvibekit.com/tools/epoch-converter/) |
| [UUID Generator](skills/uuid-generator/SKILL.md) | [Open UUID Generator](https://runvibekit.com/tools/uuid-generator/) |
| [HAR Analyzer](skills/har-analyzer/SKILL.md) | [Open HAR Analyzer](https://runvibekit.com/tools/har-analyzer/) |
| [Byte Size Converter](skills/byte-converter/SKILL.md) | [Open Byte Size Converter](https://runvibekit.com/tools/byte-converter/) |
| [Unicode Converter](skills/unicode-converter/SKILL.md) | [Open Unicode Converter](https://runvibekit.com/tools/unicode-converter/) |
| [URL Decoder & Encoder](skills/url-decoder/SKILL.md) | [Open URL Decoder & Encoder](https://runvibekit.com/tools/url-decoder/) |
| [Base64 Decoder & Encoder](skills/base64-decoder/SKILL.md) | [Open Base64 Decoder & Encoder](https://runvibekit.com/tools/base64-decoder/) |
| [Chmod Calculator](skills/chmod-calculator/SKILL.md) | [Open Chmod Calculator](https://runvibekit.com/tools/chmod-calculator/) |
| [Binary Translator](skills/binary-translator/SKILL.md) | [Open Binary Translator](https://runvibekit.com/tools/binary-translator/) |
| [Hex Decoder](skills/hex-decoder/SKILL.md) | [Open Hex Decoder](https://runvibekit.com/tools/hex-decoder/) |
| [cURL Converter](skills/curl-converter/SKILL.md) | [Open cURL Converter](https://runvibekit.com/tools/curl-converter/) |

## JSON & YAML

| Skill | Try it in your browser |
| --- | --- |
| [JSON Formatter & Validator](skills/json-formatter/SKILL.md) | [Open JSON Formatter & Validator](https://runvibekit.com/tools/json-formatter/) |
| [JSON Compare](skills/json-compare/SKILL.md) | [Open JSON Compare](https://runvibekit.com/tools/json-compare/) |
| [JSON Minifier](skills/json-minifier/SKILL.md) | [Open JSON Minifier](https://runvibekit.com/tools/json-minifier/) |
| [JSON Escape & Unescape](skills/json-escape/SKILL.md) | [Open JSON Escape & Unescape](https://runvibekit.com/tools/json-escape/) |
| [JSON to CSV](skills/json-to-csv/SKILL.md) | [Open JSON to CSV](https://runvibekit.com/tools/json-to-csv/) |
| [YAML to JSON](skills/yaml-to-json/SKILL.md) | [Open YAML to JSON](https://runvibekit.com/tools/yaml-to-json/) |
| [JSON Path Finder](skills/json-path-finder/SKILL.md) | [Open JSON Path Finder](https://runvibekit.com/tools/json-path-finder/) |
| [JSON Stringify](skills/json-stringify/SKILL.md) | [Open JSON Stringify](https://runvibekit.com/tools/json-stringify/) |
| [JSON to Table](skills/json-to-table/SKILL.md) | [Open JSON to Table](https://runvibekit.com/tools/json-to-table/) |
| [JSON to C# Classes](skills/json-to-csharp/SKILL.md) | [Open JSON to C# Classes](https://runvibekit.com/tools/json-to-csharp/) |
| [JSON Tree Viewer](skills/json-viewer/SKILL.md) | [Open JSON Tree Viewer](https://runvibekit.com/tools/json-viewer/) |

## CSS & Layout

| Skill | Try it in your browser |
| --- | --- |
| [PX to REM Converter](skills/px-to-rem/SKILL.md) | [Open PX to REM Converter](https://runvibekit.com/tools/px-to-rem/) |
| [CSS Flexbox Generator](skills/flexbox-generator/SKILL.md) | [Open CSS Flexbox Generator](https://runvibekit.com/tools/flexbox-generator/) |
| [RGB to Hex Converter](skills/rgb-to-hex/SKILL.md) | [Open RGB to Hex Converter](https://runvibekit.com/tools/rgb-to-hex/) |
| [CSS Grid Generator](skills/css-grid-generator/SKILL.md) | [Open CSS Grid Generator](https://runvibekit.com/tools/css-grid-generator/) |
| [CSS Formatter](skills/css-formatter/SKILL.md) | [Open CSS Formatter](https://runvibekit.com/tools/css-formatter/) |

## Images & SVG

| Skill | Try it in your browser |
| --- | --- |
| [SVG to PNG Converter](skills/svg-to-png/SKILL.md) | [Open SVG to PNG Converter](https://runvibekit.com/tools/svg-to-png/) |
| [Base64 to Image](skills/base64-to-image/SKILL.md) | [Open Base64 to Image](https://runvibekit.com/tools/base64-to-image/) |
| [WebP to PNG Converter](skills/webp-to-png/SKILL.md) | [Open WebP to PNG Converter](https://runvibekit.com/tools/webp-to-png/) |
| [Aspect Ratio Calculator](skills/aspect-ratio-calculator/SKILL.md) | [Open Aspect Ratio Calculator](https://runvibekit.com/tools/aspect-ratio-calculator/) |
| [PNG to ICO](skills/png-to-ico/SKILL.md) | [Open PNG to ICO](https://runvibekit.com/tools/png-to-ico/) |
| [SVG Path Editor](skills/svg-path-editor/SKILL.md) | [Open SVG Path Editor](https://runvibekit.com/tools/svg-path-editor/) |

## Markdown

| Skill | Try it in your browser |
| --- | --- |
| [Markdown Table Generator](skills/markdown-table-generator/SKILL.md) | [Open Markdown Table Generator](https://runvibekit.com/tools/markdown-table-generator/) |
| [Markdown to HTML](skills/markdown-to-html/SKILL.md) | [Open Markdown to HTML](https://runvibekit.com/tools/markdown-to-html/) |
| [Markdown to PDF](skills/markdown-to-pdf/SKILL.md) | [Open Markdown to PDF](https://runvibekit.com/tools/markdown-to-pdf/) |
| [Mermaid Viewer](skills/mermaid-viewer/SKILL.md) | [Open Mermaid Viewer](https://runvibekit.com/tools/mermaid-viewer/) |

## Code & HTML

| Skill | Try it in your browser |
| --- | --- |
| [HTML Viewer](skills/html-viewer/SKILL.md) | [Open HTML Viewer](https://runvibekit.com/tools/html-viewer/) |
| [Regex Tester](skills/regex-tester/SKILL.md) | [Open Regex Tester](https://runvibekit.com/tools/regex-tester/) |
| [HTML Formatter](skills/html-formatter/SKILL.md) | [Open HTML Formatter](https://runvibekit.com/tools/html-formatter/) |
| [HTML Minifier](skills/html-minifier/SKILL.md) | [Open HTML Minifier](https://runvibekit.com/tools/html-minifier/) |
| [HTML Entity Decoder](skills/html-decoder/SKILL.md) | [Open HTML Entity Decoder](https://runvibekit.com/tools/html-decoder/) |
| [Text Diff Checker](skills/diff-checker/SKILL.md) | [Open Text Diff Checker](https://runvibekit.com/tools/diff-checker/) |
| [JavaScript Minifier](skills/js-minifier/SKILL.md) | [Open JavaScript Minifier](https://runvibekit.com/tools/js-minifier/) |
| [Code Beautifier](skills/code-beautifier/SKILL.md) | [Open Code Beautifier](https://runvibekit.com/tools/code-beautifier/) |

## CSV & Tables

| Skill | Try it in your browser |
| --- | --- |
| [CSV Validator](skills/csv-validator/SKILL.md) | [Open CSV Validator](https://runvibekit.com/tools/csv-validator/) |
| [CSV to Markdown](skills/csv-to-markdown/SKILL.md) | [Open CSV to Markdown](https://runvibekit.com/tools/csv-to-markdown/) |
| [CSV to SQL](skills/csv-to-sql/SKILL.md) | [Open CSV to SQL](https://runvibekit.com/tools/csv-to-sql/) |
| [CSV Viewer](skills/csv-viewer/SKILL.md) | [Open CSV Viewer](https://runvibekit.com/tools/csv-viewer/) |
