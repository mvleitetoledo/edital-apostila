(() => {
  const { palavras, trechosUteis, lerJSON, temBanca, montar, lerLinhas, semRepetidas, repartir, confiavel, chaveURL, hostDe, notaProva } = Motor;
  const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lk = (u, t) => /^https?:\/\//.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t);
  const PASSOS = [['edital', 'Edital'], ['cargo', 'Cargo'], ['conteudo', 'Conteúdo'], ['simulado', 'Simulado'], ['apostila', 'Apostila']];
  const CFG = { papel: 'a4', enc: 'espiral', face: 'duplex', corpo: 11, textos: true, nivel: 'padrao' };
  const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
  let S = null, passo = 'edital', job = null, erro = {}, salvos = null, pronto = null, folha = 1, pdfDoc = null;
  let sample = null, mcp = null, downloads = null, base = null, buscaWeb = false, marcadas = {};
  // Fora do Claude o app funciona inteiro no aparelho, por regras. Dentro dele, dá para experimentar esse modo.
  const NO_CLAUDE = !!window.claude?.use; let semIA = !NO_CLAUDE;
  const sozinho = () => semIA || !NO_CLAUDE;

  // ---------- log ----------
  // Registra etapas, tempos, tamanhos e códigos de erro. Nunca guarda o texto do edital, das provas ou das respostas.
  const VERSAO = '1.5 (31/12/2026)', LOG = []; let logAntes = [], tLog, logPronto = false;
  const corta = (x, n = 300) => String(x ?? '').replace(/\s+/g, ' ').slice(0, n);
  function log(tipo, txt, d = {}) {
    const l = { em: Date.now(), tipo, txt: corta(txt) }; for (const k in d) if (d[k] != null && d[k] !== '') l[k] = typeof d[k] === 'number' ? d[k] : corta(d[k], 400);
    LOG.push(l); if (LOG.length > 500) LOG.shift(); clearTimeout(tLog); tLog = setTimeout(gravaLog, tipo === 'erro' ? 100 : 1500); if ($('#log')?.open) desenhaLog();
  }
  const detalhe = e => ({ codigo: e?.code || e?.name || 'desconhecido', msg: e?.message || (typeof e === 'string' ? e : ''), resposta: (e?.result?.content || []).map(c => c.text || '').join(' ') });
  const todoLog = () => [...logAntes, ...LOG].slice(-500);
  async function gravaLog() { if (!base || !logPronto) return; let l = todoLog(), t = JSON.stringify(l); while (t.length > 90000) { l = l.slice(Math.ceil(l.length / 5)); t = JSON.stringify(l); } try { await base.doc('log').set({ s: t, em: Date.now() }); } catch (e) { console.error('log', e?.code); } }
  const linhaLog = l => { const { em, tipo, txt, ...d } = l; return `${new Date(em).toLocaleString('pt-BR')}  ${tipo.toUpperCase()}  ${txt}${Object.entries(d).map(([k, v]) => `  ${k}=${v}`).join('')}`; };
  const textoLog = () => `Do edital à apostila, versão ${VERSAO}\nGerado em ${new Date().toLocaleString('pt-BR')}\n\n` + todoLog().map(linhaLog).join('\n');
  let soErros = false, logAviso = '';
  function desenhaLog() {
    const ls = todoLog().filter(l => !soErros || l.tipo === 'erro').reverse(), ne = todoLog().filter(l => l.tipo === 'erro').length;
    $('#log').innerHTML = `<div class="acoes" style="justify-content:space-between"><h2 id="log-t">Log do app</h2><button class="b s" data-a="fechalog">Fechar</button></div>
      <p class="sub">Versão ${VERSAO}. Mostra o que o app fez, quanto demorou e o código de cada erro. Não guarda o texto do edital nem das provas.</p>
      <div class="acoes"><button class="b" data-a="copialog">Copiar log</button>${downloads ? '<button class="b s" data-a="baixalog">Baixar log</button>' : ''}<button class="b t" data-a="filtralog" aria-pressed="${soErros}">${soErros ? 'Mostrar tudo' : `Só erros (${ne})`}</button><button class="b t" data-a="limpalog">Limpar</button></div>
      ${logAviso ? `<p class="aviso" role="status">${esc(logAviso)}</p>` : ''}
      <ol class="log">${ls.slice(0, 300).map(l => { const { em, tipo, txt, ...d } = l; return `<li class="${esc(tipo)}"><small>${esc(new Date(em).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }))} · ${esc(tipo)}</small><b>${esc(txt)}</b>${Object.keys(d).length ? `<span>${Object.entries(d).map(([k, v]) => `${esc(k)}: ${esc(v)}`).join(' · ')}</span>` : ''}</li>`; }).join('') || '<li>Nada registrado ainda.</li>'}</ol>`;
  }
  addEventListener('error', e => log('erro', 'Erro no código do app', { ...detalhe(e.error || e.message), onde: `${String(e.filename || '').split('/').pop()}:${e.lineno || ''}` }));
  addEventListener('unhandledrejection', e => log('erro', 'Falha não tratada', detalhe(e.reason)));
  log('app', 'App aberto', { versao: VERSAO, tela: `${innerWidth}x${innerHeight}`, aparelho: navigator.userAgent });

  // ---------- serviços ----------
  const capa = (n, ms = 65000) => Promise.race([Promise.resolve(window.claude?.use?.(n)).catch(() => null), new Promise(r => setTimeout(r, ms, null))]);
  const servSample = capa('sample').then(async s => { sample = s; const l = s && await s.limits().catch(() => null); buscaWeb = !!l?.webSearch; log(s ? 'app' : NO_CLAUDE ? 'erro' : 'app', s ? 'Claude disponível' : NO_CLAUDE ? 'Claude não disponível nesta tela' : 'Modo sem IA: tudo é feito no aparelho', { busca: buscaWeb ? 'sim' : 'não', imagens: l?.images ? 'sim' : 'não' }); return s; });
  const servMcp = capa('mcp').then(m => { mcp = m; (m || NO_CLAUDE) && log(m ? 'app' : 'erro', m ? 'Conectores disponíveis' : 'Conectores não disponíveis nesta tela'); return m; });
  // No aplicativo de Android, o próprio aparelho pergunta onde salvar
  const mandaArquivo = async (filename, data) => {
    const b = data instanceof Blob ? data : new Blob([data]), u = new Uint8Array(await b.arrayBuffer()), P = 393216; Android.comeca(filename, b.type || (filename.endsWith('.epub') ? 'application/epub+zip' : 'application/octet-stream'));
    for (let i = 0; i < u.length; i += P) { let t = ''; for (let j = i; j < Math.min(i + P, u.length); j += 32768) t += String.fromCharCode.apply(null, u.subarray(j, Math.min(j + 32768, i + P))); Android.parte(btoa(t)); }
  };
  const noAndroid = async ({ filename, data }) => {
    await mandaArquivo(filename, data); const ok = new Promise(f => { window.arquivoSalvo = f; }); Android.salva(); const x = await ok; if (x !== 'ok') throw { code: x === 'cancelado' ? 'declined' : 'erro' };
  };
  const baixaDireto = { save: window.Android ? noAndroid : async ({ filename, data }) => { const a = document.createElement('a'), u = URL.createObjectURL(data instanceof Blob ? data : new Blob([data])); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); } };
  capa('downloads').then(d => { downloads = d || (NO_CLAUDE ? null : baixaDireto); if (passo === 'apostila') desenha(); });
  const servDb = Promise.all([capa('db'), capa('user')]).then(async ([db, user]) => {
    const id = db && user && await user.id().catch(() => null); if (id) base = db.collection('data/users/' + id); else if (!NO_CLAUDE) base = await Local().catch(() => null);
    if (base) { try { const x = await base.doc('log').get(); logAntes = x.exists === false ? [] : JSON.parse(x.data()?.s || '[]'); } catch { } logPronto = true; gravaLog(); } else log('erro', 'Armazenamento não disponível: os estudos não serão salvos');
    return base;
  }).catch(() => null);

  const ERROS = {
    not_granted: 'O app precisa da sua permissão para usar o Claude. Recarregue a página e toque em permitir.',
    sampling_disabled: 'O Claude não está disponível nesta conta.', rate_limited: 'O limite de uso do Claude foi atingido por agora. Espere um pouco e tente de novo; o que já foi feito está guardado.',
    session_expired: 'Sua sessão expirou. Entre de novo no Claude.', invalid_json: 'A leitura veio incompleta. Tente de novo.', sem_claude: 'O Claude não respondeu nesta tela. Recarregue a página ou use o modo sem IA, na etapa Edital.',
    needs_reauth: 'O conector Firecrawl pediu novo login. Reconecte em Configurações, Conectores.', server_not_connected: 'O conector Firecrawl não está ligado. Ligue em Configurações, Conectores, ou envie o arquivo em PDF.',
    not_in_manifest: 'O uso do Firecrawl não foi permitido neste app.', response_too_large: 'O arquivo desse link é grande demais para ler por aqui. Baixe o PDF e envie o arquivo.', refused: 'O Claude não pôde responder a este pedido.', prompt_too_large: 'O texto é grande demais para uma leitura só.'
  };
  Object.assign(ERROS, {
    upstream_error: 'A resposta demorou demais ou a conexão caiu. O que já foi feito está guardado: tente de novo.', empty_completion: 'O Claude não devolveu texto nesta leitura. Tente de novo.', invalid_request: 'O Claude recusou este pedido de leitura.',
    tool_error: 'O Firecrawl respondeu com erro. Confira se ainda há créditos na sua conta do Firecrawl e tente de novo.', server_unavailable: 'O Firecrawl está fora do ar por agora. Tente de novo em alguns minutos.', server_not_found: 'O conector Firecrawl não foi encontrado. Reconecte em Configurações, Conectores.',
    selection_required: 'Há mais de um conector Firecrawl na sua conta. Escolha um deles quando o Claude perguntar e tente de novo.', approval_required: 'O uso do Firecrawl precisa da sua aprovação. Toque em permitir quando o Claude perguntar.', consent_required: 'O uso do Firecrawl precisa da sua permissão. Toque em permitir quando o Claude perguntar.',
    blocked_by_policy: 'O Firecrawl está bloqueado para este app nas configurações da sua conta.', held_export: 'O Firecrawl não pode ser usado por este app nesta conta.', web_search_unavailable: 'A busca na internet do Claude não está disponível nesta conta.'
  });
  const cod = e => String(e?.code || e?.name || 'desconhecido').slice(0, 40);
  const diz = e => (e?.aviso ? e.message : (ERROS[e?.code] || 'Algo falhou no caminho. Tente de novo.') + ` (código: ${cod(e)})`);
  const falha = m => Object.assign(new Error(m), { aviso: true });

  function carrega(src) { if (window.LIBS) return LIBS(src); return carrega[src] ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = CDN + src; s.onload = ok; s.onerror = () => { delete carrega[src]; no(falha('Não foi possível carregar uma parte do app. Confira a internet e tente de novo.')); }; document.head.append(s); }); }
  const libPdf = async () => { await carrega('pdf.js/3.11.174/pdf.min.js'); await carrega('pdf.js/3.11.174/pdf.worker.min.js'); return window.pdfjsLib; };

  async function pergunta(txt, o = {}) {
    await servSample; if (!sample) throw { code: 'sem_claude' };
    const { rotulo, parcial, ...op } = o; if (op.webSearch && !buscaWeb) delete op.webSearch;
    const t0 = Date.now(), nome = rotulo || (op.images ? 'Reconhecendo páginas' : txt.slice(0, 60)), seg = () => +((Date.now() - t0) / 1000).toFixed(1); log('claude', 'Pedido: ' + nome, { enviado: txt.length, busca: op.webSearch ? 'sim' : null, imagens: op.images?.length });
    try { const r = await sample(txt, { signal: job?.ctl.signal, ...op, onText: ({ text }) => rotulo && status(`${rotulo} (${(text.length / 1000).toFixed(1).replace('.', ',')} mil caracteres)`) }); log(r.truncated ? 'erro' : 'claude', (r.truncated ? 'Resposta cortada: ' : 'Resposta: ') + nome, { segundos: seg(), recebido: r.text.length }); return r; }
    catch (e) { log(e?.code === 'cancelled' ? 'claude' : 'erro', 'Claude falhou: ' + nome, { ...detalhe(e), motivo: e?.reason, segundos: seg(), enviado: txt.length, recebido: e?.text?.length || 0 }); if (parcial && e?.text && e.code !== 'cancelled') return { text: e.text, truncated: true, falha: e.code }; throw e; }
  }
  async function perguntaJSON(txt, o) { const r = await pergunta(txt + '\n\nResponda somente com o JSON, sem comentários.', o); const j = lerJSON(r.text); return { v: j.valor, cortado: j.cortado || r.truncated, sources: r.sources || [] }; }

  const deB64 = b => new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0)));
  async function chamaFc(tool, args, signal) {
    const t0 = Date.now(), nome = `${tool.replace('firecrawl_', '')} ${args.formats?.[0] || ''}: ${args.query || args.url}`, seg = () => +((Date.now() - t0) / 1000).toFixed(1);
    try { const r = await mcp.callTool('Firecrawl', tool, args, { signal }); log('firecrawl', nome, { segundos: seg(), recebido: (r.content || []).reduce((n, c) => n + (c.text?.length || c.resource?.blob?.length || c.resource?.text?.length || 0), 0) }); return r; }
    catch (e) { log(e?.code === 'cancelled' ? 'firecrawl' : 'erro', 'Firecrawl falhou: ' + nome, { ...detalhe(e), segundos: seg() }); throw e; }
  }
  async function firecrawl(tool, args) {
    await servMcp; if (!mcp) throw { code: 'server_not_connected' };
    const r = await chamaFc(tool, args, job?.ctl.signal);
    const achados = [];
    for (const c of r.content || []) { const t = c.type === 'resource' ? c.resource?.text ?? (c.resource?.blob ? deB64(c.resource.blob) : '') : c.text; if (t) try { achados.push(JSON.parse(t)); } catch { achados.push({ markdown: t }); } }
    if (r.structuredContent) achados.push(r.structuredContent); if (r.payload && typeof r.payload === 'object') achados.push(r.payload);
    const x = achados.map(a => a.data && !a.data.web && a.data.markdown ? a.data : a).find(a => tool.endsWith('scrape') ? a.markdown && !a.preview : a.data);
    if (!x) throw falha('A resposta do Firecrawl veio em um formato que não consegui ler.');
    return x;
  }
  const raspa = (url, paginas) => firecrawl('firecrawl_scrape', { url, formats: ['markdown'], objective: 'Ler um documento público de concurso para estudo', ...(paginas ? { pdfOptions: { maxPages: paginas } } : {}) });
  // Baixa o PDF original (1 crédito) e lê no aparelho; se não der, pede o texto pronto (1 crédito por página)
  // No aplicativo: baixa o endereço. Se for uma página, procura nela o PDF do edital; na dúvida, mostra os documentos para a pessoa escolher
  let escolhaDoc = null, ondeAbrir = null;
  const notaDoc = l => { const x = palavras(l.texto + ' ' + decodeURIComponent(l.url.split('/').slice(-2).join(' ').replace(/%(?![\dA-F]{2})/gi, '')).replace(/[-_.+]/g, ' ')), arq = /\.pdf($|[?#])/i.test(l.url); return (/\bedita(l|is)\b/.test(x) ? 5 : 0) + (/abertura|normativo|inicio das inscric|regulament|completo|inscric/.test(x) ? 4 : 0) + (arq ? 3 : 0) + (/anexo|conteudo program/.test(x) ? 1 : 0) - (/retific|errata|resultado|convoca|gabarito|homolog|isenc|caderno|\bprovas?\b|local de|classifica|prorrog|deferid|candidat|lista |comunicad|aviso|recurso|nomea|cronograma/.test(x) ? 6 : 0); };
  async function abreDoc(url, eu, nivel = 0) {
    const g = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/); if (g) url = `https://drive.google.com/uc?export=download&id=${g[1]}`;
    ondeAbrir = url; const t0 = Date.now(); let r; try { r = await Rede.pega(url, eu.ctl.signal); } catch (e) { log('erro', 'Link não abriu', { site: hostDe(url), motivo: e?.rede || e?.code, detalhe: e?.detalhe }); throw e; }
    log('link', 'Link aberto', { site: hostDe(r.url), forma: r.forma, bytes: r.bytes.length, segundos: +((Date.now() - t0) / 1000).toFixed(1), ...(r.tentativa > 1 ? { tentativa: r.tentativa } : {}) }); vivo(eu);
    const arq = (b, n, tipo) => textoDoArquivo(new File([b], n, { type: tipo || '' }), eu);
    if (r.forma === 'pdf') return arq(r.bytes, 'edital.pdf', 'application/pdf');
    if (r.forma === 'doc') throw falha('Esse link leva a um arquivo .doc antigo, que não abre aqui. Salve como PDF ou .docx e envie.');
    if (r.forma === 'zip') { await carrega('jszip/3.10.1/jszip.min.js'); const z = await JSZip.loadAsync(r.bytes); if (z.file('word/document.xml')) return arq(r.bytes, 'edital.docx'); const n = Object.keys(z.files).filter(n => /\.pdf$/i.test(n)).sort((a, b) => notaDoc({ texto: b, url: b }) - notaDoc({ texto: a, url: a }))[0]; if (n) return arq(await z.files[n].async('uint8array'), 'edital.pdf', 'application/pdf'); throw falha('Esse link leva a um arquivo compactado sem PDF dentro.'); }
    const doc = Rede.pagina(r), ls = Rede.links(doc, r.url); doc.querySelectorAll('script,style,noscript,nav,header,footer').forEach(x => x.remove()); doc.querySelectorAll('p,br,div,li,tr,h1,h2,h3,h4').forEach(x => x.append('\n'));
    const corpo = (doc.body?.textContent || '').replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n[\s]*/g, '\n').trim(); if (corpo.length > 25000 && /conte[uú]do\s+program|objetos\s+de\s+avalia/i.test(corpo) && /cargo|emprego/i.test(corpo)) return corpo;
    const vistos = new Set([chaveURL(r.url)]), cs = ls.map(l => ({ ...l, nota: notaDoc(l) })).filter(l => l.nota >= 5 && !/^(javascript|mailto)/.test(l.url)).sort((a, b) => b.nota - a.nota).filter(l => { const k = l.url.replace(/^https?:/, ''); return !vistos.has(k) && vistos.add(k); }).slice(0, 12);
    if (cs.length && nivel < 2 && (cs.length === 1 || cs[0].nota >= cs[1].nota + 3)) { status('Baixando o edital indicado na página'); return abreDoc(cs[0].url, eu, nivel + 1); }
    if (cs.length) { escolhaDoc = cs.map(l => ({ url: l.url, texto: (l.texto || decodeURIComponent(l.url.split('/').pop().replace(/%(?![\dA-F]{2})/gi, ''))).slice(0, 140) })); throw falha('Essa página tem mais de um documento. Escolha abaixo o edital de abertura.'); }
    throw falha('Essa página não mostra o arquivo do edital. Abra a página e toque no PDF do edital: o app lê o arquivo na hora.');
  }
  let semImagem = false, oculto = false, tabelas = false, emProva = false; // tabelas: lê a linha inteira, sem separar colunas, como nos gabaritos
  // Banco de provas no aparelho: a prova lida uma vez não é baixada de novo
  async function banco(id, txt) { try { const c = base.doc('banco').collection('provas'); if (txt === undefined) return (await c.doc(id).get()).data()?.t; await c.doc(id).set({ t: txt, em: Date.now() }); } catch { return undefined; } }
  async function textoBaixado(url, eu, soTexto, tabela) { semImagem = !!soTexto; oculto = !!Curadoria.PROVAS[Curadoria.id(url)]; tabelas = !!tabela; emProva = !tabela && soTexto !== undefined; try { return await abreDoc(url, eu); } catch (e) { if (e?.message === 'escaneado') e.escaneado = true; throw e; } finally { semImagem = oculto = tabelas = emProva = false; } }
  async function textoDoLink(url, eu, paginas, soTexto, tabela) {
    const guardada = sozinho() && soTexto !== undefined && /arquivos\.qconcursos\.com/.test(url) ? 'p' + url.replace(/\W+/g, '_') + (tabela ? 't2' : '') + (soTexto ? '' : 'i') : '';
    if (guardada) { const x = window.AUTORIZADAS?.[url + (tabela ? '#t' : '')] || await banco(guardada); if (x) return x; }
    if (guardada) { let x = await textoBaixado(url, eu, soTexto, tabela); if (tabela && lido.ocr) x = '[ocr]\n' + x; banco(guardada, x); return x; }
    if (sozinho()) return textoBaixado(url, eu, soTexto, tabela);
    await servMcp; if (!mcp) throw { code: 'server_not_connected' };
    let escaneado = false, arq = null;
    if (/\.pdf($|[?#])/i.test(url) || !paginas) try {
      const x = await chamaFc('firecrawl_scrape', { url, formats: ['file'], objective: 'Ler um documento público de concurso para estudo' }, eu.ctl.signal);
      const b = (x.content || []).find(c => c.type === 'resource' && c.resource?.blob && /pdf|word|octet/.test(c.resource.mimeType || 'pdf'))?.resource;
      if (b) { const u8 = Uint8Array.from(atob(b.blob), c => c.charCodeAt(0)); if (u8[0] === 37 && u8[1] === 80) return await textoDoArquivo(arq = new File([u8], 'documento.pdf', { type: 'application/pdf' }), eu, true); }
    } catch (e) { escaneado = e?.message === 'escaneado'; if (['server_not_connected', 'needs_reauth', 'not_in_manifest', 'cancelled', 'approval_required', 'blocked_by_policy', 'held_export', 'not_granted'].includes(e?.code)) throw e; }
    vivo(eu); if (soTexto && escaneado) throw Object.assign(falha('Documento escaneado'), { escaneado: true });
    try { const md = (await raspa(url, paginas)).markdown; if (md?.length > 1500 || !escaneado) return md; }
    catch (e) { if (!escaneado || eu.ctl.signal.aborted) throw e; anota('escaneado', e, url); }
    return textoDoArquivo(arq, eu); // reconhece as páginas com o Claude
  }
  const busca = async (query, pdf, limit = 12) => (await firecrawl('firecrawl_search', { query, limit, lane: 'instant', sources: ['web'], domainTools: false, highlights: false, objective: 'Encontrar documentos públicos de concursos anteriores para estudo', ...(pdf ? { categories: ['pdf'] } : {}) })).data?.web || [];

  // ---------- trabalhos longos ----------
  const status = t => { $('#status').hidden = !t; if (t) $('#status p').textContent = t; };
  async function trabalho(onde, texto, fn) {
    job?.ctl.abort(); const eu = job = { ctl: new AbortController(), onde }; delete erro[onde]; status(texto); desenha();
    const t0 = Date.now(), seg = () => +((Date.now() - t0) / 1000).toFixed(1); log('etapa', `Início: ${onde}`, { acao: texto });
    try { await fn(eu); log('etapa', `Fim: ${onde}`, { segundos: seg() }); } catch (e) { log(e?.code === 'cancelled' || eu.ctl.signal.aborted ? 'etapa' : 'erro', `${e?.code === 'cancelled' || eu.ctl.signal.aborted ? 'Parado' : 'Etapa interrompida'}: ${onde}`, { ...detalhe(e), segundos: seg() }); if (job === eu && e?.code !== 'cancelled' && !eu.ctl.signal.aborted) { console.error(e?.code || e?.message || e); erro[onde] = diz(e); anota(onde, e); } }
    finally { if (job === eu) { job = null; status(''); } desenha(); salva(); }
  }
  const anota = (onde, e, extra) => log('erro', `Falha em ${onde}`, { ...detalhe(e), detalhe: extra });
  const vivo = eu => { if (eu.ctl.signal.aborted) throw { code: 'cancelled' }; };

  // ---------- guardar ----------
  let tSalva, salvando = false, gravado = {};
  function salva() { clearTimeout(tSalva); if (S) tSalva = setTimeout(grava, 1200); }
  async function grava() {
    await servDb; if (!base || !S || salvando) { if (salvando) salva(); return; }
    salvando = true; const s = S, txt = JSON.stringify(s), ps = txt.match(/[^]{1,60000}/g), h = base.doc(s.id);
    try {
      const antes = gravado[s.id] ||= [];
      for (let i = 0; i < ps.length; i++) if (antes[i] !== ps[i]) { await h.collection('c').doc('p' + i).set({ s: ps[i] }); antes[i] = ps[i]; }
      const cab = { nome: s.info?.orgao || s.arquivo, cargo: s.cargo != null ? s.info?.cargos[s.cargo]?.nome || '' : '', n: ps.length, em: Date.now() };
      await h.set(cab); if (salvos) { salvos = salvos.filter(x => x.id !== s.id); salvos.unshift({ id: s.id, ...cab }); }
    } catch (e) { console.error('salvar', e?.code); log('erro', 'Não salvou o estudo', detalhe(e)); } finally { salvando = false; }
  }
  servDb.then(async b => { if (!b) return; try { const q = await b.get(); salvos = q.docs.filter(d => d.id !== 'log').map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.em - a.em); if (passo === 'edital') desenha(); if (retoma) { const [id, p] = retoma; retoma = null; if (!S && salvos.some(x => x.id === id)) abre(id, p); } } catch (e) { console.error('ler', e?.code); log('erro', 'Não leu os estudos salvos', detalhe(e)); } });
  async function abre(id, p) {
    status('Abrindo');
    try {
      const n = (await base.doc(id).get()).data().n, ps = [];
      for (let i = 0; i < n; i++) ps.push((await base.doc(id).collection('c').doc('p' + i).get()).data().s);
      S = JSON.parse(ps.join('')); gravado[id] = ps; pronto = null; marcadas = {}; erro = {}; if (usaCatalogo()) salva();
      vai(p || (S.conteudo ? 'conteudo' : 'cargo'));
    } catch (e) { log('erro', 'Não abriu o estudo salvo', detalhe(e)); erro.edital = 'Não foi possível abrir este estudo. Tente de novo.'; desenha(); } finally { status(''); }
  }
  let retoma = null;

  // ---------- 1. ler o edital ----------
  let lido = { pos: null, ocr: false }; // posição de cada texto na página, para ler tabelas; só na memória
  const hex = b => [...b.subarray(0, 8)].map(x => x.toString(16).padStart(2, '0')).join(' ');
  // Lê o arquivo pela página e, se ela não conseguir, pede uma cópia ao Android, que lê direto de onde o arquivo está
  async function copiaDoAndroid(f) { return f.indice != null && window.Android?.copia ? (await Rede.copia(f.indice)).bytes : null; }
  async function bytesDo(f) {
    const motivos = [];
    for (const espera of [0, 500]) {
      if (espera) await new Promise(r => setTimeout(r, espera));
      try { const b = new Uint8Array(await f.arrayBuffer()); if (b.length && b.length >= f.size) return b; motivos.push(`vieram ${b.length} bytes`); } catch (e) { motivos.push(`${e?.name}: ${e?.message}`); }
    }
    try { const b = await copiaDoAndroid(f); if (b?.length) { log('arquivo', 'Arquivo lido pela cópia do Android', { arquivo: f.name, tamanho: b.length, motivo: motivos.join(' | ') }); return b; } if (b) motivos.push('a cópia veio vazia'); } catch (e) { motivos.push(`cópia: ${e?.detalhe || e?.message}`); }
    log('erro', 'O aparelho não entregou o arquivo', { arquivo: f.name, tipo: f.type, tamanho: f.size, motivo: motivos.join(' | ') });
    throw falha('O celular não entregou este arquivo ao app. Se ele está na nuvem ou no WhatsApp, baixe para a pasta Downloads e escolha de lá.');
  }
  async function abrePdf(lib, f, b) {
    const abre = x => lib.getDocument({ data: x.slice(), isEvalSupported: false }).promise;
    try { return await abre(b); } catch (e) {
      if (e?.name === 'PasswordException') throw falha('Este PDF tem senha. Envie uma versão sem senha.');
      let c = null; try { c = await copiaDoAndroid(f); } catch { }
      const igual = c && c.length === b.length && c.every((x, i) => x === b[i]);
      log('erro', 'O leitor não abriu o PDF', { arquivo: f.name, tipo: f.type, tamanho: f.size, lidos: b.length, inicio: hex(b), copia: c ? (igual ? 'igual' : c.length + ' bytes') : 'sem cópia', motivo: `${e?.name}: ${e?.message}` });
      if (c?.length && !igual) try { return await abre(c); } catch { }
      throw falha('Este PDF não abriu. Baixe o arquivo de novo no site da banca e tente outra vez.');
    }
  }
  async function textoDoArquivo(f, eu, deLink) {
    const n = f.name.toLowerCase(); lido = { pos: null, ocr: false }; const bytes = await bytesDo(f), forma = Rede.forma(bytes); vivo(eu);
    if (n.endsWith('.docx') && forma === 'zip') { await carrega('mammoth/1.6.0/mammoth.browser.min.js'); return (await mammoth.extractRawText({ arrayBuffer: bytes.buffer })).value; }
    if (forma === 'doc') throw falha('Arquivos .doc antigos não abrem aqui. Salve como PDF ou .docx e envie de novo.');
    if (forma === 'texto') { // o nome pode dizer .pdf e o conteúdo ser a página de um site
      const t = Rede.texto({ bytes, tipo: f.type || '' }); if (!/<html|<body/i.test(t)) { if (n.endsWith('.pdf')) { log('erro', 'O arquivo não é um PDF', { arquivo: f.name, tamanho: bytes.length, inicio: hex(bytes) }); throw falha('Este arquivo tem nome de PDF, mas não é um PDF. Baixe de novo no site da banca.'); } return t; }
      if (n.endsWith('.pdf')) { log('erro', 'O arquivo é uma página de site com nome de PDF', { arquivo: f.name, tamanho: bytes.length }); throw falha('Este arquivo é uma página de site salva com nome de PDF. Baixe o edital de novo no site da banca.'); }
      return new DOMParser().parseFromString(t, 'text/html').body.innerText || '';
    }
    if (forma === 'zip') throw falha('Este arquivo é compactado (ZIP). Abra o ZIP e escolha o PDF do edital.');
    const lib = await libPdf(), doc = await abrePdf(lib, f, bytes);
    const pags = [], pos = [];
    // prova escaneada com texto invisível por baixo da imagem: esse texto costuma vir com palavras coladas
    if (semImagem && !oculto && doc.numPages > 2) { const o = await (await doc.getPage(3)).getOperatorList(); if (o.fnArray.some((f, i) => f === lib.OPS.setTextRenderingMode && o.argsArray[i][0] === 3)) throw falha('escaneado'); }
    for (let i = 1; i <= doc.numPages; i++) {
      vivo(eu); if (i % 5 === 1) status(`Lendo página ${i} de ${doc.numPages}`);
      const tc = await (await doc.getPage(i)).getTextContent(); pags.push(textoDaPagina(tc, tabelas || /gabarito/i.test(f.name))); pos.push(Regras.posicoes(tc, pags.at(-1)));
    }
    lido = { pos, ocr: false };
    const txt = pags.join('\n\n\f'); log('pdf', 'PDF lido no aparelho', { arquivo: f.name, paginas: doc.numPages, caracteres: txt.length });
    if (txt.replace(/\s/g, '').length > doc.numPages * 60) {
      // páginas soltas escaneadas no meio de um documento com texto
      const vazias = pags.flatMap((x, i) => x.replace(/\s/g, '').length < 40 ? [i + 1] : []); if (semImagem && vazias.length > doc.numPages * 0.3) throw falha('escaneado'); if (!sozinho() || !OCR.pode() || !vazias.length || vazias.length > 40) return txt;
      const OPS = lib.OPS, imagem = [OPS.paintImageXObject, OPS.paintInlineImageXObject, OPS.paintJpegXObject]; for (const k of vazias) { vivo(eu); if (!(await (await doc.getPage(k)).getOperatorList()).fnArray.some(o => imagem.includes(o))) continue; status(`Reconhecendo a página ${k}, que é uma imagem`); const [tc] = await OCR.le(doc, { de: k, ate: k, sinal: eu.ctl.signal }); pags[k - 1] = textoDaPagina(tc); pos[k - 1] = Regras.posicoes(tc, pags[k - 1]); lido.ocr = true; }
      return pags.join('\n\n\f');
    }
    if (deLink || semImagem) throw falha('escaneado');
    return lerImagens(doc, eu);
  }
  // Remonta linhas e respeita provas em duas colunas
  function textoDaPagina(tc, inteira) {
    const its = tc.items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || Math.abs(i.transform[1]) || 10 }));
    if (!its.length) return '';
    // Texto justificado tem espaços largos de verdade; coluna de tabela não tem caractere de espaço no vão
    const esp = tc.items.filter(i => i.str && !i.str.trim() && i.width > 0).map(i => ({ x: i.transform[4], y: i.transform[5], w: i.width }));
    const espaco = (y, a, g) => esp.some(e => Math.abs(e.y - y) < 2 && e.x >= a - 2 && e.x + e.w <= a + g + 2 && e.w > g * 0.6);
    const x0 = Math.min(...its.map(i => i.x)), x1 = Math.max(...its.map(i => i.x + i.w)), meio = (x0 + x1) / 2;
    const cruza = its.filter(i => i.x < meio - 8 && i.x + i.w > meio + 8), dir = its.filter(i => i.x >= meio - 8), esqu = its.filter(i => i.x + i.w <= meio + 8);
    const comeco = {}; dir.forEach(i => { const k = Math.round(i.x / 4); comeco[k] = (comeco[k] || 0) + 1; });
    const duas = !inteira && cruza.length < its.length * 0.08 && dir.length > its.length * 0.25 && esqu.length > its.length * 0.25 && Math.max(...Object.values(comeco)) > dir.length * (cruza.length ? 0.3 : 0.15);
    // Prova com cabeçalho de lado a lado e duas colunas embaixo: acha a maior faixa sem nada atravessando o meio
    let faixa = null; if (emProva && !duas && !inteira && dir.length > its.length * 0.2 && esqu.length > its.length * 0.2) { const ys = [Infinity, ...cruza.map(i => i.y).sort((a, b) => b - a), -Infinity]; let mx = 0; for (let k = 0; k + 1 < ys.length; k++) { const d = its.filter(i => i.y < ys[k] - 1 && i.y > ys[k + 1] + 1), e = d.filter(i => i.x >= meio - 8).length; if (d.length > mx && e > d.length * 0.25 && e < d.length * 0.75) { mx = d.length; faixa = d; } } if (mx < its.length * 0.4) faixa = null; }
    const linhas = l => {
      const ls = []; for (const i of l.sort((a, b) => b.y - a.y || a.x - b.x)) { const u = ls.at(-1); if (u && Math.abs(u.y - i.y) < Math.max(2.5, i.h * 0.4)) u.i.push(i); else ls.push({ y: i.y, h: i.h, i: [i] }); }
      let out = '', ant = null;
      for (const n of ls) { let t = '', fx = null; for (const i of n.i.sort((a, b) => a.x - b.x)) { if (fx != null) { const g = i.x - fx; t += g > i.h * 1.6 && (g > i.h * 3 || !espaco(i.y, fx, g)) ? ' | ' : g > i.h * 0.12 ? ' ' : ''; } t += i.s; fx = i.x + i.w; } out += (ant && ant.y - n.y > ant.h * 1.75 ? '\n\n' : '\n') + t; ant = n; }
      return out;
    };
    if (!duas && faixa) { const a = Math.max(...faixa.map(i => i.y)), b = Math.min(...faixa.map(i => i.y)); return linhas(its.filter(i => i.y > a)) + '\n\n' + linhas(faixa.filter(i => i.x < meio - 8)) + '\n\n' + linhas(faixa.filter(i => i.x >= meio - 8)) + '\n\n' + linhas(its.filter(i => i.y < b)); }
    if (!duas) return linhas(its);
    const topo = Math.max(...dir.map(i => i.y)), alto = cruza.filter(i => i.y > topo), baixo = cruza.filter(i => i.y <= topo);
    return linhas(alto) + '\n' + linhas([...esqu, ...baixo.filter(i => !dir.includes(i))]) + '\n' + linhas(dir);
  }
  async function lerImagens(doc, eu) {
    await servSample; const lim = sample && (await sample.limits().catch(() => null))?.images;
    if (sozinho()) {
      if (!OCR.pode()) throw falha('Este PDF é uma imagem escaneada, sem texto. O reconhecimento de páginas escaneadas funciona no aplicativo de Android.');
      const t0 = Date.now(), tot = doc.numPages; status(`Documento escaneado: preparando o reconhecimento de ${tot} ${tot === 1 ? 'página' : 'páginas'}`); let tcs;
      try { tcs = await OCR.le(doc, { sinal: eu.ctl.signal, passo: (k, n) => { const s = Math.round((Date.now() - t0) / k * (n - k) / 1000); status(`Documento escaneado: ${k} de ${n} páginas reconhecidas${n - k && s > 5 ? `, faltam cerca de ${s > 90 ? Math.round(s / 60) + ' minutos' : s + ' segundos'}` : ''}`); } }); }
      catch (e) { if (e?.code === 'cancelled') throw e; anota('escaneado', e); throw falha('Não consegui reconhecer o texto deste documento escaneado. Tente de novo ou use uma versão com texto.'); }
      const pags = tcs.map(tc => textoDaPagina(tc).replace(/^(\s*\(?[A-E]\)?[).]?)\s*\|\s*/gm, '$1 ')); lido = { ocr: true, pos: tcs.map((tc, i) => Regras.posicoes(tc, pags[i])) }; log('pdf', 'Páginas escaneadas reconhecidas', { paginas: tot, segundos: +((Date.now() - t0) / 1000).toFixed(1), caracteres: pags.join('').length }); return pags.join('\n\n\f');
    }
    if (!lim) throw falha('Este PDF é uma imagem escaneada, sem texto. Se ele estiver na internet, cole o link: a leitura por link reconhece páginas escaneadas.');
    if (doc.numPages > 60) throw falha('Este PDF é escaneado e tem mais de 60 páginas. Cole o link dele: a leitura por link reconhece páginas escaneadas.');
    const lote = Math.min(4, lim.maxCount), out = [];
    for (let i = 1; i <= doc.numPages; i += lote) {
      vivo(eu); const imgs = [];
      for (let j = i; j < i + lote && j <= doc.numPages; j++) { const p = await doc.getPage(j), v = p.getViewport({ scale: 1.7 }), c = document.createElement('canvas'); c.width = v.width; c.height = v.height; await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; imgs.push(await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85))); }
      status(`PDF escaneado: reconhecendo o texto, páginas ${i} a ${Math.min(doc.numPages, i + lote - 1)} de ${doc.numPages}`);
      out.push((await pergunta('Transcreva fielmente, em português, todo o texto destas páginas de um documento público de concurso, na ordem de leitura. Tabelas: uma linha por registro, colunas separadas por " | ". Não resuma nem comente.', { images: imgs })).text);
    }
    return out.join('\n\n');
  }

  function novo(txt, arquivo, link) {
    if (txt.replace(/\s/g, '').length < 800) throw falha('Encontrei muito pouco texto nesse documento. Confira se é o edital completo.');
    S = { id: 'e' + Date.now().toString(36), texto: txt, arquivo, link: link || '', escaneado: lido.ocr, info: null, cargo: null, conteudo: null, sim: null, incluir: true, cfg: { ...CFG } };
    pronto = null; marcadas = {};
  }
  // Quando o Claude falta ou falha por limite, a leitura por regras assume
  const SEM_VEZ = ['sem_claude', 'sampling_disabled', 'rate_limited', 'not_granted', 'upstream_error', 'empty_completion', 'invalid_json', 'refused', 'invalid_request', 'prompt_too_large'];
  async function comRegras(comClaude, regras) {
    if (sozinho()) return regras();
    try { return await comClaude(); } catch (e) { if (!SEM_VEZ.includes(e?.code) || job?.ctl.signal.aborted) throw e; const v = regras(); if (!v) throw e; anota('claude', e, 'usou a leitura por regras'); return v; }
  }
  async function analisa(eu) {
    const v = await comRegras(() => analisaIA(eu), () => { const x = Regras.lerEdital(S.texto, lido.pos); return x.semConteudo && !x.banca && !x.data_prova ? null : x; });
    if (!v) throw falha('Não consegui reconhecer este documento como um edital de abertura. Confira se é o edital completo, com o conteúdo programático.');
    log('etapa', 'Edital lido', { modo: v.regras ? 'regras' : 'claude', cargos: v.cargos.length, banca: v.banca_sigla || v.banca });
    S.info = v; if (v.cargos.length === 1) S.cargo = 0; vai('cargo');
  }
  async function analisaIA(eu) {
    const t = trechosUteis(S.texto, ['vagas', 'vaga', 'cargo', 'cargos', 'remuneração', 'vencimento', 'salário', 'subsídio', 'benefícios', 'auxílio', 'vale', 'carga horária', 'escolaridade', 'taxa de inscrição', 'cronograma', 'data da prova', 'realização da prova', 'banca', 'organizadora', 'executado', 'requisitos'], 225000);
    status('Lendo o edital inteiro');
    const { v, cortado } = await perguntaJSON(`Você lê editais de concursos públicos brasileiros. Extraia os dados do edital abaixo. Use somente o que está escrito nele; quando algo não constar, use null. Nunca deduza valores.

Formato:
{"orgao":"","edital":"número do edital","banca":"nome completo da organizadora","banca_sigla":"","banca_nomes":["todas as formas pelas quais a banca é citada ou conhecida, sigla incluída"],"data_prova":"data(s) e turnos da prova objetiva","inscricoes":"período","taxa":"valor(es)","validade":"","local_prova":"","etapas":[""],"beneficios":"benefícios que valem para todos os cargos, com valores","cotas":"percentuais de reserva, em uma frase","cronograma":[{"evento":"","data":""}],
"cargos":[{"nome":"","codigo":"","nivel":"Fundamental|Médio|Técnico|Superior","vagas":"ex.: 13 + CR","salario":"","beneficios":"só os específicos do cargo","carga":"","requisitos":"até 25 palavras","taxa":"","local":""}]}

Regras: liste TODOS os cargos. Se um cargo tem especialidades ou áreas com conteúdo ou requisito próprio, cada uma é um item, com nome "Cargo: Especialidade". Se o mesmo cargo se repete por localidade com o mesmo conteúdo, junte em um item e resuma as localidades em "local". No cronograma, até 12 datas mais importantes. Texto curto em todos os campos.

EDITAL${t.cortado ? ' (trechos selecionados)' : ''}:
<<<
${t.txt}
>>>`, { rotulo: 'Organizando cargos, vagas, salários e datas' });
    if (!Array.isArray(v?.cargos) || !v.cargos.length) throw falha('Não encontrei cargos neste documento. Confira se é o edital de abertura, e não uma retificação ou comunicado.');
    v.cargos = v.cargos.filter(c => c?.nome); v.cortado = cortado; return v;
  }

  // ---------- 2 e 3. cargo e conteúdo ----------
  async function lerConteudo(i) {
    if (S.cargo !== i) { S.sim = null; S.conteudo = null; pronto = null; marcadas = {}; } S.cargo = i;
    await trabalho('cargo', 'Procurando o conteúdo programático do cargo', async eu => {
      const c = S.info.cargos[i];
      const v = await comRegras(() => conteudoIA(eu, c), () => conteudoRegras(c)), cortado = !!v?.cortado;
      const ds = (v?.disciplinas || []).filter(d => d?.nome && d.topicos?.length);
      if (!ds.length) { semConteudo = true; throw falha('Não encontrei o conteúdo programático deste cargo no documento. Em alguns concursos ele sai em um anexo separado: envie o edital junto com o anexo ou cole o conteúdo no campo abaixo.'); }
      guardaConteudo(v, ds, cortado);
    });
    if (S?.conteudo && S.cargo === i && !erro.cargo && passo === 'conteudo') buscaLinks();
  }
  let semConteudo = false;
  function conteudoRegras(c, texto = S.texto) {
    let i = c.esp; if (i == null) { const es = Regras.lerConteudo(S.texto).esp, q = new Set(palavras(c.nome).split(' ')); let m = 0; es.forEach((e, k) => { const w = palavras(e.nome).split(' '), n = w.filter(x => q.has(x)).length / w.length; if (n > m) { m = n; i = k; } }); }
    const v = Regras.conteudoDoCargo(texto, i); return v.disciplinas.length ? { ...v, tipo: v.tipo === 'ce' ? 'certo_errado' : v.tipo, regras: true } : null;
  }
  function guardaConteudo(v, ds, cortado) {
      const soma = ds.reduce((s, d) => s + (+d.questoes || 0), 0); semConteudo = false;
      S.conteudo = { regras: !!v.regras, aprox: !!v.aprox, ce: v.tipo === 'certo_errado', alternativas: +v.alternativas || 5, total: Math.round(+v.total_questoes || soma || 0), totalLido: !!(+v.total_questoes || soma), duracao: v.duracao, criterio: v.criterio, cortado, discs: ds.map(d => ({ nome: String(d.nome), grupo: d.grupo || '', questoes: +d.questoes || 0, topicos: d.topicos.map(t => ({ t: String(t).trim().replace(/^\d{1,2}(\.\d{1,2})*[.)]\s+/, ''), sel: true, link: null, txt: '' })).filter(t => t.t) })) };
      if (!S.conteudo.total) S.conteudo.total = 50;
      usaCatalogo(); log('etapa', 'Conteúdo lido', { modo: v.regras ? 'regras' : 'claude', materias: ds.length, topicos: ds.reduce((n, d) => n + d.topicos.length, 0) });
      vai('conteudo');
  }
  function usaConteudoColado() {
    const t = $('#colado')?.value.trim() || ''; if (t.length < 40) { erro.cargo = 'Cole o conteúdo programático completo, com os nomes das matérias.'; return desenha(); }
    if (S.cargo == null) S.cargo = 0; const v = Regras.conteudoColado(t); delete erro.cargo; S.sim = null; pronto = null; marcadas = {};
    const o = conteudoRegras(S.info.cargos[S.cargo]); if (o) { v.total_questoes ||= o.total_questoes; v.duracao ||= o.duracao; v.alternativas = o.alternativas; v.tipo = o.tipo; } else v.tipo = 'multipla';
    if (!v.disciplinas.length) { erro.cargo = 'Não consegui separar as matérias desse texto. Deixe o nome de cada matéria em uma linha própria.'; return desenha(); }
    guardaConteudo(v, v.disciplinas, false); salva(); buscaLinks();
  }
  async function conteudoIA(eu, c) {
      const t = trechosUteis(S.texto, ['conteúdo programático', 'conhecimentos básicos', 'conhecimentos específicos', 'conhecimentos gerais', 'número de questões', 'quantidade de questões', 'prova objetiva', 'alternativas', ...c.nome.split(/[\s:/,()-]+/).filter(w => w.length > 4)], 225000, /CONTE[ÚU]DOS?\s+PROGRAM[ÁA]TICOS?|OBJETOS\s+DE\s+AVALIA|PROGRAMAS?\s+DAS?\s+PROVAS?/);
      const { v, cortado } = await perguntaJSON(`Você lê editais de concursos públicos brasileiros. Para o cargo "${c.nome}"${c.codigo ? ` (código ${c.codigo})` : ''}${c.nivel ? `, nível ${c.nivel}` : ''}, extraia do edital abaixo a estrutura da prova objetiva e o conteúdo programático COMPLETO que esse cargo deve estudar: a parte comum e a parte específica, e só a dele.

Formato:
{"tipo":"multipla" ou "certo_errado","alternativas":5,"total_questoes":50,"duracao":"","criterio":"nota mínima ou regra de eliminação, em uma frase","disciplinas":[{"nome":"","grupo":"Conhecimentos básicos|Conhecimentos específicos","questoes":10,"topicos":["",""]}]}

Regras: copie os tópicos com as palavras do edital, sem inventar nem resumir. Cada item numerado é um tópico; tire só a numeração. Se um item reúne várias leis ou assuntos independentes, separe em um tópico para cada um. "questoes" é a quantidade de questões daquela disciplina na prova objetiva, ou null se o edital não separar. "total_questoes" é o total da prova objetiva desse cargo.

EDITAL${t.cortado ? ' (trechos selecionados)' : ''}:
<<<
${t.txt}
>>>`, { rotulo: 'Organizando o conteúdo programático' });
      if (!v?.disciplinas?.length) throw { code: 'invalid_json' }; v.cortado = cortado; return v;
  }

  // ---------- links gratuitos ----------
  // Primeiro o catálogo do app, que é imediato e não gasta nada; a busca do Claude só cuida do que sobrar
  function usaCatalogo() {
    let n = 0; for (const d of S?.conteudo?.discs || []) for (const t of d.topicos) if (t.link?.url) { const u = Catalogo.atual(t.link.url); if (u !== t.link.url) { t.link = { ...t.link, url: u, ...(u.includes('wikipedia') ? { titulo: u.endsWith('humanos') ? 'Direitos humanos' : 'Administração pública', fonte: 'Wikipédia' } : {}) }; n++; } } else { const l = Catalogo.achar(t.t, d.nome); if (l) { t.link = l; n++; } }
    if (n) { pronto = null; log('links', 'Materiais do catálogo', { topicos: n }); } return n;
  }
  function linksSemIA(di) {
    const fila = S.conteudo.discs.flatMap((d, i) => di != null && di !== i ? [] : d.topicos.filter(t => !t.link?.url && (di != null || !t.link))); if (!fila.length) return;
    return trabalho('conteudo', 'Procurando material gratuito para os tópicos que faltam', async eu => {
      const conta = S; Estudo.recomeca(); let k = 0, n = 0;
      for (const t of fila) { vivo(eu); if (Estudo.wikiParada()) break; status(`Procurando material gratuito: ${++k} de ${fila.length}`); const v = await Estudo.verbete(t.t, eu.ctl.signal); if (S !== conta) return; if (Estudo.wikiParada()) break; t.link = v ? (n++, { url: Estudo.paginaWiki(v), titulo: v, fonte: 'Wikipédia', ok: true }) : { url: null }; if (v && passo === 'conteudo' && n % 5 === 0) desenha(); }
      log('links', 'Materiais achados na Wikipédia', { achados: n, de: fila.length }); if (n) pronto = null;
    });
  }
  function buscaLinks(di) {
    const novos = usaCatalogo(); if (sozinho()) { if (di === undefined && novos) { desenha(); salva(); } return Rede.pode() ? linksSemIA(di) : undefined; }
    return trabalho('conteudo', 'Procurando materiais gratuitos', async eu => {
      await servSample; if (!sample || !buscaWeb) return; // sem busca, cada tópico que falta já tem o botão de pesquisa pronta
      const conta = S, c = S.info.cargos[S.cargo], fila = [];
      S.conteudo.discs.forEach((d, i) => { if (di != null && di !== i) return; const f = d.topicos.filter(t => !t.link?.url && (di != null || !t.link)); const passo = di != null ? 1 : 5; for (let k = 0; k < f.length; k += passo) fila.push([d, f.slice(k, k + passo)]); });
      let feito = 0, ruins = 0, extras = 0;
      for (const [d, ts] of fila) {
        vivo(eu); const rot = `Materiais gratuitos: ${d.nome} (${++feito} de ${fila.length})`; status(rot);
        let v, sources; try { ({ v, sources } = await perguntaJSON(`Pesquise na internet e indique, para cada tópico de estudo abaixo, UMA página gratuita que trate especificamente daquele tópico, para quem vai fazer um concurso público no Brasil.

Matéria: ${d.nome}. Cargo: ${c.nome}.
Tópicos:
${ts.map((t, i) => `${i}. ${t.t.slice(0, 400)}`).join('\n')}

Regras:
- Aceite só fonte confiável que publica o próprio conteúdo de graça: órgãos públicos (.gov.br, .leg.br, .jus.br), universidades e institutos federais, Escola Virtual de Governo (Enap), Senado, Câmara, Khan Academy, OBMEP, SciELO, PePSIC, Embrapa, Fiocruz, IBGE, conselhos profissionais (CFP, CFA, CFC, Confea, CFM), tribunais de contas, Wikipédia, Wikilivros, Brasil Escola, Mundo Educação, Toda Matéria, Norma Culta, Ciberdúvidas, Politize, GCFGlobal, suporte da Microsoft, do Google e da Mozilla.
- Se não houver página só daquele tópico, serve um capítulo, manual, curso aberto ou artigo que trate dele de forma clara.
- Para leis, decretos e normas, use o texto oficial atualizado (planalto.gov.br, assembleia legislativa ou site do órgão).
- Nada de cursos pagos, PDFs de cursinho, sites que redistribuem apostilas ou livros de terceiros, nem página inicial genérica.
- Use só endereços que apareceram nos resultados da sua pesquisa, copiados sem alterar. Se não achar uma página específica, use null.

Formato: [{"i":0,"url":"https://...","titulo":"título da página","fonte":"nome da instituição"}]`, { webSearch: true })); }
        catch (e) { if (!['upstream_error', 'empty_completion', 'invalid_json', 'refused'].includes(e?.code) || ++ruins > 3) throw e; anota('links', e, d.nome); continue; }
        const vistos = new Set(sources.map(s => chaveURL(s.url)));
        for (let i = 0; i < ts.length; i++) {
          const x = Array.isArray(v) && v.find(z => +z?.i === i), u = x?.url;
          ts[i].link = u && confiavel(u) ? { url: u, titulo: String(x.titulo || hostDe(u)).slice(0, 160), fonte: String(x.fonte || hostDe(u)).slice(0, 80), ok: vistos.has(chaveURL(u)) } : { url: null };
        }
        if (ts.length > 1) for (const t of ts) if (!t.link?.url && extras < 12) { extras++; fila.push([d, [t]]); } // o que não apareceu em grupo é procurado de novo, um por vez
        if (S !== conta) return; pronto = null; if (passo === 'conteudo') desenha(); salva();
      }
    });
  }

  // ---------- 4. simulado ----------
  const escolhidas = () => S.conteudo.discs.map((d, di) => ({ nome: d.nome, di, questoes: d.questoes, topicos: d.topicos.filter(t => t.sel) })).filter(d => d.topicos.length);
  const nomesBanca = () => [...new Set([S.info.banca_sigla, S.info.banca, ...(S.info.banca_nomes || [])].filter(Boolean).map(String).filter(n => !/^(a )?(banca|organizadora|comiss[aã]o|empresa|funda[cç][aã]o|instituto)( (examinadora|organizadora|do concurso|respons[aá]vel))*$/i.test(n.trim())))];
  const ANTIGAS = { cebraspe: 'cespe', cespe: 'cebraspe' };
  function metas() {
    const ds = escolhidas(), usa = ds.every(d => d.questoes > 0);
    const r = repartir(S.conteudo.total, ds.map(d => usa ? d.questoes : d.topicos.length)); return ds.map((d, i) => ({ ...d, meta: r[i], tem: (S.sim?.qs || []).filter(q => q.disc === d.nome).length }));
  }
  const novoSim = () => ({ qs: [], extra: [], provas: [], puladas: [], fila: null, buscas: 0, fora: {}, v: 2 });

  // O Claude só aponta onde cada questão começa e termina; o texto é recortado da prova original
  async function extrai(eu, bruto, gabTxt, ctx) {
    const pede = metas().filter(d => d.tem < d.meta); if (!pede.length) return 0;
    const ce = S.conteudo.ce, texto = Curadoria.conserta(ctx.url, semRepetidas(bruto)).slice(0, 170000), usados = {};
    for (const q of S.sim.qs) pede.forEach((d, i) => { const j = d.nome === q.disc ? d.topicos.findIndex(t => t.t === q.topico) : -1; if (j >= 0) usados[i + '.' + j] = (usados[i + '.' + j] || 0) + 1; });
    const fixo = ce ? null : Curadoria.mapa(ctx.url, pede, i => pede[i].meta - pede[i].tem, usados);
    const porRegras = () => Regras[ce ? 'apontarCE' : 'apontar'](texto, pede, S.info.cargos[S.cargo].nome, ctx.auto ? nomeProva({ url: ctx.url || '', titulo: ctx.nome || '' }) : '', fixo); let regras = sozinho() || !!fixo;
    const pedido = (texto, rotulo) => pergunta(`Abaixo está uma prova real de concurso da banca ${S.info.banca}. Aponte as questões que cobram os tópicos selecionados. Não transcreva as questões inteiras e nunca crie questões: indique só onde cada uma começa e termina.

MATÉRIAS E TÓPICOS (d = matéria, t = tópico):
${pede.map((d, i) => `d${i} ${d.nome}\n` + d.topicos.map((t, j) => `  t${j}: ${t.t.slice(0, 160)}`).join('\n')).join('\n')}

Responda com um objeto JSON por linha, sem mais nada:
Primeira linha: {"concurso":"órgão/UF","ano":2024,"cargo":"cargo da prova"}
Uma linha por texto-base usado por alguma questão: {"tb":1,"ini":"6 a 8 primeiras palavras do texto","fim":"6 a 8 últimas palavras do texto"}
Uma linha por questão: {"n":1,"d":0,"t":0,"tx":1,"ini":"6 a 8 primeiras palavras do enunciado","fim":"6 a 8 últimas palavras ${ce ? 'do item' : 'da última alternativa, com a letra dela se for curta'}","gab":"A","figura":false,"anulada":false${ce ? ',"comando":"o comando que vale para o item, copiado"' : ''}}

Regras:
- Copie "ini" e "fim" exatamente como estão na prova, sem o número da questão. Dentro desses campos, troque aspas duplas por aspas simples.
- Aponte todas as questões da prova que cobrem algum dos tópicos; na dúvida sobre o assunto, deixe de fora. Escolha o tópico mais próximo.
- "tx": número do texto-base de que a questão depende, ou null.
- "gab": letra do gabarito fornecido ou marcada na própria prova${ce ? ' (C ou E)' : ''}; se não constar, null. Nunca resolva a questão para adivinhar.
- "figura": true se a questão depende de imagem, gráfico, sublinhado ou fórmula que não aparece no texto. "anulada": true se foi anulada.

PROVA (${ctx.url || ctx.nome}):
<<<
${texto}
>>>
${gabTxt ? `\nGABARITO (pode ter vários cargos; use só o desta prova):\n<<<\n${gabTxt.slice(0, 40000)}\n>>>` : ''}`, { rotulo, parcial: true });
    let linhas = [], motivo = null;
    const le = async (t, rot) => { try { const r = await pedido(t, rot); motivo = r.falha || motivo; const l = lerLinhas(r.text); linhas.push(...l); if (r.falha) anota('leitura', { code: r.falha }, `parcial: ${l.length}`); } catch (e) { if (!['upstream_error', 'empty_completion', 'invalid_request', 'prompt_too_large'].includes(e?.code)) throw e; motivo = e.code; anota('leitura', e, `${t.length} caracteres`); } vivo(eu); };
    if (regras) linhas = porRegras(); else await le(texto, 'Localizando as questões');
    if (!regras && !linhas.some(l => l.n != null) && motivo) { // a prova inteira não passou: tenta uma vez em duas metades
      let m = texto.indexOf('\n\n', texto.length / 2); if (m < 0) m = texto.length >> 1;
      await le(texto.slice(0, m), 'Localizando as questões, parte 1 de 2'); await le(texto.slice(m), 'Localizando as questões, parte 2 de 2');
    }
    if (!regras && !linhas.some(l => l.n != null) && motivo) { linhas = porRegras(); regras = true; log('prova', 'Claude não leu a prova; usou a leitura por regras', { motivo, achadas: linhas.length }); }
    const cab = linhas.find(l => l.concurso || l.cargo) || {};
    if (!linhas.length) { if (regras && !motivo) return 0; throw { code: motivo || 'invalid_json', leitura: true }; }
    const fonte = [S.info.banca_sigla || S.info.banca, ...(regras ? [/^20\d\d, /.test(ctx.nome || '') ? ctx.nome : nomeProva({ url: ctx.url || '', titulo: ctx.nome || '' }).replace(/\.(pdf|docx?|txt)$/i, '').replace(/[_-]+/g, ' ')] : [cab.concurso, cab.ano, cab.cargo])].filter(Boolean).join(', ') + (ctx.ocr ? ' (prova escaneada)' : '');
    let mapa = Curadoria.letras(ctx.url), deOcr = !mapa && /^\[ocr\]/.test(gabTxt || ''); if (!mapa) mapa = gabTxt ? Regras.gabarito(gabTxt, texto, `${ctx.nome || ''} ${nomeProva({ url: ctx.url || '', titulo: '' })}`) : null;
    // gabarito em imagem: o reconhecimento troca B e C por E; as outras letras conferem
    if (mapa && deOcr && !ce) mapa = Object.fromEntries(Object.entries(mapa).filter(x => x[1] !== 'E'));
    if (gabTxt) log('prova', mapa ? 'Gabarito lido' : 'Gabarito não identificado', { respostas: mapa ? Object.keys(mapa).length : 0 });
    // Certo ou errado e múltipla escolha não se misturam no mesmo simulado
    if (sozinho()) { const deCE = mapa ? !Object.values(mapa).some(v => 'ABD'.includes(v)) : (texto.match(/\bjulgue/gi) || []).length >= 4; if (deCE !== !!ce && (mapa || deCE)) throw Object.assign(falha(`as questões são de ${deCE ? 'certo ou errado' : 'múltipla escolha'}, e a prova deste edital é de ${ce ? 'certo ou errado' : 'múltipla escolha'}`), { formato: true }); }
    const { boas, fora } = montar(linhas, texto, pede, { ce, fonte, url: ctx.url || '', gab: regras ? '' : gabTxt, mapa });
    for (const k in fora) S.sim.fora[k] = (S.sim.fora[k] || 0) + fora[k];
    // Poucas questões de cada prova: o que passar do limite fica de reserva e só entra se as outras provas não completarem o simulado
    const ja = new Set([...S.sim.qs, ...S.sim.extra].map(q => q.ch)), limite = Math.max(5, Math.ceil(S.conteudo.total / 5)), porDisc = {}; let n = 0;
    const uso = {}; S.sim.qs.forEach(q => uso[q.disc + q.topico] = (uso[q.disc + q.topico] || 0) + 1); const espera = boas.filter(q => !ja.has(q.ch) && ja.add(q.ch)); if (fixo) espera.sort(() => Math.random() - 0.5);
    while (espera.length) { // primeiro o tópico que ainda tem menos questões
      let k = 0; espera.forEach((q, i) => { if ((uso[q.disc + q.topico] || 0) < (uso[espera[k].disc + espera[k].topico] || 0)) k = i; }); const [q] = espera.splice(k, 1); const m = metas().find(d => d.nome === q.disc); if (m && m.tem < m.meta && n < limite && (q.gab || !ctx.auto) && (porDisc[q.disc] || 0) < Math.max(2, Math.ceil(m.meta / 3))) { S.sim.qs.push(q); n++; porDisc[q.disc] = (porDisc[q.disc] || 0) + 1; uso[q.disc + q.topico] = (uso[q.disc + q.topico] || 0) + 1; } else S.sim.extra.push(q); }
    log('prova', 'Prova aproveitada: ' + fonte, { modo: regras ? 'regras' : 'claude', apontadas: linhas.filter(l => l.n != null).length, conferidas: boas.length, usadas: n, figura: fora.figura, anuladas: fora.anulada, nao_conferem: fora.naoConfere, sem_texto_base: fora.semTexto, com_gabarito: boas.filter(q => q.gab).length });
    S.sim.provas.push({ nome: fonte, url: ctx.url || '', n }); pronto = null; return n;
  }
  const nomeProva = p => /^20\d\d, /.test(p.titulo || '') ? p.titulo : /-prova\.pdf$/i.test(p.url) ? p.url.split('/').pop().replace(/-prova\.pdf$/i, '').replace(/-/g, ' ').slice(0, 70) : p.titulo.slice(0, 70);
  const MOTIVO = { invalid_json: 'a leitura das questões voltou incompleta', upstream_error: 'a leitura demorou demais e caiu', empty_completion: 'a leitura voltou vazia', prompt_too_large: 'a prova é longa demais', response_too_large: 'o arquivo é grande demais', refused: 'o Claude não pôde ler este arquivo' };
  const temGab = t => (t.match(/\(?(correta|gabarito|resposta)\s*:\s*[A-E]\b/gi) || []).length >= 5;

  async function filaDeProvas(eu) {
    if (sozinho()) { if (S.sim.fila) return false; const c = S.info.cargos[S.cargo]; S.sim.fila = Provas.lista(nomesBanca(), c.nome, c.nivel, metas().map(d => d.nome), S.conteudo.ce).map(p => ({ ...p, cur: S.conteudo.ce ? 0 : Curadoria.quantas(p.url, metas()) })).map(p => ({ ...p, cur: p.cur >= 3 ? p.cur + Math.random() * 8 : 0 })).sort((a, b) => b.cur - a.cur || b.nota - a.nota).slice(0, 60); log('prova', 'Provas conhecidas da banca', { banca: S.info.banca_sigla || S.info.banca, provas: S.sim.fila.length }); return true; }
    const sig = nomesBanca().filter(n => n.length <= 14), s = sig[0] || S.info.banca, c = S.info.cargos[S.cargo].nome.replace(/[:/]/g, ' ');
    const falta = metas().filter(d => d.tem < d.meta).sort((a, b) => (b.meta - b.tem) - (a.meta - a.tem));
    const antiga = ANTIGAS[palavras(s)];
    const todas = [`site:arquivos.qconcursos.com ${s} prova ${c}`, `${s} ${S.info.banca} caderno de prova objetiva questões ${c}`, `site:arquivos.qconcursos.com ${s} prova ${S.info.cargos[S.cargo].nivel || ''}`, ...falta.map(d => `${s} prova objetiva ${d.nome} caderno de questões`), ...(antiga ? [`site:arquivos.qconcursos.com ${antiga} prova ${c}`] : [])];
    const lote = todas.slice(S.sim.buscas, S.sim.buscas + 2); S.sim.buscas += lote.length; if (!lote.length) return false;
    S.sim.fila ||= [];
    for (const q of lote) {
      vivo(eu); status('Procurando provas anteriores da banca');
      for (const r of await busca(q, !q.startsWith('site:'))) { const k = chaveURL(r.url); if (!k || S.sim.fila.some(x => chaveURL(x.url) === k)) continue; const nota = notaProva(r, [...nomesBanca(), ...(antiga ? [antiga] : [])], c, 0); if (nota > 3) S.sim.fila.push({ url: r.url, titulo: r.title || '', nota }); }
    }
    S.sim.fila.sort((a, b) => (a.lida ? 1 : 0) - (b.lida ? 1 : 0) || b.nota - a.nota); return true;
  }
  const faltam = () => metas().reduce((s, d) => s + Math.max(0, d.meta - d.tem), 0);

  // No aplicativo, o simulado começa sozinho quando a banca está na lista de provas conhecidas
  function simuladoSozinho() { if (sozinho() && Rede.pode() && (!job || job.onde === 'conteudo') && !S.sim?.qs.length && Provas.tem(nomesBanca()) > 0 && passo === 'simulado') { const links = !!job; geraSimulado(false).then(() => { if (links && !job) buscaLinks(); }); } }
  function geraSimulado(mais) {
    return trabalho('simulado', 'Procurando provas anteriores da banca', async eu => {
      if (!mais || !S.sim) S.sim = novoSim(); marcadas = mais ? marcadas : {}; pronto = null;
      if (S.sim.v !== 2) { S.sim.v = 2; for (const p of S.sim.fila || []) if (!S.sim.provas.some(x => x.url === p.url)) p.lida = false; if (S.sim.fila) S.sim.fila = S.sim.fila.filter(p => notaProva({ url: p.url, title: p.titulo }, nomesBanca(), '', 0) > 0); }
      S.sim.puladas = [];
      const pula = (p, motivo) => { log('prova', 'Prova não usada: ' + nomeProva(p), { motivo }); p.lida = true; S.sim.puladas.push({ nome: nomeProva(p), url: p.url, motivo }); };
      const nomes = [...nomesBanca(), ...nomesBanca().map(n => ANTIGAS[palavras(n)]).filter(Boolean)]; let lidas = 0, secas = 0, travas = 0, abertas = 0, fechou = false;
      const PARA = ['consent_required', 'selection_required', 'server_not_found', 'capability_disabled', 'user_changed', 'not_declared', 'server_not_connected', 'needs_reauth', 'not_in_manifest', 'cancelled', 'approval_required', 'blocked_by_policy', 'held_export', 'not_granted', 'sampling_disabled', 'session_expired', 'sem_claude'];
      const maximo = sozinho() ? 24 : 8;
      while (faltam() > 0 && lidas < maximo && abertas < 40 && secas < (sozinho() ? 8 : 4)) {
        vivo(eu); let p = S.sim.fila?.find(x => !x.lida && !x.imagem);
        if (!p) { if (await filaDeProvas(eu)) continue; p = S.sim.fila?.find(x => !x.lida); if (!p) break; }
        if (sozinho() && !p.cur && !fechou) { fechou = true; completa(); if (!faltam()) break; } // a reserva das provas conferidas vem antes das outras provas
        if (p.cur && !Curadoria.quantas(p.url, metas().filter(d => d.tem < d.meta))) { p.lida = true; continue; } // nada do que ainda falta
        status(`Abrindo a prova ${lidas + 1}: ${nomeProva(p)}`);
        try {
          let txt; try { txt = await textoDoLink(p.url, eu, 40, !p.imagem); } catch (e) { if (e?.escaneado) { p.imagem = true; continue; } throw e; }
          if (txt.length < 4000) { pula(p, 'o arquivo quase não tem texto'); continue; }
          if (!temBanca(p.url.replace(/[-_/.%]/g, ' ') + ' ' + p.titulo + ' ' + txt, nomes)) { pula(p, 'não é da banca do edital'); continue; }
          lidas++; abertas++; let gab = '';
          if (!temGab(txt) && !Curadoria.letras(p.url)) {
            status('Procurando o gabarito desta prova'); let u = '';
            try {
              if (/arquivo_prova\/.*-prova\.pdf$/i.test(p.url)) u = p.url.replace('arquivo_prova', 'arquivo_gabarito').replace(/-prova\.pdf$/i, '-gabarito.pdf');
              else if (!sozinho()) u = (await busca(`gabarito ${nomes[0]} ${p.titulo}`, true, 6)).find(x => /gabarito/i.test(x.url + x.title))?.url || '';
              if (u) { let g = await textoDoLink(u, eu, 12, !sozinho(), true); if (sozinho() && temGab(g)) g = await textoDoLink(u, eu, 12, false); if (temGab(g) || g.length < 60000 && palavras(g).slice(200, 900) !== palavras(txt).slice(200, 900)) gab = g; }
            } catch (e) { if (PARA.includes(e?.code)) throw e; }
          }
          vivo(eu); const n = await extrai(eu, txt, gab, { url: p.url, nome: p.titulo, ocr: p.imagem, auto: sozinho() }); p.lida = true; secas = n ? 0 : secas + 1;
        } catch (e) { // uma prova com problema não derruba o simulado
          if (PARA.includes(e?.code) || eu.ctl.signal.aborted) throw e; if (e?.leitura && ++travas > 1) { pula(p, MOTIVO[e.code] || cod(e)); if (!S.sim.qs.length) throw e; erro.simulado = diz(e); break; }
          if (e?.code === 'rate_limited') { p.lida = false; anota('prova', e, p.url); if (S.sim.qs.length) { erro.simulado = diz(e); break; } throw e; }
          if (e?.formato) { lidas--; secas--; } pula(p, MOTIVO[e?.code] || (e?.aviso ? e.message : `falha ao abrir ou ler o arquivo (código: ${cod(e)})`)); secas++; anota('prova', e, p.url);
        }
        desenha(); salva();
      }
      completa();
      if (!S.sim.qs.length && S.sim.provas.length + S.sim.puladas.length) throw falha(`Provas abertas: ${S.sim.provas.length + S.sim.puladas.length}, mas nenhuma questão pôde ser aproveitada. Veja os motivos em "Provas consultadas", toque em "Buscar mais provas" ou adicione uma prova da banca em PDF.`);
      if (!S.sim.qs.length) throw falha(`Não encontrei na internet provas da banca ${S.info.banca_sigla || S.info.banca} com questões destes tópicos. Se você tiver uma prova anterior em PDF, adicione o arquivo abaixo.`);
    });
  }
  // Completa cada matéria só com a reserva dela mesma. Se ainda faltar, o simulado sai menor e o app avisa
  function completa() {
    // primeiro a reserva das matérias que ainda não fecharam, uma de cada prova por vez; depois o que houver
    const vez = {}, ordem = S.sim.extra.map(q => [q, vez[q.fonte] = (vez[q.fonte] || 0) + 1]).sort((a, b) => !!b[0].gab - !!a[0].gab || a[1] - b[1]).map(x => x[0]), usa = new Set();
    for (const m of metas()) { let k = m.meta - m.tem; for (const q of ordem) if (k > 0 && q.disc === m.nome && marcado(q)) { usa.add(q); k--; } }
    S.sim.qs.push(...usa); S.sim.extra = ordem.filter(q => !usa.has(q));
  }
  const marcado = q => !!S.conteudo.discs.find(d => d.nome === q.disc)?.topicos.some(t => t.t === q.topico && t.sel);
  // Ao mudar os tópicos, as questões acompanham a seleção
  function ajustaSim() { if (!S.sim) return; const t = [...S.sim.qs, ...S.sim.extra]; S.sim.qs = []; S.sim.extra = []; for (const q of t) { const m = marcado(q) && metas().find(d => d.nome === q.disc); (m && m.tem < m.meta ? S.sim.qs : S.sim.extra).push(q); } completa(); }
  function provaDoArquivo(fs) {
    return trabalho('simulado', 'Lendo a prova enviada', async eu => {
      const ps = [], ruins = [], semNome = []; S.sim ||= novoSim(); // um arquivo com problema não derruba os outros
      const fora = (nome, motivo, e) => { ruins.push(`${nome}: ${motivo}`); S.sim.puladas = [...(S.sim.puladas || []).filter(p => p.nome !== nome), { nome, url: '', motivo }]; log('prova', 'Arquivo não usado: ' + nome, { motivo, codigo: e?.code }); };
      for (const f of fs) try { { const txt = await textoDoArquivo(f, eu); ps.push({ nome: f.name, txt, url: f.origem || '', ocr: lido.ocr }); } } catch (e) { if (e?.code || eu.ctl.signal.aborted || fs.length === 1) throw e; fora(f.name, e.message, e); }
      const eGab = p => /gabarito/i.test(p.nome) || (p.txt.length < 12000 && /gabarito/i.test(p.txt.slice(0, 800)));
      const gab = ps.filter(eGab).map(p => p.txt).join('\n\n'), provas = ps.filter(p => !eGab(p)); if (!provas.length) throw falha(ruins.length ? ruins.join(' ') : 'Envie também o caderno de questões, não só o gabarito.');
      const nomes = [...nomesBanca(), ...nomesBanca().map(n => ANTIGAS[palavras(n)]).filter(Boolean)]; let n = 0;
      if (!faltam()) throw falha('O simulado já tem todas as questões. Refaça o simulado para trocar.');
      for (const p of provas) { if (!temBanca(p.nome.replace(/[-_.]/g, ' ') + ' ' + p.txt + ' ' + gab, nomes)) { // muitas provas trazem a banca só no logotipo: recusa se o texto citar outra banca; senão vale a escolha da pessoa
        const outra = Regras.achaBanca(p.txt); if (outra) { fora(p.nome, `a prova parece ser da banca ${outra[0]}, e não da ${S.info.banca_sigla || S.info.banca}`); continue; }
        semNome.push(p.nome); } try { n += await extrai(eu, p.txt, gab, p); } catch (e) { if (!e?.formato) throw e; fora(p.nome, e.message); } }
      completa(); if (n && semNome.length) S.sim.confirmar = [...new Set([...(S.sim.confirmar || []), ...semNome])]; if (ruins.length) erro.simulado = 'Alguns arquivos não foram usados. ' + ruins.join(' '); if (!n) throw falha(ruins.length && !S.sim.qs.length ? ruins.join(' ') : sozinho() ? 'Não encontrei neste arquivo questões dos tópicos que faltam. Confira se é o caderno de questões com texto (não escaneado) e se o cargo é parecido com o seu.' : 'Nenhuma questão deste arquivo corresponde aos tópicos que ainda faltam.');
    });
  }

  // ---------- 5. apostila ----------
  const NIVEL = { resumo: ['Resumida', 220, 5], padrao: ['Padrão', 450, 3], completa: ['Completa', 850, 2] };
  function modelo() {
    const c = S.info.cargos[S.cargo], t = S.cfg.textos;
    return { titulo: 'Apostila', orgao: S.info.orgao || '', banca: S.info.banca || '', cargo: c.nome, dataProva: S.info.data_prova || '', edital: S.info.edital || '',
      partes: escolhidas().map(d => ({ nome: d.nome, topicos: d.topicos.map(x => ({ t: x.t, txt: t ? x.txt : '', notas: !(t && x.txt) && S.cfg.notas !== false ? 6 : 0, ex: x.ex || [], links: (t && x.txt ? x.fontes || [] : []).filter(l => l?.url) })), questoes: d.questoes || 0 })).concat(S.cfg.redacao !== false && Redacao.tem(S.texto) ? [{ nome: 'Redação', redacao: true, topicos: Redacao.capitulo(S.texto).map(a => ({ t: a.titulo, txt: a.txt, ex: [], links: [] })) }] : []), aprox: !!S.conteudo.aprox, sigla: S.info.banca_sigla || '',
      sim: S.incluir && S.sim?.qs.length ? { qs: S.sim.qs.map(q => ({ ...q })), total: S.conteudo.total } : null };
  }
  // Sem IA: texto próprio do app; se não houver, a lei no site oficial; se não houver, o verbete da Wikipédia. O mesmo texto não se repete na apostila
  async function textosSemIA(eu) {
    const nv = S.cfg.nivel, ts = escolhidas().flatMap(d => d.topicos.map(t => [d, t])), usados = new Map(), rede = Rede.pode(); let k = 0, caiu = 0; Estudo.recomeca(); if (S.txv !== 3) { S.txv = 3; for (const [, t] of ts) { t.txt = ''; t.ch = null; } } const conta = { proprios: 0, leis: 0, wikipedia: 0, repetidos: 0, sem: 0 }; let antes = null;
    for (const [d, t] of ts) {
      vivo(eu); k++; if (k % 5 === 1 || rede) status(`Reunindo os textos de estudo: ${k} de ${ts.length}`); if (t.nv !== nv) { t.txt = ''; t.fontes = []; t.ch = null; }
      const ja = ch => usados.get(ch), usa = (ch, titulo) => usados.set(ch, { titulo: titulo || '', t });
      if (t.txt && t.ch) { const rep = t.ch.find(c => usados.has(c) && usados.get(c).t !== t); if (!rep) { t.ch.forEach(c => usa(c)); continue; } }
      const ps = [], fs = [], chs = [], vistos = []; const poe = (ch, titulo, txt, f) => { const a = ja(ch); if (a) { vistos.push(a.t.t); return; } usa(ch); chs.push(ch); ps.push([titulo, txt]); if (f) fs.push(f); };
      const aula = nv === 'resumo' ? null : Aulas.achar(t.t, d.nome); t.ex = aula && !ja('a' + aula.k) ? aula.ex : []; if (aula) { poe('a' + aula.k, aula.titulo, aula.txt); conta.proprios++; }
      const pr = aula ? [] : Estudo.proprios(t.t, d.nome); for (const p of pr) { poe('p' + p.k, p.titulo, p.txt); conta.proprios++; }
      if (rede && !aula && (!pr.length || nv === 'completa')) try { const l = await Estudo.lei(t.t, d.nome, nv, eu.ctl.signal); if (l) { poe(l.chave, l.titulo, l.txt, { titulo: l.titulo, url: l.url, fonte: l.fonte, ok: true }); conta.leis++; } } catch (e) { if (e?.code === 'cancelled') throw e; caiu++; anota('lei', e, t.t.slice(0, 80)); }
      if (rede && !ps.length && !vistos.length && !(antes?.[0] === d && Estudo.generico(t.t))) { const w = await Estudo.wiki(t.t, nv, eu.ctl.signal); if (w) { const f = { titulo: w.titulo, url: w.url, fonte: w.fonte, ok: true }; poe(w.chave, w.titulo, w.txt, f); if (!t.link?.url) t.link = f; conta.wikipedia++; } }
      t.txt = ps.map(([h, x]) => ps.length > 1 ? `## ${h}\n\n${x}` : x).join('\n\n'); if (!t.txt && !vistos.length && antes?.[0] === d && Estudo.generico(t.t)) vistos.push(antes[1].t); if (!t.txt && vistos.length) { t.txt = `Este assunto está explicado no tópico "${corta(vistos[0], 110)}${vistos[0].length > 110 ? '...' : ''}".`; conta.repetidos++; } if (!t.txt) conta.sem++;
      if (t.txt && !/^Este assunto está/.test(t.txt)) antes = [d, t]; t.fontes = fs; t.ch = chs; t.nv = nv; if (k % 10 === 0) salva();
    }
    log('texto', 'Textos de estudo reunidos', { ...conta, falhas: caiu, wikipedia_parou: Estudo.wikiParada() ? 'sim' : null }); avisoTexto = conta.sem ? `${conta.sem} de ${ts.length} tópicos ficaram só com linhas para anotar, porque não achei um texto livre específico${caiu || Estudo.wikiParada() ? ' ou porque o site não respondeu. Tente gerar de novo mais tarde' : ''}.` : '';
  }
  let avisoTexto = '';
  function geraApostila() {
    return trabalho('apostila', 'Montando a apostila', async eu => {
      if (S.cfg.textos && !sozinho()) {
        const [, pal, lote] = NIVEL[S.cfg.nivel], c = S.info.cargos[S.cargo], fila = [];
        for (const d of escolhidas()) { const f = d.topicos.filter(t => !t.txt || t.nv !== S.cfg.nivel); for (let i = 0; i < f.length; i += lote) fila.push([d, f.slice(i, i + lote)]); }
        let k = 0, ruins = 0;
        for (const [d, ts] of fila) {
          vivo(eu); k++;
          let r; try { r = await pergunta(`Escreva o texto de estudo de uma apostila para o cargo ${c.nome} (${S.info.orgao}), prova da banca ${S.info.banca}. Matéria: ${d.nome}.

Escreva um texto original para cada tópico, com cerca de ${pal} palavras: explique o que cai em prova, com definições exatas, exemplos curtos e as confusões mais comuns. Confira na internet leis, números, prazos e datas, e use a redação em vigor. Não copie trechos de sites ou livros; só dispositivos de lei podem ser citados literalmente. Se não tiver certeza de um dado (por exemplo, de uma norma local que você não conseguiu consultar), diga no texto que ele deve ser conferido na norma oficial.

Antes de cada texto, escreva uma linha só com @@@ e o número do tópico. Formatação permitida: "## " para subtítulos, "- " para listas, "**negrito**" para termos-chave e "> " para uma dica de prova. Sem tabelas, sem links, sem repetir o título do tópico, sem introdução nem despedida.

TÓPICOS:
${ts.map((t, i) => `${i + 1}. ${t.t}`).join('\n')}`, { webSearch: true, parcial: true, rotulo: `Escrevendo ${d.nome}: parte ${k} de ${fila.length}` }); }
          catch (e) { if (!['upstream_error', 'empty_completion', 'refused', 'invalid_request'].includes(e?.code) || ++ruins > 3) throw e; anota('texto', e, d.nome); continue; }
          const ps = r.text.split(/^\s*@@@\s*(\d+)\s*$/m);
          for (let i = 1; i < ps.length; i += 2) { const t = ts[+ps[i] - 1], x = ps[i + 1]?.trim(); if (t && x && !(r.truncated && i + 2 >= ps.length)) { t.txt = x; t.nv = S.cfg.nivel; } }
          salva();
        }
      }
      else { S.cfg.textos = true; await textosSemIA(eu); }
      status('Diagramando as páginas'); await monta();
    });
  }
  async function monta(imprimir) {
    await carrega('jspdf/2.5.1/jspdf.umd.min.js');
    const r = await Saida.pdf(modelo(), S.cfg, imprimir); if (imprimir) return r;
    pronto = r; folha = 1; pdfDoc = await (await libPdf()).getDocument({ data: await r.blob.arrayBuffer(), isEvalSupported: false }).promise; return r;
  }
  async function mostraFolhas() {
    const el = $('#folhas'); if (!el || !pdfDoc) return; const dup = S.cfg.face !== 'simples', ps = dup ? (folha === 1 ? [0, 1] : [folha, folha + 1]) : [folha];
    const f = document.createDocumentFragment();
    for (const n of ps) { if (n < 1) continue; const c = document.createElement('canvas'); f.append(c); const p = await pdfDoc.getPage(Math.max(1, Math.min(n || 1, pdfDoc.numPages))), v = p.getViewport({ scale: 1.5 }); c.width = v.width; c.height = v.height; if (n < 1 || n > pdfDoc.numPages) { c.style.visibility = 'hidden'; continue; } await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; }
    if ($('#folhas') === el) { el.replaceChildren(f); $('#n-folha').textContent = dup && folha > 1 && folha < pdfDoc.numPages ? `Páginas ${folha} e ${folha + 1} de ${pdfDoc.numPages}` : `Página ${folha} de ${pdfDoc.numPages}`; }
  }
  const nomeArq = () => ('apostila ' + palavras(S.info.cargos[S.cargo].nome)).replace(/\s+/g, '-').slice(0, 80);
  async function baixa(tipo) {
    delete erro.baixa; let ok = '';
    try {
      status(tipo === 'epub' ? 'Montando o EPUB' : 'Preparando o arquivo'); let data, ext = 'pdf';
      if (tipo === 'epub') { await carrega('jszip/3.10.1/jszip.min.js'); data = await Saida.epub(modelo()); ext = 'epub'; }
      else data = tipo === 'print' ? (await monta(true)).blob : pronto.blob;
      if (tipo === 'print' && window.Android?.imprime) { await mandaArquivo(nomeArq() + '.pdf', data); const abriu = new Promise(f => { window.arquivoSalvo = f; }); Android.imprime(S.cfg.papel, S.cfg.face !== 'simples'); if (await abriu !== 'ok') throw { code: 'impressao' }; log('arquivo', 'Tela de impressão aberta', { papel: S.cfg.papel }); ok = `Escolha a impressora na tela que abriu. Deixe o tamanho em 100%${S.cfg.face !== 'simples' ? ' e, se houver a opção, frente e verso virando na borda longa' : ''}.`; }
      else await downloads.save({ filename: nomeArq() + (tipo === 'print' ? '-impressao' : '') + '.' + ext, data });
      ok ||= tipo === 'print' ? `Arquivo de impressão salvo. Abra o PDF e imprima em tamanho real (100%, sem "ajustar à página")${S.cfg.face === 'duplex' ? ', frente e verso, virando na borda longa' : ', só frente'}.` : 'Arquivo salvo.';
    } catch (e) { log('erro', 'Não salvou o arquivo ' + tipo, detalhe(e)); if (e?.code !== 'declined') erro.baixa = e?.code === 'host_unavailable' ? 'Este aplicativo não consegue salvar arquivos. Abra o app no navegador do celular ou no computador.' : e?.code === 'impressao' ? 'Não foi possível abrir a tela de impressão. Toque em Baixar PDF e imprima o arquivo.' : 'Não foi possível salvar o arquivo. Tente de novo.'; }
    status(''); avisoOk = ok; desenha();
  }
  let avisoOk = '';

  // ---------- telas ----------
  function vai(p) { passo = p; try { history.replaceState(null, '', '#' + p); } catch {} desenha(); scrollTo(0, 0); }
  const pode = p => p === 'edital' || (p === 'cargo' && S?.info) || (S?.conteudo && (p === 'conteudo' || escolhidas().length));
  const eErro = k => erro[k] ? `<p class="aviso erro" role="alert">${esc(erro[k])} <button class="b t" data-a="verlog">Ver log</button></p>` : '';
  const ocupado = k => job?.onde === k;
  const fato = (a, b) => b ? `<div${String(b).length > 150 ? ' class="longo"' : ''}><dt>${a}</dt><dd>${esc(b)}</dd></div>` : '';

  const T = {
    edital() {
      $('.abre .lado').hidden = sozinho() && !Rede.pode();
      $('#edital-extra').innerHTML = eErro('edital') + (erro.edital && escolhaDoc ? `<div class="salvos">${escolhaDoc.map((d, i) => `<div class="salvo"><button class="cargo" data-a="doc" data-v="${i}"><b>${esc(d.texto)}</b><span class="d">${esc(hostDe(d.url))}</span></button></div>`).join('')}</div>` : '') + (erro.edital && ondeAbrir && Rede.pode() ? '<div class="acoes"><button class="b s" data-a="navega">Abrir a página e tocar no PDF</button></div>' : '') + (NO_CLAUDE ? `<label class="sim" style="margin-top:4px"><input type="checkbox" class="bola" id="semia" ${semIA ? 'checked' : ''}><span><b>Modo sem IA</b><br><small class="sub">Lê o edital e as provas por regras, no próprio aparelho, como na versão para baixar. Não usa o Claude nem o Firecrawl.</small></span></label>` : '<p class="sub">Tudo é lido no seu aparelho, inclusive documentos escaneados. O edital e as provas não são enviados para lugar nenhum, e não é preciso ter conta.</p>') + (salvos?.length ? `<h2 style="margin:8px 0 16px">Seus estudos</h2><div class="salvos">` + salvos.map(x => `<div class="salvo"><button class="cargo" data-a="abrir" data-v="${esc(x.id)}"><b>${esc(x.nome || 'Edital')}</b><span class="d">${esc(x.cargo || 'Cargo ainda não escolhido')}</span></button><button class="b t" data-a="apagar" data-v="${esc(x.id)}">${apaga === x.id ? 'Confirmar exclusão' : 'Excluir'}</button></div>`).join('') + '</div>' : '');
    },
    cargo() {
      const f = S.info, cr = f.cronograma || [];
      return `<h2>${esc(f.orgao || 'Edital')}</h2>
      <dl class="fatos">${fato('Banca', f.banca_sigla && f.banca && !f.banca.includes(f.banca_sigla) ? `${f.banca} (${f.banca_sigla})` : f.banca || 'Não informada no edital')}${fato('Data da prova', f.data_prova || 'Não informada no edital')}${fato('Inscrições', f.inscricoes)}${fato('Taxa', f.taxa)}${fato('Edital', f.edital)}${fato('Validade', f.validade)}${fato('Local de prova', f.local_prova)}${fato('Total de vagas', f.vagas_total)}${fato('Benefícios', f.beneficios || 'Não informados no edital')}${fato('Reserva de vagas', f.cotas)}${fato('Etapas', (f.etapas || []).join('; '))}</dl>
      ${cr.length ? `<details><summary><b>Datas do cronograma (${cr.length})</b></summary><dl class="fatos" style="margin-top:12px">${cr.map(x => fato(esc(x.evento), x.data)).join('')}</dl></details>` : ''}
      ${f.regras ? `<details ${f.banca ? '' : 'open'}><summary><b>Conferir e corrigir os dados</b></summary><p class="sub">O edital foi lido por regras, sem IA. Compare com o documento e corrija o que estiver diferente.</p><div class="opc" style="margin-top:14px">${[['orgao', 'Órgão'], ['banca', 'Banca'], ['banca_sigla', 'Sigla da banca'], ['data_prova', 'Data da prova'], ['inscricoes', 'Inscrições'], ['taxa', 'Taxa']].map(([k, n]) => `<label>${n}<input type="text" data-f="${k}" id="f-${k}" value="${esc(f[k] || '')}"></label>`).join('')}</div></details>` : ''}
      <div><h2>Escolha o cargo</h2><p class="sub">${f.cargos.length} ${f.cargos.length === 1 ? 'cargo encontrado' : 'cargos encontrados'} no edital.${f.cortado ? ' A lista pode estar incompleta: o edital é muito longo.' : ''}</p></div>
      ${S.escaneado ? '<p class="aviso">Este edital é escaneado e o texto foi reconhecido pelo aparelho. Números pequenos em tabelas, como as vagas, podem sair errados ou faltar: confira no documento.</p>' : f.cargos.some(c => !c.vagas) && f.regras ? `<p class="aviso">Não encontrei no texto a quantidade de vagas ${f.cargos.some(c => c.vagas) ? 'de alguns cargos' : 'por cargo'}. Confira a tabela de vagas do edital.</p>` : ''}
      ${eErro('cargo')}
      ${f.cargos.length > 8 ? `<input type="text" id="filtro" aria-label="Filtrar cargos" placeholder="Filtrar cargos pelo nome" value="${esc(filtro)}">` : ''}
      <div id="cargos">${T.cargos()}</div>
      ${f.regras || semConteudo ? `<details ${semConteudo || f.semConteudo ? 'open' : ''}><summary><b>O cargo ou o conteúdo não apareceu?</b></summary><p class="sub">Copie do edital o conteúdo programático do seu cargo e cole aqui, com o nome de cada matéria em uma linha.</p><textarea id="colado" rows="7" aria-label="Conteúdo programático" style="margin:12px 0"></textarea><button class="b s" data-a="colado">Usar este conteúdo</button></details>` : ''}`;
    },
    cargos: () => S.info.cargos.map((c, i) => [c, i]).filter(([c]) => palavras(c.nome).includes(palavras(filtro))).map(([c, i]) => `<button class="cargo ${S.cargo === i ? 'on' : ''}" data-a="cargo" data-v="${i}" ${ocupado('cargo') ? 'disabled' : ''}><span class="bola"></span><b>${esc(c.nome)}</b>
      <span class="d">${[c.nivel, c.vagas && 'Vagas: ' + c.vagas, c.salario && 'Salário: ' + c.salario, c.beneficios && 'Benefícios: ' + c.beneficios, c.carga && 'Carga horária: ' + c.carga, c.taxa && 'Taxa: ' + c.taxa, c.local].filter(Boolean).map(esc).join(' · ')}</span>${c.requisitos ? `<span class="d">Requisitos: ${esc(c.requisitos)}</span>` : ''}</button>`).join('') || '<p class="sub">Nenhum cargo com esse nome.</p>',
    conteudo() {
      const C = S.conteudo, ts = C.discs.flatMap(d => d.topicos), sel = ts.filter(t => t.sel).length, sem = ts.filter(t => !t.link?.url).length;
      return `<div><h2>${esc(S.info.cargos[S.cargo].nome)}</h2><p class="sub" style="margin-top:8px">Prova objetiva com ${C.total} questões${C.ce ? ' de certo ou errado' : ` de ${C.alternativas} alternativas`}${C.duracao ? `, duração de ${esc(C.duracao)}` : ''}. ${esc(C.criterio || '')}</p></div>
      ${C.totalLido ? '' : '<p class="aviso">O edital não informa a quantidade de questões de forma clara. Usei 50: ajuste na etapa do simulado.</p>'}${C.regras ? '<p class="aviso">Lista montada por regras, sem IA. Compare com o edital e desmarque o que não for do seu cargo.</p>' : ''}${C.cortado ? '<p class="aviso">A lista pode estar incompleta, porque o conteúdo é muito longo. Confira o final com o edital.</p>' : ''}
      ${eErro('conteudo')}
      <div class="acoes"><button class="b" data-a="ir" data-v="simulado" ${sel ? '' : 'disabled'}>Continuar com ${sel} ${sel === 1 ? 'tópico' : 'tópicos'}</button><button class="b t" data-a="todos">${sel === ts.length ? 'Desmarcar todos' : 'Marcar todos'}</button>${sem && !ocupado('conteudo') && (!sozinho() || Rede.pode()) ? `<button class="b t" data-a="links">Procurar material para ${sem} ${sem === 1 ? 'tópico' : 'tópicos'}</button>` : ''}</div>
      ${C.discs.map((d, i) => { const n = d.topicos.filter(t => t.sel).length, f = d.topicos.filter(t => t.link && !t.link.url).length; return `<div class="disc"><header><input type="checkbox" class="bola" id="d${i}" data-d="${i}" aria-label="Marcar ${esc(d.nome)} inteira" ${n === d.topicos.length ? 'checked' : ''} ${n && n < d.topicos.length ? 'data-meio' : ''}><button class="seta" data-a="dobra" data-v="${i}" aria-expanded="${!!aberta(i)}"><span><h3>${esc(d.nome)}</h3><small>${n} de ${d.topicos.length} tópicos${d.questoes ? ` · ${C.aprox ? 'cerca de ' : ''}${d.questoes} questões na prova` : ''}${job ? '' : ` · ${sozinho() ? `${d.topicos.filter(t => Aulas.achar(t.t, d.nome) || Estudo.proprios(t.t, d.nome).length).length} com matéria no app` : `${d.topicos.filter(t => t.link?.url).length} com material`}`}</small></span></button>${f && !job && !sozinho() ? `<button class="b t" data-a="links" data-v="${i}">Procurar melhor, um por um (${f})</button>` : ''}</header>
        ${!aberta(i) ? '' : d.topicos.map((t, j) => `<div class="top"><input type="checkbox" class="bola" id="t${i}-${j}" data-d="${i}" data-t="${j}" ${t.sel ? 'checked' : ''}><label for="t${i}-${j}">${esc(t.t)}</label>${sozinho() ? `<details class="ler" data-ler="${i}-${j}"><summary>Ler a matéria</summary><div>Abrindo…</div></details>` : ''}<div class="mat">${t.link?.url ? `${sozinho() ? '<small>Para ir além:</small> ' : ''}${lk(t.link.url, t.link.titulo)}<small>${esc(t.link.fonte)}${t.link.ok ? '' : ' · confira se o link abre'}</small>` : !t.link && ocupado('conteudo') ? '<small>Procurando material…</small>' : `${lk(Catalogo.pesquisa(t.t, d.nome), 'Pesquisar em fontes confiáveis')}<small>Abre uma busca só em sites públicos e gratuitos</small>`}</div></div>`).join('')}</div>`; }).join('')}
      <div class="acoes"><button class="b" data-a="ir" data-v="simulado" ${sel ? '' : 'disabled'}>Continuar para o simulado</button></div>`;
    },
    simulado() {
      const m = metas(), s = S.sim, n = s?.qs.length || 0, tot = S.conteudo.total, oc = ocupado('simulado'), semG = s?.qs.filter(q => !q.gab).length || 0, f = s?.fora || {}, desc = Object.values(f).reduce((a, b) => a + b, 0), b = S.info.banca_sigla || S.info.banca;
      const autom = sozinho() && Rede.pode(), temLista = autom && Provas.tem(nomesBanca()) > 0, resta = !s?.fila || s.fila.some(p => !p.lida), semBusca = !temLista && (!autom || sozinho()), enviaProva = `<label class="b ${semBusca ? '' : 's'}" style="cursor:pointer">Adicionar prova em PDF<input type="file" class="oculto" id="prova" multiple accept=".pdf,.docx,.txt" ${oc || !b ? 'disabled' : ''}></label>`;
      return `<div><h2>Simulado ${b ? 'da banca ' + esc(b) : ''}</h2><p class="sub" style="margin-top:8px">Só entram questões de provas anteriores da banca, copiadas da prova original e conferidas com o texto dela. O app não inventa questões.</p></div>
      ${autom && b && !oc && n < tot && (s && !resta || !temLista) ? `<div class="painel"><h3>${temLista ? 'Faltam questões?' : 'Provas desta banca'}</h3><p class="sub">${temLista ? 'O app já usou as provas que conhece desta banca.' : `O app não tem uma lista de provas da banca ${esc(b)}.`} Abra o site de provas, escolha uma prova e toque em baixar o caderno e o gabarito: ao voltar, o app lê os dois.</p><div class="acoes"><button class="b s" data-a="navega" data-v="${esc(Provas.pagina(b))}">Abrir site de provas</button></div></div>` : ''}
      ${sozinho() && !autom && b && n < tot ? `<div class="painel"><h3>Como montar o simulado</h3><ol style="margin:0;padding-left:22px;display:grid;gap:8px"><li>Procure provas anteriores da banca e baixe o caderno de questões e o gabarito em PDF.</li><li>Toque em "Adicionar prova em PDF" e escolha os dois arquivos juntos.</li><li>Repita com outras provas até completar as ${tot} questões.</li></ol><div class="acoes"><a class="b s" style="text-decoration:none" href="${esc(Catalogo.provas(b, S.info.cargos[S.cargo].nome))}" target="_blank" rel="noopener">Procurar provas da banca</a></div></div>` : ''}
      ${b ? '' : '<p class="aviso erro">O edital não informa a banca. Sem ela não dá para montar o simulado.</p>'}
      ${eErro('simulado')}
      <div class="painel"><div class="placar"><p><strong>${n} de ${tot}</strong>questões reais encontradas</p><label for="total">Questões do simulado<input type="text" inputmode="numeric" id="total" value="${tot}" ${oc ? 'disabled' : ''}><small class="sub" style="font-weight:400">${S.conteudo.totalLido ? 'O edital prevê ' + (S.conteudo.edTotal || tot) : 'O edital não informa a quantidade'}</small></label></div>
      <div class="conta">${m.map(d => `<div><span>${esc(d.nome)}</span><b>${d.tem > d.meta ? `${d.tem} (previsto ${d.meta})` : `${d.tem} de ${d.meta}`}</b><i><u style="width:${d.meta ? Math.min(100, d.tem / d.meta * 100) : d.tem ? 100 : 0}%"></u></i></div>`).join('')}</div></div>
      <div class="acoes">${semBusca ? '' : !s || autom && !s.fila ? `<button class="b" data-a="${s ? 'mais' : 'simular'}" ${b && !oc ? '' : 'disabled'}>Gerar simulado</button>` : n < tot && resta ? `<button class="b" data-a="mais" ${oc ? 'disabled' : ''}>Buscar mais provas</button>` : ''}${semBusca ? enviaProva : ''}${s && !oc ? `<button class="b t" data-a="${semBusca ? 'limpasim' : 'simular'}">${semBusca ? 'Esvaziar o simulado' : 'Refazer do zero'}</button>` : ''}</div>
      ${sozinho() ? `<p class="sub">${temLista ? 'O app monta sozinho um banco de questões da banca, com provas públicas, e guarda no aparelho. De cada prova saem poucas questões, sempre com a fonte. ' : ''}As provas são lidas no seu aparelho. As provas de áreas como Psicologia e Administração foram conferidas à mão, questão por questão; nas outras, o app escolhe o tópico pelas palavras da questão e pode errar.</p>` : ''}<p class="sub" ${sozinho() ? 'hidden' : ''}>A busca de provas usa o seu conector Firecrawl, que cobra de 1 a 2 créditos por busca e, na maioria dos casos, 1 por prova baixada (provas escaneadas custam 1 por página). Provas em PDF que você envia não gastam créditos.</p>
      ${s && !oc && n && n < tot ? `<p class="aviso">Encontrei ${n} de ${tot} questões reais. As ${tot - n} que faltam não foram preenchidas com questões inventadas nem de outra matéria: ${semBusca || !resta ? '' : 'busque mais provas ou '}adicione ${sozinho() ? 'mais provas' : 'uma prova'} da banca em PDF.</p>` : ''}
      ${s?.provas.some(p => / \(prova escaneada\)$/.test(p.nome) && p.n) ? '<p class="aviso">Algumas questões vêm de provas escaneadas, marcadas na fonte. O reconhecimento do texto pode trocar letras ou a ordem de palavras: em caso de dúvida, abra a prova original pelo link.</p>' : ''}
      ${s?.confirmar?.length && n ? `<p class="aviso">O texto de ${esc(s.confirmar.join(', '))} não cita a banca. Usei porque você enviou: confira na capa se a prova é mesmo da ${esc(b)}.</p>` : ''}
      ${semG ? `<p class="aviso">${semG} ${semG === 1 ? 'questão está' : 'questões estão'} sem gabarito localizado. Elas aparecem assim também no gabarito final.</p>` : ''}
      ${n ? `<fieldset style="border:0;padding:0;margin:0"><legend style="padding:0 0 6px"><h3>Incluir o simulado na apostila?</h3></legend><label class="sim"><input type="radio" class="bola" name="inc" value="1" ${S.incluir ? 'checked' : ''}>Sim, com cartão-resposta e gabarito no final</label><label class="sim"><input type="radio" class="bola" name="inc" value="0" ${S.incluir ? '' : 'checked'}>Não, só o conteúdo de estudo</label></fieldset>` : ''}
      <div class="acoes"><button class="b ${n ? '' : 's'}" data-a="ir" data-v="apostila">${n ? 'Continuar para a apostila' : 'Seguir sem simulado'}</button></div>
      ${s && s.provas.length + (s.puladas?.length || 0) ? `<details ${n ? '' : 'open'}><summary><b>Provas consultadas (${s.provas.length + (s.puladas?.length || 0)})</b></summary><ul>${(s.puladas || []).map(p => `<li>${lk(p.url, p.nome)}: não usada, ${esc(p.motivo)}</li>`).join('')}${s.provas.map(p => `<li>${p.url ? lk(p.url, p.nome) : esc(p.nome)}: ${p.n} questões usadas</li>`).join('')}</ul>${desc ? `<p class="sub">${desc} questões ficaram de fora por serem anuladas, dependerem de imagem ou não baterem com o texto original.</p>` : ''}</details>` : ''}
      ${semBusca ? '' : `<details><summary><b>Tenho uma prova e quero usar</b></summary><p class="sub">Opcional. O app já monta o simulado sem isso.</p><div class="acoes">${enviaProva}</div></details>`}
      ${n ? `<div>${T.questoes()}</div>` : ''}`;
    },
    questoes: () => Saida.ordenar({ qs: S.sim.qs }).map(q => { const m = marcadas[q.ch]; return (q.novaDisc ? `<h3 style="margin-top:26px;font-size:22px">${esc(q.disc)}</h3>` : '') + `<article class="q"><div><h3>Questão ${q.num}</h3><small>${q.url ? lk(q.url, Saida.fonteQ(q)) : esc(Saida.fonteQ(q))}</small></div>${q.base ? `<details ${q.abre ? 'open' : ''}><summary>Texto de apoio</summary>${q.base.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</details>` : ''}${q.enunciado.split('\n').map(p => `<p>${esc(p)}</p>`).join('')}<div>${q.alts.map((a, i) => { const l = Saida.letra(q, i); return `<button class="alt ${m === l ? 'm' : ''} ${m && q.gab === l ? 'c' : ''}" data-a="marca" data-q="${esc(q.ch)}" data-v="${l}" aria-pressed="${m === l}"><b>${l}</b><span>${esc(a)}</span></button>`; }).join('')}</div>${m ? `<p role="status"><b>${!q.gab ? 'Gabarito não localizado para esta questão.' : m === q.gab ? 'Resposta certa.' : `Resposta errada. O gabarito é ${q.gab}.`}</b></p>` : ''}</article>`; }).join(''),
    apostila() {
      const c = S.cfg, ts = escolhidas().flatMap(d => d.topicos), feitos = ts.filter(t => t.txt && t.nv === c.nivel).length, oc = ocupado('apostila'), n = S.sim?.qs.length || 0, mg = Saida.margens(c);
      const op = (id, rot, os) => `<label>${rot}<select id="c-${id}" data-c="${id}" ${oc ? 'disabled' : ''}>${os.map(([v, t]) => `<option value="${v}" ${String(id === 'notas' ? +(c.notas !== false) : id === 'redacao' ? +(c.redacao !== false) : id === 'nivel' && !c.textos ? 'sem' : c[id]) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
      return `<div><h2>Sua apostila</h2><p class="sub" style="margin-top:8px">${ts.length} tópicos${n ? S.incluir ? `, simulado com ${n} questões, cartão-resposta e gabarito` : ', sem o simulado' : ', sem simulado'}.</p></div>
      ${eErro('apostila')}
      <div class="painel"><div class="opc">${op('papel', 'Papel', [['a4', 'A4 (21 × 29,7 cm)'], ['a5', 'A5 (14,8 × 21 cm)'], ['carta', 'Carta (21,6 × 27,9 cm)']])}${op('enc', 'Encadernação', [['espiral', 'Espiral ou wire-o'], ['colada', 'Lombada colada'], ['grampo', 'Grampo ou pasta'], ['nenhuma', 'Sem encadernação']])}${op('face', 'Impressão', [['duplex', 'Frente e verso'], ['simples', 'Só frente']])}${op('corpo', 'Tamanho da letra', [[10, 'Menor (10)'], [11, 'Normal (11)'], [12.5, 'Maior (12,5)']])}${op('nivel', 'Textos de estudo', Object.entries(NIVEL).map(([k, v]) => [k, sozinho() ? { resumo: 'Resumida: só o essencial', padrao: 'Completa: matéria, exemplos e exercícios', completa: 'Completa, com a lei junto' }[k] : `${v[0]}: ${v[1]} palavras por tópico`]).concat(sozinho() ? [] : [['sem', 'Sem textos, só tópicos e links']]))}${sozinho() ? op('notas', 'Tópicos sem texto', [['1', 'Com linhas para escrever'], ['0', 'Sem linhas']]) : ''}${Redacao.tem(S.texto) ? op('redacao', 'Capítulo de redação', [['1', 'Incluir'], ['0', 'Não incluir']]) : ''}</div>
      <p class="sub">Margem da encadernação: ${(mg.dentro / 10).toLocaleString('pt-BR')} cm. Margem de fora: ${(mg.fora / 10).toLocaleString('pt-BR')} cm.${c.face === 'duplex' ? ' Elas se alternam entre frente e verso, e cada matéria começa em uma página da direita.' : ''}</p></div>
      ${n ? `<label class="sim"><input type="checkbox" class="bola" id="inc2" ${S.incluir ? 'checked' : ''}>Incluir o simulado na apostila</label>` : ''}
      <div class="acoes"><button class="b ${pronto ? 's' : ''}" data-a="gerar" ${oc ? 'disabled' : ''}>${pronto ? 'Gerar de novo' : c.textos && !sozinho() && feitos && feitos < ts.length ? `Continuar (${feitos} de ${ts.length} textos prontos)` : 'Gerar apostila'}</button></div>
      ${pronto && !oc ? `<div class="acoes">${downloads ? '<button class="b" data-a="baixar" data-v="pdf">Baixar PDF</button><button class="b" data-a="baixar" data-v="epub">Baixar EPUB</button><button class="b" data-a="baixar" data-v="print">Imprimir</button>' : '<p class="aviso">Para salvar arquivos, abra este app no navegador ou no aplicativo do Claude, com a sua conta.</p>'}</div>${eErro('baixa')}${avisoOk ? `<p class="aviso" role="status">${esc(avisoOk)}</p>` : ''}
      <div class="prev"><div class="folhas" id="folhas"></div><div class="acoes"><button class="b s" data-a="folha" data-v="-1">Anterior</button><span id="n-folha"></span><button class="b s" data-a="folha" data-v="1">Próxima</button></div></div>` : ''}
      ${sozinho() ? `${avisoTexto && pronto ? `<p class="aviso">${esc(avisoTexto)}</p>` : ''}<p class="sub">Os textos vêm de três fontes livres: textos escritos para este app, leis no site oficial do Planalto e verbetes da Wikipédia, sempre com o crédito. Os textos foram revistos em dezembro de 2026: confira leis e prazos na fonte oficial antes da prova.</p>` : c.textos ? '<p class="sub">Os textos de estudo são escritos pelo Claude com consulta à internet. Confira leis e prazos na fonte oficial antes da prova.</p>' : ''}`;
    }
  };
  let filtro = '', apaga = null, abertas = {};
  const aberta = i => abertas[S.id + i] ?? (i === 0 || S.conteudo.discs.flatMap(d => d.topicos).length <= 25);
  function desenha() {
    if (!pode(passo)) passo = 'edital';
    $('#etapas').innerHTML = PASSOS.map(([p, n], i) => { const at = PASSOS.findIndex(x => x[0] === passo); return `<button data-a="ir" data-v="${p}" ${pode(p) ? '' : 'disabled'} ${p === passo ? 'aria-current="step"' : ''} class="${i < at || (pode(PASSOS[i + 1]?.[0]) && i < 2) ? 'ok' : ''}"><i aria-hidden="true">${'ABCDE'[i]}</i>${n}</button>`; }).join('');
    const foco = document.activeElement?.id;
    for (const [p] of PASSOS) { const el = $('#v-' + p); el.hidden = p !== passo; if (p === passo) { const h = T[p](); if (h != null) el.innerHTML = h; } }
    document.querySelectorAll('[data-meio]').forEach(x => x.indeterminate = true);
    if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
    if (passo === 'apostila' && pronto) mostraFolhas();
    $('#etapas [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  const leEdital = (onde, fn) => (escolhaDoc = ondeAbrir = null, trabalho)('edital', onde, async eu => { await fn(eu); vivo(eu); await analisa(eu); });
  const leLink = u => leEdital('Abrindo o link', async eu => novo(await textoDoLink(u, eu), hostDe(u), u));
  // PDFs que a pessoa tocou no navegador do aplicativo
  window.arquivosDoNavegador = async j => {
    const l = JSON.parse(j); if (!l.length) return; const fs = [];
    for (const x of l) { const f = new File([await (await fetch('rede/' + x.id)).arrayBuffer()], x.nome && /\.\w{3,4}$/.test(x.nome) ? x.nome : (x.nome || 'documento') + '.pdf', { type: 'application/pdf' }); f.origem = x.url; fs.push(f); Android.esquece(x.id); }
    if (passo === 'simulado' && S?.conteudo) provaDoArquivo(fs); else leEdital('Abrindo o arquivo', async eu => novo(await textoDoArquivo(fs[0], eu), fs[0].name, fs[0].origem));
  };
  const doArquivo = f => f && leEdital('Abrindo o arquivo', async eu => novo(await textoDoArquivo(f, eu), f.name));
  const ACAO = {
    doc: v => leLink(escolhaDoc[v].url), navega: v => Android.navega(v || ondeAbrir),
    ir: v => { avisoOk = ''; vai(v); if (v === 'simulado') simuladoSozinho(); }, parar: () => job?.ctl.abort(), abrir: v => abre(v), cargo: v => S.conteudo && S.cargo === +v ? vai('conteudo') : lerConteudo(+v),
    apagar: async v => { if (apaga !== v) { apaga = v; return desenha(); } apaga = null; const x = salvos.find(s => s.id === v); salvos = salvos.filter(s => s.id !== v); if (S?.id === v) { clearTimeout(tSalva); S = null; } desenha(); try { for (let i = 0; i < (x.n || 0); i++) await base.doc(v).collection('c').doc('p' + i).delete(); await base.doc(v).delete(); } catch { erro.edital = 'Não foi possível excluir. Tente de novo.'; salvos.unshift(x); desenha(); } },
    verlog: () => { logAviso = ''; desenhaLog(); $('#log').showModal(); $('#log').scrollTop = 0; }, fechalog: () => $('#log').close(),
    filtralog: () => { soErros = !soErros; desenhaLog(); }, limpalog: () => { logAntes = []; LOG.length = 0; log('app', 'Log limpo', { versao: VERSAO }); desenhaLog(); },
    copialog: async () => { const t = textoLog(); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const a = document.createElement('textarea'); a.value = t; $('#log').append(a); a.select(); try { ok = document.execCommand('copy'); } catch { } a.remove(); } logAviso = ok ? 'Log copiado. Cole na conversa.' : 'Não deu para copiar aqui. Use Baixar log.'; desenhaLog(); },
    baixalog: async () => { try { await downloads.save({ filename: 'log-edital-apostila.txt', data: new Blob([textoLog()], { type: 'text/plain' }) }); logAviso = 'Log salvo.'; } catch (e) { logAviso = e?.code === 'declined' ? '' : 'Não foi possível salvar o arquivo. Use Copiar log.'; } desenhaLog(); },
    dobra: v => { abertas[S.id + v] = !aberta(+v); const y = scrollY; desenha(); scrollTo(0, y); document.querySelector(`.seta[data-v="${v}"]`)?.focus({ preventScroll: true }); },
    todos: () => { const ts = S.conteudo.discs.flatMap(d => d.topicos), v = !ts.every(t => t.sel); ts.forEach(t => t.sel = v); mudou(); }, links: v => buscaLinks(v == null ? undefined : +v),
    colado: usaConteudoColado, limpasim: () => { S.sim = null; marcadas = {}; mudou(); },
    simular: () => geraSimulado(false), mais: () => geraSimulado(true), marca: (v, el) => { marcadas[el.dataset.q] = v; const y = scrollY; desenha(); scrollTo(0, y); document.querySelector(`[data-q="${el.dataset.q}"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
    gerar: () => { avisoOk = ''; geraApostila(); }, baixar: v => baixa(v), folha: v => { const dup = S.cfg.face !== 'simples', p = dup ? (folha === 1 ? 2 : folha + 2 * v) : folha + +v; folha = v < 0 && folha <= 2 ? 1 : folha === 1 && v > 0 ? 2 : Math.max(1, Math.min(p, pdfDoc.numPages)); mostraFolhas(); }
  };
  function mudou() { ajustaSim(); pronto = null; const y = scrollY; desenha(); scrollTo(0, y); salva(); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACAO[b.dataset.a](b.dataset.v, b); });
  document.addEventListener('input', e => { if (e.target.id === 'filtro') { filtro = e.target.value; $('#cargos').innerHTML = T.cargos(); } });
  // Matéria do tópico dentro do app: o texto próprio abre na hora; os outros vêm da lei oficial ou da Wikipédia
  const lidasAqui = new Map();
  document.addEventListener('toggle', async e => {
    const el = e.target; if (!el.open || !el.dataset?.ler) return; const [i, j] = el.dataset.ler.split('-').map(Number), d = S.conteudo.discs[i], t = d.topicos[j], caixa = el.querySelector('div'), ch = S.id + d.nome + t.t;
    let x = lidasAqui.get(ch); if (!x) {
      const aula = Aulas.achar(t.t, d.nome), pr = aula ? [aula] : Estudo.proprios(t.t, d.nome); x = pr.map(p => (pr.length > 1 ? `## ${p.titulo}\n\n` : '') + p.txt).join('\n\n');
      if (!x && Rede.pode()) { caixa.textContent = 'Buscando um texto livre sobre este tópico…'; const sinal = new AbortController().signal; try { x = (await Estudo.lei(t.t, d.nome, 'padrao', sinal))?.txt; } catch { } if (!x) try { Estudo.recomeca(); x = (await Estudo.wiki(t.t, 'padrao', sinal))?.txt; } catch { } }
      if (x) lidasAqui.set(ch, x);
    }
    caixa.innerHTML = x ? (Saida.html(x) + Saida.exHtml(Aulas.achar(t.t, d.nome)?.ex)).replace(/<(\/?)h[23]\b/g, '<$1h4') : '<p>Não encontrei um texto livre específico para este tópico. Use o material indicado acima.</p>';
  }, true);
  document.addEventListener('change', e => {
    const x = e.target;
    if (x.id === 'arquivo') { const f = x.files[0]; if (f) f.indice = 0; x.value = ''; doArquivo(f); }
    else if (x.id === 'prova') { const f = [...x.files]; f.forEach((a, i) => { a.indice = i; }); if (f.length) provaDoArquivo(f); }
    else if (x.id === 'semia') { semIA = x.checked; log('app', semIA ? 'Modo sem IA ligado' : 'Modo sem IA desligado'); erro = {}; desenha(); }
    else if (x.dataset.f) { S.info[x.dataset.f] = x.value.trim(); if (x.dataset.f.startsWith('banca')) S.info.banca_nomes = Regras.achaBanca(`${S.info.banca} ${S.info.banca_sigla} `.repeat(3)) || []; pronto = null; const y = scrollY; desenha(); scrollTo(0, y); $('#v-cargo details:has([data-f])').open = true; salva(); }
    else if (x.dataset.t != null) { S.conteudo.discs[x.dataset.d].topicos[x.dataset.t].sel = x.checked; mudou(); }
    else if (x.dataset.d != null) { S.conteudo.discs[x.dataset.d].topicos.forEach(t => t.sel = x.checked); mudou(); }
    else if (x.dataset.c) { if (x.dataset.c === 'notas' || x.dataset.c === 'redacao') S.cfg[x.dataset.c] = x.value === '1'; else if (x.dataset.c === 'nivel') { S.cfg.textos = x.value !== 'sem'; S.cfg.nivel = x.value; } else S.cfg[x.dataset.c] = x.dataset.c === 'corpo' ? +x.value : x.value; avisoOk = ''; mudou(); }
    else if (x.name === 'inc') { S.incluir = x.value === '1'; mudou(); } else if (x.id === 'inc2') { S.incluir = x.checked; mudou(); }
    else if (x.id === 'total') { const n = parseInt(x.value); S.conteudo.edTotal ??= S.conteudo.total; if (n > 0 && n <= 200) S.conteudo.total = n; mudou(); }
  });
  $('#f-edital').addEventListener('submit', e => {
    e.preventDefault(); let u = $('#link').value.trim(); if (!u) return; if (!/^https?:/i.test(u)) u = 'https://' + u;
    if (!hostDe(u)) { erro.edital = 'Este link não parece válido.'; return desenha(); }
    leLink(u);
  });
  const solta = $('#solta');
  for (const [ev, on] of [['dragover', 1], ['dragleave', 0], ['drop', 0]]) solta.addEventListener(ev, e => { e.preventDefault(); solta.classList.toggle('em', !!on); if (ev === 'drop') doArquivo(e.dataTransfer.files[0]); });
  // Botão voltar do Android: fecha o log, depois volta uma etapa; na primeira, sai do app
  window.voltar = () => { if ($('#log').open) { $('#log').close(); return true; } const i = PASSOS.findIndex(x => x[0] === passo); if (i < 1) return false; vai(PASSOS[i - 1][0]); return true; };
  addEventListener('hashchange', () => { const p = location.hash.slice(1); if (PASSOS.some(x => x[0] === p) && p !== passo) vai(p); });

  // Ilustração: cartão-resposta
  { const m = [1, 3, 0, 4, 2, 1, 2, 3]; let g = '<g transform="rotate(-7 210 230)"><rect x="42" y="52" width="350" height="470" rx="22" fill="#141f8f"/><rect x="30" y="40" width="350" height="470" rx="22" fill="#fff"/><rect x="44" y="164" width="322" height="50" rx="8" fill="#ffe45c"/>';
    m.forEach((c, l) => { const y = 82 + l * 53; g += `<text x="76" y="${y + 7}" text-anchor="end" font-weight="800" font-size="20" fill="#17171c">${l + 1}</text>`; for (let i = 0; i < 5; i++) { const x = 118 + i * 54, on = i === c && l < 5; g += `<circle cx="${x}" cy="${y}" r="18" fill="${on ? '#2438e0' : 'none'}" stroke="${on ? '#2438e0' : '#8b8b95'}" stroke-width="2"/><text x="${x}" y="${y + 5.5}" text-anchor="middle" font-weight="600" font-size="15" fill="${on ? '#fff' : '#5c5c66'}">${'ABCDE'[i]}</text>`; } });
    g += '</g><g transform="translate(262 296) rotate(-38)"><path d="M6 14 26 4H250a12 12 0 0 1 12 12v0a12 12 0 0 1-12 12H26z" fill="#141f8f" opacity=".28" transform="translate(4 14)"/><path d="M0 12 28 0v24z" fill="#c9cbd6"/><path d="M0 12 10 7.7v8.6z" fill="#17171c"/><rect x="28" width="190" height="24" fill="#ffe45c"/><rect x="28" y="15" width="190" height="9" fill="#e8c51f"/><path d="M218-2h52a14 14 0 0 1 0 28h-52z" fill="#17171c"/><rect x="226" y="-7" width="62" height="6" rx="3" fill="#17171c"/></g>'; $('#cartao').innerHTML = g; }

  const inicio = d => { if (d?.id) retoma = [d.id, d.p]; desenha(); if (retoma && salvos) { const [id, p] = retoma; retoma = null; if (salvos.some(x => x.id === id)) abre(id, p); } };
  window.claude?.hot?.snapshot?.(() => ({ id: S?.id, p: passo }));
  window.claude?.hot?.ready ? window.claude.hot.ready(inicio) : inicio(window.claude?.hot?.data);
})();
