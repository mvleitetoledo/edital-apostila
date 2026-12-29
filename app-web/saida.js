// Monta a apostila em PDF (com margem de encadernação) e em EPUB.
// Entrada: um "modelo" simples { titulo, orgao, banca, cargo, dataProva, partes, sim }.
(() => {
  const PT = 0.3528; // 1 pt em mm
  // azul royal sóbrio, marinho e cinzas
  const COR = [31, 63, 168], MARINHO = [20, 33, 61], CEU = [158, 178, 232], TINTA = [27, 30, 38], CINZA = [92, 99, 114], CLARO = [234, 239, 249], LINHA = [197, 204, 220], BRANCO = [255, 255, 255];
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
    const out = []; let b = false, i = false, t = ''; s = String(s);
    const corta = () => { if (t) out.push({ t, f: b ? 'b' : i ? 'i' : 'n' }); t = ''; };
    for (let k = 0; k < s.length; k++) {
      if (s[k] !== '*') { t += s[k]; continue; }
      if (s[k + 1] === '*' && (b || s.indexOf('**', k + 2) > 0)) { corta(); b = !b; k++; continue; }
      const abre = !i && !/[\wÀ-ÿ]/.test(s[k - 1] || '') && /\S/.test(s[k + 1] || '') && /\S\*/.test(s.slice(k + 1)), fecha = i && /\S/.test(s[k - 1] || '');
      if (abre || fecha) { corta(); i = !i; } else t += '*'; // asterisco de fórmula fica como está
    }
    corta();
    return out;
  }
  function blocos(txt) {
    const out = []; let par = [], tab = null;
    const fim = () => { if (tab) out.push({ k: 'tab', l: tab }); tab = null; if (par.length) out.push({ k: 'p', r: trechos(par.join(' ')) }); par = []; };
    for (const raw of String(txt || '').split('\n')) {
      const l = raw.trim(); let m;
      if (/^\|.*\|$/.test(l)) { if (!tab) fim(); if (!/^[|\s:-]+$/.test(l)) (tab ??= []).push(l.slice(1, -1).split('|').map(c => trechos(c.trim()))); continue; }
      if (!l || /^[-*_]{3,}$/.test(l)) fim();
      else if ((m = l.match(/^#{1,6}\s+(.*)/))) { fim(); out.push({ k: 'h', r: [{ t: m[1].replace(/\*/g, ''), f: 't' }] }); }
      else if ((m = l.match(/^[-•*]\s+(.*)/))) { fim(); out.push({ k: 'li', m: '•', r: trechos(m[1]) }); }
      else if ((m = l.match(/^(\d{1,2})[.)]\s+(.*)/))) { fim(); out.push({ k: 'li', m: m[1] + '.', r: trechos(m[2]) }); }
      else if ((m = l.match(/^>\s?(.*)/))) { fim(); if (m[1]) { const x = m[1].match(/^(Importante|Pegadinha(?: da banca)?|Exemplo(?: d[eoa] [^:.]{3,40})?|Texto|Dica|Macete|Resumo|Aten[cç][aã]o|Na prova):\s*(.*)/); out.push({ k: 'q', h: x ? x[1] : 'Fique atento', r: trechos(x ? x[2].replace(/^./, c => c.toUpperCase()) : m[1]) }); } }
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
        if (o.caixa) fundoCx(alt);
        const falta = W1 - ln.w, just = o.just && !ln.fim && ln.l.length > 3 && falta < W1 * 0.25;
        const e = just ? esp + falta / (ln.l.length - 1) : esp, yb = y + alt * 0.74;
        doc.setTextColor(...(o.cor || TINTA));
        if (i === 0 && o.quad) { doc.setFillColor(...COR); doc.rect(x0() + rec - 4, y + alt * 0.4, 1.5, 1.5, 'F'); }
        if (i === 0 && o.marca) { usa(o.mf || 'b', o.mt || tam); if (o.mc) doc.setTextColor(...o.mc); doc.text(o.marca, x0() + (o.mx || 0), yb); doc.setTextColor(...(o.cor || TINTA)); }
        let x = o.centro ? X + falta / 2 : X;
        for (const p of ln.l) { for (const s of p.s) { usa(s.f, tam); doc.text(s.t, x, yb); x += s.w; } x += e; }
        if (o.url) doc.link(X, y, Math.min(ln.w, W1), alt, { url: o.url });
        y += alt;
      });
      y += o.depois ?? tam * PT * 0.55;
    }
    // caixa azul-clara com barra: a cor acompanha o texto linha por linha, para poder passar de uma página para outra
    const fundoCx = h => { doc.setFillColor(...CLARO); doc.rect(x0(), y - 0.1, larg(), h + 0.25, 'F'); doc.setFillColor(...COR); doc.rect(x0(), y - 0.1, 1.3, h + 0.25, 'F'); };
    const folga = h => { if (y + h > fundo) return; fundoCx(h); y += h; };
    function caixa(titulo, runs) {
      const tam = corpo - 0.5; cabe(alturaPar(runs, { tam, rec: 11 }) > 60 ? 30 : alturaPar(runs, { tam, rec: 11 }) + 12); y += 1; folga(2.6);
      par(T(titulo, 't'), { tam: corpo - 0.5, f: 't', cor: COR, rec: 5.5, caixa: true, depois: 0, alt: 1.45 }); par(runs, { tam, rec: 5.5, dir: 5, caixa: true, depois: 0 }); folga(2.8); y += 3.4;
    }
    function tabela(ls) {
      const n = Math.max(...ls.map(l => l.length)), tam = corpo - 1.5, alt = tam * PT * 1.35, pad = 1.8, txt = c => (c || []).map(r => r.t).join('');
      const peso = Array.from({ length: n }, (_, i) => { const t = ls.map(l => txt(l[i])); return Math.max(10, Math.min(60, t.reduce((s, x) => s + x.length, 0) / t.length), ...t.map(x => Math.max(...x.split(' ').map(p => p.length)) * 1.15)); }), soma = peso.reduce((a, b) => a + b, 0), cw = peso.map(p => p / soma * larg());
      // nenhuma palavra é cortada ao meio: a coluna estreita pega espaço das que têm sobra
      const min = peso.map((_, i) => Math.max(...ls.map((l, k) => { usa(k ? 'b' : 't', tam); return Math.max(...txt(l[i]).split(/\s+/).map(p => doc.getTextWidth(p))); })) + 2 * pad + 0.6);
      const falta = cw.reduce((s, w, i) => s + Math.max(0, min[i] - w), 0), sobra = cw.reduce((s, w, i) => s + Math.max(0, w - min[i]), 0);
      if (falta && sobra >= falta) cw.forEach((w, i) => { cw[i] = w < min[i] ? min[i] : w - (w - min[i]) / sobra * falta; });
      const linha = (l, k) => {
        const cs = cw.map((w, i) => linhas(l[i] || [], tam, k ? 'n' : 't', w - 2 * pad)), h = Math.max(...cs.map(c => c.out.length)) * alt + 2 * pad;
        if (y + h > fundo) { avanca(); if (k) linha(ls[0], 0); }
        if (!k) { doc.setFillColor(...COR); doc.rect(x0(), y, larg(), h, 'F'); } else if (k % 2 === 0) { doc.setFillColor(...CLARO); doc.rect(x0(), y, larg(), h, 'F'); }
        let x = x0(); cs.forEach((c, i) => { c.out.forEach((ln, j) => { let q = x + pad; doc.setTextColor(...(k ? TINTA : BRANCO)); for (const p of ln.l) { for (const s of p.s) { usa(s.f, tam); doc.text(s.t, q, y + pad + j * alt + alt * 0.74); q += s.w; } q += c.esp; } }); x += cw[i]; });
        doc.setDrawColor(...LINHA); doc.setLineWidth(0.2); doc.line(x0(), y + h, x0() + larg(), y + h); y += h;
      };
      cabe(24); y += 1; ls.forEach(linha); y += 4;
    }
    const alturaPar = (runs, o = {}) => { const tam = o.tam || corpo; return linhas(runs, tam, o.f || 'n', larg() - (o.rec || 0)).out.length * tam * PT * (o.alt || 1.42) + (o.depois ?? tam * PT * 0.55); };
    const T = (t, f = 'n') => [{ t: String(t ?? ''), f }];
    function corpoTxt(txt, o = {}) {
      const bs = blocos(txt);
      for (const [i, b] of bs.entries()) {
        if (b.k === 'h') { cabe({ tab: 40, q: 46, h: 48 }[bs[i + 1]?.k] || corpo * PT * 5); y += 1.8; par(b.r, { tam: corpo + 0.5, f: 't', cor: MARINHO, depois: 1.4, alt: 1.3 }); }
        else if (b.k === 'li') par(b.r, { rec: 6, marca: b.m === '•' ? ' ' : b.m, quad: b.m === '•', mc: COR, depois: 1, ...o });
        else if (b.k === 'q') caixa(b.h, b.r);
        else if (b.k === 'tab') tabela(b.l);
        else par(b.r, { just: true, ...o });
      }
    }

    // Capa: marinho, com dois cantos abertos em volta do título
    const k5 = cfg.papel === 'a5' ? 0.72 : 1, cx = esq(1) + 4 * k5, cl = util - 4 * k5;
    doc.setFillColor(...MARINHO); doc.rect(0, 0, W, H, 'F'); doc.setFillColor(...COR); doc.rect(0, 0, W, 9 * k5, 'F'); doc.rect(0, H - 34 * k5, W, 34 * k5, 'F');
    const tc = (M.cargo.length > 60 ? 22 : M.cargo.length > 34 ? 27 : 32) * k5, ht = alturaPar(T(M.cargo, 't'), { tam: tc, f: 't', alt: 1.14, rec: 24 * k5, depois: 0 }), h0 = H * 0.27, hc = ht + 48 * k5, bx = 26 * k5;
    doc.setFillColor(...BRANCO); const gr = 2.6 * k5;
    doc.rect(cx, h0, bx * 1.7, gr, 'F'); doc.rect(cx, h0, gr, bx, 'F'); doc.rect(cx + cl - bx * 1.7, h0 + hc - gr, bx * 1.7, gr, 'F'); doc.rect(cx + cl - gr, h0 + hc - bx, gr, bx, 'F');
    y = h0 + 13 * k5; par(T('APOSTILA PARA CONCURSO', 's'), { tam: 12 * k5, f: 's', cor: CEU, rec: 14 * k5, depois: 5 * k5 }); par(T(M.cargo, 't'), { tam: tc, f: 't', cor: BRANCO, alt: 1.14, rec: 14 * k5, dir: 10 * k5, depois: 0 });
    y = h0 + hc + 14 * k5; par(T(M.orgao), { tam: 14 * k5, f: 's', cor: BRANCO, alt: 1.35, rec: 4 * k5, depois: 4 * k5 });
    y = H - 27 * k5; { const fs = [['BANCA', M.sigla || M.banca], ['PROVA', M.dataProva], ['EDITAL', M.edital]].filter(f => f[1]), w = cl / Math.max(1, fs.length); fs.forEach(([a, b], i) => { const X = cx + 4 * k5 + i * w; usa('s', 8 * k5); doc.setTextColor(...CEU); doc.text(a, X, y + 4 * k5); usa('t', 12.5 * k5); doc.setTextColor(...BRANCO); let t = String(b); while (doc.getTextWidth(t) > w - 6 && t.length > 4) t = t.slice(0, -2); doc.text(t, X, y + 11 * k5); }); }

    const tituloP = (t, acima) => {
      if (acima) par(T(acima, 's'), { tam: 9.5, f: 's', cor: CINZA, depois: 1 });
      par(T(t, 't'), { tam: 23 * k5, f: 't', cor: COR, alt: 1.15, depois: 3 });
      doc.setFillColor(...MARINHO); doc.rect(x0(), y, 16 * k5, 1.4, 'F'); doc.setDrawColor(...LINHA); doc.setLineWidth(0.3); doc.line(x0() + 16 * k5, y + 0.7, x0() + larg(), y + 0.7); y += 8 * k5;
    };
    // A prova em números
    impar(); tituloP('Sua prova em números');
    par(T(`Esta apostila segue o conteúdo programático do edital${M.edital ? ' ' + M.edital : ''} para o cargo ${M.cargo}. Cada matéria tem uma aba na borda da página: com o material encadernado, dá para achar a matéria sem folhear.`), { just: true, depois: 4 });
    tabela([[T('Matéria', 't'), T('Tópicos', 't'), T('Questões', 't')], ...M.partes.filter(p => !p.redacao).map(p => [T(p.nome), T(p.topicos.length), T(p.questoes || 'Não informado')])]);
    if (M.aprox) par(T('O edital não separa as questões de todas as matérias: nas demais, o número é uma estimativa.', 'i'), { tam: corpo - 1.5, f: 'i', cor: CINZA, depois: 4 });
    corpoTxt('## Como estudar com ela\n\n1. Leia a explicação do tópico e grife só o que você não sabia.\n2. Resolva os exercícios de fixação antes de olhar a resposta comentada.\n3. Volte às caixas "Pegadinha da banca" na véspera da prova.\n' + (M.sim ? '4. Faça o simulado de uma vez, com relógio, e marque as respostas no cartão.\n' : '') + '\n> Importante: Os exercícios de fixação foram escritos para esta apostila e não são questões da banca.' + (M.sim ? ' As questões do simulado são reais, tiradas de provas anteriores, com a fonte indicada.' : '') + ' Confira leis e prazos na fonte oficial antes da prova.');

    // Sumário: reserva as páginas e preenche no fim
    novaPag(); const pagSum = pag, linSum = 6.2 * k5, itens = [];
    const nItens = M.partes.reduce((n, p) => n + 1 + p.topicos.length, 0) + (M.sim ? 3 : 0) + 1;
    const porPag = Math.floor((fundo - mg.topo - 16) / linSum);
    for (let i = 1; i < Math.ceil(nItens / porPag); i++) novaPag();
    const marca = (t, nivel) => itens.push({ t, nivel, p: pag });

    // Conteúdo
    const creditos = []; let nParte = 0;
    for (const parte of M.partes) {
      impar(); cab = cabs[pag] = parte.nome; marca(parte.nome, 0);
      tituloP(parte.nome, `MATÉRIA ${++nParte}${parte.questoes ? `  |  ${parte.questoes} ${parte.questoes === 1 ? 'questão' : 'questões'} na prova` : ''}`);
      parte.topicos.forEach((tp, i) => {
        const oT = { tam: corpo + 2, f: 't', rec: 11, alt: 1.28 }, hT = alturaPar(T(tp.t, 't'), { ...oT, depois: 0 });
        cabe(hT + 32 * k5); marca((i + 1) + '. ' + tp.t, 1); if (y > mg.topo + 14) y += 2;
        doc.setDrawColor(...LINHA); doc.setLineWidth(0.3); doc.line(x0(), y, x0() + larg(), y); y += 2.4; doc.setFillColor(...MARINHO); doc.rect(x0(), y, 1.6, hT, 'F');
        par(T(tp.t, 't'), { ...oT, cor: COR, marca: String(i + 1), mx: 3.6, mf: 't', mc: MARINHO, depois: 3.4 });
        if (tp.txt) corpoTxt(tp.txt);
        if (tp.ex?.length) exercicios(tp.ex);
        for (const l of tp.links || []) if (!creditos.some(c => c.url === l.url)) creditos.push(l);
        if (tp.notas) { cabe(8 * tp.notas); y += 3; doc.setDrawColor(...LINHA); doc.setLineWidth(0.2); for (let i = 0; i < tp.notas; i++) { y += 7.5; doc.line(x0(), y, x0() + larg(), y); } y += 3; }
        y += 4;
      });
    }
    function exercicios(ex) {
      const te = corpo - 0.5; cabe(46); y += 1.5;
      doc.setFillColor(...COR); doc.rect(x0(), y, larg(), 7, 'F'); usa('t', corpo - 0.5); doc.setTextColor(...BRANCO); doc.text(ex.length > 1 ? 'Exercícios de fixação' : 'Exercício de fixação', x0() + 3, y + 4.9); usa('s', 7.5); doc.setTextColor(...CEU); doc.text('escritos para esta apostila', x0() + larg() - 3, y + 4.7, { align: 'right' }); y += 10;
      ex.forEach((q, i) => {
        const oA = { tam: te, rec: 12, depois: 0.7 }; cabe(Math.min(120, alturaPar(T(q.e), { tam: te, rec: 6 }) + q.a.reduce((s, a) => s + alturaPar(T(a), oA), 0)));
        q.e.split('\n').forEach((p, j) => par(trechos(p), { tam: te, rec: 6, marca: j ? null : (i + 1) + '.', mf: 't', mc: COR, depois: 1.2 })); q.a.forEach((a, j) => par(trechos(a), { ...oA, marca: 'ABCDE'[j] + ')', mx: 6 })); y += 2.4;
      });
      cabe(16); par(T('Respostas comentadas', 't'), { tam: te, f: 't', cor: MARINHO, depois: 1.2 });
      ex.forEach((q, i) => par([{ t: `Letra ${q.g}. `, f: 'b' }, ...trechos(q.c)], { tam: te - 0.5, rec: 6, marca: (i + 1) + '.', mf: 't', mc: COR, depois: 1.2, just: true })); y += 2;
    }

    // Simulado
    if (M.sim) {
      const qs = ordenar(M.sim), tq = corpo - 1;
      impar(); cab = cabs[pag] = 'Simulado'; marca('Simulado', 0); tituloP('Simulado');
      const falta = (M.sim.total || 0) - qs.length;
      par(T(`${falta > 0 ? `${qs.length} de ${M.sim.total}` : qs.length} questões reais de provas anteriores da banca ${M.sigla || M.banca}. A origem de cada uma aparece logo abaixo do número.${falta > 0 ? ` Faltaram ${falta} porque não achei questões da banca sobre a matéria. Nenhuma foi inventada nem trocada por outra matéria.` : ''}`), { tam: tq, depois: 5 });
      if (cfg.papel !== 'a5') { cols = 2; topoCol = y; }
      for (const q of qs) {
        if (q.novaDisc) { cabe(30); par(T(q.disc, 't'), { tam: corpo + 1.5, f: 't', cor: MARINHO, alt: 1.25, depois: 2.5 }); }
        if (q.abre) {
          cabe(25); par(T(q.abre > 1 ? `Texto para as questões ${q.num} a ${q.num + q.abre - 1}` : `Texto para a questão ${q.num}`, 't'), { tam: tq, f: 't', depois: 1.5 });
          for (const p of q.base.split('\n').filter(Boolean)) par(T(p), { tam: tq - 0.5, just: true, depois: 1.3 });
          y += 2.5;
        }
        const pars = q.enunciado.split('\n').filter(Boolean), opE = { tam: tq, depois: 1.4 }, opA = { tam: tq, rec: 6.5, depois: 1 };
        const h = 11 + pars.reduce((s, p) => s + alturaPar(T(p), opE), 0) + q.alts.reduce((s, a) => s + alturaPar(T(a), opA), 0);
        cabe(Math.min(h, (fundo - mg.topo) * 0.8));
        doc.setFillColor(...COR); doc.rect(x0(), y, larg(), 0.5, 'F'); y += 1.6; par(T('Questão ' + q.num, 't'), { tam: tq + 0.5, f: 't', cor: COR, depois: 0 });
        par(T(fonteQ(q), 's'), { tam: 7.5, f: 's', cor: CINZA, depois: 1.6, alt: 1.25 });
        for (const p of pars) par(T(p), opE);
        q.alts.forEach((a, i) => par(T(a), { ...opA, marca: letra(q, i) + ')' }));
        y += 4;
      }
      cols = 1; cab = 'Cartão-resposta';
      impar(); cab = 'Cartão-resposta'; cabs[pag] = cab; marca('Cartão-resposta', 0);
      tituloP('Cartão-resposta');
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
      tituloP('Gabarito e fontes');
      for (const q of qs) {
        cabe(9); par([{ t: (q.gab || 'sem gabarito localizado') + '   ', f: 't' }, { t: fonteQ(q), f: 's' }], { tam: 9, f: 's', rec: 10, marca: q.num + '.', mf: 't', mc: COR, depois: 0.8, url: q.url, alt: 1.3 });
      }
    }

    if (creditos.length) {
      cab = ''; novaPag(); cab = cabs[pag] = 'Créditos'; marca('Créditos dos textos', 0); tituloP('Créditos dos textos'); par(T('Alguns tópicos usam textos livres de outras fontes, com adaptação de formato. Verbetes da Wikipédia seguem a licença CC BY-SA 4.0.'), { depois: 4 });
      for (const l of creditos) { cabe(10); par([{ t: `${l.titulo} (${l.fonte})`, f: 't' }], { tam: corpo - 1.5, f: 's', depois: 0 }); par(T(l.url, 's'), { tam: corpo - 2.5, f: 's', cor: CINZA, depois: 2.5 }); }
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
      doc.setTextColor(...(it.nivel ? TINTA : COR)); doc.text(t, X, y + 4); const fimT = X + doc.getTextWidth(t);
      usa('s', tam); doc.text(String(it.p), dir, y + 4, { align: 'right' });
      doc.setDrawColor(...LINHA); doc.setLineWidth(0.2); doc.setLineDashPattern([0.3, 1.2], 0); doc.line(fimT + 2, y + 4, dir - wn - 2, y + 4); doc.setLineDashPattern([], 0);
      doc.link(X, y, dir - X, linSum, { pageNumber: it.p }); y += linSum;
    });
    let pai = null; for (const it of itens) { if (!it.nivel) pai = doc.outline.add(null, it.t, { pageNumber: it.p }); else doc.outline.add(pai, it.t, { pageNumber: it.p }); }

    // Aba da matéria na borda de fora, cada uma em uma altura; rodapé com o cargo e a página
    const abas = [...new Set(Object.values(cabs).filter(Boolean))], hAba = 54 * k5, wAba = 7 * k5, vaoAba = abas.length > 1 ? Math.min(hAba + 2, (H - mg.topo - mg.base - hAba) / (abas.length - 1)) : 0;
    for (let p = 2; p <= total; p++) {
      if (vazias.has(p)) continue; doc.setPage(p);
      const par2 = duplex && p % 2 === 0, l = esq(p), ext = par2 ? l : l + util, al = par2 ? 'left' : 'right', yR = H - mg.base + 7 * k5;
      doc.setFillColor(...COR); doc.rect(par2 ? 0 : W - 46 * k5, 0, 46 * k5, 4 * k5, 'F'); doc.setFillColor(...MARINHO); doc.rect(0, H - 3 * k5, W, 3 * k5, 'F');
      const c = cabs[p];
      if (c) {
        const Y = mg.topo + abas.indexOf(c) * vaoAba, X = par2 ? 0 : W - wAba; doc.setFillColor(...COR); doc.rect(X, Y, wAba, hAba, 'F');
        usa('t', 7.6 * k5); doc.setTextColor(...BRANCO); let t = c.toUpperCase(); const max = hAba - 5 * k5; if (doc.getTextWidth(t) > max) { while (doc.getTextWidth(t + '…') > max) t = t.slice(0, -1); t = t.trimEnd() + '…'; }
        doc.text(t, X + wAba * 0.64, Y + hAba - (hAba - doc.getTextWidth(t)) / 2, { angle: 90 });
      }
      doc.setDrawColor(...LINHA); doc.setLineWidth(0.25); doc.line(l, yR, l + util, yR);
      usa('s', 7.8 * k5); doc.setTextColor(...CINZA); let r = M.cargo; while (doc.getTextWidth(r) > util * 0.75) r = r.slice(0, -2); doc.text(r, par2 ? l + util : l, yR + 5 * k5, { align: par2 ? 'right' : 'left' });
      usa('t', 11 * k5); doc.setTextColor(...COR); doc.text(String(p), ext, yR + 5.4 * k5, { align: al });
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
      fecha(); if (b.k === 'tab') { out += '<table>' + b.l.map((l, i) => '<tr>' + l.map(c => i ? `<td>${rhtml(c)}</td>` : `<th>${rhtml(c)}</th>`).join('') + '</tr>').join('') + '</table>'; continue; }
      out += b.k === 'h' ? `<h3>${rhtml(b.r)}</h3>` : b.k === 'q' ? `<blockquote><p><strong>${e(b.h)}.</strong> ${rhtml(b.r)}</p></blockquote>` : `<p>${rhtml(b.r)}</p>`;
    }
    fecha(); return out;
  }

  const exHtml = ex => !ex?.length ? '' : `<div class="ex"><h3>Exercícios de fixação</h3><p class="fonte">Escritos para esta apostila; não são questões da banca.</p>${ex.map((q, i) => q.e.split('\n').map((p, j) => `<p>${j ? '' : `<strong>${i + 1}.</strong> `}${rhtml(trechos(p))}</p>`).join('') + q.a.map((a, j) => `<p class="alt"><strong>${'ABCDE'[j]})</strong> ${rhtml(trechos(a))}</p>`).join('')).join('')}<h3>Respostas comentadas</h3>${ex.map((q, i) => `<p><strong>${i + 1}. Letra ${q.g}.</strong> ${rhtml(trechos(q.c))}</p>`).join('')}</div>`;
  async function epub(M) {
    const z = new JSZip(), id = 'urn:uuid:' + crypto.randomUUID();
    z.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
    z.file('META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/livro.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
    const pg = (t, c) => `<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="pt-BR" xml:lang="pt-BR"><head><title>${e(t)}</title><link rel="stylesheet" type="text/css" href="estilo.css"/></head><body>${c}</body></html>`;
    const caps = [];
    caps.push(['capa', 'Capa', `<div class="capa"><p>Apostila de estudos</p><h1>${e(M.cargo)}</h1><p>${e(M.orgao)}</p>${M.banca ? `<p>Banca: ${e(M.banca)}</p>` : ''}${M.dataProva ? `<p>Data da prova: ${e(M.dataProva)}</p>` : ''}</div>`]);
    M.partes.forEach((p, i) => caps.push(['parte' + (i + 1), p.nome, `<h1>${e(p.nome)}</h1>` + p.topicos.map((t, j) =>
      `<h2 id="t${j + 1}">${j + 1}. ${e(t.t)}</h2>${html(t.txt)}${exHtml(t.ex)}`).join(''), p.topicos.map(t => t.t)]));
    if (M.sim) {
      const qs = ordenar(M.sim), ps = t => t.split('\n').filter(Boolean).map(p => `<p>${e(p)}</p>`).join('');
      caps.push(['simulado', 'Simulado', '<h1>Simulado</h1>' + qs.map(q => (q.novaDisc ? `<h2>${e(q.disc)}</h2>` : '') +
        (q.abre ? `<div class="base"><p><strong>${q.abre > 1 ? `Texto para as questões ${q.num} a ${q.num + q.abre - 1}` : `Texto para a questão ${q.num}`}</strong></p>${ps(q.base)}</div>` : '') +
        `<div class="q"><h3 id="q${q.num}">Questão ${q.num}</h3><p class="fonte">${e(fonteQ(q))}</p>${ps(q.enunciado)}${q.alts.map((a, i) => `<p class="alt"><strong>${letra(q, i)})</strong> ${e(a)}</p>`).join('')}<p class="fonte"><a href="gabarito.xhtml#g${q.num}">Ver resposta</a></p></div>`).join('')]);
      caps.push(['gabarito', 'Gabarito e fontes', '<h1>Gabarito e fontes</h1>' + qs.map(q => `<p id="g${q.num}"><a href="simulado.xhtml#q${q.num}">${q.num}</a>: <strong>${e(q.gab || 'sem gabarito localizado')}</strong> <span class="fonte">${q.url ? `<a href="${e(q.url)}">${e(fonteQ(q))}</a>` : e(fonteQ(q))}</span></p>`).join('')]);
    }
    const cr = [...new Map(M.partes.flatMap(p => p.topicos.flatMap(t => t.links || [])).map(l => [l.url, l])).values()]; if (cr.length) caps.push(['creditos', 'Créditos dos textos', '<h1>Créditos dos textos</h1><p>Verbetes da Wikipédia seguem a licença CC BY-SA 4.0.</p>' + cr.map(l => `<p class="mat"><a href="${e(l.url)}">${e(l.titulo)}</a> (${e(l.fonte)})</p>`).join('')]);
    for (const [n, t, c] of caps) z.file(`OEBPS/${n}.xhtml`, pg(t, c));
    z.file('OEBPS/estilo.css', 'body{font-family:serif;line-height:1.5}h1,h2,h3{font-family:sans-serif;line-height:1.2}h1{color:#1f3fa8;border-bottom:3px solid #14213d;padding-bottom:.2em}h2{color:#1f3fa8;border-left:4px solid #14213d;padding-left:.5em}h3{color:#14213d}.capa{text-align:center;margin-top:20%}table{border-collapse:collapse;width:100%;font-size:.9em;margin:1em 0}th{background:#1f3fa8;color:#fff;text-align:left}th,td{padding:.4em .5em;border-bottom:1px solid #c5ccdc;vertical-align:top}.ex{margin:1.2em 0;padding:.2em 1em;border:1px solid #c5ccdc}.mat,.fonte{font-size:.85em}blockquote{margin:1em 0;padding:.4em 1em;background:#eaeff9;border-left:4px solid #1f3fa8}.base{font-size:.95em;margin:1em 0}.q{margin:1.6em 0}.alt{margin:.4em 0 .4em 1em}');
    z.file('OEBPS/sumario.xhtml', pg('Sumário', `<nav epub:type="toc" id="toc"><h1>Sumário</h1><ol>${caps.map(([n, t, , sub]) => `<li><a href="${n}.xhtml">${e(t)}</a>${sub?.length ? `<ol>${sub.map((s, j) => `<li><a href="${n}.xhtml#t${j + 1}">${e(s)}</a></li>`).join('')}</ol>` : ''}</li>`).join('')}</ol></nav>`));
    let ord = 0; z.file('OEBPS/toc.ncx', `<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${id}"/></head><docTitle><text>${e(M.cargo)}</text></docTitle><navMap>${caps.map(([n, t]) => `<navPoint id="n${++ord}" playOrder="${ord}"><navLabel><text>${e(t)}</text></navLabel><content src="${n}.xhtml"/></navPoint>`).join('')}</navMap></ncx>`);
    z.file('OEBPS/livro.opf', `<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="pt-BR"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">${id}</dc:identifier><dc:title>${e(M.titulo)}: ${e(M.cargo)}</dc:title><dc:language>pt-BR</dc:language><dc:creator>Do edital à apostila</dc:creator><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest><item id="nav" href="sumario.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/><item id="css" href="estilo.css" media-type="text/css"/>${caps.map(([n]) => `<item id="${n}" href="${n}.xhtml" media-type="application/xhtml+xml"/>`).join('')}</manifest><spine toc="ncx"><itemref idref="capa"/><itemref idref="nav"/>${caps.slice(1).map(([n]) => `<itemref idref="${n}"/>`).join('')}</spine></package>`);
    return z.generateAsync({ type: 'blob', mimeType: 'application/epub+zip', compression: 'DEFLATE' });
  }

  window.Saida = { pdf, epub, html, exHtml, ordenar, margens, letra, fonteQ };
})();
