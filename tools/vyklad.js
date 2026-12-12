// Audit výkladu: kolik souvislého textu mají předměty vůči obrázkům a příkladům. Spuštění z kořene: node tools/vyklad.js
// próza = text bloků p a úvodních vět def; „bez p“ = podíl sekcí bez jediného odstavce souvislého textu (pravidlo „Výklad před příklady“ v AI.md)
// node tools/vyklad.js <předmět> navíc vypíše sekce bez odstavce souvislého textu
const fs = require('fs'), vm = require('vm'), path = require('path');
const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, 'X');
const rows = [];
for (const id of fs.readdirSync('subjects')) {
  const dir = path.join('subjects', id, 'topics'); if (!fs.existsSync(dir)) continue;
  const T = []; const px = new Proxy(function () { return ''; }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : px, apply: () => '' });
  const ctx = { registerTopic: t => T.push(t), window: {}, document: {} };
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const names = [...new Set([...src.matchAll(/\b([A-Z][A-Z0-9]+)\.\w+\(/g)].map(m => m[1]))];
    names.forEach(n => ctx[n] = px);
    try { vm.runInNewContext(src, ctx); } catch (e) { console.error(id, f, e.message); }
  }
  const live = T.filter(t => t.src !== 'doplneno');
  let prose = 0, pBlocks = 0, defs = 0, figs = 0, ex = 0, secs = 0, total = 0, secNoP = 0;
  for (const t of live) for (const s of t.sections || []) {
    secs++; let hasP = false;
    for (const b of s.blocks || []) {
      const txt = strip(b.x) + (b.items || []).map(strip).join(' ');
      total += txt.length;
      if (b.t === 'p') { prose += txt.length; pBlocks++; hasP = true; }
      if (b.t === 'def') { prose += strip(b.x).length; defs++; }
      if (b.t === 'svg' || b.t === 'widget') figs++;
      if (b.t === 'widget' && b.fig) figs++;
      if (b.t === 'ex') ex++;
    }
    if (!hasP) { secNoP++; if (process.argv[2] === id) console.log(`${t.id} › ${s.title}`); }
  }
  const n = live.length || 1;
  rows.push({ id, topics: live.length, secs, proseTopic: Math.round(prose / n), pSec: +(pBlocks / secs).toFixed(1), defsTopic: +(defs / n).toFixed(1), figsTopic: +(figs / n).toFixed(1), exTopic: +(ex / n).toFixed(1), noP: Math.round(100 * secNoP / secs) + '%', proseShare: Math.round(100 * prose / total) + '%' });
}
rows.sort((a, b) => a.proseTopic - b.proseTopic);
console.table(rows);
