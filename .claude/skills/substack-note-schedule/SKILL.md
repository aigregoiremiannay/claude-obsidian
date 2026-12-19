---
name: substack-note-schedule
description: Takes Substack short posts sitting at Status "To Review" in the Notion Content DB and schedules them as Notes on Substack via the browser pane, then flips each row to "Scheduled" once confirmed. Use when the user says "schedule my Substack notes", "schedule next week's notes", "run substack-note-schedule", or asks to move To Review Substack short posts onto the Substack calendar. Always show the batch (titles + slots) before scheduling unless the user has already approved that exact batch in this conversation.
---

# Substack Note Schedule

Moves Substack `Short Post` rows from `To Review` to actually scheduled on
Substack, then to `Scheduled` in Notion. One post at a time, verified at every
step. The schedule action fails silently if you skip the verification gate
below, and a failed one leaves no trace anywhere to retry from.

## Inputs

A date range (e.g. "next week", or explicit dates). Resolve it to calendar
dates before querying.

## 1. Find the batch

Query the Content DB data source `collection://<your Content DB data source>`
(rows mode) for:
- `Status` = `To Review`
- `Content Type` = `Short Post`
- `Platform` contains `Substack`
- `Publish Date` within the resolved range

Sort by Publish Date ascending. **Count the rows from the result itself** (a
tally by day, not an estimate) and give the user the exact number and range. A
run was once announced as 62 notes and was really 74. **Show the user the list
(title + slot) before scheduling anything**, unless they already approved this
exact batch in the current conversation (e.g. they just said "run it on next
week's notes" right after seeing the range). This is publishing in your name,
so approval is per batch and never carries forward from an earlier run.

If a row's Notes field flags something like "verify before posting", surface
that specific flag to the user before scheduling that row.

## 2. Per post: schedule on Substack

**Time of day.** If the Notes field has `Slot: <Day> <HH:MM>`, that is the local
time. Notes are usually empty, so then use the Publish Date hour converted
from UTC to your local time zone.

**Randomize the minute.** Never schedule on the exact hour. Pick a random
minute from 1 to 59 for every post, never :00, never the same one twice in a
row. Posts landing exactly on the hour looks automated.

**Bodies.** `notion-fetch` returns about 2k tokens of schema noise per page, so
fetch in parallel groups of 8, one group ahead of the posts you are scheduling.
The `<b>` block is the first paragraph and the only bold part. Type every
paragraph as one line separated by `\n`, with the curly quotes and apostrophes
exactly as in Notion. Italic words (`<i>`) are lost when typed, so list them in
the final report.

### Fast path (default): `helpers.js`, one batch per note

Tested on a 74-note run. Clicking and screenshots per step took 10+ calls per
note, this takes one.

1. Browser pane on `substack.com/@<your-handle>`, signed in. Paste `helpers.js`
   (in this folder) into `javascript_tool` once. It defines `window.Z`. If a later
   call says `Z is not defined`, the page reloaded: paste it again.
2. For each note send ONE `browser_batch` with four actions, in this order:
   - `javascript_tool`: `await Z.open('Scheduled for <prev date, time>')`
     (`null` for the first note of the run). Opens the composer and Drafts,
     verifies the PREVIOUS note is in the list, clicks Create new, waits for an
     empty editor that is on top, and focuses it.
   - `javascript_tool`: `await Z.sleep(1800); const e=Z.ed(); if(!e||!Z.top(e)||e.innerText.trim().length) throw new Error('composer not ready'); e.focus(); 'focused'`
     (the composer re-mounts after open; typing before this pause was lost once).
   - `computer` `type` with the note text.
   - `javascript_tool`: `await Z.finish({DAY:'13', TIME:'19:28', HDR:'Schedule for Nov 13, 7:28 PM', BAN:'Scheduled for Nov 13, 7:28 PM', FIRST:'first words', LAST:'last words'})`.
     Bolds the first paragraph, sets date and time, checks the header, Saves,
     gates on the "Scheduled for" banner, clicks Schedule and returns the toast.
     For a date in the next month add `NEXT:true, MONTH:'December'`.
   Any thrown error stops the batch before anything bad is sent.
3. The toast is not proof. Note N is verified by note N+1's `Z.open`, which
   checks that N's banner is in Drafts. Flip Notion to `Scheduled` for note N
   only after that (so one note behind), and verify the last note with a final
   `Z.open` plus a full-list count (below).
4. Send the user a one-line status every 5 to 10 notes on a long run.

### When it throws

- `no bold toolbar` or `typed text complete`: the text did not land, usually
  because the composer re-mounted. Check `Z.ed().innerText`. If the editor is
  empty and blank, refocus, retype and rerun `Z.finish` only. If it already
  holds text, never type again.
- `VERIFY FAIL` or `DUPLICATE`: Drafts lag, not a failed schedule. Open Drafts,
  click Load more until the row count stops growing, and count. The list
  paginates at 20 rows and can show a row twice for a moment while reloading.
  Expect `older drafts + notes done`. Only redo a note when it is truly absent.
- `GUARD editing existing draft` or an `Update` button in the composer: a click
  landed on an older scheduled draft. Do not type. Cancel and start again from
  Drafts. Nothing is saved unless Update is clicked.
- Never use fixed waits for app state. Substack lags a few seconds at random.
  Wait on a condition (`Z.until`), and check that the editor is on top and empty
  before typing.

### Manual path (fallback if helpers.js stops working)

1. Create, then Note, click into the body and type the content.
2. Triple-click the first line, wait for the floating toolbar, click Bold (the
   first icon). Keyboard shortcuts silently do nothing about half the time.
3. Click the calendar icon, pick the date (arrows change month).
4. Set the time with `form_input` on the time textbox (find it by its current
   value, e.g. `"13:00"`). Typing or arrow keys are ignored by the app state.
   Confirm the dialog header shows the right date and time.
5. Click Save. Gate: find the text "Scheduled for" in the composer and confirm
   the exact date and time before clicking Schedule.
6. Click Schedule, then Create, Note, Drafts and confirm the entry is there.
   A schedule can fail silently, with a normal toast and no note anywhere.
7. Drafts paginates and `find` only sees rendered rows. Click Load more until it
   stops appearing before concluding a note is missing. Getting this wrong once
   created a duplicate pair, removed via the three dots menu then Delete.

## 3. Flip Notion to Scheduled

Once verified in Drafts (on the fast path that is when the next note's
`Z.open` confirms it), `notion-update-page` on that row:
`command: update_properties`, `properties: {"Status": "Scheduled"}`. Send it in
the same message as the next batch.

Move to the next row only after both the Substack verification and the
Notion update succeed.

## 4. Report back

Start with the verdict and the final numbers: notes scheduled, Drafts row count
(older drafts + yours, no duplicates, per-day count matches the Notion rows),
Notion `Scheduled` count and `To Review` left in the range. Then the list:
title, scheduled slot, Notion status change, for every row in the batch if the
user wants it. Name notes whose italics were lost. Call out anything skipped (a
"verify before posting" flag the user didn't clear, a schedule that failed
twice) rather than folding it into a success count.

## Hard rules

1. Never click Schedule without first confirming the "Scheduled for" banner
   matches the intended date and time.
2. Never set the time field by typing or arrow keys. Use `form_input` on its
   ref, or the native value setter plus input/change events (helpers.js), and
   confirm the dialog header updated.
3. Never trust a Schedule click without checking Drafts afterward.
4. Never flip a Notion row to `Scheduled` before the Substack verification
   passes.
5. Show the batch before scheduling it, unless the user just approved that
   exact batch in this conversation.
6. A "verify before posting" flag in Notes is surfaced to the user, not
   silently skipped or silently obeyed.
7. Never schedule on the exact hour. Always pick a fresh random minute
   (1-59) per post for the Slot hour.
8. Never use fixed waits for app state and never type until the editor is
   visible, on top, empty and not in edit mode (no `Update` button). Substack
   lags a few seconds at random; a click that lands late opens an older draft.
9. Give the user the real row count from the query, never an estimate.
10. End every run with a full Drafts check: Load more until it stops, then
    total = older drafts + notes done, zero duplicate banners, per-day counts
    match Notion. Then query Notion for `To Review` left in the range.
11. If a throw leaves the composer open, look at it (editor text, `Update`
    button) before the next action. Cancel an edit of an older draft without
    saving.
