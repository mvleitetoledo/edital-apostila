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
