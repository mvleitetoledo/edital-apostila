import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const alvo = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(x => x.type === 'page'), ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
let id = 0; const esp = {}; ws.onmessage = m => { const d = JSON.parse(m.data); esp[d.id]?.(d); };
const roda = async x => { const r = await new Promise(ok => { esp[++id] = ok; ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: x, awaitPromise: true, returnByValue: true, userGesture: true } })); }); if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'erro na página'); return r.result?.result?.value; };
const ate = async (x, n = 60) => { for (let i = 0; i < n; i++) { if (await roda(x)) return; await new Promise(r => setTimeout(r, 1000)); } console.log(await roda('document.body.innerText')); throw new Error('não aconteceu: ' + x); };
const foto = n => writeFileSync(`telas/${n}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 5e7 }));
const q = s => JSON.stringify(s), clica = s => roda(`document.querySelector(${q(s)}).click()`), passo = process.argv[2];
if (passo === 'usa') {
  console.log('WebView', await roda('navigator.userAgent')); await ate(`!!document.querySelector('#etapas button')`); foto('1-edital');
  await roda(`(()=>{const d=new DataTransfer();d.items.add(new File([${q(readFileSync('testes/edital.txt', 'utf8'))}],'edital.txt',{type:'text/plain'}));const a=document.querySelector('#arquivo');a.files=d.files;a.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  await ate(`document.querySelectorAll('#cargos .cargo').length===2`); foto('2-cargo'); await clica('#cargos .cargo'); await ate(`!!document.querySelector('.disc')`); foto('3-conteudo');
  // usa a internet de verdade: se um site estiver fora do ar, o teste mostra o motivo e segue
  await clica('nav [data-v=simulado]'); await ate(`document.querySelector('#v-simulado article.q') && document.querySelector('#status').hidden`, 240); /* começa sozinho */ foto('3-simulado');
  console.log('Simulado:', await roda(`document.querySelector('#v-simulado').innerText.match(/\\d+ de \\d+/)?.[0]`), await roda(`document.querySelector('#v-simulado .erro')?.innerText`));
  await clica('nav [data-v=apostila]'); await clica('[data-a=gerar]'); await ate(`document.querySelector('#status').hidden && !!document.querySelector('#folhas canvas')`, 300); console.log('Apostila:', await roda(`document.querySelector('#n-folha').innerText`), await roda(`[...document.querySelectorAll('#v-apostila .sub, #v-apostila .aviso')].map(x => x.innerText).find(x => /tópicos ficaram/.test(x))`)); assert.ok(await roda(`document.documentElement.scrollWidth<=innerWidth`), 'tela mais larga que o aparelho');
  await new Promise(r => setTimeout(r, 2500)); await clica('[data-a=baixar][data-v=pdf]');
} else if (passo === 'escolhe') { // guarda o que o aparelho entrega ao ler o arquivo
  await ate(`!!document.querySelector('#arquivo')`, 20); await roda(`(()=>{window.LIDOS=[];const a=window.LEITURA||=File.prototype.arrayBuffer,recusa=${process.argv[3] === 'recusa'};File.prototype.arrayBuffer=async function(){const i={nome:this.name,tamanho:this.size,tipo:this.type};LIDOS.push(i);try{if(recusa)throw new DOMException('recusado pelo teste','NotReadableError');const b=await a.call(this);i.lidos=b.byteLength;return b}catch(e){i.erro=e.name+': '+e.message;throw e}}})()`);
  await clica('#arquivo');
} else if (passo === 'leu') { await ate(`LIDOS.length && document.querySelector('#status').hidden && (document.querySelectorAll('#cargos .cargo').length === 2 || !!document.querySelector('#v-edital .erro'))`, 60); console.log('WebView', await roda('navigator.userAgent')); console.log('Arquivo:', await roda('JSON.stringify(LIDOS)'), '| tela:', await roda(`document.querySelector('#v-edital .erro')?.innerText`)); assert.equal(await roda(`document.querySelectorAll('#cargos .cargo').length`), 2, 'o edital em PDF não abriu'); if (process.argv[3] === 'recusa') { await clica('[data-a=verlog]'); assert.ok(await roda(`document.querySelector('.log').innerText.includes('Arquivo lido pela cópia do Android')`), 'a cópia do Android não foi usada'); await clica('[data-a=fechalog]'); } await clica('nav [data-v=edital]');
} else if (passo === 'salvou') await ate(`document.querySelector('#v-apostila').innerText.includes('Arquivo salvo')`, 15);
else if (passo === 'imprime') { await clica('[data-a=baixar][data-v=print]'); await ate(`document.querySelector('#v-apostila').innerText.includes('Escolha a impressora')`, 60); }
else if (passo === 'voltou') await ate(`!document.querySelector('#v-simulado').hidden`, 10);
else if (passo === 'reabre') { await ate(`!!document.querySelector('[data-a=abrir]')`, 20); await clica('[data-a=abrir]'); await ate(`!!document.querySelector('.disc')`, 20); await clica('[data-a=verlog]'); console.log(await roda(`(document.querySelector('.log')?.innerText || '').split('\\n').filter(l => /leis|verbetes|wikipedia|falhas/i.test(l)).slice(0, 5).join(' | ')`)); await clica('[data-a=verlog]'); }
console.log(passo + ': ok'); ws.close();
