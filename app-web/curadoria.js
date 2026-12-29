// Provas conferidas à mão, questão por questão. Aqui não há texto de prova: só o número da questão, o assunto dela e,
// quando o gabarito oficial é uma imagem que o celular não lê direito, a letra. A prova continua sendo baixada na fonte.
(() => {
  // assunto: [o que procurar no tópico do edital, o que procurar no nome da matéria]
  const TEMAS = {
    comp: [/compreensao|interpretacao/, /portug/], fig: [/figuras de linguagem/, /portug/], sin: [/sinonim|significacao|semantic/, /portug/], disc: [/discurso/, /portug/], conc: [/concordancia/, /portug/], pont: [/pontuacao/, /portug/],
    voz: [/vozes/, /portug/], morf: [/morfossint|classes (de|gramat)|funcoes sintat/, /portug/], reda: [/^redacao|reescrit|frases corretas/, /portug/], flex: [/flexao verbal|flexao nominal e|tempos e modos|verbos/, /portug/], form: [/formacao de palavras/, /portug/], crase: [/crase/, /portug/], coor: [/subordinacao|periodo composto/, /portug/], conec: [/conectiv|conjunc|coesao/, /portug/],
    rel: [/relacoes arbitrarias|estrutura logica/, /logic|matem/], sit: [/logica das situacoes|raciocinio matematico|sequenci|problemas/, /logic|matem/], ded: [/conjunto de hipoteses|proposic|argument|deduc/, /logic|matem/],
    win: [/windows|sistemas? operaciona/, /informat|tecnolog/], off: [/word|excel|planilha|editor/, /informat|tecnolog/], net: [/internet|navegador|nuvem/, /informat|tecnolog/], seg: [/seguranca|virus|malware/, /informat|tecnolog/],
    est: [/estrutura organizacional|organizacoes formais|departamentaliza/], teo: [/evolucao das teorias|teorias? (da|das|de) (administracao|organizac)/], pp: [/convergencias?|publica e a gestao privada/], proc: [/processo organizacional|funcoes administrativas/], plan: [/gestao estrategica planejamento|^planejamento estrategico|planejamento estrategico tatico/], gproc: [/gestao (de|por) processos/], proj: [/gestao (de|por) projetos/], qual: [/gestao da qualidade|excelencia nos servicos/], res: [/gestao (de|por) resultados/], dec: [/tipos de decisao|tomada de decisao|processo decisorio/], modadm: [/modelos de administracao publica|governanca e gestao publica|reformas? administrativ/], gov: [/governanca/],
    mot: [/motivacao/], lid: [/lideranca/], comu: [/comunicacao interpessoal|comunicacao na gestao|comunicacao organizacional/], des: [/desempenho/], met: [/metodos e sistemas de avaliacao de desempenho|modelos de avaliacao de desempenho/, , 'des'],
    comport: [/comportamento humano|comportamento organizacional/], gru: [/grupos e equipes|grupos/], equi: [/desenvolvimento de equipes|grupos e equipes|trabalho em equipe/], cult: [/cultura (e clima )?organizacional/], clima: [/pesquisa de clima|cultura e clima/], diag: [/diagnostico (e intervencao )?organizacional|diagnostico e intervencao/], interv: [/diagnostico e intervencao/, , 'diag'], poder: [/poder e influencia/], conf: [/conflitos/], apr: [/aprendizagem organizacional/], mud: [/gestao da mudanca|mudanca organizacional/], div: [/diversidade/], epes: [/gestao estrategica de pessoas/],
    rec: [/recrutamento/], ent: [/entrevistas? e tecnicas|entrevistas? de selecao|tecnicas de selecao/, , 'rec'], enp: [/entrevista psicologica/, , 'ent'], tes: [/testes psicologicos|satepsi/], avp: [/avaliacao psicologica/], soc: [/integracao e socializacao/], tre: [/treinamento desenvolvimento|treinamento e desenvolvimento|educacao corporativa/], lnt: [/necessidades de treinamento/, , 'tre'], avt: [/avaliacao de (programas de )?treinamento/, , 'tre'], cmp: [/gestao por competencias|mapeamento e avaliacao de competencias/], map: [/mapeamento e avaliacao de competencias/, , 'cmp'], fee: [/feedback/], car: [/carreiras?/], cargo: [/descricao de cargos/], rem: [/salarios e remuneracao|remuneracao estrategica/], ind: [/indicadores de gestao de pessoas/],
    qvt: [/qualidade de vida/], bem: [/bem estar|engajamento/], str: [/estresse/], bur: [/burnout/], asse: [/assedio/], psi: [/fatores psicossociais/], sm: [/saude mental/], erg: [/ergonomia/], coach: [/coaching/], gc: [/gestao do conhecimento/], esg: [/\besg\b/], pot: [/evolucao historica e principais abordagens|psicologia organizacional e do trabalho/], pcd: [/pessoas? com deficiencia/], doc: [/documentos psicologicos|laudos pareceres/], cep: [/codigo de etica profissional do psicologo/], sig: [/sigilo/, , 'cep'],
    clt: [/consolidacao das leis do trabalho|direito do trabalho/], lgpd: [/protecao de dados pessoais|lgpd/, /^(?!.*inform)/], lai: [/acesso a informacao/], est13: [/13 303/], ind2: [/administracao (direta|indireta)/], resp: [/responsabilidade civil/], prin: [/conceito principios e organizacao|principios basicos da administracao|principios (constitucionais|expressos)/], poderes: [/poderes (da administracao|administrativos)|conceito principios e organizacao/], atos: [/atos? administrativos?|conceito principios e organizacao/], incap: [/incapacidade laborativa/], lp99: [/9 784/],
  };
  // g: letras do gabarito oficial, da questão 1 em diante; q: assunto e números; c: consertos da leitura automática da página escaneada
  const PROVAS = {
    53304: { g: 'DAEBCEDDABDECBCDAEDEADEACABDBDAEACBEDDCABEBDCDEAADACBCBEDBCEDEDACBDAEB', q: 'rel:16,19,21 sit:18,20 net:24 est:31,32 cult:33,34 lid:35,36 gru:37,38,57 mot:39,40 ind:41 ent:43,50 tes:44 fee:45 met:46 map:47 lnt:48 avt:49 rem:51 clima:52 incap:53 equi:54,55 poder:56 pot:58,59 sm:60 bur:61 qvt:62 psi:64' },
    53113: { g: 'DEBDAEBACCCBAECEDBDACDABEABBEEACDCADBEDCAAEDBCCEADBACBEDBACD', q: 'seg:9 doc:29 tes:36 map:37 qvt:38 ind:39 fee:40 ent:41,52 str:42 cult:43 cmp:44 equi:45 pot:46,54 sm:47,59 psi:51 des:53 cargo:55 conf:57 asse:58' },
    58455: { g: 'CACEEDBBABACDEBDEDCACDAEBBCADBEAEDCBDECABCEDBACEDC', q: 'est:21 des:22,29 met:30 plan:23 gproc:24 conf:25,35 epes:26,27 equi:28,33,34 lid:31,32 clima:36 erg:37,44 cep:38 comu:39 gru:41,48 apr:42 mot:43 bem:45 cargo:46 rec:47 diag:49' },
    58379: { g: 'DCABEDDBACEEAABDDCBCDBEACDCEABDBDEECEBAACECDBBDADBCAADCCBEEBDABDEEBDAC', q: 'sit:18 ded:19 net:22,23 pcd:26,27 clt:36,37 plan:42 proj:43 res:44 cult:48 tre:49,57 epes:50 enp:58 comport:59 bem:60 div:61 dec:62 poder:63 mot:64 mud:66 des:68 bur:70' },
    36203: { q: 'ded:15 sit:16,17 qual:18 cmp:19 proj:20 comport:22,28 str:23,41 mot:24,25,26,27 cep:30 diag:31 tes:33,34,35 ent:36 rec:37,38 erg:43 sm:46,47 rem:48 apr:50 clima:51 poder:52 lid:53 car:54 gru:55,57 equi:56 conf:58,59 car:60' },
    89066: { q: 'comp:1,2,3,6,7 sin:4 conc:5 reda:9 pont:10 lai:18 comu:21,22,23,24 equi:25 rec:26 tre:27 lnt:28 str:38 doc:40,41 sig:42 interv:49 bem:50,54 coach:51 conf:52 pcd:53 cult:55 clima:56 epes:57 gc:58 tre:59 lid:60' },
    67391: { q: 'rel:19,21 sit:22,23,24,25 enp:39 doc:45,46 qvt:47 conf:49 equi:50 pcd:51 cult:52 est:53 lid:54 mot:55 met:56,58 tre:57 mud:59 gru:60' },
    94107: { q: 'comp:1,2,3,6,7,11,12 sin:4 conc:5 fig:13 voz:15 mot:38 bem:42 lid:44 qvt:45 str:48 doc:52' },
    131325: { q: 'sit:15,18 net:19,20 win:22 off:23 seg:24 lgpd:28,58 lai:29,52 lid:31 plan:32,65 teo:33 proj:34 conf:35 met:38 map:39 modadm:41 atos:42 clt:43,56 resp:45 poderes:49 est13:51,53,55,57 ind2:54 prin:62', c: [['stalkenware', 'stalkerware'], [/\b(ré|rê|nê|nÊ|rÉ)(?= ?\d)/g, 'nº '], [/n213\./g, 'nº 13.'], [/\blider\b/g, 'líder'], ['confito', 'conflito'], ['conceme', 'concerne'], ['concemne', 'concerne'], ['extemo', 'externo'], ['temse', 'tem-se'], [/\bcarater\b/g, 'caráter'], [/\bprincipios\b/g, 'princípios'], [/\bmunicipio\b/g, 'município'], ['CETES-Conhec Básicos!', ''], [/\bhã\b/g, 'há'], ['13.303/2018', '13.303/2016']] },
    93620: { q: 'comp:1,7,10 sin:2,5 conec:6 pont:8 reda:9 sit:11,12,14,15 lai:19 est13:21 lgpd:22 gov:23 win:28 off:29 net:30 cult:43 mud:44 soc:41 mot:42 esg:54 modadm:56 lid:58 comu:59,60 plan:32 comport:39' , c: [['8 6 2 2 3 25 5 10 7 240 160 160 200 ', '']] },
    93632: { q: 'win:44,50 off:45,49,47 net:48' },
    130761: { q: 'off:18 pp:33 tre:37 gc:38 teo:39', c: [[/ÇÔ/gi, 'çõ'], [/([a-zà-ú])Ç/g, '$1ç'], ['disponibilizados é sociedade', 'disponibilizados à sociedade']] },
    89057: { q: 'sit:11,13,14,15 proj:37 est:38 proc:39 lid:40,57 mot:41,56 met:42,58 comu:43 ind:53 plan:54 cult:55 dec:59 epes:60' },
    89441: { q: 'comp:1,5 fig:7 sin:8 rel:16 sit:17,19,20 proj:21 mot:22 lid:23 met:24,26 est:25 teo:27 proc:28' },
    91485: { q: 'comp:1,2,4,13 fig:3,11 pont:7 disc:8 sit:18,21,22,24,25 rel:19' },
    92289: { q: 'comp:2,14 conc:5 voz:7 reda:8,16 sin:11 flex:12 pont:13 morf:17 sit:18,19,20' },
    88360: { q: 'comp:1 fig:6 crase:15 sit:16,18,20 rel:17' },
    88837: { q: 'reda:6 conec:7 disc:10 fig:14' },
    88849: { q: 'pont:2 comp:3,4 coor:7 morf:12 form:13 sin:14 sit:15,16,18,19 ded:20' },
  };
  const id = u => String(u || '').match(/arquivo_prova\/(\d+)\//)?.[1] || String(u || '').match(/^~?\*?(\d+)\//)?.[1] || '', pal = s => window.Motor.palavras(s);
  function lista(p) { const o = []; for (const g of p.q.split(' ')) { const [t, ns] = g.split(':'); for (const n of ns.split(',')) o.push([+n, t]); } return o; }
  // onde o assunto se encaixa entre os tópicos escolhidos
  function lugares(tema, discs) {
    const [re, rd, outro] = TEMAS[tema], o = [];
    discs.forEach((d, i) => { if (rd && !rd.test(pal(d.nome))) return; d.topicos.forEach((t, j) => { if (re.test(pal(t.t ?? t))) o.push({ d: i, t: j }); }); });
    return o.length || !outro ? o : lugares(outro, discs);
  }
  // {n: {d, t}} para a leitura da prova; cada questão vai para a matéria que mais precisa e para o tópico ainda sem questão
  function mapa(url, discs, falta = () => 1, usados = {}) {
    const p = PROVAS[id(url)]; if (!p) return null; const m = {}, dado = {}, uso = { ...usados };
    for (const [n, t] of lista(p)) { const ls = lugares(t, discs); if (!ls.length) continue; const k = l => l.d + '.' + l.t; ls.sort((a, b) => (falta(b.d) - (dado[b.d] || 0)) - (falta(a.d) - (dado[a.d] || 0)) || (uso[k(a)] || 0) - (uso[k(b)] || 0)); const l = ls[0]; m[n] = l; dado[l.d] = (dado[l.d] || 0) + 1; uso[k(l)] = (uso[k(l)] || 0) + 1; }
    return Object.keys(m).length ? m : null;
  }
  const letras = url => { const g = PROVAS[id(url)]?.g; return g ? Object.fromEntries([...g].map((l, i) => [i + 1, l])) : null; };
  const conserta = (url, txt) => (PROVAS[id(url)]?.c || []).reduce((s, [a, b]) => typeof a === 'string' ? s.split(a).join(b) : s.replace(a, b), txt);
  const quantas = (url, discs) => Object.keys(mapa(url, discs) || {}).length;
  window.Curadoria = { PROVAS, TEMAS, mapa, letras, conserta, quantas, id, lista, lugares };
})();
