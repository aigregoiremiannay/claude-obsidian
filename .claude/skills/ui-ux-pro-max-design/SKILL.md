---
name: ui-ux-pro-max-design
description: Pick a visual style, color palette and font pairing for a product (website, mobile app, SaaS) with the UI UX Pro Max skill (80 styles, 194 palettes, 74 font pairings), then build the page. Use when the user asks to choose style, palette or fonts, or mentions UI UX Pro Max.
---

# UI UX Pro Max: style, palette, fonts

Wrapper around the third-party plugin https://github.com/nextlevelbuilder/ui-ux-pro-max-skill. Its searches use Python 3; if missing, say so.

## Setup (user runs these in Claude Code; they are slash commands)
1. `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`
2. `/plugin install ui-ux-pro-max@ui-ux-pro-max-skill`

## Use
1. Ask for the product type and audience (e.g. billing SaaS for freelancers).
2. Use the plugin to pick one style, one palette and one font pairing. Show the choice with a one-line reason each.
3. Build the requested page with those choices only.

## If the plugin is not installed
Tell the user to install it. You may propose a style/palette/fonts yourself, but state that it is not from the plugin's catalog.
