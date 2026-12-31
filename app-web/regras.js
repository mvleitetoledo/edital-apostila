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
  const arruma = t => t.replace(/\f/g, '\n').replace(/([a-zà-ÿ])-\n+(?=[a-zà-ÿ])/g, '$1').split('\n').map(l => l.trim()).filter(l => l && !/^(p[aá]gina\s*)?\d{1,3}$/i.test(l) && !/^https?:\/\/\S+$/.test(l));

  // ---------- conteúdo programático ----------
  const SEC_BAS = /conhecimentos\s+(b[aá]sicos|gerais|comuns)|comum\s+a\s+todos|comuns\s+a\s+todos|m[oó]dulo\s+(i|1|b[aá]sico)\b|parte\s+geral/i, SEC_ESP = /conhecimentos?\s+espec[ií]ficos?|m[oó]dulo\s+(ii|2|espec)/i;
  const MATERIA = /l[ií]ngua\s|portugu[eê]s|matem[aá]tica|racioc[ií]nio|inform[aá]tica|direito|administra[cç][aã]o p|atualidades|[eé]tica|legisla[cç][aã]o|hist[oó]ria|geografia|ingl[eê]s|espanhol|sa[uú]de p|sus\b|estat[ií]stica|contabil|economia|arquivologia|reda[cç][aã]o|pedag|no[cç][oõ]es|conhecimentos|realidade|tecnologia da informa/i;
  function blocoConteudo(texto) {
    const re = /(^|\n)[^\n]{0,60}(?:conte[uú]dos?\s+program[aá]ticos?|objetos?\s+de\s+avalia[cç][aã]o)[^\n]{0,50}(?=\n)/gi; let m, melhor = null;
    while (m = re.exec(texto)) {
      const lin = m[0].trim(); if (/[a-z]{3,}.*(consta|conforme|previst|deste edital|contido)/i.test(lin) || !maiusc(lin) && !/^(anexo|conte)/i.test(lin) || /^(do |dos )?objeto/i.test(lin) && !maiusc(lin)) continue;
      const a = m.index + m[0].length, resto = texto.slice(a), f = resto.slice(600).search(/\n[^\S\n]*ANEXO\s+[IVX\d]+\b/), b = f < 0 ? texto.length : a + 600 + f, s = texto.slice(a, b);
      const nota = (s.match(/portugu|racioc|constitui|inform[aá]tica|conhecimentos|legisla/gi) || []).length + Math.min(20, s.length / 2000); if (s.length > 800 && (!melhor || nota > melhor.nota)) melhor = { nota, s };
    }
    if (melhor) return melhor.s;
    // anexo sem o título "conteúdo programático": vale o que tem mais nomes de matérias em linhas próprias
    let mais = null; for (const s of texto.split(/\n(?=[^\S\n]*ANEXO\s+[IVX\d]+\b)/)) { const n = s.split('\n').filter(l => l.length < 90 && maiusc(l) && MATERIA.test(l) && !/\||[.;]\s*$/.test(l)).length; if (n >= 3 && s.length > 3000 && (!mais || n > mais.n)) mais = { n, s }; }
    if (mais) return mais.s.replace(/^[^\n]*\n/, '');
    const p = texto.search(/\n[^\S\n]*(\d+[.)]?\s*)?L[IÍ]NGUA PORTUGUESA[^\n]{0,30}:?[^\n]*\n(?=[^\n]*(interpreta|ortografia|compreens))/i); return p < 0 ? '' : texto.slice(p);
  }
  // "1. Tema. 2. Outro tema" ou "Tema. Outro tema."
  function topicos(t) {
    t = t.replace(/\s+/g, ' ').trim(); if (!t) return [];
    const cortes = []; let n = 1, de = 0;
    for (;;) { const r = new RegExp('(^|[\\s.;])' + n + '\\s?[.)-]\\s*(?=[A-ZÀ-Ý"“(])', 'g'); r.lastIndex = de; const m = r.exec(t); if (!m || (n > 1 && m.index - de > 2500)) break; cortes.push([m.index, m.index + m[0].length]); de = m.index + m[0].length; n++; }
    if (cortes.length < 3) { const c = []; n = 1; de = 0; for (;;) { const r = new RegExp('(^|[\\s.;])' + n + '\\s+(?=[A-ZÀ-Ý"“])', 'g'); r.lastIndex = de; const m = r.exec(t); if (!m || (n > 1 && m.index - de > 2500)) break; c.push([m.index, m.index + m[0].length]); de = m.index + m[0].length; n++; } if (c.length >= 3 && c[0][0] < 60) cortes.splice(0, cortes.length, ...c); }
    const frases = t => t.split(/(?<!\b(?:n|art|arts|inc|dr|sr|etc|ex|cf|p|pág|fls|al|S\.A|S)|\b[A-ZÀ-Ý])\.\s+(?=[A-ZÀ-Ý0-9"“])/);
    let ps = cortes.length >= 3 && (cortes[0][0] < 200 || cortes.length > 4) ? [...(cortes[0][0] < 200 ? [] : frases(t.slice(0, cortes[0][0]))), ...cortes.map((c, i) => t.slice(c[1], cortes[i + 1]?.[0]))] : frases(t);
    ps = ps.flatMap(p => p.length > 700 ? p.split(/;\s+/) : [p]).map(p => p.replace(/^[\s\d.)•·*–-]+(?=[A-ZÀ-Ýa-zà-ÿ])/, '').replace(/[\s.;:]+$/, '').trim()).filter(p => p.length > 2);
    return [...new Set(ps)];
  }
  const CARGO = /^(analista\b|t[eé]cnic[oa]s?\b|engenheir|advogad[oa]|agente\b|auxiliar\b|assistente\b|professor|docente|m[eé]dic[oa]\b|enfermeir|psic[oó]log[oa]\b|psiquiatra|contador|auditor(a|es)?\b|fiscal\b|procurador|consultor(a|es)?\b|escriv[aã]|escritur[aá]ri|investigador|delegad[oa]|guarda\b|motorista|operador|assessor|especialista|economista|administrador|arquitet[oa]\b|arquivista|bibliotec[aá]ri|nutricionista|farmac[eê]utic|odont[oó]log[oa]\b|dentista|cirurgi[aã]|fisioterapeuta|fonoaudi[oó]log[oa]\b|terapeuta|pedagog[oa]\b|jornalista|publicit[aá]ri|soldado|oficial\b|perit[oa]\b|inspetor|monitor|secret[aá]ri[oa]\b(?!.*(municipal|estadual))|recepcionista|cozinheir|merendeir|eletricista|pedreiro|vigia\b|vigilante|servente|zelador|mec[aâ]nic[oa] d|bi[oó]log[oa]\b|bioqu[ií]mic[oa]\b|biom[eé]dic[oa]\b|qu[ií]mico\b|veterin[aá]ri|zootecnista|ge[oó]log[oa]\b|ge[oó]graf[oa]\b|historiador|soci[oó]log[oa]\b|estat[ií]stico\b|programador|designer|fot[oó]graf[oa]\b|rep[oó]rter|defensor|juiz|ju[ií]za|promotor|conselheir|coordenador|diretor|supervisor|orientador|educador|instrutor|tradutor|int[eé]rprete|top[oó]graf[oa]\b|desenhista|tesoureir|almoxarife|telefonista|gari\b|jardineir|encanador|pintor|carpinteir|bombeir|policial\b|agr[oô]nom[oa]\b|atendente|cuidador|profissional\b|revisor|taqu[ií]graf[oa]\b|gestor|controlador|ouvidor|tecn[oó]log[oa]\b)/i;
  const COD = /^(?:(?:CARGO|EMPREGO|FUN[CÇ][AÃ]O)\s+[A-Z]?\d{1,3}\s*[:–-]\s*|(?:C[oó]d\.?\s*)?[A-Z]{0,3}\d{2,3}(?:\.\d{1,2})?\s*[–-]\s*)([A-ZÀ-Ý].{3,150})$/;
  const codCargo = l => { const m = l.match(COD); return m && !/[.;,]$/.test(l) && (CARGO.test(m[1]) || /^(cargo|emprego|fun[cç])/i.test(l) || maiusc(m[1])) ? m[1].replace(/:$/, '') : null; };
  const semNum = l => l.replace(/^[\d.]+[.)]?\s*[-–]?\s*(?=\D)/, '');
  function lerConteudo(texto, colado) {
    const cru = colado ? texto : blocoConteudo(texto).replace(/\n\s*[A-ZÀ-Ý][A-ZÀ-Ý' ]{7,60}\n\s*(?:Defensor|Secret[aá]ri|President|Diretor|Ministr|Prefeit|Reitor|Procurador|Comandante|Controlador|Superintendente)[^\n.;:]{0,90}\s*$/, '\n'), ls = arruma(cru), rep = {}; ls.forEach(l => { const k = l.replace(/\d+/g, ''); rep[k] = (rep[k] || 0) + 1; });
    const fixo = l => rep[l.replace(/\d+/g, '')] >= 4 && maiusc(l) && !MATERIA.test(l), larg = ls.map(l => l.length).sort((a, b) => a - b)[Math.floor(ls.length * 0.8)] || 90;
    const vazia = new Set(); { let v = false; for (const l of cru.replace(/\f/g, '\n').split('\n')) { const x = l.trim(); if (!x) v = true; else { if (v) vazia.add(x); v = false; } } }
    const tipoCab = l => l.length < 160 && maiusc(l) && !/[.;]$/.test(l) && !/\d{4,}|NBR|ISO/.test(l) && !/^(obs|anexo|total)\b|[.;]\s+\d/i.test(l);
    // nos específicos, os títulos podem ser cargos ("ANALISTA: ...") ou matérias de um cargo só ("DIREITO CIVIL")
    const temEsp = ls.some(l => SEC_ESP.test(l) && l.length < 130 && tipoCab(l) || /^[\d.\s-]*conhecimentos?\s+espec/i.test(l) && l.length < 60), k0 = temEsp ? ls.findIndex(l => SEC_ESP.test(l) && l.length < 130) : 0;
    const cabs = ls.slice(k0).filter(l => tipoCab(l) && !fixo(l) && !SEC_ESP.test(l) && !SEC_BAS.test(l)).map(semNum), porCod = !colado && ls.filter(codCargo).length > 0, nCar = cabs.filter(l => CARGO.test(l)).length, nMat = cabs.filter(l => MATERIA.test(l) && !CARGO.test(l)).length, nOut = cabs.length - nCar - nMat, porCab = nCar > 0 && (nCar >= nMat * 0.15 || nOut > nMat), formacao = nOut > nCar; // formação: os cargos aparecem pela área ("ENGENHARIA CIVIL", "GEOGRAFIA")
    const bas = [], esp = []; let sec = '', aposTitulo = false, grupo = null, mat = null, cargo = null, ignora = false;
    const novoGrupo = t => { grupo = { titulo: t, mats: [] }; bas.push(grupo); mat = null; };
    const novoCargo = n => { cargo = { nome: n, linhas: [], mats: [] }; esp.push(cargo); mat = null; };
    const novaMat = (nome, linhas = [], cab = true) => { if (sec === 'esp' && !cargo) novoCargo(''); if (sec !== 'esp' && !grupo) novoGrupo(''); mat = { nome, linhas, cab }; if (sec === 'esp') { cargo.mats.push(mat); } else { grupo.mats.push(mat); sec ||= 'bas'; } };
    const junta = i => { let j = i; while (j + 1 < ls.length && maiusc(ls[j + 1]) && ls[j + 1].length < 100 && !/^[\d.]+\s/.test(ls[j + 1]) && !/[.:;]$/.test(ls[j]) && !SEC_ESP.test(ls[j + 1]) && !(MATERIA.test(ls[j + 1]) && sec !== 'esp') && /([–\-/,]|\b(DE|DA|DO|DOS|DAS|E|EM|A|À|ÀS|AO))$/.test(ls[j])) j++; return j; };
    for (let i = 0; i < ls.length; i++) {
      let l = ls[i]; if (fixo(l)) continue;
      const fimAnt = !i || aposTitulo || /[.;:]$/.test(ls[i - 1]) || maiusc(ls[i - 1]) || rep[ls[i - 1].replace(/\d+/g, '')] >= 4;
      aposTitulo = false; const cab = tipoCab(l), nu = semNum(l).replace(/:$/, '');
      if (cab && /^(d?[ao]?s?\s*)?(habilidades|conhecimentos|objetos? de avalia[cç][aã]o.*)$/i.test(nu)) { mat = null; cargo = null; grupo = null; ignora = /habilid/i.test(nu); continue; }
      if (ignora && !cab) continue; if (cab) ignora = false;
      if (SEC_ESP.test(l) && l.length < 130 && !/\|/.test(l) && (cab || /^[\d.\s-]*conhecimentos?\s+espec/i.test(l) && l.length < 60)) { sec = 'esp'; mat = null; const r = nu.replace(SEC_ESP, '').replace(/^[\s:–-]+|[\s:–-]+$/g, ''); if (r.length > 4 && !/^(para|dos?|por|comuns?)\b.*cargos?$/i.test(r)) novoCargo(r); else if (!porCod || !cargo) cargo = null; continue; }
      if (SEC_BAS.test(l) && l.length < 200 && !/\|/.test(l) && (cab || l.length < 50 || /^conhecimentos/i.test(l) && maiusc(l.slice(0, 40)))) { let j = i; while (maiusc(ls[j + 1] || '') && !MATERIA.test(ls[j + 1].slice(0, 30)) && !/[.:]$/.test(ls[j]) && j < i + 3) j++; sec = 'bas'; cargo = null; novoGrupo(semNum(ls.slice(i, j + 1).join(' ')).replace(/:$/, '')); i = j; continue; }
      const c = porCod && codCargo(l); if (c) { let nome = c; while (/[–\-/,]$|\b(de|da|do|e|em)$/i.test(nome) && ls[i + 1]?.length < 80) nome += ' ' + ls[++i]; sec = 'esp'; novoCargo(nome); aposTitulo = true; continue; }
      if (cab) {
        const j = junta(i), nome = semNum(ls.slice(i, j + 1).join(' ')).replace(/:$/, ''), resto = (ls[j + 1] || '').match(/^([^:]{3,80}):\s+\S/); i = j;
        if (!porCod && (sec === 'esp' || !temEsp) && porCab && (CARGO.test(nome) || sec === 'esp' && (formacao || !MATERIA.test(nome)))) { sec = 'esp'; novoCargo(nome); continue; }
        if (nome.length > 40 && resto && maiusc(resto[1]) && !MATERIA.test(resto[1].slice(0, 12))) { ls[i + 1] = nome + ' ' + ls[i + 1]; continue; } // título partido em duas linhas
        novaMat(nome); continue;
      }
      // "DIREITO CIVIL: 1. Das pessoas..."
      const mc = l.match(/^((?:[\d.]+[.)]?\s*)?[^:]{4,170}):\s+(\S.*)$/); if (mc && maiusc(mc[1]) && !/\d{4,}|[.;](\s|$)/.test(semNum(mc[1])) && (fimAnt || vazia.has(l))) { const n = semNum(mc[1]); if (!porCod && sec === 'esp' && porCab && CARGO.test(n)) { novoCargo(n); cargo.linhas.push(mc[2]); } else novaMat(n, [mc[2]]); continue; }
      const curta = !i || ls[i - 1].length < larg * 0.8 || vazia.has(l) || maiusc(ls[i - 1]), r = sec !== 'esp' && fimAnt && (!mat?.cab || curta) && l.match(/^((?:[\d.]+[.)]?\s*)?[A-ZÀ-Ý][^:.;]{3,90}):\s*(.*)$/);
      if (r && MATERIA.test(r[1]) && !(mat?.cab && /^\d/.test(l)) && (!mat?.cab || semNum(r[1]).split(/\s+/).every(w => w.length < 4 || /^[A-ZÀ-Ý]/.test(w)) && !mat.linhas.length && !palavras(mat.nome).includes(palavras(semNum(r[1]))))) { novaMat(semNum(r[1]), [r[2]], false); continue; }
      // texto colado: uma linha curta, sem ponto final, com nome de matéria conhecida, abre a matéria
      if (colado && l.length < 70 && !/[.;,]$/.test(l) && MATERIA.test(l) && l.split(' ').length < 8) { sec = 'bas'; novaMat(semNum(l).replace(/:$/, '')); continue; }
      if (colado && !mat && !cargo) { novoGrupo(''); sec = 'bas'; novaMat('Conteúdo do edital', [], false); }
      (mat || (sec === 'esp' ? cargo : null))?.linhas.push(l);
    }
    const nome = x => maiusc(x) ? titulo(x) : x.trim().replace(/\s+[–-]\s+/g, ': ').replace(/(?<=\s)(De|Da|Do|Das|Dos|E|Em)(?=\s)/g, w => w.toLowerCase());
    const fecha = x => ({ nome: nome(x.nome), topicos: topicos(x.linhas.join(' ')) });
    // lista muito longa em texto corrido: "Direito Constitucional: ... Direito Penal: ..." vira uma matéria para cada assunto
    const porAssunto = (txt, t) => { const tudo = [{ nome: 'Conhecimentos Específicos', topicos: t }]; if (t.length < 60) return tudo; const cs = [...txt.matchAll(/(?:^|\.\s+)([A-ZÀ-Ý][^:.;]{5,90}):\s+(?=[A-ZÀ-Ý])/g)].filter(m => MATERIA.test(m[1].slice(0, 30)) || CARGO.test(m[1])).map(m => [m.index, m.index + m[0].length, m[1]]); if (cs.length < 3) return tudo; const ps = [{ nome: 'Conhecimentos Específicos', topicos: topicos(txt.slice(0, cs[0][0])) }, ...cs.map((c, i) => ({ nome: nome(c[2]), topicos: topicos(txt.slice(c[1], cs[i + 1]?.[0])) }))].filter(m => m.topicos.length); return ps; };
    const especificos = esp.map(x => { const mats = x.mats.map(fecha).filter(m => m.topicos.length), t = topicos(x.linhas.join(' ')); if (t.length) mats.unshift(...porAssunto(x.linhas.join(' '), t)); return { nome: nome(x.nome), mats, topicos: mats.flatMap(m => m.topicos) }; }).filter(m => m.topicos.length);
    return { bas: bas.map(g => ({ titulo: g.titulo, mats: g.mats.map(fecha).filter(m => m.topicos.length && !/^observa/i.test(m.nome)) })).filter(g => g.mats.length), esp: especificos };
  }

  // ---------- tabelas do edital, pela posição de cada texto na página ----------
  const posicoes = (tc, txt) => /vagas?\b|\bCR\b|\bPCD\b|diploma|escolaridade|cadastro/i.test(txt) || (txt.match(/\d\/\d{1,2}\/20\d\d/g) || []).length > 3 ? tc.items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str.trim(), x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || Math.abs(i.transform[1]) || 10 })) : null;
  const VAZ = new Set('de da do das dos e em no na a o ao para com ou cargo'.split(' ')), nomePal = n => palavras(n).split(' ').filter(w => w && !VAZ.has(w));
  function vagasNasTabelas(pags, cargos) {
    const pc = cargos.map(c => nomePal(c.nome)), out = cargos.map(() => null), meio = i => i.x + i.w / 2;
    const combina = (textos, livre) => { const q = new Set(nomePal(textos)); let m = null; pc.forEach((w, k) => { if (!w.length || !livre(k)) return; const v = w.filter(x => q.has(x)).length / w.length + w.length / 1000; if (v >= 0.8 && (!m || v > m.v)) m = { k, v }; }); return m; };
    let antes = null;
    for (const its of pags || []) {
      const veio = antes; antes = null; if (!its) continue;
      const tots = its.filter(i => /^(PCD |AC PCD )?total$/i.test(i.s) || /total/i.test(i.s) && i.s.length < 24), linhasTot = {}; for (const i of tots) if (/^total$|pcd total$/i.test(i.s)) { const k = Object.keys(linhasTot).find(y => Math.abs(y - i.y) < 4) ?? i.y; (linhasTot[k] ||= []).push(i); }
      const matriz = Object.entries(linhasTot).filter(([y, l]) => l.length > 1 && its.some(i => Math.abs(i.y - y) < 4 && /^(ac|pcd|ampla|a\.? ?c\.?|ppp|pp|cr)\b/i.test(i.s))).map(([y, l]) => [+y, l.sort((a, b) => a.x - b.x)]).sort((a, b) => b[0] - a[0]);
      if (matriz.length) { // cada cargo é um grupo de colunas (AC, PCD, Total)
        const usado = new Set();
        matriz.forEach(([y, l], n) => {
          const cx = l.map(i => i.x + i.w - Math.min(i.w, i.h * 2.2) / 2), passo = Math.min(...cx.slice(1).map((x, k) => x - cx[k])), base = matriz[n + 1]?.[0] ?? -1, teto = n ? matriz[n - 1][0] : 1e9;
          cx.forEach((x, k) => {
            const cab = its.filter(i => i.y > y + 3 && i.y < Math.min(teto, y + 130) && meio(i) > x + 14 - passo && meio(i) < x + 14).sort((a, b) => Math.abs(b.y - a.y) > 4 ? b.y - a.y : a.x - b.x).map(i => i.s).join(' ').replace(/([a-zà-ÿ])-\s+(?=[a-zà-ÿ])/g, '$1'), m = combina(cab, z => !usado.has(z)); if (!m) return;
            const v = its.filter(i => i.y < y && i.y > base + (base > 0 ? 20 : 0) && Math.abs(meio(i) - x) < 11 && /^\d{1,4}$/.test(i.s) && its.some(j => j !== i && Math.abs(j.y - i.y) < 3 && /^(\d{1,4}|[–-])$/.test(j.s))).map(i => +i.s); usado.add(m.k); if (v.length) out[m.k] = { mz: true, n: (out[m.k]?.mz && out[m.k].n || 0) + v.reduce((a, b) => a + b, 0) }; else if (!out[m.k]?.mz) out[m.k] = { mz: true, cr: true };
          });
        }); continue;
      }
      const cabs = its.filter(i => /\bvagas?\b/i.test(i.s) && i.s.length < 40 && !/[.,;]$/.test(i.s)); if (!cabs.length && veio) cabs.push({ s: 'Total de vagas', x: veio.x, w: 0, y: Math.max(...its.map(i => i.y)), h: 10, lim: veio.lim }); if (!cabs.length) continue; // tabela que segue na outra página
      const usados = [];
      for (const c of cabs.filter(c => { const t = tots.find(t => t !== c && Math.abs(t.y - c.y) < 34 && Math.abs(meio(t) - meio(c)) < 30); return /total/i.test(c.s) || t || !tots.some(t => Math.abs(t.y - c.y) < 60) && !/reserv/i.test(c.s); }).sort((a, b) => b.y - a.y || a.x - b.x)) {
        if (usados.some(u => Math.abs(u.y - c.y) < 45)) continue; usados.push(c);
        const x = meio(c), prox = Math.max(0, ...cabs.filter(z => z.y < c.y - 60).map(z => z.y)), lim = c.lim || Math.max(20, c.w / 2 + 6);
        const cand = its.filter(i => i.y < c.y - 6 && i.y > prox && (Math.abs(meio(i) - x) < lim || i.x < x && i.x + i.w > x && i.w < 90) && /^(\(?\d{1,4}\)?(\s*\+\s*(CR)?)?|\+|\+?\s*CR|[–-]|\+?\s*cadastro( de)?( reserva)?|(de )?reserva)(\s*\(\d\))?( [\d–-]+)*$/i.test(i.s)).sort((a, b) => b.y - a.y), cels = [];
        for (const i of cand) { const u = cels.at(-1); if (u && u.y1 - i.y < i.h * 1.9 && !(/^\d/.test(i.s) && /\d/.test(u.t))) { u.t += ' ' + i.s; u.y1 = i.y; } else cels.push({ t: i.s, y0: i.y, y1: i.y }); }
        cels.forEach((u, k) => { u.y = (u.y0 + u.y1) / 2; }); const pares = []; if (cels.length) antes = { x, lim };
        cels.forEach((u, k) => { const hi = k ? (cels[k - 1].y + u.y) / 2 : Math.min(c.y - 4, u.y + 110), lo = cels[k + 1] ? (cels[k + 1].y + u.y) / 2 : u.y - 110, q = its.filter(i => i.y <= hi + 2 && i.y >= lo - 2 && i.x < x - 5).map(i => i.s).join(' '); const s = new Set(nomePal(q)); pc.forEach((w, z) => { const v = w.filter(p => s.has(p)).length / Math.max(1, w.length); if (v >= 0.75) pares.push({ k, z, v: v + w.length / 1000 }); }); });
        const uc = new Set(); for (const p of pares.sort((a, b) => b.v - a.v)) { if (uc.has(p.k) || out[p.z]) continue; uc.add(p.k); const t = cels[p.k].t.replace(/\(\d\)/g, ''), n = t.match(/\d+/)?.[0], cr = /cr\b|cadastro|reserva/i.test(t); out[p.z] = { n: n == null ? undefined : +n, cr: cr || n == null }; }
        if (cargos.length === 1 && !out[0] && cels.length) { const t = cels[0].t.replace(/\(\d\)/g, ''), n = t.match(/\d+/)?.[0]; if (n) out[0] = { n: +n, cr: /cr\b|cadastro|reserva/i.test(t) }; }
      }
    }
    return out.map(v => !v ? null : v.n ? v.n + (v.cr ? ' + cadastro de reserva' : '') : 'cadastro de reserva');
  }

  // ---------- dados do edital ----------
  const DATA = '(?:\\d{1,2}/\\d{1,2}\\s+a\\s+)?\\d{1,2}[/.]\\d{1,2}[/.]\\d{4}|\\d{1,2}º?\\s+de\\s+[a-zç]+\\s+de\\s+\\d{4}';
  const perto = (t, re, n = 260) => { const m = re.exec(t); if (!m) return ''; const d = t.slice(m.index, m.index + n).match(new RegExp(DATA, 'i')); return d ? d[0].replace(/\s+/g, ' ') : ''; };
  const DT = '(?:' + DATA + ')', soData = new RegExp('^' + DT + '$', 'i');
  // Datas em "evento | data", "data evento" ou com o período partido em duas linhas
  function lerCronograma(linhas) {
    const crono = [], poe = (ev, dt) => { ev = ev.replace(/\s*\|\s*/g, ' ').trim().replace(/^\d{1,2}[.)]?\s+(?=\D)/, '').replace(/\s+/g, ' ').trim(); dt = dt.replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ').trim(); if (ev.length >= 8 && ev.length < 260 && crono.length < 60 && !crono.some(x => x.evento === ev && x.data === dt)) crono.push({ evento: ev, data: dt }); };
    const ks = linhas.flatMap((l, i) => /cronograma/i.test(l) && l.length < 90 && maiusc(l) ? [i] : []);
    const fimEv = new RegExp('^(.{8,150}?)\\s*\\|\\s*(' + DT + '(?:.{0,60}' + DT + ')?.{0,20})$', 'i'), abre = new RegExp('^(?:\\d{1,2}\\s*\\|\\s*)?(' + DT + '\\s+[ae])(?:\\s+(.*))?$', 'i'), abreFim = new RegExp('^(.{8,200}?)\\s*\\|\\s*(' + DT + '\\s+[ae])$', 'i'), ini = new RegExp('^(' + DT + ')\\s*\\|?\\s+(\\D.{6,})$', 'i'), dataIni = new RegExp('^(' + DT + ')(?:\\s*\\|?\\s*(.*))?$', 'i'), dataFim = new RegExp('^(.*?)\\s*\\|\\s*(' + DT + ')$', 'i');
    for (let i = 0; i < linhas.length; i++) {
      const l = linhas[i], dentro = ks.some(k => i > k && i - k < 250); let m;
      if (dentro && (m = l.match(abre))) { const meio = [m[2] || '']; let j = i + 1; for (; j < Math.min(i + 5, linhas.length); j++) { const f = linhas[j].match(dataIni); if (f) { poe([...meio, f[2] || ''].join(' '), m[1] + ' ' + f[1]); break; } meio.push(linhas[j]); } if (j < i + 5) i = j; continue; }
      if (dentro && (m = l.match(abreFim))) { const meio = [m[1]]; let j = i + 1; for (; j < Math.min(i + 4, linhas.length); j++) { const f = linhas[j].match(dataFim), so = soData.test(linhas[j]); if (f || so) { poe([...meio, f?.[1] || ''].join(' '), m[2] + ' ' + (f?.[2] || linhas[j])); break; } if (!/^\d{1,2}$/.test(linhas[j])) meio.push(linhas[j]); } if (j < i + 4) i = j; continue; }
      if (m = l.match(fimEv)) { poe(m[1], m[2]); continue; }
      if (dentro && (m = l.match(ini))) { let ev = m[2]; for (let j = i + 1; j < i + 4 && linhas[j] && !new RegExp('^' + DT, 'i').test(linhas[j]) && !maiusc(linhas[j]); j++) ev += ' ' + linhas[j]; poe(ev, m[1]); }
    }
    return crono;
  }
  // Tabela de duas colunas com o texto de cada linha centrado na altura: o meio da data dá a altura da linha
  function cronogramaPosicoes(pags) {
    const D = /^(?:de\s+)?(?:\d{1,2}º?(?:\/\d{1,2})?(?:\/\d{4})?\s*(?:a|e|até)\s*)?\d{1,2}º?\/\d{1,2}\/20\d\d$/i, out = [];
    for (const its of pags || []) {
      if (!its) continue; const lin = []; for (const i of its.slice().sort((a, b) => b.y - a.y || a.x - b.x)) { const u = lin.at(-1); if (u && Math.abs(u.y - i.y) < 3 && i.x - u.fim < 12) { u.s += (i.x - u.fim > 1 ? ' ' : '') + i.s; u.fim = i.x + i.w; } else lin.push({ s: i.s, x: i.x, y: i.y, fim: i.x + i.w }); }
      const ds = lin.filter(l => D.test(l.s.replace(/\s+/g, ' '))), c = l => (l.x + l.fim) / 2; if (ds.length < 3) continue; const m = ds.map(c).sort((a, b) => a - b)[ds.length >> 1], col = ds.filter(l => Math.abs(c(l) - m) < 30), esq = Math.min(...col.map(l => l.x)); if (col.length < 3 || esq < 200) continue;
      const dir = lin.filter(l => l.x > esq - 90 && Math.abs(c(l) - m) < 60), txt = lin.filter(l => !dir.includes(l) && l.fim < esq + 20), blocos = col.map((d, k) => { const ls = dir.filter(l => l.y <= d.y && l.y > (col[k + 1]?.y ?? -1) && d.y - l.y < 60); return { d: d.s, m: (d.y + Math.min(...ls.map(l => l.y))) / 2 }; });
      let p = txt.findIndex(l => l.y <= blocos[0].m + 32 && !/^(atividades?|eventos?|datas?( previstas?)?|cronograma.*)$/i.test(l.s)); if (p < 0) continue;
      blocos.forEach((b, k) => { const ev = []; if (!txt[p]) return; const base = Math.min(b.m, 2 * b.m - txt[p].y) - 3; while (txt[p] && txt[p].y >= base && !(k + 1 < blocos.length && txt[p].y < blocos[k + 1].m)) ev.push(txt[p++].s); if (ev.length) out.push({ evento: ev.join(' ').replace(/\s+/g, ' '), data: b.d.replace(/\s+/g, ' ') }); });
    }
    return out;
  }
  const melhorCrono = (a, b) => { const ruim = c => c.filter(x => /^[a-zà-ÿ]|^.{0,7}$|\s\d{1,2}\s*(\)|$|[A-ZÀ-Ý][a-zà-ÿ]{3})|[a-zà-ÿ]\d{1,2}\s[a-z]|\/20\d\d\D/.test(x.evento)).length / Math.max(1, c.length); return b.length > 3 && ruim(b) < 0.25 && ruim(a) > 0.12 ? b.filter(x => !ruim([x])) : a; };
  const dinheiro = v => +v.replace(/\./g, '').replace(',', '.');
  function achaOrgao(t, linhas, b) {
    const TIPO = /prefeitura|c[aâ]mara|tribunal|instituto|secretaria|companhia|universidade|minist[eé]rio|assembleia|pol[ií]cia|conselho|empresa|banco|funda[cç]|ag[eê]ncia|departamento|servi[cç]o\b|autarquia|defensoria|procuradoria|controladoria|advocacia|superintend[eê]ncia|munic[ií]pio|corpo|hospital|\s-\s/i, daBanca = l => (b || []).some(n => palavras(l).includes(palavras(n)));
    const peso = l => 2 * /\(|\s[-–]\s/.test(l) - /^secretaria/i.test(l);
    const c = linhas.slice(0, 45).map(l => l.replace(/^quadro de (servidores|pessoal)\S*\s+d[aoe]s?\s+/i, '')).filter(l => maiusc(l) && l.length > 8 && l.length < 130 && !daBanca(l) && !/^[AO]\s|tendo em vista|torna p|edital|concurso|anexo|^governo d|^estado d|retific|processo|instru[cç]|cap[ií]tulo|provimento|abertura|reserva/i.test(l) && TIPO.test(l)).sort((x, y) => peso(y) - peso(x))[0];
    if (c) return c;
    const f = {}; for (const m of t.slice(0, 9000).replace(/\s+/g, ' ').matchAll(/(?:Defensoria P[uú]blica|Tribunal|Assembleia Legislativa|C[aâ]mara Municipal|Prefeitura|Universidade|Instituto|Secretaria|Companhia|Pol[ií]cia|Minist[eé]rio|Conselho Regional|Procuradoria|Banco|Empresa|Funda[cç][aã]o|Munic[ií]pio)(?: (?:d[aeo]s?|e|[-–]|[A-ZÀ-Ý][\wÀ-ÿ]*))+/g)) { const n = m[0].replace(/( (d[aeo]s?|e|[-–]))+$/, ''), k = palavras(n).split(' ').slice(0, 2).join(' '); if (n.split(' ').length < 2 || daBanca(n)) continue; const g = f[k] ||= { v: 0, n: {} }; g.v++; g.n[n] = (g.n[n] || 0) + 1; }
    const g = Object.values(f).sort((x, y) => y.v - x.v)[0]; if (!g) return ''; const ns = Object.entries(g.n).sort((x, y) => y[1] - x[1]), topo = ns[0][0]; return ns.filter(([n, v]) => n.startsWith(topo) && (v > 1 || ns[0][1] < 3)).sort((x, y) => y[0].length - x[0].length)[0]?.[0] || topo;
  }
  // Cargo único: o nome mais citado depois de "cargo de"
  function cargoCitado(t) {
    const f = {}; for (const m of t.replace(/\s+/g, ' ').matchAll(/(?:cargos?|empregos?|carreira)\s+de\s+([A-ZÀ-Ý][\wÀ-ÿ-]+(?:\s+(?:(?:de|da|do|das|dos|e|em|ou|–|-)\s+)?[A-ZÀ-Ý][\wÀ-ÿ-]*)*)/g)) { const n = m[1].replace(/\s+d[ao]\s+(Classe|Carreira|Quadro|Estado|Munic|Prefeit|Defensoria|Tribunal|C[aâ]mara).*$/, '').trim(), k = palavras(n); if (n.length > 4 && CARGO.test(n) && !/^\S+s$/.test(n)) (f[k] ||= { n, v: 0 }).v++; }
    return Object.values(f).sort((a, b) => b.v * (b.n.includes(' ') ? 2 : 1) - a.v * (a.n.includes(' ') ? 2 : 1) || b.n.length - a.n.length)[0]?.n || '';
  }
  const BENEF = [[/aux[ií]lio[\s-]+alimenta[cç][aã]o|vale[\s-]+alimenta[cç][aã]o/gi, 'Auxílio-alimentação'], [/(?:aux[ií]lio|vale)[\s-]+refei[cç][aã]o/gi, 'Auxílio-refeição'], [/(?:aux[ií]lio|vale)[\s-]+transporte/gi, 'Vale-transporte'], [/aux[ií]lio[\s-]+sa[uú]de/gi, 'Auxílio-saúde'], [/(?:plano|assist[eê]ncia)\s+(?:de\s+)?(?:sa[uú]de|m[eé]dica)(?!\s+complementar\s+da)/gi, 'Assistência médica'], [/(?:plano|assist[eê]ncia)\s+odontol[oó]gic[oa]/gi, 'Assistência odontológica'], [/aux[ií]lio[\s-]+(?:creche|pr[eé][\s-]escolar)/gi, 'Auxílio-creche'], [/cesta\s+b[aá]sica|vale[\s-]+cesta/gi, 'Cesta básica'], [/previd[eê]ncia\s+complementar/gi, 'Previdência complementar'], [/participa[cç][aã]o\s+nos\s+lucros/gi, 'Participação nos lucros'], [/seguro\s+de\s+vida/gi, 'Seguro de vida']];
  function achaBeneficios(t, corpo) {
    const out = [], soma = corpo.match(/R\$\s?[\d.]+,\d{2}\s*\+?\s*(?:\|[^\n]{0,60})?\s*[^\n]{0,60}\n[^\n]{0,60}\+\s*R\$\s?([\d.]+,\d{2})/)?.[1];
    for (const [re, n] of BENEF) { let achou = false, val = ''; for (const m of corpo.matchAll(re)) { const v = corpo.slice(Math.max(0, m.index - 200), m.index + 260); if (/isen[cç]|per capita|cad[uú]nico|assistenciais/i.test(v)) continue; if (!/remunera|vencimento|sal[aá]rio|subs[ií]dio|benef[ií]cio|vantage|R\$/i.test(v)) continue; achou = true; val ||= corpo.slice(m.index, m.index + 170).match(/R\$\s?([\d.]+,\d{2})/)?.[1] || ''; } if (achou) { if (!val && /alimenta/.test(n) && soma) val = soma; out.push(n + (val ? ` (R$ ${val})` : '')); } }
    if (!out.some(x => /alimenta/.test(x)) && /aux[ií]lio-?\s*\|[^\n]*\n\s*alimenta[cç][aã]o/i.test(corpo)) { const v = soma || corpo.match(/\|\s*\+\s*R\$\s?([\d.]+,\d{2})/)?.[1]; out.unshift('Auxílio-alimentação' + (v ? ` (R$ ${v})` : '')); }
    return out.join(', ');
  }
  const ETAPAS = [[/provas?\s+(?:escritas?\s+)?objetivas?/gi, 'prova objetiva'], [/provas?\s+(discursivas?|dissertativas?)|estudo\s+de\s+caso/gi, 'prova discursiva'], [/prova\s+de\s+reda[cç][aã]o/gi, 'redação'], [/prova\s+oral/gi, 'prova oral'], [/prova\s+pr[aá]tica/gi, 'prova prática'], [/(teste|prova|exame)\s+de\s+(aptid[aã]o|capacidade)\s+f[ií]sica/gi, 'teste físico'], [/avalia[cç][aã]o\s+psicol[oó]gica/gi, 'avaliação psicológica'], [/investiga[cç][aã]o\s+social/gi, 'investigação social'], [/(avalia[cç][aã]o|prova)\s+de\s+t[ií]tulos/gi, 'avaliação de títulos'], [/curso\s+de\s+forma[cç][aã]o/gi, 'curso de formação']];
  function lerEdital(texto, pags) {
    const t = texto.replace(/\f/g, '\n'), cab = t.slice(0, 6000), linhas = t.split('\n').map(l => l.trim()).filter(Boolean), b = achaBanca(t), c = lerConteudo(texto), bl = blocoConteudo(texto).replace(/\f/g, '\n'), iBl = bl.length > 800 ? t.indexOf(bl.slice(0, 200)) : -1, corpo = iBl > 0 ? t.slice(0, iBl) + t.slice(iBl + bl.length) : t, regras = iBl > 0 ? t.slice(0, iBl) : t;
    const daAbertura = cab.match(/^\s*edital\s+(?:normativo\s+)?n[.ºo°]*\s*(\d{1,4})\b(?!\s*\/)[^\n]{0,90}(?:\n[^\n]{0,60})?\bde\s+(20\d\d)\b/im); // "EDITAL Nº 1 – DPU, DE 30 DE DEZEMBRO DE 2026"
    const edital = daAbertura ? daAbertura[1] + '/' + daAbertura[2] : (cab.match(/edital[^\n]{0,40}?n[.ºo°]*\s*(\d{1,4}\s*\/\s*\d{4})/i) || cab.match(/n[ºo°]\s*(\d{1,4}\s*\/\s*20\d\d)/i) || [])[1]?.replace(/\s/g, '') || '';
    const org0 = achaOrgao(t, linhas, b), uf = /\bestado$/i.test(org0) && t.match(/Estado (d[eoa] [A-ZÀ-Ý][a-zà-ÿ]+(?: (?:d[eoa] )?[A-ZÀ-Ý][a-zà-ÿ]+){0,3})/)?.[1], orgao = org0 + (uf ? ' ' + uf : ''), crono = melhorCrono(lerCronograma(linhas), cronogramaPosicoes(pags)), evento = (re, nao = /^$/) => crono.find(x => re.test(x.evento) && !nao.test(x.evento))?.data || '';
    const prova = evento(/^(aplica|realiza)[cç][aã]o[^|]*\bprovas?\b(?!.*(discursiva|oral|pr[aá]tica))|^provas?\s+(escritas?\s+)?\(?objetivas?|dia da prova/i, /recurso|convoca|gabarito|resultado|divulga/i) || perto(t, new RegExp('provas?\\s+(?:objetivas?|escritas?)[^.\\n]{0,80}(?:\\n[^.\\n]{0,60})?(?:previst|realizad|aplicad|ser[aã]o|dia)', 'i')) || evento(/(aplica|realiza)[cç]?[aã]?o?[^|]*provas?/i, /recurso|convoca|gabarito|resultado|divulga/i);
    const tx0 = t.match(/\n[\d.\s]*TAXAS?\s*:?[^\n]*\n((?:[a-z]\)[^\n]*R\$[^\n]*\n)+)/)?.[1];
    const taxas = tx0 ? tx0.trim().split('\n').map(l => l.replace(/^[a-z]\)\s*/, '').replace(/[;.]$/, '')) : [...new Set([...t.matchAll(/(?:taxa|valor|inscri[cç][aã]o)[^R$]{0,160}R\$\s?(\d{2,3},\d{2})/gi)].map(m => 'R$ ' + m[1]))].slice(0, 4);
    if (!taxas.length) { const k = t.search(/(taxa|valor)[^\n]{0,40}\binscri/i); if (k >= 0) taxas.push(...new Set([...t.slice(k, k + 3000).matchAll(/R\$\s?(\d{2,3},\d{2})/g)].map(m => 'R$ ' + m[1]).slice(0, 4))); }
    const carga = (t.match(/carga\s+hor[aá]ria[^.]{0,60}?(\d{2})\s*(?:\([^)]*\)\s*)?(?:h|horas)/i) || [])[1];
    const val = [...t.matchAll(/[^.]{0,90}validade[^.]{0,140}?((?:\d{1,2}\s*(?:\([^)]*\))?|um|dois|tr[eê]s|quatro|seis|doze|dezoito|vinte e quatro)\s+(?:anos?|meses))/gi)].find(m => /concurso|sele[cç]|certame/i.test(m[0]) && !/laudo|atestado|defici|documento/i.test(m[0]))?.[1]?.replace(/\s+/g, ' ');
    const nivel = n => /\bt[eé]cnic[oa]\b(?!.*(superior))/i.test(n) ? 'Técnico' : /m[eé]dio|\bauxiliar|\bassistente (?!social|jur)|\bagente|\bguarda|\bsoldado/i.test(n) ? 'Médio' : /analista|engenh|advogad|m[eé]dic|psic[oó]l|contador|professor|enferm|auditor|procurador|fiscal|consultor|defensor|assistente social/i.test(n) ? 'Superior' : '';
    let ant = ''; const base = c.esp.length && !(c.esp.length === 1 && !c.esp[0].nome) ? c.esp : [{ nome: cargoCitado(t) || 'Cargo do edital', topicos: [] }];
    const cargos = base.map((e, i) => ({ nome: e.nome, nivel: ant = nivel(e.nome) || ant, carga: carga ? carga + 'h semanais' : null, esp: i }));
    // salário: na linha do cargo; ou o valor anunciado para a família do cargo; ou o último anunciado antes da linha dele
    const RS = /R\$\s?([\d.]+,\d{2})/g, lc = corpo.split('\n').map(l => l.trim()).filter(Boolean), pl = lc.map(palavras), avisos = []; lc.forEach((l, k) => { const v = [...(l + ' ' + (/R\$/.test(l) ? '' : lc[k + 1] || '')).matchAll(RS)].map(m => dinheiro(m[1])).filter(x => x > 900); if (v.length && /remunera|vencimento|sal[aá]rio|subs[ií]dio|tod[ao]s\s+(as|os)/i.test(l) && !/taxa|inscri/i.test(l)) avisos.push({ k, v: Math.max(...v), fam: /tod[ao]s\s+(as|os)/i.test(l) ? nomePal(l.split(/\s[–-]\s|tod[ao]s/i)[0]) : null }); });
    const todos = [...corpo.matchAll(/\|\s*R\$\s?([\d.]+,\d{2})/g)].map(m => dinheiro(m[1])).filter(v => v > 900), mais = todos.slice().sort((x, y) => todos.filter(z => z === y).length - todos.filter(z => z === x).length)[0];
    const fmt = v => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
    for (const x of cargos) {
      if (cargos.length === 1 && avisos.length) { x.salario = fmt(avisos[0].v); continue; }
      const w = nomePal(x.nome), fim = nomePal(x.nome.split(':').pop()), junto = fim.join(' '); let v = 0;
      if (junto.length > 4) for (const l of lc) if (/R\$\s?\d/.test(l) && fim.every(p => palavras(l).split(' ').includes(p))) { const z = [...l.matchAll(RS)].map(m => dinheiro(m[1])).filter(z => z > 900); if (z.length) { v = Math.max(...z); break; } }
      if (!v) { const f = avisos.find(a => a.fam?.length && a.fam.every(p => w.some(q => q.startsWith(p.replace(/s$/, '').slice(0, 6))))); if (f) v = f.v; }
      if (!v && avisos.length) { let k = -1; for (let i = 0; i < pl.length && k < 0; i++) if (pl[i].split(' ').includes(w[0])) { const j = new Set(pl.slice(Math.max(0, i - 6), i + 12).join(' ').split(' ')); if (w.every(p => j.has(p)) && avisos.some(a => a.k < i && i - a.k < 160)) k = i; } const a = avisos.filter(a => a.k < k).at(-1); if (a) v = a.v; }
      if (!v && todos.length) { const rs = lc.flatMap((l, k) => [...l.matchAll(/(?:^|\|)\s*R\$\s?([\d.]+,\d{2})/g)].map(m => [k, dinheiro(m[1])]).filter(z => z[1] > 900)); let d = 100; pl.forEach((l, i) => { if (!w.every(p => l.split(' ').concat((pl[i + 1] || '').split(' ')).includes(p))) return; for (const [k, z] of rs) if (Math.abs(k - i) < d) { d = Math.abs(k - i); v = z; } }); }
      if (!v && mais && todos.filter(z => z === mais).length >= todos.length * 0.8) v = mais; if (!v && new Set(avisos.map(a => a.v)).size === 1) v = avisos[0].v; if (!v && cargos.length === 1 && avisos.length) v = avisos[0].v; if (v) x.salario = fmt(v);
    }
    for (const x of cargos) if (!x.salario) { const v = new Set(cargos.filter(y => y.nivel === x.nivel && y.salario).map(y => y.salario)); if (v.size === 1) x.salario = [...v][0]; }
    // "Cargo 1: Administrador": o número do cargo liga o conteúdo, a escolaridade, o salário e a tabela de vagas
    const num = l => +(l.match(/^cargo\s+(\d{1,3})\s*[:–-]/i) || [])[1] || 0, marcas = lc.flatMap((l, k) => num(l) ? [[num(l), k]] : []), porNum = marcas.length >= cargos.length && marcas.length > 1 ? cargos.map(c => marcas.find(([, k]) => { const p = pl[k] + ' ' + (pl[k + 1] || ''), w = nomePal(c.nome); return w.every(x => p.split(' ').includes(x)) && !marcas.some(([, z]) => z === k + 1); })?.[0]) : [];
    const vagasNum = {}; let abertas = 0, iv = lc.findIndex(l => /^[\d.]*\s*(das?\s+)?vagas/i.test(l) && maiusc(l)); if (porNum.some(Boolean) && iv >= 0) for (let k = iv + 1; k < lc.length && k < iv + 900; k++) { if (/^\d+\s+D[AEO]S?\s/.test(lc[k])) break; const n = num(lc[k]); if (n) abertas = n; if (!abertas || !/\|/.test(lc[k])) continue; const v = lc[k].split('|').slice(1).join(' ').replace(/\([^)]*\)/g, '').split(/\s+/).filter(x => /^(\d{1,4}|\*+|[–-])$/.test(x)).map(x => +x || 0); if (!v.length) continue; let q = v.at(-1), s = v[0]; for (let z = 1; z < v.length; z++) { if (z > 1 && s && v[z] === s) { q = s; break; } s += v[z]; } vagasNum[abertas] = (vagasNum[abertas] || 0) + q; }
    cargos.forEach((c, i) => { const n = porNum[i]; if (!n) return; if (vagasNum[n] != null) c.vagas = vagasNum[n] ? String(vagasNum[n]) : 'cadastro de reserva'; const v = marcas.filter(m => m[0] === n).map(([, k]) => { const f = marcas.find(m => m[1] > k)?.[1] || k + 40, tr = lc.slice(k, Math.min(f, k + 45)).join(' '); return [...tr.matchAll(RS)].map(m => dinheiro(m[1])).filter(z => z > 900); }).find(z => z.length); if (v) c.salario = fmt(v[1] > v[0] && v.length === 2 ? v[1] : v[0]); const k0 = marcas.find(m => m[0] === n)[1], h = lc.slice(0, k0).filter(l => /n[ií]vel\s+(superior|m[eé]dio|intermedi|fundamental)/i.test(l) && maiusc(l) && l.length < 60 && !/\be\b.*n[ií]vel/i.test(l)).at(-1); if (h) c.nivel = /superior/i.test(h) ? 'Superior' : /fundam/i.test(h) ? 'Fundamental' : 'Médio'; });
    const tab = porNum.filter(Boolean).length === cargos.length && cargos.every(c => c.vagas) ? [] : vagasNasTabelas(pags, cargos); tab.forEach((v, i) => { if (v) cargos[i].vagas = v; });
    const tot = regras.replace(/\s+/g, ' ').match(/(?:provimento|preenchimento|total)\s+(?:efetivo\s+)?(?:de|das)\s+(\d{1,4}(?:\.\d{3})?)\s*(?:\([^)]{3,60}\)\s*)?(?:vagas|cargos|empregos)/i)?.[1] || ''; if (cargos.length === 1 && !cargos[0].vagas && tot) cargos[0].vagas = tot;
    const cotas = [], lim = regras.replace(/\s+/g, ' '); for (const [re, n] of [[/(\d{1,2})\s?%[^.%]{0,160}?(?:defici[eê]ncia|PcD)|(?:defici[eê]ncia|PcD)[^.%]{0,160}?(\d{1,2})\s?%/i, 'pessoas com deficiência'], [/(\d{1,2})\s?%[^.%]{0,160}?negr|\bnegr[ao]s?[^.%]{0,160}?(\d{1,2})\s?%/i, 'pessoas negras'], [/(\d{1,2})\s?%[^.%]{0,120}?ind[ií]gen|ind[ií]gen[^.%]{0,120}?(\d{1,2})\s?%/i, 'indígenas']]) { const m = lim.match(re), v = m && +(m[1] || m[2]); if (v && v <= 40) cotas.push(`${v}% para ${n}`); }
    const etapas = ETAPAS.filter(([re]) => (regras.match(re) || []).length >= 3).map(x => x[1]);
    return { orgao: maiusc(orgao) ? titulo(orgao).replace(/^([^\s:]{2,10}): /, (_, x) => x.toUpperCase() + ' - ').replace(/\(([^)]+)\)/, (_, x) => `(${x.toUpperCase()})`) : orgao, edital, banca: b ? b[1] : '', banca_sigla: b ? b[0] : '', banca_nomes: b || [], data_prova: prova, inscricoes: evento(/^per[ií]odo de (solicita[cç][aã]o de )?inscri/i, /^[^,]{0,45}isen/i) || evento(/per[ií]odo.*inscri|^inscri[cç][oõ]es/i, /isen/i), taxa: taxas.join(', '), validade: val || '', vagas_total: tot, beneficios: achaBeneficios(t, corpo), cotas: cotas.join('; '), etapas, cronograma: crono, cargos, regras: true, semConteudo: !c.bas.length && !c.esp.length };
  }
  // Quais conhecimentos gerais valem para o cargo: "para todos os cargos de consultor", "exceto para o cargo de..."
  function gruposDoCargo(grupos, nome) {
    if (grupos.length < 2 || !nome) return grupos;
    const raiz = s => [...new Set(nomePal(s).map(w => w.replace(/(oes|ao|[aeo]?s|[aeo])$/, '').slice(0, 9)).filter(w => w.length > 1 && !/^(conhec|gera|geral|basic|todo|tod|area|carg|para|nive|excet|exc|comu)/.test(w)))], c = raiz(nome), fr = s => { const g = raiz(s); return g.length ? g.filter(w => c.includes(w)).length / g.length : null; };
    const TODOS = -0.5, notas = grupos.map(g => { const [sim, nao] = g.titulo.split(/\bexceto\b/i); if (nao && fr(nao) === 1 && raiz(nao).length >= c.length) return -1; const s = sim.replace(/\([^)]*\)/g, ''), v = fr(s); return v === null ? TODOS : Math.max(v, ...s.split(/\s+e\s+|[,;]/i).filter(x => raiz(x).includes(c[0])).map(fr)); }), max = Math.max(...notas);
    const fam = grupos.filter((_, i) => max > 0.5 && notas[i] === max || notas[i] === TODOS); return fam.length ? fam : grupos;
  }
  // "4 horas e 30 minutos", na linha da tabela mais próxima do cargo ou na frase que fala da duração
  function duracaoDa(ls, ondes) {
    const H = /(?<!\d)([1-9]\s*(?:\([^)]*\)\s*)?horas(?:\s*e\s*(?:30|trinta)\s*(?:\([^)]*\)\s*)?min(?:utos)?)?|\d\s?h\s?\d{2}\s?min(?:utos)?|[2-6]h(?:30)?)(?![\dh])/i, ok = l => !/decorrid|anteced|semana|in[ií]cio|ap[oó]s|hor[aá]rio|[uú]ltim/i.test(l), x = [];
    ls.forEach((l, k) => { const tabela = (/\|/.test(l) || l.length < 28) && /horas[\s.]*$|\dh\d*(min)?[\s.]*$/i.test(l), frase = /dura[cç][aã]o/i.test(l), v = tabela || frase ? (l + (frase ? ' ' + (ls[k + 1] || '') : '')).match(H) : null; if (v && ok(l)) x.push({ k, v: v[1], tabela }); });
    if (!x.length) return ls.join(' ').match(/(?:provas?)[^.]{0,120}?((?<!\d)[1-9]\s*(?:\([^)]*\)\s*)?horas(?:\s*e\s*30[^.]{0,12}minutos)?)/i)?.[1] || '';
    const tb = x.filter(z => z.tabela), d = z => Math.min(...ondes.map(o => Math.abs(o - z.k))); if (tb.length && ondes.length) { const p = tb.sort((a, b) => d(a) - d(b))[0]; if (d(p) < 12) return p.v; } return x.sort((a, b) => a.k - b.k)[0].v;
  }
  function conteudoDoCargo(texto, i) {
    const c = lerConteudo(texto), t = texto.replace(/\f/g, '\n'), e = c.esp[i];
    let g = gruposDoCargo(c.bas, e?.nome); if (g.length > 1) { const n = /superior/i, k = e && /t[eé]cnic|m[eé]dio/i.test(e.nome) ? /m[eé]dio|t[eé]cnico/i : n, f = g.filter(x => /todos/i.test(x.titulo) || k.test(x.titulo)); g = f.length ? f : g.every(x => /cargo|para/i.test(x.titulo)) || !e ? g : g.slice(0, 1); }
    const mats = g.flatMap(x => x.mats).filter((m, k, a) => a.findIndex(y => palavras(y.nome) === palavras(m.nome)) === k).map(m => ({ ...m }));
    if (e) mats.push(...e.mats.map(m => ({ ...m, esp: true })));
    // quantidade de questões: "Língua Portuguesa | 12"; usa a tabela mais próxima do nome do cargo
    const tab = t.split('\n').map(l => l.trim()), ch = e ? palavras(e.nome.split(':').pop()) : '', ondes = tab.flatMap((l, k) => ch && palavras(l).includes(ch) ? [k] : []);
    const qtd = nome => { const p = palavras(nome).split(' ').slice(0, 5).join(' '), cs = []; tab.forEach((l, k) => { const m = palavras(l).includes(p) && (l.match(/\|\s*(\d{1,3})\s*(\||$)/) || !/\d/.test(l) && l.length < 60 && (tab[k + 1] || '').match(/^(\d{1,3})\s*\|/)); if (m && +m[1] > 0 && +m[1] <= 120) cs.push([k, +m[1]]); }); if (!cs.length) return 0; return ondes.length ? cs.sort((x, y) => Math.min(...ondes.map(o => Math.abs(o - x[0]))) - Math.min(...ondes.map(o => Math.abs(o - y[0]))))[0][1] : cs[0][1]; };
    // muitos editais só dizem quantas questões são de gerais e de específicos: reparte entre as matérias de cada parte
    const parte = re => { const xs = tab.flatMap((l, k) => { const m = l.match(re); return m && +m[1] > 0 && +m[1] <= 200 ? [[k, +m[1]]] : []; }); if (!xs.length) return 0; if (xs.every(x => x[1] === xs[0][1])) return xs[0][1]; if (xs.length === c.esp.length && i != null) return xs[i][1]; return ondes.length ? xs.sort((x, y) => Math.min(...ondes.map(o => Math.abs(o - x[0]))) - Math.min(...ondes.map(o => Math.abs(o - y[0]))))[0][1] : xs[0][1]; };
    const disciplinas = mats.map(m => ({ nome: m.nome, questoes: m.nome === 'Conhecimentos Específicos' ? 0 : qtd(m.nome), topicos: m.topicos, esp: !!m.esp })); let aprox = false;
    for (const [lado, re] of [[false, /conhecimentos\s+(?:gerais|b[aá]sicos|comuns)[^|\n]{0,30}\|\s*(\d{1,3})\s*(?:\||$)/i], [true, /conhecimentos\s+espec[ií]ficos[^|\n]{0,30}\|\s*(\d{1,3})\s*(?:\||$)/i]]) { const ds = disciplinas.filter(d => d.esp === lado); if (!ds.length || ds.every(d => d.questoes)) continue; const n = parte(re); if (n) { const r = Motor.repartir(n, ds.map(d => Math.sqrt(d.topicos.length))); ds.forEach((d, k) => { d.questoes = Math.max(1, r[k]); }); if (ds.length > 1) aprox = true; } }
    const soma = disciplinas.every(d => d.questoes) ? disciplinas.reduce((s, d) => s + d.questoes, 0) : 0;
    const tot = t.match(/(\d{2,3})\s*(?:\([^)]*\)\s*)?quest[oõ]es\s+(?:objetivas|de\s+m[uú]ltipla)|total[^\n|]{0,20}\|\s*(\d{2,3})\s*(?:\||\n)/i)?.[1], ce = /julgad[oa]s?\s+(?:como\s+)?c(?:erto|orret)|CERTO\s+ou\s+ERRADO/i.test(t);
    const alt = /quatro\s+alternativas|\(?A,\s*B,\s*C\s*e\s*D\)?/i.test(t) && !/cinco\s+alternativas|C,\s*D\s*e\s*E/i.test(t) ? 4 : 5, dur = duracaoDa(tab, ondes) || '';
    return { tipo: ce ? 'ce' : 'multipla', alternativas: alt, total_questoes: soma || +tot || 0, aprox, duracao: dur.replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim(), disciplinas };
  }

  function conteudoColado(texto) { const c = lerConteudo(texto, true); return { regras: true, alternativas: 5, total_questoes: 0, duracao: '', disciplinas: [...c.bas.flatMap(g => g.mats), ...c.esp.flatMap(e => e.mats)].map(m => ({ ...m, questoes: 0 })) }; }

  // ---------- provas ----------
  // Encontra cada questão pelo número e devolve os mesmos apontamentos que a leitura com IA: {n, d, t, ini, fim, tx}
  const VAZIAS = new Set('de da do das dos e em no na nos nas a o os as ao aos para por com um uma que se sobre entre seu sua seus suas ou lei nº conceitos noções básicas básicos princípios gerais uso tipos geral alterações'.split(' ').map(palavras));
  const termos = s => [...new Set(palavras(s).split(' ').filter(w => w.length > 3 && !VAZIAS.has(w)).map(w => w.slice(0, 7)))];
  // fixo: classificação conferida à mão, {número: {d, t}}. Com ela, as palavras da questão não contam e o que não está na lista fica de fora
  // A questão só vale para o tópico se usar a expressão dele ("princípio da insignificância", "Lei nº 13.303"), e não só palavras soltas parecidas
  const VAGAS = /^(conceito|modelo|referencia|analise|gestao|controle|processo|administracao|administrativo|publico|publica|sistema|servico|desenvolvimento|informacao|tecnologia|politica|programa|projeto|nacional|federal|estadual|lei|direito|forma|tipo|tecnica|metodo|uso|utilizacao|aplicacao|nocao|principio|social|geral|trabalho|acao|avaliacao|planejamento|organizacao|atividade|profissional|relacao|funcao|basico|principal|elemento|caracteristica|recurso|dado|alteracao|legislacao|estado|codigo|civil|pessoa|area|norma|estrutura|fundamento|ferramenta|qualidade|seguranca)$/;
  const fichas = s => palavras(s).split(' ').filter(w => w.length > 2 && !/^(dos?|das?|com|para|por|pelos?|pelas?|que|nos?|nas?|aos?|uma?|seus?|suas?|sobre|entre|como|sao|ser|art|sua)$/.test(w)).map(w => /^\d/.test(w) ? w : w.replace(/(oes|aes)$/, 'ao').replace(/([aeo])is$/, '$1l').replace(/([^s])s$/, '$1'));
  function trata(topico, questao) {
    const num = /\d{1,2}\.\d{3}/g, q = fichas(questao), nq = new Set(questao.match(num) || []); if ((topico.match(num) || []).some(n => nq.has(n))) return true;
    const t = fichas(topico.replace(/\([^)]*\)/g, ' ')), tem = new Set(q), par = new Set(q.map((w, i) => w + ' ' + q[i + 1])); if (t.length === 1) return tem.has(t[0]) && !VAGAS.test(t[0]);
    const ps = new Set(t.slice(1).map((w, i) => t[i] + ' ' + w).filter(p => par.has(p))); if (t.length === 2) return ps.size > 0;
    return ps.size > 1 || [...ps].some(p => p.split(' ').some(w => !VAGAS.test(w)));
  }
  function apontar(texto, discs, cargo = '', nome = '', fixo = null) {
    // em prova de outra profissão, os Conhecimentos Específicos só entram quando a semelhança é grande
    const area = termos(cargo.split(':').pop()).filter(w => !COMUNS.test(w)), topo = new Set(termos(texto.slice(0, 8000))), afim = !area.length || area.some(w => topo.has(w)), minEsp = afim ? 0.45 : 1.1;
    // o número pode vir como "Questão 12", "12." ou sozinho na linha: fica a forma que acha mais questões em sequência
    const formas = [n => '(^|\\n)\\W*quest[aã]o\\s+0*' + n + '\\b[^\\n]*\\n(?:\\s*\\(?(?:correta|gabarito)[^\\n]*\\n)?', n => '(^|\\n)[\\s*#]*0*' + n + '\\s*\\\\?[.)|–-][\\s*|]*(?=["“‘\'(\\[A-ZÀ-Ý])', n => '(^|\\n)[\\s*#]*0*' + n + '[ \\t]*\\n\\s*(?=["“‘\'(\\[A-ZÀ-Ý])', n => '(^|\\n)[ \\t]*0*' + n + '[ \\t]+(?=["“‘\'(\\[A-ZÀ-Ý])'];
    let pos = []; for (const [k, f] of formas.entries()) {
      const ps = []; let de = 0; for (let n = 1; n <= 130; n++) {
        const r = new RegExp(f(n), k ? 'g' : 'gi'); r.lastIndex = de; let m;
        while ((m = r.exec(texto)) && k && !/(^|[\s(])[A-Ea-e]\s*[).]\s|\n[ \t]*B[ \t]+\S[^]*\n[ \t]*C[ \t]+\S/.test(texto.slice(m.index + m[0].length, m.index + 3500))) { } if (!m || (ps.length && m.index - de > 12000)) { if (n > 3 && !ps.length) break; continue; }
        ps.push([n, m.index, m.index + m[0].length]); de = m.index + m[0].length;
      }
      if (ps.length > pos.length * (k === 3 ? 1.5 : 1.15)) pos = ps; if (!k && ps.length >= 8) break;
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
      { const u = [...s.matchAll(/\n[\s*]*(?:\(?[C-Ec-e]\s*[).][^\n]|[DE][ \t]+\S)/g)].at(-1), v = u ? s.slice(u.index + 3).search(/\S[^\n]*\n\s*(?:\n|\d{1,3}\s*\n)/) : -1; if (v >= 0) { const r = s.slice(u.index + 3 + v), x = r.search(/\n\s*(?:\n|\d{1,3}\s*\n)/); s = s.slice(0, u.index + 3 + v + x); } } // rodapé da página depois da última alternativa
      const w = s.trim().split(/\s+/); if (w.length < 8) return; const sec = secoes.filter(x => x[0] < a).at(-1)?.[1] ?? -1; // -2: matéria que não está no edital; só vale se o assunto bater mesmo com um tópico
      const q = new Set(termos(s)); let m = null;
      if (fixo) { if (!fixo[n]) return; m = { ...fixo[n], v: 1 }; } else TT.forEach((ts, d) => { if (sec >= 0 ? d !== sec : sec === -2 && /portugu|racioc|matem/i.test(discs[d].nome)) return; ts.forEach((x, t) => { const v = nota(x, q); if (!m || v > m.v) m = { d, t, v }; }); });
      if (!fixo) if (!m || m.v < (sec === -2 ? 1 : sec < 0 ? 0.9 : /espec[ií]fic/i.test(discs[sec].nome) ? minEsp : 0)) return;
      if (!fixo && !/portugu|gramat|racioc|matem/i.test(discs[m.d].nome) && !trata(discs[m.d].topicos[m.t].t, s)) return;
      if (!fixo && alheia(s, discs[m.d].topicos[m.t].t)) return; const g = texto.slice(a, b + s.length).match(/\((?:correta|gabarito|resposta)\s*:\s*([A-E])\)/i)?.[1], tb = bases.findIndex(x => n >= x[0] && n <= x[1]);
      linhas.push({ n, d: m.d, t: m.t, aprox: m.v < 0.45, ini: w.slice(0, 8).join(' '), fim: w.slice(-7).join(' '), gab: g || null, tx: tb >= 0 ? tb + 1 : null });
    });
    return linhas;
  }
  const COMUNS = /^(analist|tecnico|engenha|enghenh|auxilia|assiste|agente|profess|especia|medicin)$/;
  // Norma própria de outro órgão ("Código de Ética do IBAMA", "Lei Municipal n.º 10") só interessa se o edital também a cita
  const alheia = (s, topico) => { const m = s.match(/regimento interno|\bportaria\b|\bresolu[cç][aã]o (?:n|conjunta|tj|tr[et])|lei org[aâ]nica|lei (?:complementar )?(?:estadual|municipal|distrital)|estatuto dos servidores|(?:c[oó]digo de (?:conduta|[eé]tica)[^.;]{0,60}|citado c[oó]digo de [eé]tica )\bd[ao] [A-Z]{3,}/i); return !!m && (/^c/i.test(m[0]) ? /\bd[ao] [A-Z]{3,}$/.test(m[0]) : true) && !palavras(topico).includes(palavras(m[0]).split(' ').slice(0, 2).join(' ')); };
  // Provas de certo ou errado: "julgue os itens" seguido de itens numerados. O comando e a situação descrita vão junto com cada item
  function apontarCE(texto, discs, cargo = '', nome = '') {
    const area = termos(cargo.split(':').pop()).filter(w => !COMUNS.test(w)), topo = new Set(termos(nome || texto.slice(0, 6000))), espec = texto.search(/conhecimentos espec[ií]ficos\s*(--|\n)/i), afim = !area.length || area.some(w => topo.has(w));
    const TT = discs.map(d => d.topicos.map(t => termos(t.t))), freq = {}; TT.flat().flat().forEach(w => freq[w] = (freq[w] || 0) + 1);
    const nota = (w, q) => w.reduce((s, x) => s + (q.has(x) ? 1 / Math.sqrt(freq[x]) : 0), 0) / Math.sqrt(Math.max(1, w.length));
    const pt = discs.findIndex(d => /portugu/i.test(d.nome)), linhas = [], pos = []; let de = 0;
    for (let n = 1; n <= 200; n++) { const r = new RegExp('(^|\\n)[ \\t|]*' + n + '[ \\t]+(?=["“‘(]?[A-ZÀ-Ý])', 'g'); r.lastIndex = de; const m = r.exec(texto); if (!m || pos.length && m.index - de > 9000) continue; if (!pos.length && !/julgue/i.test(texto.slice(Math.max(0, m.index - 900), m.index))) continue; pos.push([n, m.index, m.index + m[0].length]); de = m.index + m[0].length; }
    let grupo = null, fimAnt = 0, tb = 0; const limpo = x => x.replace(/\n[^\n]*(?:cebraspe|cespe)[^\n]*(?=\n|$)/gi, '\n').replace(/(^|\n)\s*(?:espaço livre|rascunho)\s*(?=\n|$)/gi, '\n'), pal = x => x.trim().split(/\s+/);
    pos.forEach(([n, a, b], i) => {
      const antes = texto.slice(fimAnt, a), j = [...antes.matchAll(/julgue/gi)].at(-1);
      if (j || !i) { // novo grupo: separa o comando (último parágrafo) da situação descrita antes dele
        grupo = null; let x = i ? antes : antes.slice(-9000); if (!i) { const k = [...x.matchAll(/provas? objetivas?\s*--|conhecimentos (?:b[aá]sicos|gerais)\s*(?:--|\n)|\n\s*\W*l[ií]ngua portuguesa\W*\n/gi)].at(-1); if (k) x = x.slice(k.index + k[0].length); } const ps = limpo(x).split(/\n\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(p => p && !(!i && /^[•-]?\s*(?:cada um dos itens|nos itens que|eventuais espa|em sua|ao receber)|folha de respostas/i.test(p)) && !/^\W*(?:conhecimentos (?:espec|b[aá]s|gerais)[^.]*|provas? objetivas?|texto \w+)\W*$/i.test(p)); const k = ps.findLastIndex(p => /julgue/i.test(p));
        if (k >= 0) { let cmd = ps[k].replace(/^\W*conhecimentos (?:espec[ií]ficos|b[aá]sicos|gerais)\s*-*\s*/i, '').replace(/^\W*(?:l[ií]ngua portuguesa|provas? objetivas?)\s*--\s*/i, ''); let sit = ps.slice(0, k).filter(p => p.length > 40 || /^[A-Z]:|^•/.test(p)).join('\n'); if (cmd.length > 700) { const c = cmd.search(/[^.!?]*julgue/i); sit += '\n' + cmd.slice(0, c); cmd = cmd.slice(c).trim(); }
          const precisa = /situa[cç][aã]o|precedente|anterior|text|apresentad|acima|proposi|figura|tabela|gr[aá]fic|hipot[eé]tic|informa[cç][oõ]es|nesse caso|caso/i.test(cmd); grupo = { cmd, tx: null, cai: (cmd.match(/julgue/gi) || []).length > 1 || precisa && (sit.length < 120 || !i && sit.length < 400) || /figura|gr[aá]fico|tabela|imagem|mapa/i.test(cmd) };
          if ((precisa || sit.length > 80) && !grupo.cai) { const w = pal(sit); grupo.tx = ++tb; linhas.push({ tb, texto: sit, ini: w.slice(0, 8).join(' '), fim: w.slice(-8).join(' ') }); } }
      }
      let s = texto.slice(b, pos[i + 1]?.[1] ?? b + 900); const br = s.search(/\n\s*\n/), jul = /julgue/i.test(s); if (br > 0) s = s.slice(0, br);
      const cola = s.match(/[.!?”"]\s*\n(?=(?:Julgue|Com |Considerando|Acerca|A respeito|A partir|A propósito|No |Na |Nos |Nas |Em |À |Ao |Quanto|Sobre|Tendo|De acordo|Relativ|Ainda|Segundo|Conforme|Ante)[^.!?]*julgue)/); if (cola) s = s.slice(0, cola.index + 1); fimAnt = b + s.length; if (cola && /situa[cç][aã]o|hipot|precedente|caso|text/i.test(texto.slice(fimAnt, fimAnt + 260))) return;
      if (!grupo || grupo.cai || !cola && jul && br < 0 || /\bfigura|\bgr[aá]fico|\btabela/i.test(s) || (s.match(/\b(?:the|of|and|is|to|los|las|el|una)\b/g) || []).length > 2 || s.length < 40 || s.length > 900 || !/[.!?”"»)]\s*$/.test(s) || / \| /.test(s) || /\b(?:a seguir|seguinte)\b(?!.*[:“])/.test(s)) return;
      const q = new Set(termos(s)), c = new Set(termos(grupo.cmd)), ling = pt >= 0 && /ideias|lingu[ií]stic|gramatica|sentidos|textua/i.test(grupo.cmd) && grupo.tx; let m = null;
      TT.forEach((ts, d) => { if (ling ? d !== pt : d === pt) return; ts.forEach((x, k) => { const v = nota(x, q) + nota(x, c); if (!m || v > m.v) m = { d, t: k, v }; }); });
      if (!m || !ling && m.v < (!afim && (espec >= 0 && a > espec || /espec[ií]fic/i.test(discs[m.d].nome)) ? 1.4 : 0.75)) return; if (alheia(s + ' ' + grupo.cmd, discs[m.d].topicos[m.t].t)) return;
      const w = pal(s); linhas.push({ n, d: m.d, t: m.t, aprox: m.v < 0.6, ini: w.slice(0, 8).join(' '), fim: w.slice(-7).join(' '), gab: null, tx: grupo.tx, comando: grupo.cmd });
    });
    return linhas;
  }
  // ---------- gabarito ----------
  // Um arquivo de gabarito pode ter vários cargos e vários tipos de prova. Só vale o quadro que é com certeza o da prova; na dúvida, fica sem gabarito
  const LETRA = '[A-EX*#]|ANULAD[AO]|NUL[AO]|anulad[ao]', normaLetra = l => /^[A-E]$/.test(l) ? l : 'X';
  function quadros(txt) {
    const ls = txt.split(/[\n\f]+/).map(l => l.replace(/\s+/g, ' ').trim()).map(l => /^(?:[a-ex*] ){7,}[a-ex*]$/.test(l) ? l.toUpperCase() : /^(?:\d{1,3}[A-EX*] ?)+$/.test(l) ? l.replace(/(\d)([A-EX*])/g, '$1 $2') : l).filter(Boolean), out = []; let cab = [], atual = [], nums = null, solto = null, respondeu = false;
    const novo = (k, rot) => { const b = { cab: rot, mapa: {}, coluna: k }; out.push(b); return b; };
    const poe = (k, n, l, cols) => {
      if (n < 1 || n > 200) return; let b = atual[k];
      if (!b || b.mapa[n] || cols !== atual.cols) { if (!respondeu && b && cols === atual.cols && b.mapa[n]) { /* mesmo cabeçalho, outro quadro */ } if (cols !== atual.cols) atual = Object.assign([], { cols }); const nomes = cols > 1 ? [...cab].reverse().map(c => c.split(/ \| |\s(?=\d{3} - )/)).find(c => c.length === cols) : null; b = atual[k] = novo(k, nomes ? [nomes[k]] : cols > 1 ? [] : cab.slice(-8)); }
      b.mapa[n] = normaLetra(l); respondeu = true;
    };
    for (let i = 0; i < ls.length; i++) {
      const l = ls[i];
      if (nums) { // linha de respostas embaixo da linha de números
        const v = l.replace(/\|/g, ' ').trim().split(/\s+/), r = v.slice(-nums.length); if (v.length >= nums.length && r.every(x => new RegExp(`^(?:${LETRA}|0|-)$`).test(x)) && v.slice(0, -nums.length).every(x => !/^\d+$/.test(x))) { nums.forEach((n, k) => /^[0-]$/.test(r[k]) || poe(0, n, r[k], 1)); nums = null; cab = []; continue; }
        if (!/\d/.test(l) && l.length < 60) { cab.push(l); continue; } nums = null;
      }
      const v = l.replace(/\|/g, ' ').trim().split(/\s+/), num = []; for (let k = v.length - 1; k >= 0 && /^\d{1,3}$/.test(v[k]); k--) num.unshift(+v[k]); const uteis = num.filter(n => n);
      if (uteis.length >= 2 && uteis.every((n, k) => !k || n === uteis[k - 1] + 1) && v.slice(0, v.length - num.length).every(x => !/\d/.test(x))) { nums = num; continue; }
      if (/^\d{1,3}$/.test(l)) { solto = +l; continue; } if (solto && new RegExp(`^(?:${LETRA})$`).test(l)) { poe(0, solto, l, 1); solto = null; cab = []; continue; } solto = null;
      const ps = [...l.matchAll(new RegExp(`(?:^|[\\s|])0*(\\d{1,3})(?:\\s*[-–.:)|]\\s*|\\s+)+(${LETRA})(?=$|[\\s|,;])`, 'g'))].map(m => [+m[1], m[2]]), resto = l.replace(new RegExp(`(?:^|[\\s|])0*\\d{1,3}(?:\\s*[-–.:)|]\\s*|\\s+)+(?:${LETRA})(?=$|[\\s|,;])`, 'g'), '');
      if (ps.length && (ps.length > 1 || resto.length < 40) && !/tipo|quest[aã]o \d+ tipo/i.test(l)) { const rep = ps.filter(p => p[0] === ps[0][0]).length; const vezes = {}, larg = Math.max(...ps.map(p => ps.filter(x => x[0] === p[0]).length)); if (rep > 1 && rep === ps.length) ps.forEach((p, k) => poe(k, p[0], p[1], rep)); else if (larg > 1) { if (atual.vistos && atual.cols === larg && ps.some(p => atual[0]?.mapa[p[0]])) atual = Object.assign([], { cols: 0 }); ps.forEach(p => { const k = vezes[p[0]] = (vezes[p[0]] ?? -1) + 1; if (ps.filter(x => x[0] === p[0]).length === larg) poe(k, p[0], p[1], larg); }); atual.vistos = true; } else ps.forEach(p => poe(0, p[0], p[1], 1)); cab = []; continue; }
      if (respondeu && l.length < 160 && /tipo|vers[aã]o|cargo|c[oó]digo|gabarito \d|^\d{1,3}(\.\d+)? ?[-–.]? ?[A-ZÀ-Ý]{4}|^[A-Z]\d{2} - /i.test(l)) atual = Object.assign([], { cols: atual.cols }); // começou outro quadro
      cab.push(l); respondeu = false;
    }
    // quadro que só repete o cargo no primeiro tipo herda o nome
    let cargo = []; for (const b of out) { const x = b.cab.filter(c => /[a-zà-ý]{4}/i.test(c.replace(/tipo|vers[aã]o|branca|verde|amarela|azul|rosa|cinza|prova|gabarito|preliminar|definitivo/gi, ''))); if (x.length) cargo = x; else b.cab = [...cargo, ...b.cab]; }
    return out.filter(b => Object.keys(b.mapa).length >= 5);
  }
  const tipoDe = t => { const m = t.match(/(?:^|\n|[-–] )\W*prova\s*:?\s*(?:tipo\s*)?[“"']?0*(\d|[A-DX-Z])\W*(?=\n|$|\(data)/im) || t.match(/(?:tipo(?:\s+de)?(?:\s+(?:gabarito|prova))?|vers[aã]o|gabarito|modelo)\s*:?\s*[-–−]?\s*[“"']?0*(\d{1,2}|[A-D])(?=\b|tipo)(?!\s*(?:\/|de\s+\d|quest))/i); return m ? m[1].toUpperCase() : null; };
  function gabarito(txt, prova, nome) {
    // caderno já respondido: "Questão 01 (Correta: D)"
    const resp = [...txt.matchAll(/quest[aã]o\s+0*(\d{1,3})\b[^\n(]{0,40}\s*\(?\s*(?:correta|gabarito|resposta)\s*:\s*([A-E]|anulada)\b/gi)]; if (resp.length >= 5) return Object.fromEntries(resp.map(x => [x[1], x[2].length > 1 ? 'X' : x[2].toUpperCase()]));
    let qs = quadros(txt); if (!qs.length) return null; const capa = prova.slice(0, 4500), t0i = tipoDe(capa.replace(/quadro.*gabarito/gi, '')) || (prova.match(/tipo\s*[“"']?0*([1-9A-D])[”"']?\s*[-–|]\s*[^\n]{0,40}p[aá]gina/i) || capa.match(/tipo de prova\s*\n[^]{0,420}?(?:\s|\|)([1-4])\s*(?:\||\n)/i) || capa.match(/c[oó]digo da prova[^]{0,120}?\b[A-Z]\d{2}\s+([W-Z])\b/i) || [])[1]?.toUpperCase() || null, quem = new Set(palavras(nome + ' ' + capa.slice(0, 1800)).split(' ').filter(w => w.length > 3)), noNome = new Set(palavras(nome).split(' ').filter(w => w.length > 3));
    const vazias = new Set('concurso publico prova objetiva gabarito definitivo preliminar oficial edital cargo cargos nivel superior medio aplicacao aplicada tipo questao questoes conhecimentos resposta respostas provas para data publicacao divulgacao branca branco verde amarela amarelo azul rosa cinza laranja'.split(' '));
    const ORGAO = /^(tribunal|prefeitura|c[aâ]mara|minist[eé]rio|governo|estado|munic[ií]pio|secretaria|universidade|conselho|funda[cç]|instituto|companhia|empresa|concurso|edital|gabarito|banco)/i;
    const nota = b => { let mx = 0; if (b.cab.some(c => (c.match(/\b\d{2,3} ?[-–] ?[A-ZÀ-Ý]/g) || []).length > 1)) return 0; for (const c of b.cab) { if (qs.length > 1 && ORGAO.test(c.trim())) continue; const cod = c.match(/\b([A-Z]{1,2}\d{2}|\d+_\w+_\w+|[A-Z]+_\d+)\b/)?.[1]; if (cod && new RegExp(`['’‘"\\s(]${cod}['’"\\s),]`).test(capa)) return 9; const w = [...new Set(palavras(c).split(' ').filter(x => x.length > 3 && !vazias.has(x) && !/^\d+$/.test(x)))]; if (!w.length) continue; const a = w.filter(x => quem.has(x)).length, n = w.filter(x => noNome.has(x)).length; mx = Math.max(mx, a ? a / w.length + 0.1 * a + 0.2 * n / w.length : 0); } return mx; };
    qs = qs.map(b => ({ ...b, tipo: tipoDe(b.cab.join(' \n ')) })); const tipos = new Set(qs.map(b => b.tipo).filter(Boolean));
    const t0 = t0i && !tipos.has(t0i) && /^[A-D]$/.test(t0i) && [...tipos].some(x => /^\d$/.test(x)) ? String('ABCD'.indexOf(t0i) + 1) : t0i; if (t0 && tipos.has(t0)) qs = qs.filter(b => b.tipo === t0); else if (tipos.size > 1 || t0 && t0 !== '1' && tipos.size === 1) return null;
    if (qs.length > 2) { const c = {}; for (const b of qs) for (const w of new Set(palavras(b.cab.join(' ')).split(' '))) c[w] = (c[w] || 0) + 1; for (const w in c) if (c[w] > qs.length / 2) vazias.add(w); }
    for (const b of qs) b.nota = nota(b);
    const mx = Math.max(...qs.map(b => b.nota)); const combina = l => l.every((b, i) => l.every((c, j) => j <= i || Object.keys(b.mapa).every(k => !c.mapa[k] || c.mapa[k] === b.mapa[k]))); let bons = combina(qs) ? qs : mx >= 0.7 ? qs.filter(b => b.nota >= mx - 0.001) : [];
    // conhecimentos básicos em um quadro e específicos em outro
    const n = b => Object.keys(b.mapa).map(Number); if (bons.length > 1 && combina(bons)) bons = [{ mapa: Object.assign({}, ...bons.map(b => b.mapa)) }];
    if (!bons.length || bons.some(b => JSON.stringify(b.mapa) !== JSON.stringify(bons[0].mapa))) return null;
    const m = { ...bons[0].mapa }, min = Math.min(...Object.keys(m).map(Number)); if (min > 1) { const antes = qs.filter(b => Math.max(...n(b)) < min && b.mapa[1]); if (antes.length === 1) Object.assign(m, antes[0].mapa); }
    return m;
  }

  window.Regras = { trata, apontarCE, gabarito, quadros, posicoes, vagasNasTabelas, lerEdital, conteudoDoCargo, lerConteudo, conteudoColado, apontar, termos, achaBanca, titulo };
})();
