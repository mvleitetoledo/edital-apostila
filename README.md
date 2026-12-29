# Do edital à apostila

Aplicativo de Android para quem estuda para concurso público. Você envia o edital, escolhe o cargo, vê o que estudar com materiais gratuitos, monta um simulado com provas anteriores e gera a apostila em PDF ou EPUB.

Funciona sem conta e sem assinatura de IA. A leitura é feita no próprio aparelho. A internet só é usada para baixar documentos públicos: o edital do link, as provas da banca e os textos de estudo.

## Instalar

1. No celular, toque em [baixar edital-apostila.apk](https://github.com/mvleitetoledo/edital-apostila/raw/main/instalar/edital-apostila.apk) (versão 1.4).
2. Abra o arquivo baixado. Se o Android avisar, permita a instalação por esse navegador.
3. Para atualizar, instale a versão nova por cima. Os estudos continuam salvos.

Precisa de Android 8 ou mais novo, com o Android System WebView atualizado pela loja.

## O que o aplicativo faz

- **Edital:** lê PDF, Word, texto ou link, inclusive documento escaneado. Mostra banca, datas, benefícios e, em cada cargo, vagas e salário. Dá para corrigir o que for lido errado.
- **Conteúdo:** separa as matérias e os tópicos do cargo em lista e indica um material gratuito para cada um. Quando não há um no catálogo, abre uma pesquisa em sites públicos.
- **Simulado:** começa sozinho: busca provas públicas da mesma banca, monta um banco de questões no aparelho e junta poucas questões de cada uma até completar o número de questões do edital. Cada questão leva a fonte. Nunca inventa questões. Não é preciso anexar provas, mas dá para usar uma sua.
- **Apostila:** traz só a matéria, com explicação, exemplos, pegadinhas da banca e exercícios de fixação com resposta comentada. Usa os textos de estudo do aplicativo (mais de 130 textos próprios, que já vêm no aplicativo, leis do Planalto e verbetes da Wikipédia, com o crédito), simulado, cartão-resposta e gabarito. Sai em PDF, em EPUB ou direto para a impressora, com margem de encadernação.

## Cobertura completa

O cargo Analista Administrativo: Psicologia, da CETESB (FCC, prova em 21/02/2027), tem aula própria e link em cada um dos 133 tópicos, capítulo de redação e questões da banca conferidas uma a uma. Nos outros cargos e concursos, os tópicos que coincidem usam as mesmas aulas, e o restante segue com os textos gerais.

## Limites

- A leitura é automática e pode errar. Confira os dados no edital oficial.
- O aplicativo conhece mais de 360 provas de cerca de 35 bancas. Para as outras, abre o site de provas dentro do aplicativo e lê o PDF que você tocar.
- Algumas questões ficam sem gabarito, quando o arquivo da banca não deixa claro qual é o da prova. Elas aparecem assim no gabarito final.
- Em editais escaneados com pouca definição, parte dos dados pode não ser lida.
- Só vêm no aplicativo cinco provas que autorizam, no próprio caderno, a reprodução para fins didáticos com citação da fonte. As outras são baixadas da fonte pública pelo aparelho, porque muitas bancas proíbem a divulgação. Use as questões só para o seu estudo e respeite as regras da banca.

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
