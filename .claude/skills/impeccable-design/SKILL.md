---
name: impeccable-design
description: Avoid typical AI-generated design flaws (same font everywhere, purple gradients, cards inside cards) using the Impeccable toolkit and its /impeccable commands (init, audit, polish). Use when the user asks to polish, audit or "de-AI" a UI, or mentions Impeccable.
---

# Impeccable: anti AI-design defaults

Wrapper around the third-party toolkit Impeccable (https://github.com/pbakaus/impeccable), which provides about 24 commands such as `/impeccable polish` and `/impeccable audit`. Their exact behavior comes from the tool, so read its docs rather than assuming.

## Setup (ask the user before running)
1. In the project root: `npx impeccable install` (the installer offers an automatic verification hook; let the user decide).
2. Once, in Claude Code: `/impeccable init`.

## Use
- Audit a page: `/impeccable audit`
- Fix issues: `/impeccable polish`

## If the tool is not installed
Do a manual review against the common flaws: one font used everywhere, default purple/blue gradients, cards nested in cards, low contrast, uniform spacing, generic hero layouts. List findings by severity and propose fixes; make no edits until the user approves.
