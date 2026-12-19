---
name: proposal
description: >-
  Create a client-facing project Proposal in Notion and a matching clean black
  and white PDF. Reads the call transcript from a meeting recording tool such
  as Fathom and the project's Notion Overview page, writes a Proposal -
  [project] page, then renders a PDF from that same content and delivers both.
  Use when the user says "create a proposal", "build the proposal", "write up
  the proposal for [project]", or "proposal PDF". Always name the project
  first.
---

# Project Proposal

Produces the client-facing **Proposal - [project]** Notion page AND a black and
white PDF of the same content, ready to send. The proposal is a polished
continuation of the internal Overview: same story, more detail on what will be
built.

## Step 1: name the project, read the call and the Overview

Get the project from the user. Then pull the transcript of the client call from
your meeting recording tool (Fathom, for example) and work out what the client
actually wants built: the problem, the scope, the constraints and anything said
about budget or timeline.

Then read the Notion **Overview - [project]** page for that project (search
Notion, fetch the full page). The Overview is the source of truth for scope,
phases, risks, and pricing, and the transcript fills in what the client said.
If the two disagree, flag it and ask. If pricing/timeline are still TBC, ask
the user for the numbers before writing.

## Step 2: build the Notion Proposal page first (source of truth)

**Order matters: fully build and finalize the Notion page before you touch the PDF.** The Notion
page is the canonical proposal; the PDF in Step 3 is just a black and white rendering of it.

Create (or update) a project-level Notion page titled **Proposal - [project]** under
the project page. Sections, in this exact order:

1. **Overview** : one dense paragraph, a continuation of the project overview.
2. **Objectives** : the outcomes in the client's terms.
3. **Scope of Work** : one subsection per phase, each describing in real detail
   what gets implemented. This is the heart of the document, write it fully.
   End with an explicit **Out of scope** line.
4. **Approach & Timeline** : how the work runs (phased, demoed), plus a timeline table.
5. **Investment** : fixed price table by phase, a core total, optional add-ons priced
   separately, the retainer, and the payment schedule.
6. **Client Dependencies** : what you need from the client, with owner.
7. **Next Steps** : the exact actions to start.

No "Prepared by" line and no "Why us" section in the page body. Use a divider
between every section and native Notion tables for the Timeline and Investment.

## Step 3: render the PDF from the finalized Notion page

Only after the Notion page is complete. The PDF must mirror that page's content exactly (same
sections, same tables, same numbers), in black and white tones only.

1. Build the PDF from the section content of the Notion page (a heading per
   section, a subheading per phase, tight bullet lists, tables with a total row).
2. Render it to the client's docs folder (create it if missing):
   `docs/proposals/<client>/proposal-<client>-DD-MM-YYYY.pdf`
   Every client gets one folder under `docs/proposals/`, named after the client, holding that
   client's proposal(s).
3. Read the PDF back and confirm: black and white only, no logos, both tables, and
   **zero em dashes**.

## Step 4: attach at the end of the page, and deliver

- Append the rendered PDF as a file block at the **end** of the Notion **Proposal - [project]**
  page (Notion File Upload API: create upload, send bytes, attach as a file block), so the page
  is the document and the PDF sits at the bottom.
- Also hand the user the local PDF file path (`docs/proposals/<client>/...`).

## Style rules

- **No em dashes and no en dashes** anywhere in the proposal (page or PDF). Use commas,
  colons, parentheses, or "to" for ranges.
- **Company voice: always "we", never "I".** Your company speaks as a team: "we work", "we
  deliver", "we will build". Never first-person singular anywhere in the page or PDF.
- Black and white tones only, no logos, no accent colors, plain sans-serif font.
- Polished, professional, clear, and dense with concrete detail. The Scope of Work must
  read as a detailed continuation of the Overview, not a bullet list of feature names.
