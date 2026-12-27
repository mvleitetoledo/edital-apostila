// Textos de estudo escritos para este aplicativo (originais, licença do projeto). Cada um cobre um assunto que aparece em muitos editais.
// Formato: [o que procurar no tópico (sem acentos), só nesta matéria (ou null), título, texto]
window.TEXTOS = (() => {
  const LP = /portug|lingua|redac|texto/, RL = /racioc|logic|matem|quantit/, IN = /inform|tecnol|comput|digital/, AD = /admin|gest|especif|direito|legisl|publi|orcam|financ/, DC = /constituc|direito|legisl|especif|admin/;
  return [
[/\bcrase\b/, null, 'Crase', `Crase é a fusão da preposição "a" com outro "a": o artigo feminino "a", o "a" de "aquele, aquela, aquilo" ou o "a" de "a qual". O sinal que marca a fusão é o acento grave (à).

## Como decidir
- Troque a palavra feminina por uma masculina. Se aparecer "ao", há crase: "Fui à feira" (fui ao mercado).
- Com nomes de lugar, use "voltei da" ou "voltei de". Voltei da Bahia, vou à Bahia. Voltei de Roma, vou a Roma. Se o lugar vier especificado, a crase volta: vou à Roma dos césares.

## Casos em que há crase
- Locuções femininas: às vezes, à noite, à medida que, à procura de.
- Horas determinadas: a prova começa às 8 horas.
- Expressão "à moda de", mesmo subentendida: bife à milanesa.

## Casos em que não há crase
- Antes de palavra masculina: andar a pé.
- Antes de verbo: começou a chover.
- Antes de pronomes que não aceitam artigo: a ela, a esta, a cada, a ninguém.
- "A" no singular diante de palavra no plural: refere-se a leis antigas.
- Entre palavras repetidas: cara a cara, dia a dia.

## Casos facultativos
- Antes de nome próprio de mulher: entreguei a (à) Maria.
- Antes de pronome possessivo feminino no singular: refiro-me a (à) minha irmã.
- Depois de "até": fui até a (à) praia.

> Em prova, confira primeiro se o verbo ou o nome anterior pede a preposição "a". Sem ela, não existe crase.`],
[/pontuacao|virgula/, LP, 'Pontuação', `A pontuação organiza as relações entre os termos da frase. A maior parte das questões trata da vírgula, e a regra de ouro é não separar o que tem ligação direta.

## Onde a vírgula é proibida
- Entre sujeito e verbo: "Os candidatos aprovados serão convocados", sem vírgula depois de "aprovados".
- Entre verbo e complemento: "O edital exige diploma".
- Entre o nome e o seu complemento ou adjunto.

## Onde a vírgula é usada
- Para separar itens de uma enumeração.
- Para isolar o aposto explicativo: "Brasília, capital do país, foi inaugurada em 1960".
- Para isolar o vocativo: "Candidatos, abram os cadernos".
- Para marcar adjunto adverbial deslocado, principalmente se for longo: "Depois de várias tentativas, ele passou".
- Para isolar orações explicativas: "Os alunos, que estudaram, passaram" (todos estudaram). Sem vírgulas, a oração é restritiva: só passaram os que estudaram.
- Para marcar a omissão do verbo: "Eu estudo português; ela, matemática".
- Antes de mas, porém, contudo, logo, portanto.

## Outros sinais
- **Ponto e vírgula** separa partes de um período já com vírgulas e itens de uma lista.
- **Dois-pontos** anunciam explicação, enumeração ou citação.
- **Travessão** destaca um trecho ou marca a fala; o par de travessões pode substituir o par de vírgulas do aposto.
- **Aspas** marcam citação, ironia ou palavra de outro registro.

> Quando um termo intercalado é isolado, a vírgula vem em par. Uma vírgula sozinha entre sujeito e verbo é sempre erro.`],
[/concordancia/, null, 'Concordância verbal e nominal', `## Concordância verbal
O verbo concorda com o núcleo do sujeito em número e pessoa: "A lista de aprovados **foi** publicada" (núcleo: lista).

- **Sujeito composto antes do verbo:** plural. "O diretor e a chefe chegaram."
- **Sujeito composto depois do verbo:** plural ou concordância com o mais próximo. "Chegou (chegaram) o diretor e a chefe."
- **Haver com sentido de existir:** fica no singular. "Havia muitas vagas." O auxiliar também: "Deve haver muitas vagas." Já "existir" varia: "Existiam muitas vagas."
- **Fazer indicando tempo:** singular. "Faz dois anos."
- **Verbo com "se" apassivador:** concorda com o sujeito. "Vendem-se casas."
- **Verbo com "se" índice de indeterminação:** singular. "Precisa-se de funcionários."
- **A maioria de, parte de:** singular ou plural. "A maioria dos candidatos faltou (faltaram)."
- **Mais de um:** singular. "Mais de um candidato faltou."
- **Porcentagem:** concorda com o número ou com o termo que o segue.

## Concordância nominal
Artigo, adjetivo, numeral e pronome concordam com o substantivo.

- **Anexo, incluso, obrigado, mesmo, próprio, quite** variam: "Seguem anexas as cópias." A expressão "em anexo" não varia.
- **Bastante:** varia quando equivale a "muitos": "bastantes motivos". Como advérbio, não varia: "bastante cansadas".
- **Meio:** advérbio não varia: "ela está meio triste". Numeral varia: "meio-dia e meia".
- **É proibido, é necessário, é bom:** só variam com artigo ou determinante. "É proibido entrada"; "É proibida a entrada".

> Ache o núcleo do sujeito e ignore o que está entre ele e o verbo. As bancas afastam os dois de propósito.`],
[/regencia/, null, 'Regência verbal e nominal', `Regência é a relação entre um termo (verbo ou nome) e o complemento que ele pede, com ou sem preposição.

## Verbos mais cobrados
- **Assistir:** no sentido de ver, pede "a": "assistir ao filme". No sentido de ajudar, é usado sem preposição: "assistir o paciente".
- **Aspirar:** desejar pede "a": "aspira ao cargo". Respirar, sem preposição: "aspirar o pó".
- **Visar:** ter por objetivo pede "a" na norma tradicional: "visa ao bem comum". Mirar ou dar visto, sem preposição.
- **Obedecer e desobedecer:** pedem "a": "obedecer às normas".
- **Preferir:** "preferir uma coisa **a** outra", sem "mais" e sem "do que".
- **Implicar:** com sentido de acarretar, sem preposição: "o atraso implica multa".
- **Esquecer e lembrar:** sem pronome, sem preposição ("esqueci o livro"); com pronome, com "de" ("esqueci-me do livro").
- **Informar, avisar, notificar:** duas construções: informar algo **a** alguém ou informar alguém **de** algo.
- **Chegar e ir:** pedem "a": "chegou ao trabalho".
- **Pagar e perdoar:** coisa sem preposição, pessoa com "a": "paguei a dívida ao banco".

## Regência nominal
Alguns nomes: acessível **a**, apto **a** ou **para**, compatível **com**, favorável **a**, residente **em**, respeito **a** ou **por**, imune **a**.

## Pronome relativo
A preposição exigida pelo verbo vai para antes do relativo: "o cargo **a que** aspiro", "a pessoa **de quem** falei", "a lei **a que** obedecemos".

> Regência e crase andam juntas. Se o verbo pede "a" e o complemento é feminino com artigo, há crase: "obedecer à lei".`],
[/interpretacao|compreensao (e|de|dos?) .*texto|leitura.*texto/, LP, 'Compreensão e interpretação de textos', `**Compreender** é localizar o que o texto diz. **Interpretar** é concluir algo a partir do que ele diz. As duas operações dependem do texto, não da opinião de quem lê.

## Pelo comando da questão
- "De acordo com o texto", "o autor afirma": compreensão. A resposta está escrita, às vezes com outras palavras.
- "Infere-se", "depreende-se", "conclui-se": interpretação. A resposta não está escrita, mas decorre do texto.

## Método de leitura
1. Leia o texto inteiro e responda: qual é o assunto e o que o autor defende sobre ele?
2. Marque os conectivos. "Mas", "porém" e "no entanto" costumam apresentar a ideia que o autor valoriza.
3. Volte ao trecho citado e leia também a frase anterior e a seguinte.
4. Compare cada alternativa com o texto e elimine as que têm erro.

## Erros comuns das alternativas
- **Extrapolação:** acrescenta algo que o texto não autoriza.
- **Redução:** transforma um detalhe em ideia principal.
- **Contradição:** diz o contrário, às vezes por uma única palavra.
- **Generalização:** troca "alguns" por "todos", "pode" por "deve".

## Pressuposto e subentendido
O pressuposto é marcado por uma palavra do texto: "Ele **deixou** de fumar" pressupõe que fumava. O subentendido depende da situação e pode ser negado pelo falante.

> Desconfie de palavras absolutas, como sempre, nunca, somente e todos. Elas só servem se o texto também for absoluto.`],
[/coesao|coerencia|referenciacao|textualidade|conectivos|conectores|encadeamento/, LP, 'Coesão e coerência', `**Coesão** é a ligação entre as partes do texto por meio de palavras. **Coerência** é a lógica entre as ideias. Um texto pode ter conectivos corretos e ainda assim se contradizer.

## Coesão referencial
Retoma ou antecipa elementos do texto:
- **Anáfora** retoma o que já foi dito: "Ana saiu. **Ela** volta logo."
- **Catáfora** antecipa: "Só quero **isto**: descanso."
- A retomada pode usar pronomes, sinônimos, nomes mais gerais (hiperônimos) ou a omissão do termo (elipse).
- "Este" costuma apontar para o que virá ou para o elemento mais próximo; "esse", para o que já foi dito.

## Coesão sequencial
Os conectivos indicam a relação entre as ideias:
- **Adição:** e, nem, além disso, não só... mas também.
- **Oposição:** mas, porém, contudo, todavia, entretanto.
- **Concessão:** embora, ainda que, apesar de, conquanto.
- **Causa:** porque, já que, uma vez que, como (no início da frase).
- **Consequência:** tão... que, de modo que.
- **Conclusão:** logo, portanto, pois (depois do verbo), por conseguinte.
- **Condição:** se, caso, desde que, contanto que.
- **Finalidade:** para que, a fim de que.
- **Proporção:** à medida que, à proporção que.

## Troca de conectivos
Oposição e concessão têm sentido próximo, mas mudam o verbo: "Estudou, **mas** não passou" equivale a "**Embora** tenha estudado, não passou".

> "À medida que" indica proporção; "na medida em que" indica causa. É uma troca frequente nas provas.`],
[/tipologia textual|tipos textuais|tipos de texto|generos? (textua|discursiv)/, null, 'Tipos e gêneros textuais', `**Tipo textual** é a forma como o texto se organiza; há poucos. **Gênero textual** é o uso social do texto; há muitos, e novos surgem com novas situações de comunicação.

## Tipos
- **Narração:** conta fatos em uma sequência de tempo, com personagens, espaço e narrador. Verbos no passado são comuns.
- **Descrição:** apresenta características de um ser, lugar ou objeto. Usa adjetivos e verbos de estado, e não há passagem de tempo.
- **Dissertação expositiva:** explica um assunto sem defender um ponto de vista.
- **Dissertação argumentativa:** defende uma tese com argumentos.
- **Injunção:** orienta ações. Usa imperativo ou infinitivo, como em receitas e manuais.

## Gêneros frequentes em provas
- **Notícia:** relata um fato recente com linguagem objetiva.
- **Reportagem:** aprofunda o assunto, com dados e entrevistas.
- **Editorial:** traz a opinião do veículo, sem assinatura individual.
- **Artigo de opinião:** traz a opinião de quem assina.
- **Crônica:** parte de um fato do cotidiano, com tom pessoal.
- **Charge:** critica um fato atual por meio de desenho e humor. O **cartum** trata de temas atemporais.
- **Carta e ofício:** têm destinatário definido.

Um mesmo gênero pode reunir vários tipos. Uma crônica pode narrar, descrever e argumentar. Vale o tipo que predomina.

> Pergunte: o texto conta, descreve, explica, convence ou manda fazer? A resposta é o tipo predominante.`],
[/figuras? de (linguagem|palavra|pensamento)|denotac|conotac|sentido (proprio|figurado)/, null, 'Denotação, conotação e figuras de linguagem', `**Denotação** é o sentido literal, de dicionário: "A pedra é dura". **Conotação** é o sentido figurado: "Ele tem coração de pedra".

## Figuras de palavra
- **Metáfora:** comparação implícita. "A vida é uma viagem."
- **Comparação:** traz o conectivo. "A vida é **como** uma viagem."
- **Metonímia:** troca por relação de proximidade: autor pela obra ("li Machado"), parte pelo todo, continente pelo conteúdo ("bebeu dois copos").
- **Catacrese:** metáfora já gasta pelo uso: pé da mesa, braço da cadeira.
- **Sinestesia:** mistura sentidos: "voz doce".

## Figuras de pensamento
- **Antítese:** aproxima opostos: "o claro e o escuro".
- **Paradoxo:** une ideias que se contradizem: "é ferida que dói e não se sente".
- **Ironia:** diz o contrário do que pensa.
- **Hipérbole:** exagero: "morri de rir".
- **Eufemismo:** suaviza: "partiu desta para melhor".
- **Prosopopeia ou personificação:** dá traços humanos a seres inanimados: "o vento sussurra".

## Figuras de construção
- **Elipse:** omite termo fácil de perceber. **Zeugma:** omite termo já dito.
- **Pleonasmo:** repete a ideia para dar ênfase. Sem função expressiva, é vício: "subir para cima".
- **Anáfora:** repete palavra no início de versos ou frases.
- **Polissíndeto:** repete conjunções. **Assíndeto:** elimina as conjunções.
- **Hipérbato:** inverte a ordem direta.

> Antítese opõe duas coisas diferentes; paradoxo reúne a contradição na mesma coisa.`],
[/sinoni|antoni|homoni|paroni|significacao das palavras|semantica|polissemia/, null, 'Significação das palavras', `- **Sinônimos** têm sentido próximo: alegre e contente. Raramente são idênticos, e a troca pode mudar o tom.
- **Antônimos** têm sentido oposto: ativo e passivo.
- **Homônimos** têm mesma grafia ou mesmo som e sentidos diferentes.
- **Parônimos** são parecidos na escrita e no som: ratificar e retificar.
- **Polissemia** é a propriedade de uma mesma palavra ter vários sentidos ligados entre si: "cabeça" do corpo, "cabeça" do grupo.
- **Hiperônimo** é o termo mais amplo (animal); **hipônimo**, o mais específico (cão).

## Pares que mais caem
- **Ratificar** (confirmar) e **retificar** (corrigir).
- **Mandado** (ordem judicial) e **mandato** (período no cargo).
- **Descrição** (ato de descrever) e **discrição** (ser discreto).
- **Iminente** (prestes a ocorrer) e **eminente** (ilustre).
- **Infligir** (aplicar pena) e **infringir** (violar).
- **Deferir** (conceder) e **diferir** (adiar ou ser diferente).
- **Seção** (divisão), **sessão** (reunião) e **cessão** (ato de ceder).
- **Tráfego** (trânsito) e **tráfico** (comércio ilegal).
- **Comprimento** (extensão) e **cumprimento** (saudação ou realização).
- **Flagrante** (evidente) e **fragrante** (perfumado).
- **Absolver** (inocentar) e **absorver** (sorver).

## Mais ou mas, mal ou mau
- "Mas" indica oposição; "mais", quantidade.
- "Mal" é o oposto de "bem"; "mau", o oposto de "bom".

> Em questões de substituição, releia a frase com a palavra nova e confira também a concordância e a regência.`],
[/formacao d(as|e) palavras|estrutura d(as|e) palavras|processos de formacao/, null, 'Estrutura e formação de palavras', `## Elementos da palavra
- **Radical:** parte que guarda o sentido básico: **ferr**o, **ferr**eiro.
- **Prefixo e sufixo:** afixos antes ou depois do radical: **in**feliz, feliz**mente**.
- **Vogal temática:** indica a conjugação do verbo: cant**a**r, vend**e**r, part**i**r.
- **Desinências:** marcam gênero e número nos nomes; tempo, modo, número e pessoa nos verbos.
- **Vogais e consoantes de ligação:** só facilitam a pronúncia: gas**ô**metro, cha**l**eira.

## Derivação
- **Prefixal:** desleal. **Sufixal:** lealdade.
- **Prefixal e sufixal:** deslealdade. Tirando um dos afixos, a palavra ainda existe.
- **Parassintética:** prefixo e sufixo entram ao mesmo tempo: entardecer, amanhecer. Sem um deles, a palavra não existe.
- **Regressiva:** reduz o verbo e cria nome de ação: combater, combate; vender, venda.
- **Imprópria:** muda a classe sem mudar a forma: "o **jantar** está pronto".

## Composição
- **Justaposição:** os radicais não perdem sons: passatempo, guarda-chuva.
- **Aglutinação:** há perda ou alteração de som: planalto (plano + alto), aguardente.

## Outros processos
- **Hibridismo:** une elementos de línguas diferentes: automóvel (grego e latim).
- **Onomatopeia:** imita som: tique-taque.
- **Abreviação:** foto, moto. **Sigla:** SUS, INSS.
- **Neologismo:** palavra nova. **Estrangeirismo:** palavra de outra língua.

> Para distinguir parassíntese, retire o prefixo e depois o sufixo. Se nenhuma das duas formas existir, é parassíntese.`],
[/ortografi|acentuacao|acordo ortografico/, null, 'Ortografia e acentuação', `## Regras de acentuação
- **Proparoxítonas:** todas são acentuadas: lâmpada, público.
- **Paroxítonas:** acentuadas quando terminam em l, n, r, x, ps, ã, ão, i, is, us, um, uns ou ditongo: fácil, hífen, caráter, tórax, órgão, júri, vírus, álbum, história.
- **Oxítonas:** acentuadas quando terminam em a, e, o (com ou sem s), em e ens: sofá, café, avó, também, parabéns.
- **Monossílabos tônicos** terminados em a, e, o (com ou sem s): pá, pé, pó.
- **Hiato:** i e u tônicos, sozinhos na sílaba ou com s, recebem acento: saúde, país, egoísta. Não se aplica antes de nh: rainha.
- **Ditongos abertos éi, éu, ói** só levam acento nas oxítonas e nos monossílabos: herói, chapéu, dói.

## O que mudou no Acordo Ortográfico
- Sem acento em ideia, assembleia, heroico, jiboia (paroxítonas).
- Sem acento em voo, enjoo, leem, creem.
- Sem trema, exceto em nomes estrangeiros.
- Sem acento diferencial em para (verbo) e pelo. Permanecem **pôr** (verbo), **pôde** (passado) e o plural **têm** e **vêm**.

## Hífen com prefixos
- Letras iguais separam: micro-ondas, anti-inflamatório.
- Letras diferentes juntam: autoescola, infraestrutura.
- Antes de h, há hífen: anti-higiênico.
- Vogal seguida de r ou s dobra a letra: antirreligioso, minissaia.
- **Ex, vice, pré, pró, pós, recém, além, aquém** pedem hífen: vice-diretor, pré-história.

## Uso dos porquês
- **Por que:** pergunta, ou "por qual razão". **Por quê:** no fim da frase.
- **Porque:** resposta, causa. **Porquê:** substantivo, com artigo.

> "Mantém" (ele) e "mantêm" (eles) seguem a mesma lógica de "têm" e "vêm": o plural leva circunflexo.`],
[/conjunc|classes? (de|gramatica|das? palavras)|morfologia|adverbi|preposic|substantiv|adjetiv|artigo e/, LP, 'Classes de palavras', `São dez classes. Seis variam e quatro são invariáveis.

## Variáveis
- **Substantivo:** nomeia seres, coisas e ideias.
- **Artigo:** determina o substantivo: o, a, um, uma. Pode transformar outra classe em substantivo: "o **não** dele".
- **Adjetivo:** caracteriza o substantivo.
- **Numeral:** indica quantidade, ordem, fração ou múltiplo.
- **Pronome:** substitui ou acompanha o substantivo.
- **Verbo:** indica ação, estado ou fenômeno, com variação de tempo, modo e pessoa.

## Invariáveis
- **Advérbio:** modifica verbo, adjetivo ou outro advérbio: ontem, muito, talvez.
- **Preposição:** liga termos: a, de, em, com, por, para, sobre.
- **Conjunção:** liga orações ou termos de mesma função.
- **Interjeição:** exprime emoção.

## A função depende da frase
- "Ela canta **bem**": advérbio. "O **bem** venceu": substantivo.
- "**Muitos** livros": pronome indefinido. "**Muito** bonito": advérbio.
- "Falou **alto**": advérbio. "Homem **alto**": adjetivo.

## Conjunções
- **Coordenativas:** aditivas (e, nem), adversativas (mas, porém), alternativas (ou, ora... ora), conclusivas (logo, portanto), explicativas (pois, porque).
- **Subordinativas:** integrantes (que, se) e adverbiais: causais, condicionais, concessivas, temporais, finais, comparativas, consecutivas, conformativas e proporcionais.

> Para identificar o advérbio, tente o plural. "Elas estão **meio** cansadas": a palavra não muda, então é advérbio.`],
[/pronomes?\b|colocacao pronominal|colocacao dos pronomes/, LP, 'Pronomes e colocação pronominal', `## Tipos de pronome
- **Pessoais retos** (eu, tu, ele, nós, vós, eles): sujeito.
- **Pessoais oblíquos** (me, te, se, o, a, lhe, nos, vos): complemento. **O, a** substituem objeto direto; **lhe**, objeto indireto.
- **De tratamento:** Vossa Excelência, Vossa Senhoria. O verbo fica na terceira pessoa.
- **Possessivos, demonstrativos, indefinidos, interrogativos e relativos.**

## Formas depois do verbo
- Verbo terminado em r, s, z: a letra cai e o pronome vira lo, la: fazer + o = fazê-lo.
- Verbo terminado em som nasal: no, na: deram-no.

## Relativos
- **Que** retoma pessoa ou coisa; **quem**, pessoa, com preposição.
- **Onde** só para lugar. Para outros casos, "em que".
- **Cujo** indica posse, concorda com o que vem depois e não aceita artigo: "o autor cujas obras li".

## Colocação
**Próclise** (antes do verbo) é obrigatória com:
- palavra negativa: não **se** fala;
- advérbio sem vírgula: aqui **se** trabalha;
- pronome relativo ou indefinido: o livro que **me** deu;
- conjunção subordinativa: quando **me** viu;
- frase interrogativa ou exclamativa: quem **te** disse?

**Mesóclise** (no meio) ocorre com futuro do presente ou do pretérito, sem fator de próclise: realizar-**se**-á.

**Ênclise** (depois) é o uso no início de frase, com imperativo afirmativo e com gerúndio: disse-**me**.

> Nunca há ênclise com verbo no futuro nem com particípio. E a norma-padrão não aceita pronome oblíquo iniciando frase.`],
[/coordenacao|subordinacao|oracoes|periodo (simples|composto)|sintaxe|termos da oracao|morfossintaxe|analise sintatica/, LP, 'Sintaxe da oração e do período', `## Termos da oração
- **Sujeito:** simples, composto, oculto, indeterminado ou inexistente (verbos de fenômeno da natureza, haver com sentido de existir).
- **Predicado:** verbal, nominal (verbo de ligação + predicativo) ou verbo-nominal.
- **Objeto direto:** sem preposição exigida. **Objeto indireto:** com preposição exigida pelo verbo.
- **Complemento nominal:** completa nome, com preposição: "necessidade **de ajuda**".
- **Adjunto adnominal:** caracteriza o substantivo. **Adjunto adverbial:** indica circunstância.
- **Agente da passiva:** quem pratica a ação na voz passiva.
- **Aposto:** explica um termo. **Vocativo:** chama.

## Orações coordenadas
São independentes: aditivas, adversativas, alternativas, conclusivas e explicativas.

## Orações subordinadas
- **Substantivas:** exercem função de substantivo e podem ser trocadas por "isso": "Espero **que você passe**" (objetiva direta). Podem ser subjetivas, objetivas, completivas nominais, predicativas ou apositivas.
- **Adjetivas:** iniciadas por pronome relativo. **Restritivas**, sem vírgula, limitam. **Explicativas**, com vírgula, acrescentam informação sobre o todo.
- **Adverbiais:** indicam causa, consequência, condição, concessão, comparação, conformidade, finalidade, proporção ou tempo.

## Orações reduzidas
Têm verbo no infinitivo, gerúndio ou particípio, sem conectivo: "**Terminada a prova**, saiu" equivale a "Quando terminou a prova".

## Funções do "que"
Se puder ser trocado por "o qual", é pronome relativo. Se a oração inteira puder ser trocada por "isso", é conjunção integrante.

> Complemento nominal recebe a ação do nome ("a construção da casa"); adjunto adnominal pratica ou possui ("a construção do engenheiro").`],
[/vozes (do|dos|verbais)|voz (ativa|passiva)/, null, 'Vozes verbais', `A voz mostra a relação entre o sujeito e a ação.

- **Ativa:** o sujeito pratica: "A comissão corrigiu as provas."
- **Passiva:** o sujeito sofre: "As provas foram corrigidas pela comissão."
- **Reflexiva:** pratica e sofre: "Ele se feriu." Na recíproca, a ação é trocada: "Eles se cumprimentaram."

## Dois tipos de passiva
- **Analítica:** verbo ser + particípio: "As provas **foram corrigidas**."
- **Sintética:** verbo + se: "**Corrigiram-se** as provas."

## Como converter
1. O objeto direto da ativa vira sujeito da passiva.
2. O sujeito da ativa vira agente da passiva.
3. O verbo ser fica no tempo do verbo original: corrige, é corrigida; corrigia, era corrigida; corrigirá, será corrigida; tem corrigido, tem sido corrigida; está corrigindo, está sendo corrigida.

Só verbo com objeto direto aceita passiva. "Gostar de" não aceita, porque pede preposição. As exceções consagradas são obedecer e desobedecer.

## O "se" apassivador e o "se" de indeterminação
- **Apassivador:** verbo com objeto direto. Existe sujeito e o verbo concorda: "Alugam-se salas."
- **Indeterminação:** verbo intransitivo, de ligação ou com preposição. Fica no singular: "Precisa-se de ajuda."

> Na conversão, a quantidade de verbos aumenta em um. Se a ativa tem um verbo, a passiva tem dois; se tem dois, a passiva tem três.`],
[/flexao|flexoes|verb(o|os|al|ais)\b|tempos? e modos?|correlacao de tempos/, LP, 'Verbos: modos, tempos e correlação', `## Modos
- **Indicativo:** certeza: estudo, estudei.
- **Subjuntivo:** hipótese ou desejo: que eu estude, se eu estudasse, quando eu estudar.
- **Imperativo:** ordem ou pedido: estude.

## Tempos do indicativo
- **Presente:** fato atual, habitual ou verdade geral. Também narra o passado (presente histórico).
- **Pretérito perfeito:** ação concluída: estudei.
- **Pretérito imperfeito:** ação contínua ou habitual no passado: estudava.
- **Pretérito mais-que-perfeito:** ação anterior a outra passada: estudara ou tinha estudado.
- **Futuro do presente:** estudarei. **Futuro do pretérito:** estudaria; indica hipótese ou polidez.

## Correlação de tempos
- Se eu **tivesse** tempo, **estudaria**.
- Se eu **tiver** tempo, **estudarei**.
- É necessário que você **estude**. Era necessário que você **estudasse**.
- Caso **haja** vaga, **avisarei**.

## Verbos que derrubam candidatos
- **Ver:** quando eu **vir**. **Vir:** quando eu **vier**.
- **Pôr:** quando eu puser. Seguem o mesmo modelo dispor, propor, supor, compor.
- **Ter:** quando eu tiver. Seguem deter, manter, obter, conter: ele deteve, se ele mantivesse.
- **Intervir** segue "vir": ele interveio.
- **Reaver:** só existe nas formas em que "haver" tem v: reavemos, reouve.
- **Haver** com sentido de existir é impessoal.
- **Prover** e **precaver** têm conjugação própria: ele proveu.

> Para conjugar um verbo derivado, conjugue o verbo de origem e acrescente o prefixo: ele pôs, ele propôs.`],
[/redacao oficial|correspondencia oficial|manual de redacao|comunicac(ao|oes) ofici/, null, 'Redação oficial', `Redação oficial é a forma como o poder público escreve atos e comunicações. A referência federal é o Manual de Redação da Presidência da República, terceira edição, de 2018.

## Atributos
Clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e uso da norma-padrão. A impessoalidade decorre de três pontos: quem comunica é o serviço público, quem recebe é o público ou outro órgão, e o assunto é de interesse público.

## Padrão ofício
A terceira edição unificou aviso, memorando e ofício em um só expediente: o **ofício**. As partes são:
- cabeçalho;
- identificação do expediente (OFÍCIO Nº ...);
- local e data;
- endereçamento;
- assunto;
- texto, com introdução, desenvolvimento e conclusão;
- fecho;
- identificação do signatário.

## Fechos
- **Respeitosamente:** para autoridade de hierarquia superior, inclusive o Presidente da República.
- **Atenciosamente:** para autoridade de mesma hierarquia ou inferior, e nos demais casos.

## Tratamento
- O vocativo "Excelentíssimo Senhor" é usado para chefes de Poder. Para as demais autoridades, "Senhor" seguido do cargo.
- O verbo e os possessivos ficam na terceira pessoa: "Vossa Excelência **conhece** **seu** trabalho".
- O Decreto nº 9.758/2019 adotou "senhor" e "senhora" na comunicação entre agentes públicos federais.
- "Doutor" não é forma de tratamento; é título acadêmico.

## Outros documentos
- **Exposição de motivos:** dirigida ao Presidente ou ao Vice-Presidente.
- **Mensagem:** comunicação entre chefes de Poderes.
- **Correio eletrônico:** aceito como documento oficial quando atende aos requisitos legais.

> Concisão não é economizar pensamento: é dizer o necessário com menos palavras, sem cortar informação.`],
[/reescr|reorganizacao|substituicao de palavras|paralelismo|producao de texto|\bredacao\b/, LP, 'Reescrita de frases e produção de texto', `## Reescrita
A frase nova deve manter o sentido e a correção gramatical. Confira os dois pontos em separado:
1. **Sentido:** a relação entre as ideias (causa, condição, oposição) continua igual? Algum termo mudou de lugar e passou a se referir a outra palavra?
2. **Correção:** concordância, regência, crase, pontuação e colocação dos pronomes estão certas?

Mudanças que costumam ser aceitas: trocar voz ativa por passiva, "mas" por "porém", oração desenvolvida por reduzida e termo por sinônimo adequado.

## Paralelismo
Termos em enumeração devem ter a mesma forma: "É preciso **estudar** e **revisar**", e não "estudar e a revisão". Pares como "não só... mas também" pedem estruturas iguais.

## Vícios a evitar
- **Ambiguidade:** "O chefe falou com o servidor em sua sala." Sala de quem?
- **Redundância:** "elo de ligação", "há dois anos atrás".
- **Gerundismo:** "vou estar enviando".

## Estrutura da dissertação
- **Introdução:** apresenta o tema e a tese, em um parágrafo.
- **Desenvolvimento:** dois ou três parágrafos, cada um com uma ideia principal, explicação e exemplo ou dado.
- **Conclusão:** retoma a tese e fecha o raciocínio. Se a banca pedir, apresenta proposta de solução.

Antes de escrever, leia a proposta duas vezes e liste os itens pedidos. Em discursivas de concurso, cada item do enunciado costuma valer pontos próprios.

> Reserve tempo para revisar. Erros de concordância e de crase são os que mais descontam pontos.`],
[/tabelas? verdade|conectivos|operadores logicos|proposic|estruturas? logicas?|equivalencia|negacao|logica (sentencial|de argumentacao|proposicional)|argumentacao|leis de de morgan/, RL, 'Lógica de proposições', `**Proposição** é uma frase declarativa que pode ser verdadeira ou falsa. Perguntas, ordens, exclamações e frases com variável em aberto ("x + 2 = 5") não são proposições.

## Conectivos
- **p e q (∧):** verdadeira só quando as duas são verdadeiras.
- **p ou q (∨):** falsa só quando as duas são falsas.
- **ou p ou q (⊻):** verdadeira quando os valores são diferentes.
- **se p, então q (→):** falsa só quando p é verdadeira e q é falsa.
- **p se e somente se q (↔):** verdadeira quando os valores são iguais.

A tabela-verdade tem 2 elevado a n linhas, em que n é o número de proposições simples.

## Negações
- De "p e q": **não p ou não q**.
- De "p ou q": **não p e não q**.
- De "se p, então q": **p e não q**. A negação não usa "se".
- De "todo A é B": **algum A não é B**.
- De "algum A é B": **nenhum A é B**.

## Equivalências do "se p, então q"
- **Contrapositiva:** se não q, então não p.
- **Com "ou":** não p ou q.

"Se q, então p" (recíproca) **não** é equivalente.

## Suficiente e necessário
Em "se p, então q", p é condição suficiente para q, e q é condição necessária para p.

## Tautologia e contradição
- **Tautologia:** sempre verdadeira: "p ou não p".
- **Contradição:** sempre falsa: "p e não p".
- **Contingência:** depende dos valores.

## Argumento válido
Um argumento é válido quando, com todas as premissas verdadeiras, a conclusão é obrigatoriamente verdadeira. Para testar, suponha as premissas verdadeiras e comece pela proposição simples ou pela conjunção.

> Da frase "se chove, a rua molha", saber que a rua está molhada não permite concluir que choveu.`],
[/diagramas? logicos?|\bvenn\b|conjuntos|quantificadores|logica de primeira ordem/, RL, 'Conjuntos e diagramas lógicos', `## Operações com conjuntos
- **União (A ∪ B):** elementos de A ou de B.
- **Interseção (A ∩ B):** elementos dos dois.
- **Diferença (A − B):** elementos de A que não estão em B.
- **Complementar:** elementos do universo que não estão no conjunto.

Para dois conjuntos: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).

Para três: some os três, subtraia as três interseções duplas e some a interseção tripla.

## Exemplo resolvido
Em um grupo de 50 candidatos, 30 estudam português, 25 estudam direito e 10 estudam os dois. Quantos não estudam nenhum?
- União: 30 + 25 − 10 = 45.
- Nenhum: 50 − 45 = **5**.

No diagrama, comece sempre pela interseção: 10 nos dois, 20 só em português, 15 só em direito.

## Proposições com quantificadores
- **Todo A é B:** o conjunto A está dentro de B. Não garante que todo B seja A.
- **Algum A é B:** há pelo menos um elemento em comum.
- **Nenhum A é B:** os conjuntos não se tocam.
- **Algum A não é B:** há elemento de A fora de B.

## Silogismo
"Todo servidor é estudioso. Algum advogado é servidor. Logo, algum advogado é estudioso." O argumento é válido, porque o advogado que é servidor está dentro do conjunto dos estudiosos.

> Desenhe todas as posições possíveis. A conclusão só vale se for verdadeira em todos os desenhos.`],
[/combinatoria|permutac|arranjo|contagem|probabilidade/, null, 'Contagem e probabilidade', `## Princípio fundamental da contagem
Se uma decisão tem m opções e outra tem n, há m × n maneiras de fazer as duas. Etapas ligadas por "e" multiplicam; casos ligados por "ou" somam.

## Fatorial
n! = n × (n − 1) × ... × 1. Por definição, 0! = 1.

## Agrupamentos
- **Permutação:** usa todos os elementos, e a ordem importa: n!. Com repetição, divide-se pelo fatorial de cada repetição. ARARA: 5! ÷ (3! × 2!) = 10.
- **Permutação circular:** (n − 1)!.
- **Arranjo:** escolhe p de n, e a ordem importa: n! ÷ (n − p)!. Exemplo: pódio, senha sem repetição.
- **Combinação:** escolhe p de n, e a ordem não importa: n! ÷ [p! × (n − p)!]. Exemplo: comissão.

## Exemplo
Comissão de 3 pessoas entre 8: 8 × 7 × 6 ÷ (3 × 2 × 1) = **56**.

## Probabilidade
P = casos favoráveis ÷ casos possíveis. O valor fica entre 0 e 1.
- **Complementar:** P(não A) = 1 − P(A). Útil em "pelo menos um".
- **União:** P(A ou B) = P(A) + P(B) − P(A e B).
- **Independentes:** P(A e B) = P(A) × P(B).
- **Condicional:** P(A dado B) = P(A e B) ÷ P(B).

## Exemplo
Em dois lançamentos de moeda, a chance de sair pelo menos uma cara é 1 − (1/2 × 1/2) = **3/4**.

> Pergunte se trocar a ordem cria um caso novo. Se sim, arranjo ou permutação. Se não, combinação.`],
[/porcentagem|regra de tres|proporc|\brazao\b|razoes|\bjuros\b|matematica financeira|descontos?\b/, RL, 'Razão, proporção, porcentagem e juros', `## Razão e proporção
Razão é o quociente entre duas grandezas. Proporção é a igualdade de duas razões: a/b = c/d, logo a × d = b × c.

**Divisão proporcional:** para dividir 600 em partes proporcionais a 2, 3 e 5, some os pesos (10), ache o valor de cada unidade (60) e multiplique: 120, 180 e 300.

## Regra de três
- **Diretamente proporcionais:** as duas crescem juntas: horas e produção.
- **Inversamente proporcionais:** uma cresce e a outra diminui: trabalhadores e dias. Inverta a razão.

Exemplo: 6 pessoas fazem um serviço em 10 dias; 4 pessoas fazem em 6 × 10 ÷ 4 = **15 dias**.

## Porcentagem
- 15% de 80 = 0,15 × 80 = 12.
- Aumento de 20%: multiplique por 1,20. Desconto de 20%: multiplique por 0,80.
- Aumentos sucessivos multiplicam: +10% e +20% dão 1,10 × 1,20 = 1,32, ou **32%**, e não 30%.
- Para achar o valor original após desconto de 20%, divida o final por 0,80.

## Juros
- **Simples:** J = C × i × t. O juro incide sempre sobre o capital inicial. Montante: M = C × (1 + i × t).
- **Compostos:** M = C × (1 + i) elevado a t. O juro incide sobre o saldo.

Taxa e tempo devem estar na mesma unidade. Em juros simples, 24% ao ano equivale a 2% ao mês. Em compostos, a equivalência usa potência.

**Exemplo:** R$ 1.000,00 a 2% ao mês por 3 meses rende R$ 60,00 em juros simples e R$ 61,21 em compostos.

> Aumento de 10% seguido de desconto de 10% não volta ao valor inicial: 1,10 × 0,90 = 0,99, perda de 1%.`],
[/sequencias?|progress(ao|oes)|raciocinio (sequencial|matematico|quantitativo)|padroes|calendario|problemas (aritmetic|geometric|matricia|envolvendo)|equac|func(ao|oes)|mmc|mdc|fracoes|numeros? (inteiros|racionais|naturais|reais)|operacoes|sistema de medidas|geometria|area/, RL, 'Problemas de matemática e sequências', `## Números e operações
- Ordem: parênteses, potências, multiplicação e divisão, soma e subtração.
- **Fração de um valor:** 3/5 de 200 = 200 ÷ 5 × 3 = 120.
- **MMC** resolve problemas de encontro: dois ônibus saem a cada 12 e 18 minutos; saem juntos a cada 36.
- **MDC** resolve problemas de divisão em partes iguais e máximas: cortar tábuas de 24 e 36 cm sem sobra, em pedaços de 12 cm.

## Equações
- **Primeiro grau:** isole a incógnita. Traduza o texto: "o dobro de um número mais 5 é 17" vira 2x + 5 = 17, logo x = 6.
- **Sistemas:** somem ou substituam. Em problemas de animais, moedas e idades, escreva uma equação para a quantidade e outra para o total.
- **Segundo grau:** Δ = b² − 4ac; x = (−b ± √Δ) ÷ 2a.

## Sequências
- **Progressão aritmética:** soma-se a razão. Termo geral: a₁ + (n − 1) × r. Soma: (a₁ + aₙ) × n ÷ 2.
- **Progressão geométrica:** multiplica-se pela razão. Termo geral: a₁ × q elevado a (n − 1).
- **Cíclicas:** divida a posição pelo tamanho do ciclo; o resto indica o elemento. Na sequência ABCD repetida, a posição 50 dá 50 ÷ 4 = 12, resto 2: letra B.

## Calendário
A semana tem ciclo de 7. Daqui a 100 dias: 100 ÷ 7 = 14, resto 2. Se hoje é segunda, será quarta.

## Medidas
- 1 m² = 10.000 cm²; 1 m³ = 1.000 litros; 1 hora = 3.600 segundos.
- Retângulo: base × altura. Triângulo: base × altura ÷ 2. Círculo: π × r².
- Pitágoras: hipotenusa² = soma dos quadrados dos catetos.

> Releia o que a questão pede antes de marcar. Muitas alternativas erradas são resultados intermediários corretos.`],
[/princip.*administracao publica|administracao publica.*princip|principios (constitucionais|basicos|administrativos|explicitos|expressos|do direito administrativo)|regime juridico administrativo/, null, 'Princípios da administração pública', `O artigo 37 da Constituição Federal traz cinco princípios expressos para a administração direta e indireta de todos os Poderes, da União, dos estados, do Distrito Federal e dos municípios. A sigla usada para lembrar é **LIMPE**.

- **Legalidade:** o administrador só faz o que a lei autoriza. O particular pode fazer tudo o que a lei não proíbe.
- **Impessoalidade:** o ato busca o interesse público, sem favorecer nem perseguir. Também impede promoção pessoal em publicidade oficial (art. 37, § 1º).
- **Moralidade:** além de legal, o ato deve ser honesto e de boa-fé.
- **Publicidade:** os atos são públicos, para permitir controle e produzir efeitos. Há exceções para segurança da sociedade e do Estado e para a intimidade.
- **Eficiência:** bons resultados com o melhor uso dos recursos. Entrou no texto com a Emenda Constitucional nº 19/1998.

## Princípios reconhecidos na lei e na doutrina
- **Supremacia do interesse público** sobre o particular: dá prerrogativas à administração.
- **Indisponibilidade do interesse público:** impõe limites, como licitar e fazer concurso.
- **Autotutela:** a administração anula atos ilegais e revoga atos inconvenientes (Súmula 473 do STF).
- **Razoabilidade e proporcionalidade:** adequação entre meios e fins.
- **Motivação:** indicar os fatos e os fundamentos da decisão.
- **Segurança jurídica:** protege a confiança e veda aplicar nova interpretação para trás.
- **Continuidade do serviço público, contraditório e ampla defesa.**

A Lei nº 9.784/1999 lista vários deles no artigo 2º.

## Nepotismo
A Súmula Vinculante 13 do STF proíbe nomear cônjuge, companheiro ou parente até o terceiro grau para cargo em comissão ou função de confiança, inclusive por trocas entre autoridades.

> Os dois pilares do regime jurídico administrativo são a supremacia e a indisponibilidade do interesse público.`],
[/administracao (publica )?(direta|indireta)|organizacao administrativa|empresas? publicas?|sociedades? de economia mista|autarquia|centralizacao|descentralizacao|desconcentracao|terceiro setor/, null, 'Organização administrativa', `## Centralização, descentralização e desconcentração
- **Centralização:** o próprio ente presta o serviço por seus órgãos.
- **Descentralização:** a atividade passa a outra pessoa, criada para isso ou contratada. Não há hierarquia, e sim vinculação e controle.
- **Desconcentração:** divisão interna em órgãos da mesma pessoa jurídica. Há hierarquia.

**Órgão** não tem personalidade jurídica: é parte da pessoa jurídica. **Entidade** tem personalidade própria.

## Administração direta
União, estados, Distrito Federal, municípios e seus órgãos: ministérios, secretarias.

## Administração indireta
- **Autarquia:** pessoa de direito público criada por lei específica, para atividade típica do Estado. Exemplo: INSS. Bens impenhoráveis e prazos processuais em dobro.
- **Agência reguladora:** autarquia em regime especial, com mandato fixo dos dirigentes. Exemplo: Anvisa.
- **Fundação pública:** patrimônio destinado a um fim social. Pode ser de direito público ou privado.
- **Empresa pública:** direito privado, capital totalmente público, qualquer forma societária. Exemplo: Caixa.
- **Sociedade de economia mista:** direito privado, sempre sociedade anônima, com maioria das ações com voto nas mãos do poder público. Exemplo: Banco do Brasil.

Pela Constituição (art. 37, XIX), **lei específica cria** a autarquia e **autoriza a criação** das demais. O estatuto das empresas estatais é a Lei nº 13.303/2016.

## Entidades paraestatais
Não integram a administração: serviços sociais autônomos (Sesi, Senac), organizações sociais (contrato de gestão), OSCIP (termo de parceria) e organizações da sociedade civil (Lei nº 13.019/2014).

> Entre a entidade e o ministério há vinculação e supervisão, chamada tutela, e não subordinação.`],
[/poder(es)? (de policia|administrativ|da administracao)|poder (vinculado|discricionario|disciplinar|hierarquico|regulamentar)|abuso de poder/, null, 'Poderes administrativos', `São instrumentos para cumprir o interesse público. Por isso, também são deveres: a autoridade não pode renunciar a eles.

- **Vinculado:** a lei define a única conduta possível. Exemplo: conceder aposentadoria quando os requisitos estão cumpridos.
- **Discricionário:** a lei deixa margem de escolha, conforme conveniência e oportunidade.
- **Hierárquico:** dar ordens, fiscalizar, rever atos, delegar e avocar competência.
- **Disciplinar:** apurar infrações e punir servidores e particulares com vínculo especial, como empresas contratadas.
- **Regulamentar ou normativo:** editar atos gerais para detalhar a lei. O decreto não pode criar obrigação nova. O decreto autônomo (art. 84, VI, da Constituição) é exceção.
- **De polícia:** limitar direitos e atividades em favor do interesse público. Exemplo: interditar restaurante sem higiene, conceder alvará.

## Poder de polícia
- **Atributos:** discricionariedade (em regra), autoexecutoriedade e coercibilidade. A multa não é autoexecutória: a cobrança forçada depende da Justiça.
- **Ciclo:** ordem, consentimento, fiscalização e sanção.
- **Polícia administrativa** age sobre bens, direitos e atividades, em regra de forma preventiva. **Polícia judiciária** age sobre pessoas, na apuração de crimes.
- O conceito legal está no artigo 78 do Código Tributário Nacional.
- O STF admite delegação a entidades de direito privado da administração indireta, de capital social majoritariamente público, que prestem exclusivamente serviço público próprio do Estado e em regime não concorrencial (Tema 532).

## Abuso de poder
- **Excesso:** a autoridade vai além da sua competência.
- **Desvio de finalidade:** age dentro da competência, mas com fim diferente do previsto.
- A omissão também pode ser abuso.

> Punir servidor vem do poder disciplinar. Multar motorista vem do poder de polícia. O que muda é o vínculo.`],
[/atos? administrativos?/, null, 'Atos administrativos', `Ato administrativo é a declaração do Estado, ou de quem o represente, que produz efeitos jurídicos sob regime de direito público e está sujeita a controle.

## Requisitos ou elementos
- **Competência:** quem pode praticar. Vinculada.
- **Finalidade:** interesse público previsto em lei. Vinculada.
- **Forma:** modo de exteriorizar. Em regra, escrita.
- **Motivo:** fato e fundamento que levam ao ato.
- **Objeto:** efeito imediato.

Motivo e objeto podem ter margem de escolha: formam o **mérito administrativo**.

## Atributos
- **Presunção de legitimidade e veracidade:** até prova em contrário. Está em todos os atos.
- **Autoexecutoriedade:** execução sem ordem judicial, quando a lei prevê ou em urgência.
- **Tipicidade:** corresponde a figura prevista em lei.
- **Imperatividade:** impõe obrigação mesmo sem concordância.

## Extinção
- **Anulação:** ato ilegal. Feita pela administração ou pelo Judiciário. Em regra, efeitos retroativos (ex tunc).
- **Revogação:** ato legal, mas inconveniente. Só a administração que o praticou. Efeitos dali em diante (ex nunc).
- **Cassação:** o beneficiário deixou de cumprir condição.
- **Caducidade:** lei nova torna o ato incompatível.

Não se revogam atos vinculados, já consumados ou que geraram direito adquirido. No plano federal, o prazo para anular atos favoráveis ao destinatário é de **cinco anos**, salvo má-fé (Lei nº 9.784/1999, art. 54).

## Convalidação
Corrige vício sanável, em regra de competência (não exclusiva) e de forma (não essencial), sem prejuízo ao interesse público nem a terceiros.

## Teoria dos motivos determinantes
Se a administração declara o motivo, fica presa a ele. Motivo falso torna o ato inválido.

> Judiciário não revoga ato de outro Poder; apenas anula o que for ilegal.`],
[/licitac|contratos? administrativ|14\.?133/, null, 'Licitações e contratos: Lei nº 14.133/2021', `A Lei nº 14.133/2021 é a lei geral de licitações e contratos. Vale para a administração direta, autárquica e fundacional da União, dos estados, do Distrito Federal e dos municípios. As empresas estatais seguem a Lei nº 13.303/2016.

## Modalidades
- **Pregão:** bens e serviços comuns. Critério de menor preço ou maior desconto.
- **Concorrência:** bens e serviços especiais e obras e serviços de engenharia.
- **Concurso:** trabalho técnico, científico ou artístico, com prêmio ou remuneração.
- **Leilão:** venda de bens, a quem der o maior lance.
- **Diálogo competitivo:** soluções complexas, discutidas com os participantes.

Não existem mais tomada de preços nem convite.

## Fases
Preparatória; divulgação do edital; propostas e lances; julgamento; habilitação; recursos; homologação. A regra é julgar antes de habilitar; a inversão exige motivação.

## Critérios de julgamento
Menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance e maior retorno econômico.

## Contratação direta
- **Inexigibilidade (art. 74):** competição inviável: fornecedor exclusivo, artista consagrado, serviço técnico especializado com notória especialização. Lista exemplificativa.
- **Dispensa (art. 75):** a competição é possível, mas a lei permite não licitar: baixo valor, emergência, licitação deserta. Lista taxativa. Os valores são atualizados por decreto todo ano.

## Contratos
- **Prerrogativas da administração:** alterar unilateralmente, extinguir, fiscalizar, aplicar sanções e ocupar provisoriamente.
- **Alteração unilateral:** até 25% do valor inicial atualizado; em reforma de edifício ou equipamento, acréscimo de até 50%.
- **Serviços contínuos:** até 5 anos, com prorrogação até o máximo de 10.
- **Sanções:** advertência, multa, impedimento de licitar e contratar (até 3 anos) e declaração de inidoneidade (de 3 a 6 anos).

> Inviável competir: inexigível. Possível competir, mas a lei libera: dispensável.`],
[/improbidade|8\.?429/, null, 'Improbidade administrativa: Lei nº 8.429/1992', `A Lei nº 8.429/1992, muito alterada pela Lei nº 14.230/2021, pune atos desonestos contra a administração. A base constitucional é o artigo 37, § 4º.

## Exigência de dolo
Depois da mudança de 2021, todas as modalidades exigem **dolo**, a vontade livre e consciente de alcançar o resultado ilícito. Não há improbidade culposa. O STF decidiu que a mudança não atinge condenações com decisão definitiva, mas vale para processos em curso (Tema 1.199).

## Quem responde
- Agentes públicos, inclusive temporários e sem remuneração.
- Particulares que induzam ou concorram dolosamente para o ato.
- Sucessores, até o limite da herança ou do patrimônio transferido.

## Modalidades e penas
- **Enriquecimento ilícito (art. 9º):** perda dos bens acrescidos, perda da função, suspensão dos direitos políticos por até 14 anos, multa equivalente ao acréscimo e proibição de contratar por até 14 anos.
- **Prejuízo ao erário (art. 10):** perda da função, suspensão dos direitos políticos por até 12 anos, multa equivalente ao dano e proibição de contratar por até 12 anos.
- **Violação de princípios (art. 11):** multa de até 24 vezes a remuneração e proibição de contratar por até 4 anos. Não há mais perda da função nem suspensão de direitos políticos. A lista de condutas passou a ser taxativa.

O ressarcimento do dano ocorre quando houver prejuízo efetivo.

## Processo
- A lei atribui a ação ao Ministério Público. O STF reconheceu também a legitimidade dos entes públicos prejudicados.
- Admite-se acordo de não persecução civil.
- **Prescrição:** 8 anos, contados do fato ou do fim da permanência.
- As sanções só são executadas após o trânsito em julgado.

A ação de ressarcimento por ato doloso de improbidade é imprescritível, segundo o STF (Tema 897).

> A ação de improbidade não é penal. O mesmo fato pode gerar processos nas esferas civil, penal e administrativa.`],
[/8\.?112|regime juridico (unico|dos servidores)|provimento|vacancia|agentes? publicos?|servidor(es)? publicos?|estagio probatorio|estabilidade/, null, 'Agentes públicos e servidores', `## Classificação
- **Agentes políticos:** chefes do Executivo, ministros, secretários, parlamentares.
- **Servidores estatutários:** ocupam cargo público e seguem estatuto.
- **Empregados públicos:** regidos pela CLT.
- **Temporários:** contratados por tempo determinado para necessidade excepcional (art. 37, IX, da Constituição).
- **Particulares em colaboração:** jurados, mesários.

## Regras constitucionais
- Concurso público de provas ou de provas e títulos para cargo ou emprego efetivo.
- Validade de até dois anos, prorrogável uma vez por igual período.
- Função de confiança: só para servidor efetivo. Cargo em comissão: livre nomeação, com percentual mínimo para servidores de carreira.
- **Estabilidade** após três anos de efetivo exercício e avaliação especial.
- Perda do cargo do estável: sentença definitiva, processo administrativo, avaliação periódica insuficiente ou excesso de despesa com pessoal.
- **Acumulação:** proibida, salvo com horários compatíveis: dois cargos de professor; um de professor com outro de qualquer natureza (Emenda nº 138/2025); dois de profissionais de saúde com profissão regulamentada.

## Lei nº 8.112/1990 (servidores federais)
- **Provimento:** nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.
- **Posse:** até 30 dias da nomeação. **Exercício:** até 15 dias da posse.
- **Reintegração:** volta do demitido com a demissão invalidada. **Reversão:** volta do aposentado. **Recondução:** volta ao cargo anterior. **Readaptação:** mudança por limitação de saúde.
- **Penalidades:** advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria, destituição de cargo em comissão ou função.
- **Prescrição da ação disciplinar:** 5 anos para demissão, 2 para suspensão, 180 dias para advertência.

Estados e municípios têm estatutos próprios. Confira a lei citada no edital.

> Posse é a aceitação do cargo; exercício é o início do trabalho. O prazo de cada um é diferente.`],
[/responsabilidade (civil )?(d[oa]|por|patrimonial)\b.*(estado|administracao|comissiv|omiss)|responsabilidade (extracontratual|objetiva)|responsabilidade civil/, AD, 'Responsabilidade civil do Estado', `O artigo 37, § 6º, da Constituição diz que as pessoas jurídicas de direito público, e as de direito privado prestadoras de serviço público, respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros. Elas podem cobrar o valor do agente que agiu com dolo ou culpa.

## Responsabilidade objetiva
O Estado responde sem necessidade de provar culpa. Bastam três elementos: **conduta**, **dano** e **nexo causal**. É a teoria do **risco administrativo**.

Vale para usuários e não usuários do serviço, segundo o STF. Empresas estatais que exploram atividade econômica seguem as regras do direito privado.

## Exclusões e redução
- Excluem: culpa exclusiva da vítima, fato exclusivo de terceiro, caso fortuito e força maior.
- **Culpa concorrente** da vítima reduz o valor.

## Omissão
- **Omissão genérica:** em regra, exige prova de falha do serviço (culpa anônima).
- **Omissão específica:** quando havia dever de agir ou de guarda, a responsabilidade é objetiva. Exemplo: morte de preso, quando o Estado podia evitar.

## Risco integral
Não admite as excludentes. É aplicada em situações como dano nuclear e dano ambiental.

## Ação regressiva
A vítima processa o Estado, e não o agente (STF, Tema 940). Depois, o Estado cobra do agente, que responde de forma **subjetiva**: com prova de dolo ou culpa.

## Prescrição
Cinco anos para pedir reparação contra a Fazenda Pública.

## Atos legislativos e judiciais
Em regra, não geram indenização. Há exceções, como lei declarada inconstitucional que causou dano e erro judiciário (art. 5º, LXXV).

> O Estado responde objetivamente perante a vítima; o agente responde subjetivamente perante o Estado.`],
[/servicos? publicos?|concess(ao|oes)|permiss(ao|oes)|13\.?460/, AD, 'Serviços públicos', `Serviço público é a atividade que o Estado assume, de forma direta ou por delegação, para atender necessidades coletivas. O artigo 175 da Constituição prevê a prestação direta ou por **concessão** ou **permissão**, sempre com licitação.

## Princípios
Regularidade, continuidade, eficiência, segurança, atualidade, generalidade, cortesia e modicidade das tarifas (Lei nº 8.987/1995, art. 6º).

A continuidade admite interrupção em emergência ou, após aviso prévio, por razões técnicas ou falta de pagamento.

## Classificação
- **Gerais (uti universi):** usuários indeterminados: iluminação pública. Custeados por impostos ou contribuição.
- **Individuais (uti singuli):** uso mensurável: energia, água. Custeados por taxa ou tarifa.

## Formas de delegação
- **Concessão:** contrato com empresa ou consórcio, por licitação na modalidade concorrência ou diálogo competitivo, com prazo determinado.
- **Permissão:** contrato de adesão, precário, com pessoa física ou jurídica.
- **Autorização:** ato discricionário e precário, para situações específicas.
- **Parceria público-privada (Lei nº 11.079/2004):** concessão patrocinada (tarifa mais pagamento público) ou administrativa (o poder público é o usuário). Prazo de 5 a 35 anos.

## Extinção da concessão
- **Advento do termo:** fim do prazo.
- **Encampação:** interesse público, com lei autorizativa e indenização prévia.
- **Caducidade:** descumprimento pela empresa.
- **Rescisão:** por iniciativa da concessionária, na Justiça.
- **Anulação:** ilegalidade. **Falência** ou extinção da empresa.

## Direitos do usuário
A Lei nº 13.460/2017 trata da participação e da proteção do usuário. Prevê Carta de Serviços, ouvidorias e avaliação da qualidade.

> Encampação ocorre por interesse público; caducidade, por culpa da concessionária.`],
[/controle (da|na) administracao|controle (interno|externo)|tribuna(l|is) de contas/, AD, 'Controle da administração pública', `Controle é o conjunto de meios para verificar se a administração age conforme a lei e o interesse público.

## Classificação
- **Quanto à origem:** interno (no próprio Poder), externo (por outro Poder) e popular (pelo cidadão).
- **Quanto ao momento:** prévio, concomitante e posterior.
- **Quanto ao aspecto:** de legalidade e de mérito.
- **Quanto à amplitude:** hierárquico e finalístico (sobre entidades da administração indireta).

## Controle administrativo
É a autotutela: a administração anula o ilegal e revoga o inconveniente. Ocorre de ofício ou por recursos.

## Controle legislativo
Artigos 70 a 75 da Constituição. O Congresso exerce o controle externo com auxílio do **Tribunal de Contas da União**, que:
- aprecia as contas do Presidente, com parecer prévio (quem julga é o Congresso);
- julga as contas dos demais administradores;
- aprecia a legalidade de admissões e aposentadorias, exceto nomeações para cargo em comissão;
- aplica sanções e fixa prazo para corrigir ilegalidades;
- susta a execução de ato; no caso de contrato, a sustação cabe primeiro ao Congresso.

A decisão que imputa débito ou multa tem força de título executivo.

## Controle judicial
Só examina a legalidade, incluindo razoabilidade e desvio de finalidade. Não substitui a escolha legítima do administrador. Depende de provocação. Instrumentos: mandado de segurança, ação popular, ação civil pública, habeas corpus, habeas data e mandado de injunção.

## Controle social
Audiências públicas, ouvidorias, conselhos, portais de transparência e a Lei de Acesso à Informação. Qualquer cidadão pode denunciar irregularidades ao Tribunal de Contas (art. 74, § 2º).

> Tribunal de Contas não integra o Judiciário e não é subordinado ao Legislativo: auxilia no controle externo com autonomia.`],
[/processo administrativo|9\.?784/, AD, 'Processo administrativo federal: Lei nº 9.784/1999', `A lei vale para a administração federal direta e indireta e, no que couber, para os outros Poderes na função administrativa. Estados e municípios podem ter lei própria; na falta dela, os tribunais aceitam aplicar a lei federal.

## Princípios (art. 2º)
Legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência.

## Direitos do administrado
Ser tratado com respeito, conhecer a tramitação, ter vista e cópias, apresentar alegações e documentos antes da decisão e ter advogado, em regra facultativo. A Súmula Vinculante 5 diz que a falta de advogado em processo disciplinar não ofende a Constituição.

## Competência
É irrenunciável, mas pode ser delegada ou avocada. **Não podem ser delegados:** atos normativos, decisão de recursos e matérias de competência exclusiva.

## Impedimento e suspeição
- **Impedimento:** interesse direto, participação como perito ou testemunha, litígio com o interessado. O servidor deve comunicar.
- **Suspeição:** amizade íntima ou inimizade notória.

## Prazos
- Atos sem prazo específico: 5 dias.
- Decisão: até 30 dias após a instrução, prorrogáveis por mais 30.
- Recurso: 10 dias, salvo lei específica. Tramita por até três instâncias.
- Anulação de atos favoráveis: 5 anos, salvo má-fé.

## Recurso e revisão
- O recurso, em regra, **não** tem efeito suspensivo.
- No recurso, a situação do interessado pode piorar, desde que ele seja avisado para se manifestar.
- Na **revisão** de sanção, por fato novo, a pena **não** pode ser agravada.
- A Súmula Vinculante 21 proíbe exigir depósito prévio para recorrer.

> Recurso pode agravar; revisão não pode.`],
[/direitos (e garantias )?(fundamentais|individuais)|deveres individuais|artigo 5|remedios constitucionais|garantias constitucionais/, null, 'Direitos e garantias fundamentais', `Os direitos fundamentais estão no Título II da Constituição (arts. 5º a 17): direitos individuais e coletivos, direitos sociais, nacionalidade, direitos políticos e partidos políticos.

## Características
Históricos, universais, inalienáveis, imprescritíveis, irrenunciáveis e relativos: nenhum é absoluto, e os conflitos se resolvem por ponderação. As normas têm aplicação imediata (art. 5º, § 1º), e a lista não é fechada (§ 2º).

## Pontos do artigo 5º
- **Casa inviolável (XI):** entrada sem consentimento só em flagrante, desastre, para prestar socorro ou, **durante o dia**, por ordem judicial.
- **Sigilo das comunicações (XII):** interceptação telefônica só por ordem judicial, para investigação criminal ou instrução penal.
- **Reunião (XVI):** pacífica, sem armas, sem autorização, com aviso prévio.
- **Associação (XVII a XX):** dissolução compulsória exige decisão judicial definitiva.
- **Crimes inafiançáveis e imprescritíveis:** racismo e ação de grupos armados contra a ordem constitucional.
- **Crimes inafiançáveis e sem graça ou anistia:** tortura, tráfico, terrorismo e hediondos.
- **Prisão civil:** apenas do devedor de pensão alimentícia (Súmula Vinculante 25).
- **Proteção de dados pessoais (LXXIX):** incluída pela Emenda nº 115/2022.

## Remédios constitucionais
- **Habeas corpus:** liberdade de locomoção. Gratuito.
- **Habeas data:** conhecer ou corrigir dados próprios. Gratuito.
- **Mandado de segurança:** direito líquido e certo não amparado pelos dois anteriores. Prazo de 120 dias.
- **Mandado de injunção:** falta de norma que impede o exercício de direito.
- **Ação popular:** proposta por **cidadão** (eleitor) contra ato lesivo ao patrimônio público, à moralidade, ao ambiente ou ao patrimônio histórico.

## Tratados de direitos humanos
Aprovados em dois turnos, em cada Casa do Congresso, por três quintos: valem como emenda constitucional. Os demais têm valor acima das leis e abaixo da Constituição.

> Ordem judicial para entrar em casa só de dia. Flagrante, desastre e socorro valem a qualquer hora.`],
[/direitos sociais|nacionalidade|direitos politicos|partidos politicos/, null, 'Direitos sociais, nacionalidade e direitos políticos', `## Direitos sociais (arts. 6º a 11)
O artigo 6º lista educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância e assistência aos desamparados.

O artigo 7º trata dos trabalhadores urbanos e rurais: salário mínimo, décimo terceiro, FGTS, jornada de até 8 horas diárias e 40 semanais e dois dias de repouso semanal remunerado (Emenda nº 141/2026), férias com um terço, licença-maternidade, aviso prévio de no mínimo 30 dias. A prescrição trabalhista é de 5 anos, até o limite de 2 anos após o fim do contrato.

A sindicalização é livre, com um só sindicato por categoria na mesma base territorial, que não pode ser menor que um município.

## Nacionalidade (arts. 12 e 13)
- **Natos:** nascidos no Brasil, salvo filhos de estrangeiros a serviço de seu país; nascidos no exterior de pai ou mãe brasileiros, nas condições da Constituição.
- **Naturalizados:** originários de países de língua portuguesa, com um ano de residência ininterrupta e idoneidade moral; demais estrangeiros, com mais de 15 anos de residência, sem condenação penal e a pedido.
- **Cargos só de natos:** Presidente e Vice, presidentes da Câmara e do Senado, ministros do STF, carreira diplomática, oficiais das Forças Armadas e Ministro da Defesa.
- Brasileiro nato nunca é extraditado.

## Direitos políticos (arts. 14 a 16)
- **Voto obrigatório:** maiores de 18 anos. **Facultativo:** analfabetos, maiores de 70 e jovens de 16 e 17.
- **Não votam:** estrangeiros e conscritos.
- **Idade mínima para se eleger:** 35 (Presidente, Vice e senador), 30 (governador e vice), 21 (deputado, prefeito, vice e juiz de paz), 18 (vereador).
- Analfabetos votam, mas não podem ser eleitos.
- Lei que altera o processo eleitoral vigora na publicação, mas não se aplica à eleição que ocorra em até um ano.
- É **vedada a cassação** de direitos políticos; pode haver perda ou suspensão, nos casos do artigo 15.

> Plebiscito é consulta antes da lei; referendo, depois.`],
[/principios fundamentais|fundamentos da republica|constituicao federal|constituicao da republica|direito constitucional.*(conceito|nocoes)|aplicabilidade das normas|classificacao da(s)? constituic/, null, 'Constituição: princípios fundamentais e classificação', `## Princípios fundamentais (arts. 1º a 4º)
- **Fundamentos (art. 1º):** soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, pluralismo político.
- **Separação dos Poderes (art. 2º):** Legislativo, Executivo e Judiciário, independentes e harmônicos.
- **Objetivos (art. 3º):** construir uma sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e a marginalização e reduzir desigualdades; promover o bem de todos, sem preconceitos.
- **Relações internacionais (art. 4º):** independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, cooperação entre os povos e concessão de asilo político.

Forma de governo: república. Forma de Estado: federação. Sistema de governo: presidencialismo. Regime: democracia.

## Classificação da Constituição de 1988
Promulgada, escrita, dogmática, rígida, analítica, formal e dirigente.

## Eficácia das normas
- **Plena:** produz todos os efeitos desde logo.
- **Contida:** produz efeitos, mas a lei pode restringir. Exemplo: liberdade profissional (art. 5º, XIII).
- **Limitada:** depende de lei para produzir efeitos completos. Pode ser de organização ou programática.

## Emenda à Constituição (art. 60)
- Propostas por um terço da Câmara ou do Senado, pelo Presidente ou por mais da metade das Assembleias Legislativas.
- Aprovação em dois turnos em cada Casa, por três quintos dos votos.
- Não há sanção nem veto.
- **Cláusulas pétreas:** forma federativa; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias individuais.
- Não se emenda durante intervenção federal, estado de defesa ou estado de sítio.

> Fundamentos são o que a República já tem; objetivos começam com verbo e indicam o que ela busca.`],
[/organizacao (politico|do estado|dos? estados?)|federa(cao|tiva)|competencias? (da uniao|legislativa|constituciona|exclusiva|privativa|concorrente|comum)|repartic?ao de competencias|intervencao federal|entes federa/, null, 'Organização do Estado', `A República compreende a União, os estados, o Distrito Federal e os municípios, **todos autônomos** (art. 18). Só a República é soberana. Territórios integram a União.

## Repartição de competências
- **Exclusiva da União (art. 21):** administrativa e indelegável: emitir moeda, manter relações com outros países.
- **Privativa da União (art. 22):** legislativa. Lei complementar pode autorizar estados a legislar sobre pontos específicos. Exemplos: direito civil, penal, processual, do trabalho, trânsito, desapropriação.
- **Comum (art. 23):** administrativa, de todos os entes: cuidar da saúde, proteger o ambiente.
- **Concorrente (art. 24):** legislativa, da União, dos estados e do Distrito Federal: direito tributário, financeiro, educação, saúde. A União faz normas gerais, e os estados suplementam. Sem lei federal, o estado legisla por completo; lei federal posterior **suspende** a estadual no que for contrária.
- **Estados (art. 25):** competência residual: o que não lhes é proibido. Exemplo: gás canalizado.
- **Municípios (art. 30):** assuntos de interesse local e suplementar a legislação federal e a estadual.

## Criação de estados e municípios
- **Estados:** plebiscito da população interessada e lei complementar federal.
- **Municípios:** lei estadual, no período definido por lei complementar federal, com estudo de viabilidade e plebiscito.

## Vedações (art. 19)
Os entes não podem criar cultos ou religiões, recusar fé a documentos públicos nem criar distinções entre brasileiros.

## Intervenção
- **Federal (art. 34):** exceção à autonomia: manter a integridade nacional, repelir invasão, garantir os Poderes, reorganizar finanças, cumprir ordem judicial, assegurar princípios sensíveis.
- **Nos municípios (art. 35):** feita pelo estado: dívida não paga por dois anos, contas não prestadas, mínimo não aplicado em educação e saúde.
- Decretada pelo chefe do Executivo.

> Se a competência é de "legislar", olhe os artigos 22 e 24; se é de "fazer", os artigos 21 e 23.`],
[/poder (executivo|legislativo|judiciario)|organizacao dos poderes|processo legislativo|congresso nacional|presidente da republica|funcoes essenciais|ministerio publico|defensoria publica/, DC, 'Organização dos Poderes', `## Legislativo (arts. 44 a 75)
- Congresso: Câmara (representantes do povo, voto proporcional, mandato de 4 anos) e Senado (representantes dos estados, 3 por estado, voto majoritário, mandato de 8 anos).
- Competência exclusiva do Congresso (art. 49), privativa da Câmara (art. 51) e do Senado (art. 52): sem sanção do Presidente.
- **CPI:** requerida por um terço dos membros, para fato determinado e prazo certo. Pode quebrar sigilo bancário e fiscal; não pode determinar interceptação telefônica nem busca domiciliar.

## Processo legislativo (arts. 59 a 69)
Emendas, leis complementares (maioria absoluta), leis ordinárias (maioria simples), leis delegadas, medidas provisórias, decretos legislativos e resoluções.
- **Medida provisória:** relevância e urgência. Vale por 60 dias, prorrogáveis uma vez por mais 60. Não trata de direito penal, processual, nacionalidade ou direitos políticos.
- **Veto:** em 15 dias úteis, total ou parcial. O Congresso derruba por maioria absoluta. Silêncio equivale a sanção.

## Executivo (arts. 76 a 91)
- O Presidente é chefe de Estado e de governo, com mandato de 4 anos e uma reeleição seguida.
- **Crime comum:** julgado pelo STF. **Crime de responsabilidade:** pelo Senado. Nos dois casos, com autorização de dois terços da Câmara.
- Na falta do Presidente e do Vice, assumem: presidente da Câmara, do Senado e do STF.

## Judiciário (arts. 92 a 126)
- **STF:** 11 ministros, guarda da Constituição. **STJ:** no mínimo 33 ministros, uniformiza a lei federal.
- Garantias dos juízes: vitaliciedade, inamovibilidade e irredutibilidade de subsídio.
- **CNJ:** 15 membros, controle administrativo e disciplinar; não julga processos.

## Funções essenciais à Justiça
Ministério Público, Advocacia Pública, Advocacia e Defensoria Pública. O Ministério Público tem como princípios unidade, indivisibilidade e independência funcional.

> Lei complementar exige maioria absoluta e só é necessária quando a Constituição pede.`],
[/controle de constitucionalidade|inconstitucionalidade/, null, 'Controle de constitucionalidade', `É a verificação da compatibilidade das leis e atos normativos com a Constituição. Supõe Constituição rígida e superior às demais normas.

## Tipos de inconstitucionalidade
- **Formal:** vício no processo de criação ou na competência. **Material:** conteúdo contrário à Constituição.
- **Por ação** ou **por omissão**.

## Controle preventivo e repressivo
- **Preventivo:** antes da lei: comissões do Congresso, veto jurídico do Presidente.
- **Repressivo:** depois da lei, em regra pelo Judiciário. O Congresso pode sustar atos que exorbitem o poder regulamentar (art. 49, V).

## Controle difuso
- Qualquer juiz ou tribunal, em caso concreto.
- Efeito, em regra, entre as partes e retroativo.
- Chega ao STF por recurso extraordinário, com repercussão geral.
- O Senado pode suspender a execução da lei (art. 52, X).
- **Reserva de plenário (art. 97):** tribunais só declaram inconstitucionalidade por maioria absoluta do plenário ou do órgão especial. Súmula Vinculante 10.

## Controle concentrado no STF
- **ADI:** lei ou ato normativo federal ou estadual.
- **ADC:** confirma lei federal, quando há controvérsia judicial relevante.
- **ADO:** omissão em regulamentar a Constituição.
- **ADPF:** preceito fundamental; alcança lei municipal e lei anterior a 1988. Só cabe se não houver outro meio eficaz.

**Quem propõe (art. 103):** Presidente da República, mesas do Senado, da Câmara e das Assembleias, governadores, Procurador-Geral da República, Conselho Federal da OAB, partido político com representação no Congresso, confederação sindical ou entidade de classe nacional.

**Efeitos:** contra todos, vinculantes para o Judiciário e a administração, em regra retroativos. O STF pode modular por dois terços dos membros. A liminar em ADI, em regra, vale dali em diante.

> O efeito vinculante não alcança o Legislativo na função de legislar nem o próprio plenário do STF.`],
[/etica/, null, 'Ética no serviço público', `**Moral** é o conjunto de costumes e regras de um grupo, em certo tempo. **Ética** é a reflexão sobre esses valores e a conduta. **Cidadania** é o exercício de direitos e deveres na vida coletiva.

## Decreto nº 1.171/1994
Código de Ética do servidor público civil do Poder Executivo Federal. Ideias centrais:
- dignidade, decoro, zelo, eficácia e consciência dos princípios morais guiam o servidor, no cargo ou fora dele;
- não basta decidir entre o legal e o ilegal: é preciso decidir entre o honesto e o desonesto;
- a função pública se integra à vida particular do servidor;
- deixar o cidadão à espera em filas, sem motivo, é atitude contra a ética.

**Deveres:** ser pontual, tratar bem o usuário, comunicar atos contrários ao interesse público, manter limpo o local de trabalho, prestar contas.

**Vedações:** usar o cargo para obter favorecimento, prejudicar a reputação de colegas, receber presentes ou vantagens, retirar documentos sem autorização, apresentar-se embriagado, usar informação privilegiada.

**Comissão de ética:** a pena aplicada é a **censura**, com ciência do faltoso.

Para esse decreto, servidor é todo aquele que presta serviço ao Estado, mesmo temporário ou sem remuneração.

## Decreto nº 6.029/2007
Criou o Sistema de Gestão da Ética do Poder Executivo Federal, com a Comissão de Ética Pública, ligada ao Presidente da República.

## Conflito de interesses
A Lei nº 12.813/2013 trata de conflito entre interesse público e privado no Executivo federal, durante e depois do exercício do cargo.

Estados, municípios e órgãos podem ter código próprio: confira o que o edital cita.

> A comissão de ética aplica censura. Advertência, suspensão e demissão são sanções disciplinares, com processo próprio.`],
[/acesso a informacao|12\.?527|transparencia/, null, 'Lei de Acesso à Informação: Lei nº 12.527/2011', `A lei regula o direito previsto no artigo 5º, XXXIII, da Constituição. Vale para União, estados, Distrito Federal e municípios, todos os Poderes, Tribunais de Contas, Ministério Público, administração indireta e entidades privadas sem fins lucrativos que recebam recursos públicos, quanto a esses recursos.

## Diretrizes
Publicidade é a regra, sigilo é a exceção. Divulgação de interesse público independe de pedido.

- **Transparência ativa:** o órgão publica por iniciativa própria. O site oficial é obrigatório, com dispensa para municípios de até 10 mil habitantes, que ainda assim devem divulgar a execução orçamentária e financeira.
- **Transparência passiva:** resposta a pedido.

## Pedido
- Qualquer interessado pode pedir, com identificação e especificação. **Não se exige motivo.**
- Resposta imediata; se não for possível, até **20 dias**, prorrogáveis por mais **10**, com justificativa.
- Gratuito, salvo o custo de reprodução.
- Negativa: recurso em **10 dias**. A autoridade superior responde em 5.

## Sigilo e prazos
- **Ultrassecreta:** 25 anos, renovável uma vez.
- **Secreta:** 15 anos.
- **Reservada:** 5 anos.

Informações que possam pôr em risco a segurança do Presidente, do Vice e de seus familiares são reservadas até o fim do mandato. Não se nega acesso a informação necessária à tutela judicial de direitos fundamentais, nem sobre violação de direitos humanos por agentes públicos.

## Informações pessoais
Acesso restrito por até **100 anos**, independentemente de classificação, salvo consentimento ou hipóteses da lei.

## Responsabilidade
Recusar informação ou agir com má-fé é conduta ilícita e pode gerar, no mínimo, suspensão.

> Memorize 25, 15 e 5 anos. Só a ultrassecreta pode ser prorrogada.`],
[/protecao de dados|\blgpd\b|13\.?709/, null, 'LGPD: Lei nº 13.709/2018', `A Lei Geral de Proteção de Dados regula o tratamento de dados pessoais por pessoa natural ou jurídica, de direito público ou privado, em meio físico ou digital.

## Não se aplica
Uso particular e não econômico; fins jornalísticos, artísticos ou acadêmicos; segurança pública, defesa nacional e investigação penal.

## Conceitos
- **Dado pessoal:** relativo a pessoa natural identificada ou identificável.
- **Dado sensível:** origem racial ou étnica, religião, opinião política, filiação a sindicato, saúde, vida sexual, dado genético ou biométrico.
- **Dado anonimizado:** titular não identificável. Deixa de ser dado pessoal se a anonimização não puder ser revertida com esforços razoáveis.
- **Titular:** a pessoa a quem os dados se referem.
- **Controlador:** decide sobre o tratamento. **Operador:** trata em nome do controlador.
- **Encarregado:** canal entre controlador, titulares e ANPD.

## Princípios
Finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização e prestação de contas.

## Bases legais (art. 7º)
Consentimento é apenas uma das hipóteses. Outras: obrigação legal, políticas públicas, estudos por órgão de pesquisa, contrato, exercício de direitos em processo, proteção da vida, tutela da saúde, legítimo interesse e proteção do crédito.

O legítimo interesse **não** serve para dados sensíveis.

## Direitos do titular
Confirmar o tratamento, acessar, corrigir, anonimizar ou eliminar dados excessivos, portar, saber com quem foram compartilhados, revogar o consentimento e pedir revisão de decisão automatizada.

## Crianças
O tratamento deve atender ao melhor interesse. A lei prevê consentimento específico de um dos pais ou responsável.

## Sanções
Advertência, multa de até 2% do faturamento, limitada a R$ 50 milhões por infração, bloqueio e eliminação dos dados, suspensão e proibição da atividade. Órgãos públicos não recebem multa.

> A LGPD protege pessoas naturais. Dados de empresas não são dados pessoais.`],
[/orcament|\bppa\b|\bldo\b|\bloa\b|receitas? publicas?|despesas? publicas?|administracao financeira|creditos adicionais|responsabilidade fiscal|\blrf\b|\bafo\b/, null, 'Orçamento público e responsabilidade fiscal', `## Leis orçamentárias (art. 165 da Constituição)
Todas são de iniciativa do chefe do Executivo.
- **PPA (Plano Plurianual):** diretrizes, objetivos e metas para 4 anos. Começa no segundo ano do mandato e vai até o fim do primeiro ano do mandato seguinte.
- **LDO (Diretrizes Orçamentárias):** metas e prioridades para o ano seguinte e orientação da LOA. Traz os anexos de metas fiscais e de riscos fiscais.
- **LOA (Orçamento Anual):** estima receitas e fixa despesas. Reúne orçamento fiscal, da seguridade social e de investimento das estatais.

Prazos federais: PPA e LOA enviados até 31 de agosto; LDO até 15 de abril.

## Princípios
Unidade, universalidade, anualidade, exclusividade (só receita e despesa, salvo autorização para crédito suplementar e operação de crédito), orçamento bruto, especificação, não vinculação de impostos, equilíbrio, publicidade.

## Receita
- **Etapas:** previsão, lançamento, arrecadação e recolhimento.
- **Correntes:** impostos, contribuições, patrimonial, serviços. **De capital:** operações de crédito, venda de bens, amortização de empréstimos.

## Despesa
- **Estágios da execução:** **empenho, liquidação e pagamento**, nessa ordem (Lei nº 4.320/1964).
- Empenho: ordinário, estimativo ou global.
- **Restos a pagar:** empenhadas e não pagas até 31 de dezembro. Processados: já liquidados.
- **Correntes:** manutenção. **De capital:** investimento.

## Créditos adicionais
- **Suplementar:** reforça dotação existente. **Especial:** despesa sem dotação. Os dois exigem lei e recursos disponíveis.
- **Extraordinário:** despesa imprevisível e urgente. Aberto por medida provisória na União.

## Lei de Responsabilidade Fiscal (LC nº 101/2000)
- Limites de pessoal sobre a receita corrente líquida: União 50%, estados e municípios 60%.
- Limite prudencial: 95% do limite.
- Renúncia de receita e despesa continuada exigem estimativa de impacto e compensação.
- Relatório Resumido da Execução Orçamentária: a cada dois meses. Relatório de Gestão Fiscal: a cada quadrimestre.

> Lançamento é estágio da receita; liquidação, da despesa.`],
[/funcoes (administrativas|da administracao|de administracao)|processo (administrativo|organizacional).*(planej|organiz)|planejamento|teorias? (da|das|de) administracao|abordagens? da administracao|administracao geral|evolucao da administracao|\bswot\b|balanced scorecard|estrategic/, AD, 'Administração geral: funções e planejamento', `## Funções administrativas
- **Planejar:** definir objetivos e meios. **Organizar:** distribuir tarefas, autoridade e recursos. **Dirigir:** liderar, motivar e comunicar. **Controlar:** comparar resultado e plano, e corrigir.

## Principais teorias
- **Científica (Taylor):** ênfase na tarefa, tempos e movimentos.
- **Clássica (Fayol):** ênfase na estrutura; 14 princípios, como unidade de comando.
- **Relações humanas (Mayo):** ênfase nas pessoas e nos grupos informais.
- **Burocrática (Weber):** normas, hierarquia, impessoalidade, mérito.
- **Sistêmica:** a organização é um sistema aberto.
- **Contingencial:** não há modelo único; depende do ambiente e da tecnologia.

## Níveis de planejamento
- **Estratégico:** longo prazo, toda a organização, alta direção.
- **Tático:** médio prazo, por área ou departamento.
- **Operacional:** curto prazo, tarefas e procedimentos.

## Ferramentas
- **Missão:** razão de existir. **Visão:** onde quer chegar. **Valores:** princípios.
- **SWOT:** forças e fraquezas (ambiente interno, controlável); oportunidades e ameaças (externo).
- **Balanced Scorecard:** perspectivas financeira, clientes, processos internos e aprendizado e crescimento.
- **5 Forças de Porter:** rivalidade, novos entrantes, substitutos, poder dos clientes e dos fornecedores.
- **5W2H:** o quê, por quê, onde, quando, quem, como e quanto custa.
- **Metas SMART:** específicas, mensuráveis, atingíveis, relevantes e com prazo.

## Eficiência, eficácia e efetividade
- **Eficiência:** usar bem os recursos. **Eficácia:** atingir o objetivo. **Efetividade:** gerar impacto na realidade.

## Estruturas organizacionais
Linear, funcional, linha-staff, divisional, matricial (dupla subordinação) e em rede.

> Na SWOT, separe primeiro o que é interno do que é externo. Só depois decida se ajuda ou atrapalha.`],
[/modelos? (de|da|teoricos).*(administracao|gestao) publica|burocra|patrimonialis|gerencialis|governanca|governabilidade|accountability|reformas? administrativ|nova gestao publica|politicas publicas/, AD, 'Modelos de administração pública e governança', `## Três modelos
- **Patrimonialista:** o patrimônio público se confunde com o do governante. Nepotismo e troca de favores. Predominou até 1930.
- **Burocrático:** separa o público do privado, com normas, hierarquia, mérito e controle dos processos. No Brasil, marco no DASP (1938). Problema: excesso de regras e lentidão.
- **Gerencial:** foco no cidadão e no resultado, controle posterior, descentralização e autonomia com responsabilidade. Marcos: Decreto-Lei nº 200/1967, como antecipação, e Plano Diretor da Reforma do Aparelho do Estado (1995).

Um modelo não eliminou o outro: os três ainda convivem.

## Setores do Estado no Plano Diretor de 1995
- **Núcleo estratégico:** define leis e políticas.
- **Atividades exclusivas:** fiscalizar, regular, policiar.
- **Serviços não exclusivos:** saúde, educação, cultura.
- **Produção para o mercado:** empresas.

## Fases da nova gestão pública
- **Gerencialismo puro:** cortar custos; o cidadão é contribuinte.
- **Consumerismo:** qualidade; o cidadão é cliente.
- **Serviço orientado ao público:** equidade e participação; é cidadão.

## Governabilidade, governança e accountability
- **Governabilidade:** condições políticas e legitimidade para governar.
- **Governança:** capacidade de decidir e executar, com liderança, estratégia e controle.
- **Accountability:** prestar contas e responder pelos atos. **Horizontal:** entre Poderes e órgãos. **Vertical:** eleições. **Societal:** imprensa e sociedade.

O Decreto nº 9.203/2017 trata da governança federal: capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e transparência.

## Ciclo das políticas públicas
Formação da agenda, formulação, tomada de decisão, implementação, avaliação.

> Governabilidade é ter apoio para governar; governança é ter capacidade de executar.`],
[/gestao (estrategica )?de pessoas|recursos humanos|motivacao|lideranca|recrutamento|selecao de pess|desempenho|treinamento|(cultura|clima) (e clima )?organizaciona|comportamento organizacional|gestao (por|de) competencias|equipes/, AD, 'Gestão de pessoas', `## Processos
Agregar (recrutar e selecionar), aplicar (desenhar cargos e avaliar), recompensar, desenvolver, manter e monitorar pessoas.

## Recrutamento e seleção
- **Interno:** rápido, barato e motivador, mas pode limitar ideias novas. **Externo:** traz ideias novas, com custo e tempo maiores. **Misto:** combina os dois.
- **Seleção:** escolhe entre os recrutados: entrevista, provas, testes, dinâmicas. No setor público, a regra é o concurso.

## Motivação
- **Maslow:** necessidades em níveis: fisiológicas, segurança, sociais, estima e autorrealização.
- **Herzberg:** fatores **higiênicos** (salário, condições, chefia) evitam insatisfação; fatores **motivacionais** (reconhecimento, realização, responsabilidade) geram satisfação.
- **McGregor:** Teoria X (pessoas evitam o trabalho) e Teoria Y (pessoas gostam de responsabilidade).
- **McClelland:** realização, afiliação e poder.
- **Vroom:** expectativa, instrumentalidade e valência.
- **Adams:** equidade: a pessoa compara o que dá e o que recebe com os outros.

## Liderança
- **Estilos:** autocrático, democrático e liberal.
- **Situacional (Hersey e Blanchard):** determinar, persuadir, compartilhar e delegar, conforme a maturidade da equipe.
- **Transacional:** troca por resultado. **Transformacional:** inspira e muda valores.

## Avaliação de desempenho
- **Métodos:** escala gráfica, escolha forçada, incidentes críticos, 360 graus, por objetivos.
- **Erros:** efeito halo (uma característica contamina o resto), tendência central, leniência, severidade, recenticidade.

## Competências
Conhecimento (saber), habilidade (saber fazer) e atitude (querer fazer).

## Treinamento
Levantar necessidades, planejar, executar e avaliar. Kirkpatrick propõe quatro níveis: reação, aprendizagem, comportamento e resultados.

## Cultura e clima
**Cultura** são valores e crenças, estável. **Clima** é a percepção do ambiente em um momento, mais fácil de mudar.

> Para Herzberg, aumentar o salário evita insatisfação, mas não motiva.`],
[/gestao (de|por) processos|mapeamento de processos|gestao (de|por) projetos|pmbok|gestao (da|de|pela) qualidade|\bpdca\b|excelencia|indicadores/, null, 'Processos, projetos e qualidade', `## Processo e projeto
- **Processo:** sequência de atividades **contínua e repetida**, que transforma entradas em saídas.
- **Projeto:** esforço **temporário**, com início e fim, para criar produto ou serviço **único**.

## Gestão de processos
- **Tipos:** finalísticos (entregam valor ao cidadão), de apoio e gerenciais.
- **Hierarquia:** macroprocesso, processo, subprocesso, atividade e tarefa.
- **Mapeamento:** desenha a situação atual ("as is") e a futura ("to be"). O fluxograma usa losango para decisão, retângulo para atividade e formas arredondadas para início e fim. A notação BPMN é a mais usada.
- **Melhoria contínua (kaizen)** é gradual; **reengenharia** é mudança radical.

## Ciclo PDCA
Planejar, executar (do), verificar (check) e agir para corrigir ou padronizar (act).

## Ferramentas da qualidade
- **Diagrama de Ishikawa (espinha de peixe):** causa e efeito.
- **Pareto:** poucas causas geram a maior parte dos problemas (80/20).
- **Histograma, folha de verificação, carta de controle, diagrama de dispersão e fluxograma.**
- **Matriz GUT:** prioriza por gravidade, urgência e tendência.
- **5S:** utilização, organização, limpeza, padronização e disciplina.

## Gestão de projetos
- Grupos tradicionais: iniciação, planejamento, execução, monitoramento e controle, encerramento.
- **Escopo, prazo e custo** formam a restrição clássica; mudar um afeta os outros.
- **EAP:** decompõe o escopo em pacotes de trabalho.
- **Caminho crítico:** sequência mais longa, que define a duração; atraso nele atrasa o projeto.
- **Métodos ágeis:** Scrum, com dono do produto, scrum master e time, em ciclos curtos chamados sprints. Kanban usa quadro visual e limita o trabalho em andamento.

## Escritório de projetos
O PMO padroniza práticas e apoia, controla ou dirige projetos.

> Tem fim e resultado único: projeto. Repete-se: processo.`],
[/arquiv|protocolo|gestao (de|e) documentos|gestao documental|temporalidade/, null, 'Arquivologia', `**Arquivo** é o conjunto de documentos produzidos ou recebidos por uma instituição ou pessoa no exercício de suas atividades, qualquer que seja o suporte. A lei de referência é a nº 8.159/1991.

Arquivo, biblioteca e museu são diferentes: no arquivo, os documentos se acumulam de forma natural e têm relação entre si; na biblioteca, são reunidos por compra ou doação.

## Princípios
- **Proveniência ou respeito aos fundos:** não misturar documentos de instituições diferentes.
- **Ordem original:** manter a organização dada por quem produziu.
- **Organicidade:** o arquivo reflete a estrutura e as funções da instituição.
- **Unicidade, indivisibilidade e cumulatividade.**

## Teoria das três idades
- **Corrente:** uso frequente, perto do setor. Valor primário.
- **Intermediária:** pouco uso, aguarda prazo. Valor primário, com acesso do órgão produtor.
- **Permanente:** guarda definitiva, valor secundário (probatório ou informativo). Não pode ser eliminado nem vendido.

A passagem da corrente para a intermediária é **transferência**; para a permanente, **recolhimento**.

## Instrumentos
- **Plano de classificação:** organiza por função e atividade.
- **Tabela de temporalidade:** define prazos de guarda e destinação final, eliminação ou guarda permanente. É aprovada por autoridade competente.

## Protocolo
Recebimento, registro, classificação, distribuição, controle da tramitação e expedição.

## Métodos de arquivamento
- **Alfabético:** pelo sobrenome: SILVA, João. Sobrenomes compostos e com grau de parentesco têm regras: "Júnior" acompanha o sobrenome anterior.
- **Numérico:** simples, cronológico ou dígito-terminal. É **indireto**, pois exige índice.
- **Geográfico** e **por assunto (ideográfico).**

## Conservação
Evitar luz direta, umidade, poeira, clipes metálicos e fita adesiva. Digitalizar não autoriza, sozinho, eliminar o original permanente.

> Transferência leva à intermediária; recolhimento, à permanente. A inversão dos termos é erro frequente em provas.`],
[/seguranca (da informacao|na internet|digital|cibernetica)|virus|malware|phishing|backup|certificad|criptografia|firewall/, null, 'Segurança da informação', `## Princípios
- **Confidencialidade:** só quem tem permissão acessa.
- **Integridade:** a informação não foi alterada sem autorização.
- **Disponibilidade:** está acessível quando necessária.
- **Autenticidade:** a origem é verdadeira. **Não repúdio:** o autor não pode negar a autoria.

## Códigos maliciosos
- **Vírus:** precisa de arquivo hospedeiro e de execução para se espalhar.
- **Worm:** propaga-se sozinho pela rede.
- **Trojan (cavalo de Troia):** finge ser programa útil.
- **Ransomware:** bloqueia ou cifra dados e pede resgate.
- **Spyware:** espiona. **Keylogger** registra teclas; **screenlogger**, a tela.
- **Bot e botnet:** controle remoto de máquinas. **Backdoor:** porta de retorno do invasor. **Rootkit:** esconde a invasão.

## Golpes
- **Phishing:** mensagem falsa que tenta obter dados. **Pharming:** desvia para site falso, mesmo com endereço correto.
- **Engenharia social:** manipula pessoas.
- **DDoS:** ataque distribuído que derruba o serviço.

## Proteção
- **Antivírus** e atualização de programas.
- **Firewall:** filtra o tráfego de rede; não substitui antivírus.
- **Autenticação em dois fatores:** algo que você sabe, tem ou é.
- **VPN:** túnel cifrado sobre rede pública.
- **HTTPS:** conexão cifrada; não garante que o site seja honesto.

## Criptografia
- **Simétrica:** a mesma chave cifra e decifra. Rápida.
- **Assimétrica:** par de chaves, pública e privada.
- **Assinatura digital:** feita com a chave **privada** do autor e verificada com a **pública**. Garante autenticidade, integridade e não repúdio, mas não sigilo.
- **Certificado digital:** liga uma chave pública a uma pessoa. No Brasil, ICP-Brasil.

## Backup
- **Completo:** copia tudo. **Incremental:** o que mudou desde o último backup de qualquer tipo. **Diferencial:** o que mudou desde o último completo.
- Para restaurar: com incremental, o completo e todos os incrementais; com diferencial, o completo e o último diferencial.

> Sigilo: cifra-se com a chave pública do destinatário. Assinatura: com a chave privada do remetente.`],
[/hardware|software|conceitos basicos de informatica|sistema operacional|windows|linux|nocoes de informatica|componentes de um computador|gerenciamento de arquivos|organizacao.*arquivos/, IN, 'Computador, sistema operacional e arquivos', `## Hardware
- **Processador (CPU):** executa instruções.
- **Memória RAM:** rápida e volátil: perde o conteúdo ao desligar. **ROM:** não volátil, guarda a inicialização. **Cache:** muito rápida, entre a CPU e a RAM.
- **Armazenamento:** HD (magnético) e SSD (eletrônico, mais rápido, sem partes móveis).
- **Entrada:** teclado, mouse, scanner. **Saída:** monitor, impressora comum. **Entrada e saída:** tela sensível ao toque, multifuncional, pen drive.

## Unidades
1 byte = 8 bits. Na sequência: KB, MB, GB, TB, PB, cada uma cerca de mil vezes maior (1.024, na contagem binária).

## Software
- **Básico:** sistema operacional, drivers. **Aplicativo:** editor de texto, navegador. **Utilitário:** antivírus, compactador.
- **Livre:** liberdade de usar, estudar, modificar e distribuir. Não significa, obrigatoriamente, gratuito.

## Windows: atalhos frequentes
- **Ctrl + C, X, V:** copiar, recortar, colar. **Ctrl + Z:** desfazer.
- **Alt + Tab:** alternar janelas. **Windows + E:** Explorador de Arquivos.
- **Windows + L:** bloquear. **Windows + D:** mostrar a área de trabalho.
- **Ctrl + Shift + Esc:** Gerenciador de Tarefas.
- **Delete:** envia para a Lixeira. **Shift + Delete:** apaga sem passar pela Lixeira.

## Arquivos
- Nomes não aceitam \\ / : * ? " < > |
- Arrastar para a **mesma** unidade move; para unidade **diferente**, copia. Ctrl força a cópia; Shift força mover.
- Extensões: .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .odt, .ods e .odp (LibreOffice), .pdf, .zip.

## Linux
Sistema livre, que diferencia maiúsculas de minúsculas. Comandos: ls (listar), cd (mudar de pasta), cp (copiar), mv (mover ou renomear), rm (remover), mkdir (criar pasta), chmod (permissões). O administrador é o root.

> Arquivo apagado de pen drive ou de pasta de rede não vai para a Lixeira do Windows, em regra.`],
[/internet|intranet|navegador|correio eletronico|e mail|redes? de computadores|computacao em nuvem|cloud|busca e pesquisa|redes sociais|ferramentas? (colaborativ|de busca)/, IN, 'Internet, e-mail e computação em nuvem', `## Redes
- **LAN:** local. **MAN:** metropolitana. **WAN:** de longa distância. **WLAN:** local sem fio.
- **Internet:** rede mundial. **Intranet:** rede interna com as mesmas tecnologias da internet. **Extranet:** acesso externo controlado à intranet.
- **Roteador** liga redes diferentes; **switch** liga equipamentos na mesma rede; **modem** converte o sinal.

## Protocolos
- **TCP/IP:** base da internet. **IP:** endereçamento; IPv4 tem 32 bits, IPv6 tem 128.
- **HTTP e HTTPS:** páginas; o segundo é cifrado. **FTP:** arquivos.
- **DNS:** traduz nome em endereço IP. **DHCP:** distribui endereços IP.
- **SMTP:** envia e-mail. **IMAP:** lê mantendo no servidor. **POP3:** baixa para o computador.

## Endereço
Em https://www.gov.br/pt-br: protocolo, domínio e caminho. O domínio .br indica Brasil; .gov, governo; .edu, ensino superior; .org, organizações.

## Navegadores
Chrome, Firefox, Edge, Safari.
- **Cookies:** pequenos arquivos com preferências e sessão. **Cache:** cópias locais para carregar mais rápido.
- **Navegação anônima:** não guarda histórico no aparelho, mas não esconde o acesso do provedor nem do site.
- Atalhos: Ctrl + T (nova aba), Ctrl + Shift + T (reabrir aba), Ctrl + H (histórico), Ctrl + D (favoritos), F5 (atualizar).

## Busca no Google
Aspas procuram a frase exata; o sinal de menos exclui; **site:** limita a um site; **filetype:** limita ao tipo de arquivo.

## E-mail
**Para:** destinatário principal. **Cc:** cópia visível. **Cco:** cópia oculta dos demais. "Responder a todos" não alcança quem estava em Cco nas mensagens dos outros.

## Computação em nuvem
- **IaaS:** infraestrutura. **PaaS:** plataforma para desenvolver. **SaaS:** programa pronto, como e-mail pela web.
- **Implantação:** pública, privada, comunitária e híbrida.
- Características: autosserviço, acesso pela rede, recursos compartilhados, elasticidade e serviço medido.

> SMTP envia; POP3 e IMAP recebem.`],
[/planilhas?|\bexcel\b|\bcalc\b|editores? de texto|\bword\b|\bwriter\b|libreoffice|microsoft office|pacote office|apresentacoes|powerpoint/, null, 'Editores de texto e planilhas', `## Planilhas: fórmulas
Toda fórmula começa com **=**. Ordem: parênteses, potência (^), multiplicação e divisão, soma e subtração.
- **Dois-pontos** indicam intervalo: A1:A5 são cinco células. **Ponto e vírgula** separa: A1;A5 são duas.

## Funções mais cobradas
- **SOMA(A1:A5)**, **MÉDIA**, **MÁXIMO**, **MÍNIMO**.
- **MAIOR(A1:A9;2):** segundo maior valor. **MENOR** funciona do mesmo modo.
- **SE(condição; valor se verdadeiro; valor se falso)**. Exemplo: =SE(B2>=60;"Aprovado";"Reprovado").
- **CONT.SE(intervalo; critério):** conta as células que atendem ao critério.
- **SOMASE(intervalo; critério; intervalo_soma):** soma com critério.
- **CONT.NÚM:** conta números. **CONT.VALORES:** conta células não vazias.
- **PROCV(valor; tabela; coluna; FALSO):** procura na primeira coluna e devolve o valor da coluna indicada.

## Referências
- **Relativa (A1):** muda ao copiar. **Absoluta ($A$1):** não muda. **Mista ($A1 ou A$1):** trava só a coluna ou só a linha.
- Se C1 tem =A1+$B$1 e é copiada para C2, vira =A2+$B$1.

## Erros
- **#DIV/0!:** divisão por zero. **#REF!:** referência inválida. **#NOME?:** nome não reconhecido. **#VALOR!:** tipo errado. **#N/D:** não encontrado. **####:** coluna estreita.

## Editor de texto
- **Ctrl + N, I, S** (Word em português): negrito, itálico, sublinhado. **Ctrl + B:** salvar. **Ctrl + T:** selecionar tudo. **Ctrl + L:** localizar.
- No LibreOffice Writer em português: Ctrl + B (negrito), Ctrl + S (salvar), Ctrl + A (selecionar tudo).
- **Quebra de seção** permite formatação diferente no mesmo documento, como páginas em retrato e paisagem.
- **Estilos** padronizam títulos e permitem gerar o sumário automático.
- **Controlar alterações** registra as mudanças para aceitar ou rejeitar.
- **Mala direta:** cria documentos personalizados a partir de uma lista.

## Apresentações
F5 inicia do primeiro slide; Shift + F5, do slide atual. **Transição** é o efeito entre slides; **animação**, o efeito nos objetos. O **slide mestre** define o padrão visual.

> Ao copiar fórmulas, mude só o que não tem cifrão. É a questão mais comum de planilhas.`],
[/direitos humanos/, null, 'Direitos humanos', `São direitos que todas as pessoas têm pela condição humana. Quando a ordem interna os reconhece, costumam ser chamados de **direitos fundamentais**.

## Características
Universalidade, indivisibilidade, interdependência, historicidade, inalienabilidade, irrenunciabilidade, imprescritibilidade e vedação de retrocesso.

## Dimensões ou gerações
- **Primeira:** liberdades civis e políticas. O Estado deve se abster.
- **Segunda:** direitos sociais, econômicos e culturais. O Estado deve agir.
- **Terceira:** direitos coletivos e difusos: paz, ambiente, desenvolvimento.
- Parte da doutrina aponta outras, ligadas à democracia, à informação e à biotecnologia.

## Declaração Universal dos Direitos Humanos (1948)
Aprovada pela Assembleia Geral da ONU em 10 de dezembro de 1948, como resolução. Tem 30 artigos e reúne direitos civis, políticos, econômicos, sociais e culturais. Com os dois Pactos de 1966, sobre direitos civis e políticos e sobre direitos econômicos, sociais e culturais, forma a Carta Internacional dos Direitos Humanos.

## Sistema interamericano
- **Convenção Americana (Pacto de São José da Costa Rica, 1969):** ratificada pelo Brasil em 1992.
- **Comissão Interamericana:** recebe petições de qualquer pessoa ou grupo.
- **Corte Interamericana:** julga casos enviados pela Comissão ou pelos Estados. O Brasil reconheceu sua competência em 1998.
- É preciso, em regra, esgotar os recursos internos.

## Tratados no Brasil
- Aprovados pelo rito do artigo 5º, § 3º, da Constituição: equivalem a emenda. Exemplos: Convenção sobre os Direitos das Pessoas com Deficiência, seu protocolo, e o Tratado de Marraqueche.
- Sem esse rito: posição **supralegal**, segundo o STF.

## Grupos em situação de vulnerabilidade
Há leis próprias: Estatuto da Criança e do Adolescente (Lei nº 8.069/1990), da Pessoa Idosa (nº 10.741/2003), da Igualdade Racial (nº 12.288/2010), Lei Maria da Penha (nº 11.340/2006) e Lei Brasileira de Inclusão (nº 13.146/2015).

> Só a pessoa, o grupo ou a organização chega à Comissão. À Corte, chegam apenas a Comissão e os Estados.`],
[/sistema unico de saude|\bsus\b|saude publica|8\.?080|8\.?142/, null, 'Sistema Único de Saúde', `A saúde é direito de todos e dever do Estado (Constituição, art. 196). O SUS é organizado pelas Leis nº 8.080/1990 e nº 8.142/1990. A iniciativa privada participa de forma complementar, com preferência para entidades filantrópicas e sem fins lucrativos.

## Princípios doutrinários
- **Universalidade:** acesso para todos.
- **Equidade:** mais a quem precisa mais.
- **Integralidade:** promoção, prevenção, tratamento e reabilitação.

## Princípios organizativos
- **Descentralização**, com direção única em cada esfera de governo e ênfase nos municípios.
- **Regionalização e hierarquização** da rede.
- **Participação da comunidade.**

## Direção única
Ministério da Saúde na União; secretarias nos estados, no Distrito Federal e nos municípios.

## Participação social (Lei nº 8.142/1990)
- **Conferência de Saúde:** a cada 4 anos, avalia e propõe diretrizes.
- **Conselho de Saúde:** permanente e deliberativo. Usuários têm metade das vagas (paridade).
- Para receber recursos, o município precisa de fundo de saúde, conselho, plano de saúde, relatório de gestão, contrapartida e plano de carreira.

## Pactuação
- **Comissão Intergestores Tripartite:** União, estados e municípios. **Bipartite:** estado e municípios.
- O Decreto nº 7.508/2011 regulamenta a Lei nº 8.080 e trata das regiões de saúde, da Rename e da Renases.

## Níveis de atenção
- **Primária:** porta de entrada preferencial, com a Estratégia Saúde da Família.
- **Secundária:** especialidades. **Terciária:** alta complexidade.

## Financiamento
Recursos da seguridade social das três esferas. A Lei Complementar nº 141/2012 fixa mínimos: estados, 12%, e municípios, 15% da receita de impostos e transferências.

## Vigilância
Sanitária, epidemiológica, ambiental e saúde do trabalhador.

> Conferência acontece a cada quatro anos; conselho é permanente. Igualdade é tratar a todos sem privilégio; equidade é considerar as diferenças.`]
  ];
})();
