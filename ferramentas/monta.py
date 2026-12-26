#!/usr/bin/env python3
"""Prepara as páginas do app para o aplicativo de Android: copia app-web/ para os arquivos do aplicativo,
com as bibliotecas e as fontes locais, para funcionar sem internet."""
import re, shutil
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
WEB, SAIDA = RAIZ / 'app-web', RAIZ / 'android/app/src/main/assets'

LIBS = """<script>window.LIBS=src=>{const n=src.split('/').pop();return LIBS[n]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='libs/'+n;s.onload=ok;s.onerror=()=>{delete LIBS[n];no(new Error('libs/'+n))};document.head.append(s)})}</script>
"""
FONTE = "<style>@font-face{font-family:Onest;font-weight:100 900;src:url(fonts/onest.woff2) format('woff2')}</style>\n"
AVISO = 'App independente, sem vínculo com órgãos públicos nem com bancas. Confira sempre o edital oficial.'


def troca(texto, antes, depois):
    if texto.count(antes) != 1:
        raise SystemExit(f'index.html mudou; trecho não encontrado: {antes[:60]}')
    return texto.replace(antes, depois)


shutil.rmtree(SAIDA, ignore_errors=True)
shutil.copytree(WEB, SAIDA)
h = (WEB / 'index.html').read_text(encoding='utf-8')
h = re.sub(r'<meta name="claude:search"[^>]*>\n', '', h)
h = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>\n', '', h)
h = troca(h, 'O app lê cargos, banca, vagas, salários e data da prova', 'O app lê cargos, banca, salários e data da prova')
botao = '<button class="b t" data-a="verlog">Ver log do app</button>'
h = troca(h, botao, f'{botao}<p class="sub" style="font-size:14px">{AVISO}</p>')
h = troca(h, '<script src="motor.js">', LIBS + '<script src="motor.js">')
i = h.index('<style>')
h = h[:i] + FONTE + h[i:]
if not h.lstrip().lower().startswith('<!doctype'):
    h = '<!DOCTYPE html>\n' + h
(SAIDA / 'index.html').write_text(h, encoding='utf-8')
print('Páginas prontas em', SAIDA.relative_to(RAIZ))
