// substack-note-schedule: in-page helpers. Paste into javascript_tool once per page load
// (window.Z survives until the page reloads; if "Z is not defined" shows up, paste again).
// Used from a browser_batch of three steps per note, see SKILL.md step 2.
window.Z = {
  sleep: ms => new Promise(r => setTimeout(r, ms)),

  // Poll until fn() is truthy. Substack lags a few seconds, so never use fixed waits for state.
  async until(fn, ms, msg) {
    const t = Date.now();
    while (Date.now() - t < (ms || 12000)) {
      let v; try { v = fn(); } catch (e) {}
      if (v) return v;
      await Z.sleep(250);
    }
    throw new Error('WAIT FAIL: ' + msg);
  },
  vis: e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; },
  txt: t => [...document.querySelectorAll('*')].filter(e => e.children.length === 0 && e.textContent.trim() === t),
  btn: t => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === t && Z.vis(b)),
  ed: () => [...document.querySelectorAll('[contenteditable=true]')].find(Z.vis),
  // true when the editor is the topmost thing at its own position (the Drafts panel is not covering it)
  top: ed => { const r = ed.getBoundingClientRect(); const el = document.elementFromPoint(r.x + 30, r.y + 10); return !!el && ed.contains(el); },

  // Make sure the previous note is in the Drafts list: clicks "Load more" (list paginates at 20),
  // and re-counts before calling anything a duplicate (the list can double a row mid-reload).
  async ensure(ban) {
    for (let k = 0; k < 16; k++) {
      const n = Z.txt(ban).length;
      if (n === 1) { await Z.sleep(1500); if (Z.txt(ban).length === 1) return true; continue; }
      if (n > 1) { await Z.sleep(3000); if (Z.txt(ban).length > 1 && k >= 10) throw new Error('DUPLICATE ' + ban); continue; }
      const lm = [...document.querySelectorAll('button')].find(b => /^load more/i.test(b.textContent.trim()));
      if (lm) { lm.click(); await Z.sleep(3500); } else { await Z.sleep(2500); }
    }
    return Z.txt(ban).length === 1;
  },

  // Open the composer, open Drafts, verify the PREVIOUS note (prevBan = 'Scheduled for Nov 12, 2:17 PM',
  // or null for the first note of a run), click Create new, wait for an empty editor on top, focus it.
  // Throws before anything is typed if any check fails, so a batch stops safely.
  async open(prevBan) {
    if (!Z.btn('Create new')) {
      const nb = document.querySelector('button[aria-label="New post"]'); if (!nb) throw new Error('no New post btn'); nb.click();
      const dr = await Z.until(() => Z.btn('Drafts'), 15000, 'Drafts btn'); dr.click();
    }
    await Z.until(() => Z.btn('Create new'), 15000, 'Create new row');
    if (prevBan) { if (!(await Z.ensure(prevBan))) throw new Error('VERIFY FAIL ' + prevBan); }
    Z.btn('Create new').click();
    const ed = await Z.until(() => { const e = Z.ed(); return e && Z.top(e) && e; }, 15000, 'editor on top'); await Z.sleep(800);
    if (ed.innerText.trim().length > 0) throw new Error('GUARD not empty');
    if (Z.btn('Update')) throw new Error('GUARD editing existing draft');
    ed.focus(); return 'ready' + (prevBan ? ' verified ' + prevBan : '');
  },

  // After the text is typed: bold the first paragraph, schedule, gate, submit, return the toast text.
  // o = {DAY:'13', TIME:'19:28' (24h), HDR:'Schedule for Nov 13, 7:28 PM', BAN:'Scheduled for Nov 13, 7:28 PM',
  //      FIRST:'first words of line one', LAST:'last words of the last line', NEXT:true, MONTH:'December'}
  // NEXT/MONTH only when the target date is in the month after the one the calendar opens on.
  async finish(o) {
    const ed = Z.ed(); if (!ed) throw new Error('no editor');
    await Z.until(() => ed.innerText.includes(o.LAST), 10000, 'typed text complete'); await Z.sleep(600);
    const p = ed.querySelector('p'); if (!p || !p.textContent.startsWith(o.FIRST)) throw new Error('first para mismatch ' + (p && p.textContent.slice(0, 40)));
    const r = document.createRange(); r.selectNodeContents(p); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    const bb = await Z.until(() => [...document.querySelectorAll('button[class*=editorMenuButton]')].find(Z.vis), 10000, 'bold toolbar'); bb.click();
    await Z.until(() => [...document.querySelectorAll('b,strong')].some(e => e.textContent.trim().startsWith(o.FIRST) && e.textContent.length < 130), 6000, 'bold applied');
    document.querySelector('button[aria-label="Schedule"]').click();
    const hdr = await Z.until(() => Z.txt('Schedule note').find(Z.vis), 10000, 'schedule dialog'); await Z.sleep(600);
    let dlg = hdr; while (dlg && !dlg.querySelector('input[type=time]')) dlg = dlg.parentElement;
    if (o.NEXT) {
      const nav = [...dlg.querySelectorAll('button')].filter(b => b.textContent.trim() === ''); nav[nav.length - 1].click();
      await Z.until(() => dlg.innerText.includes(o.MONTH || 'December'), 5000, 'month ' + (o.MONTH || 'December')); await Z.sleep(500);
    }
    const cell = [...dlg.querySelectorAll('*')].filter(e => e.children.length === 0 && e.textContent.trim() === o.DAY)[0]; if (!cell) throw new Error('no day cell');
    (cell.closest('button') || cell).click(); await Z.sleep(600);
    // the time input ignores typing; the native value setter plus input/change events is what works (same as form_input)
    const i = dlg.querySelector('input[type=time]'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    set.call(i, o.TIME); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
    await Z.until(() => [...dlg.querySelectorAll('*')].some(e => e.children.length === 0 && e.textContent.trim() === o.HDR), 6000, 'header ' + o.HDR);
    [...dlg.querySelectorAll('button')].find(b => b.textContent.trim() === 'Save').click();
    // gate: the composer must now show the exact "Scheduled for" banner
    await Z.until(() => Z.txt(o.BAN).some(Z.vis), 8000, 'banner ' + o.BAN); await Z.sleep(500);
    const sb = Z.btn('Schedule'); if (!sb) throw new Error('no submit'); sb.click();
    const want = 'Note scheduled for ' + o.BAN.replace('Scheduled for ', '');
    return await Z.until(() => Z.txt(want).length && want, 15000, 'toast');
  }
};
'Z installed';
