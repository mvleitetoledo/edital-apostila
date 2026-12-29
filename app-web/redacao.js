// Capítulo de redação: roteiro de treino e critérios de correção. Só entra quando o edital tem redação ou prova discursiva dissertativa.
window.Redacao = (() => {
  const limpo = t => String(t || '').replace(/\s+/g, ' ');
  const tem = t => /prova (discursiva\s*[-–:]?\s*|de )reda[cç][aã]o|discursiva\s*[-–:]\s*reda[cç][aã]o|reda[cç][aã]o de (um )?texto dissertativo|critérios? de corre[cç][aã]o da reda[cç][aã]o/i.test(limpo(t));
  // Os números só aparecem quando estão escritos no edital
  function criterios(t) {
    const x = limpo(t), n = re => (x.match(re) || [])[1], tema = n(/\bTEMA:? at[ée] ([\d,]+) pontos/i), rec = n(/RECORTE TEM[ÁA]TICO:? ([\d,]+) pontos/i), inter = n(/TEXTO\(?S?\)? DE APOIO:? ([\d,]+) pontos/i), prog = n(/PROGRESS[ÃA]O TEXTUAL:? ([\d,]+) pontos/i), norma = n(/L[ÍI]NGUA PORTUGUESA:? ([\d,]+) pontos/i);
    if (!(tema && rec && inter && prog && norma)) return `O edital descreve os critérios de correção no capítulo da prova discursiva. Leia esse capítulo antes de treinar e anote três informações: quanto vale cada critério, qual é a nota mínima e quantas linhas são permitidas.

As bancas costumam avaliar quatro pontos: se o texto responde ao tema, se é dissertativo-argumentativo, se as ideias avançam com lógica e se a norma-padrão é respeitada.

> Importante: não confie em critérios de outro concurso. A mesma banca muda pesos e limites de linhas de um edital para outro.`;
    const voc = n(/clareza e a objetividade do texto\.? \(([\d,]+) ponto/i), coe = n(/substitui[cç][oõ]es e elipses\)?\.? \(([\d,]+) ponto/i), mor = n(/indicativo de crase\.? \(([\d,]+) ponto/i);
    const lm = x.match(/m[íi]nimo de (\d+) \([^)]*\) linhas e m[áa]ximo de (\d+)/i), lin = lm && [lm[1], lm[2]], min = n(/habilitado o candidato que tiver obtido nota igual ou superior a ([\d,]+)/i);
    return `Este é o quadro de notas do seu edital:

| Critério | Vale até | O que o corretor procura |
| **Recorte temático** | ${rec} | Resposta direta ao tema, com projeto de texto claro e autoral |
| **Interpretação crítica dos textos de apoio** | ${inter} | Diálogo com os textos, com discussão das ideias e sem paráfrase |
| **Progressão textual** | ${prog} | Introdução que anuncia o caminho, ideias que avançam e conclusão ligada aos argumentos |
${voc ? `| **Propriedade vocabular** | ${voc} | Palavras precisas, que deixam o texto claro e objetivo |\n` : ''}${coe ? `| **Coesão textual** | ${coe} | Conectivos e retomadas que fazem o argumento andar |\n` : ''}${mor ? `| **Morfossintaxe** | ${mor} | Ortografia, pontuação, concordância, regência, crase e tempos verbais |\n` : ''}
O conteúdo vale ${tema} pontos e a norma-padrão, ${norma}. A maior parte da nota, portanto, está em **ter o que dizer e organizar bem**, e não em escrever sem nenhum erro.

## O que tira pontos

- **Copiar trechos da prova.** Reproduzir os textos de apoio ou as questões prejudica todos os critérios.
- **Tangenciar o tema.** Falar do assunto geral, sem responder à pergunta feita, derruba a nota inteira.
- **Viver de citação.** O edital avisa que o texto pode ser prejudicado quando se apoia demais em autores consagrados e em produtos culturais, como filmes e livros.
- **Rasura, letra ilegível e texto fora do espaço.** O trecho é desconsiderado.

## O que zera

- Fuga completa ao tema ou ao tipo de texto pedido.
- Texto em versos, em outra língua ou só com palavras soltas.
- Impropérios, trechos jocosos ou outras formas de anulação.

- Texto em branco, assinado ou com qualquer marca que identifique você.
- Cópia de modelos prontos de redação.${/sete|7 \(/.test(x) && /at[ée] (?:0?7|sete)/i.test(x) ? '\n- Texto com até sete linhas escritas.' : ''}

${lin ? `## Tamanho e nota mínima\n\nO edital pede de **${lin[0]} a ${lin[1]} linhas**.${min ? ` Para ser habilitado, é preciso tirar pelo menos **${min}**.` : ''} Planeje quatro parágrafos de cinco a sete linhas: cabe a ideia completa e sobra espaço para corrigir.\n\n` : ''}> Atenção: os exemplos deste capítulo servem para você entender a técnica. Não decore nem copie: corretores reconhecem modelos prontos.`;
  }
  const capitulo = t => [
    { titulo: 'Como a sua redação será corrigida', txt: criterios(t) },
    { titulo: 'Da leitura do tema ao projeto de texto', txt: `Quem começa a escrever sem plano costuma descobrir a própria tese no último parágrafo. O projeto de texto evita isso e cabe em dez minutos.

## 1. Transforme o tema em pergunta

Temas de concurso vêm em forma de frase. Reescreva como pergunta e a sua tese será a resposta.

> Exemplo: o tema "Os limites entre produtividade e saúde no trabalho" vira "Até que ponto a busca por produtividade é compatível com a saúde de quem trabalha?". Uma tese possível: "A produtividade só se sustenta quando a organização do trabalho protege a saúde, e não quando transfere ao trabalhador o custo das metas".

## 2. Interrogue os textos de apoio

Para cada texto de apoio, anote em uma linha:

- Que ideia ele defende?
- Com que parte eu concordo e que parte é incompleta?
- O que ele não diz e que faz falta para responder à pergunta?

A terceira resposta é a mais valiosa. Ela mostra leitura crítica, que é diferente de repetir o texto com outras palavras.

| Paráfrase (evite) | Leitura crítica (busque) |
| O texto 1 afirma que o teletrabalho aumentou a autonomia. | O ganho de autonomia citado no texto 1 depende do controle da jornada: sem ele, a flexibilidade vira disponibilidade permanente. |

## 3. Escolha dois argumentos

Dois argumentos bem desenvolvidos rendem mais do que quatro apenas citados. Teste cada um com a pergunta "**por quê?**". Se você não consegue responder com um mecanismo, uma causa ou um exemplo, troque.

## 4. Monte o esqueleto

1. **Introdução:** contexto em uma frase, problema e tese com os dois caminhos.
2. **Desenvolvimento 1:** argumento, explicação, exemplo e consequência.
3. **Desenvolvimento 2:** argumento que avança em relação ao primeiro.
4. **Conclusão:** retoma a tese à luz do que foi mostrado.

> Dica: escreva a frase-tópico de cada parágrafo antes do rascunho. Se as quatro frases, lidas em sequência, já fazem sentido, o texto tem progressão.` },
    { titulo: 'Parágrafo por parágrafo', txt: `## Introdução

A função dela é situar o leitor e dizer aonde o texto vai. Aberturas genéricas, como "Desde os primórdios da humanidade" ou "Nos dias atuais", ocupam linha e não informam.

> Exemplo: "Empresas medem com precisão o que cada pessoa produz, mas raramente medem o que essa produção custa a ela. Essa diferença ajuda a entender por que o adoecimento mental cresce em locais tidos como eficientes. A produtividade, para ser duradoura, precisa de limites definidos pela organização do trabalho e de espaço para que as pessoas participem da definição de metas."

A primeira frase traz o contexto, a segunda mostra o problema e a terceira apresenta a tese com os dois caminhos que serão desenvolvidos: limites e participação.

## Desenvolvimento

Cada parágrafo defende **uma** ideia. Um bom modelo tem quatro movimentos:

1. **Afirmação:** a ideia do parágrafo.
2. **Explicação:** por que ela é verdadeira.
3. **Exemplo ou dado seguro:** uma situação concreta.
4. **Fechamento:** o que isso mostra sobre a tese.

> Atenção: não invente estatística, lei ou frase de autor. Um exemplo do cotidiano, bem explicado, vale mais do que um número duvidoso.

Para haver progressão, o segundo desenvolvimento precisa **acrescentar** algo: aprofundar a causa, mostrar o outro lado ou tratar da consequência. Se a ordem dos parágrafos pode ser trocada sem perda, o texto está listando ideias, e não avançando.

## Conclusão

Retome a tese com outras palavras e mostre o que os argumentos permitem afirmar. A proposta de solução não é obrigatória no dissertativo-argumentativo de concurso. Se aparecer, tem de nascer do que foi discutido.

> Pegadinha da banca: conclusão no estilo Enem, com agente, ação, meio e finalidade, costuma soar desligada do texto. O modelo de edital da FCC avisa que a conclusão não deve se reduzir a propostas de solução desarticuladas da discussão.` },
    { titulo: 'Coesão e norma-padrão na prática', txt: `## Conectivos que fazem o texto avançar

| Relação | Opções | Cuidado |
| Oposição | contudo, no entanto, todavia | Pedem vírgula quando iniciam a frase |
| Concessão | embora, ainda que, conquanto | Levam o verbo ao subjuntivo |
| Causa | porque, uma vez que, já que | "Posto que" é concessivo, e não causal |
| Consequência | por isso, de modo que, assim | "Desta forma" repetido em todo parágrafo empobrece |
| Acréscimo | além disso, ademais | Só use se houver ideia nova |

Variar conectivo não basta: ele precisa indicar a relação que de fato existe entre as frases.

## Retomada sem repetição

Use pronomes ("esse quadro", "tal exigência"), sinônimos e elipse. Evite "o mesmo" como pronome: em vez de "falou com o gestor e o mesmo negou", escreva "falou com o gestor, que negou".

## Revisão em cinco minutos

1. **Concordância:** ache o sujeito de cada verbo. "Faltam medidas", "houve casos", "existem dúvidas".
2. **Crase:** troque a palavra feminina por uma masculina. Se surgir "ao", há crase.
3. **Vírgula:** nunca separe sujeito e verbo.
4. **Pronome relativo:** "onde" só para lugar. Nos outros casos, "em que" ou "no qual".
5. **Regência:** "visar a", "assistir a", "implicar algo" (sem "em").

> Dica: marque no rascunho os seus três erros mais comuns. Na prova, revise primeiro esses três.` },
    { titulo: 'Roteiro de treino em seis semanas', txt: `Escrever uma redação por semana, com correção, rende mais do que escrever cinco na véspera.

| Semana | Tarefa |
| 1 | Ler três temas e fazer só o projeto de texto de cada um |
| 2 | Escrever introduções para os três temas e comparar as teses |
| 3 | Redação completa, sem relógio, com revisão pela lista de erros |
| 4 | Redação completa em 70 minutos |
| 5 | Reescrever a pior das anteriores e uma nova em 60 minutos |
| 6 | Simulado completo: prova objetiva e redação no tempo do edital |

## Autocorreção

Um dia depois de escrever, leia como se o texto fosse de outra pessoa e responda:

- A tese aparece na introdução e responde à pergunta do tema?
- Dá para resumir cada parágrafo em uma frase diferente?
- Os textos de apoio foram discutidos, e não copiados?
- A conclusão usa o que foi argumentado?
- Há rasura ou palavra ilegível no texto definitivo?

## Temas para treinar

Os temas abaixo foram criados para esta apostila, a partir dos assuntos do edital:

1. Os limites entre o uso de dados e a privacidade nas relações de trabalho.
2. A prevenção do adoecimento mental é responsabilidade individual ou coletiva?
3. O que torna uma instituição pública digna de confiança?
4. Tecnologia e julgamento humano: quem decide?
5. O sentido do trabalho em um tempo de mudanças aceleradas.

> Dica: guarde as redações datadas. Reler a primeira depois de um mês mostra o que evoluiu e o que ainda se repete.` },
  ];
  return { tem, capitulo };
})();
