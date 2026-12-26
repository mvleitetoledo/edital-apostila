# Do edital à apostila

Aplicativo de Android para quem estuda para concurso público. Você envia o edital, escolhe o cargo, vê o que estudar com materiais gratuitos, monta um simulado com provas anteriores e gera a apostila em PDF ou EPUB.

Funciona sem conta, sem assinatura de IA e sem internet. O aplicativo nem pede permissão de acesso à internet: os links de estudo abrem no navegador.

## Instalar

1. No celular, toque em [baixar edital-apostila.apk](https://github.com/mvleitetoledo/edital-apostila/raw/main/instalar/edital-apostila.apk) (versão 1.0).
2. Abra o arquivo baixado. Se o Android avisar, permita a instalação por esse navegador.
3. Para atualizar, instale a versão nova por cima. Os estudos continuam salvos.

Precisa de Android 8 ou mais novo, com o Android System WebView atualizado pela loja.

## O que o aplicativo faz

- **Edital:** lê PDF, Word ou texto e mostra a banca, as datas e os cargos. Dá para corrigir o que for lido errado.
- **Conteúdo:** separa as matérias e os tópicos do cargo e indica materiais gratuitos. Quando não há um no catálogo, abre uma pesquisa em sites públicos.
- **Simulado:** usa só questões reais, tiradas das provas em PDF que você adicionar. Nunca inventa questões.
- **Apostila:** gera PDF ou EPUB com sumário, espaço para anotações, margem de encadernação, cartão-resposta e gabarito.

## Limites

- PDFs escaneados, que são só imagem, não são lidos.
- A leitura é automática e pode errar. Confira os dados no edital oficial.
- Não há provas dentro do aplicativo, porque muitas bancas proíbem a divulgação. Respeite as regras da banca ao usar as provas.

Este é um aplicativo independente, sem vínculo com órgãos públicos nem com bancas. Veja a [política de privacidade](PRIVACIDADE.md).

## Para quem mexe no código

| Pasta | O que tem |
| --- | --- |
| `app-web/` | As telas e as regras do aplicativo |
| `android/` | O aplicativo que mostra as telas |
| `ferramentas/monta.py` | Copia as telas para dentro do aplicativo |
| `testes/` | Testes da leitura do edital e do aplicativo instalado |
| `instalar/` | O aplicativo pronto para instalar |
| `licencas/` | Licenças das bibliotecas e fontes usadas |

Cada envio para `main` monta o aplicativo e o testa em um Android simulado. Para lançar uma versão, aumente `versionCode` e `versionName` em `android/app/build.gradle`, espere o teste passar, monte o arquivo assinado, troque `instalar/edital-apostila.apk` e o número da versão no começo deste texto.

O arquivo assinado é montado fora do GitHub, com `CHAVE_ARQUIVO` e `CHAVE_SENHA` definidos no ambiente. A chave nunca entra neste repositório. Use sempre a mesma: com outra, quem já instalou não consegue atualizar por cima.

As telas também rodam dentro do Claude, onde usam a IA da conta da pessoa. No aplicativo essa parte fica desligada.
