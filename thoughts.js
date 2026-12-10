'use strict';
/* ================= THOUGHTS: your own writing, kept on this phone only =================
   Nothing personal lives in this file (the repo is public). Entries, takeaways and your
   affirmations are stored on the device. Flow: write → "Copy for Claude" → paste Claude's
   reply block back with "Add Claude's takeaways". */
const TH_KEY = 'lantern.thoughts';
// Base affirmations (Claude's). Your own lines are added from your writing and rotate in with these.
const BASE_AFFIRM = [
  'Knowing is not the work. Doing it once today is.',
  'The feeling of progress is not progress. Shipped, read, lifted: that is progress.',
  'A win is not permission to relax the rules that produced it.',
  'Your brain will offer a reasonable excuse. Notice it, then do the next small thing anyway.',
  'Guilt about yesterday is only useful if it changes one thing today.',
  'Night decides the morning. Close the screen and the day starts better.',
  'Compare yourself to where you are going, not to the people around you.',
  'Practice in small reps beats insight in large doses.'
];
const Thoughts = {
  get() { try { const v = JSON.parse(localStorage.getItem(TH_KEY) || 'null'); if (v && Array.isArray(v.entries)) return { entries: v.entries, affirm: Array.isArray(v.affirm) ? v.affirm : [] }; } catch (e) { } return { entries: [], affirm: [] }; },
  save(v) { try { localStorage.setItem(TH_KEY, JSON.stringify(v)); return true; } catch (e) { toast('Could not save. Storage may be full or blocked.'); return false; } }
};
const thId = () => 't' + Date.now().toString(36);
const strs = a => Array.isArray(a) ? a.filter(x => typeof x === 'string' && x.trim()).map(x => x.trim()) : [];
function thPool() { const T = Thoughts.get(); return [...T.affirm, ...BASE_AFFIRM]; }
function thLatestImprove() { const e = Thoughts.get().entries.filter(x => x.improve && x.improve.length).sort((a, b) => b.date.localeCompare(a.date))[0]; return e ? e.improve.slice(0, 2) : []; }
function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso.slice(0, 10); } }

/* ---------- opening card: first thing on screen every time the app opens ---------- */
let thHiddenAt = 0;
function showOpening() {
  if (document.getElementById('openCard')) return;
  const pool = thPool(), aff = pool[dayNum() % pool.length], imp = thLatestImprove();
  const close = () => { ov.remove(); };
  const ov = h('div', { id: 'openCard', class: 'reader', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Today’s reminder' },
    h('div', { class: 'body' },
      h('p', { class: 'eyebrow' }, 'Today'),
      h('p', { class: 'big' }, aff),
      imp.length ? h('div', { class: 'answer', style: 'margin-top:26px' }, h('p', { class: 'eyebrow', style: 'margin:0 0 6px' }, 'Remember to work on'), h('ul', { style: 'margin:0;padding-left:18px' }, imp.map(x => h('li', { style: 'margin:0 0 6px' }, x)))) : null),
    h('div', { class: 'nav' }, h('button', { class: 'btn primary block', onclick: close }, 'Continue')));
  document.body.append(ov);
  ov.querySelector('button').focus({ preventScroll: true });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) thHiddenAt = Date.now(); else if (thHiddenAt && Date.now() - thHiddenAt > 20 * 60000) showOpening(); });

/* ---------- copy / paste with Claude ---------- */
async function copyText(t) { try { await navigator.clipboard.writeText(t); toast('Copied. Paste it to Claude.'); } catch (e) { window.prompt('Copy this:', t); } }
function copyForClaude(e) { copyText('Takeaways for my Lantern thoughts. Entry id: ' + e.id + ' (' + e.date.slice(0, 10) + ')\n\n' + e.text); }
function applyClaude(raw) {
  const m = raw.match(/LANTERN\s*(\{[\s\S]*\})/) || raw.match(/(\{[\s\S]*\})/);
  let d; try { d = JSON.parse(m ? m[1] : raw); } catch (x) { toast('That doesn’t look like a Lantern block. Nothing was changed.'); return false; }
  const list = Array.isArray(d.entries) ? d.entries : [d];
  const T = Thoughts.get(); let n = 0;
  for (const x of list) {
    if (!x || typeof x !== 'object') continue;
    let e = T.entries.find(y => y.id === x.id);
    if (!e && typeof x.text === 'string' && x.text.trim()) { e = { id: x.id || thId(), date: x.date || new Date().toISOString(), text: x.text.trim() }; T.entries.push(e); }
    if (!e) continue;
    e.takeaways = strs(x.takeaways); e.improve = strs(x.improve); e.affirm = strs(x.affirmations); n++;
    for (const a of e.affirm) if (!T.affirm.includes(a)) T.affirm.push(a);
  }
  if (!n) { toast('No matching entry found. Nothing was changed.'); return false; }
  if (Thoughts.save(T)) { toast('Takeaways added.'); return true; }
  return false;
}

