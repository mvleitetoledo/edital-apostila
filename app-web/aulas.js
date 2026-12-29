// Aulas completas do app: explicação, exemplos, pegadinhas da banca e exercícios de fixação com resposta comentada.
// Formato: "@ título | o que procurar no tópico | nome da matéria (opcional)", o texto, e cada exercício em "?? enunciado",
// alternativas "a) ..." com * na certa, e "= comentário".
window.Aulas = (() => {
  const { palavras } = Motor, lista = [];
  // "@ título" sem o que procurar aprofunda a aula que já existe com esse título
  function ler(txt) {
    for (const parte of txt.split(/^@ /m).slice(1)) {
      const n = parte.indexOf('\n'), [titulo, re, so] = parte.slice(0, n).split(' | ').map(s => s.trim()), [corpo, ...qs] = parte.slice(n + 1).split(/^\?\? /m);
      const ex = qs.map(q => { const a = [], e = [], c = []; let g = ''; for (const l of q.trim().split('\n')) { const m = l.match(/^(\*?)([a-e])\) (.*)/); if (m) { if (m[1]) g = m[2].toUpperCase(); a.push(m[3]); } else if (/^= /.test(l) || c.length) c.push(l.replace(/^= /, '')); else if (l.trim()) e.push(l.trim()); } return { e: e.join('\n'), a, g, c: c.join(' ').trim() }; });
      if (!re) { const a = lista.find(a => a.titulo === titulo); if (!a) throw new Error('Aula não encontrada: ' + titulo); a.txt += '\n\n' + corpo.trim(); a.ex.push(...ex); continue; }
      lista.push({ k: lista.length, titulo, re: new RegExp(re), so: so ? new RegExp(so) : null, txt: corpo.trim(), ex });
    }
  }
  // uma aula por tópico: a de matéria marcada vem antes, depois a que casa mais cedo e com o trecho maior
  function achar(topico, materia) {
    const p = palavras(topico), m = palavras(materia); let melhor = null;
    for (const a of lista) { if (a.so && !a.so.test(m)) continue; const x = a.re.exec(p); if (!x) continue; const v = [a.so ? 0 : 1, x.index, -x[0].length]; if (!melhor || (v[0] - melhor.v[0] || v[1] - melhor.v[1] || v[2] - melhor.v[2]) < 0) melhor = { v, a }; }
    return melhor?.a || null;
  }
  return { ler, achar, lista };
})();
