// Reconhece o texto de páginas escaneadas no próprio aparelho (Tesseract). Devolve cada palavra com a posição, como um PDF com texto.
window.OCR = (() => {
  let pecas = null;
  const pode = () => !!window.LIBS && typeof WebAssembly === 'object';
  // O trabalhador recebe tudo pronto da memória e não precisa buscar nada.
  // A troca corrige um engano da versão 7.0.0: com a língua em memória, ela usava os bytes no lugar do código "por".
  const prepara = () => pecas ??= (async () => {
    await LIBS('x/tesseract.min.js'); const pega = async n => { const r = await fetch('libs/' + n); if (!r.ok) throw new Error(n); return r; };
    const url = async (n, muda = x => x) => URL.createObjectURL(new Blob([muda(await (await pega(n)).text())], { type: 'text/javascript' }));
    return { trabalhador: await url('ocr-trabalhador.js', x => x.replace('?t:t.data})).join("+")', '?t:t.code})).join("+")')), nucleo: await url('ocr-nucleo.js') + '#.js', lingua: new Uint8Array(await (await pega('ocr-por.dat')).arrayBuffer()) };
  })().catch(e => { pecas = null; throw e; });
  async function novo() {
    let falhou; const p = await prepara(), erro = new Promise((_, no) => { falhou = no; }), w = await Promise.race([erro, Tesseract.createWorker([{ code: 'por', data: p.lingua.slice() }], 1, { workerPath: p.trabalhador, workerBlobURL: false, corePath: p.nucleo, cacheMethod: 'none', gzip: true, errorHandler: e => falhou(new Error(String(e))) })]); erro.catch(() => { });
    await w.setParameters({ tessedit_pageseg_mode: '3', preserve_interword_spaces: '1', user_defined_dpi: '200' }); return w;
  }
  // Junta as palavras vizinhas da linha em um item só; um vão largo separa colunas
  function itens(blocos, alt, esc) {
    const out = [];
    for (const b of blocos || []) for (const p of b.paragraphs || []) for (const l of p.lines || []) {
      const h = Math.max(6, (l.bbox.y1 - l.bbox.y0) * 0.72 / esc), y = (alt - l.bbox.y1) / esc + h * 0.25; let u = null;
      for (const w of l.words) { if (w.confidence < 25 && !/[\wÀ-ÿ]/.test(w.text) || !w.text.trim()) continue; const x0 = w.bbox.x0 / esc, x1 = w.bbox.x1 / esc; if (u && x0 - u.x1 < h * 1.5) { u.str += ' ' + w.text; u.x1 = x1; } else out.push(u = { str: w.text, x0, x1, y, h }); }
    }
    return { items: out.map(i => ({ str: i.str, width: i.x1 - i.x0, transform: [i.h, 0, 0, i.h, i.x0, i.y] })) };
  }
  async function le(doc, { de = 1, ate = doc.numPages, passo, sinal } = {}) {
    const ws = [], n = Math.min(ate - de + 1, Math.max(1, Math.min(2, (navigator.hardwareConcurrency || 2) - 1))), pags = []; let prox = de, feitas = 0;
    const para = () => ws.forEach(w => w.terminate().catch(() => { })); sinal?.addEventListener('abort', para, { once: true });
    try {
      await Promise.all(Array.from({ length: n }, async () => {
        const w = await novo(); ws.push(w);
        while (prox <= ate && !sinal?.aborted) {
          const k = prox++, p = await doc.getPage(k), v1 = p.getViewport({ scale: 1 }), esc = Math.min(200 / 72, 2600 / Math.max(v1.width, v1.height)), v = p.getViewport({ scale: esc }), c = document.createElement('canvas'); c.width = v.width; c.height = v.height;
          await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; const img = await new Promise(r => c.toBlob(r, 'image/png')); c.width = c.height = 0;
          const { data } = await w.recognize(img, {}, { blocks: true, text: false }); pags[k - de] = itens(data.blocks, v.height, esc); p.cleanup(); passo?.(++feitas, ate - de + 1);
        }
      }));
    } finally { para(); }
    if (sinal?.aborted) throw { code: 'cancelled' }; return pags;
  }
  return { pode, le };
})();
