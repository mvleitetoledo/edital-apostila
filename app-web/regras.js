// Leitura de editais e provas por regras, no próprio aparelho: sem IA, sem conta e sem internet.
(() => {
  const { limpa, palavras, fluir } = Motor;
  const maiusc = l => { const a = l.replace(/[^A-Za-zÀ-ÿ]/g, ''); return a.length > 3 && [...a].filter(c => c !== c.toLowerCase()).length / a.length > 0.8; };
  const MIN = new Set('de da do das dos e em no na nos nas a o ao à para por com'.split(' '));
  const SIGLA = /^(TI|SUS|RH|I{1,3}|IV|VI{0,3}|IX|X|CLT|SP|RJ|MG|ES|LIBRAS)$/;
  const titulo = s => s.toLowerCase().split(/(\s+|\/|-)/).map((p, i, a) => MIN.has(p) && /[:–-]\s*$/.test(a.slice(0, i).join('')) === false && i ? p : SIGLA.test(p.toUpperCase()) && !MIN.has(p) ? p.toUpperCase() : i && MIN.has(p) ? p : p.charAt(0).toUpperCase() + p.slice(1)).join('').replace(/\s*[–-]\s+/g, ': ').trim();
  const SIGLAS = [['FCC', 'Fundação Carlos Chagas'], ['Cebraspe', 'Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos', 'Cespe'], ['FGV', 'Fundação Getulio Vargas', 'Fundação Getúlio Vargas'], ['VUNESP', 'Fundação para o Vestibular da Universidade Estadual Paulista', 'Fundação VUNESP'], ['IBFC', 'Instituto Brasileiro de Formação e Capacitação'], ['Cesgranrio', 'Fundação Cesgranrio'], ['IDCAP', 'Instituto de Desenvolvimento e Capacitação'], ['AOCP', 'Instituto AOCP'], ['IBADE', 'Instituto Brasileiro de Apoio e Desenvolvimento Executivo'], ['IDECAN', 'Instituto de Desenvolvimento Educacional, Cultural e Assistencial Nacional'], ['Quadrix', 'Instituto Quadrix'], ['FUNDATEC', 'Fundação Universidade Empresa de Tecnologia e Ciências'], ['Consulplan', 'Instituto Consulplan'], ['Selecon', 'Instituto Nacional de Seleções e Concursos'], ['FEPESE', 'Fundação de Estudos e Pesquisas Socioeconômicos'], ['FUNCERN', 'Fundação de Apoio à Educação e ao Desenvolvimento Tecnológico do Rio Grande do Norte'], ['Objetiva Concursos', 'Objetiva Concursos'], ['Access', 'Instituto Access'], ['Avança SP', 'Instituto Avança São Paulo'], ['FUMARC', 'Fundação Mariana Resende Costa'], ['FADESP', 'Fundação de Amparo e Desenvolvimento da Pesquisa'], ['COPEVE', 'Comissão Permanente do Vestibular'], ['FUNRIO', 'Fundação de Apoio a Pesquisa, Ensino e Assistência'], ['Legalle', 'Legalle Concursos'], ['IGEDUC', 'Instituto de Apoio à Gestão Educacional'], ['UPENET', 'IAUPE', 'Instituto de Apoio à Universidade de Pernambuco'], ['FUNATEC', 'Fundação de Apoio Tecnológico'], ['Nosso Rumo', 'Instituto Nosso Rumo'], ['RBO', 'RBO Assessoria Pública'], ['IADES', 'Instituto Americano de Desenvolvimento'], ['Verbena', 'Instituto Verbena']];
  const conta = (t, s) => (t.match(new RegExp('(^|[^A-Za-zÀ-ÿ])' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + '(?![A-Za-zÀ-ÿ])', s.length < 6 ? 'g' : 'gi')) || []).length;
  function achaBanca(t) {
    let m = null, v = 0; const ini = t.slice(0, 15000);
    for (const b of SIGLAS) { const n = b.reduce((s, x) => s + conta(t, x) + 3 * conta(ini, x), 0); if (n > v) { v = n; m = b; } }
    return v >= 3 ? m : null;
  }
  // junta palavras partidas no fim da linha e tira números de página soltos
  const arruma = t => t.replace(/\f/g, '\n').replace(/([a-zà-ÿ])-\n(?=[a-zà-ÿ])/g, '$1').split('\n').map(l => l.trim()).filter(l => l && !/^(p[aá]gina\s*)?\d{1,3}$/i.test(l) && !/^https?:\/\/\S+$/.test(l));

  // ---------- conteúdo programático ----------
  const SEC_BAS = /conhecimentos\s+(b[aá]sicos|gerais|comuns)|comum\s+a\s+todos|comuns\s+a\s+todos|m[oó]dulo\s+(i|1|b[aá]sico)\b|parte\s+geral/i, SEC_ESP = /conhecimentos?\s+espec[ií]ficos?|m[oó]dulo\s+(ii|2|espec)/i;
  const MATERIA = /l[ií]ngua\s|portugu[eê]s|matem[aá]tica|racioc[ií]nio|inform[aá]tica|direito|administra[cç][aã]o p|atualidades|[eé]tica|legisla[cç][aã]o|hist[oó]ria|geografia|ingl[eê]s|espanhol|sa[uú]de p|sus\b|estat[ií]stica|contabil|economia|arquivologia|reda[cç][aã]o|pedag|no[cç][oõ]es|conhecimentos|realidade|tecnologia da informa/i;
  function blocoConteudo(texto) {
    const re = /(^|\n)[^\n]{0,60}conte[uú]dos?\s+program[aá]ticos?[^\n]{0,50}(?=\n)/gi; let m, melhor = null;
    while (m = re.exec(texto)) {
      const lin = m[0].trim(); if (/[a-z]{3,}.*(consta|conforme|previst|deste edital|contido)/i.test(lin) || !maiusc(lin) && !/^(anexo|conte)/i.test(lin)) continue;
      const a = m.index + m[0].length, resto = texto.slice(a), f = resto.slice(600).search(/\n[^\S\n]*ANEXO\s+[IVX\d]+\b/), b = f < 0 ? texto.length : a + 600 + f, s = texto.slice(a, b);
      const nota = (s.match(/portugu|racioc|constitui|inform[aá]tica|conhecimentos|legisla/gi) || []).length + Math.min(20, s.length / 2000); if (s.length > 800 && (!melhor || nota > melhor.nota)) melhor = { nota, s };
    }
    if (melhor) return melhor.s;
    const p = texto.search(/\n[^\S\n]*(\d+[.)]?\s*)?L[IÍ]NGUA PORTUGUESA[^\n]{0,30}:?[^\n]*\n(?=[^\n]*(interpreta|ortografia|compreens))/i); return p < 0 ? '' : texto.slice(p);
  }
  // "1. Tema. 2. Outro tema" ou "Tema. Outro tema."
  function topicos(t) {
    t = t.replace(/\s+/g, ' ').trim(); if (!t) return [];
    const cortes = []; let n = 1, de = 0;
    for (;;) { const r = new RegExp('(^|[\\s.;])' + n + '\\s?[.)-]\\s*(?=[A-ZÀ-Ý"“(])', 'g'); r.lastIndex = de; const m = r.exec(t); if (!m || (n > 1 && m.index - de > 2500)) break; cortes.push([m.index, m.index + m[0].length]); de = m.index + m[0].length; n++; }
    let ps = cortes.length >= 3 && cortes[0][0] < 200 ? cortes.map((c, i) => t.slice(c[1], cortes[i + 1]?.[0])) : t.split(/(?<!\b(?:n|art|arts|inc|dr|sr|etc|ex|cf|p|pág|fls|al|S\.A|S)|\b[A-ZÀ-Ý])\.\s+(?=[A-ZÀ-Ý0-9"“])/);
    ps = ps.flatMap(p => p.length > 700 ? p.split(/;\s+/) : [p]).map(p => p.replace(/^[\s\d.)•·*–-]+(?=[A-ZÀ-Ýa-zà-ÿ])/, '').replace(/[\s.;:]+$/, '').trim()).filter(p => p.length > 2);
    return [...new Set(ps)];
  }
  function lerConteudo(texto, colado) {
    const ls = arruma(colado ? texto : blocoConteudo(texto)), rep = {}; ls.forEach(l => { const k = l.replace(/\d+/g, ''); rep[k] = (rep[k] || 0) + 1; });
    const bas = [], esp = []; let sec = '', grupo = null, mat = null, cargo = null;
    const novoGrupo = t => { grupo = { titulo: t, mats: [] }; bas.push(grupo); mat = null; };
    const semNum = l => l.replace(/^[\d.]+[.)]?\s*[-–]?\s*/, '');
    for (let i = 0; i < ls.length; i++) {
      let l = ls[i]; if (rep[l.replace(/\d+/g, '')] >= 4 && maiusc(l) && !MATERIA.test(l)) continue;
      const fimAnt = !i || /[.;:]$/.test(ls[i - 1]) || maiusc(ls[i - 1]) || rep[ls[i - 1].replace(/\d+/g, '')] >= 4;
      const cab = l.length < 160 && maiusc(l) && !/[.;]$/.test(l) && !/\d{4,}|NBR|ISO/.test(l), nu = semNum(l).replace(/:$/, '');
      if (SEC_ESP.test(l) && l.length < 130 && (cab || /^[\d.\s-]*conhecimentos?\s+espec/i.test(l) && l.length < 60)) { sec = 'esp'; cargo = mat = null; const r = nu.replace(SEC_ESP, '').replace(/^[\s:–-]+|[\s:–-]+$/g, ''); if (r.length > 4 && !/^(para|dos?|por|comuns?)\b.*cargos?$/i.test(r)) { cargo = { nome: r, linhas: [] }; esp.push(cargo); } continue; }
      if (SEC_BAS.test(l) && l.length < 130 && (cab || l.length < 50)) { sec = 'bas'; novoGrupo(nu); continue; }
      if (cab) {
        let j = i; while (j + 1 < ls.length && maiusc(ls[j + 1]) && ls[j + 1].length < 100 && !/^[\d.]+\s/.test(ls[j + 1]) && !/[.:;]$/.test(ls[j]) && !SEC_ESP.test(ls[j + 1]) && !(MATERIA.test(ls[j + 1]) && sec !== 'esp') && /([–\-/,]|\b(DE|DA|DO|E|EM))$/.test(ls[j])) j++;
        const nome = semNum(ls.slice(i, j + 1).join(' ')).replace(/:$/, ''); i = j;
        if (sec === 'esp') { cargo = { nome, linhas: [] }; esp.push(cargo); continue; }
        if (!grupo) novoGrupo(''); mat = { nome, linhas: [], cab: true }; grupo.mats.push(mat); sec ||= 'bas'; continue;
      }
      const r = sec !== 'esp' && fimAnt && !mat?.cab && l.match(/^((?:[\d.]+[.)]?\s*)?[A-ZÀ-Ý][^:.;]{3,90}):\s*(.*)$/);
      if (r && MATERIA.test(r[1])) { if (!grupo) novoGrupo(''); mat = { nome: semNum(r[1]), linhas: [r[2]] }; grupo.mats.push(mat); sec ||= 'bas'; continue; }
      // texto colado: uma linha curta, sem ponto final, com nome de matéria conhecida, abre a matéria
      if (colado && l.length < 70 && !/[.;,]$/.test(l) && MATERIA.test(l) && l.split(' ').length < 8) { mat = { nome: semNum(l).replace(/:$/, ''), linhas: [], cab: true }; if (!grupo) novoGrupo(''); grupo.mats.push(mat); sec = 'bas'; continue; }
      if (colado && !mat && !cargo) { novoGrupo(''); mat = { nome: 'Conteúdo do edital', linhas: [] }; grupo.mats.push(mat); }
      (sec === 'esp' ? cargo : mat)?.linhas.push(l);
    }
    const fecha = x => ({ nome: maiusc(x.nome) ? titulo(x.nome) : x.nome.trim().replace(/(?<=\s)(De|Da|Do|Das|Dos|E|Em)(?=\s)/g, w => w.toLowerCase()), topicos: topicos(x.linhas.join(' ')) });
    return { bas: bas.map(g => ({ titulo: g.titulo, mats: g.mats.map(fecha).filter(m => m.topicos.length) })).filter(g => g.mats.length), esp: esp.map(fecha).filter(m => m.topicos.length) };
  }

  // ---------- dados do edital ----------
  const DATA = '(?:\\d{1,2}/\\d{1,2}\\s+a\\s+)?\\d{1,2}[/.]\\d{1,2}[/.]\\d{4}|\\d{1,2}º?\\s+de\\s+[a-zç]+\\s+de\\s+\\d{4}';
  const perto = (t, re, n = 260) => { const m = re.exec(t); if (!m) return ''; const d = t.slice(m.index, m.index + n).match(new RegExp(DATA, 'i')); return d ? d[0].replace(/\s+/g, ' ') : ''; };
  function lerEdital(texto) {
    const t = texto.replace(/\f/g, '\n'), cab = t.slice(0, 6000), linhas = t.split('\n').map(l => l.trim()), b = achaBanca(t), c = lerConteudo(texto);
    const edital = (cab.match(/edital[^\n]{0,40}?n[.ºo°]*\s*(\d{1,4}\s*\/\s*\d{4})/i) || cab.match(/n[ºo°]\s*(\d{1,4}\s*\/\s*20\d\d)/i) || [])[1]?.replace(/\s/g, '') || '';
    const peso = l => 2 * /\(|\s[-–]\s/.test(l) - /^secretaria/i.test(l);
    const orgao = linhas.slice(0, 45).filter(l => maiusc(l) && l.length > 8 && l.length < 130 && !/edital|concurso|anexo|^governo d|^estado d|retific|processo|instru[cç]|cap[ií]tulo|provimento|abertura/i.test(l) && /prefeitura|c[aâ]mara|tribunal|instituto|secretaria|companhia|universidade|minist[eé]rio|assembleia|pol[ií]cia|conselho|empresa|banco|funda[cç]|ag[eê]ncia|departamento|servi[cç]o\b|autarquia|defensoria|procuradoria|munic[ií]pio|corpo|hospital|\s-\s/i.test(l)).sort((x, y) => peso(y) - peso(x))[0] || (cab.match(/munic[ií]pio de [A-ZÀ-Ý][^\n,.]{3,50}/) || [])[0] || '';
    const crono = []; for (const l of linhas) { const m = l.match(new RegExp('^(?:\\d+[.)]?\\s*)?(.{8,150}?)\\s*\\|\\s*((?:' + DATA + ')(?:.{0,60}(?:' + DATA + '))?.{0,20})$', 'i')); if (m && crono.length < 60 && !crono.some(x => x.evento === m[1])) crono.push({ evento: m[1].replace(/\s*\|\s*/g, ' '), data: m[2].trim() }); }
    const evento = re => crono.find(x => re.test(x.evento))?.data || '';
    const prova = perto(t, new RegExp('provas?\\s+(?:objetivas?|escritas?)[^.\\n]{0,80}(?:\\n[^.\\n]{0,60})?(?:previst|realizad|aplicad|ser[aã]o|dia)', 'i')) || evento(/(aplica|realiza)[cç]?[aã]?o?[^|]*provas?|^provas?\s+objetiva|dia da prova/i);
    const taxas = [...new Set([...t.matchAll(/(?:taxa|valor|inscri[cç][aã]o)[^R$]{0,160}R\$\s?(\d{2,3},\d{2})/gi)].map(m => 'R$ ' + m[1]))].slice(0, 4);
    if (!taxas.length) { const k = t.search(/(taxa|valor)[^\n]{0,40}\binscri/i); if (k >= 0) taxas.push(...new Set([...t.slice(k, k + 3000).matchAll(/R\$\s?(\d{2,3},\d{2})/g)].map(m => 'R$ ' + m[1]).slice(0, 4))); }
    const carga = (t.match(/carga\s+hor[aá]ria[^.]{0,60}?(\d{2})\s*(?:\([^)]*\)\s*)?(?:h|horas)/i) || [])[1];
    const val = [...t.matchAll(/[^.]{0,90}validade[^.]{0,140}?((?:\d{1,2}\s*(?:\([^)]*\))?|um|dois|tr[eê]s|quatro|seis|doze|dezoito|vinte e quatro)\s+(?:anos?|meses))/gi)].find(m => /concurso|sele[cç]|certame/i.test(m[0]) && !/laudo|atestado|defici|documento/i.test(m[0]))?.[1]?.replace(/\s+/g, ' ');
    // salário e vagas: só quando aparecem na mesma linha do cargo; tabelas partidas ficam para conferência
    const dados = nome => { const ch = palavras(nome.split(':').pop()); if (ch.length < 5) return {}; for (const l of linhas) if (palavras(l).includes(ch) && /R\$\s?\d/.test(l)) { const v = [...l.matchAll(/R\$\s?([\d.]+,\d{2})/g)].map(m => +m[1].replace(/\./g, '').replace(',', '.')).filter(x => x > 900); if (v.length) return { salario: 'R$ ' + Math.max(...v).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }; } return {}; };
    const sal = [...new Set([...t.matchAll(/(?:sal[aá]rio|remunera[cç][aã]o|vencimento|subs[ií]dio)[^R$]{0,200}R\$\s?([\d.]+,\d{2})/gi)].map(m => m[1]).filter(v => +v.replace(/\./g, '').replace(',', '.') > 900))], todos = [...t.matchAll(/\|\s*R\$\s?([\d.]+,\d{2})/g)].map(m => m[1]).filter(v => +v.replace(/\./g, '').replace(',', '.') > 900), mais = todos.sort((a, b) => todos.filter(x => x === b).length - todos.filter(x => x === a).length)[0], unico = sal.length === 1 ? { salario: 'R$ ' + sal[0] } : mais && todos.filter(x => x === mais).length >= todos.length * 0.8 ? { salario: 'R$ ' + mais } : {}; let ant = '';
    const nivel = n => /t[eé]cnic[oa]/i.test(n) ? 'Técnico' : /m[eé]dio|auxiliar|assistente|agente|guarda|soldado/i.test(n) ? 'Médio' : /analista|engenh|advogad|m[eé]dic|psic[oó]l|contador|professor|enferm|auditor|procurador|fiscal/i.test(n) ? 'Superior' : '';
    const cargos = (c.esp.length ? c.esp : [{ nome: 'Cargo do edital', topicos: [] }]).map((e, i) => ({ nome: e.nome, nivel: ant = nivel(e.nome) || ant, carga: carga ? carga + 'h semanais' : null, ...unico, ...dados(e.nome), esp: i }));
    return { orgao: maiusc(orgao) ? titulo(orgao).replace(/^([^\s:]{2,10}): /, (_, x) => x.toUpperCase() + ' - ').replace(/\(([^)]+)\)/, (_, x) => `(${x.toUpperCase()})`) : orgao, edital, banca: b ? b[1] : '', banca_sigla: b ? b[0] : '', banca_nomes: b || [], data_prova: prova, inscricoes: evento(/per[ií]odo.*inscri|^inscri[cç][oõ]es/i), taxa: taxas.join(', '), validade: val || '', etapas: [], cronograma: crono, cargos, regras: true, semConteudo: !c.bas.length && !c.esp.length };
  }
  function conteudoDoCargo(texto, i) {
    const c = lerConteudo(texto), t = texto.replace(/\f/g, '\n'), e = c.esp[i];
    let g = c.bas; if (g.length > 1) { const n = /superior/i, k = e && /t[eé]cnic|m[eé]dio/i.test(e.nome) ? /m[eé]dio|t[eé]cnico/i : n, f = g.filter(x => /todos/i.test(x.titulo) || k.test(x.titulo)); g = f.length ? f : g.slice(0, 1); }
    const mats = g.flatMap(x => x.mats).filter((m, k, a) => a.findIndex(y => palavras(y.nome) === palavras(m.nome)) === k).map(m => ({ ...m }));
    if (e) mats.push({ nome: 'Conhecimentos Específicos', topicos: e.topicos });
    // quantidade de questões: "Língua Portuguesa | 12"; usa a tabela mais próxima do nome do cargo
    const tab = t.split('\n').map(l => l.trim()), ch = e ? palavras(e.nome.split(':').pop()) : '', ondes = tab.flatMap((l, k) => ch && palavras(l).includes(ch) ? [k] : []);
    const qtd = nome => { const p = palavras(nome).split(' ').slice(0, 5).join(' '), cs = []; tab.forEach((l, k) => { const m = palavras(l).includes(p) && l.match(/\|\s*(\d{1,3})\s*(\||$)/); if (m && +m[1] > 0 && +m[1] <= 120) cs.push([k, +m[1]]); }); if (!cs.length) return 0; return ondes.length ? cs.sort((x, y) => Math.min(...ondes.map(o => Math.abs(o - x[0]))) - Math.min(...ondes.map(o => Math.abs(o - y[0]))))[0][1] : cs[0][1]; };
    const disciplinas = mats.map(m => ({ nome: m.nome, questoes: qtd(m.nome), topicos: m.topicos })), soma = disciplinas.every(d => d.questoes) ? disciplinas.reduce((s, d) => s + d.questoes, 0) : 0;
    const tot = t.match(/(\d{2,3})\s*(?:\([^)]*\)\s*)?quest[oõ]es\s+(?:objetivas|de\s+m[uú]ltipla)|total[^\n|]{0,20}\|\s*(\d{2,3})\s*(?:\||\n)/i)?.[1], ce = /julgad[oa]s?\s+(?:como\s+)?c(?:erto|orret)|CERTO\s+ou\s+ERRADO/i.test(t);
    const alt = /quatro\s+alternativas|\(?A,\s*B,\s*C\s*e\s*D\)?/i.test(t) && !/cinco\s+alternativas|C,\s*D\s*e\s*E/i.test(t) ? 4 : 5, dur = t.match(/\b(\d\s?h\s?\d{2}\s?min)/i)?.[1] || t.match(/(?:dura[cç][aã]o|prova)[^.]{0,120}?(\d\s*(?:\([^)]*\)\s*)?horas(?:\s*e\s*(?:30|trinta)\s*(?:\([^)]*\)\s*)?min(?:utos)?)?)/i)?.[1] || '';
    return { tipo: ce ? 'ce' : 'multipla', alternativas: alt, total_questoes: soma || +tot || 0, duracao: dur.replace(/\s+/g, ' ').trim(), disciplinas };
  }

  function conteudoColado(texto) { const c = lerConteudo(texto, true); return { regras: true, alternativas: 5, total_questoes: 0, duracao: '', disciplinas: [...c.bas.flatMap(g => g.mats), ...c.esp.map(e => ({ nome: 'Conhecimentos Específicos', topicos: e.topicos }))].map(m => ({ ...m, questoes: 0 })) }; }

  // ---------- provas ----------
  // Encontra cada questão pelo número e devolve os mesmos apontamentos que a leitura com IA: {n, d, t, ini, fim, tx}
  const VAZIAS = new Set('de da do das dos e em no na nos nas a o os as ao aos para por com um uma que se sobre entre seu sua seus suas ou lei nº conceitos noções básicas básicos princípios gerais uso tipos geral alterações'.split(' ').map(palavras));
  const termos = s => [...new Set(palavras(s).split(' ').filter(w => w.length > 3 && !VAZIAS.has(w)).map(w => w.slice(0, 7)))];
  function apontar(texto, discs, cargo = '') {
    // em prova de outra profissão, os Conhecimentos Específicos só entram quando a semelhança é grande
    const area = termos(cargo.split(':').pop()).filter(w => !/^(analist|tecnico|engenha|enghenh|auxilia|assiste|agente|profess|especia|medicin)$/.test(w)), topo = new Set(termos(texto.slice(0, 8000))), afim = !area.length || area.some(w => topo.has(w)), minEsp = afim ? 0.3 : 0.9;
    const comQ = (texto.match(/(^|\n)\W*quest[aã]o\s+0*\d+/gi) || []).length >= 8, pos = []; let de = 0;
    for (let n = 1; n <= 130; n++) {
      const r = comQ ? new RegExp('(^|\\n)\\W*quest[aã]o\\s+0*' + n + '\\b[^\\n]*\\n(?:\\s*\\(?(?:correta|gabarito)[^\\n]*\\n)?', 'gi') : new RegExp('(^|\\n)[\\s*#]*0*' + n + '\\s*\\\\?[.)|–-][\\s*|]*(?=["“(\\[A-ZÀ-Ý])', 'g'); r.lastIndex = de;
      let m; while ((m = r.exec(texto)) && !comQ && !/\(?[A-Ea-e]\s*[).]\s/.test(texto.slice(m.index, m.index + 3500))) { } if (!m || (pos.length && m.index - de > 12000)) { if (n > 3 && !pos.length) break; continue; }
      pos.push([n, m.index, m.index + m[0].length]); de = m.index + m[0].length;
    }
    // seções da prova ("Língua Portuguesa", "Conhecimentos Específicos") dizem a matéria
    const secoes = []; { let k = 0; for (const l of texto.split('\n')) { const x = palavras(l.replace(/[#*|]/g, ' ')); if (x && x.length < 90) discs.forEach((d, i) => { const n = palavras(d.nome); if (x === n || (x.length < n.length + 12 && x.startsWith(n)) || (n.startsWith('conhecimentos especificos') && x.startsWith('conhecimentos especificos'))) secoes.push([k, i]); }); if (/^\W*(conhecimentos gerais|conhecimentos b[aá]sicos)\W*$/i.test(l)) secoes.push([k, -1]); else if (x && x.length < 60 && !secoes.some(s => s[0] === k) && l.trim().split(/\s+/).length < 8 && !/[.:;,?]$/.test(l.trim()) && /^[#\s*]*[A-ZÀ-Ý]/.test(l)) { const w = termos(x), i = discs.findIndex(d => { const y = termos(d.nome); return w.length && y.length && w.every(z => y.includes(z)); }); if (i >= 0 && (w.length > 1 || termos(discs[i].nome).length < 3)) secoes.push([k, i]); }
        if (x && x.length < 60 && /^[#\s*]*[A-ZÀ-Ý]/.test(l) && (MATERIA.exec(l.replace(/^[#\s*]+/, ''))?.index === 0 || /^[#\s*]*princ[ií]pios d/i.test(l)) && !/^\W*conhecimentos/i.test(l) && !/[.:;,?]$/.test(l.trim()) && l.trim().split(/\s+/).length < 8 && !secoes.some(s => s[0] === k)) secoes.push([k, -2]); k += l.length + 1; } }
    const TT = discs.map(d => d.topicos.map(t => termos(t.t))), freq = {}; TT.flat().flat().forEach(w => freq[w] = (freq[w] || 0) + 1);
    const nota = (w, q) => w.reduce((s, x) => s + (q.has(x) ? 1 / Math.sqrt(freq[x]) : 0), 0) / Math.sqrt(Math.max(1, w.length));
    // textos de apoio: "Para responder às questões de números 1 a 8, baseie-se no texto"
    const linhas = [], bases = [];
    for (const m of texto.matchAll(/(?:quest[oõ]es|itens)\s+(?:de\s+)?(?:n[uú]meros?\s+)?0*(\d{1,3})\s*(?:a|e|at[eé]|-)\s*0*(\d{1,3})/gi)) {
      const v = texto.slice(Math.max(0, m.index - 160), m.index + 260); if (!/texto|leia|tirinha|charge|considere/i.test(v) || +m[2] - +m[1] > 25 || +m[2] <= +m[1]) continue;
      const fim = pos.find(p => p[0] === +m[1] && p[1] > m.index)?.[1]; let ini = texto.indexOf('\n', m.index + m[0].length); if (!fim || ini < 0 || fim - ini < 200 || fim - ini > 9000) continue;
      const w = texto.slice(ini, fim).trim().split(/\s+/); linhas.push({ tb: bases.length + 1, ini: w.slice(0, 8).join(' '), fim: w.slice(-8).join(' ') }); bases.push([+m[1], +m[2]]);
    }
    pos.forEach(([n, a, b], i) => {
      let s = texto.slice(b, pos[i + 1]?.[1] ?? b + 3000); const corte = s.search(/\n\W*(aten[cç][aã]o\s*:|instru[cç][aã]o\s*:|(leia )?o texto (seguinte|a seguir)|as quest[oõ]es)/i); if (corte > 60) s = s.slice(0, corte);
      const w = s.trim().split(/\s+/); if (w.length < 8) return; const sec = secoes.filter(x => x[0] < a).at(-1)?.[1] ?? -1; // -2: matéria que não está no edital; só vale se o assunto bater mesmo com um tópico
      const q = new Set(termos(s)); let m = null;
      TT.forEach((ts, d) => { if (sec >= 0 ? d !== sec : sec === -2 && /portugu|racioc|matem/i.test(discs[d].nome)) return; ts.forEach((x, t) => { const v = nota(x, q); if (!m || v > m.v) m = { d, t, v }; }); });
      if (!m || m.v < (sec === -2 ? 0.9 : sec < 0 ? 0.75 : /espec[ií]fic/i.test(discs[sec].nome) ? minEsp : 0)) return;
      const g = texto.slice(a, b + s.length).match(/\((?:correta|gabarito|resposta)\s*:\s*([A-E])\)/i)?.[1], tb = bases.findIndex(x => n >= x[0] && n <= x[1]);
      linhas.push({ n, d: m.d, t: m.t, aprox: m.v < 0.45, ini: w.slice(0, 8).join(' '), fim: w.slice(-7).join(' '), gab: g || null, tx: tb >= 0 ? tb + 1 : null });
    });
    return linhas;
  }
  window.Regras = { lerEdital, conteudoDoCargo, lerConteudo, conteudoColado, apontar, termos, achaBanca, titulo };
})();
