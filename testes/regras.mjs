// Confere a leitura do edital e o catálogo sem abrir o aplicativo: node testes/regras.mjs
import { readFileSync as le } from 'node:fs';
import assert from 'node:assert/strict';
globalThis.window = globalThis;
for (const f of ['motor', 'regras', 'catalogo']) (0, eval)(le(new URL(`../app-web/${f}.js`, import.meta.url), 'utf8'));
const t = le(new URL('edital.txt', import.meta.url), 'utf8'), e = Regras.lerEdital(t), c = Regras.conteudoDoCargo(t, 0);
assert.equal(e.banca_sigla, 'FCC'); assert.equal(e.data_prova, '21/03/2027'); assert.equal(e.taxa, 'R$ 90,00'); assert.equal(e.cargos.length, 2);
assert.deepEqual(c.disciplinas.map(d => d.topicos.length), [5, 4, 4, 6]); assert.equal(c.total_questoes, 50);
assert.match(Catalogo.achar('Lei nº 14.133/2021').url, /planalto\.gov\.br.*l14133/); assert.equal(Catalogo.achar('Lei Estadual nº 8.112/1990'), null);
const p = `Língua Portuguesa\n\n` + [1, 2, 3, 4].map(n => `${n}. Assinale a frase em que o emprego da crase está correto, segundo a regra número ${n} da gramática.\n(A) opção um\n(B) opção dois\n(C) opção três\n(D) opção quatro\n(E) opção cinco\n`).join('\n');
const ds = c.disciplinas.map((d, di) => ({ ...d, di, topicos: d.topicos.map(t => ({ t })) }));
assert.equal(Motor.montar(Regras.apontar(p, ds), p, ds, { ce: false, fonte: 'teste', url: '', gab: '' }).boas.length, 4);
console.log('Leitura por regras: ok');
// provas: gabarito com vários cargos e tipos, número sozinho na linha, certo ou errado
for (const f of ['textos', 'textos2', 'textos3', 'textos4', 'estudo', 'provas', 'curadoria']) (0, eval)(le(new URL(`../app-web/${f}.js`, import.meta.url), 'utf8'));
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1)), letra = (n, k) => 'ABCDE'[(n * k) % 5];
const gab = ['Analista', 'Técnico'].map((c, i) => [1, 2].map(t => `${c} de Informática\nPROVA ${t}\n${seq(20, n => n).join(' ')}\n${seq(20, n => letra(n, i * 2 + t)).join(' ')}`).join('\n')).join('\n');
const m = Regras.gabarito(gab, 'Concurso\nTÉCNICO DE INFORMÁTICA\nPROVA 2\n', 'tecnico de informatica'); assert.equal(m[1], letra(1, 4)); assert.equal(m[7], letra(7, 4));
assert.equal(Regras.gabarito(gab, 'Concurso\nTÉCNICO DE INFORMÁTICA\n', 'tecnico de informatica'), null); // sem saber o tipo, não arrisca
const soNumero = 'Língua Portuguesa\n' + seq(6, n => `${n}\nAssinale a frase em que o emprego da crase está correto na situação ${n}.\n(A) opção um\n(B) opção dois\n(C) opção três\n(D) opção quatro\n(E) opção cinco\n`).join('\nBANCA Página 3\n\n');
const q = Motor.montar(Regras.apontar(soNumero, ds), soNumero, ds, { ce: false, fonte: 'teste', url: '', gab: '' }).boas; assert.equal(q.length, 6); assert.ok(q.every(x => x.alts.length === 5 && x.alts[4] === 'opção cinco'));
const ceTxt = 'A respeito do emprego da crase e da ortografia, julgue os itens a seguir.\n' + seq(6, n => `${n} O emprego do sinal indicativo de crase é obrigatório na situação de número ${n} descrita na gramática.`).join('\n') + '\n\nCom relação à crase, julgue os próximos itens.\n7 O emprego do sinal indicativo de crase é facultativo antes de nomes próprios femininos.\n';
const dsCE = [{ nome: 'Gramática', di: 0, topicos: [{ t: 'Emprego do sinal indicativo de crase' }] }], ce = Motor.montar(Regras.apontarCE(ceTxt, dsCE), ceTxt, dsCE, { ce: true, fonte: 'teste', url: '', gab: '', mapa: { 7: 'C' } }).boas;
assert.equal(ce.length, 7); assert.match(ce[6].enunciado, /^Com relação à crase, julgue os próximos itens\.\nO emprego/); assert.equal(ce[6].gab, 'C');
const l = Provas.lista(['Cebraspe'], 'Agente Administrativo', 'Médio', ['Língua Portuguesa'], true); assert.ok(l.length > 20 && l.every(p => /^https:\/\/arquivos\.qconcursos\.com\/prova\/arquivo_prova\/\d+\/cespe.*-prova\.pdf$/.test(p.url)));
console.log('Provas e gabaritos: ok');
// todo tópico comum precisa trazer a matéria, e não só o link
for (const [t, d, x] of [['Ortografia e acentuação', 'Língua Portuguesa', /Ortografia/], ['Relação do texto com seu contexto histórico', 'Língua Portuguesa', /contexto/], ['Discurso direto, discurso indireto e discurso indireto livre', 'Língua Portuguesa', /Discurso/], ['Cláusulas Pétreas', 'Direito Constitucional', /pétreas/i], ['Contratação direta: dispensa e inexigibilidade', 'Direito Administrativo', /Contratação/]]) assert.match(Estudo.proprios(t, d)[0]?.titulo || 'nada', x);
assert.equal(Estudo.proprios('Lei Estadual nº 8.112/1990', 'Legislação').length, 0); assert.ok(Estudo.generico('Classificação')); assert.ok(TEXTOS.length > 130);
console.log('Textos de estudo: ok');
// Analista Administrativo: Psicologia (CETESB, FCC): cada tópico tem aula própria, link e exercícios completos
const pagina = le(new URL('../app-web/index.html', import.meta.url), 'utf8');
for (const [, f] of pagina.matchAll(/src="((?:aulas|redacao)[^"]*\.js)"/g)) (0, eval)(le(new URL(`../app-web/${f}`, import.meta.url), 'utf8'));
const usadas = new Set(); let topicos = 0;
for (const [nome, ts] of JSON.parse(le(new URL('psicologia.json', import.meta.url), 'utf8'))) for (const t of ts) {
  topicos++; const a = Aulas.achar(t, nome); assert.ok(a, `sem aula: ${t}`); assert.ok(!usadas.has(a), `aula repetida: ${t}`); usadas.add(a);
  assert.ok(a.txt.split(/\s+/).length > 300, `aula curta: ${t}`); assert.ok(Catalogo.achar(t, nome), `sem link: ${t}`);
  assert.ok(a.ex.length && a.ex.every(q => q.a.length === 5 && new Set(q.a).size === 5 && /^[A-E]$/.test(q.g) && q.c), `exercício incompleto: ${t}`);
}
assert.equal(topicos, 133); assert.ok(Redacao.capitulo('').length > 3);
console.log('Aulas de Psicologia: ok');
// Cebraspe: "EDITAL Nº 1 – DPU, DE 30 DE DEZEMBRO DE 2026", e não a resolução citada logo depois
assert.equal(Regras.lerEdital('DEFENSORIA PÚBLICA DA UNIÃO\nEDITAL Nº 1 – DPU, DE 30 DE DEZEMBRO DE 2026\nA Defensora, tendo em vista a Resolução CSDPU nº 255/2026, torna pública a realização de concurso.\n' + t).edital, '1/2026');
// o empacotador do Android tira o ".gz" do nome dos arquivos, e o app deixa de achar
import { readdirSync } from 'node:fs';
assert.deepEqual(readdirSync(new URL('../app-web', import.meta.url), { recursive: true }).filter(f => /\.gz$/.test(f)), []);
console.log('Cebraspe e arquivos do aplicativo: ok');
