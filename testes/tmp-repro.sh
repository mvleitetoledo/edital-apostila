P=io.github.mvleitetoledo.editalapostila; mkdir -p telas
adb install -r saida/teste.apk; adb shell settings put global hide_error_dialogs 1
python3 - <<'X'
b=open('testes/edital.pdf','rb').read();i=b.rindex(b'startxref')
open('grande.pdf','wb').write(b.rstrip()+b'\n'+(b'%'+b'x'*98+b'\n')*14000+b[i:])
X
adb push testes/edital.pdf /sdcard/Download/edital-pequeno.pdf; adb push grande.pdf /sdcard/Download/edital-grande.pdf
for f in pequeno grande; do adb shell content call --uri content://media --method scan_volume --arg external_primary >/dev/null || true; done
adb shell am start -W -n $P/.Tela; sleep 8
adb forward tcp:9333 localabstract:webview_devtools_remote_$(adb shell pidof $P | tr -d '\r')
R=0
for f in pequeno grande grande; do echo "== $f"; bash testes/arquivo.sh edital-$f.pdf || { R=1; adb exec-out screencap -p > telas/falha-$f.png; adb shell input keyevent BACK; sleep 2; }; done
adb logcat -d | grep -iE "chromium|editalapostila|FileUriExposed|SecurityException" | tail -40
exit $R
