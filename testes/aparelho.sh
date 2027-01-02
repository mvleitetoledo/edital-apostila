#!/usr/bin/env bash
# Instala o aplicativo no Android ligado por adb e usa cada etapa de verdade
set -euo pipefail
APK=$1; PACOTE=io.github.mvleitetoledo.editalapostila; mkdir -p telas
adb install -r "$APK"
adb logcat -c
adb shell settings put global hide_error_dialogs 1 # o Android simulado trava a própria tela inicial; falha do app é vista no fim, pelo logcat
adb shell am start -W -n $PACOTE/.Tela
sleep 8
liga() { local p; p=$(adb shell pidof $PACOTE | tr -d '\r'); adb forward tcp:9333 localabstract:webview_devtools_remote_"$p"; }
liga
node testes/aparelho.mjs usa
sleep 3; adb exec-out screencap -p > telas/4-salvar.png
for _ in $(seq 1 15); do # a tela de salvar pode demorar a abrir
  adb shell uiautomator dump /sdcard/t.xml >/dev/null || true; adb pull /sdcard/t.xml telas/salvar.xml >/dev/null || true
  grep -qiE 'text="(save|salvar)"' telas/salvar.xml && break
  grep -oE 'text="[^"]+"' telas/salvar.xml | sort -u | tr '\n' ' '; echo
  # aviso do próprio Android simulado ("não está respondendo"): escolhe esperar
  W=$(grep -oE '<node[^>]*text="Wait"[^>]*>' telas/salvar.xml | grep -oE 'bounds="[^"]*"' | grep -oE '[0-9]+' | tr '\n' ' ' || true)
  if [ -n "$W" ]; then set -- $W; adb shell input tap $((($1 + $3) / 2)) $((($2 + $4) / 2)); fi
  sleep 2
done
XY=$(python3 - <<'P'
import re
x=open('telas/salvar.xml',encoding='utf-8').read()
n=[m for m in re.findall(r'<node[^>]*>',x) if re.search(r'text="(SAVE|Save|Salvar|SALVAR)"',m)]
a=list(map(int,re.findall(r'\d+',re.search(r'bounds="([^"]*)"',n[-1]).group(1))))
print((a[0]+a[2])//2,(a[1]+a[3])//2)
P
)
adb shell input tap $XY; sleep 4
adb exec-out screencap -p > telas/5-salvo.png
node testes/aparelho.mjs salvou
F=$(adb shell 'ls /sdcard/Download/*.pdf' | tr -d '\r' | head -1); adb pull "$F" telas/apostila.pdf
test "$(head -c 5 telas/apostila.pdf)" = "%PDF-"
node testes/aparelho.mjs imprime; sleep 8; adb exec-out screencap -p > telas/6-imprimir.png
adb shell dumpsys activity activities | grep -q printspooler && echo 'Tela de impressão aberta'; adb shell input keyevent BACK; sleep 3
# voltar: da etapa Apostila até sair do app
adb shell dumpsys window | grep -m1 mCurrentFocus || true
adb shell input keyevent BACK; sleep 2; node testes/aparelho.mjs voltou
adb shell am force-stop $PACOTE; adb shell cmd uimode night yes; sleep 1; adb shell am start -W -n $PACOTE/.Tela; sleep 6; liga
node testes/aparelho.mjs reabre; sleep 1; adb exec-out screencap -p > telas/7-escuro.png
timeout 180 node testes/aparelho.mjs rede || { # mostra onde o download parou
  P=$(adb shell pidof $PACOTE | tr -d '\r'); adb logcat -d -s Rede; adb shell run-as $PACOTE kill -3 "$P" || true; sleep 3; adb logcat -d | grep -E "$P" | tail -60; exit 1; }
node testes/aparelho.mjs ocr
# abre o edital em PDF escolhendo o arquivo, com a leitura normal e com a leitura recusada
adb shell input keyevent KEYCODE_WAKEUP; adb push testes/edital.pdf /sdcard/Download/edital-teste.pdf
adb shell content call --uri content://media --method scan_volume --arg external_primary >/dev/null || true
bash testes/arquivo.sh edital-teste.pdf; bash testes/arquivo.sh edital-teste.pdf recusa
if adb logcat -d | grep -A15 "FATAL EXCEPTION.*" | grep -q $PACOTE; then adb logcat -d | grep -A30 "FATAL EXCEPTION"; exit 1; fi
echo "Aplicativo: tudo certo"
