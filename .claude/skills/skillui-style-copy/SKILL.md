---
name: skillui-style-copy
description: Copy the visual style of a site the user likes. Uses the SkillUI CLI to extract colors, fonts and spacing (and with --mode ultra components and screenshots) into a folder, then builds pages in that style. Use when the user says "copy the style of <site>", "make it look like linear.app", "extract the design system of <url>", or "use SkillUI".
---

# SkillUI: copy a site's style

Wrapper around the third-party CLI SkillUI (https://github.com/amaancoderx/npxskillui). The extraction is done by the tool, not by this skill.

## Prerequisites
Node.js 20+. Install once (ask the user before installing anything globally):
`npm install -g skillui`

## Steps
1. Get the reference URL from the user. Never guess one.
2. Run `skillui --url <url>` (add `--mode ultra` if the user wants components and screenshots). Note the output folder it creates.
3. Read the generated design-system files in that folder completely (colors, fonts, spacing).
4. Build the requested page using exactly those tokens. Do not mix in other palettes or fonts.
5. Report which tokens you applied and where the output folder is.

## Rules
- Reproduce the style (colors, type, spacing), never copy text, logos or images of the reference site.
- If `skillui` is missing or fails, say so and show the error; do not fake the extraction.
