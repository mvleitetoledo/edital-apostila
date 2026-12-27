// Textos de estudo sem IA: textos próprios do app, leis na página oficial e verbetes da Wikipédia com crédito.
window.Estudo = (() => {
  const { palavras } = Motor, espera = ms => new Promise(r => setTimeout(r, ms));
  const LIMITE = { resumo: 450, padrao: 1100, completa: 3500 }, WIKI = { resumo: 220, padrao: 550, completa: 1400 }, contaP = s => s.split(/\s+/).length;
  // ---------- textos do app ----------
  function proprios(topico, materia) {
    // norma de outro estado ou município não é explicada pelo texto da lei federal: esse trecho do tópico não conta
    if (/\b(estadual|municipal|distrital)\b/.test(palavras(topico))) topico = topico.split(/(?<=[a-zà-ÿ)\d]{3})[.;:]\s+/i).filter(x => !(/\b(estadual|municipal|distrital)\b/.test(palavras(x)) && /\blei\b|decreto|estatuto|constituicao/.test(palavras(x)))).join('. ');
    const p = palavras(topico), m = palavras(materia), achou = [];
    TEXTOS.forEach(([re, so, titulo, txt], k) => { if (so && !so.test(m)) return; const x = re.exec(p); if (x) achou.push({ k, i: x.index, titulo, txt }); });
    if (!achou.length && p) return secao(topico, m);
    return achou.sort((a, b) => a.i - b.i).slice(0, topico.length > 260 ? 4 : topico.length > 160 ? 3 : 2);
  }
  // Tópico sem texto próprio: procura a parte de um texto que trata dele, pelo subtítulo ou pelos termos em destaque
  let partesTexto = null;
  const inteiras = t => [...new Set(palavras(t).split(' ').filter(w => w.length > 3 && !FRACAS.has(w) && !COMUNS.has(w.slice(0, 7)) && !/^\d+$/.test(w)).map(w => w.replace(/(oes|aes)$/, 'ao').replace(/ais$/, 'al').replace(/s$/, '').replace(/[ao]$/, '').slice(0, 11)))];
  function secao(topico, m) {
    const q = inteiras(topico), nums = (topico.replace(/(\d)\.(\d{3})/g, '$1$2').match(/\d{3,}/g) || []); if (!q.length || q.length > 7) return []; const dm = inteiras(m);
    partesTexto ||= TEXTOS.flatMap(([, so, titulo, txt], k) => txt.split(/\n(?=## )/).map((s, i) => { const h = (s.match(/^## (.*)/) || [])[1] || ''; return { k, i, so, titulo, h, s, num: (titulo + s).replace(/(\d)\.(\d{3})/g, '$1$2'), termos: [h, ...[...s.matchAll(/\*\*(.+?)\*\*/g)].map(x => x[1])].map(inteiras).filter(x => x.length), cab: inteiras(h) }; }));
    let melhor = null;
    for (const x of partesTexto) {
      if (x.so && !x.so.test(m) || nums.some(n => !x.num.includes(n))) continue;
      if (/Editores de texto|Números|linguagem|linguística|Discurso|Intertext|histórico|[Vv]erba|Vozes|palavras|textos|Pontuação|Crase|Sintaxe|Pronomes|Coesão/.test(x.titulo) && !/portug|lingua|inform|matem|racioc/.test(m)) continue;
      if (q.length === 1 && !dm.some(w => inteiras(x.titulo).includes(w))) continue; // uma palavra só engana: precisa ser da mesma matéria
      const cobre = new Set(x.termos.filter(t => t.every(w => q.includes(w))).flat()), a = cobre.size / q.length; if (a < (q.length > 2 ? 0.7 : 1)) continue;
      const v = a + (x.cab.length && x.cab.every(w => q.includes(w)) ? 0.5 : 0); if (!melhor || v > melhor.v) melhor = { v, x };
    }
    if (!melhor) return []; const { x } = melhor; return [{ k: x.k + '.' + x.i, titulo: x.h || x.titulo, txt: x.s.replace(/^## .*\n+/, '') }];
  }
  // "Classificação", "Requisitos": sozinho não diz o assunto, que é o do tópico anterior
  const generico = t => !raizes(t).filter(w => !COMUNS.has(w)).length;
  // ---------- leis ----------
  const guardadas = {};
  function arrumaLei(doc) {
    doc.querySelectorAll('strike,s,del,script,style,[style*="line-through"]').forEach(x => x.remove());
    doc.querySelectorAll('br').forEach(x => x.replaceWith(' ')); doc.querySelectorAll('p,div,h1,h2,h3,h4,li,tr,center,blockquote').forEach(x => { x.prepend('\n'); x.append('\n'); });
    const ls = (doc.body?.textContent || '').replace(/\u00a0/g, ' ').split('\n\n').join('\n').split(/\n(?=\s*\n)|\n\s*\n/).map(l => l.replace(/\s+/g, ' ').trim())
      .map(l => l.replace(/\s*\((?:Reda[cç][aã]o dada|Inclu[ií]d[oa]|Vide|Vig[eê]ncia|Regulament|Revogad[oa]|Renumerad|Produ[cç][aã]o de efeito|Promulga|Acrescid|Express[aã]o|Texto compilado|Convertid)[^()]*(?:\([^()]*\)[^()]*)*\)/gi, '').replace(/^Art\. (\d+) o\b/, 'Art. $1º').replace(/§ (\d+) o\b/g, '§ $1º').replace(/\s+([.,;:])/g, '$1').trim()).filter(Boolean);
    const i = ls.findIndex(l => /^Art\. ?1[º°o.]/.test(l)); if (i < 0) return [];
    let ini = i; while (ini > 0 && ls[ini - 1].length < 140 && !/decreta|sanciono|fa[cç]o saber|resolve|promulg/i.test(ls[ini - 1]) && i - ini < 8) ini--;
    let f = ls.findIndex((l, k) => k > i && /^(Bras[ií]lia|Rio de Janeiro),\s*(em\s*)?\d|^Este texto n[aã]o substitui|ATO DAS DISPOSI[CÇ][OÕ]ES CONSTITUCIONAIS/i.test(l)); if (f < 0) f = ls.length;
    const secoes = [], cab = /^(PARTE|LIVRO|T[IÍ]TULO|CAP[IÍ]TULO|SE[CÇ][AÃ]O|SUBSE[CÇ][AÃ]O)\b/i; let pilha = {}, sec = null; const NIV = ['parte', 'livro', 'titulo', 'capitulo', 'secao', 'subsecao'];
    for (let k = ini; k < f; k++) {
      const l = ls[k];
      if (cab.test(l) && l.length < 160) {
        let n = l; while (ls[k + 1] && !cab.test(ls[k + 1]) && !/^(Art\.|§|[IVX]+ ?[-–])/.test(ls[k + 1]) && ls[k + 1].length < 140 && n.length < 200) n += ' ' + ls[++k];
        const v = NIV.indexOf(palavras(n).split(' ')[0]); for (const x of NIV.slice(v)) delete pilha[x]; pilha[NIV[v]] = n.replace(cab, '').replace(/^\s*([IVXLC]+(-[A-Z])?|[UÚ]NIC[OA])\b\s*[-–]?\s*/i, '').trim(); sec = null; continue;
      }
      if (!/[a-zà-ÿ]{2}/i.test(l)) continue; if (!sec) secoes.push(sec = { titulo: NIV.map(x => pilha[x]).filter(Boolean).at(-1) || '', caminho: NIV.map(x => pilha[x]).filter(Boolean).join(' '), ls: [] }); sec.ls.push(l);
    }
    return secoes;
  }
  const COMUNS = new Set('classificacao especies requisitos elementos caracteristicas principios finalidade objetivos evolucao historico historia tipos formas aspectos estrutura atributos duracao prorrogacao extincao regramento regime juridico juridica conceituacao definicao definicoes fundamentos natureza objeto importancia funcoes funcao noções nocoes basicas basicos teoria pratica legislacao validade alteracoes demais normas constitucional introducao direta indireta direto indireto qualitativo quantitativo qualitativa quantitativa'.split(' ').map(w => w.slice(0, 7)));
  const FRACAS = new Set('da de do das dos e em o a os as lei leis nº no na nos nas direito direitos geral gerais disposicoes disposicao conceito conceitos nocoes federal nacional publica publico publicos alteracoes para com sobre'.split(' '));
  const raizes = s => [...new Set(palavras(s).split(' ').filter(w => w.length > 3 && !FRACAS.has(w) && !/^\d+$/.test(w)).map(w => w.slice(0, 7)))];
  function trechoDaLei(secoes, topico, lim) {
    const arts = [...topico.matchAll(/\barts?\.?(?:igos?)?\s*(\d{1,4})(?:º)?(?:\s*(?:a|ao|até)\s*(\d{1,4}))?/gi)].map(m => [+m[1], +(m[2] || m[1])]), num = l => +(l.match(/^Art\. ?(\d+)/) || [])[1] || 0; let esc = [];
    if (arts.length) { let dentro = false; for (const s of secoes) { const ls = s.ls.filter(l => { const n = num(l); if (n) dentro = arts.some(([a, b]) => n >= a && n <= b); return dentro; }); if (ls.length) esc.push({ ...s, ls }); } }
    if (!esc.length) { const q = new Set(raizes(topico)), nt = secoes.map(s => { const a = raizes(s.titulo), b = raizes(s.caminho); return (a.length ? a.filter(x => q.has(x)).length / a.length : 0) + (b.length ? b.filter(x => q.has(x)).length / b.length / 2 : 0); }), mx = Math.max(...nt); if (mx >= 0.75) esc = secoes.filter((_, i) => nt[i] >= Math.max(0.75, mx * 0.7)); }
    const inteira = !esc.length; if (inteira) esc = secoes; const out = []; let n = 0, corte = false;
    fora: for (const s of esc) { if (s.titulo && esc.length > 1 || s.titulo && !inteira) out.push('## ' + s.titulo.charAt(0).toUpperCase() + (s.titulo === s.titulo.toUpperCase() ? s.titulo.slice(1).toLowerCase() : s.titulo.slice(1))); for (const l of s.ls) { if (n > lim && num(l) || n > lim * 1.6) { corte = true; break fora; } out.push(l.replace(/^(Art\. ?\d+(?:-[A-Z])?[º°.]?)/, '**$1**').replace(/^(\d{1,2})([.)])/, '$1 $2')); n += contaP(l); } }
    while (out.at(-1)?.startsWith('## ')) out.pop(); return { txt: out.join('\n\n'), corte, chave: esc.length === secoes.length ? 'tudo' : esc.map(s => s.titulo).join('|') + arts.join() };
  }
  async function lei(topico, materia, nivel, sinal) {
    const l = Catalogo.achar(topico, materia); if (!l || !/planalto\.gov\.br\/ccivil/.test(l.url)) return null;
    const u = l.url.replace(/#.*$/, ''); let s = guardadas[u]; if (!s) { s = arrumaLei(Rede.pagina(await Rede.pega(u, sinal))); guardadas[u] = s; }
    if (!s.length) return null; const r = trechoDaLei(s, topico, LIMITE[nivel]); if (contaP(r.txt) < 25) return null;
    return { txt: r.txt + `\n\n*Fonte: ${l.titulo}, texto oficial do Planalto consultado em ${new Date().toLocaleDateString('pt-BR')}.${r.corte ? ' Trecho: a norma completa está no endereço indicado.' : ''}*`, chave: u + r.chave, titulo: l.titulo, url: u, fonte: 'Planalto, texto oficial' };
  }
  // ---------- Wikipédia ----------
  const API = 'https://pt.wikipedia.org/w/api.php?format=json&formatversion=2&action=query&'; let paradaWiki = 0;
  async function api(q, sinal) { if (paradaWiki > 2) return null; await espera(350); try { const j = JSON.parse(Rede.texto(await Rede.pega(API + q, sinal))); paradaWiki = 0; return j.query || null; } catch (e) { if (e?.code === 'cancelled') throw e; paradaWiki++; return null; } }
  const limpaTopico = t => t.replace(/\([^)]*\)/g, ' ').replace(/\b(lei|decreto|resolu[cç][aã]o)\b[^,;.]*\d[^,;.]*/gi, ' ').replace(/\b(no[cç][oõ]es|conceitos?|defini[cç][oõ]es|fundamentos|princ[ií]pios|introdu[cç][aã]o|t[oó]picos|aspectos)\s+(b[aá]sic[oa]s?\s+|gerais\s+)?(d[aeo]s?|sobre|à)\s+/gi, ' ').replace(/^\W*(no[cç][oõ]es|conceitos?)\W+/i, '').replace(/\s+/g, ' ').trim();
  const partes = t => { const x = limpaTopico(t).split(/[:;,.]| e (?=[a-zà-ÿ]{5})/).map(s => s.trim()).filter(s => s.length > 3 && raizes(s).length); return [...new Set([x[0], limpaTopico(t).split(/[:;.]/)[0].trim(), x[1]].filter(Boolean))].slice(0, 3); };
  const serve = (titulo, busca, topico) => { const a = raizes(titulo.replace(/\([^)]*\)/g, '')), b = raizes(busca), q = new Set(raizes(topico)); return a.length && b.length && a.every(w => q.has(w)) && b.filter(w => a.includes(w)).length / b.length >= 0.6; };
  const paginaWiki = t => 'https://pt.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_'));
  async function verbete(topico, sinal) {
    for (const p of partes(topico)) { const q = await api('list=search&srlimit=5&srprop=&srsearch=' + encodeURIComponent(p.split(' ').slice(0, 9).join(' ')), sinal), r = (q?.search || []).find(x => serve(x.title, p, topico) && !/desambigua/i.test(x.title)); if (r) return r.title; } return null;
  }
  async function wiki(topico, nivel, sinal) {
    const t = await verbete(topico, sinal); if (!t) return null; const q = await api('prop=extracts%7Cpageprops&explaintext=1&redirects=1&titles=' + encodeURIComponent(t), sinal), pg = q?.pages?.[0]; if (!pg?.extract || pg.pageprops?.disambiguation != null) return null;
    const x = pg.extract.replace(/\n=+ *(Ver também|Refer[eê]ncias|Bibliografia|Liga[cç][oõ]es externas|Notas|Leitura adicional|Fontes)[^\n]*=+[\s\S]*$/i, '').split('\n').map(l => l.trim()).filter(l => l && !/^\{|\\displaystyle/.test(l)); let n = 0, corte = false; const out = [];
    for (const l of x) { const h = l.match(/^=+\s*(.*?)\s*=+$/); if (n >= WIKI[nivel]) { corte = true; break; } out.push(h ? '## ' + h[1] : l.replace(/^([#>*-]|\d{1,2}[.)])/, ' $1')); if (!h) n += contaP(l); } while (out.at(-1)?.startsWith('## ')) out.pop(); if (n < 60) return null;
    return { txt: out.join('\n\n') + `\n\n*Fonte: Wikipédia, verbete "${pg.title}", escrito por seus colaboradores e publicado sob a licença CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0). ${corte ? 'Trecho do verbete' : 'Verbete'} sem imagens, tabelas nem notas.*`, chave: 'wiki:' + pg.title, titulo: pg.title, url: paginaWiki(pg.title), fonte: 'Wikipédia' };
  }
  return { proprios, generico, lei, wiki, verbete, paginaWiki, arrumaLei, trechoDaLei, recomeca: () => { paradaWiki = 0; }, wikiParada: () => paradaWiki > 2 };
})();
