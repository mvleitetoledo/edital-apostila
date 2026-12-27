// Textos de estudo escritos para este aplicativo, parte 4: saúde, educação, assistência social, psicologia, contabilidade e áreas técnicas. Mesmo formato de textos.js.
(() => {
  const SA = /saude|enferm|medic|odont|farm|fisio|nutri|psico|especif|biolog|sus\b/, PS = /psico|especif|saude/, SS = /social|especif|assist/, CT = /contab|audit|financ|orcam|especif|custos/, ED = /pedag|educ|didat|profess|especif|ensino|legisl/;
  TEXTOS.push(
[/enfermagem|sinais vitais|administracao de medicamentos|curativos?|processo de enfermagem|consulta de enfermagem|7\.?498|cofen/, SA, 'Fundamentos de enfermagem', `## Processo de Enfermagem (Resolução Cofen nº 736/2024)
Cinco etapas inter-relacionadas: **avaliação, diagnóstico, planejamento, implementação e evolução**. Diagnóstico e prescrição de enfermagem são privativos do enfermeiro.

## Exercício profissional (Lei nº 7.498/1986)
- **Enfermeiro, privativo:** direção do serviço, planejamento da assistência, consulta e prescrição de enfermagem, cuidados diretos a pacientes graves e cuidados de maior complexidade.
- **Técnico:** assistência de nível médio, sob supervisão.
- **Auxiliar:** ações simples e repetitivas, sob supervisão.
- Técnicos e auxiliares só atuam sob orientação e supervisão do enfermeiro.

## Sinais vitais do adulto em repouso
- Temperatura axilar: cerca de 36 a 37,2 °C.
- Pulso: 60 a 100 batimentos por minuto.
- Respiração: 12 a 20 movimentos por minuto.
- Pressão: os limites variam conforme a diretriz. Valores iguais ou acima de 140 por 90 mmHg, em medidas repetidas no consultório, indicam hipertensão.
- Saturação de oxigênio: em geral, 95% ou mais.

Termos: taquicardia e bradicardia (pulso), taquipneia e bradipneia (respiração), dispneia (dificuldade), febre e hipotermia.

## Administração de medicamentos
Certos básicos: paciente, medicamento, dose, via, hora, registro, orientação, forma e resposta.
- **Intradérmica:** até 0,5 mL, ângulo de 10 a 15°.
- **Subcutânea:** até cerca de 1 mL, ângulo de 45 ou 90°.
- **Intramuscular:** ângulo de 90°, volume conforme o músculo.
- **Intravenosa:** efeito imediato.

**Gotejamento:** gotas por minuto = volume (mL) ÷ (horas × 3). Microgotas = volume ÷ horas. Exemplo: 1.500 mL em 12 horas = 1.500 ÷ 36, cerca de 42 gotas por minuto.

## Feridas e lesão por pressão
- **Estágio 1:** pele íntegra com eritema que não embranquece.
- **Estágio 2:** perda parcial da pele.
- **Estágio 3:** perda total, com gordura visível.
- **Estágio 4:** exposição de músculo, tendão ou osso.
- **Não classificável:** coberta por tecido morto.

Prevenção: mudança de decúbito, pele limpa e hidratada, superfície de apoio e nutrição.

> Curativo se faz da área menos contaminada para a mais contaminada.`],
[/biosseguranca|infeccao (hospitalar|relacionada)|precauc(ao|oes)|esterilizacao|desinfeccao|lavagem das maos|higienizacao das maos|\bnr ?32\b|central de material|risco biologico|residuos (de|dos) servicos de saude/, null, 'Biossegurança e controle de infecção', `Biossegurança reúne ações para prevenir, controlar ou eliminar riscos à saúde das pessoas, dos animais e do ambiente.

## Higienização das mãos: cinco momentos
1. Antes de tocar o paciente.
2. Antes de procedimento limpo ou asséptico.
3. Após risco de exposição a fluidos corporais.
4. Após tocar o paciente.
5. Após tocar superfícies próximas ao paciente.

Mãos visivelmente sujas pedem água e sabão. Nos demais casos, o álcool a 70% é adequado. Luva não substitui a higienização.

## Precauções
- **Padrão:** para **todos** os pacientes. Luvas, avental, máscara e óculos conforme o risco.
- **Contato:** luvas e avental. Bactérias multirresistentes, escabiose.
- **Gotículas:** máscara cirúrgica. Meningite meningocócica, coqueluche, influenza.
- **Aerossóis:** respirador N95 ou PFF2 e quarto privativo com pressão negativa, se possível. Tuberculose, sarampo, varicela.

## Processamento de artigos (Spaulding)
- **Críticos:** penetram tecidos estéreis. **Esterilização.**
- **Semicríticos:** tocam mucosa ou pele não íntegra. Desinfecção de **alto nível**, no mínimo.
- **Não críticos:** tocam pele íntegra. Limpeza ou desinfecção de baixo nível.

A **limpeza** vem sempre antes. **Assepsia** evita a entrada de germes; **antissepsia** reduz germes em tecido vivo; **desinfecção** elimina a maioria em objetos, sem garantir a morte dos esporos; **esterilização** elimina todas as formas, inclusive esporos.

## Resíduos de serviços de saúde (RDC Anvisa nº 222/2018)
- **Grupo A:** infectantes. **B:** químicos. **C:** radioativos. **D:** comuns. **E:** perfurocortantes, em recipiente rígido.
O recipiente de perfurocortantes é trocado ao atingir 3/4 da capacidade.

## Acidente com material biológico
Lavar com água e sabão (pele) ou água ou soro (mucosa), sem espremer. Comunicar, avaliar a fonte e iniciar a profilaxia para HIV o quanto antes, em até **72 horas**.

## NR-32
Proíbe reencapar agulhas, comer no posto de trabalho e usar adornos. Exige vacinação gratuita contra tétano, difteria e hepatite B.

> Tuberculose é aerossol; meningite meningocócica é gotícula. Essa troca é recorrente.`],
[/epidemiolog|vigilancia (em saude|sanitaria|epidemiologica)|notificacao compulsoria|indicadores de saude|doencas? (transmissive|infecc|infecto)|\bdengue\b|tuberculose|arbovirose|hanseniase/, null, 'Epidemiologia e vigilância em saúde', `**Epidemiologia** estuda a distribuição e os determinantes das doenças e eventos de saúde nas populações, para orientar a prevenção e o controle.

## Indicadores
- **Incidência:** casos **novos** em um período. Mede o risco de adoecer.
- **Prevalência:** casos **existentes**, novos e antigos. Aumenta com a duração da doença.
- **Mortalidade:** mortes na população total.
- **Letalidade:** mortes entre os doentes. Mede a gravidade.
- **Mortalidade infantil:** óbitos de menores de 1 ano por mil nascidos vivos. Neonatal precoce: 0 a 6 dias; tardia: 7 a 27; pós-neonatal: 28 a 364.

## Ocorrência
- **Endemia:** presença constante e esperada em uma região.
- **Surto:** aumento localizado.
- **Epidemia:** acima do esperado, em uma ou mais regiões.
- **Pandemia:** vários países ou continentes.

## Níveis de prevenção
- **Primária:** antes da doença. Vacina, educação em saúde.
- **Secundária:** diagnóstico precoce e tratamento. Rastreamento.
- **Terciária:** reabilitação.
- **Quaternária:** evitar excesso de intervenção.

## Vigilâncias
- **Epidemiológica:** conhecer e prevenir mudanças nos fatores que determinam a saúde.
- **Sanitária:** eliminar ou reduzir riscos de produtos, ambientes e serviços. A Anvisa coordena o sistema nacional.
- **Ambiental** e **saúde do trabalhador.**

## Notificação compulsória
Obrigatória para profissionais e responsáveis por serviços de saúde, públicos e privados. A **imediata** é feita em até **24 horas**. Basta a **suspeita**. O sistema mais usado é o Sinan.

## Tipos de estudo
Transversal (um momento), caso-controle (parte da doença e olha o passado), coorte (parte da exposição e acompanha) e ensaio clínico (experimental).

## Doenças muito cobradas
- **Dengue:** Aedes aegypti. Sinais de alarme: dor abdominal intensa, vômitos persistentes, sangramento de mucosa, queda de pressão ao levantar. Evitar ácido acetilsalicílico e anti-inflamatórios.
- **Tuberculose:** tosse por 3 semanas ou mais. Esquema básico de 6 meses.
- **Hanseníase:** mancha com perda de sensibilidade.

> Doença crônica pode ter baixa incidência e alta prevalência, porque os casos se acumulam.`],
[/imunizac|vacina|calendario (nacional )?de vacinacao|rede de frio|\bpni\b/, null, 'Imunização', `O **Programa Nacional de Imunizações (PNI)**, criado em 1973, define o calendário e organiza a vacinação no Brasil.

## Tipos de imunidade
- **Ativa natural:** após a doença. **Ativa artificial:** vacina.
- **Passiva natural:** anticorpos da mãe, por placenta e leite. **Passiva artificial:** soro e imunoglobulina.

A ativa demora mais e dura mais. A passiva age logo e dura pouco.

## Tipos de vacina
- **Vivas atenuadas:** BCG, rotavírus, febre amarela, tríplice viral, varicela, dengue. Em regra, contraindicadas para gestantes e imunossuprimidos.
- **Inativadas ou de fragmentos:** penta, hepatite B, poliomielite inativada, influenza, HPV, pneumocócicas, meningocócicas.

## Vias comuns
- BCG: intradérmica, no braço direito.
- Rotavírus: oral.
- Febre amarela, tríplice viral e varicela: subcutânea, em geral.
- Hepatite B e penta: intramuscular.

## Conservação: rede de frio
Na sala de vacina, entre **+2 °C e +8 °C**, com ideal de +5 °C. Registrar a temperatura no início e no fim do dia de trabalho. Vacinas com alumínio não podem congelar. Não usar a porta do equipamento nem guardar alimentos junto.

## Contraindicações verdadeiras
Reação alérgica grave a dose anterior ou a componente da vacina. Febre alta e doença aguda grave são motivos de **adiamento**.

**Não são contraindicações:** resfriado sem febre, uso de antibiótico na maioria dos casos, desnutrição, prematuridade (com ressalvas, como o peso para a BCG) e amamentação, em regra.

## Regras práticas
- Dose atrasada não reinicia o esquema: continua de onde parou.
- Vacinas podem ser aplicadas no mesmo dia, em locais diferentes, salvo exceções do calendário.
- Eventos adversos graves devem ser notificados.

> O calendário é atualizado com frequência. Confira doses e idades na versão vigente do Ministério da Saúde.`],
[/atencao (basica|primaria)|\bpnab\b|(estrategia|programa) (de )?saude da familia|\besf\b|agente comunitario|territorializacao|visita domiciliar|equipe (de saude|multiprofissional)|humanizacao|politica nacional de (saude|humaniz|atencao)|redes? de atencao/, null, 'Atenção Primária à Saúde', `A Atenção Primária é a **porta de entrada preferencial**, coordenadora do cuidado e ordenadora das redes do SUS. Resolve a maior parte dos problemas de saúde da população.

## Atributos (Barbara Starfield)
- **Essenciais:** primeiro contato, longitudinalidade (vínculo ao longo do tempo), integralidade e coordenação.
- **Derivados:** orientação familiar, orientação comunitária e competência cultural.

## Política Nacional de Atenção Básica (PNAB 2017)
- **Princípios:** universalidade, equidade e integralidade.
- **Diretrizes:** regionalização e hierarquização, territorialização, população adscrita, cuidado centrado na pessoa, resolutividade, longitudinalidade, coordenação do cuidado, ordenação da rede e participação da comunidade.

## Equipe de Saúde da Família
Mínimo: médico, enfermeiro, auxiliar ou técnico de enfermagem e **agente comunitário de saúde (ACS)**. A equipe de saúde bucal pode integrar. Jornada de 40 horas semanais. A PNAB indica de 2.000 a 3.500 pessoas por equipe; confira parâmetros atualizados. Cada ACS acompanha no máximo **750 pessoas** nas áreas em que a cobertura precisa ser total.

## Agente comunitário de saúde
Cadastra famílias, faz visitas, orienta, identifica situações de risco e liga a comunidade ao serviço.

## Ferramentas
- **Genograma:** estrutura familiar. **Ecomapa:** relações com a comunidade.
- **Projeto terapêutico singular:** plano para casos complexos.
- **Matriciamento:** apoio de especialistas à equipe.
- **Clínica ampliada:** considera a pessoa, não só a doença.

## Redes de atenção
Arranjos organizados que integram serviços de diferentes densidades tecnológicas. Exemplos: materno-infantil, urgência e emergência, psicossocial, pessoa com deficiência e doenças crônicas.

## Política Nacional de Humanização (2003)
Princípios: transversalidade, indissociabilidade entre atenção e gestão, protagonismo e autonomia dos sujeitos. Diretrizes: **acolhimento**, gestão participativa, ambiência, clínica ampliada, valorização do trabalhador e defesa dos direitos dos usuários.

> Acolhimento não é triagem nem um local: é postura de escuta em todo o atendimento.`],
[/urgencia|emergencia|primeiros socorros|suporte (basico|avancado)|parada cardio|\bpcr\b|reanimacao|\bsamu\b|classificacao de risco/, null, 'Urgência, emergência e primeiros socorros', `**Emergência:** risco imediato de morte ou sofrimento intenso. **Urgência:** agravo que exige atendimento rápido, sem risco imediato.

## Primeiros passos
Avalie a **segurança da cena**, veja se a pessoa responde, peça ajuda (SAMU 192, Bombeiros 193) e só então aja.

## Parada cardiorrespiratória no adulto
Sinais: não responde, não respira ou só tem suspiros agônicos, sem pulso.
- Sequência **C-A-B:** compressões, vias aéreas, respiração.
- **100 a 120 compressões por minuto**, com 5 a 6 cm de profundidade, no centro do peito, deixando o tórax voltar.
- **30 compressões para 2 ventilações.** Leigo sem treinamento faz só compressões.
- Trocar quem comprime a cada 2 minutos.
- Usar o **desfibrilador (DEA)** assim que chegar. Ritmos chocáveis: fibrilação ventricular e taquicardia ventricular sem pulso. Assistolia e atividade elétrica sem pulso não recebem choque.

Em criança com dois socorristas da saúde: 15 para 2.

## Trauma: XABCDE
X: hemorragia grave. A: vias aéreas e coluna cervical. B: respiração. C: circulação. D: estado neurológico. E: exposição e controle da temperatura.

**Escala de Glasgow:** abertura ocular (1 a 4), resposta verbal (1 a 5) e motora (1 a 6). Total de 3 a 15. Até 8 é grave.

## Situações comuns
- **Hemorragia:** compressão direta. Torniquete se for grave em membro e não ceder.
- **Queimadura:** água corrente em temperatura ambiente. Sem gelo, pasta de dente ou óleo. Não furar bolhas.
- **Engasgo com obstrução total:** pancadas nas costas e compressões abdominais. Em bebê, 5 pancadas nas costas e 5 compressões no peito.
- **Convulsão:** proteger a cabeça, afastar objetos, deitar de lado. Não segurar nem colocar nada na boca.
- **AVC:** boca torta, perda de força, fala enrolada. Acionar o SAMU na hora.
- **Picada de cobra:** lavar, manter em repouso e levar ao hospital. Sem torniquete, corte ou sucção.

## Classificação de risco (Manchester)
Vermelho: imediato. Laranja: 10 minutos. Amarelo: 60. Verde: 120. Azul: 240.

> A prioridade é a gravidade, não a ordem de chegada.`],
[/saude da mulher|gestante|pre ?natal|puerperio|parto|climaterio|saude da crianca|aleitamento|crescimento e desenvolvimento|saude do (homem|adolescente|adulto|idoso)|saude da pessoa idosa|hipertensao|diabetes|doencas cronicas/, SA, 'Saúde nos ciclos de vida e doenças crônicas', `## Pré-natal de risco habitual
- Início precoce, de preferência até 12 semanas. No mínimo 6 consultas, com recomendação atual do Ministério da Saúde de ampliar para 7.
- **Data provável do parto (Naegele):** some 7 dias ao primeiro dia da última menstruação e ajuste o mês, somando 9 ou subtraindo 3.
- Exames: tipagem e fator Rh, hemograma, glicemia, urina, sífilis, HIV, hepatites e toxoplasmose.
- Ácido fólico previne defeitos do tubo neural.
- **Sinais de alerta:** sangramento, dor de cabeça intensa, visão turva, perda de líquido, redução dos movimentos do bebê.
- **Pré-eclâmpsia:** hipertensão após 20 semanas, com proteína na urina ou sinais de lesão de órgão. **Eclâmpsia:** com convulsão. O sulfato de magnésio é o tratamento.

## Parto e puerpério
Fases do parto: dilatação, expulsão, dequitação e observação (primeira hora ou mais). A hemorragia pós-parto tem como causa mais comum a atonia uterina.

## Criança
- **Apgar** no 1º e no 5º minuto: frequência cardíaca, respiração, tônus, irritabilidade reflexa e cor.
- **Aleitamento exclusivo até 6 meses** e complementado até 2 anos ou mais.
- Testes do pezinho (entre o 3º e o 5º dia), olhinho, orelhinha, coraçãozinho e linguinha.
- O acompanhamento é registrado na Caderneta da Criança.

## Saúde da mulher
- **Câncer do colo do útero:** o rastreamento está migrando do Papanicolau para o teste de DNA-HPV, na faixa de 25 a 64 anos.
- **Câncer de mama:** mamografia de rastreamento bienal. Confira a faixa etária vigente no Ministério da Saúde.

## Hipertensão
Mudança de hábitos (menos sal, atividade física, peso, sem tabaco) e medicamentos. Lesões de órgãos-alvo: coração, cérebro, rins, olhos e vasos.

## Diabetes
- **Tipo 1:** destruição das células beta, precisa de insulina. **Tipo 2:** resistência à insulina, a mais comum.
- **Diagnóstico:** glicemia de jejum de 126 mg/dL ou mais, hemoglobina glicada de 6,5% ou mais, em geral confirmadas por repetição.
- **Hipoglicemia:** abaixo de 70 mg/dL. Suor, tremor, confusão. Pessoa consciente recebe 15 g de açúcar e nova medida em 15 minutos.
- Examinar os pés com regularidade.

## Pessoa idosa
Avaliar capacidade funcional: atividades básicas (banho, vestir-se, alimentar-se) e instrumentais (compras, dinheiro, remédios). Prevenir quedas e uso excessivo de medicamentos.

> Condutas clínicas são revisadas com frequência. Prefira o protocolo citado no edital.`],
[/saude mental|reforma psiquiatrica|10\.?216|\bcaps\b|atencao psicossocial|alcool e (outras )?drogas|reducao de danos|sofrimento (psiquico|mental)|dependencia quimica/, null, 'Saúde mental e reforma psiquiátrica', `A **reforma psiquiátrica** substituiu o modelo centrado no hospital por uma rede de serviços comunitários, com respeito à liberdade e à cidadania. Foi influenciada por Franco Basaglia e pelo movimento da luta antimanicomial.

## Lei nº 10.216/2001
A pessoa com transtorno mental tem direito a melhor tratamento, respeito, proteção contra abuso, sigilo, presença médica, informação e tratamento, **de preferência em serviços comunitários**.

**Internação** só quando os recursos fora do hospital forem insuficientes, com laudo médico circunstanciado:
- **Voluntária:** com consentimento do usuário.
- **Involuntária:** sem consentimento, a pedido de terceiro. Comunicada ao Ministério Público em **72 horas**, inclusive na alta.
- **Compulsória:** determinada pela Justiça.

É proibida a internação em instituições com características asilares.

## Rede de Atenção Psicossocial (Portaria nº 3.088/2011)
Atenção básica, atenção psicossocial especializada, urgência e emergência, atenção residencial, atenção hospitalar, desinstitucionalização e reabilitação psicossocial.

## CAPS
- **I:** municípios menores, todas as idades. **II:** porte maior.
- **III:** 24 horas, com acolhimento noturno.
- **AD:** álcool e outras drogas. **AD III:** 24 horas.
- **i:** crianças e adolescentes.

O CAPS funciona de **portas abertas**, com equipe multiprofissional e projeto terapêutico singular.

## Outros dispositivos
- **Serviço Residencial Terapêutico:** moradia para egressos de longas internações.
- **Programa De Volta para Casa:** auxílio-reabilitação (Lei nº 10.708/2003).
- **Matriciamento, consultório na rua, centros de convivência e unidades de acolhimento.**

## Álcool e outras drogas
A **redução de danos** busca diminuir prejuízos sem exigir abstinência como condição. Na dependência, observam-se tolerância, abstinência, perda de controle e abandono de outras atividades.

## Suicídio
Pergunte diretamente e escute sem julgar: falar do assunto não induz ao ato. Tentativa anterior é importante fator de risco. Casos de violência autoprovocada são de notificação compulsória, e a tentativa deve ser comunicada em até 24 horas. O CVV atende pelo telefone 188.

> Involuntária depende do pedido de terceiro; compulsória, da ordem de juiz.`],
[/teorias? da personalidade|psicanalise|freud|teorias? psicologica|behavioris|cognitivo.comportamental|\btcc\b|gestalt|humanista|abordagens? (psicologic|psicoterap)|psicoterapia|lacan|jung\b|winnicott/, null, 'Teorias e abordagens da psicologia', `## Psicanálise (Freud)
- **Primeira tópica:** consciente, pré-consciente e inconsciente.
- **Segunda tópica:** **id** (pulsões, princípio do prazer), **ego** (mediação, princípio da realidade) e **superego** (normas e ideais).
- **Fases:** oral, anal, fálica, latência e genital.
- **Mecanismos de defesa:** repressão ou recalque, projeção (atribuir ao outro), negação, racionalização, formação reativa (agir ao contrário do desejo), deslocamento, regressão e sublimação.
- Conceitos clínicos: associação livre, transferência, contratransferência e resistência.

## Outros autores psicodinâmicos
- **Jung:** inconsciente coletivo, arquétipos, individuação.
- **Adler:** sentimento de inferioridade e compensação.
- **Melanie Klein:** posições esquizoparanoide e depressiva.
- **Winnicott:** mãe suficientemente boa, objeto transicional, verdadeiro e falso self.
- **Lacan:** real, simbólico e imaginário; estádio do espelho; inconsciente estruturado como linguagem.

## Behaviorismo
- **Pavlov:** condicionamento respondente.
- **Watson:** comportamento observável como objeto.
- **Skinner:** condicionamento operante. **Reforço positivo** acrescenta estímulo e aumenta a resposta; **reforço negativo** retira estímulo aversivo e também **aumenta** a resposta; **punição** reduz; **extinção** ocorre quando cessa o reforço.

## Terapia cognitivo-comportamental (Beck)
A interpretação dos fatos influencia emoções e comportamentos. Níveis: pensamentos automáticos, crenças intermediárias e **crenças centrais**. Tríade cognitiva da depressão: visão negativa de si, do mundo e do futuro. Técnicas: registro de pensamentos, questionamento socrático, exposição e ativação comportamental.

## Humanismo e fenomenologia
- **Rogers:** empatia, congruência e consideração positiva incondicional.
- **Maslow:** necessidades e autorrealização.
- **Gestalt-terapia (Perls):** aqui e agora, awareness, contato e figura-fundo.
- **Existencial:** liberdade, escolha, responsabilidade e sentido (Frankl).

## Sistêmica e psicodrama
A sistêmica vê o sintoma nas relações familiares. O psicodrama de **Moreno** usa ação dramática, com protagonista, diretor, egos-auxiliares, palco e plateia.

> Reforço negativo não é punição. Ele aumenta o comportamento que evita ou elimina o desconforto.`],
[/avaliacao psicologica|testes? psicologic|psicodiagnostico|documentos? (psicologic|escritos|produzidos)|laudo psicologico|elaboracao de documentos|entrevista psicologica|satepsi/, null, 'Avaliação psicológica e documentos', `**Avaliação psicológica** é processo estruturado de investigação de fenômenos psicológicos, com métodos, técnicas e instrumentos, para responder a uma demanda. **Teste** é só uma das ferramentas.

## Fontes de informação (Resolução CFP nº 31/2022)
- **Fundamentais:** testes aprovados pelo CFP, entrevistas e anamneses, protocolos ou registros de observação.
- **Complementares:** técnicas não psicológicas com respaldo científico e documentos de outros profissionais.

O **SATEPSI** informa quais testes têm parecer favorável. Usar teste desfavorável em avaliação é falta ética. O uso de testes psicológicos é **privativo** do psicólogo.

## Qualidades de um teste
- **Validade:** evidências de que a interpretação é adequada ao que se quer medir.
- **Precisão ou fidedignidade:** consistência dos resultados.
- **Padronização:** aplicação uniforme.
- **Normatização:** comparação com grupo de referência.

## Etapas
Levantar a demanda, escolher métodos, coletar dados, integrar e interpretar, concluir, dar a **devolutiva** e elaborar o documento.

## Entrevista
Estruturada, semiestruturada ou livre. Observam-se conteúdo e forma, inclusive comunicação não verbal.

## Documentos (Resolução CFP nº 6/2019)
- **Declaração:** informa fato ou situação do serviço, como comparecimento. Não traz sintomas ou diagnóstico.
- **Atestado psicológico:** certifica condição psicológica, para justificar falta, aptidão ou afastamento. Baseia-se em avaliação.
- **Relatório psicológico:** comunica a atuação profissional. Não tem como finalidade produzir diagnóstico.
- **Relatório multiprofissional.**
- **Laudo psicológico:** resultado de avaliação psicológica, com identificação, demanda, procedimento, análise, conclusão e referências.
- **Parecer psicológico:** resposta técnica a uma questão ou documento. Não resulta de avaliação.

Documentos e material de base devem ser guardados por, no mínimo, **5 anos**.

> Laudo vem de avaliação psicológica. Parecer responde a uma dúvida técnica. Declaração só informa um fato.`],
[/codigo de etica (profissional )?do psicologo|psicologia (e )?(etica|juridica|social|hospitalar|escolar|do desenvolvimento|do trabalho|comunitaria)|politicas publicas.*psicolog|atuacao do psicologo|psicopatologia|transtornos mentais|\bdsm\b|desenvolvimento (humano|psicologico)|psicologia\b/, PS, 'Atuação do psicólogo, ética e psicopatologia', `## Código de Ética (Resolução CFP nº 10/2005)
Princípios: respeito à liberdade, dignidade e igualdade; promoção da saúde; responsabilidade social; aprimoramento; acesso da população ao conhecimento.
- **Sigilo:** dever do profissional. Pode ser quebrado em busca do **menor prejuízo**, prestando só as informações necessárias.
- Atendimento de criança ou adolescente: comunicar aos responsáveis o **estritamente essencial** para medidas em benefício dele.
- É vedado induzir a convicções políticas, morais, religiosas ou de orientação sexual, e prometer resultados.

## Áreas de atuação
- **Jurídica:** perícia, guarda, medidas socioeducativas, execução penal, vítimas. O perito é de confiança do juiz; o assistente técnico, da parte.
- **Hospitalar:** paciente, família e equipe diante do adoecimento e da internação.
- **Social e comunitária:** fortalecimento de vínculos, autonomia e participação. No SUAS, o trabalho **não é psicoterapia**.
- **Escolar:** olhar institucional, apoio a professores e enfrentamento da medicalização. A Lei nº 13.935/2019 prevê psicologia e serviço social na educação básica pública.
- **Organizacional:** seleção, desenvolvimento, clima, saúde do trabalhador.

## Desenvolvimento
- **Piaget:** sensório-motor (0 a 2), pré-operatório (2 a 7), operatório concreto (7 a 11 ou 12) e formal (depois).
- **Vygotsky:** mediação social, zona de desenvolvimento proximal.
- **Wallon:** afetividade, movimento e inteligência.
- **Erikson:** oito crises psicossociais, da confiança à integridade.
- **Bowlby:** teoria do apego.

## Psicopatologia
- **Alucinação:** percepção sem objeto. **Ilusão:** percepção deformada de objeto real. **Delírio:** alteração do juízo de realidade.
- **Depressão maior:** pelo menos 5 sintomas por 2 semanas, com humor deprimido ou perda de interesse.
- **Bipolar tipo I:** pelo menos um episódio de mania. **Tipo II:** hipomania e depressão maior.
- **Esquizofrenia:** delírios, alucinações, desorganização e sintomas negativos. No DSM-5, sinais por 6 meses.
- **Ansiedade generalizada, pânico, fobias, TOC e estresse pós-traumático.**
- **Personalidade:** grupo A (excêntricos), B (dramáticos) e C (ansiosos).

> Diante de violência contra criança, o sigilo não impede a comunicação obrigatória ao Conselho Tutelar.`],
[/assistencia social|\bsuas\b|\bloas\b|8\.?742|\bcras\b|\bcreas\b|protecao social|situacao de rua|bolsa familia|beneficios? (eventuais|de prestacao)|\bbpc\b|vulnerabilidade/, null, 'Assistência social: LOAS e SUAS', `A assistência social é direito do cidadão e dever do Estado, política **não contributiva** que garante mínimos sociais (Lei nº 8.742/1993, LOAS).

## Objetivos
**Proteção social, vigilância socioassistencial e defesa de direitos.**

## SUAS
Sistema descentralizado e participativo, com gestão compartilhada entre os entes. Matrizes: **centralidade na família** e **território**. Seguranças: acolhida, renda, convívio, autonomia e apoio.

## Proteção social básica
Previne situações de risco, com fortalecimento de vínculos. Executada no **CRAS**, unidade pública municipal em territórios vulneráveis.
- **PAIF:** Proteção e Atendimento Integral à Família, obrigatoriamente no CRAS.
- Serviço de Convivência e Fortalecimento de Vínculos.
- Serviço no domicílio para pessoas com deficiência e idosas.

## Proteção social especial
Para quem já teve direitos violados.
- **Média complexidade:** vínculos ainda existem. **CREAS**, com o **PAEFI**, abordagem social, medidas socioeducativas em meio aberto, serviço para pessoas com deficiência e idosas, e Centro POP.
- **Alta complexidade:** proteção integral, com acolhimento institucional, república, família acolhedora e proteção em calamidades.

## Benefícios
- **BPC:** um salário mínimo mensal à pessoa com deficiência e à pessoa idosa a partir de **65 anos**, com renda familiar por pessoa de até 1/4 do salário mínimo, conforme critérios legais. Não exige contribuição nem gera 13º ou pensão.
- **Eventuais:** nascimento, morte, vulnerabilidade temporária e calamidade.
- **Bolsa Família (Lei nº 14.601/2023):** transferência de renda com condicionalidades de saúde e educação. O Cadastro Único identifica as famílias.

## População em situação de rua (Decreto nº 7.053/2009)
Grupo heterogêneo com pobreza extrema, vínculos familiares interrompidos ou fragilizados e falta de moradia convencional regular. A política prevê respeito à dignidade, convivência, atendimento humanizado e comitê intersetorial. Na ADPF 976, o STF proibiu o recolhimento forçado de bens e a remoção compulsória.

## Participação
Conselhos paritários e deliberativos, conferências e fundos em cada esfera.

> CRAS previne; CREAS atende violação de direitos. PAIF é do CRAS; PAEFI é do CREAS.`],
[/servico social|assistente social|questao social|projeto etico.politico|instrumentalidade|8\.?662|politica social/, SS, 'Serviço Social: fundamentos e exercício profissional', `## Questão social
Conjunto das expressões da desigualdade geradas pela contradição entre capital e trabalho. É a base da profissão, segundo Iamamoto. Aparece como desemprego, fome, violência, falta de moradia.

## Trajetória no Brasil
- **Anos 1930 e 1940:** origem ligada à Igreja Católica e à ação do Estado. Doutrina neotomista.
- **Anos 1950 e 1960:** influência norte-americana, com caso, grupo e comunidade.
- **Movimento de Reconceituação (a partir de 1965):** crítica ao conservadorismo.
- **Renovação, segundo José Paulo Netto:** perspectiva **modernizadora** (Araxá e Teresópolis), **reatualização do conservadorismo** (fenomenologia) e **intenção de ruptura** (tradição marxista, Belo Horizonte).
- **Congresso da Virada (1979):** compromisso com a classe trabalhadora.

## Projeto ético-político
Liberdade como valor central, defesa dos direitos humanos, da equidade, da justiça social e da democracia. Bases: Código de Ética de **1993**, Lei nº 8.662/1993 e Diretrizes Curriculares de 1996.

## Lei nº 8.662/1993
- **Competências (art. 4º):** elaborar e executar políticas sociais, orientar pessoas, planejar benefícios, fazer pesquisas. Outros profissionais também podem fazê-lo.
- **Atribuições privativas (art. 5º):** coordenar serviço ou estudo em Serviço Social, **vistorias, perícias, laudos e pareceres** sobre a matéria, supervisão de estágio e direção de curso.
- Jornada de **30 horas** semanais, sem redução de salário.

## Dimensões do trabalho
Teórico-metodológica, ético-política e técnico-operativa, de forma indissociável. **Instrumentalidade** (Yolanda Guerra) é a capacidade de transformar intenções em respostas, e não só o uso de instrumentos.

## Instrumentos
Entrevista, visita domiciliar, reunião, encaminhamento, relatório social, estudo social. O **laudo** registra a perícia; o **parecer** é a opinião técnica fundamentada.

## Política social
- **Liberal:** Estado mínimo, ação residual.
- **Bem-estar social:** direitos amplos após a Segunda Guerra.
- **Neoliberal:** privatização, focalização e descentralização sem recursos.

## Sigilo
O assistente social deve guardar sigilo. A quebra só se admite em situação grave que prejudique o usuário, terceiros ou a coletividade.

> Encaminhar benefício é competência, não atribuição privativa. Dar parecer em matéria de Serviço Social é privativo.`],
[/\bldb\b|9\.?394|diretrizes e bases|legislacao educacional|educacao (basica|na constituicao|infantil)|ensino (fundamental|medio)|plano nacional de educacao|\bpne\b|\bfundeb\b|politicas? educaciona|direito a educacao/, null, 'LDB e legislação educacional', `## Educação na Constituição
Direito de todos e dever do Estado e da família, com a colaboração da sociedade (art. 205). Objetivos: pleno desenvolvimento da pessoa, preparo para a **cidadania** e qualificação para o **trabalho**. Educação básica obrigatória e gratuita dos **4 aos 17 anos**. O acesso ao ensino obrigatório é **direito público subjetivo**.

**Recursos mínimos:** União 18% e estados, DF e municípios 25% da receita de impostos.

## Princípios (LDB, art. 3º)
Igualdade de condições para acesso e permanência, liberdade de aprender e ensinar, pluralismo de ideias, gratuidade em estabelecimentos oficiais, valorização dos profissionais, gestão democrática do ensino público, garantia de padrão de qualidade e consideração com a diversidade étnico-racial.

## Níveis
- **Educação básica:** infantil, fundamental e médio.
- **Educação superior.**

## Responsabilidades
- **Municípios:** educação infantil e, com prioridade, ensino fundamental.
- **Estados:** assegurar o fundamental e, com prioridade, o médio.
- **União:** coordenar a política nacional e prestar assistência.

## Organização
- **Educação infantil:** creche até 3 anos e pré-escola de 4 e 5. Avaliação sem objetivo de promoção. Frequência mínima de 60% na pré-escola.
- **Fundamental:** 9 anos, a partir dos 6. Frequência mínima de **75%** no fundamental e no médio.
- **Carga mínima:** 800 horas em 200 dias letivos. No médio, 1.000 horas anuais e total de 3.000. Pela Lei nº 14.945/2024, a formação geral básica soma no mínimo 2.400 horas, com 600 de itinerários.
- **Avaliação:** contínua e cumulativa, com predomínio do **qualitativo sobre o quantitativo**, e recuperação obrigatória.

## Modalidades
Educação especial, de jovens e adultos (15 anos para concluir o fundamental e 18 para o médio), profissional, do campo, indígena, quilombola, bilíngue de surdos e a distância.

## Outras normas
- **Fundeb:** permanente desde a EC nº 108/2020. Pelo menos 70% para remuneração dos profissionais da educação básica.
- **Plano Nacional de Educação:** metas por dez anos. A Lei nº 13.005/2014 foi prorrogada, e um novo plano foi discutido no Congresso. Confira o vigente.

> Pais devem matricular a partir dos 4 anos. O dever do Estado com a creche existe, mas a matrícula nela não é obrigatória.`],
[/\bbncc\b|base nacional comum|curricul|diretrizes curriculares/, ED, 'BNCC e currículo', `A **Base Nacional Comum Curricular** é documento **normativo** que define as aprendizagens essenciais que todos os alunos devem desenvolver na educação básica. **Não é currículo:** redes e escolas elaboram seus currículos a partir dela, com uma **parte diversificada**.

## Competência
Mobilização de **conhecimentos, habilidades, atitudes e valores** para resolver demandas da vida cotidiana, do exercício da cidadania e do mundo do trabalho.

## Dez competências gerais
1. Conhecimento. 2. Pensamento científico, crítico e criativo. 3. Repertório cultural. 4. Comunicação. 5. Cultura digital. 6. Trabalho e projeto de vida. 7. Argumentação. 8. Autoconhecimento e autocuidado. 9. Empatia e cooperação. 10. Responsabilidade e cidadania.

## Educação infantil
Eixos: **interações e brincadeira**.
- **Seis direitos de aprendizagem:** conviver, brincar, participar, explorar, expressar e conhecer-se.
- **Cinco campos de experiências:** o eu, o outro e o nós; corpo, gestos e movimentos; traços, sons, cores e formas; escuta, fala, pensamento e imaginação; espaços, tempos, quantidades, relações e transformações.
- **Grupos:** bebês (até 1 ano e 6 meses), crianças bem pequenas (até 3 anos e 11 meses) e pequenas (até 5 anos e 11 meses).

## Ensino fundamental
Cinco áreas: linguagens, matemática, ciências da natureza, ciências humanas e ensino religioso. A alfabetização é foco dos **dois primeiros anos**. O código da habilidade, como EF05MA03, indica etapa, ano, componente e número.

## Ensino médio
Áreas de linguagens, matemática, ciências da natureza e ciências humanas, com itinerários formativos.

## Teorias do currículo
- **Tradicionais:** neutralidade, eficiência, organização. Bobbitt e Tyler.
- **Críticas:** ideologia, reprodução social, poder. Apple, Giroux, Bourdieu.
- **Pós-críticas:** identidade, diferença, gênero, raça, cultura.

**Currículo formal** está nos documentos; **real** ocorre na sala; **oculto** são valores e comportamentos ensinados sem declaração.

> Educação infantil tem campos de experiências, e não disciplinas ou áreas do conhecimento.`],
[/didatica|tendencias pedagogicas|planejamento (de ensino|escolar|educacional|didatico)|plano de (aula|ensino)|avaliacao (da aprendizagem|escolar|educacional|formativa)|projeto politico.pedagogico|\bppp\b|gestao (democratica|escolar)|metodologias? (ativas|de ensino)|interdisciplinaridade|teorias? (da|de) aprendizagem|piaget|vygotsk|paulo freire|processo de ensino|alfabetizacao|letramento|pedagog/, ED, 'Didática, avaliação e teorias da aprendizagem', `## Tendências pedagógicas (Libâneo)
**Liberais:** adaptam o aluno à sociedade.
- **Tradicional:** professor no centro, transmissão e memorização.
- **Renovada progressivista e não diretiva:** aluno no centro, aprender fazendo.
- **Tecnicista:** técnica, objetivos e instrução programada.

**Progressistas:** análise crítica da realidade.
- **Libertadora (Paulo Freire):** diálogo, temas geradores, crítica à educação bancária.
- **Libertária:** autogestão.
- **Crítico-social dos conteúdos:** conteúdos ligados à realidade social. Próxima da histórico-crítica, de Saviani.

## Teorias da aprendizagem
- **Behaviorismo:** estímulo, resposta e reforço.
- **Piaget:** assimilação, acomodação e equilibração.
- **Vygotsky:** interação social e mediação. A **zona de desenvolvimento proximal** é a distância entre o que se faz sozinho e o que se faz com ajuda.
- **Wallon:** afetividade.
- **Ausubel:** aprendizagem significativa, ligada ao conhecimento prévio.
- **Gardner:** inteligências múltiplas.

## Planejamento
Processo contínuo e flexível. Níveis: sistema, escola (projeto político-pedagógico), plano de ensino e plano de aula. Itens: objetivos, conteúdos (conceituais, procedimentais e atitudinais), métodos, recursos e avaliação.

**Projeto político-pedagógico:** construção coletiva da identidade da escola. Os docentes participam da elaboração, e a comunidade, dos conselhos escolares.

## Avaliação
- **Diagnóstica:** identifica o ponto de partida.
- **Formativa:** acompanha e ajusta o ensino.
- **Somativa:** classifica ao final.

Luckesi defende a avaliação como diagnóstico para decidir, não como exame que exclui. Hoffmann propõe a avaliação mediadora.

## Metodologias ativas
Sala de aula invertida, projetos, problemas, estudo de caso e gamificação.

## Alfabetização e letramento
**Alfabetizar** é ensinar o sistema de escrita. **Letrar** é ensinar seu uso social. Para Magda Soares, devem ocorrer juntos. **Emilia Ferreiro:** hipóteses pré-silábica, silábica, silábico-alfabética e alfabética.

> Avaliação diagnóstica não ocorre só no primeiro dia de aula. Pode ser usada sempre que for preciso identificar o ponto de partida.`],
[/educacao (especial|inclusiva)|inclusao escolar|atendimento educacional especializado|\baee\b|necessidades educacionais|autismo|espectro autista|12\.?764|\blibras\b/, null, 'Educação especial e inclusiva', `**Educação especial** é modalidade que perpassa todos os níveis e etapas, oferecida preferencialmente na **rede regular**. **Educação inclusiva** é o princípio de que a escola se adapta a todos.

## Trajetória
- **Exclusão:** sem acesso.
- **Segregação:** instituições separadas.
- **Integração:** o aluno se adapta à escola.
- **Inclusão:** a escola se transforma para acolher.

## Marcos
Declaração de Salamanca (1994), LDB (1996), Convenção da ONU (promulgada pelo Decreto nº 6.949/2009), Política Nacional de 2008 e Lei Brasileira de Inclusão (2015).

## Público (LDB, art. 58)
Educandos com **deficiência, transtornos globais do desenvolvimento e altas habilidades ou superdotação**. Dislexia e TDAH, por si sós, não entram no público do AEE, mas a Lei nº 14.254/2021 garante acompanhamento integral a esses alunos.

## Atendimento Educacional Especializado (AEE)
- **Complementa** a formação (deficiência e transtornos) ou **suplementa** (altas habilidades).
- **Não substitui** a sala comum.
- Ocorre em sala de recursos multifuncionais ou centros, no **turno inverso**.
- Matrícula computada em dobro no Fundeb, conforme a regra.
- O professor elabora plano individual, produz recursos e orienta professores e famílias.

## Transtorno do espectro autista (Lei nº 12.764/2012)
A pessoa com TEA é considerada **pessoa com deficiência para todos os efeitos legais**. Características: prejuízo na comunicação e interação social e padrões restritos e repetitivos. Tem direito a acompanhante especializado, se comprovada a necessidade. Gestor que recusa matrícula é multado.

## Libras (Lei nº 10.436/2002)
Meio legal de comunicação e expressão, com gramática própria, de natureza visual-motora. **Não substitui a modalidade escrita do português.** É disciplina obrigatória em licenciaturas, pedagogia e fonoaudiologia. A educação bilíngue de surdos é modalidade na LDB desde 2021.

## Recursos
Braille, soroban, audiodescrição, legendas, comunicação alternativa, materiais ampliados e tempo maior nas atividades.

> O AEE não é reforço escolar.`],
[/contabilidade geral|balanco patrimonial|patrimonio liquido|ativo (circulante|nao|imobilizado|intangivel)|passivo (circulante|nao)|partidas dobradas|plano de contas|escrituracao|demonstrac(ao|oes) (contabe|financeir|do resultado|dos fluxos|das mutac)|\bdre\b|\bcpc\b.*contab|depreciacao|amortizacao e|\bcontabilidade\b(?!.*(public|setor publico|tributaria|custos))|estrutura conceitual/, CT, 'Contabilidade geral', `**Objeto:** o patrimônio. **Finalidade:** fornecer informação útil aos usuários.

## Equação fundamental
**Ativo = Passivo + Patrimônio Líquido.**
- **Ativo:** recurso econômico presente, controlado pela entidade em razão de eventos passados.
- **Passivo:** obrigação presente de transferir recurso.
- **Patrimônio líquido:** o que resta aos proprietários.

## Contas e saldos
- Ativo e despesas: natureza **devedora**. Aumentam a débito.
- Passivo, patrimônio líquido e receitas: natureza **credora**. Aumentam a crédito.
- **Contas redutoras** têm saldo contrário ao grupo, como depreciação acumulada.

**Partidas dobradas:** todo débito tem crédito de igual valor.

## Fatos contábeis
- **Permutativo:** não altera o patrimônio líquido. Compra de estoque a prazo.
- **Modificativo:** altera. Pagamento de despesa do mês.
- **Misto:** troca e altera. Pagamento de dívida com juros.

## Regime de competência
Receitas e despesas são reconhecidas quando ocorrem, não quando há pagamento. Seguro anual pago hoje é ativo (despesa antecipada) e vira despesa mês a mês.

## Balanço patrimonial
- **Ativo**, por liquidez: circulante e não circulante (realizável a longo prazo, investimentos, imobilizado e intangível).
- **Passivo**, por exigibilidade: circulante e não circulante.
- **Patrimônio líquido:** capital social, reservas de capital, ajustes de avaliação, reservas de lucros, ações em tesouraria e prejuízos acumulados.

## Resultado (DRE)
Receita bruta − deduções = receita líquida. Menos custo das vendas = lucro bruto. Menos despesas operacionais, resultado financeiro e tributos = resultado líquido.

**CMV** = estoque inicial + compras − estoque final.

## Imobilizado e intangível
- **Depreciação linear** = (custo − valor residual) ÷ vida útil. Um bem de R$ 50.000, residual de 5.000 e 5 anos deprecia 9.000 por ano.
- **Exaustão:** recursos naturais. **Amortização:** intangíveis de vida útil definida.
- **Teste de recuperabilidade:** compara valor contábil com o recuperável, o **maior** entre valor justo líquido de venda e valor em uso.

## Provisões
**Provável** e mensurável: reconhece. **Possível:** divulga em nota. **Remota:** nada.

## Índices
Liquidez corrente = ativo circulante ÷ passivo circulante. Liquidez seca exclui estoques. Endividamento = passivo ÷ ativo.

> Depósito em conta feito por cliente antes da entrega é passivo (adiantamento), não receita.`],
[/contabilidade (aplicada ao setor )?public|setor publico|4\.?320|\bmcasp\b|\bnbc tsp\b|\bpcasp\b|balanco (orcamentario|financeiro)|variacoes patrimoniais|restos a pagar|suprimento de fundos|despesas? de exercicios anteriores|conta unica|empenho|estagios da (receita|despesa)|\bsiafi\b/, null, 'Contabilidade e execução da despesa pública', `## Regimes
- **Orçamentário (Lei nº 4.320/1964, art. 35):** receitas **arrecadadas** e despesas **empenhadas** no exercício.
- **Patrimonial:** competência, para receitas e despesas (variações patrimoniais).

## Etapas da receita
Previsão, lançamento, arrecadação e recolhimento.

## Etapas da despesa
Fixação e, na execução:
1. **Empenho:** cria a obrigação de pagamento, pendente ou não de condição. É vedada despesa **sem prévio empenho**. Tipos: ordinário, estimativo e global.
2. **Liquidação:** verifica o direito do credor com base em documentos.
3. **Pagamento:** após ordem da autoridade competente.

A **nota de empenho** pode ser dispensada em casos legais; o empenho, não.

## Restos a pagar
Despesas empenhadas e não pagas até 31 de dezembro. **Processados:** já liquidados. **Não processados:** não liquidados.

## Despesas de exercícios anteriores
Compromissos de exercícios encerrados, como os que tinham saldo no orçamento e não foram processados, restos a pagar com prescrição interrompida e compromissos reconhecidos depois. São pagos com dotação do orçamento **atual**.

## Suprimento de fundos
Adiantamento a servidor para despesa que não possa seguir o processo normal: eventuais, sigilosas ou de pequeno vulto. Precisa de empenho prévio e prestação de contas. Não se concede a quem é responsável por dois suprimentos ou está em alcance.

## Plano de contas (PCASP)
Oito classes: 1 ativo; 2 passivo e patrimônio líquido; 3 variação patrimonial diminutiva; 4 variação patrimonial aumentativa; 5 e 6 controles do planejamento e orçamento; 7 e 8 controles devedores e credores.
- Natureza **patrimonial:** 1 a 4. **Orçamentária:** 5 e 6. **Controle:** 7 e 8.

## Demonstrações
- **Balanço Orçamentário:** previsão e execução de receitas e despesas.
- **Balanço Financeiro:** ingressos e dispêndios, orçamentários e extraorçamentários, com saldos.
- **Balanço Patrimonial:** ativo, passivo, patrimônio líquido e compensação.
- **Demonstração das Variações Patrimoniais:** resultado patrimonial.
- **Fluxos de Caixa** e **Mutações do Patrimônio Líquido**, além de notas explicativas.

**Superávit financeiro** = ativo financeiro − passivo financeiro. É fonte de créditos adicionais.

## Conta Única do Tesouro
Mantida no Banco Central e operada pelo Siafi. Garante o princípio da unidade de tesouraria.

> Empenho não é pagamento nem cria dívida líquida e certa. É a liquidação que confirma o direito do credor.`],
[/auditoria|papeis de trabalho|\bintosai\b|materialidade.*audit|parecer do auditor/, CT, 'Auditoria', `Auditoria é exame sistemático e independente para verificar se informações, processos ou resultados atendem a critérios definidos.

## Interna e externa
- **Interna:** avalia e melhora riscos, controles e governança. Feita na própria organização, com independência funcional. Atua de forma contínua.
- **Externa (independente):** opina se as demonstrações contábeis estão adequadas, em todos os aspectos relevantes. O público é externo.

## Auditoria no setor público
- **Financeira:** demonstrações contábeis.
- **De conformidade:** cumprimento de leis e normas.
- **Operacional:** **economicidade, eficiência, eficácia e efetividade**.

Economicidade é gastar menos sem perder qualidade; eficiência relaciona recursos e produtos; eficácia é atingir metas; efetividade é o impacto.

## Etapas
Planejamento, execução, relatório e monitoramento.

## Riscos
- **Inerente:** possibilidade de distorção antes dos controles.
- **De controle:** os controles não evitam nem detectam.
- **De detecção:** o auditor não percebe.

Risco de auditoria = distorção relevante (inerente e controle) × detecção. Se o risco de distorção é alto, o auditor deve reduzir o de detecção, com mais testes.

## Materialidade
Distorção é relevante quando pode influenciar decisões dos usuários.

## Procedimentos
Inspeção, observação, confirmação externa (circularização), recálculo, reexecução, procedimentos analíticos e indagação. **Testes de controle** verificam se os controles funcionam; **substantivos** detectam distorções.

## Evidência
Deve ser **suficiente** (quantidade) e **apropriada** (relevante e confiável). A externa é, em geral, mais confiável que a interna. A documentação fica nos **papéis de trabalho**.

## Achado
Critério (o que deveria ser), condição (o que é), causa, efeito e evidência.

## Opinião do auditor independente
- **Sem modificação:** tudo adequado.
- **Com ressalva:** distorção ou limitação relevante, mas não generalizada.
- **Adversa:** distorção relevante e **generalizada**.
- **Abstenção:** não conseguiu evidência, com efeitos possíveis relevantes e generalizados.

## Fraude e erro
A diferença é a **intenção**. A responsabilidade principal pela prevenção é da administração.

> Opinião adversa: há evidência de erro grave. Abstenção: falta evidência.`],
[/contabilidade (de|e gestao de) custos|custos? (direto|indireto|fixo|variav|padrao)|custeio|ponto de equilibrio|margem de contribuicao|sistemas? de custos/, null, 'Custos', `## Gastos
- **Custo:** gasto na produção de bens ou serviços.
- **Despesa:** gasto para administrar e vender.
- **Investimento:** gasto que gera ativo.
- **Perda:** consumo anormal e involuntário.
- **Desembolso:** pagamento.

## Classificação
- **Diretos:** identificados com o produto, sem rateio. Matéria-prima.
- **Indiretos:** precisam de rateio. Aluguel da fábrica.
- **Fixos:** não mudam com o volume, dentro de certa capacidade. O fixo **unitário** cai quando a produção cresce.
- **Variáveis:** acompanham o volume. O variável **unitário** é constante.

## Métodos de custeio
- **Absorção:** todos os custos de produção, fixos e variáveis, vão para o produto. É o aceito pela legislação fiscal e pelas normas contábeis.
- **Variável:** só os variáveis vão para o produto. Os fixos são despesa do período. Uso gerencial.
- **ABC:** distribui os indiretos por **atividades** e direcionadores.
- **Padrão:** custo ideal, comparado com o real.

Se a produção supera as vendas, o lucro por absorção é maior que o do variável, porque parte do custo fixo fica no estoque.

## Margem de contribuição
Preço de venda − custos e despesas variáveis. Mostra quanto cada unidade ajuda a pagar os fixos.

## Ponto de equilíbrio
Quantidade = custos e despesas fixos ÷ margem de contribuição unitária.

Exemplo: fixos de R$ 20.000, preço de R$ 50 e variáveis de R$ 30. Margem de 20. Equilíbrio em **1.000 unidades**.
- **Contábil:** lucro zero. **Econômico:** soma o lucro desejado aos fixos. **Financeiro:** exclui gastos sem desembolso, como depreciação.

## Alavancagem operacional
Efeito da variação das vendas sobre o lucro. Quanto mais custos fixos, maior o efeito e o risco.

## Custos no setor público
A Lei nº 4.320/1964 e a Lei de Responsabilidade Fiscal exigem acompanhamento de custos. A informação ajuda a comparar unidades, avaliar programas e melhorar o gasto. **Objeto de custo** é o que se quer medir: serviço, programa, unidade.

> Custo fixo é fixo no total e variável por unidade. O variável é o oposto.`],
[/seguranca (do|no) trabalho|\bnr\b ?\d|normas regulamentadoras|\bcipa\b|\bepi\b|equipamentos? de protecao|acidentes? (de|do) trabalho|ergonomia|saude (ocupacional|do trabalhador)|riscos (ocupacionais|ambientais|fisicos)|prevencao (e combate )?a? ?incendio|combate a incendio/, null, 'Segurança e saúde no trabalho', `## Acidente de trabalho (Lei nº 8.213/1991)
Ocorre no exercício do trabalho a serviço da empresa e causa lesão, morte ou redução da capacidade.
- **Doença profissional:** própria da atividade, como silicose.
- **Doença do trabalho:** ligada às condições em que se trabalha, como perda auditiva por ruído.
- **Equiparado:** inclui o acidente de trajeto.

A empresa emite a **CAT** até o **primeiro dia útil seguinte** e, em caso de morte, de imediato. Se ela não emitir, podem fazê-lo o acidentado, dependentes, sindicato, médico ou autoridade.

## Riscos
- **Físicos (verde):** ruído, calor, radiação, vibração.
- **Químicos (vermelho):** poeiras, gases, vapores.
- **Biológicos (marrom):** vírus, bactérias, fungos.
- **Ergonômicos (amarelo):** postura, repetição, ritmo.
- **De acidentes (azul):** máquina sem proteção, eletricidade.

## Ordem de proteção
Eliminar o risco, substituir, medidas de engenharia e **proteção coletiva**, medidas administrativas e, por último, **EPI**.

## Normas regulamentadoras
- **NR-1:** gerenciamento de riscos ocupacionais e PGR, com atenção também a fatores psicossociais.
- **NR-4:** SESMT. **NR-5:** CIPA, que também previne assédio.
- **NR-6:** EPI. O empregador fornece de graça, adequado e com Certificado de Aprovação, treina e fiscaliza. O empregado usa, guarda e comunica defeitos.
- **NR-7:** PCMSO e exames admissional, periódico, de retorno, de mudança de risco e demissional.
- **NR-9:** agentes físicos, químicos e biológicos. **NR-10:** eletricidade.
- **NR-12:** máquinas. **NR-15:** insalubridade. **NR-16:** periculosidade.
- **NR-17:** ergonomia. **NR-18:** construção. **NR-23:** incêndios. **NR-32:** saúde.
- **NR-33:** espaço confinado. **NR-35:** trabalho acima de **2 metros** com risco de queda.

## Incêndio
Elementos: combustível, comburente, calor e reação em cadeia.
- **Classe A:** sólidos. Água.
- **B:** líquidos inflamáveis. Pó químico, CO₂ ou espuma.
- **C:** equipamento energizado. CO₂ ou pó. **Nunca água.**
- **D:** metais combustíveis. Pó especial.
- **K:** óleos e gorduras de cozinha. Agente específico.

Extinção por resfriamento, abafamento, isolamento e quebra da reação.

> Desligado da energia, o equipamento deixa de ser classe C e passa a ser tratado conforme o material, em geral classe A.`],
[/construcao civil|obras? (civis|publicas|de engenharia)|canteiro|fundac(ao|oes)|concreto|alvenaria|instalac(ao|oes) (prediais|hidr|eletric)|orcamento de obras|cronograma fisico|\bbdi\b|\bsinapi\b|projeto (basico|executivo|arquitetonico)|desenho tecnico|materiais de construcao|topografia|estruturas de/, null, 'Noções de construção civil e obras públicas', `## Fases de uma obra
Estudos preliminares, projetos, orçamento e cronograma, serviços iniciais, fundação, estrutura, vedação, instalações, revestimento, acabamento e entrega.

## Projetos
- **Anteprojeto:** ideia geral com elementos para avaliar custo e solução.
- **Projeto básico:** nível de precisão suficiente para definir e orçar a obra.
- **Projeto executivo:** detalhes completos para a execução.
- **Compatibilização:** identifica conflitos entre arquitetura, estrutura e instalações. O **BIM** facilita essa análise.

A Lei nº 14.133/2021 prevê, em regra, licitação com projeto executivo e adota matriz de riscos em contratações de grande vulto e nos regimes integrada e semi-integrada.

## Fundações
- **Rasas ou diretas:** sapata, bloco, radier, viga de fundação.
- **Profundas:** estacas e tubulões.

A escolha depende da carga e do solo. A sondagem **SPT** mede a resistência do solo.

## Concreto
Cimento, areia, brita, água e aditivos. O **concreto armado** une concreto (compressão) e aço (tração).
- **Slump test:** consistência do concreto fresco.
- **fck:** resistência característica à compressão, em geral aos **28 dias**.
- **Cura:** mantém a umidade e reduz fissuras.
- Mais água na mistura reduz a resistência.
- **Cobrimento:** protege a armadura contra corrosão.

## Orçamento
- **Custo direto:** material, mão de obra e equipamentos.
- **BDI:** percentual que cobre despesas indiretas, tributos, risco e lucro.
- Preço = custo direto × (1 + BDI).
- Referências: **SINAPI** (edificações) e **SICRO** (transportes).
- **Curva ABC:** destaca os itens de maior valor.

## Planejamento
**Cronograma físico-financeiro** relaciona etapas, prazos e valores. No **PERT/CPM**, o **caminho crítico** é a sequência sem folga: atraso nele atrasa a obra.

## Instalações
- **Água fria:** ramal, reservatório, barrilete, colunas. **Esgoto:** ramal, tubo de queda, coletor; o sifão barra gases.
- **Elétrica:** disjuntor protege contra sobrecarga e curto; o **DR** protege pessoas contra choque. Potência = tensão × corrente.

## Desenho técnico
Escala 1:50: 1 cm no papel equivale a 50 cm reais. Planta baixa é corte horizontal a cerca de 1,5 m do piso.

## Fiscalização
Diário de obras, medições do que foi executado, ART (engenharia) ou RRT (arquitetura), recebimento provisório e definitivo. A garantia de solidez e segurança é de no mínimo **5 anos**.

> 1:50 é escala maior que 1:100. Quanto maior o denominador, menor o desenho.`],
[/secretariado|secretario executivo|gestao de agenda|organizacao de (reunioes|eventos|viagens)|\breuni(ao|oes)\b|cerimonial|protocolo de eventos|rotinas? administrativas?|tecnicas secretariais/, null, 'Rotinas administrativas, reuniões e eventos', `## Agenda
Registre compromisso, local, horário, participantes e assunto. Deixe intervalos, confirme na véspera e mantenha versões sincronizadas. Conflitos são resolvidos por prioridade e com aviso às pessoas afetadas.

## Prioridades (matriz de Eisenhower)
- **Importante e urgente:** fazer já.
- **Importante e não urgente:** planejar.
- **Urgente e não importante:** delegar, se possível.
- **Nem uma nem outra:** eliminar.

## Reuniões
- **Antes:** definir objetivo, participantes, pauta, local e material. Convocar com antecedência.
- **Durante:** cumprir o horário e a pauta, registrar decisões.
- **Depois:** distribuir a ata e acompanhar as tarefas.

**Pauta** é a lista de assuntos. **Ata** é o registro fiel do que ocorreu, sem emendas ou rasuras; no texto manuscrito, o erro é corrigido com "digo", e, se percebido depois, com "em tempo".

## Eventos
Fases: concepção, pré-evento, evento e pós-evento.
- **Palestra:** um expositor. **Mesa-redonda:** debate entre especialistas com moderador. **Painel:** visões diferentes sobre um tema. **Simpósio:** apresentações de especialistas sobre um tema. **Seminário:** exposição e debate. **Workshop:** atividade prática. **Congresso:** grande encontro de uma área.

## Cerimonial
O Decreto nº 70.274/1972 traz a ordem de precedência. O lugar de honra é o centro da mesa; o segundo lugar fica à **direita** dele. A direita é definida por quem está à mesa olhando para o público.

**Bandeira Nacional:** ocupa lugar de honra, no centro ou à direita.

## Viagens
Conferir documentos, passagens, hospedagem, diárias, roteiro e prestação de contas.

## Documentos recebidos
Receber, registrar, distribuir, acompanhar e arquivar. Correspondência **particular** ou **sigilosa** não é aberta pelo protocolo.

> Pauta vem antes da reunião; ata, depois. Bancas costumam trocar os dois.`],
[/historia d[eoa]|geografia d[eoa]|aspectos (historicos|geograficos|culturais)|realidade (brasileira|local)|formacao (economica|historica)/, null, 'História e geografia do Brasil: linha do tempo', `Este resumo cobre a base nacional. Para história e geografia do seu estado ou município, use os dados do IBGE Cidades e o site oficial da prefeitura ou do governo.

## Colônia (1500 a 1822)
Pau-brasil, capitanias hereditárias (1534), governo-geral (1549), açúcar com trabalho escravo no Nordeste, mineração no século XVIII. Revoltas: Inconfidência Mineira (1789) e Conjuração Baiana (1798). Em 1808, a família real chega ao Rio de Janeiro e abre os portos.

## Império (1822 a 1889)
Constituição de 1824, com Poder Moderador. Regência e revoltas: Cabanagem, Balaiada, Sabinada e Farroupilha. Segundo Reinado: café, Guerra do Paraguai (1864 a 1870), imigração. Leis: Eusébio de Queirós (1850), Ventre Livre (1871), Sexagenários (1885) e Áurea (1888).

## República
- **República Velha (1889 a 1930):** Constituição de 1891, coronelismo, política do café com leite. Canudos, Contestado, tenentismo.
- **Era Vargas (1930 a 1945):** voto feminino (1932), Estado Novo (1937), CLT (1943), indústria de base.
- **1946 a 1964:** Plano de Metas de JK e Brasília (1960).
- **Ditadura militar (1964 a 1985):** AI-5 (1968), milagre econômico, Lei da Anistia (1979), Diretas Já (1984).
- **Nova República:** Constituição de 1988, Plano Real (1994).

## Geografia física
- **Biomas:** Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal. A Amazônia é o maior.
- **Relevo:** planaltos, planícies e depressões, com altitudes modestas.
- **Climas:** equatorial, tropical, semiárido, tropical de altitude, tropical úmido e subtropical.
- **Rios:** Amazonas, Tocantins, São Francisco, Paraná, Paraguai e Uruguai.

## População
Cerca de 203 milhões no Censo de 2022, com maioria urbana, crescimento lento e envelhecimento. O Sudeste é a região mais populosa.

## Economia
Agropecuária forte em soja, milho, café, cana e carne; mineração de ferro; petróleo no pré-sal; serviços com maior peso no PIB.

> Em prova local, a banca costuma cobrar fundação, símbolos, municípios vizinhos, economia e pontos turísticos. Consulte a fonte oficial da sua cidade.`]
  );
})();
