---
name: lead-qualifier
description: "Qualify a list of leads (CSV, pasted text, or raw data) against a specific ICP. Use this skill whenever the user uploads or pastes a lead list and wants to know which leads are qualified, which need research, and which should be skipped. Triggers on: 'qualify these leads', 'which of these are good leads', 'filter my lead list', 'score these contacts', 'check these against my ICP', or any time a list of contacts is provided alongside an ICP or offer context. Always use this skill when a CSV or contact list is present and the user wants qualification output."
---

# Lead Qualifier Skill

Turn a raw list of leads into a qualified, segmented, actionable output based on a specific ICP.

---

## Inputs

The user provides one or more of:

1. **Lead list** - CSV file, pasted rows, or raw text with contact data
2. **ICP context** - either explicitly stated, or pulled from a Notion ICP doc if available
3. **Offer context** - optional, used to sharpen qualification logic

If the ICP is not stated, ask: "Which ICP should I qualify against? If you have an ICP doc in Notion, point me to it and I'll pull it directly."

---

## Step 1 - Parse the Lead List

Extract the following fields from each row (use whatever is available, gracefully skip missing fields):

- First name, last name
- Email
- Company name
- Title / role
- Location (city, country)
- LinkedIn URL
- Any other available fields

If the input is messy or inconsistently formatted, clean it before processing. Handle variations like:
- Multiple fields merged in one column
- Missing headers
- Mixed country formats
- Duplicate entries

---

## Step 2 - Load the ICP

Pull the active ICP criteria. Key dimensions to extract:

**Firmographic filters:**
- Company type (e.g. freight broker, 3PL, SaaS company)
- Employee count range
- Geography (countries or regions)
- Revenue range (if available)

**Role filters:**
- Buyer titles (green light)
- Non-buyer titles (skip)

**Industry keyword filters:**
- Green flag keywords (title, company, bio)
- Red flag keywords (immediate disqualify)

**Disqualifiers:**
- Hard rules that eliminate a lead regardless of other signals
- e.g. "under 20 loads/week", "landscaping company", "enterprise brand"

---

## Step 3 - Research Each Lead

Before scoring, open each lead in the browser and check two things:

- **LinkedIn:** the person's profile and the company page. Confirm the title, the company, the headcount and what the company actually does.
- **Website:** the homepage and the about or services page. Confirm what they sell, who they sell to and where they operate.

Write one line of findings per lead and use it in the scoring below. If a page does not load or nothing can be found, say so and mark the company signal YELLOW. Never guess.

For lists of 50+ leads, research in batches of 10 and show progress after each batch.

---

## Step 4 - Score Each Lead

For each lead, run a qualification pass across three signals, using the research from Step 3:

### Signal 1 - Title match
- Buyer role? GREEN
- Non-buyer role but relevant company? YELLOW
- Non-buyer, irrelevant role? RED

### Signal 2 - Company / industry match
- Company name or known industry matches ICP? GREEN
- Ambiguous (name gives no signal)? YELLOW
- Clear mismatch? RED

### Signal 3 - Geography match
- In target region? GREEN
- Outside target region but ICP allows it? YELLOW
- Explicitly excluded region? RED

---

## Step 5 - Assign a Tier

Based on the three signals, assign each lead one of four tiers:

| Tier | Criteria | Action |
|---|---|---|
| **Qualified** | 2-3 green signals, no red flags | Prioritize for outreach |
| **Needs Research** | Mixed signals or ambiguous company | Check LinkedIn before outreach |
| **Low Priority** | 1 green signal, 1-2 yellow | Back of the queue |
| **Disqualified** | Any hard disqualifier OR 2+ red signals | Remove from list |

---

## Step 6 - Output Format

Present results in three parts.

### Part 1 - Summary

```
Total leads reviewed: X
Qualified: X
Needs Research: X
Low Priority: X
Disqualified: X
```

### Part 2 - Lead-by-Lead Breakdown

For each lead, output a compact block:

```
[TIER] First Last - Company (Location)
Role: [their title]
Signal: [one line explaining why they were tiered this way]
Note: [any specific flag, question, or action needed]
```

Example:
```
[QUALIFIED] Jane Doe - Example Shipping Co (Newark, US)
Role: Owner
Signal: LinkedIn and website both show a US shipping company with a 20 person team. Direct ICP match.
Note: High priority. Open with doc workflow pain hook.

[NEEDS RESEARCH] John Smith - Example Destinations Inc (Miami, US)
Role: President
Signal: Website is thin and the LinkedIn page has no description. Could be freight forwarding or travel.
Note: Company type still unclear after research. Ask before outreach.

[DISQUALIFIED] Sam Lee - Example Landscapes (Canada)
Role: Owner
Signal: Website and LinkedIn both show a landscaping company. No logistics signal.
Note: Remove from list.
```

### Part 3 - Qualified List (clean)

After the breakdown, output a clean list of qualified leads only, formatted for easy copy-paste or follow-up:

```
QUALIFIED LEADS
---------------
1. Jane Doe | Example Shipping Co | jane@example.com | Owner
2. Alex Kim | Example Logistics | alex@example.com | Agent Owner
...
```

---

## Handling Edge Cases

**No ICP provided:**
Ask for it before proceeding. Do not guess.

**Very short titles (e.g. "Owner" with no company context):**
Rely on the LinkedIn and website research from Step 3. If the company still cannot be identified, default to YELLOW on the company signal and flag it.

**Non-English profiles or company names:**
Apply the same logic. Geography and title signals still apply.

**Duplicate leads:**
Note duplicates in the output. Do not score them twice.

**Large lists (50+ leads):**
Process all leads but summarize patterns at the top:
"Most disqualified leads are from [X industry]. Most qualified leads are [Y role] at [Z company type]."

---

## Tone and Format Rules

- Be concise in each lead block. One line per signal.
- Never over-explain a disqualification. "Landscaping company. No logistics signal." is enough.
- Flag ambiguous cases clearly so the user knows exactly what to check.
- Do not apologize for disqualifications. The goal is a clean list, not a full one.
- If the user asks to re-qualify against a different ICP, re-run from Step 2. Reuse the Step 3 research, do not repeat it.

---

## Example Trigger Phrases

- "Can you qualify these leads against my ICP?"
- "Here's my lead list, which ones should I reach out to?"
- "Filter this CSV and tell me who's worth contacting"
- "Score these contacts for my offer"
- "Which of these are real prospects?"
