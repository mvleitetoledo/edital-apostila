#!/usr/bin/env bash
# Escolhe um PDF pela tela de arquivos do Android, como a pessoa faz. Uso: arquivo.sh nome-do-pdf [recusa]; com recusa, a página não consegue ler e o app usa a cópia do Android
set -euo pipefail
node testes/aparelho.mjs escolhe ${2:-}; sleep 4
tela() { adb shell uiautomator dump /sdcard/t.xml >/dev/null || true; adb pull /sdcard/t.xml telas/escolher.xml >/dev/null || true; }
toca() { local xy; xy=$(python3 testes/toca.py telas/escolher.xml "$1") && adb shell input tap $xy; }
for i in $(seq 1 15); do
  tela; toca "$1" && break
  toca Wait || { [ "$i" = 4 ] && { toca 'Show roots' && sleep 2 && tela && toca Downloads; }; } || true
  sleep 2; [ "$i" = 15 ] && { grep -oE 'text="[^"]+"' telas/escolher.xml; exit 1; }
done
sleep 2; adb exec-out screencap -p > telas/8-pdf${2:-}.png; node testes/aparelho.mjs leu ${2:-}
