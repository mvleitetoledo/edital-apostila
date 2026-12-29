// Funções puras: leitura de texto, seleção de trechos, conferência de questões e links.
(() => {
  const limpa = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const palavras = s => limpa(s).replace(/[^a-z0-9]+/g, ' ').trim();
  const bytes = s => new TextEncoder().encode(s).length;

  function pedacos(txt, tam = 3500) {
    const out = []; let i = 0;
    while (i < txt.length) { let f = Math.min(txt.length, i + tam); if (f < txt.length) { const q = txt.lastIndexOf('\n', f); if (q > i + tam / 2) f = q; } out.push(txt.slice(i, f)); i = f; }
    return out;
  }
  // Edital grande demais para uma leitura só: fica com os trechos que interessam, na ordem original
  function trechosUteis(txt, chaves, maxBytes, aPartirDe) {
    if (bytes(txt) <= maxBytes) return { txt, cortado: false };
    const ps = pedacos(txt), ks = chaves.map(palavras).filter(k => k.length > 2);
    let anexo = -1;
    if (aPartirDe) ps.forEach((p, i) => { if (anexo < 0 && i > ps.length * 0.15 && aPartirDe.test(p)) anexo = i; });
    const nota = ps.map((p, i) => { const n = ' ' + palavras(p) + ' '; return ks.reduce((s, k) => s + Math.min(4, n.split(k).length - 1), 0) + (i < 3 ? 30 : 0) + (anexo >= 0 && i >= anexo ? 6 : 0); });
    let resta = maxBytes; const fica = new Set();
    for (const i of nota.map((_, i) => i).sort((a, b) => nota[b] - nota[a] || a - b)) { const b = bytes(ps[i]) + 8; if (b <= resta) { fica.add(i); resta -= b; } }
    return { txt: ps.map((p, i) => fica.has(i) ? p : (fica.has(i - 1) ? '\n[...]\n' : '')).join(''), cortado: true };
  }

  // JSON tolerante: aproveita respostas cortadas no meio, fechando o que ficou aberto
  function lerJSON(t) {
    t = String(t); const a = t.search(/[{[]/); if (a < 0) throw { code: 'invalid_json' };
    t = t.slice(a);
    const tenta = s => { try { return { v: JSON.parse(s) }; } catch { return null; } };
    const fimOk = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']'));
    const r = tenta(t.slice(0, fimOk + 1)); if (r) return { valor: r.v, cortado: false };
    let pilha = [], str = false, esc = false; const cortes = [];
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
      if (c === '"') str = true;
      else if (c === '{' || c === '[') pilha.push(c === '{' ? '}' : ']');
      else if (c === '}' || c === ']') { pilha.pop(); cortes.push([i + 1, pilha.slice().reverse().join('')]); }
    }
    for (const [i, f] of cortes.reverse().slice(0, 40)) { const x = tenta(t.slice(0, i) + f); if (x) return { valor: x.v, cortado: true }; }
    throw { code: 'invalid_json' };
  }

  // Texto normalizado com o caminho de volta para a posição original
  function indice(txt) {
    let n = ''; const pos = [];
    for (let i = 0; i < txt.length; i++) {
      const c = limpa(txt[i]);
      for (const ch of c) if (/[a-z0-9]/.test(ch)) { n += ch; pos.push(i); }
    }
    return { n, pos, txt };
  }
  const cola = s => limpa(s).replace(/[^a-z0-9]/g, '');
  function recorta(ix, ini, fim) {
    const a = cola(ini), b = cola(fim); if (a.length < 8 || b.length < 8) return null;
    const i = ix.n.indexOf(a); if (i < 0) return null;
    const j = ix.n.indexOf(b, i); if (j < 0) return null;
    const x = ix.pos[i]; let y = ix.pos[j + b.length - 1] + 1; if (y - x > 9000) return null;
    while (y < ix.txt.length && /[.!?)"”’»\]]/.test(ix.txt[y])) y++;
    return ix.txt.slice(x, y);
  }
  // Fração do trecho que aparece, em sequência, no texto de origem
  function presente(ix, trecho) {
    const t = cola(trecho); if (!t) return 0; if (t.length < 24) return ix.n.includes(t) ? 1 : 0;
    let ok = 0, tot = 0; for (let i = 0; i + 12 <= t.length; i += 6) { tot++; if (ix.n.includes(t.slice(i, i + 12))) ok++; }
    return ok / tot;
  }
  // Tira marcação e junta linhas quebradas pelo PDF
  function fluir(s) {
    const ls = String(s ?? '').replace(/<\/?[a-z][^>]*>/gi, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/ \| /g, ' ').replace(/^#{1,6}\s+/gm, '').replace(/\*\*|__/g, '').replace(/(^|\s)[*_](?=\S)|(\S)[*_](?=\s|$|[.,;:])/g, '$1$2').split('\n').map(l => l.trim());
    const out = []; let a = '';
    for (const l of ls) {
      if (/^-{3,}$/.test(l)) continue;
      if (!l) { if (a) out.push(a); a = ''; continue; }
      if (/^((I{1,3}|IV|VI{0,3}|IX|X)\s*[.)\-–]|\(\s*\)|[-•]\s)/.test(l)) { if (a) out.push(a); a = l; continue; }
      a = !a ? l : /[a-zà-ú]-$/i.test(a) && /^[a-zà-ú]/.test(l) ? a.slice(0, -1) + l : a + ' ' + l;
    }
    if (a) out.push(a);
    // parágrafo partido por quebra de página: junta se o anterior não terminou a frase
    return out.reduce((r, p) => { if (r.length && /[a-zà-ú,;]$/i.test(r.at(-1)) && /^[a-zà-ú]/.test(p)) r[r.length - 1] += ' ' + p; else r.push(p); return r; }, []).join('\n');
  }

  function temBanca(txt, nomes) {
    const n = ' ' + palavras(txt) + ' ';
    return nomes.map(palavras).filter(x => x.length > 2).some(x => n.includes(' ' + x + ' '));
  }

  // Tira cabeçalhos e rodapés: só linhas do topo ou do pé que se repetem em várias páginas (\f separa as páginas)
  function semRepetidas(txt) {
    const ps = txt.split('\f').map(p => p.split('\n')), k = l => limpa(l).replace(/[\d|*#_\s]+/g, ''), n = {};
    const borda = ls => { const c = ls.map((l, i) => l.trim() ? i : -1).filter(i => i >= 0); return [...new Set([...c.slice(0, 3), ...c.slice(-3)])].filter(i => ls[i].length < 110 && !/quest[aã]o|corret|gabarito|^\s*\(?[A-E]\s*[).]|^\s*\d+\s*[.)]/i.test(ls[i])); };
    const todas = {}; for (const ls of ps) for (const x of new Set(ls.map(k))) todas[x] = (todas[x] || 0) + 1;
    if (ps.length > 3) for (const ls of ps) for (const x of new Set(borda(ls).map(i => k(ls[i])))) n[x] = (n[x] || 0) + 1;
    return ps.map(ls => { const b = new Set(borda(ls)); return ls.filter((l, i) => !(b.has(i) && n[k(l)] >= 3) && !(todas[k(l)] >= Math.max(4, ps.length * 0.45) && k(l).length > 7 && l.length < 110) && !/^\s*[oa]\s*$/.test(l)).join('\n'); }).join('\n');
  }
  // Uma questão por linha: uma linha com defeito, ou uma resposta cortada, não derruba as outras
  function lerLinhas(t) {
    const out = [];
    for (const l of String(t).split('\n')) { const a = l.indexOf('{'), b = l.lastIndexOf('}'); if (a < 0 || b < a) continue; try { out.push(JSON.parse(l.slice(a, b + 1))); } catch { } }
    return out;
  }
  // Gabarito em tabela ("12 | C", "12: C"): só vale se cada número aparece uma vez
  function mapaGabarito(txt) {
    const m = {}; let n = 0;
    for (const x of String(txt).matchAll(/(?:^|[\s|])0*(\d{1,3})\s*[|:.\-–)]?\s*\|?\s*([A-E]|X|Anulad[ao])(?=\s|\||$|[;,.])/g)) { if (m[x[1]] && m[x[1]] !== x[2]) return null; if (!m[x[1]]) n++; m[x[1]] = x[2]; }
    return n >= 10 ? m : null;
  }
  const lerPos = (ix, trecho, de = 0) => { const a = cola(trecho); return a.length < 6 ? -1 : ix.n.indexOf(a, de); };
  // Recorta a questão direto do texto da prova: o enunciado e cada alternativa saem do original
  function recortaQuestao(ix, ini, fim, ce) {
    const i = lerPos(ix, ini); if (i < 0) return null;
    const a = ix.pos[i]; let jan = ix.txt.slice(a, a + 7000), corte = -1;
    const f = cola(fim), j = f.length >= 4 ? ix.n.indexOf(f, i) : -1; let b = j >= 0 ? ix.pos[j + f.length - 1] + 1 - a : -1;
    if (ce) { if (b < 0 || b > 2500) return null; b += jan.slice(b).match(/^\s?%/)?.[0].length || 0; while (/[.!?)"”’»]/.test(jan[b] || '')) b++; return { enunciado: jan.slice(0, b), alts: [] }; }
    let marcas = []; const acha = letras => { marcas = []; let de = 0; for (const L of letras) {
      const emLinha = new RegExp('(^|\\n)[\\s>*_-]*\\(?' + L + '\\s*[).\\]–-]\\**\\s*', 'g'), solto = new RegExp('(^|\\s)\\(?' + L + '\\)\\s*', 'g');
      emLinha.lastIndex = solto.lastIndex = de; let m = emLinha.exec(jan); if (!m || (marcas.length && m.index - de > 1500)) m = solto.exec(jan) || m; if (!m) break;
      marcas.push([m.index, m.index + m[0].length]); de = m.index + m[0].length;
    } };
    acha('ABCDE'); if (marcas.length < 3) acha('abcde');
    if (marcas.length < 3) { // letra solta no começo da linha, sem parêntese ("A  texto"): parte da letra B, porque "A" também começa frase
      const x = L => [...jan.matchAll(new RegExp('(^|\\n)[ \\t]*' + L + '[ \\t]+(?=\\S)', 'g'))], bs = x('B')[0], as = bs && x('A').filter(m => m.index < bs.index).at(-1);
      if (as) { marcas = [as, bs]; for (const L of 'CDE') { const m = x(L).find(m => m.index > marcas.at(-1).index && m.index - marcas.at(-1).index < 1500); if (!m) break; marcas.push(m); } marcas = marcas.map(m => [m.index, m.index + m[0].length]); }
    }
    if (marcas.length < 3) return null;
    const ult = marcas.at(-1)[1];
    if (b <= ult || b > ult + 1500) { const r = jan.slice(ult), x = r.search(/\n\s*\n|\n\s*(\*\*)?\d{1,3}\s*(\||\.|\))|\n\W*(quest[aã]o|aten[cç][aã]o)\b/i); b = ult + (x < 0 ? Math.min(r.length, 400) : x); }
    while (/[.!?)"”’»%]/.test(jan[b] || '')) b++;
    const seg = jan.slice(ult + 1, b).search(/\n\W*(aten[cç][aã]o\s*:|conhecimentos\s+(gerais|espec|b[aá]s)|l[ií]ngua portuguesa\b|instru[cç][aã]o\s*:)/i); if (seg > 0) b = ult + 1 + seg;
    const alts = marcas.map((m, k) => jan.slice(m[1], k + 1 < marcas.length ? marcas[k + 1][0] : b)), enunciado = jan.slice(0, marcas[0][0]);
    if (enunciado.length > 4500 || /(^|\n)\W*quest[aã]o\s*\d+/i.test(enunciado.slice(20))) return null;
    return { enunciado, alts };
  }
  // o PDF perde o "º" pequeno: "Lei n 13.709", "2 parágrafo"
  const ordinais = s => s.replace(/\b([Nn]) (?=\d{1,3}[./]\d|\d{2,4}\/\d)/g, '$1º ').replace(/\b(\d{1,2}) (?=par[aá]grafos?\b)/g, '$1º ').replace(/\b(\d{1,2}) (?=estrofes?\b)/g, '$1ª ');
  // linhas: [{tb, ini, fim}] para textos-base e [{n, d, t, ...}] para questões
  function montar(linhas, textoProva, discs, ctx) {
    const ix = indice(textoProva), bases = {}, boas = [], fora = { figura: 0, anulada: 0, naoConfere: 0, semTexto: 0 }, mapa = ctx.mapa || mapaGabarito(ctx.gab || '');
    for (const t of linhas) if (t.tb != null) { if (t.texto && presente(ix, t.texto) > 0.9) { bases[t.tb] = fluir(t.texto); continue; } const r = recorta(ix, t.ini, t.fim); if (r) bases[t.tb] = fluir(r); }
    for (const q of linhas) {
      if (q.n == null) continue; const d = discs[q.d], top = d?.topicos[q.t]; if (!top) continue;
      if (q.anulada) { fora.anulada++; continue; } if (q.figura) { fora.figura++; continue; }
      const r = recortaQuestao(ix, q.ini, q.fim, ctx.ce); if (!r) { fora.naoConfere++; continue; }
      const enun = (ctx.ce && q.comando && presente(ix, q.comando) > 0.85 ? fluir(q.comando) + '\n' : '') + fluir(r.enunciado.replace(/^\s*\(correta:?\s*[A-E]\)\s*/i, ''));
      const alts = ctx.ce ? ['Certo', 'Errado'] : r.alts.map(a => fluir(a.replace(/^\s*\|\s*/, '')).replace(/\n/g, ' ').replace(/\s*\|\s*$/, '')).filter(Boolean);
      if (!enun || (!ctx.ce && alts.length < 3)) { fora.naoConfere++; continue; }
      // recorte com sinal de defeito não entra: alternativa dentro de outra, última alternativa comprida demais ou aspas que só fecham
      if (!ctx.ce) { const tam = alts.map(a => a.length), ult = tam.at(-1), maior = Math.max(...tam.slice(0, -1)); if (alts.some(a => /(^|\s)\(?[A-Ea-e]\)\s/.test(a)) || (ult > 220 && ult > maior * 2.5) || /^[^“"]*”/.test(enun)) { fora.naoConfere++; continue; } }
      if (/\bfiguras? (?:\d|abaixo|acima|a seguir|seguinte)|\b(?:mapa|gr[aá]fico|tirinha|charge|cartum|tabela|imagem|quadro) (?:abaixo|acima|a seguir|seguinte|anterior)|demarcad/i.test(enun)) { fora.figura++; continue; }
      if (/sublinhad|grifad|em destaque|em negrito/i.test(enun) && !/["“‘']/.test(enun)) { fora.figura++; continue; }
      const base = q.tx != null ? bases[q.tx] || '' : '';
      if (!base && (q.tx != null || /\b(o|do|no|ao|pelo|deste|desse)\s+texto\b|texto (acima|anterior|precedente|a seguir|seguinte)|\d\s*[ºo°]\s*par[aá]grafo|\(\s*\d+\s*[ºo°]?\s*§|\bl\. ?\d+|\blinhas? \d/i.test(enun))) { fora.semTexto++; continue; }
      let gab = String(mapa?.[String(+q.n)] || q.gab || '').trim().toUpperCase(); if (gab === 'X' || /^ANUL/.test(gab)) { fora.anulada++; continue; }
      gab = gab[0] || ''; if (!(ctx.ce ? 'CE' : 'ABCDE'.slice(0, alts.length)).includes(gab)) gab = '';
      boas.push({ disc: d.nome, di: d.di, topico: top.t, base: ordinais(base), enunciado: ordinais(enun), alts: alts.map(ordinais), ce: ctx.ce, gab, nOrig: String(q.n), fonte: ctx.fonte, url: ctx.url, ch: cola(enun).slice(0, 160) + cola(alts[0] + (ctx.ce ? '' : alts[1])).slice(0, 80) });
    }
    return { boas, fora };
  }

  // Reparte as questões da prova entre as matérias escolhidas, na proporção do edital
  function repartir(total, pesos) {
    const s = pesos.reduce((a, b) => a + b, 0); if (!s) return pesos.map(() => 0);
    const ex = pesos.map(p => p / s * total), r = ex.map(Math.floor); let f = total - r.reduce((a, b) => a + b, 0);
    ex.map((x, i) => [x - r[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (f-- > 0) r[i]++; });
    return r;
  }

  const LIVRES = ['khanacademy.org', 'wikipedia.org', 'wikibooks.org', 'wikisource.org', 'scielo.br', 'scielo.org', 'obmep.org.br', 'impa.br', 'embrapa.br', 'fiocruz.br', 'brasilescola.uol.com.br', 'mundoeducacao.uol.com.br', 'todamateria.com.br', 'infoescola.com', 'normaculta.com.br', 'ciberduvidas.iscte-iul.pt', 'senac.br', 'senai.br', 'sebrae.com.br', 'microsoft.com', 'cert.br', 'unb.br', 'usp.br', 'unicamp.br', 'unesp.br', 'fgv.br', 'libreoffice.org', 'who.int', 'paho.org', 'fao.org', 'un.org', 'unesco.org', 'cfp.org.br', 'atosoficiais.com.br', 'cfa.org.br', 'cfc.org.br', 'confea.org.br', 'cfess.org.br', 'cfm.org.br', 'politize.com.br', 'gcfglobal.org', 'support.google.com', 'support.mozilla.org'];
  function hostDe(u) { try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.hostname.toLowerCase() : ''; } catch { return ''; } }
  function confiavel(u) {
    const h = hostDe(u); if (!h) return false;
    return /\.(gov|jus|leg|mil|edu|mp|def|tc)\.br$/.test('.' + h) || /(^|\.)(uf[a-z]{1,4}|if[a-z]{1,8}|ue[a-z]{1,4}|puc[a-z]*)\.br$/.test(h) || LIVRES.some(d => h === d || h.endsWith('.' + d));
  }
  const chaveURL = u => { try { const x = new URL(u); return (x.hostname.replace(/^www\./, '') + decodeURIComponent(x.pathname).replace(/\/+$/, '') + x.search).toLowerCase(); } catch { return ''; } };

  function notaProva(r, siglas, cargo, extra) {
    const u = limpa(r.url), t = palavras(r.title + ' ' + r.url + ' ' + (r.description || '')); let n = 0;
    if (/gabarito[^/]*\.pdf/.test(u) && !/prova/.test(u)) return -9;
    if (/youtube|instagram|facebook|scribd|passeidireto|docsity|studocu/.test(u)) return -9;
    if (/\b(contrat\w*|manual|matriz|curricular\w*|e ?book|regulamento|portaria|licitacao|termo de referencia|plano de ensino|apostila)\b/.test(palavras(r.title + ' ' + r.url)) || !/prova|caderno|questoes|objetiva/.test(t + u)) return -9;
    if (/edital|cronograma|retificacao|comunicado|resultado|classificacao|homologacao/.test(palavras(r.title + ' ' + u.split('/').pop()))) n -= 6;
    if (/\.pdf/.test(u)) n += 3; else n -= 3;
    if (/prova|caderno/.test(u)) n += 3; if (/caderno|questoes|cartao de respostas/.test(t)) n += 2;
    if (siglas.some(s => u.includes(cola(s)) || u.includes(limpa(s).replace(/\s+/g, '-')))) n += 4; else if (temBanca(t, siglas)) n += 2;
    for (const w of palavras(cargo).split(' ')) if (w.length > 4 && t.includes(w)) n += 1.5;
    const ano = Math.max(0, ...(t.match(/\b20[012]\d\b/g) || []).map(Number)); if (ano) n += Math.max(0, (ano - 2015) * 0.2);
    return n + (extra || 0);
  }

  window.Motor = { limpa, palavras, bytes, trechosUteis, lerJSON, indice, presente, fluir, temBanca, montar, lerLinhas, semRepetidas, mapaGabarito, repartir, confiavel, chaveURL, hostDe, notaProva };
})();
