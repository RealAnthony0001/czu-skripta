// Kontrola okruhů ke zkoušce: každý odkaz na sekci i otázku musí sedět právě jednou. `node tools/okruhy.js [předmět]`
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'subjects', process.argv[2] || 'zpn'), topics = {}, W = {};
const any = new Proxy({}, { get: () => () => '' });
const c = vm.createContext({ window: W, registerTopic: t => topics[t.id] = t, DG: any, NET: any, WG: any, ZPN: any, UPP: any, MLG: any, TROS: any, ALG: any, ANG: any });
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), c);
for (const f of fs.readdirSync(path.join(dir, 'topics')).sort()) run(path.join(dir, 'topics', f));
run(path.join(dir, 'okruhy.js'));
const bad = [], used = new Set();
for (const o of W.OKRUHY) {
  const here = new Set();
  if (!o.plan?.length) bad.push(`${o.id}: chybí osnova`);
  for (const p of o.parts) {
    if (!p.from?.length && !p.see?.length) bad.push(`${o.id} „${p.h}“: prázdná část`);
    for (const k of ['from', 'see']) for (const [id, s] of p[k] || []) {
      const t = topics[id], n = t ? t.sections.filter(x => x.title.startsWith(s)) : [];
      if (!t) bad.push(`${o.id}: neznámé téma ${id}`);
      else if (n.length !== 1) bad.push(`${o.id}: ${id} „${s}“ odpovídá ${n.length} sekcím`);
      else if (t.src === 'doplneno') bad.push(`${o.id}: téma ${id} je zamčené`);
      else if (k === 'from') { const key = id + '#' + n[0].title; if (here.has(key)) bad.push(`${o.id}: „${n[0].title}“ je v okruhu dvakrát`); here.add(key); used.add(key); }
    }
  }
  for (const [id, qs] of Object.entries(o.qa || {})) for (const q of qs) {
    const n = (topics[id]?.qa || []).filter(x => x.q.replace(/<[^>]+>/g, '').startsWith(q)).length;
    if (n !== 1) bad.push(`${o.id}: otázka ${id} „${q}“ odpovídá ${n}×`);
  }
}
console.log(`${W.OKRUHY.length} okruhů, ${used.size} vložených sekcí`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
