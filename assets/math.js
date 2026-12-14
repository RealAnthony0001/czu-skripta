// Matematická sazba bez závislostí: podmnožina TeXu → HTML + CSS (třídy .mx… ve style.css).
// Zapnutí: SUBJECT.math = true. V textech témat: $…$ = vzorec v řádku, $$…$$ = samostatný vzorec (na střed).
// V JS řetězcích se zpětné lomítko píše dvakrát ('$\\lim_{n\\to\\infty} a_n$'); místo < a > uvnitř vzorce \lt a \gt (text je HTML).
// Sazba běží nad DOM (MutationObserver) – stačí, aby se vzorec dostal do stránky jako jeden textový uzel.
const MATH = (() => {
  const SYM = {
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
    Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
    infty: '∞', partial: '∂', emptyset: '∅', nabla: '∇', ell: 'ℓ', ldots: '…', cdots: '⋯', dots: '…', vdots: '⋮', prime: '′',
    lbrace: '{', rbrace: '}', langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', lvert: '|', rvert: '|', vert: '|', lVert: '‖', rVert: '‖', '{': '{', '}': '}', '|': '‖', '$': '$', '%': '%', '&': '&', '#': '#', '_': '_'
  };
  const REL = { to: '→', rightarrow: '→', leftarrow: '←', mapsto: '↦', Rightarrow: '⇒', implies: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔', iff: '⇔', leftrightarrow: '↔', models: '⊨', nmodels: '⊭', preceq: '≼', cong: '≅', le: '≤', leq: '≤', ge: '≥', geq: '≥', lt: '<', gt: '>', ne: '≠', neq: '≠', approx: '≈', sim: '∼', simeq: '≃', equiv: '≡', in: '∈', notin: '∉', ni: '∋', subset: '⊂', subseteq: '⊆', subsetneq: '⊊', nequiv: '≢', supset: '⊃', supseteq: '⊇', ll: '≪', gg: '≫', mid: '|', nearrow: '↗', searrow: '↘', uparrow: '↑', downarrow: '↓', coloneqq: '≔', perp: '⊥', parallel: '∥', propto: '∝' };
  const BIN = { bmod: 'mod', cdot: '·', times: '×', pm: '±', mp: '∓', cup: '∪', cap: '∩', setminus: '∖', circ: '∘', land: '∧', wedge: '∧', lor: '∨', vee: '∨', div: '÷', oplus: '⊕', bullet: '•', triangle: '△', ast: '∗' };
  const PRE = { forall: '∀', exists: '∃', nexists: '∄', neg: '¬', lnot: '¬' };
  const FN = ['sin', 'cos', 'tan', 'tg', 'cot', 'cotg', 'arcsin', 'arccos', 'arctan', 'arctg', 'arccot', 'arccotg', 'sinh', 'cosh', 'tanh', 'ln', 'log', 'exp', 'sgn', 'deg', 'det', 'dim', 'gcd', 'mod', 'Re', 'Im', 'arg', 'ker', 'tr'];
  const BIG = { sum: '∑', prod: '∏', bigcup: '⋃', bigcap: '⋂', int: '∫' };
  const UNDER = ['lim', 'liminf', 'limsup', 'max', 'min', 'sup', 'inf'];
  const BB = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ', I: '𝕀', P: 'ℙ' };
  const SP = { ',': '.17em', ':': '.22em', ';': '.28em', quad: '1em', qquad: '2em', ' ': '.28em', '!': '-.17em' };
  const RELCH = '=<>≤≥≠≈∼≡∈∉⊂⊆→←↦⇒⇐⇔∣:', BINCH = '+−·×±∪∩∖∘';
  const e = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const tokens = s => s.match(/\\[a-zA-Z]+\s*|\\.|[{}^_&]|\s+|./gu) || [];
  // parser: posloupnost atomů s indexy; atom = { k: druh, h: html } nebo strukturovaný uzel
  function parse(src) {
    const tk = tokens(src); let i = 0;
    const peek = () => tk[i], next = () => tk[i++], cmd = t => t && t[0] === '\\' ? (/^\\[a-zA-Z]/.test(t) ? t.slice(1).trim() : t.slice(1)) : null;
    const group = () => { // jeden argument: {…} nebo jeden token
      while (peek() && /^\s+$/.test(peek())) i++;
      if (peek() === '{') { i++; const r = seq('}'); i++; return r; }
      return seq(null, 1);
    };
    const raw = () => { // obsah {…} jako text (pro \text)
      while (peek() && /^\s+$/.test(peek())) i++;
      if (peek() !== '{') return next() || '';
      i++; let d = 1, s = '';
      while (i < tk.length) { const t = next(); if (t === '{') d++; if (t === '}' && !--d) break; s += t; }
      return s;
    };
    const opt = () => { if (peek() !== '[') return null; i++; const r = []; while (i < tk.length && peek() !== ']') r.push(...seq(']', 1)); i++; return r; };
    function seq(end, one) {
      const out = [];
      while (i < tk.length) {
        const t = peek();
        if (end && t === end) break;
        if (t === '}' && !end) { i++; continue; }
        if (t === '&' || t === '\\\\' || cmd(t) === 'right' || cmd(t) === 'end') break;
        let a = atom();
        if (a === null) { if (one && out.length) break; continue; }
        // indexy (u jednotokenového argumentu ne: x^2_n = x s 2 nahoře a n dole)
        if (!one) for (;;) {
          while (peek() && /^\s+$/.test(peek())) i++;
          if (cmd(peek()) === 'limits' || cmd(peek()) === 'nolimits') {
            a.under = cmd(next()) === 'limits';
            continue;
          }
          if (peek() === '^' || peek() === '_') { const w = next(); a.sc = a.sc || {}; a.sc[w === '^' ? 'sup' : 'sub'] = group(); }
          else if (peek() === "'") { i++; a.pr = (a.pr || '') + '′'; }
          else break;
        }
        out.push(a);
        if (one) break;
      }
      return out;
    }
    function atom() {
      const t = next(); if (t === undefined) return null;
      if (/^\s+$/.test(t)) return null;
      if (t === '{' && tk[i] === ',' && tk[i + 1] === '}') { i += 2; return { k: 'ord', h: ',' }; } // {,} = desetinná čárka bez mezery
      if (t === '{') { const r = seq('}'); i++; return { k: 'ord', g: r }; }
      const c = cmd(t);
      if (c === null) {
        if (/\p{L}/u.test(t)) return { k: 'ord', h: /[a-zA-Zα-ω]/.test(t) ? `<i${'fjy'.includes(t) ? ' class="mf"' : ''}>${e(t)}</i>` : e(t) };
        if (/[0-9.]/.test(t)) return { k: 'ord', h: t };
        const ch = t === '-' ? '−' : t === '*' ? '∗' : t;
        if (ch === ',' || ch === ';') return { k: 'punct', h: ch };
        if ('([⟨'.includes(ch)) return { k: 'open', h: e(ch) };
        if (')]⟩'.includes(ch)) return { k: 'close', h: e(ch) };
        if (RELCH.includes(ch)) return { k: 'rel', h: e(ch) };
        if (BINCH.includes(ch)) return { k: 'bin', h: e(ch) };
        if (ch === '!') return { k: 'close', h: '!' };
        return { k: 'ord', h: e(ch) };
      }
      if (c === '\\' || ['displaystyle', 'textstyle'].includes(c)) return null;
      if (c in SP) return { k: 'sp', w: SP[c] };
      if (c in SYM) return { k: '{⟨⌊⌈'.includes(SYM[c]) && c !== '}' ? 'open' : '}⟩⌋⌉'.includes(SYM[c]) ? 'close' : 'ord', h: e(SYM[c]) };
      if (c in REL) return { k: 'rel', h: e(REL[c]) };
      if (c in BIN) return { k: 'bin', h: BIN[c] };
      if (c in PRE) return { k: 'pre', h: PRE[c] };
      if (FN.includes(c)) return { k: 'op', h: `<span class="mrm">${c}</span>` };
      if (c === 'operatorname') return { k: 'op', h: `<span class="mrm">${e(raw())}</span>` };
      if (UNDER.includes(c)) return { k: 'op', h: `<span class="mrm">${c === 'liminf' ? 'lim inf' : c === 'limsup' ? 'lim sup' : c}</span>`, under: 1 };
      if (c in BIG) return { k: 'op', h: `<span class="mbig">${BIG[c]}</span>`, under: c !== 'int', big: 1 };
      if (c === 'mathcal') { const s = raw(); return { k: 'ord', h: [...s].map(x => ({ B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ' })[x] || (x >= 'A' && x <= 'Z' ? String.fromCodePoint(0x1D49C + x.charCodeAt(0) - 65) : x)).join('') }; }
      if (c === 'mathbb') { const s = raw(); return { k: 'ord', h: [...s].map(x => BB[x] || x).join('') }; }
      if (c === 'text' || c === 'mathrm' || c === 'textrm' || c === 'mbox') return { k: 'ord', h: `<span class="mrm">${e(raw())}</span>` };
      if (c === 'mathbf' || c === 'boldsymbol') return { k: 'ord', b: 'b', g: group() };
      if (c === 'mathit') return { k: 'ord', b: 'i', g: group() };
      if (c === 'frac' || c === 'dfrac' || c === 'tfrac') return { k: 'ord', frac: [group(), group()] };
      if (c === 'binom') return { k: 'ord', binom: [group(), group()] };
      if (c === 'sqrt') { const n = opt(); return { k: 'ord', sqrt: group(), n }; }
      if (c === 'overline' || c === 'bar') return { k: 'ord', over: group() };
      if (c === 'hat' || c === 'tilde' || c === 'vec' || c === 'dot') return { k: 'ord', acc: { hat: '̂', tilde: '̃', vec: '⃗', dot: '̇' }[c], g: group() };
      if (c === 'left') { const l = next(); const body = seq(null); let r = ''; if (cmd(peek()) === 'right') { i++; r = next(); } return { k: 'ord', lr: [l, body, r] }; }
      if (c === 'begin') {
        const env = raw(), cols = env === 'array' ? raw() : '', rows = [[[]]]; // array: zarovnání sloupců, | = svislá čára (rozšířená matice)
        while (i < tk.length) {
          const p = peek();
          if (cmd(p) === 'end') { i++; raw(); break; }
          if (p === '&') { i++; rows.at(-1).push([]); continue; }
          if (p === '\\\\') { i++; rows.push([[]]); continue; }
          const cell = rows.at(-1).at(-1), part = seq(null);
          cell.push(...part);
          if (i < tk.length && !['&', '\\\\'].includes(peek()) && cmd(peek()) !== 'end') i++;
        }
        return { k: 'ord', env, cols, rows: rows.filter(r => r.some(c => c.length)) };
      }
      return { k: 'ord', h: e(t) };
    }
    const out = [];
    while (i < tk.length) { out.push(...seq(null)); if (i < tk.length) i++; } // zbloudilé &, \\, \right, \end přeskočit
    return out;
  }

  // mezery podle druhu atomu (zjednodušené TeXové pravidlo)
  const GAP = { rel: 'mrel', bin: 'mbin', punct: 'mpunct', op: 'mop', pre: 'mpre' };
  function html(list, wrap = false) {
    let prev = null, s = '';
    for (const a of list) {
      let k = a.k;
      if (k === 'bin' && (!prev || ['bin', 'rel', 'open', 'punct', 'pre', 'op'].includes(prev))) k = 'ord'; // unární minus
      // Zalomit lze mezi členy výrazu, nikdy uvnitř zlomku nebo indexu.
      if (wrap && prev && (k === 'rel' || k === 'pre' || k === 'bin' || prev === 'punct')) s += '<wbr>';
      let h = body(a);
      if (a.pr) h += `<span class="mpr">${a.pr}</span>`;
      if (a.sc) h = scripts(a, h);
      s += k === 'sp' ? `<span style="margin-left:${a.w}"></span>` : GAP[k] ? `<span class="${GAP[k]}">${h}</span>` : h;
      prev = k === 'sp' ? prev : k;
    }
    return s;
  }
  function body(a) {
    if (a.frac) return `<span class="mfrac"><span>${html(a.frac[0])}</span><span>${html(a.frac[1])}</span></span>`;
    if (a.binom) return `<span class="mlr mtall"><span class="md">(</span><span class="mfrac mnobar"><span>${html(a.binom[0])}</span><span>${html(a.binom[1])}</span></span><span class="md">)</span></span>`;
    if (a.sqrt) return `<span class="msqrt${/mfrac|munder/.test(html(a.sqrt)) ? ' mrt' : ''}">${a.n ? `<span class="mroot">${html(a.n)}</span>` : ''}<span class="msurd">√</span><span class="mrad">${html(a.sqrt)}</span></span>`;
    if (a.over) return `<span class="mover">${html(a.over)}</span>`;
    if (a.acc) return html(a.g).replace(/(<i>)?([^<>])(<\/i>)?$/, (m, o = '', x, c = '') => o + x + a.acc + c);
    if (a.lr) {
      const m = a.lr[1].length === 1 && isMat(a.lr[1][0]) ? a.lr[1][0] : null; // \\left( matice \\right) → závorky kreslí matice
      if (m) return matrix(m, { '(': 'p', '[': 'b', '|': 'v' }[a.lr[0]] || '');
      const inner = html(a.lr[1]), tall = /mfrac|munder|mcases|mbig/.test(inner), d = x => x === '.' ? '' : e(SYM[(x || '').replace(/^\\/, '').trim()] || (x === '\\{' ? '{' : x === '\\}' ? '}' : x) || '');
      return `<span class="mlr${tall ? ' mtall' : ''}"><span class="md">${d(a.lr[0])}</span>${inner}<span class="md">${d(a.lr[2])}</span></span>`;
    }
    if (isMat(a)) return matrix(a, { pmatrix: 'p', bmatrix: 'b', vmatrix: 'v' }[a.env] || '');
    if (a.env) {
      const rows = a.rows.map(r => `<span class="mrow">${r.map(c => `<span>${html(c)}</span>`).join('')}</span>`).join('');
      return a.env === 'cases' ? `<span class="mlr mtall"><span class="md">{</span><span class="mcases">${rows}</span></span>` : `<span class="mcases mal">${rows}</span>`;
    }
    if (a.g) return a.b ? `<${a.b}>${html(a.g)}</${a.b}>` : html(a.g);
    return a.h;
  }
  // matice: p = kulaté, b = hranaté závorky, v = determinant; svislá čára podle sloupců prostředí array
  const isMat = a => /^([pbv]?matrix|array)$/.test(a.env || '');
  function matrix(a, br) {
    const n = Math.max(...a.rows.map(r => r.length)), bar = new Set(); let c = 0;
    for (const ch of a.cols) ch === '|' ? bar.add(c) : c++;
    return `<span class="mmat${br ? ' mm' + br : ''}" style="grid-template-columns:repeat(${n},auto)">${a.rows.map(r => Array.from({ length: n }, (_, i) => `<span${bar.has(i) ? ' class="mbar"' : ''}>${html(r[i] || [])}</span>`).join('')).join('')}</span>`;
  }
  function scripts(a, h) {
    const { sup, sub } = a.sc;
    if (isMat(a) || a.lr?.[1].some(isMat)) return `<span class="mmsc">${h}<span>${sup ? `<sup>${html(sup)}</sup>` : ''}${sub ? `<sub>${html(sub)}</sub>` : ''}</span></span>`;
    if (a.under) return `<span class="munder">${sup ? `<span class="mlim">${html(sup)}</span>` : ''}<span>${h}</span>${sub ? `<span class="mlim">${html(sub)}</span>` : ''}</span>`.replace('class="munder"', `class="munder${sup ? ' mboth' : ''}"`);
    if (sup && sub) return `${h}<span class="mss"><span>${html(sup)}</span><span>${html(sub)}</span></span>`;
    return h + (sup ? `<sup>${html(sup)}</sup>` : `<sub>${html(sub)}</sub>`);
  }
  const render = (tex, disp) => `<span class="mx${disp ? ' mdisp' : ''}">${html(parse(tex), true)}</span>`;
  const plain = tex => render(tex).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const RE = /\$\$([^$]+)\$\$|\$([^$]+)\$/g;
  // sazba nad DOM: textové uzly s $…$ mimo SVG, skripty a formulářové prvky
  function typeset(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.includes('$') && !n.parentElement?.closest('svg,script,style,textarea,input,select,.mx,code,.mo') ? 1 : 3 }), ns = [];
    while (w.nextNode()) ns.push(w.currentNode);
    for (const n of ns) {
      const v = n.nodeValue; if (!RE.test(v)) continue; RE.lastIndex = 0;
      const span = document.createElement('span');
      span.innerHTML = e(v).replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m, d, t) => render((d || t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), !!d));
      n.replaceWith(...span.childNodes);
    }
  }
  if (typeof document !== 'undefined' && window.SUBJECT?.math) {
    const go = () => { typeset(document.body); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 ? typeset(n) : n.nodeType === 3 && n.parentNode && typeset(n.parentNode)))).observe(document.body, { childList: true, subtree: true }); };
    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
  }
  return { render, plain, typeset };
})();
if (typeof module !== 'undefined') module.exports = MATH;
