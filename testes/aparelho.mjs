import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const alvo = (await (await fetch('http://127.0.0.1:9333/json')).json()).find(x => x.type === 'page'), ws = new WebSocket(alvo.webSocketDebuggerUrl);
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
setTimeout(() => { console.log('o passo passou de 7 minutos'); process.exit(1); }, 42e4).unref();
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
} else if (passo === 'rede') { // site que aceita a ligação e não responde: o app insiste por outros caminhos
  const { createServer } = await import('node:http'), pdf = readFileSync('testes/edital.pdf'), mudas = { '/um.pdf': 1, '/dois.pdf': 2 }, vistas = {};
  const srv = createServer((p, r) => { const n = vistas[p.url] = (vistas[p.url] || 0) + 1; console.log('pedido', p.url, n, p.headers['accept-encoding'], '|', (p.headers['user-agent'] || '').slice(0, 40)); if (n > mudas[p.url]) { r.setHeader('content-type', 'application/pdf'); r.end(pdf); } }).listen(8099, '0.0.0.0'); await new Promise(ok => srv.on('listening', ok));
  for (const [u, n] of Object.entries(mudas)) { const r = JSON.parse(await roda(`Rede.pega('http://10.0.2.2:8099${u}').then(r => JSON.stringify({ forma: r.forma, bytes: r.bytes.length, tentativa: r.tentativa }), e => JSON.stringify({ erro: e.message, detalhe: e.detalhe }))`)); console.log(u, JSON.stringify(r)); assert.deepEqual(r, { forma: 'pdf', bytes: pdf.length, tentativa: n + 1 }); }
  srv.closeAllConnections(); srv.close();
} else if (passo === 'ocr') { // documento escaneado: as peças do reconhecimento precisam ter ido no aplicativo
  const t = await roda(`(async()=>{await LIBS('x/jspdf.umd.min.js');const c=document.createElement('canvas');c.width=1240;c.height=600;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1240,600);x.fillStyle='#000';x.font='56px serif';x.fillText('Gabarito da prova de Psicologia',80,200);const d=new jspdf.jsPDF({unit:'pt',format:[595,288],orientation:'l'});d.addImage(c.toDataURL('image/png'),'PNG',0,0,595,288);const a=new File([d.output('arraybuffer')],'escaneado.pdf',{type:'application/pdf'});await LIBS('x/pdf.min.js');await LIBS('x/pdf.worker.min.js');const doc=await pdfjsLib.getDocument({data:new Uint8Array(await a.arrayBuffer())}).promise;const p=await OCR.le(doc);return p.flatMap(q=>q.items.map(i=>i.str)).join(' ')})()`);
  console.log('Reconhecido:', t); assert.match(t, /Gabarito da prova de Psicologia/i);
} else if (passo === 'escolhe') { // guarda o que o aparelho entrega ao ler o arquivo
  await ate(`!!document.querySelector('#arquivo')`, 20); await roda(`(()=>{window.LIDOS=[];const a=window.LEITURA||=File.prototype.arrayBuffer,recusa=${process.argv[3] === 'recusa'};File.prototype.arrayBuffer=async function(){const i={nome:this.name,tamanho:this.size,tipo:this.type};LIDOS.push(i);try{if(recusa)throw new DOMException('recusado pelo teste','NotReadableError');const b=await a.call(this);i.lidos=b.byteLength;return b}catch(e){i.erro=e.name+': '+e.message;throw e}}})()`);
  await clica('#arquivo');
} else if (passo === 'leu') { await ate(`LIDOS.length && document.querySelector('#status').hidden && (document.querySelectorAll('#cargos .cargo').length === 2 || !!document.querySelector('#v-edital .erro'))`, 60); console.log('WebView', await roda('navigator.userAgent')); console.log('Arquivo:', await roda('JSON.stringify(LIDOS)'), '| tela:', await roda(`document.querySelector('#v-edital .erro')?.innerText`)); assert.equal(await roda(`document.querySelectorAll('#cargos .cargo').length`), 2, 'o edital em PDF não abriu'); if (process.argv[3] === 'recusa') { await clica('[data-a=verlog]'); assert.ok(await roda(`document.querySelector('.log').innerText.includes('Arquivo lido pela cópia do Android')`), 'a cópia do Android não foi usada'); await clica('[data-a=fechalog]'); } await clica('nav [data-v=edital]');
} else if (passo === 'salvou') await ate(`document.querySelector('#v-apostila').innerText.includes('Arquivo salvo')`, 15);
else if (passo === 'imprime') { await clica('[data-a=baixar][data-v=print]'); await ate(`document.querySelector('#v-apostila').innerText.includes('Escolha a impressora')`, 60); }
else if (passo === 'voltou') await ate(`!document.querySelector('#v-simulado').hidden`, 10);
else if (passo === 'reabre') { await ate(`!!document.querySelector('[data-a=abrir]')`, 20); await clica('[data-a=abrir]'); await ate(`!!document.querySelector('.disc')`, 20); await clica('[data-a=verlog]'); console.log(await roda(`(document.querySelector('.log')?.innerText || '').split('\\n').filter(l => /leis|verbetes|wikipedia|falhas/i.test(l)).slice(0, 5).join(' | ')`)); await clica('[data-a=verlog]'); }
console.log(passo + ': ok'); ws.close();
