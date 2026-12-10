'use strict';
/* ================= READS: long-form articles saved on this device for offline reading =================
   Only links live in this file. The article text is pasted by you and stored on your phone only. */
const READ_SEED = [{"url": "https://letters.thedankoe.com/p/how-to-fix-your-entire-life-in-1","title": "How to fix your entire life in 1 day","author": "DAN KOE","sub": "do this before 2026","likes": 10835,"words": 5503},{"url": "https://hussainibarra.substack.com/p/learn-this-skill-if-you-want-to-stay","title": "Learn this skill if you want to stay relevant in the next 10 years","author": "Hussain Ibarra","sub": "3 frameworks to master persuasion","words": 2400},{"url": "https://letters.thedankoe.com/p/the-deep-work-routine-that-changed-651","title": "The deep work routine that changed my life","author": "DAN KOE","likes": 1635,"words": 3188},{"url": "https://themicrophilosopher.com/p/how-to-read-philosophy","title": "How To Read Philosophy","author": "Paul Musso, PhD","likes": 372,"words": 5338,"note": "shared by Dan Koe"},{"url": "https://letters.thedankoe.com/p/the-most-lucrative-ai-business-to","title": "The most lucrative AI business to start in 2027","author": "DAN KOE","likes": 1008,"words": 3645},{"url": "https://letters.thedankoe.com/p/the-influencer-is-dead-the-age-of","title": "The influencer is dead. The Age of Experience is here.","author": "DAN KOE","likes": 3165,"words": 2952},{"url": "https://letters.thedankoe.com/p/how-to-launch-into-a-completely-new-ef8","title": "How to launch into a completely new life","author": "DAN KOE","likes": 1510,"words": 2870},{"url": "https://letters.thedankoe.com/p/you-need-to-be-delusional-if-you","title": "You need to be delusional if you want to succeed","author": "DAN KOE","likes": 1779,"words": 2829},{"url": "https://letters.thedankoe.com/p/we-are-in-the-middle-of-the-digital","title": "We are in the middle of the digital renaissance, please take advantage of it","author": "DAN KOE","likes": 1965,"words": 3476},{"url": "https://letters.thedankoe.com/p/give-me-20-minutes-and-ill-make-you","title": "Give me 20 minutes and i’ll make you impossible to manipulate","author": "DAN KOE","likes": 914,"words": 3616},{"url": "https://nqdonzo.substack.com/p/ill-make-you-believe-you-can-achieve","title": "I'll Make You Believe You Can Achieve Anything after Reading This","author": "ᴅᴏɴ †","likes": 4452,"words": 2744},{"url": "https://helenadibiase.substack.com/p/i-built-a-free-tool-with-ai-7000","title": "I built a free tool with AI. 7,000 people used it in 24 hours. Here's how I did it.","author": "Helena Di Biase","likes": 21,"words": 5482,"paid": true},{"url": "https://taylaburrell.substack.com/p/claude-got-me-3674-new-followers","title": "I turned Claude into my content strategist and got 3,674 new followers and a job offer in 8 days","author": "Tayla Burrell","likes": 8742,"words": 2807},{"url": "https://ideas.profoundideas.com/p/how-to-remember-everything-you-read","title": "How To Remember Everything You Read","author": "Craig Perry","likes": 42342,"words": 2937},{"url": "https://ideas.profoundideas.com/p/how-to-write-better-long-form-than","title": "How To Write Better Long Form Than 98.74% of People","author": "Craig Perry","likes": 173,"words": 4756},{"url": "https://ideas.profoundideas.com/p/once-you-understand-the-theory-of","title": "Once you understand the theory of constraints your life will never be the same again","author": "Craig Perry","likes": 317,"words": 5533},{"url": "https://ideas.profoundideas.com/p/you-need-to-be-obsessed-if-you-want","title": "You need to be obsessed if you want to succeed","author": "Craig Perry","likes": 244,"words": 1992},{"url": "https://ideas.profoundideas.com/p/how-to-replace-doomscrolling-with","title": "How to replace doomscrolling with essay writing","author": "Craig Perry","likes": 635,"words": 2593},{"url": "https://ideas.profoundideas.com/p/an-intellectual-renaissance-is-coming","title": "An intellectual renaissance is coming. Here’s how you can win.","author": "Craig Perry","likes": 151,"words": 1857},{"url": "https://ideas.profoundideas.com/p/the-end-of-critical-thinking-its","title": "The End of Critical Thinking: it’s far worse than you think","author": "Craig Perry","likes": 674,"words": 4096},{"url": "https://ideas.profoundideas.com/p/how-to-become-disgustingly-consistent","title": "How To Become Disgustingly Consistent","author": "Craig Perry","likes": 347,"words": 3575},{"url": "https://ideas.profoundideas.com/p/full-guide-write-impactful-hooks","title": "Full Guide: Write Impactful Hooks For Long Form (Cheat Sheet Included)","author": "Craig Perry","likes": 105,"words": 3930,"paid": true},{"url": "https://www.brainhealthdecoded.com/p/how-to-remember-everything-you-learn","title": "How To Remember Everything You Learn","author": "Dr. Dominic Ng","likes": 44479,"words": 1454},{"url": "https://noteswnat.substack.com/p/how-to-become-well-spoken","title": "How to Become Well-Spoken","author": "Nat","likes": 58115,"words": 2055},{"url": "https://booksflix.substack.com/p/the-48-laws-of-power-simplified","title": "The 48 Laws of Power, Simplified","author": "Jay","likes": 4841,"words": 1296},{"url": "https://riansweetdoris.substack.com/p/give-me-14-minutes-and-ill-destroy","title": "Give Me 14 Minutes And I'll Destroy Your Procrastination Forever","author": "Rían Doris","likes": 16294,"words": 3291},{"url": "https://ideas.profoundideas.com/p/how-to-think-on-paper-become-a-genius","title": "How to Think On Paper (Become A Genius-Level Thinker)","author": "Craig Perry","likes": 1428,"words": 2812},{"url": "https://rajshamani.substack.com/p/why-it-stings-so-bad-when-you-didnt","title": "Why it stings so bad when you didn’t even want it in the first place","author": "Raj Shamani","likes": 385,"words": 1448},{"url": "https://rajshamani.substack.com/p/the-fantasy-of-disappearing-is-a","title": "The fantasy of disappearing is a result of never being unreachable","author": "Raj Shamani","likes": 1812,"words": 1325},{"url": "https://rajshamani.substack.com/p/the-world-worked-out-in-gen-zs-favour","title": "The world worked out in Gen Z’s favour for this one","author": "Raj Shamani","likes": 781,"words": 1630},{"url": "https://rajshamani.substack.com/p/why-does-nothing-you-do-ever-feel","title": "Why does nothing you do ever feel like enough","author": "Raj Shamani","likes": 954,"words": 1392},{"url": "https://rajshamani.substack.com/p/the-curse-of-being-almost-exceptional","title": "The curse of being almost exceptional","author": "Raj Shamani","likes": 965,"words": 1543},{"url": "https://rajshamani.substack.com/p/why-is-your-life-so-starved-of-meaning","title": "Why is your life so starved of meaning","author": "Raj Shamani","likes": 1067,"words": 1922},{"url": "https://rajshamani.substack.com/p/gen-zs-fear-of-being-too-much","title": "Gen Z’s fear of being too much.","author": "Raj Shamani","likes": 1225,"words": 1511},{"url": "https://rajshamani.substack.com/p/when-you-understand-your-feelings","title": "When you understand your feelings too well to actually feel them.","author": "Raj Shamani","likes": 704,"words": 1280},{"url": "https://rajshamani.substack.com/p/the-shortening-horizon-of-human-ambition","title": "The shortening horizon of human ambition.","author": "Raj Shamani","likes": 577,"words": 1462}];
const READS_KEY = 'lantern.reads';
const Reads = {
  all() { try { const a = JSON.parse(localStorage.getItem(READS_KEY) || '[]'); return Array.isArray(a) ? a.filter(r => r && typeof r.url === 'string') : []; } catch (e) { return []; } },
  save(a) { try { localStorage.setItem(READS_KEY, JSON.stringify(a)); return true; } catch (e) { toast('Could not save. Storage may be full.'); return false; } },
  seed() { const a = Reads.all(); let changed = false; for (const s of READ_SEED) { const ex = a.find(r => r.url === s.url); if (ex) { for (const k of ['likes', 'words', 'paid', 'note', 'sub']) if (s[k] != null && ex[k] !== s[k]) { ex[k] = s[k]; changed = true; } continue; } a.push({ ...s, id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), added: dayKey(dayNum()), paras: null, done: null, pos: 0 }); changed = true; } if (changed) Reads.save(a); },
  get(id) { return Reads.all().find(r => r.id === id); },
  put(r) { const a = Reads.all(); const i = a.findIndex(x => x.id === r.id); if (i < 0) a.unshift(r); else a[i] = r; return Reads.save(a); },
  remove(id) { Reads.save(Reads.all().filter(r => r.id !== id)); }
};
function cleanUrl(u) { try { const x = new URL(u.trim()); x.search = ''; x.hash = ''; return x.href; } catch (e) { return null; } }
function minutes(r) { const w = r.paras ? r.paras.join(' ').split(/\s+/).filter(Boolean).length : (r.words || 0); return Math.max(1, Math.round(w / 230)); }
// Turn pasted HTML or plain text into clean paragraphs (text only, nothing executable kept)
function htmlToParas(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,button,form,svg,img,figure,iframe,nav,footer').forEach(n => n.remove());
  const out = [];
  doc.body.querySelectorAll('h1,h2,h3,h4,p,li,blockquote,pre').forEach(n => {
    if (n.closest('li') && n.tagName !== 'LI' && n.closest('li') !== n) return;
    const t = n.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
    const tag = n.tagName; out.push(/^H[1-4]$/.test(tag) ? '## ' + t : tag === 'LI' ? '• ' + t : tag === 'BLOCKQUOTE' ? '> ' + t : t);
  });
  return out.length ? out : textToParas(doc.body.textContent || '');
}
function textToParas(t) {
  const lines = t.replace(/\r/g, '').split(/\n\s*\n|\n(?=\S)/).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
  return lines.filter(s => !/^(subscribe|share|like|comment|restack|upgrade to paid|type your email|sign in)$/i.test(s));
}
let readsFilter = 'unread', readsSort = 'list';
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);
function viewReads() {
  Reads.seed();
  const a = Reads.all(), list = a.filter(r => readsFilter === 'all' || (readsFilter === 'unread' ? !r.done : !!r.done)); if (readsSort === 'likes') list.sort((x, y) => (y.likes || 0) - (x.likes || 0)); else if (readsSort === 'short') list.sort((x, y) => minutes(x) - minutes(y));
  const saved = a.filter(r => r.paras).length;
  const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Filter reads' }, [['unread', 'Unread'], ['done', 'Finished'], ['all', 'All']].map(([m, t]) => h('button', { 'aria-pressed': String(readsFilter === m), onclick: () => { readsFilter = m; viewReads(); } }, t)));
  $view().replaceChildren(
    h('div', { class: 'row', style: 'justify-content:space-between;align-items:center;margin:0 0 10px' }, h('p', { class: 'muted', style: 'margin:0' }, saved + ' of ' + a.length + ' saved offline'), h('span', { class: 'row', style: 'gap:6px' }, a.some(r => !r.paras) ? h('button', { class: 'btn small primary', onclick: downloadPack }, 'Download all') : null, h('button', { class: 'btn small', onclick: () => document.getElementById('readsFile').click() }, 'Import'), h('button', { class: 'btn small', onclick: () => openReadEdit(null) }, '+ Add')), h('input', { type: 'file', id: 'readsFile', accept: 'application/json,.json', style: 'display:none', onchange: e => importReads(e.target.files[0]) })),
    chips,
    h('div', { class: 'chips', role: 'group', 'aria-label': 'Sort reads' }, [['list', 'My order'], ['likes', 'Most liked'], ['short', 'Shortest']].map(([m, t]) => h('button', { 'aria-pressed': String(readsSort === m), onclick: () => { readsSort = m; viewReads(); } }, t))),
    list.length ? h('ul', { class: 'list' }, list.map(r => h('li', null, h('button', { class: 'lesson-row', onclick: () => r.paras ? openRead(r.id) : openReadEdit(r.id) },
      h('span', null, h('span', { class: 't' }, r.title), h('span', { class: 's' }, [r.author || hostOf(r.url), r.likes != null ? '♥ ' + fmtK(r.likes) : null, minutes(r) + ' min', r.paid ? 'paid' : null, r.paras ? (r.pos > 0.02 && !r.done ? Math.round(r.pos * 100) + '% read' : null) : 'not saved yet'].filter(Boolean).join(' · '))),
      h('span', { class: 'tick' + (r.done ? ' on' : ''), 'aria-label': r.done ? 'finished' : r.paras ? 'saved' : 'not saved' }, r.done ? '✓' : r.paras ? '⤓' : '…')))))
      : h('div', { class: 'card' }, h('p', { class: 'muted', style: 'margin:0' }, readsFilter === 'done' ? 'Nothing finished yet.' : 'Nothing here. Tap + Add to save an article.')));
}
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
function openSheet() { const el = document.getElementById('reader'); el.hidden = false; document.body.style.overflow = 'hidden'; return el; }
function closeSheet() { const el = document.getElementById('reader'); el.hidden = true; el.onscroll = null; document.body.style.overflow = ''; render(); }
function openReadEdit(id) {
  const r = id ? Reads.get(id) : null, el = openSheet();
  let paras = r && r.paras ? r.paras.slice() : null;
  const url = h('input', { type: 'url', class: 'field', placeholder: 'Article link', value: r ? r.url : '' });
  const title = h('input', { type: 'text', class: 'field', placeholder: 'Title', value: r ? r.title : '' });
  const author = h('input', { type: 'text', class: 'field', placeholder: 'Author (optional)', value: r ? r.author || '' : '' });
  const status = h('p', { class: 'muted hint', style: 'margin:8px 0 0' }, paras ? 'Saved: ' + paras.length + ' paragraphs. Paste again to replace.' : 'Nothing pasted yet.');
  const box = h('textarea', { 'aria-label': 'Paste the article here', placeholder: 'Paste the article here', style: 'min-height:160px' });
  box.addEventListener('paste', e => {
    const html = e.clipboardData && e.clipboardData.getData('text/html'), txt = e.clipboardData && e.clipboardData.getData('text/plain');
    if (!html && !txt) return; e.preventDefault();
    paras = html ? htmlToParas(html) : textToParas(txt);
    box.value = paras.slice(0, 4).join('\n\n') + (paras.length > 4 ? '\n\n…' : '');
    status.textContent = 'Got ' + paras.length + ' paragraphs. Tap Save.';
    if (!title.value && paras[0]) title.value = paras[0].replace(/^## /, '').slice(0, 120);
  });
  const save = () => {
    const u = cleanUrl(url.value); if (!u) { toast('Add the article link first.'); return; }
    if (!paras && box.value.trim()) paras = textToParas(box.value);
    const dup = Reads.all().find(x => x.url === u && (!r || x.id !== r.id)); if (dup) { toast('That link is already in Reads.'); return; }
    const rec = r || { id: 'r' + Date.now().toString(36), added: dayKey(dayNum()), done: null, pos: 0 };
    Object.assign(rec, { url: u, title: title.value.trim() || hostOf(u), author: author.value.trim(), paras: paras && paras.length ? paras : rec.paras || null });
    if (Reads.put(rec)) { toast(rec.paras ? 'Saved for offline reading.' : 'Link saved. Paste the text later to read offline.'); if (rec.paras) openRead(rec.id); else closeSheet(); }
  };
  el.onscroll = null;
  el.replaceChildren(
    h('div', { class: 'head' }, h('button', { class: 'icon-btn', 'aria-label': 'Close', onclick: closeSheet }, '✕'), h('span', { class: 'muted hint' }, r ? 'Save offline' : 'New read'), h('span', { style: 'width:44px' })),
    h('div', { class: 'body', style: 'justify-content:flex-start' },
      h('ol', { class: 'steps' },
        h('li', null, h('a', { href: r ? r.url : '#', target: '_blank', rel: 'noopener', onclick: e => { const u = cleanUrl(url.value); if (!u) { e.preventDefault(); toast('Add the link first.'); } else e.currentTarget.href = u; } }, 'Open the article ↗')),
        h('li', null, 'Tap and hold the first word, choose Select All (or drag to the end), then Copy.'),
        h('li', null, 'Come back and paste below, then Save.')),
      r && r.paid ? h('p', { class: 'card warn', style: 'margin:0 0 12px' }, 'This one is for paid subscribers. Without a subscription you will only see the preview.') : null,
      url, title, author, box, status,
      r ? h('button', { class: 'btn block small', style: 'margin-top:14px', onclick: () => { if (window.confirm('Remove this read from Lantern?')) { Reads.remove(r.id); toast('Removed.'); closeSheet(); } } }, 'Remove from Reads') : null),
    h('div', { class: 'nav' }, h('div', { class: 'row' }, h('button', { class: 'btn', onclick: closeSheet }, 'Cancel'), h('button', { class: 'btn primary', onclick: save }, 'Save'))));
}
let readSize = (() => { try { return +localStorage.getItem('lantern.readsize') || 19; } catch (e) { return 19; } })();
function openRead(id) {
  const r = Reads.get(id); if (!r || !r.paras) return openReadEdit(id);
  const el = openSheet();
  const art = h('article', { class: 'longread', style: 'font-size:' + readSize + 'px' },
    h('p', { class: 'eyebrow' }, [r.author || hostOf(r.url), r.likes != null ? '♥ ' + fmtK(r.likes) : null, minutes(r) + ' min'].filter(Boolean).join(' · ')), h('h2', null, r.title), r.note ? h('p', { class: 'muted hint', style: 'margin:-6px 0 10px' }, r.note) : null, r.sub ? h('p', { class: 'muted', style: 'margin:-6px 0 18px' }, r.sub) : null,
    r.paras.map(p => p.startsWith('## ') ? h('h3', null, p.slice(3)) : p.startsWith('> ') ? h('blockquote', null, p.slice(2)) : h('p', null, p)),
    h('div', { class: 'card', style: 'margin-top:28px' },
      h('p', { class: 'eyebrow' }, 'Finished?'),
      h('textarea', { 'aria-label': 'Your one-line takeaway', placeholder: 'One line: what will you use from this?', oninput: e => { const x = Reads.get(id); x.note = e.target.value; Reads.put(x); } }, r.note || ''),
      h('div', { class: 'row', style: 'margin-top:12px' },
        h('a', { class: 'btn', href: r.url, target: '_blank', rel: 'noopener' }, 'Original ↗'),
        h('button', { class: 'btn primary', onclick: () => { const x = Reads.get(id); x.done = x.done ? null : dayKey(dayNum()); x.pos = x.done ? 1 : x.pos; Reads.put(x); if (x.done) { markActive(); toast('Marked finished.'); } closeSheet(); } }, r.done ? 'Mark unread' : 'Finished'))));
  const size = d => { readSize = Math.min(26, Math.max(15, readSize + d)); art.style.fontSize = readSize + 'px'; try { localStorage.setItem('lantern.readsize', readSize); } catch (e) { } };
  const scroller = h('div', { class: 'body', style: 'justify-content:flex-start;display:block' }, art);
  el.replaceChildren(
    h('div', { class: 'head' }, h('button', { class: 'icon-btn', 'aria-label': 'Close article', onclick: closeSheet }, '✕'),
      h('span', { class: 'row', style: 'gap:6px' }, h('button', { class: 'btn small', 'aria-label': 'Smaller text', onclick: () => size(-1) }, 'A−'), h('button', { class: 'btn small', 'aria-label': 'Larger text', onclick: () => size(1) }, 'A+'), h('button', { class: 'btn small', onclick: () => openReadEdit(id) }, 'Edit'))),
    h('div', { class: 'bar' }, h('i', { class: 'on', id: 'readProg', style: 'flex:none;width:0%' })),
    scroller);
  requestAnimationFrame(() => { scroller.scrollTop = (r.pos || 0) * (scroller.scrollHeight - scroller.clientHeight); });
  let t; scroller.addEventListener('scroll', () => {
    const p = scroller.scrollHeight > scroller.clientHeight ? scroller.scrollTop / (scroller.scrollHeight - scroller.clientHeight) : 1;
    document.getElementById('readProg').style.width = Math.round(p * 100) + '%';
    clearTimeout(t); t = setTimeout(() => { const x = Reads.get(id); if (x && !x.done) { x.pos = Math.round(p * 1000) / 1000; Reads.put(x); } }, 400);
  }, { passive: true });
}

// Import an article pack (lantern-articles.json) made on the laptop: stored on this device only
function importReads(f) {
  if (!f) return;
  if (f.size > 4e7) { toast('That file is too large.'); return; }
  const rd = new FileReader();
  rd.onload = () => {
    let p; try { p = JSON.parse(rd.result); } catch (e) { toast('Import failed: not an article file.'); return; }
    applyPack(p);
  };
  rd.readAsText(f);
}
function applyPack(p) {
    if (!p || p.app !== 'lantern-reads' || !Array.isArray(p.reads)) { toast('Import failed: not a Lantern article file.'); return false; }
    const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
    const cur = Reads.all(); let added = 0, filled = 0;
    for (const r of p.reads) {
      const u = r && cleanUrl(str(r.url, 600)); if (!u) continue;
      const paras = Array.isArray(r.paras) ? r.paras.filter(x => typeof x === 'string').map(x => x.slice(0, 20000)).slice(0, 3000) : null;
      let ex = cur.find(x => x.url === u);
      if (!ex) { ex = { id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), url: u, title: str(r.title, 300) || hostOf(u), author: str(r.author, 120), added: dayKey(dayNum()), paras: null, done: null, pos: 0 }; cur.push(ex); added++; }
      for (const k of ['likes', 'words']) if (Number.isFinite(r[k])) ex[k] = r[k];
      if (r.paid === true) ex.paid = true;
      if (paras && paras.length && (!ex.paras || paras.length > ex.paras.length)) { ex.paras = paras; filled++; }
    }
    if (Reads.save(cur)) { toast(filled + ' articles saved offline' + (added ? ', ' + added + ' new' : '') + '.'); render(); return true; }
    return false;
}
// Locked article pack on the site: only readable with your password, then kept on this device
const b64u8 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function downloadPack() {
  let pass; try { pass = localStorage.getItem('lantern.packpass'); } catch (e) { }
  if (!pass) pass = window.prompt('Password for your article pack:');
  if (!pass) return;
  toast('Downloading articles…');
  try {
    const f = await (await fetch('articles.enc', { cache: 'no-store' })).json();
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64u8(f.salt), iterations: f.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    let buf;
    try { buf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64u8(f.iv) }, key, b64u8(f.ct)); } catch (e) { try { localStorage.removeItem('lantern.packpass'); } catch (x) { } toast('Wrong password. Nothing was changed.'); return; }
    const txt = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    if (applyPack(JSON.parse(txt))) { try { localStorage.setItem('lantern.packpass', pass); } catch (e) { } }
  } catch (e) { toast('Download failed. Check your connection and try again.'); }
}
