# Imprime o centro do primeiro item da tela do Android cujo texto ou descrição combina com o padrão
import re, sys
x = open(sys.argv[1], encoding='utf-8').read()
for n in re.findall(r'<node[^>]*>', x):
    if re.search(r'(?:text|content-desc)="(?:%s)"' % sys.argv[2], n, re.I):
        a = list(map(int, re.findall(r'\d+', re.search(r'bounds="([^"]*)"', n).group(1))))
        print((a[0] + a[2]) // 2, (a[1] + a[3]) // 2); break
else: sys.exit(1)
