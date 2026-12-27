// Monta a apostila em PDF (com margem de encadernação) e em EPUB.
// Entrada: um "modelo" simples { titulo, orgao, banca, cargo, dataProva, partes, sim }.
(() => {
  const PT = 0.3528; // 1 pt em mm
  const COR = [36, 56, 224], TINTA = [28, 24, 24], CINZA = [110, 100, 98], ROSA = [236, 238, 253];
  const PAPEL = { a4: [210, 297], a5: [148, 210], carta: [215.9, 279.4] };
  // Margens em mm: [lado da encadernação, lado de fora]
  const ENC = { espiral: [30, 18], colada: [32, 18], grampo: [26, 18], nenhuma: [20, 20] };

  function margens(cfg) {
    const k = cfg.papel === 'a5' ? 0.72 : 1;
    const [i, o] = ENC[cfg.enc] || ENC.espiral;
    return { dentro: Math.round(i * k), fora: Math.round(o * k), topo: Math.round(24 * k), base: Math.round(22 * k) };
  }

  // Markdown mínimo: ##, -, 1., >, **negrito**, *itálico*
  function trechos(s) {
    const out = [];
    String(s).split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/).forEach(p => {
      if (!p) return;
      if (p.startsWith('**') && p.endsWith('**') && p.length > 4) out.push({ t: p.slice(2, -2), f: 'b' });
      else if (p.length > 2 && p[0] === '*' && p.endsWith('*')) out.push({ t: p.slice(1, -1), f: 'i' });
      else out.push({ t: p.replace(/\*\*/g, ''), f: 'n' });
    });
    return out;
  }
  function blocos(txt) {
    const out = []; let par = [];
    const fim = () => { if (par.length) out.push({ k: 'p', r: trechos(par.join(' ')) }); par = []; };
    for (const raw of String(txt || '').split('\n')) {
      const l = raw.trim(); let m;
      if (!l || /^[-*_]{3,}$/.test(l)) fim();
      else if ((m = l.match(/^#{1,6}\s+(.*)/))) { fim(); out.push({ k: 'h', r: [{ t: m[1].replace(/\*/g, ''), f: 't' }] }); }
      else if ((m = l.match(/^[-•*]\s+(.*)/))) { fim(); out.push({ k: 'li', m: '•', r: trechos(m[1]) }); }
      else if ((m = l.match(/^(\d{1,2})[.)]\s+(.*)/))) { fim(); out.push({ k: 'li', m: m[1] + '.', r: trechos(m[2]) }); }
      else if ((m = l.match(/^>\s?(.*)/))) { fim(); if (m[1]) out.push({ k: 'q', r: trechos(m[1]) }); }
      else par.push(l);
    }
    fim(); return out;
  }

  // Numera as questões e agrupa as que usam o mesmo texto-base
  function ordenar(sim) {
    const qs = []; const discs = [...new Set(sim.qs.map(q => q.disc))];
    for (const d of discs) {
      const grupo = sim.qs.filter(q => q.disc === d), vistos = new Set();
      for (const q of grupo) {
        if (vistos.has(q)) continue;
        for (const o of q.base ? grupo.filter(x => x.base === q.base) : [q]) { vistos.add(o); qs.push(o); }
      }
    }
    qs.forEach((q, i) => {
      q.num = i + 1;
      q.abre = q.base && (i === 0 || qs[i - 1].base !== q.base) ? qs.filter(x => x.base === q.base).length : 0;
      q.novaDisc = i === 0 || qs[i - 1].disc !== q.disc;
    });
    return qs;
  }
  const letra = (q, i) => q.ce ? 'CE'[i] : 'ABCDE'[i];
  const fonteQ = q => [q.fonte, q.nOrig && 'questão ' + q.nOrig].filter(Boolean).join(', ');

  async function b64(url) {
    if (window.FONTES) return FONTES[url];
    const r = await fetch(url); if (!r.ok) throw new Error('fonte ' + url);
    const u = new Uint8Array(await r.arrayBuffer()); let s = '';
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    return btoa(s);
  }
  const cacheFonte = {};
  const fonte = u => (cacheFonte[u] ??= b64(u).catch(e => { delete cacheFonte[u]; throw e; }));

  async function pdf(M, cfg, imprimir) {
    const { jsPDF } = window.jspdf;
    const [W, H] = PAPEL[cfg.papel] || PAPEL.a4, mg = margens(cfg);
    const duplex = cfg.face !== 'simples', corpo = +cfg.corpo || 11;
    const doc = new jsPDF({ unit: 'mm', format: [W, H], compress: true, putOnlyUsedFonts: true });
    const arq = { n: 'serif', b: 'serif-b', i: 'serif-i', t: 'titulo', s: 'sans', x: 'simbolos' };
    for (const f in arq) { doc.addFileToVFS(f + '.ttf', await fonte('fonts/' + arq[f] + '.ttf')); doc.addFont(f + '.ttf', f, 'normal'); }
    const meta = {}; for (const f in arq) { doc.setFont(f, 'normal'); meta[f] = doc.getFont().metadata; }
    const tem = (f, c) => { try { return meta[f].characterToGlyph(c.codePointAt(0)) > 0; } catch { return true; } };
    doc.setProperties({ title: M.titulo + ' - ' + M.cargo, subject: M.orgao, creator: 'Do edital à apostila' });
    doc.viewerPreferences({ PrintScaling: 'None', Duplex: duplex ? 'DuplexFlipLongEdge' : 'Simplex' });

    let pag = 1, y = mg.topo, col = 0, cols = 1, topoCol = mg.topo, cab = '';
    const vazias = new Set([1]), cabs = {};
    const vao = 7, util = W - mg.dentro - mg.fora, fundo = H - mg.base;
    const esq = p => (duplex && p % 2 === 0) ? mg.fora : mg.dentro;
    const larg = () => cols === 1 ? util : (util - vao) / 2;
    const x0 = () => esq(pag) + col * (larg() + vao);
    const novaPag = () => { doc.addPage([W, H]); pag++; col = 0; y = topoCol = mg.topo; cabs[pag] = cab; };
    const avanca = () => { if (col + 1 < cols) { col++; y = topoCol; } else novaPag(); };
    const cabe = h => { if (y + h > fundo) avanca(); };
    const impar = () => { cab = ''; novaPag(); if (duplex && pag % 2 === 0) { vazias.add(pag); novaPag(); } };

    const usa = (f, tam) => { doc.setFont(f, 'normal'); doc.setFontSize(tam); };
    const medida = {};
    const wTxt = (t, f, tam) => { const k = f + tam + '|' + t; if (medida[k] == null) { usa(f, tam); medida[k] = doc.getTextWidth(t); } return medida[k]; };
    // Quebra em palavras, trocando de fonte nos caracteres que a fonte principal não tem
    function palavras(runs, tam, base) {
      const ps = []; let cur = null;
      for (const r of runs) {
        const f = r.f === 'n' ? base : r.f;
        for (const pedaco of String(r.t).normalize('NFC').split(/(\s+)/)) {
          if (!pedaco) continue;
          if (/^\s+$/.test(pedaco)) { cur = null; continue; }
          if (!cur) ps.push(cur = { s: [], w: 0 });
          let ac = '', fa = null;
          const poe = () => { if (ac) { const w = wTxt(ac, fa, tam); cur.s.push({ t: ac, f: fa, w }); cur.w += w; } ac = ''; };
          for (const c of pedaco) {
            const fc = tem(f, c) ? f : tem('x', c) ? 'x' : null;
            if (!fc) continue;
            if (fc !== fa) { poe(); fa = fc; }
            ac += c;
          }
          poe();
        }
      }
      return ps;
    }
    function linhas(runs, tam, base, w) {
      const esp = wTxt('a a', base, tam) - wTxt('aa', base, tam), out = []; let l = [], lw = 0;
      for (let p of palavras(runs, tam, base)) {
        while (p.w > w && p.s.length) { // palavra maior que a coluna (URL): corta
          const s = p.s[0]; let n = s.t.length; while (n > 1 && wTxt(s.t.slice(0, n), s.f, tam) > w) n--;
          if (n >= s.t.length) break;
          if (l.length) { out.push({ l, w: lw }); l = []; lw = 0; }
          const a = s.t.slice(0, n), wa = wTxt(a, s.f, tam);
          out.push({ l: [{ s: [{ t: a, f: s.f, w: wa }], w: wa }], w: wa, fim: true });
          s.t = s.t.slice(n); p.w -= s.w; s.w = wTxt(s.t, s.f, tam); p.w += s.w;
        }
        if (l.length && lw + esp + p.w > w) { out.push({ l, w: lw }); l = []; lw = 0; }
        lw += (l.length ? esp : 0) + p.w; l.push(p);
      }
      if (l.length) out.push({ l, w: lw, fim: true });
      return { out, esp };
    }
    // Um parágrafo. o: { tam, f, rec (recuo), just, depois, cor, marca, url, fundo }
    function par(runs, o = {}) {
      const tam = o.tam || corpo, f = o.f || 'n', rec = o.rec || 0, alt = tam * PT * (o.alt || 1.42);
      const { out, esp } = linhas(runs, tam, f, larg() - rec - (o.dir || 0));
      out.forEach((ln, i) => {
        if (y + alt > fundo || (i === 0 && out.length > 2 && y + alt * 2 > fundo)) avanca();
        const X = x0() + rec, W1 = larg() - rec - (o.dir || 0);
        if (o.fundo) { doc.setFillColor(...ROSA); doc.rect(x0(), y - 0.4, larg(), alt + 0.8, 'F'); }
        const falta = W1 - ln.w, just = o.just && !ln.fim && ln.l.length > 3 && falta < W1 * 0.25;
        const e = just ? esp + falta / (ln.l.length - 1) : esp, yb = y + alt * 0.74;
        doc.setTextColor(...(o.cor || TINTA));
        if (i === 0 && o.marca) { usa(o.mf || 'b', o.mt || tam); if (o.mc) doc.setTextColor(...o.mc); doc.text(o.marca, x0() + (o.mx || 0), yb); doc.setTextColor(...(o.cor || TINTA)); }
        let x = X;
        for (const p of ln.l) { for (const s of p.s) { usa(s.f, tam); doc.text(s.t, x, yb); x += s.w; } x += e; }
        if (o.url) doc.link(X, y, Math.min(ln.w, W1), alt, { url: o.url });
        y += alt;
      });
      y += o.depois ?? tam * PT * 0.55;
    }
    const alturaPar = (runs, o = {}) => { const tam = o.tam || corpo; return linhas(runs, tam, o.f || 'n', larg() - (o.rec || 0)).out.length * tam * PT * (o.alt || 1.42) + (o.depois ?? tam * PT * 0.55); };
    const T = (t, f = 'n') => [{ t: String(t ?? ''), f }];
    function corpoTxt(txt, o = {}) {
      for (const b of blocos(txt)) {
        if (b.k === 'h') { cabe(corpo * PT * 5); y += 1.2; par(b.r, { tam: corpo + 1, f: 't', depois: 1.4, alt: 1.3 }); }
        else if (b.k === 'li') par(b.r, { rec: 6, marca: b.m, mx: b.m === '•' ? 2 : 0, mc: COR, depois: 1, ...o });
        else if (b.k === 'q') par(b.r, { rec: 4, dir: 4, fundo: true, depois: 2.4 });
        else par(b.r, { just: true, ...o });
      }
    }

    // Capa
    const cx = esq(1), nB = 5, passo = util / (nB + 1), r = passo * 0.36;
    doc.setLineWidth(0.5);
    const marcas = [1, 3, 0, 4, 2, 1];
    for (let l = 0; l < 6; l++) for (let c = 0; c <= nB; c++) {
      const X = cx + passo * (c + 0.5), Y = mg.topo + passo * 0.62 * (l + 0.5), rr = r * 0.72;
      doc.setDrawColor(...COR); doc.setFillColor(...COR);
      if (c === 0) { usa('t', 15); doc.setTextColor(...COR); doc.text(String(l + 1), X, Y + 1.8, { align: 'center' }); continue; }
      const cheio = marcas[l] === c - 1; doc.circle(X, Y, rr, cheio ? 'FD' : 'S');
      usa('t', 11); doc.setTextColor(...(cheio ? [255, 255, 255] : COR)); doc.text('ABCDE'[c - 1], X, Y + 1.4, { align: 'center' });
    }
    y = mg.topo + passo * 0.62 * 6 + 14;
    const k5 = cfg.papel === 'a5' ? 0.72 : 1;
    par(T('Apostila de estudos'), { tam: 13 * k5, f: 's', cor: CINZA, depois: 3 });
    par(T(M.cargo, 't'), { tam: (M.cargo.length > 60 ? 24 : 31) * k5, f: 't', alt: 1.12, depois: 6 });
    par(T(M.orgao), { tam: 15 * k5, f: 's', alt: 1.3, depois: 8 });
    for (const [a, b] of [['Banca', M.banca], ['Data da prova', M.dataProva], ['Edital', M.edital]]) if (b) par([{ t: a + ': ', f: 't' }, { t: b, f: 's' }], { tam: 11.5 * k5, f: 's', depois: 1.5 });

    // Sumário: reserva as páginas e preenche no fim
    impar(); const pagSum = pag, linSum = 6.2 * k5, itens = [];
    const nItens = M.partes.reduce((n, p) => n + 1 + p.topicos.length, 0) + (M.sim ? 3 : 0);
    const porPag = Math.floor((fundo - mg.topo - 16) / linSum);
    for (let i = 1; i < Math.ceil(nItens / porPag); i++) novaPag();
    const marca = (t, nivel) => itens.push({ t, nivel, p: pag });

    // Conteúdo
    for (const parte of M.partes) {
      impar(); cab = parte.nome; marca(parte.nome, 0);
      par(T(parte.nome, 't'), { tam: 22 * k5, f: 't', cor: COR, alt: 1.15, depois: 3 });
      doc.setDrawColor(...COR); doc.setLineWidth(0.6); doc.line(x0(), y, x0() + larg(), y); y += 7;
      parte.topicos.forEach((tp, i) => {
        cabe(alturaPar(T(tp.t, 't'), { tam: corpo + 2.5, f: 't', rec: 9, alt: 1.28 }) + 26 * k5); marca((i + 1) + '. ' + tp.t, 1);
        par(T(tp.t, 't'), { tam: corpo + 2.5, f: 't', rec: 9, marca: (i + 1) + '.', mf: 't', mc: COR, alt: 1.28, depois: 2.2 });
        if (tp.txt) corpoTxt(tp.txt);
        for (const l of tp.links || []) {
          cabe(12); par([{ t: tp.fonte ? 'Fonte do texto: ' : 'Material gratuito: ', f: 't' }, { t: `${l.titulo} (${l.fonte})`, f: 's' }], { tam: corpo - 1.5, f: 's', depois: 0.3, rec: 4 });
          par(T(l.url, 's'), { tam: corpo - 2.5, f: 's', cor: [27, 63, 168], url: l.url, rec: 4, depois: 3 });
        }
        if (tp.notas) { cabe(8 * tp.notas); y += 3; doc.setDrawColor(200, 200, 206); doc.setLineWidth(0.2); for (let i = 0; i < tp.notas; i++) { y += 7.5; doc.line(x0(), y, x0() + larg(), y); } y += 3; }
        y += 4;
      });
    }

    // Simulado
    if (M.sim) {
      const qs = ordenar(M.sim), tq = corpo - 1;
      impar(); cab = 'Simulado'; marca('Simulado', 0);
      par(T('Simulado', 't'), { tam: 22 * k5, f: 't', cor: COR, alt: 1.15, depois: 2 });
      par(T(`${qs.length} questões de provas anteriores da banca ${M.banca}. A origem de cada questão aparece logo abaixo do número.`), { tam: tq, depois: 5 });
      if (cfg.papel !== 'a5') { cols = 2; topoCol = y; }
      for (const q of qs) {
        if (q.novaDisc) { cabe(30); par(T(q.disc, 't'), { tam: corpo + 1.5, f: 't', cor: COR, alt: 1.25, depois: 2.5 }); }
        if (q.abre) {
          cabe(25); par(T(q.abre > 1 ? `Texto para as questões ${q.num} a ${q.num + q.abre - 1}` : `Texto para a questão ${q.num}`, 't'), { tam: tq, f: 't', depois: 1.5 });
          for (const p of q.base.split('\n').filter(Boolean)) par(T(p), { tam: tq - 0.5, just: true, depois: 1.3 });
          y += 2.5;
        }
        const pars = q.enunciado.split('\n').filter(Boolean), opE = { tam: tq, depois: 1.4 }, opA = { tam: tq, rec: 6.5, depois: 1 };
        const h = 11 + pars.reduce((s, p) => s + alturaPar(T(p), opE), 0) + q.alts.reduce((s, a) => s + alturaPar(T(a), opA), 0);
        cabe(Math.min(h, (fundo - mg.topo) * 0.8));
        par(T('Questão ' + q.num, 't'), { tam: tq + 0.5, f: 't', depois: 0 });
        par(T(fonteQ(q), 's'), { tam: 7.5, f: 's', cor: CINZA, depois: 1.6, alt: 1.25 });
        for (const p of pars) par(T(p), opE);
        q.alts.forEach((a, i) => par(T(a), { ...opA, marca: letra(q, i) + ')' }));
        y += 4;
      }
      cols = 1; cab = 'Cartão-resposta';
      impar(); cab = 'Cartão-resposta'; cabs[pag] = cab; marca('Cartão-resposta', 0);
      par(T('Cartão-resposta', 't'), { tam: 22 * k5, f: 't', cor: COR, alt: 1.15, depois: 6 });
      const nc = cfg.papel === 'a5' ? 2 : 3, lh = 7.4 * k5, y1 = y, porCol = Math.floor((fundo - y1) / lh);
      let c = 0, ln = 0;
      for (const q of qs) {
        if (ln >= porCol) { ln = 0; if (++c >= nc) { novaPag(); c = 0; } }
        const X = esq(pag) + c * (util / nc), Y = (pag === itens.at(-1).p ? y1 : mg.topo) + ln * lh + 3;
        usa('t', 9 * k5 + 1); doc.setTextColor(...TINTA); doc.text(String(q.num), X + 7 * k5, Y + 1.2, { align: 'right' });
        doc.setDrawColor(...COR); doc.setLineWidth(0.3);
        q.alts.forEach((_, i) => { const bx = X + (13 + i * 7.6) * k5; doc.circle(bx, Y, 2.6 * k5, 'S'); usa('s', 7.5 * k5); doc.setTextColor(...COR); doc.text(letra(q, i), bx, Y + 0.95 * k5, { align: 'center' }); });
        ln++;
      }
      cab = ''; novaPag(); cab = 'Gabarito'; cabs[pag] = cab; marca('Gabarito e fontes', 0);
      par(T('Gabarito e fontes', 't'), { tam: 22 * k5, f: 't', cor: COR, alt: 1.15, depois: 5 });
      for (const q of qs) {
        cabe(9); par([{ t: (q.gab || 'sem gabarito localizado') + '   ', f: 't' }, { t: fonteQ(q), f: 's' }], { tam: 9, f: 's', rec: 10, marca: q.num + '.', mf: 't', mc: COR, depois: 0.8, url: q.url, alt: 1.3 });
      }
    }

    // Sumário
    const total = pag; pag = pagSum; doc.setPage(pag); y = mg.topo; cols = 1; col = 0;
    usa('t', 22 * k5); doc.setTextColor(...COR); doc.text('Sumário', x0(), y + 6); y += 16;
    itens.forEach((it, i) => {
      if (i && i % porPag === 0) { pag++; doc.setPage(pag); y = mg.topo; }
      const f = it.nivel ? 's' : 't', tam = (it.nivel ? 9.5 : 11.5) * (k5 < 1 ? 0.88 : 1), X = x0() + it.nivel * 5, dir = x0() + util;
      usa('s', tam); const wn = doc.getTextWidth(String(it.p)); usa(f, tam);
      let t = [...it.t.normalize('NFC')].filter(ch => tem(f, ch) || /\s/.test(ch)).join('').replace(/\s+/g, ' '); const max = dir - X - wn - 8;
      if (doc.getTextWidth(t) > max) { while (doc.getTextWidth(t + '…') > max) t = t.slice(0, -1); t = t.trimEnd() + '…'; }
      doc.setTextColor(...TINTA); doc.text(t, X, y + 4); const fimT = X + doc.getTextWidth(t);
      usa('s', tam); doc.text(String(it.p), dir, y + 4, { align: 'right' });
      doc.setDrawColor(190, 180, 178); doc.setLineWidth(0.2); doc.setLineDashPattern([0.3, 1.2], 0); doc.line(fimT + 2, y + 4, dir - wn - 2, y + 4); doc.setLineDashPattern([], 0);
      doc.link(X, y, dir - X, linSum, { pageNumber: it.p }); y += linSum;
    });
    let pai = null; for (const it of itens) { if (!it.nivel) pai = doc.outline.add(null, it.t, { pageNumber: it.p }); else doc.outline.add(pai, it.t, { pageNumber: it.p }); }

    // Cabeçalho e número de página do lado de fora
    for (let p = 2; p <= total; p++) {
      if (vazias.has(p)) continue; doc.setPage(p);
      const par2 = duplex && p % 2 === 0, l = esq(p), X = par2 ? l : l + util, al = par2 ? 'left' : 'right';
      usa('s', 8.5); doc.setTextColor(...CINZA);
      if (cabs[p]) { let t = cabs[p]; while (doc.getTextWidth(t) > util) t = t.slice(0, -2); doc.text(t, X, mg.topo - 8 * k5, { align: al }); }
      usa('t', 10); doc.setTextColor(...TINTA); doc.text(String(p), X, H - mg.base + 11 * k5, { align: al });
    }
    if (imprimir) doc.autoPrint();
    return { blob: doc.output('blob'), paginas: total };
  }

  const e = s => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rhtml = rs => rs.map(r => r.f === 'b' ? `<strong>${e(r.t)}</strong>` : r.f === 'i' ? `<em>${e(r.t)}</em>` : e(r.t)).join('');
  function html(txt) {
    let out = '', lista = '';
    const fecha = () => { if (lista) out += `</${lista}>`; lista = ''; };
    for (const b of blocos(txt)) {
      if (b.k === 'li') { const t = b.m === '•' ? 'ul' : 'ol'; if (lista !== t) { fecha(); out += `<${t}>`; lista = t; } out += `<li>${rhtml(b.r)}</li>`; continue; }
      fecha(); out += b.k === 'h' ? `<h3>${rhtml(b.r)}</h3>` : b.k === 'q' ? `<blockquote><p>${rhtml(b.r)}</p></blockquote>` : `<p>${rhtml(b.r)}</p>`;
    }
    fecha(); return out;
  }

  async function epub(M) {
    const z = new JSZip(), id = 'urn:uuid:' + crypto.randomUUID();
    z.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
    z.file('META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/livro.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
    const pg = (t, c) => `<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="pt-BR" xml:lang="pt-BR"><head><title>${e(t)}</title><link rel="stylesheet" type="text/css" href="estilo.css"/></head><body>${c}</body></html>`;
    const caps = [];
    caps.push(['capa', 'Capa', `<div class="capa"><p>Apostila de estudos</p><h1>${e(M.cargo)}</h1><p>${e(M.orgao)}</p>${M.banca ? `<p>Banca: ${e(M.banca)}</p>` : ''}${M.dataProva ? `<p>Data da prova: ${e(M.dataProva)}</p>` : ''}</div>`]);
    M.partes.forEach((p, i) => caps.push(['parte' + (i + 1), p.nome, `<h1>${e(p.nome)}</h1>` + p.topicos.map((t, j) =>
      `<h2 id="t${j + 1}">${j + 1}. ${e(t.t)}</h2>${html(t.txt)}` + (t.links || []).map(l => `<p class="mat"><strong>${t.fonte ? 'Fonte do texto' : 'Material gratuito'}:</strong> <a href="${e(l.url)}">${e(l.titulo)}</a> (${e(l.fonte)})</p>`).join('')).join(''), p.topicos.map(t => t.t)]));
    if (M.sim) {
      const qs = ordenar(M.sim), ps = t => t.split('\n').filter(Boolean).map(p => `<p>${e(p)}</p>`).join('');
      caps.push(['simulado', 'Simulado', '<h1>Simulado</h1>' + qs.map(q => (q.novaDisc ? `<h2>${e(q.disc)}</h2>` : '') +
        (q.abre ? `<div class="base"><p><strong>${q.abre > 1 ? `Texto para as questões ${q.num} a ${q.num + q.abre - 1}` : `Texto para a questão ${q.num}`}</strong></p>${ps(q.base)}</div>` : '') +
        `<div class="q"><h3 id="q${q.num}">Questão ${q.num}</h3><p class="fonte">${e(fonteQ(q))}</p>${ps(q.enunciado)}${q.alts.map((a, i) => `<p class="alt"><strong>${letra(q, i)})</strong> ${e(a)}</p>`).join('')}<p class="fonte"><a href="gabarito.xhtml#g${q.num}">Ver resposta</a></p></div>`).join('')]);
      caps.push(['gabarito', 'Gabarito e fontes', '<h1>Gabarito e fontes</h1>' + qs.map(q => `<p id="g${q.num}"><a href="simulado.xhtml#q${q.num}">${q.num}</a>: <strong>${e(q.gab || 'sem gabarito localizado')}</strong> <span class="fonte">${q.url ? `<a href="${e(q.url)}">${e(fonteQ(q))}</a>` : e(fonteQ(q))}</span></p>`).join('')]);
    }
    for (const [n, t, c] of caps) z.file(`OEBPS/${n}.xhtml`, pg(t, c));
    z.file('OEBPS/estilo.css', 'body{font-family:serif;line-height:1.5}h1,h2,h3{font-family:sans-serif;line-height:1.2}h1{color:#2438e0}.capa{text-align:center;margin-top:20%}.mat,.fonte{font-size:.85em}blockquote{margin:1em 0;padding:.4em 1em;background:#eceefd}.base{font-size:.95em;margin:1em 0}.q{margin:1.6em 0}.alt{margin:.4em 0 .4em 1em}');
    z.file('OEBPS/sumario.xhtml', pg('Sumário', `<nav epub:type="toc" id="toc"><h1>Sumário</h1><ol>${caps.map(([n, t, , sub]) => `<li><a href="${n}.xhtml">${e(t)}</a>${sub?.length ? `<ol>${sub.map((s, j) => `<li><a href="${n}.xhtml#t${j + 1}">${e(s)}</a></li>`).join('')}</ol>` : ''}</li>`).join('')}</ol></nav>`));
    let ord = 0; z.file('OEBPS/toc.ncx', `<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${id}"/></head><docTitle><text>${e(M.cargo)}</text></docTitle><navMap>${caps.map(([n, t]) => `<navPoint id="n${++ord}" playOrder="${ord}"><navLabel><text>${e(t)}</text></navLabel><content src="${n}.xhtml"/></navPoint>`).join('')}</navMap></ncx>`);
    z.file('OEBPS/livro.opf', `<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="pt-BR"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">${id}</dc:identifier><dc:title>${e(M.titulo)}: ${e(M.cargo)}</dc:title><dc:language>pt-BR</dc:language><dc:creator>Do edital à apostila</dc:creator><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest><item id="nav" href="sumario.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="css" href="estilo.css" media-type="text/css"/>${caps.map(([n]) => `<item id="${n}" href="${n}.xhtml" media-type="application/xhtml+xml"/>`).join('')}</manifest><spine toc="ncx"><itemref idref="capa"/><itemref idref="nav"/>${caps.slice(1).map(([n]) => `<itemref idref="${n}"/>`).join('')}</spine></package>`);
    return z.generateAsync({ type: 'blob', mimeType: 'application/epub+zip', compression: 'DEFLATE' });
  }

  window.Saida = { pdf, epub, html, ordenar, margens, letra, fonteQ };
})();
