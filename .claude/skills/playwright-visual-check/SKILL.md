---
name: playwright-visual-check
description: Open the user's site in a real browser with Playwright, screenshot each page on desktop and mobile, click through it, and list what is broken. Use when the user says "check my site", "screenshot the pages", "find visual bugs", or mentions Playwright CLI.
---

# Playwright: check the rendered result

Based on Microsoft's Playwright CLI (https://github.com/microsoft/playwright-cli).

## Setup (ask before installing)
`npm install -g @playwright/cli@latest` then `playwright-cli install --skills`.
In a Claude Code cloud container, Chromium and `require('playwright')` are already installed: use them directly, never reinstall.

## Steps
1. Get the local URL (start the dev server if the user asks you to).
2. For each page: screenshot at desktop (e.g. 1440x900) and mobile (e.g. 390x844). Save to the scratchpad, not the repo.
3. Click main links and buttons; note console errors, 404s, overflow, overlaps, unreadable contrast.
4. Look at the screenshots yourself before reporting.
5. Report a list: page, viewport, problem, suggested fix. Fix nothing unless asked.