/* ---------- Thoughts tab ---------- */
let thOpen = null;
function viewThoughts() {
  const T = Thoughts.get(), ta = h('textarea', { placeholder: 'What’s on your mind? Be honest, nobody else reads this.', 'aria-label': 'New thought', style: 'min-height:160px' });
  try { ta.value = localStorage.getItem('lantern.thdraft') || ''; } catch (e) { }
  ta.addEventListener('input', () => { try { localStorage.setItem('lantern.thdraft', ta.value); } catch (e) { } });
  const save = () => { const t = ta.value.trim(); if (!t) { toast('Write something first.'); return; } const C = Thoughts.get(), e = { id: thId(), date: new Date().toISOString(), text: t }; C.entries.push(e); if (Thoughts.save(C)) { try { localStorage.removeItem('lantern.thdraft'); } catch (x) { } thOpen = e.id; toast('Saved on this phone.'); viewThoughts(); } };
  const pasteBox = h('textarea', { placeholder: 'Paste Claude’s LANTERN block here', 'aria-label': 'Claude’s takeaways', style: 'min-height:90px' });
  const kids = [
    h('div', { class: 'card' }, h('p', { class: 'eyebrow' }, 'My own thoughts'), ta, h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn primary', onclick: save }, 'Save'))),
    h('div', { class: 'card' }, h('p', { class: 'eyebrow' }, 'Add Claude’s takeaways'), pasteBox, h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn', onclick: () => { if (applyClaude(pasteBox.value)) viewThoughts(); } }, 'Add')))
  ];
  const list = [...T.entries].sort((a, b) => b.date.localeCompare(a.date));
  if (!list.length) kids.push(h('p', { class: 'muted' }, 'Your entries will appear here.'));
  for (const e of list) {
    const open = thOpen === e.id, done = e.takeaways && e.takeaways.length;
    kids.push(h('div', { class: 'card' },
      h('p', { class: 'eyebrow' }, fmtDate(e.date) + (done ? '' : ' · waiting for takeaways')),
      h('p', { class: 'serif', style: 'margin:0 0 10px;white-space:pre-wrap;font-size:17px' }, open ? e.text : (e.text.length > 160 ? e.text.slice(0, 160) + '…' : e.text)),
      e.text.length > 160 ? h('button', { class: 'btn small', onclick: () => { thOpen = open ? null : e.id; viewThoughts(); } }, open ? 'Show less' : 'Read all') : null,
      done ? h('div', { class: 'answer' }, h('p', { class: 'eyebrow', style: 'margin:0 0 4px' }, 'Takeaways'), h('ul', { style: 'margin:0 0 10px;padding-left:18px' }, e.takeaways.map(x => h('li', null, x))),
        e.improve && e.improve.length ? [h('p', { class: 'eyebrow', style: 'margin:0 0 4px' }, 'Improve next'), h('ul', { style: 'margin:0;padding-left:18px' }, e.improve.map(x => h('li', null, x)))] : null) : null,
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('button', { class: 'btn small', onclick: () => copyForClaude(e) }, done ? 'Copy again' : 'Copy for Claude'),
        h('button', { class: 'btn small', onclick: () => { if (!window.confirm('Delete this entry? This can’t be undone.')) return; const C = Thoughts.get(); C.entries = C.entries.filter(y => y.id !== e.id); Thoughts.save(C); viewThoughts(); } }, 'Delete'))));
  }
  $view().replaceChildren(...kids);
}
