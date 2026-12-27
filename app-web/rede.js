// Internet no aparelho: só baixa documentos públicos, pelo aplicativo de Android. Nada do que a pessoa faz é enviado.
window.Rede = (() => {
  const espera = {}; let n = 0;
  window.redeFim = (id, r) => { espera[id]?.(JSON.parse(r)); delete espera[id]; };
  const pode = () => !!window.Android?.busca;
  const ERRO = { grande: 'O arquivo desse link é grande demais (mais de 60 MB). Baixe o PDF e envie o arquivo.', certificado: 'O certificado de segurança desse site não foi aceito pelo aparelho.', demora: 'O site demorou demais para responder. Tente de novo em alguns minutos.', rede: 'Não consegui acessar esse endereço. Confira o link e a internet.' };
  async function pega(url, sinal) {
    if (!pode()) throw Object.assign(new Error('Abrir links só funciona no aplicativo de Android.'), { aviso: true });
    const id = 'p' + Date.now().toString(36) + (n++).toString(36);
    const r = await new Promise((ok, no) => { espera[id] = ok; sinal?.addEventListener('abort', () => { delete espera[id]; no({ code: 'cancelled' }); }, { once: true }); Android.busca(id, url); });
    if (r.erro) throw Object.assign(new Error(ERRO[r.erro] || ERRO.rede), { aviso: true, rede: r.erro, detalhe: r.detalhe });
    try {
      if (r.codigo >= 400) throw Object.assign(new Error(r.codigo === 404 || r.codigo === 410 ? 'Essa página não existe mais no site.' : `O site não deixou abrir esse endereço (resposta ${r.codigo}).`), { aviso: true, rede: 'http' + r.codigo });
      const bytes = new Uint8Array(await (await fetch('rede/' + id)).arrayBuffer());
      return { ...r, bytes, forma: forma(bytes) };
    } finally { Android.esquece(id); }
  }
  // Cópia, feita pelo Android, do arquivo que a pessoa acabou de escolher na lista
  async function copia(indice) {
    const id = 'c' + Date.now().toString(36) + (n++).toString(36), r = await new Promise(ok => { espera[id] = ok; Android.copia(id, indice); });
    if (r.erro) throw Object.assign(new Error('cópia'), { detalhe: r.detalhe });
    try { return { bytes: new Uint8Array(await (await fetch('rede/' + id)).arrayBuffer()) }; } finally { Android.esquece(id); }
  }
  // O tipo vem do começo do arquivo, porque muitos sites informam errado
  function forma(b) { const s = String.fromCharCode(...b.subarray(0, 1024)); return s.includes('%PDF') ? 'pdf' : s.startsWith('PK') ? 'zip' : s.startsWith('\xD0\xCF\x11\xE0') ? 'doc' : 'texto'; }
  function texto(r) {
    const cab = new TextDecoder('latin1').decode(r.bytes.subarray(0, 3000)), c = (r.tipo.match(/charset=["']?([\w-]+)/i) || cab.match(/charset=["']?([\w-]+)/i) || [])[1];
    if (c) try { return new TextDecoder(c).decode(r.bytes); } catch { }
    try { return new TextDecoder('utf-8', { fatal: true }).decode(r.bytes); } catch { return new TextDecoder('windows-1252').decode(r.bytes); }
  }
  const pagina = r => new DOMParser().parseFromString(texto(r), 'text/html');
  function links(doc, base) {
    const b = doc.querySelector('base[href]')?.getAttribute('href'), out = []; let raiz = base; try { if (b) raiz = new URL(b, base).href; } catch { }
    for (const a of doc.querySelectorAll('a[href], iframe[src], embed[src], object[data]')) try { const u = new URL(a.getAttribute('href') || a.getAttribute('src') || a.getAttribute('data'), raiz); if (/^https?:$/.test(u.protocol)) out.push({ url: u.href.replace(/#.*$/, ''), texto: (a.textContent || a.title || '').replace(/\s+/g, ' ').trim(), a }); } catch { }
    return out;
  }
  return { pode, pega, copia, forma, texto, pagina, links };
})();
