import type { Catalog } from "../../types";

/**
 * Marketing — pt-PT inclusivo. Mesmas chaves que `en/marketing.ts`.
 *
 * Notas de tradução:
 * - "Members" → *pessoas* / *pessoas da comunidade*, nunca *Membros*.
 * - Registo `tu`, caloroso, nunca `você`.
 * - Prioridade de formas inclusivas: reformulação neutra primeiro (*pessoa*,
 *   *quem*); segunda pessoa/imperativo; formas em `-e` (*avalizade*,
 *   *removide*, *obrigade*) só quando a reformulação neutra não chega e o
 *   texto se dirige diretamente à pessoa; nunca `@`/`x`, nunca masculino
 *   como falso neutro.
 * - Marca QueerPulse, nomes próprios (bairros, ILGA Portugal, siglas legais
 *   como RGPD/CNPD) ficam iguais.
 */
export const marketing: Catalog = {
  // ── Sobre ──────────────────────────────────────────────────────────────
  "about.meta.title":
    "Sobre a QueerPulse: uma rede pequena, gerida por quem faz parte dela",
  "about.meta.description":
    "A QueerPulse é uma pequena plataforma comunitária queer em Lisboa, feita de votos de confiança: sem anúncios, sem algoritmo, sem crescimento pelo crescimento. Aquilo em que acreditamos, e quem a gere.",
  "about.hero.eyebrow": "Sobre",
  "about.hero.title": "Uma plataforma construída <em>com propósito.</em>",
  "about.hero.sub":
    "Um espaço calmo que respeita a tua atenção. Um lugar pequeno e pensado com cuidado, feito para acolher esta comunidade e retribuir-lhe.",
  "about.why.eyebrow": "Porque existimos",
  "about.why.title": "Construímos aquilo <em>de que precisávamos.</em>",
  "about.why.p1":
    "A QueerPulse começou como uma frustração que tínhamos de resolver. Todas as plataformas onde tentámos construir comunidade estavam desenhadas para prender a nossa atenção e otimizadas para o tempo passado na app, sem querer saber se nos encontrávamos de facto.",
  "about.why.p2":
    "Por isso, um pequeno grupo de nós (profissionais, pessoas que organizam, artistas) decidiu construir a alternativa com as próprias mãos: uma rede pensada para a confiança, onde o objetivo é a conexão.",
  "about.why.p3": "Assim cresce mais devagar. É mesmo essa a ideia.",
  "about.difference.eyebrow": "A diferença",
  "about.difference.title": "O que <em>não estamos a construir.</em>",
  "about.contrast.them.label": "Noutros sítios",
  "about.contrast.us.label": "QueerPulse",
  "about.contrast.them.attention": "Otimizado para prender a tua atenção",
  "about.contrast.them.algorithm": "Um algoritmo decide o que vês",
  "about.contrast.them.signup": "Qualquer pessoa se inscreve com um email",
  "about.contrast.them.growth": "Crescimento a qualquer custo",
  "about.contrast.them.value": "Os teus dados são o produto",
  "about.contrast.us.noTracking":
    "Não rastreamos o que clicas nem quanto tempo ficas",
  "about.contrast.us.feedIsYours":
    "O teu feed mostra só as comunidades a que te juntaste",
  "about.contrast.us.vouched":
    "Cada pessoa entra com um voto de confiança de alguém que já está cá",
  "about.contrast.us.growthPace":
    "O crescimento acompanha o ritmo dos votos de confiança",
  "about.contrast.us.valueStays":
    "A adesão não tem custo, e não vendemos nada sobre ti",
  "about.beliefs.eyebrow": "No que acreditamos",
  "about.beliefs.title": "Os valores por trás de <em>cada decisão.</em>",
  "about.values.smallByDesign.title": "Pequena por opção",
  "about.values.smallByDesign.body":
    "Preferimos continuar a ser uma comunidade que funciona a tornarmo-nos uma plataforma que não funciona. O crescimento nunca é o objetivo por si só.",
  "about.values.infrastructure.title": "Construímos infraestrutura",
  "about.values.infrastructure.body":
    "Estamos a construir a estrutura de base de que a comunidade queer precisa: apresentações, espaços seguros, entreajuda.",
  "about.values.communityEconomy.title": "Uma economia comunitária",
  "about.values.communityEconomy.body":
    "O dinheiro entre pessoas da comunidade vai diretamente para quem se destina. A música comprada no Studio é paga diretamente a quem a criou, e o dinheiro nunca passa pela QueerPulse.",
  "about.values.communityOwns.title": "A comunidade é dona do seu espaço",
  "about.values.communityOwns.body":
    "As decisões sobre esta plataforma são tomadas às claras, com quem a usa.",
  "about.values.noDataEconomy.title": "Sem economia de dados",
  "about.values.noDataEconomy.body":
    "Não vendemos atenção nem dados pessoais a anunciantes. Não há terceiros para quem estejamos a construir isto.",
  "about.values.accessNotEarned.title":
    "O acesso não se ganha a dar espetáculo",
  "about.values.accessNotEarned.body":
    "Entras pela confiança: um voto de confiança, ou um convite de alguém que já cá está.",
  "about.stand.eyebrow": "Onde nos posicionamos",
  "about.stand.title": "A libertação queer é <em>indivisível.</em>",
  "about.stand.p1":
    "A interseccionalidade é a totalidade da política queer. Raça, classe, deficiência, estatuto migratório e género determinam quem tem segurança e a quem se pede que espere por ela. Uma plataforma que serve apenas pessoas queer brancas, cis, sem deficiência, com documentos e com conforto material percebeu mal a palavra comunidade.",
  "about.stand.p2":
    "Pomos isto em prática em quem convidamos, em quem modera, nas queixas que levamos a sério e nas lutas que nomeamos em voz alta, mesmo quando isso nos faz perder dinheiro ou pessoas da comunidade.",
  "about.stand.intersectionalityLink":
    "Lê como as pessoas da comunidade descrevem a vida nestas interseções",
  "about.stand.trans.title": "Sobre as vidas trans",
  "about.stand.trans.p1":
    "As mulheres trans são mulheres. Os homens trans são homens. As pessoas não binárias são não binárias, e as pessoas intersexo existem. Nada disto está em debate aqui.",
  "about.stand.trans.p2":
    "Há um projeto que diz falar em nome das pessoas LGB enquanto faz pressão contra o T. Costuma apresentar-se como proteção das mulheres, das crianças ou da atração pelo mesmo sexo, e pede a toda a gente que trate o lugar das pessoas trans nesta comunidade como uma questão em aberto. Para nós, é assunto arrumado. Um grupo que trabalha para separar o T do resto de nós está a trabalhar contra as pessoas da nossa comunidade, e vamos dizê-lo.",
  "about.stand.trans.p3":
    "Funciona como o pinkwashing. O pinkwashing usa os nossos direitos para fazer um Estado parecer civilizado, e isto usa a segurança das mulheres para fazer a exclusão das pessoas trans parecer proteção.",
  "about.stand.trans.commitment.notADebate.title":
    "A presen\u00e7a de pessoas trans n\u00e3o \u00e9 tema de debate.",
  "about.stand.trans.commitment.notADebate.body":
    "Não acolhemos discussões dos “dois lados” sobre se as pessoas da comunidade merecem direitos, nem as abrimos em nome do equilíbrio.",
  "about.stand.trans.commitment.exclusion.title":
    "A defesa da exclus\u00e3o de pessoas trans \u00e9 uma violação do C\u00f3digo de Conduta.",
  "about.stand.trans.commitment.exclusion.body":
    'Criticar um Estado é discurso político. Fazer campanha para afastar pessoas trans da comunidade viola o Código de Conduta, chame-se o que se chamar, "crítica de género" incluída.',
  "about.stand.trans.commitment.exclusion.link": "L\u00ea as diretrizes",
  "about.stand.trans.commitment.selfId.title":
    "A autodetermina\u00e7\u00e3o \u00e9 a norma aqui.",
  "about.stand.trans.commitment.selfId.body":
    "Aqui ninguém te vai pedir que proves o teu género, e isso inclui a moderação.",
  "about.stand.trans.commitment.selfId.link":
    "L\u00ea o guia de sa\u00fade trans",
  "about.stand.position.sexWork.title": "Trabalho sexual \u00e9 trabalho.",
  "about.stand.position.sexWork.body":
    "As pessoas trabalhadoras do sexo fazem parte da comunidade nos mesmos termos que toda a gente. Defendemos a descriminalização porque é o que as mantém vivas. Quem as quer fora dos espaços queer costuma querer as pessoas trans fora também, e usa os mesmos argumentos.",
  "about.stand.position.migration.title":
    "A migra\u00e7\u00e3o \u00e9 uma quest\u00e3o queer.",
  "about.stand.position.migration.body":
    "As pessoas queer migram para sobreviver. O sistema de asilo e residência em Portugal é lento de formas que estragam vidas, e o racismo contra pessoas brasileiras, dos PALOP e do sul da Ásia aparece nos espaços queer daqui com a mesma facilidade que em qualquer outro lado. A extrema-direita, que cresceu depressa em Portugal, quer tornar tudo isto ainda pior.",
  "about.stand.position.migration.link":
    "L\u00ea o guia de interseccionalidade",
  "about.stand.position.hiv.title":
    "I = I, e a serofobia \u00e9 discrimina\u00e7\u00e3o.",
  "about.stand.position.hiv.body":
    "Indetetável significa intransmissível. O estado serológico de cada pessoa pertence-lhe, ninguém tem o direito de exigir que o revele, e tratar o estado serológico como motivo de exclusão ultrapassa a mesma linha vermelha que qualquer outra discriminação.",
  "about.stand.position.hiv.link": "Recursos de sa\u00fade sexual",
  "about.stand.principle.title": "Quando falamos, e quando n\u00e3o falamos",
  "about.stand.principle.body":
    "Falamos quando a nossa comunidade é diretamente afetada, ou quando alguém usa a identidade queer para disfarçar o mal que faz. É por isso que estas posições estão nesta página e a maior parte das notícias não está. Se achas que nos calámos sobre alguma coisa quando devíamos ter falado, pede-nos contas com base neste critério.",
  "about.stand.palestine.title": "Sobre a Palestina",
  "about.stand.palestine.p1":
    "Israel está a cometer um genocídio contra o povo palestiniano em Gaza. Dizemo-lo com todas as letras porque há muita pressão para suavizar isto. A QueerPulse está ao lado do povo palestiniano, e de toda a gente que trabalha pelo fim da ocupação e do cerco.",
  "about.stand.palestine.p2":
    "Também recusamos que as nossas vidas sirvam de cobertura para isso. O pinkwashing aponta os direitos LGBTQ+ como prova de que um Estado é civilizado enquanto esse mesmo Estado bombardeia, esfomeia e desloca pessoas. A segurança queer não é desculpa para destruir ninguém, e fazemos frente a quem a tente usar assim.",
  "about.stand.commitment.speech.title":
    "A defesa da Palestina é bem-vinda aqui.",
  "about.stand.commitment.speech.body":
    "Criticar Israel, o seu governo, o seu exército ou a sua ideologia é discurso político e fica publicado. Removemos os ataques a pessoas: antissemitismo, racismo antipalestiniano e assédio por nacionalidade, etnia ou religião.",
  "about.stand.commitment.speech.link": "Lê as diretrizes",
  "about.stand.commitment.money.title": "Não aceitamos dinheiro cúmplice.",
  "about.stand.commitment.money.body":
    "Sem patrocínio, financiamento ou parceria de empresas ou instituições materialmente cúmplices da ocupação.",
  // ── Diálogos dos links da página Sobre ──────────────────────────────────
  // Cada bloco é o resumo mostrado quando um dos links de referência da página
  // abre o <AboutLinkModal> em vez de navegar. Escrito para a afirmação que o
  // levantou, por isso as duas entradas das diretrizes diferem embora ambas
  // apontem para a mesma cláusula. Registo: aboutLinks.data.ts.
  "about.linkModal.intersections.eyebrow": "Interseccionalidade",
  "about.linkModal.intersections.label": "Viver nas interseções",
  "about.linkModal.intersections.title":
    "Mais do que uma coisa <em>ao mesmo tempo.</em>",
  "about.linkModal.intersections.lead":
    "O guia em que esta posição assenta: como a raça, a fé, a classe e a deficiência se cruzam com a experiência queer em Lisboa, nas palavras de quem a vive.",
  "about.linkModal.intersections.p1":
    "Ser queer e uma pessoa racializada, queer e crente, queer e da classe trabalhadora, queer e com deficiência: estas identidades não se empilham de forma arrumada. O guia existe para as pessoas da comunidade que vivem isso, e como compromisso visível de que ser queer abrange muitos tipos de pessoa.",
  "about.linkModal.intersections.p2":
    "É construído a partir de vozes da comunidade, com organizações e recursos ligados a cada secção, e cresce à medida que a comunidade o vai completando.",
  "about.linkModal.intersections.point.race.title": "Raça e etnia.",
  "about.linkModal.intersections.point.race.body":
    "A história colonial de Portugal molda esta cidade de formas que são óbvias para quem as vive. A secção fala de atravessar espaços queer como pessoa racializada, e dos grupos QTIPOC que existem por cá.",
  "about.linkModal.intersections.point.faith.title": "Fé e religião.",
  "about.linkModal.intersections.point.faith.body":
    "Um contexto católico em mudança, outras tradições, e as pessoas da comunidade que conciliam fé e experiência queer. A laicidade também cabe aqui.",
  "about.linkModal.intersections.point.class.title": "Classe e economia.",
  "about.linkModal.intersections.point.class.body":
    "A vida social queer tem um carácter de classe de que ninguém fala. A secção aponta a subida de custos em Lisboa e o que fazemos quanto ao acesso: eventos que quem organiza pode tornar gratuitos ou de contribuição livre, um fórum gratuito e uma adesão sem custo.",
  "about.linkModal.intersections.cta":
    "Lê o guia completo de interseccionalidade",

  "about.linkModal.guidelinesExclusion.eyebrow": "Diretrizes da comunidade",
  "about.linkModal.guidelinesExclusion.label": "Onde acaba o discurso político",
  "about.linkModal.guidelinesExclusion.title":
    "O discurso político <em>continua político.</em>",
  "about.linkModal.guidelinesExclusion.lead":
    "A regra das diretrizes em que este compromisso assenta e as linhas vermelhas ao lado dela.",
  "about.linkModal.guidelinesExclusion.p1":
    "Criticar Israel, o seu governo, o seu exército ou a sua ideologia é discurso político e fica publicado. Passa a ser uma violação do Código de Conduta quando se dirige a uma pessoa.",
  "about.linkModal.guidelinesExclusion.p2":
    "Fazer campanha para retirar pessoas trans desta comunidade é uma violação do Código de Conduta, seja qual for a formulação.",
  "about.linkModal.guidelinesExclusion.point.hardLines.title":
    "Sempre uma violação do Código de Conduta.",
  "about.linkModal.guidelinesExclusion.point.hardLines.body":
    "Assédio, divulgação de dados pessoais, expor a orientação ou identidade de alguém sem consentimento, ameaças, partilhar conversas ou fotos privadas, e discriminação em qualquer base protegida.",
  "about.linkModal.guidelinesExclusion.point.bothDirections.title":
    "Um teste, aplicado pela moderação.",
  "about.linkModal.guidelinesExclusion.point.bothDirections.body":
    "A publicação dirige-se a um Estado e à sua conduta, ou a uma pessoa e a quem ela é? Esta pergunta decide todas as denúncias deste tipo.",
  "about.linkModal.guidelinesExclusion.point.reporting.title":
    "Quem denuncia tem apoio.",
  "about.linkModal.guidelinesExclusion.point.reporting.body":
    "A moderação lê todas as denúncias. As violações confirmadas levam a um aviso, suspensão ou remoção, e quem denunciou recebe atualizações em cada etapa.",
  "about.linkModal.guidelinesExclusion.cta": "Lê as diretrizes completas",

  "about.linkModal.transHealthcare.eyebrow": "Saúde trans · Portugal",
  "about.linkModal.transHealthcare.label": "Saúde trans em Portugal",
  "about.linkModal.transHealthcare.title":
    "O teu percurso, <em>passo a passo.</em>",
  "about.linkModal.transHealthcare.lead":
    "Um guia prático de cuidados de saúde de afirmação de género em Portugal, feito de conhecimento comunitário e mantido atual pela comunidade.",
  "about.linkModal.transHealthcare.p1":
    "Percorre os caminhos reais: hormonoterapia pelo SNS, hormonoterapia no privado, mudança legal de nome, menção de género e acesso a cirurgia. Cada um está dividido nos passos que vais mesmo dar, com o que levar, a quem ligar e o que esperar em cada consulta.",
  "about.linkModal.transHealthcare.p2":
    "Reflete o sistema tal como estava em junho de 2026 e é conhecimento comunitário, por isso confirma os tempos de espera atuais com a ILGA Portugal ou com o teu médico de família. A ILGA Portugal também oferece acompanhamento jurídico gratuito no processo do SNS, e o guia diz isso em todos os caminhos.",
  "about.linkModal.transHealthcare.point.hrt.title":
    "Hormonoterapia, pelo SNS ou no privado.",
  "about.linkModal.transHealthcare.point.hrt.body":
    "Inscrição no centro de saúde, a referenciação pelo médico de família, a avaliação na consulta de género, a prescrição e as análises que se seguem.",
  "about.linkModal.transHealthcare.point.legal.title":
    "Nome legal e menção de género.",
  "about.linkModal.transHealthcare.point.legal.body":
    "O processo da Lei n.º 38/2018 na Conservatória do Registo Civil, o prazo de espera, e a atualização dos documentos depois disso.",
  "about.linkModal.transHealthcare.point.clinicians.title":
    "Profissionais que afirmam quem és.",
  "about.linkModal.transHealthcare.point.clinicians.body":
    "Contactos essenciais, mais o Registo de Preços Solidários com profissionais de medicina geral e familiar e de psiquiatria que afirmam pessoas trans.",
  "about.linkModal.transHealthcare.cta": "Lê o guia completo de saúde trans",

  "about.linkModal.guidelinesSpeech.eyebrow": "Diretrizes da comunidade",
  "about.linkModal.guidelinesSpeech.label":
    "Como é moderada a defesa da Palestina",
  "about.linkModal.guidelinesSpeech.title": "O que fica, <em>e o que sai.</em>",
  "about.linkModal.guidelinesSpeech.lead":
    "A regra do discurso político e as linhas vermelhas ao lado dela.",
  "about.linkModal.guidelinesSpeech.p1":
    "A QueerPulse está ao lado do povo palestiniano. A defesa da libertação da Palestina é bem-vinda aqui e não a removemos por incomodar. Criticar Israel, o seu governo, o seu exército ou a sua ideologia é discurso político e fica publicado.",
  "about.linkModal.guidelinesSpeech.p2":
    "O que removemos é o ataque a uma pessoa. Culpar alguém pelos atos de um Estado por causa da sua etnia, religião ou nacionalidade é discriminação.",
  "about.linkModal.guidelinesSpeech.point.antisemitism.title":
    "Removemos o antissemitismo.",
  "about.linkModal.guidelinesSpeech.point.antisemitism.body":
    "Inclui as teorias da conspiração sobre pessoas judias e a culpabilização de pessoas judias da comunidade pelo que Israel faz.",
  "about.linkModal.guidelinesSpeech.point.antiPalestinian.title":
    "Removemos o racismo antipalestiniano.",
  "about.linkModal.guidelinesSpeech.point.antiPalestinian.body":
    "Inclui tratar pessoas palestinianas ou árabes da comunidade como suspeitas e assediar qualquer pessoa pela sua nacionalidade, etnia ou religião.",
  "about.linkModal.guidelinesSpeech.point.test.title": "Uma pergunta decide.",
  "about.linkModal.guidelinesSpeech.point.test.body":
    "A moderação pergunta a quem a publicação se dirige. Um Estado, um governo ou um exército pode ser criticado. Uma pessoa não pode ser atacada por quem é.",
  "about.linkModal.guidelinesSpeech.cta": "Lê as diretrizes completas",

  "about.linkModal.migration.eyebrow": "Interseccionalidade",
  "about.linkModal.migration.label": "Raça, migração e a Lisboa queer",
  "about.linkModal.migration.title":
    "Raça, migração e a <em>Lisboa queer.</em>",
  "about.linkModal.migration.lead":
    "A parte do guia de interseccionalidade em que esta posição se apoia.",
  "about.linkModal.migration.p1":
    "Ser uma pessoa queer racializada em Lisboa significa atravessar duas coisas ao mesmo tempo que os espaços dominantes raramente pensam em conjunto. A história colonial de Portugal molda esta cidade de formas visíveis para quem as vive e invisíveis para quem não as vive.",
  "about.linkModal.migration.p2":
    "O guia fala do que é preciso saber ao chegar, do que acontece quando os espaços queer tratam a raça como algo secundário, e dos grupos comunitários que existem para pessoas QTIPOC da comunidade.",
  "about.linkModal.migration.point.queerSpaces.title":
    "Quando ser queer não chega.",
  "about.linkModal.migration.point.queerSpaces.body":
    "O que as pessoas da comunidade descrevem sobre o racismo dentro dos espaços queer daqui, e as diretrizes que tornam isso denunciável.",
  "about.linkModal.migration.point.arriving.title": "Chegar a Portugal.",
  "about.linkModal.migration.point.arriving.body":
    "A história colonial, como pesa sobre pessoas brasileiras, dos PALOP e do sul da Ásia, e onde encontrar quem já fez este caminho antes de ti.",
  "about.linkModal.migration.point.cost.title": "O custo como barreira.",
  "about.linkModal.migration.point.cost.body":
    "A subida de custos em Lisboa, o carácter de classe da vida social queer, e as medidas de acesso a que nos obrigamos.",
  "about.linkModal.migration.cta": "Lê o guia completo de interseccionalidade",

  "about.linkModal.sexualHealth.eyebrow": "Saúde sexual",
  "about.linkModal.sexualHealth.label": "Recursos de saúde sexual",
  "about.linkModal.sexualHealth.title":
    "Indetetável = <em>Intransmissível.</em>",
  "about.linkModal.sexualHealth.lead":
    "Testagem, PrEP e recursos sobre VIH em Lisboa, com um diretório de clínicas avaliado pela comunidade.",
  "about.linkModal.sexualHealth.p1":
    "As pessoas que vivem com VIH e estão em tratamento eficaz, com carga viral indetetável, não podem transmitir o VIH sexualmente. Está cientificamente estabelecido e é reconhecido pelo CDC, pela OMS e por mais de 400 organizações de saúde em todo o mundo.",
  "about.linkModal.sexualHealth.p2":
    "O tratamento para o VIH é gratuito para todas as pessoas residentes através do SNS, e 97% de quem está em tratamento em Portugal atinge carga viral indetetável em seis meses.",
  "about.linkModal.sexualHealth.point.testing.title": "Onde fazer o teste.",
  "about.linkModal.sexualHealth.point.testing.body":
    "Clínicas em Lisboa avaliadas pela comunidade, filtráveis por gratuito/SNS, ONG, farmácia e privado, com o que cada uma testa e o que levar.",
  "about.linkModal.sexualHealth.point.prep.title": "PrEP através do SNS.",
  "about.linkModal.sexualHealth.point.prep.body":
    "Gratuita para quem é elegível e mais de 99% eficaz quando tomada corretamente. O guia percorre a avaliação de elegibilidade, as análises e a prescrição.",
  "about.linkModal.sexualHealth.point.living.title": "Viver com VIH.",
  "about.linkModal.sexualHealth.point.living.body":
    "Informação atual, serviços de apoio, e respostas às perguntas que mais medo dá fazer.",
  "about.linkModal.sexualHealth.cta": "Lê o guia completo de saúde sexual",

  "about.linkModal.governanceOverview.eyebrow": "Governação e transparência",
  "about.linkModal.governanceOverview.label": "Como a QueerPulse é governada",
  "about.linkModal.governanceOverview.title":
    "Como gerimos isto, e quem <em>decide.</em>",
  "about.linkModal.governanceOverview.lead":
    "Como a QueerPulse funciona hoje: quem modera, como funcionam as moções e o que ainda está a ser redigido.",
  "about.linkModal.governanceOverview.p1":
    "O funcionamento do dia a dia, moderação incluída, está a cargo da equipa voluntária. Qualquer decisão de moderação pode ser contestada uma vez, no prazo de 14 dias, e o recurso é analisado por uma pessoa moderadora que não fez parte da decisão original. Queremos decidir cada recurso no prazo de 7 dias.",
  "about.linkModal.governanceOverview.p2":
    "Queremos responder a cada denúncia dentro de um prazo definido pela sua gravidade: 1 hora, 24 horas, 3 dias ou 7 dias. O Relatório de Transparência publica os números de moderação de cada trimestre civil.",
  "about.linkModal.governanceOverview.point.council.title":
    "O conselho consultivo.",
  "about.linkModal.governanceOverview.point.council.body":
    "Está a ser nomeado um conselho consultivo. Os seus lugares aparecem na página de Governação assim que forem preenchidos.",
  "about.linkModal.governanceOverview.point.finances.title":
    "Contas às claras.",
  "about.linkModal.governanceOverview.point.finances.body":
    "As receitas e despesas aparecem na secção de Finanças da página de Governação quando a equipa voluntária as introduz. As regras sobre como o dinheiro é recebido e gasto estão a ser redigidas.",
  "about.linkModal.governanceOverview.point.proposals.title":
    "Moções e votações.",
  "about.linkModal.governanceOverview.point.proposals.body":
    "As pessoas da comunidade podem abrir uma moção na página de Governação. Precisa de coassinaturas de outras pessoas da comunidade e de uma análise da nossa equipa para chegar a votação, e cada moção mostra a sua contagem e o seu resultado.",
  "about.linkModal.governanceOverview.cta":
    "Vê a página de governação completa",

  "about.who.eyebrow": "Quem está por trás disto",
  "about.who.title": "Construída pela <em>comunidade, para a comunidade.</em>",
  "about.who.p1":
    "A QueerPulse é gerida por quem a usa: uma pequena equipa fundadora e um círculo crescente de pessoas que ajudam a definir o que vem a seguir.",
  "about.who.p2":
    "Não temos capital de risco à procura de retorno. A QueerPulse é um coletivo voluntário e a adesão não tem custo.",
  "about.contactStrip.title": "Perguntas? <em>Estamos por cá.</em>",
  "about.contactStrip.body":
    "Sem pedidos de suporte perdidos numa fila. A nossa equipa lê o que envias.",
  "about.contactStrip.contactCta": "Contacta-nos",
  "about.contactStrip.governanceCta": "Lê como nos governamos",
  "about.outro.title": "Vem ver <em>com os teus próprios olhos.</em>",
  "about.outro.sub":
    "A melhor forma de perceber a QueerPulse é fazer parte dela.",
  "about.outro.memberTitle": "Ainda bem que <em>estás cá.</em>",
  "about.outro.memberSub":
    "Vê o que as pessoas da comunidade estão a partilhar, a planear e a conversar agora mesmo.",
  "about.outro.memberCta": "Abrir o teu feed",

  // ── Ativismo ───────────────────────────────────────────────────────────
  "activism.backToVolunteer": "Voltar ao voluntariado",
  "activism.meta.title":
    "Ativismo com a QueerPulse: formas de te envolveres em Lisboa",
  "activism.meta.description":
    "Um guia prático de ativismo queer em Lisboa: por onde começar, o que uma competência pode fazer, como mobilizar e as organizações parceiras que já estão no terreno.",
  "activism.hero.eyebrow": "Ativismo",
  "activism.hero.title": "Cuidar da comunidade é <em>político.</em>",
  "activism.hero.sub":
    "Formas de te envolveres, perto e mais longe: de uma tarde de terça-feira a um compromisso permanente.",
  "activism.nav.onThisPage": "Nesta página",
  "activism.nav.start": "Por onde começar",
  "activism.nav.local": "Localmente",
  "activism.nav.skills": "Traz uma competência",
  "activism.nav.mobilise": "Mobilizar",
  "activism.nav.feel": "Como te sentes",
  "activism.nav.orgs": "Organizações parceiras",
  "activism.nav.volunteer": "Voluntariado",
  "activism.conviction.local.word": "Local.",
  "activism.conviction.local.rest":
    "A mudança começa na comunidade em que já estás.",
  "activism.conviction.real.word": "Real.",
  "activism.conviction.real.rest": "Algo que te custa alguma coisa.",
  "activism.conviction.yours.word": "Teu.",
  "activism.conviction.yours.rest":
    "Escolhe a forma que cabe na tua vida agora.",
  "activism.start.title": "Por onde <em>começar</em>",
  "activism.start.p1":
    "Não precisas de deixar o emprego nem de te filiares num partido. O ativismo cabe numa tarde.",
  "activism.start.p2":
    "Aqui tens uma escada. Escolhe o degrau que corresponde ao que tens para dar este mês.",
  "activism.start.step1.title": "Aparece uma vez",
  "activism.start.step1.body":
    "Vai a um evento, uma vigília, uma reunião comunitária. A presença é o primeiro ato.",
  "activism.start.step2.title": "Dá algumas horas",
  "activism.start.step2.body":
    "Escolhe um turno recorrente: uma linha de apoio, uma tarde de sensibilização, uma banca num evento.",
  "activism.start.step3.title": "Traz uma competência",
  "activism.start.step3.body":
    "Design, código, cozinha, trabalho de cuidado: as organizações precisam de tudo isso, cada competência conta.",
  "activism.start.step4.title": "Compromete-te",
  "activism.start.step4.body":
    "Entra para a direção de uma associação, lidera uma campanha, orienta quem quer aprender a organizar-se.",
  "activism.local.title": "Localmente, <em>em Lisboa</em>",
  "activism.local.p1":
    "As lutas mais próximas de casa raramente fazem manchete: habitação, acesso a cuidados de saúde, um espaço ameaçado.",
  "activism.skills.title": "Traz uma <em>competência</em>",
  "activism.skills.p1":
    "Cada organização abaixo precisa de mais do que gente de cartaz na mão. Precisa daquilo que sabes mesmo fazer.",
  "activism.skills.design.title": "Design",
  "activism.skills.design.body":
    "Materiais de campanha, zines, sinalética: trabalho visual que faz passar a mensagem.",
  "activism.skills.tech.title": "Tecnologia",
  "activism.skills.tech.body":
    "Sites, bases de dados, segurança digital para quem organiza e precisa de se proteger online.",
  "activism.skills.food.title": "Comida",
  "activism.skills.food.body":
    "Cozinhar para eventos, angariações de fundos e programas de refeições de entreajuda.",
  "activism.skills.care.title": "Trabalho de cuidado",
  "activism.skills.care.body":
    "Apoio entre pares, guarda de crianças durante reuniões, ver como estão as pessoas em dificuldade.",
  "activism.mobilise.title": "Como <em>mobilizar</em>",
  "activism.mobilise.p1":
    "<b>Aparece em força.</b> Traz alguém contigo. Os números mudam o que é politicamente possível.",
  "activism.mobilise.p2":
    "<b>Documenta o que vês.</b> Fotos e notas de uma ação contam mais tarde, para pedir responsabilidades e para a história.",
  "activism.mobilise.p3":
    "<b>Continua depois da marcha.</b> É no trabalho que se segue a uma manifestação que acontece a maior parte da mudança.",
  "activism.feel.title": "Como te <em>sentes</em>",
  "activism.feel.p1":
    "O esgotamento é real. Um ativismo que só tira e nada devolve não se aguenta, nem para ti nem para o movimento.",
  "activism.feel.p2":
    "Não faz mal recuar. Não faz mal fazeres menos do que achas que devias. Descansar faz parte do trabalho.",
  "activism.feel.banner.title": "Se estás perto do esgotamento",
  "activism.feel.banner.body":
    "Fala com o apoio entre pares antes de desapareceres de vez. Recuar com um plano é melhor do que desaparecer sem nenhum.",
  "activism.orgs.title": "Organizações <em>parceiras</em>",
  "activism.orgs.p1":
    "As organizações parceiras listadas na QueerPulse, cada uma com o seu próprio perfil.",
  "activism.volunteer.title": "Vagas <em>abertas</em>",
  "activism.volunteer.p1":
    "Oportunidades de voluntariado atuais das nossas organizações parceiras, atualizadas regularmente.",
  "activism.volunteer.seeRoleCta": "Ver a vaga",
  "activism.volunteer.seeAllCta": "Ver todas as vagas de voluntariado",
  "activism.outro.title": "Escolhe um degrau. <em>Começa hoje.</em>",
  "activism.outro.sub":
    "Todas as vagas estão no Quadro, que se atualiza à medida que as organizações publicam novas.",
  "activism.outro.seeBoardCta": "Ver o quadro de voluntariado",

  // ── Código de Conduta ──────────────────────────────────────────────────
  "coc.meta.title": "Código de Conduta da QueerPulse: o que é obrigatório",
  "coc.meta.description":
    "O Código de Conduta vinculativo da QueerPulse: seis compromissos que assumes ao aderir, o que conta como dano, como as denúncias são tratadas, e como recorrer.",
  "coc.hero.backLabel": "Governação",
  "coc.hero.eyebrow": "Código de Conduta",
  "coc.hero.title": "Como nos tratamos, <em>aqui dentro.</em>",
  "coc.hero.dek":
    "Este é o documento vinculativo, <b>de cumprimento obrigatório</b> e aplicado. Se uma denúncia for confirmada, é isto que usamos como referência.",
  "coc.distinction.thisPage.title": "Esta página",
  "coc.distinction.thisPage.body":
    "O <b>Código de Conduta</b>: o que é de cumprimento obrigatório, o que acontece quando é violado, como recorrer.",
  "coc.distinction.sister.title": "O seu documento irmão",
  "coc.distinction.sister.body":
    "As <b>Diretrizes da Comunidade</b> descrevem a cultura que estamos a construir. Esta página é a base da nossa atuação.",
  "coc.toc.scope": "Âmbito",
  "coc.toc.pact": "O pacto",
  "coc.toc.harm": "Sobre o que agimos",
  "coc.toc.enforce": "Aplicação",
  "coc.toc.appeal": "Recursos",
  "coc.toc.offplatform": "Conduta fora da plataforma",
  "coc.scope.title": "§01 <em>Âmbito</em>",
  "coc.scope.p1":
    "Este Código aplica-se a tudo na QueerPulse (<strong>publicações, mensagens, eventos, comentários, perfis</strong>) e à conduta fora da plataforma quando afeta diretamente a segurança de outra pessoa aqui.",
  "coc.scope.p2":
    "Aplica-se a todas as pessoas, <em>sem exceção</em>, incluindo quem fundou a plataforma, a equipa e a moderação.",
  "coc.scope.p3":
    "Não se aplica ao próprio desacordo. Estar em erro, ou ser impopular, não é uma violação. <em>Causar dano, é.</em>",
  "coc.pact.title": "§02 O <em>pacto</em>",
  "coc.pact.lead": "Seis compromissos que cada pessoa assume ao entrar.",
  "coc.pact.item01.title": "Mostramo-nos como somos",
  "coc.pact.item01.body":
    "Traz a tua identidade inteira. Ninguém aqui tem de representar uma versão mais palatável de si.",
  "coc.pact.item02.title": "Perguntamos antes de presumir",
  "coc.pact.item02.body":
    "Pronomes, limites, níveis de conforto: pergunta e confirma.",
  "coc.pact.item03.title": "Mantemos este espaço privado",
  "coc.pact.item03.body":
    "O que acontece aqui fica aqui, a menos que a pessoa envolvida diga o contrário.",
  "coc.pact.item04.title": "Ocupamos o espaço na medida certa",
  "coc.pact.item04.body":
    "Repara quando estás a dominar uma conversa. Abre espaço para vozes mais discretas.",
  "coc.pact.item05.title": "Reparamos o dano",
  "coc.pact.item05.body":
    "Um pedido de desculpa a sério muda o comportamento. As palavras sozinhas não bastam.",
  "coc.pact.item06.title": "Levamos o dano a quem pode agir",
  "coc.pact.item06.body":
    "Se algo estiver errado, avisa alguém que possa agir.",
  "coc.pact.closing":
    "Ninguém acerta nisto sempre. O pacto é o padrão pelo qual nos pedimos contas mutuamente quando falhamos.",
  "coc.harm.title": "§03 Sobre o que <em>agimos</em>",
  "coc.harm.actOnHeading": "Sobre o que agimos",
  "coc.harm.actOn.personalAttacks.lead": "Ataques pessoais.",
  "coc.harm.actOn.personalAttacks.rest":
    "Insultos, chamar nomes, ou visar a pessoa e deixar o argumento de lado.",
  "coc.harm.actOn.sustainedHarassment.lead": "Assédio continuado.",
  "coc.harm.actOn.sustainedHarassment.rest":
    "Contacto indesejado e repetido depois de se pedir para parar.",
  "coc.harm.actOn.doxxing.lead": "Doxxing.",
  "coc.harm.actOn.doxxing.rest":
    "Partilhar o nome real, localização, entidade patronal ou outra informação identificativa de alguém sem consentimento.",
  "coc.harm.actOn.intimidation.lead": "Intimidação.",
  "coc.harm.actOn.intimidation.rest":
    "Ameaças, implícitas ou explícitas, para silenciar ou assustar alguém.",
  "coc.harm.actOn.badFaithFraming.lead": "Distorção de má-fé.",
  "coc.harm.actOn.badFaithFraming.rest":
    "Deturpar deliberadamente o que alguém disse para virar a comunidade contra essa pessoa.",
  "coc.harm.frictionHeading": "Sobre o que não agimos",
  "coc.harm.friction.disagreement.lead": "Desacordo.",
  "coc.harm.friction.disagreement.rest":
    "Incluindo desacordo <em>forte</em>, expresso com respeito.",
  "coc.harm.friction.hurtFeelings.lead": "A mágoa, por si só.",
  "coc.harm.friction.hurtFeelings.rest":
    "O desconforto não é o mesmo que dano. Olhamos para o que foi realmente dito ou feito.",
  "coc.harm.friction.criticism.lead": "Críticas à plataforma.",
  "coc.harm.friction.criticism.rest":
    "Incluindo críticas a nós, que a gerimos.",
  "coc.harm.friction.politicalViews.lead":
    "Posições políticas que não partilhas.",
  "coc.harm.friction.politicalViews.rest":
    "Desde que não visem a identidade ou a segurança de outra pessoa.",
  "coc.harm.closing":
    "O que conta é o <em>impacto</em>. “Não foi essa a intenção” não anula o dano causado.",
  "coc.enforce.title": "§04 <em>Aplicação</em>",
  "coc.enforce.lead":
    "Uma escada gradual: a maioria das denúncias resolve-se no primeiro ou segundo degrau.",
  "coc.ladder.step1.title": "Uma palavra em privado",
  "coc.ladder.step1.body":
    "Uma pessoa moderadora contacta diretamente, de forma informal, antes de qualquer registo formal.",
  "coc.ladder.step2.title": "Um aviso formal",
  "coc.ladder.step2.body":
    "Documentado, associado à conta. <em>Um aviso mantém-se privado</em>. Não é divulgado.",
  "coc.ladder.step3.title": "Suspensão temporária",
  "coc.ladder.step3.body":
    "Um período de arrefecimento, de dias a semanas, consoante a gravidade.",
  "coc.ladder.step4.title": "Remoção de um espaço",
  "coc.ladder.step4.body":
    "Perda de acesso a um evento, comunidade ou canal específico, enquanto o resto da plataforma continua aberto.",
  "coc.ladder.step5.title": "Remoção da QueerPulse",
  "coc.ladder.step5.body":
    "Reservada para violações graves ou repetidas. <em>Sempre passível de recurso.</em>",
  "coc.report.title": "Como <em>denunciar</em>",
  "coc.report.body":
    "Cada denúncia é lida e tratada por uma pessoa. Procuramos responder dentro de um prazo definido pela gravidade, de 1 hora nas denúncias mais urgentes a 7 dias nas de menor gravidade.",
  "coc.report.fileCta": "Fazer uma denúncia",
  "coc.appeal.title": "§05 <em>Recursos</em>",
  "coc.appeal.p1":
    "Toda a decisão de aplicação pode ser contestada uma vez, no prazo de <strong>14 dias</strong>, junto de uma pessoa moderadora diferente da que tomou a decisão original.",
  "coc.appeal.p2":
    "Os recursos são decididos no prazo de <strong>7 dias</strong>. A decisão é final, mas a justificação é sempre partilhada contigo.",
  "coc.offplatform.title": "§06 Conduta <em>fora da plataforma</em>",
  "coc.offplatform.lead":
    "Este Código pode estender-se a comportamento fora da QueerPulse em duas situações.",
  "coc.offplatform.case1.lead": "Dano direto a uma pessoa da comunidade.",
  "coc.offplatform.case1.rest":
    "Assédio que começou aqui e continua noutra plataforma, dirigido a uma pessoa da QueerPulse.",
  "coc.offplatform.case2.lead": "Conduta pública que põe pessoas em risco.",
  "coc.offplatform.case2.rest":
    "Declarações ou ações públicas que fariam qualquer pessoa razoável <em>sentir-se insegura num evento contigo</em>.",
  "coc.offplatform.closing":
    "Isto é usado <em>raramente e com cuidado</em>. Nunca é uma licença geral para policiar a vida de alguém fora da plataforma.",
  "coc.version.downloadCta": "descarregar como texto",
  "coc.version.readManifesto": "ler o Manifesto",
  "coc.download.headerTitle": "Código de Conduta da QueerPulse",
  "coc.download.intro":
    "Esta é a versão em texto simples do Código de Conduta vinculativo. Consulta a página web para a versão formatada completa.",
  "coc.download.section01": "Âmbito",
  "coc.download.section02": "O pacto",
  "coc.download.section03": "Sobre o que agimos",
  "coc.download.section04": "Aplicação",
  "coc.download.section05": "Recursos",
  "coc.download.section06": "Conduta fora da plataforma",
  "coc.download.mockNote":
    "(Este ficheiro é um protótipo. O ficheiro final vai corresponder exatamente à página web.)",

  // ── Cookies ────────────────────────────────────────────────────────────
  "cookies.meta.title": "Política de Cookies e preferências da QueerPulse",
  "cookies.meta.description":
    "Todos os cookies que a QueerPulse usa e tudo o que guarda no teu dispositivo, com o nome completo, o que cada um faz e quanto tempo dura. Sem cookies de publicidade nem de análise.",
  "cookies.eyebrow": "Cookies",
  "cookies.h1": "Tudo o que <em>guardamos,</em> e porquê.",
  "cookies.sub":
    "A lista completa, em linguagem simples: todos os cookies que usamos e tudo o que fica no teu dispositivo. Quatro cookies iniciam a tua sessão e mantêm o site seguro. Uma coisa é opcional, e está desligada até dizeres o contrário.",
  "cookies.essential.title": "Estritamente necessários",
  "cookies.essential.body":
    "Necessários para iniciar a tua sessão e manter a tua conta segura. Sem eles o site não consegue distinguir os teus pedidos dos de outra pessoa, por isso não podem ser desligados.",
  "cookies.functional.title": "As tuas definições, no teu dispositivo",
  "cookies.functional.body":
    "Não são cookies: ficam no teu navegador e nunca nos são enviados. Guardam as escolhas que fizeste e o trabalho que não terminaste, por isso apagá-los faz perder as tuas definições e quaisquer rascunhos por enviar.",
  "cookies.monitoring.title": "Erros e falhas",
  "cookies.monitoring.body":
    "A única coisa que podes desligar, e já começa desligada. Nada é carregado nem guardado até a ativares nas tuas escolhas de privacidade.",
  "cookies.alwaysOn": "Sempre ativo",
  "cookies.optIn": "Desligado até o ativares",
  "cookies.columns.name": "Nome",
  "cookies.columns.storedWhere": "Guardado onde",
  "cookies.columns.expires": "Expira",
  "cookies.noAds.title": "Não temos anúncios",
  "cookies.noAds.body":
    "Por isso não há aqui categoria de publicidade, nem de análise. Nada nesta página traça o teu perfil nem te segue para outro site.",
  "cookies.summary.title": "O teu <em>resumo</em>",
  "cookies.summary.essential": "Cookies que usamos",
  "cookies.summary.functional": "Guardado no teu dispositivo",
  "cookies.summary.monitoring": "Relato de erros",
  "cookies.summary.count_one": "{count} entrada",
  "cookies.summary.count_other": "{count} entradas",
  "cookies.actions.managePreferences": "Gerir preferências",
  "cookies.info":
    "Gere as tuas escolhas de privacidade quando quiseres em <settingsLink>Definições</settingsLink>. Detalhe completo na <privacyLink>Política de Privacidade</privacyLink>.",
  "cookies.outro.title": "Perguntas sobre <em>os teus dados?</em>",
  "cookies.outro.sub":
    "A Política de Privacidade cobre tudo o que os cookies não cobrem.",
  "cookies.outro.cta": "Ler a Política de Privacidade",

  // ── Pedido de dados (DSAR) ─────────────────────────────────────────────
  "dsar.backToPrivacyLabel": "Política de Privacidade",
  "dsar.eyebrow": "Direitos sobre os dados",
  "dsar.h1": "Exerce os teus <em>direitos sobre os dados.</em>",
  "dsar.lead":
    "Ao abrigo do <b>RGPD</b>, podes pedir uma cópia dos teus dados, uma correção, ou a sua eliminação, <em>sem qualquer custo</em>.",
  "dsar.gdprStrip":
    "Este pedido é tratado ao abrigo dos artigos 15.º a 21.º do <b>RGPD</b>.",
  "dsar.rightLabel": "Que direito queres exercer?",
  "dsar.rights.access.label": "Direito de <em>acesso</em>",
  "dsar.rights.access.desc":
    "Obtém uma cópia de tudo o que a QueerPulse guarda sobre ti.",
  "dsar.rights.access.formTitle": "Pedir uma cópia dos teus dados",
  "dsar.rights.access.formSub":
    "Reunimos tudo o que está associado à tua conta e disponibilizamo-lo aqui para descarregares.",
  "dsar.rights.rectification.label": "Direito de retificação",
  "dsar.rights.rectification.desc":
    "Corrige informação sobre ti que esteja incorreta ou incompleta.",
  "dsar.rights.rectification.formTitle": "Pedir uma correção",
  "dsar.rights.rectification.formSub":
    "Diz-nos o que está errado e qual deve ser a informação correta.",
  "dsar.rights.erasure.label": "Direito ao <em>apagamento</em>",
  "dsar.rights.erasure.desc":
    "Pede-nos para eliminar os teus dados pessoais, dentro dos limites legais de retenção.",
  "dsar.rights.erasure.formTitle": "Pedir a eliminação dos teus dados",
  "dsar.rights.erasure.formSub":
    "Isto é diferente de eliminar a conta. Diz-nos exatamente o que queres que seja removido.",
  "dsar.rights.objection.label": "Direito de <em>oposição</em>",
  "dsar.rights.objection.desc":
    "Opõe-te a uma forma específica de usarmos os teus dados, como a monitorização de erros.",
  "dsar.rights.objection.formTitle": "Opor-te a um uso dos teus dados",
  "dsar.rights.objection.formSub":
    "Diz-nos a que tratamento de dados te opões.",
  "dsar.artPrefix": "Artigo {number}",
  "dsar.toast.showingForm": "A mostrar o formulário do Artigo {article}",
  "dsar.requestLabel": "Pedido:",
  "dsar.form.accountLabel": "A tua conta",
  "dsar.form.whatChanged.label": "O que precisa de mudar?",
  "dsar.form.whatChanged.helper":
    "Dá o máximo de detalhe possível. Isso acelera a análise.",
  "dsar.form.whatChanged.placeholder":
    "Descreve o que deve ser corrigido, eliminado, ou a que te opões",
  "dsar.form.scopeLabel": "Que dados abrange este pedido?",
  "dsar.scopes.profile.b": "Perfil",
  "dsar.scopes.profile.s": "Nome, biografia, fotos, pronomes",
  "dsar.scopes.connections.b": "Conexões",
  "dsar.scopes.connections.s": "Votos de confiança, convites, a tua rede",
  "dsar.scopes.activity.b": "Atividade",
  "dsar.scopes.activity.s": "Publicações, comentários, confirmações, mensagens",
  "dsar.scopes.membership.b": "Adesão",
  "dsar.scopes.membership.s": "A tua data de entrada e quem te convidou",
  "dsar.scopes.moderation.b": "Moderação",
  "dsar.scopes.moderation.s": "Denúncias que fizeste ou que te mencionam",
  "dsar.form.contextLabel": "Mais alguma coisa que devamos saber?",
  "dsar.form.contextPlaceholder": "Contexto adicional para a nossa equipa",
  "dsar.legalStrip":
    "Respondemos no prazo de <b>30 dias</b>, como a lei exige. Vê <link>retenção de dados</link> para saber por quanto tempo guardamos as coisas por norma.",
  "dsar.actions.info":
    "Cada pedido é revisto por uma pessoa da nossa equipa de privacidade. <b>O processo nunca é totalmente automatizado.</b>",
  "dsar.actions.submit": "Submeter pedido",
  "dsar.actions.submitting": "A enviar…",
  "dsar.past.heading": "Os teus pedidos anteriores",
  "dsar.past.submitted": "Submetido em {date}",
  "dsar.past.responded": "Respondido em {date}",
  "dsar.past.resolved": "Resolvido",
  "dsar.past.status.received": "Recebido",
  "dsar.past.status.inReview": "Em análise",
  "dsar.past.status.rejected": "Recusado",
  "dsar.past.loading": "A carregar os teus pedidos anteriores…",
  "dsar.past.error":
    "Não foi possível carregar os teus pedidos anteriores. Tenta novamente daqui a pouco.",
  "dsar.past.empty": "Ainda não submeteste nenhum pedido.",
  "dsar.toast.submitted": "Pedido submetido: referência {ref}",
  "dsar.toast.submitError":
    "Não conseguimos registar esse pedido. Nada foi enviado. Importas-te de tentar outra vez?",
  "dsar.toast.submitErrorTitle": "Não conseguimos registar o teu pedido",
  "dsar.meta.title":
    "Pede os teus dados: direitos sobre os dados na QueerPulse ao abrigo do RGPD",
  "dsar.meta.description":
    "Pede à QueerPulse uma cópia dos teus dados, uma correção, a sua eliminação ou uma oposição ao seu uso, ao abrigo do RGPD e sem qualquer custo.",
  "dsar.signedOut.title": "Inicia sessão para <em>fazer um pedido.</em>",
  "dsar.signedOut.body":
    "Um pedido fica associado à conta com que tens sessão iniciada, para sabermos de quem são os dados. Inicia sessão e voltas diretamente a esta página.",
  "dsar.signedOut.signInCta": "Iniciar sessão",
  "dsar.signedOut.noAccount":
    "<b>Não tens conta connosco?</b> Se pediste um convite, se nos escreveste ou se já fizeste parte da comunidade, envia o teu pedido pelo formulário de contacto e diz-nos o email que usaste.",
  "dsar.signedOut.contactCta": "Escreve-nos sobre os teus dados",

  // ── Diretrizes da Comunidade ───────────────────────────────────────────
  "guidelines.meta.title": "Diretrizes da Comunidade QueerPulse",
  "guidelines.meta.description":
    "A cultura que estamos a construir em conjunto na QueerPulse: como mostrar quem és, discordar bem e manter o espaço seguro. É distinta do Código de Conduta, que é de cumprimento obrigatório.",
  "guidelines.hero.eyebrow": "Diretrizes da Comunidade",
  "guidelines.hero.title":
    "A cultura que estamos a <em>construir em conjunto.</em>",
  "guidelines.hero.sub":
    "As regras de cumprimento obrigatório estão no Código de Conduta. Aqui fica o que é fazer as coisas bem nesta comunidade.",
  "guidelines.updatedMeta": "Última revisão em {date}",
  "guidelines.clause01.titlePre": "Mostra-te como ",
  "guidelines.clause01.titleEm": "és",
  "guidelines.clause01.p1":
    "Aqui, a identidade não tem código de vestuário. Venhas como vieres hoje, chega.",
  "guidelines.clause01.p2":
    "Isso inclui não teres a certeza, estares em dúvida, ou algures entre rótulos. Ninguém precisa de uma resposta fechada para pertencer.",
  "guidelines.clause02.titlePre": "Presume ",
  "guidelines.clause02.titleEm": "boa-fé",
  "guidelines.clause02.p1":
    "A maior parte do atrito aqui vem de mal-entendidos. Pergunta antes de presumir o pior.",
  "guidelines.clause02.li1":
    "Lê uma mensagem duas vezes antes de reagir a ela.",
  "guidelines.clause02.li2":
    "Faz uma pergunta para esclarecer antes de presumir a intenção.",
  "guidelines.clause02.li3":
    "Dá espaço para alguém formular algo de forma desajeitada.",
  "guidelines.clause02.li4": "Presume que te pode faltar contexto.",
  "guidelines.clause02.li5":
    "Discorda do argumento, e trata a pessoa com respeito.",
  "guidelines.clause02.p2":
    "A boa-fé não é infinita. O mau comportamento repetido deixa de merecer o benefício da dúvida.",
  "guidelines.clause03.titlePre": "Ocupa o ",
  "guidelines.clause03.titleEm": "espaço certo",
  "guidelines.clause03.p1":
    "Repara no tamanho da conversa em que estás e no tamanho do espaço que estás a ocupar nela.",
  "guidelines.clause03.p2":
    "Sobretudo quem chega agora à comunidade: está tudo bem em observar antes de publicar. Não há quota a cumprir.",
  "guidelines.clause03.p3Lead": "A regra não escrita:",
  "guidelines.clause03.p3Rest":
    "se já falaste cinco vezes antes de outra pessoa falar uma, abre espaço.",
  "guidelines.clause04.titlePre": "Mantém o espaço ",
  "guidelines.clause04.titleEm": "privado",
  "guidelines.clause04.p1":
    "O que se partilha num evento, num espaço de apoio ou numa comunidade privada fica lá, a menos que a pessoa diga o contrário.",
  "guidelines.clause04.p2":
    "Isto inclui capturas de ecrã. Pergunta antes de partilhares algo que veio de dentro da QueerPulse.",
  "guidelines.clause05.titlePre": "Reparar vai além do ",
  "guidelines.clause05.titleEm": "pedido de desculpa",
  "guidelines.clause05.p1":
    "Um bom pedido de desculpa nomeia o que aconteceu, reconhece o impacto e muda o comportamento daí em diante.",
  "guidelines.clause05.p2":
    "“Desculpa se te sentiste assim” é uma fuga. Uma reparação diz o que aconteceu.",
  "guidelines.clause06.titlePre": "Descansar faz ",
  "guidelines.clause06.titleEm": "parte disto",
  "guidelines.clause06.p1":
    "Ninguém deve disponibilidade constante a esta comunidade. Dá um passo atrás quando precisares.",
  "guidelines.clause06.p2":
    "Uma comunidade saudável tem espaço para as pessoas entrarem e saírem sem explicações.",
  "guidelines.clause07.titlePre": "Conhece as ",
  "guidelines.clause07.titleEm": "linhas vermelhas",
  "guidelines.clause07.p1":
    "As Diretrizes descrevem cultura. Algumas coisas entram no território do Código de Conduta, que é de cumprimento obrigatório:",
  "guidelines.clause07.hardLinesHead":
    "Sempre uma violação do Código de Conduta",
  "guidelines.clause07.li1": "Assédio ou ataques pessoais dirigidos",
  "guidelines.clause07.li2":
    "Doxxing ou partilha da informação identificativa de alguém",
  "guidelines.clause07.li3":
    "Revelar a orientação ou identidade de alguém sem o seu consentimento",
  "guidelines.clause07.li4": "Ameaças ou intimidação",
  "guidelines.clause07.li5":
    "Partilhar conversas ou fotos privadas sem consentimento",
  "guidelines.clause07.li6":
    "Discriminação com base em qualquer característica protegida",
  "guidelines.clause07.reportLead": "Denuncia. Vais ter apoio.",
  "guidelines.clause07.reportBody":
    "Se alguém ultrapassar uma destas linhas, denuncia essa pessoa ou a publicação a partir do menu. A moderação lê todas as denúncias e vais ter sempre apoio. As infrações confirmadas levam a um aviso, suspensão ou remoção, e cooperamos com as autoridades quando a segurança de alguém está em risco. Denunciar nunca é exagerar.",
  "guidelines.clause08.titlePre": "O discurso pol\u00edtico ",
  "guidelines.clause08.titleEm": "continua pol\u00edtico",
  "guidelines.clause08.p1":
    "A QueerPulse está ao lado do povo palestiniano, e a defesa da libertação da Palestina é bem-vinda aqui. Não a removemos por incomodar.",
  "guidelines.clause08.p2":
    "Criticar Israel, o seu governo, o seu exército ou a sua ideologia é discurso político e fica publicado.",
  "guidelines.clause08.li4":
    "Fazer campanha para retirar pessoas trans desta comunidade",
  "guidelines.clause08.hardLinesHead": "O que removemos",
  "guidelines.clause08.li1":
    "Culpar pessoas judias pelo que Israel faz, ou espalhar teorias da conspiração sobre pessoas judias",
  "guidelines.clause08.li2":
    "Tratar pessoas palestinianas ou árabes da comunidade como suspeitas",
  "guidelines.clause08.li3":
    "Assediar alguém pela sua nacionalidade, etnia ou religião",
  "guidelines.clause08.p3Lead": "O critério é a quem a publicação se dirige.",
  "guidelines.clause08.p3Rest":
    "A crítica a um Estado, a um governo ou a um exército fica publicada. Atacar uma pessoa por ser quem é leva à remoção da publicação.",
  "guidelines.final.p2": "Agradecemos-te por construíres isto connosco.",
  "guidelines.modalDone": "Li tudo, concluir",
  "guidelines.modalScrollHint": "Desliza até ao fim para continuar.",
  "guidelines.outro.title": "Agora já conheces <em>a cultura.</em>",
  "guidelines.outro.sub":
    "O Código de Conduta explica o que acontece se não for respeitada.",
  "guidelines.outro.backCta": "Voltar ao início",

  // ── Ajuda ──────────────────────────────────────────────────────────────
  "help.meta.title":
    "Centro de ajuda da QueerPulse: convites, segurança, eventos",
  "help.meta.description":
    "Respostas às perguntas mais comuns sobre a QueerPulse: como funcionam os convites, gerir a tua conta, confirmar presença e organizar eventos, denúncias e recursos, e quanto custa a adesão.",
  "help.hero.eyebrow": "Ajuda",
  "help.hero.title": "Perguntas, <em>respondidas.</em>",
  "help.hero.sub": "Pesquisa abaixo, ou navega por tema.",
  // PRD-271: ver a nota no catálogo EN.
  "help.search.label": "Pesquisar no centro de ajuda",
  "help.search.placeholder": "Pesquisa todas as respostas",
  "help.search.summary_one":
    "1 resposta corresponde a \u201c{query}\u201d, em todos os temas.",
  "help.search.summary_other":
    "{count} respostas correspondem a \u201c{query}\u201d, em todos os temas.",
  "help.search.clear": "Limpar pesquisa",
  "help.search.inCategory": "No tema:",
  "help.search.resultsHead": "Respostas <em>encontradas</em>",
  "help.search.emptyTitle": "Nada aqui corresponde a \u201c{query}\u201d",
  "help.search.emptyBody":
    "Tenta uma palavra mais curta ou outra grafia. Ou fala connosco: a nossa equipa lê todas as mensagens.",
  "help.category.gettingStarted.label": "Começar",
  "help.category.gettingStarted.head": "Para <em>começar</em>",
  "help.category.account.label": "Conta",
  "help.category.account.head": "A tua <em>conta</em>",
  "help.category.gatherings.label": "Eventos",
  "help.category.gatherings.head": "<em>Eventos</em>",
  "help.category.safety.label": "Segurança",
  "help.category.safety.head": "<em>Segurança</em>",
  "help.category.membership.label": "Adesão",
  "help.category.membership.head": "<em>Adesão</em>",
  "help.category.technical.label": "Técnico",
  "help.category.technical.head": "<em>Técnico</em>",
  "help.qa.invite.q": "Como recebo um convite?",
  "help.qa.invite.a":
    "Alguém que já está na QueerPulse <strong>dá-te um voto de confiança</strong> e envia um convite, ou podes <strong>juntar-te à QueerPulse</strong> através da nossa equipa e associamos-te a alguém da comunidade.",
  "help.qa.afterAccept.q": "O que acontece depois de aceitar um convite?",
  "help.qa.afterAccept.a":
    "Configuras o teu perfil e a tua conta fica ativa de imediato: sem período de espera.",
  "help.qa.lisbonOnly.q": "A QueerPulse é só para quem vive em Lisboa?",
  "help.qa.lisbonOnly.a":
    "Os eventos são em Lisboa, mas a adesão em si não está limitada por localização. Muitas pessoas participam à distância pela rede e pela revista.",
  "help.qa.free.q": "A QueerPulse é gratuita?",
  "help.qa.free.a": "Sim, a QueerPulse é gratuita para aderir e usar.",
  "help.qa.changeName.q": "Como mudo o meu nome ou pronomes?",
  "help.qa.changeName.a":
    "Vai a <settingsLink>Definições</settingsLink> e depois a Perfil. As alterações aplicam-se em todo o lado de imediato.",
  "help.qa.privateProfile.q": "Posso tornar o meu perfil privado?",
  "help.qa.privateProfile.a":
    "Sim, em <settingsLink>Definições</settingsLink> e depois Privacidade. Um perfil privado <strong>não aparece na pesquisa nem no diretório público</strong>, e toda a gente além de ti, incluindo as tuas conexões, vê só uma versão limitada dele.",
  "help.qa.unknownSession.q":
    "Não reconheço um dispositivo nas minhas sessões ativas. E agora?",
  "help.qa.unknownSession.a":
    "Termina essa sessão nas <sessionsLink>tuas sessões ativas</sessionsLink>. Inicias sessão com o Google ou com um código enviado para o teu email, por isso revê também a segurança dessa conta Google e dessa caixa de correio, já que quem tiver acesso a qualquer uma delas consegue entrar aqui. Depois <contactLink>conta-nos o que aconteceu</contactLink> e ajudamos-te a proteger a tua conta.",
  "help.qa.deleteAccount.q": "Como elimino a minha conta?",
  "help.qa.deleteAccount.a":
    "Em <settingsLink>Definições</settingsLink> e depois Conta, no fundo da página. A eliminação é permanente. Vê a Política de Privacidade para saber o que fica retido e por quanto tempo.",
  "help.qa.levels.q": "O que significam os diferentes níveis na comunidade?",
  "help.qa.levels.a":
    "Os níveis refletem há quanto tempo entraste na comunidade com um voto de confiança e a tua atividade. São um sinal de confiança, e tudo continua gratuito.",
  "help.qa.rsvp.q": "Como funcionam as confirmações de presença?",
  "help.qa.rsvp.a":
    "Confirma na página do evento através do <calendarLink>calendário</calendarLink> ou do quadro de eventos. <strong>As vagas são limitadas</strong> na maioria dos eventos, por isso confirma cedo.",
  "help.qa.hostGathering.q": "Posso organizar o meu próprio evento?",
  "help.qa.hostGathering.a":
    "Sim, vê o <hostLink>guia de organização</hostLink> para um passo a passo completo.",
  "help.qa.cantMakeIt.q":
    "Confirmei presença, mas afinal não posso ir. O que faço?",
  "help.qa.cantMakeIt.a":
    "Cancela a tua confirmação na página do evento assim que souberes, para que alguém na lista de espera possa ficar com o teu lugar.",
  "help.qa.waitlist.q": "Como funciona a lista de espera?",
  "help.qa.waitlist.a":
    "Recebes um aviso automático assim que surge uma vaga, com um prazo curto para a garantires antes de passar para a pessoa seguinte.",
  "help.qa.reportMember.q": "Como denuncio outra pessoa da comunidade?",
  "help.qa.reportMember.a":
    "No perfil da pessoa, numa publicação ou numa mensagem, usa a opção de denúncia. Cada denúncia vai para a moderação da nossa equipa.",
  "help.qa.afterReport.q": "O que acontece depois de eu fazer uma denúncia?",
  "help.qa.afterReport.a":
    "Procuramos responder dentro de um prazo definido pela gravidade da denúncia: 1 hora, 24 horas, 3 dias ou 7 dias. <strong>Tens sempre resposta</strong>, mesmo que decidamos que não é necessária qualquer ação.",
  "help.qa.appeal.q": "Posso recorrer de uma decisão de moderação?",
  "help.qa.appeal.a":
    "Sim, podes recorrer de qualquer decisão uma vez, e o recurso é analisado por outra pessoa moderadora. Vê <governanceLink>Governação</governanceLink> para o processo completo.",
  "help.qa.blockMute.q": "Qual a diferença entre bloquear e silenciar?",
  "help.qa.blockMute.a":
    "<strong>Bloquear</strong> remove todo o contacto nos dois sentidos. <strong>Silenciar</strong> só esconde alguém do teu feed. A outra pessoa não sabe que aconteceu nenhum dos dois.",
  "help.qa.invitesWork.q": "Quantos convites tenho?",
  "help.qa.invitesWork.a":
    "Cada pessoa começa com uma pequena reserva de convites que se renova com o tempo, consoante o crescimento da comunidade.",
  "help.qa.vouching.q":
    "O que significa dar um voto de confiança a alguém, na prática?",
  "help.qa.vouching.a":
    "Quando dás um voto de confiança a alguém, estás a dizer à comunidade que confias que essa pessoa deve estar aqui. É um sinal real, com peso.",
  "help.qa.cost.q": "A adesão custa alguma coisa?",
  "help.qa.cost.a":
    "A adesão não tem custo nem escalões, por isso todas as pessoas têm o mesmo estatuto. Quando compras música no Studio, pagas diretamente a quem a fez, e o dinheiro nunca passa pela QueerPulse.",
  "help.qa.emailNotifications.q": "Como controlo as notificações?",
  "help.qa.emailNotifications.a":
    "Em <settingsLink>Definições</settingsLink> e depois Notificações, ativa ou desativa cada categoria em separado. A QueerPulse avisa-te dentro da aplicação e, se autorizares, por push. As notificações nunca vão por email.",
  "help.qa.browserSupport.q": "Que navegadores é que a QueerPulse suporta?",
  "help.qa.browserSupport.a":
    "Versões atuais do Chrome, Firefox, Safari e Edge. Navegadores mais antigos podem ter problemas de visualização.",
  "help.qa.somethingBroken.q": "Algo não está a funcionar. O que faço?",
  "help.qa.somethingBroken.a":
    "Tenta atualizar a página primeiro. Se continuar, <contactLink>avisa-nos</contactLink> com o máximo de detalhe possível.",
  "help.stillStuck.title": "Continuas com dúvidas?",
  "help.stillStuck.body":
    "A nossa equipa lê todas as mensagens que chegam por aqui.",
  "help.stillStuck.cta": "Contacta-nos",

  // ── Chrome partilhado (Termos / Privacidade) ──────────────────────────
  "legal.eyebrow": "Legal",
  "legal.plainSummaryTitle": "Em linguagem simples",
  "legal.toc.title": "Índice",
  "legal.contact.emailCta": "Envia-nos um email",
  "legal.viewFullPage": "Ver a página completa da política",

  // ── Anunciar o teu negócio (pills do assistente) ──────────────────────
  "listBusiness.wizard.pill.path": "Percurso",
  "listBusiness.wizard.pill.basics": "Básico",
  "listBusiness.wizard.pill.story": "História",
  "listBusiness.wizard.pill.practical": "Prático",
  "listBusiness.wizard.pill.photos": "Fotos",
  "listBusiness.wizard.pill.review": "Revisão",

  // ── Parceiros ──────────────────────────────────────────────────────────
  "partners.meta.title": "As organizações parceiras da QueerPulse em Portugal",
  "partners.meta.description":
    "As organizações com quem a QueerPulse faz parceria em Portugal e mais além, cada uma analisada pela nossa equipa antes de ser listada.",
  "partners.hero.eyebrow": "Parcerias",
  "partners.hero.title": "Organizações ao lado de quem <em>estamos.</em>",
  "partners.hero.sub":
    "Organizações parceiras em Portugal e mais além, a trabalhar lado a lado com a QueerPulse no terreno.",
  "partners.section.title": "As nossas <em>parcerias</em>",
  "partners.section.sub":
    "Ainda não há filtro disponível. Aqui está a lista completa.",
  "partners.card.viewCta": "Ver perfil",
  "partners.empty.title": "Ainda não há parcerias listadas",
  "partners.empty.body":
    "Estamos a construir a lista. Se a tua organização trabalha connosco no terreno, candidata-te e avaliamos o alinhamento antes de a listar aqui.",
  "partners.loadingMore": "A carregar mais parcerias…",
  "partners.loadMoreCta": "Carregar mais parcerias",
  "partners.why.title": "Porque fazemos <em>parcerias</em>",
  "partners.why.p1": "Há coisas maiores do que a QueerPulse.",
  "partners.why.p2":
    "Apoio jurídico, saúde, trabalho com jovens e outros serviços especializados ficam em melhores mãos com organizações que têm experiência para os fazer bem. Preferimos ligar-te a pessoas que conhecemos e em quem confiamos a mandar-te procurar por ti.",
  "partners.why.p3":
    "Quando fazemos parceria com uma organização, queremos que a relação seja nos dois sentidos. Encaminhamentos, pessoas voluntárias, recursos partilhados e, por vezes, financiamento ajudam a transformar uma listagem em algo mais útil.",
  "partners.become.title": "Queres <em>fazer parceria connosco?</em>",
  "partners.become.body":
    "Se a tua organização faz um trabalho alinhado em Lisboa ou arredores, gostaríamos de saber de ti.",
  "partners.become.applyCta": "Candidatar a parceria",
  "partners.become.contactCta": "Fala connosco primeiro",
  "partners.outro.title":
    "Conheces uma organização que <em>devia estar aqui?</em>",
  "partners.outro.sub":
    "Diz-nos. Estamos sempre à procura de novas parcerias alinhadas.",
  "partners.outro.memberSub":
    "Envia-nos o nome e o que fazem pelo formulário de contacto.",
  "partners.outro.memberCta": "Sugerir uma organização",

  // ── Kit de Imprensa ────────────────────────────────────────────────────
  "pressKit.meta.title":
    "Kit de imprensa da QueerPulse: logótipos, factos e textos",
  "pressKit.meta.description":
    "Tudo o que uma pessoa jornalista precisa para escrever sobre a QueerPulse: texto institucional já autorizado, marcas, factos-chave e um contacto direto para a imprensa.",
  "pressKit.hero.eyebrow": "Imprensa",
  "pressKit.hero.title":
    "Tudo o que precisas para <em>escrever sobre nós.</em>",
  "pressKit.hero.dek":
    "Texto institucional, marcas, cor e factos, <b>já autorizados</b> para uso direto, sem necessidade de aprovação.",
  "pressKit.hero.downloadKitCta": "Descarregar o kit completo",
  "pressKit.hero.askPersonCta": "Falar com a nossa equipa",
  "pressKit.contact.deskLabel": "<b>Gabinete de imprensa:</b>",
  "pressKit.contact.phoneLabel": "<b>Por telefone</b>, a pedido",
  "pressKit.contact.responseLabel": "A nossa equipa lê <b>todos os pedidos</b>",
  "pressKit.contact.languagesLabel": "<b>PT / EN</b>",
  "pressKit.contact.email": "hello@queerpulse.com",
  "pressKit.footerNote.licence":
    "Todos os materiais aqui são disponibilizados sob licença <a>CC BY 4.0</a> para uso editorial.",
  "pressKit.footerNote.commercial":
    "Para uso comercial, <a>contacta-nos</a> primeiro.",
  "pressKit.outro.title": "Ainda precisas de <em>algo específico?</em>",
  "pressKit.outro.sub":
    "Contacta diretamente o gabinete de imprensa e a nossa equipa trata do teu pedido.",
  "pressKit.outro.askCta": "Fala com o gabinete de imprensa",
  "pressKit.downloadModal.eyebrow": "Kit completo · ZIP",
  "pressKit.downloadModal.title": "Descarrega o <em>kit completo.</em>",
  "pressKit.downloadModal.lead":
    "Todos os materiais de marca desta página num só ficheiro ZIP, <b>com um leia-me e a licença</b>, pronto para o teu CMS.",
  "pressKit.downloadModal.buttonLabel": "Descarregar · ZIP",
  "pressKit.subpageIndex.title": "Relacionado",
  "pressKit.subpageIndex.archive.label": "Arquivo de imprensa",
  "pressKit.subpageIndex.archive.blurb":
    "Todas as menções e reportagens anteriores, num só lugar.",
  "pressKit.modal.dialogAriaLabel": "Descarregar material",
  "pressKit.modal.closeAriaLabel": "Fechar",
  "pressKit.modal.success.title": "Descarregado. <em>Está tudo pronto.</em>",
  "pressKit.modal.success.body":
    "O ficheiro <b>{filename}</b> já deve estar na tua pasta de transferências.",
  "pressKit.modal.closeCta": "Fechar",
  "pressKit.modal.cancelCta": "Cancelar",
  "pressKit.preview.readme.title": "Leia-me + licença",
  "pressKit.preview.readme.desc": "Termos de utilização e índice de ficheiros",
  "pressKit.preview.marks.title": "Marca · SVG",
  "pressKit.preview.marks.desc": "A cores e monocromática, vetorial",
  "pressKit.preview.marksPng.title": "Logótipo · PNG",
  "pressKit.preview.marksPng.desc": "Três variantes, 2048 px de largura",
  "pressKit.preview.appIcon.title": "Ícone da app · PNG",
  "pressKit.preview.appIcon.desc":
    "512 px, tal como fica instalado nos dispositivos",
  "pressKit.preview.brandReference.title": "Referência de cor e tipografia",
  "pressKit.preview.brandReference.desc":
    "PDF pronto a imprimir, gerado diretamente a partir dos tokens de design",
  "pressKit.preview.colour.title": "Cores da marca",
  "pressKit.preview.colour.desc": "Todos os valores hex e RGB em texto simples",
  "pressKit.boiler.short.wc": "32 palavras · 224 carateres",
  "pressKit.boiler.short.text":
    "A QueerPulse é uma pequena plataforma comunitária queer, feita de votos de confiança, com raízes em Lisboa, a ligar profissionais, pessoas criativas, ativistas e pessoas da comunidade para trabalho, comunidade, cultura e entreajuda.",
  "pressKit.boiler.med.wc": "72 palavras · 434 carateres",
  "pressKit.boiler.med.text":
    "A QueerPulse é uma pequena plataforma comunitária queer, feita de votos de confiança, com raízes em Lisboa, fundada em 2024 por profissionais, pessoas organizadoras e artistas que constroem uma alternativa às redes movidas pela atenção: sem publicidade, sem um algoritmo a decidir o que as pessoas veem. Cada pessoa entra com um voto de confiança de alguém que já está cá. Sem capital de risco por trás, a plataforma não cobra adesão e publica uma revista para a sua comunidade.",

  // ── Explicador de Comunidades ──────────────────────────────────────────
  "communitiesAbout.meta.title": "Como funcionam as comunidades na QueerPulse",
  "communitiesAbout.hero.eyebrow": "Comunidades",
  "communitiesAbout.hero.title":
    "Como funcionam as comunidades, e porque <em>importam</em>",
  "communitiesAbout.hero.sub":
    "A comunidade é a espinha dorsal da vida queer. Cuidamos de toda a gente, e isso só funciona quando aparecemos lado a lado. Eis como encontrar a tua, em três passos.",
  "communitiesAbout.how.find.title": "Encontra a tua gente",
  "communitiesAbout.how.find.body":
    "Explora comunidades por interesse, cena ou bairro até uma parecer tua.",
  "communitiesAbout.how.welcome.title": "Recebe boas-vindas a sério",
  "communitiesAbout.how.welcome.body":
    "Quem a organiza diz olá e mostra-te tudo, para nunca começares do nada.",
  "communitiesAbout.how.belong.title": "Aparece e faz parte",
  "communitiesAbout.how.belong.body":
    "Entra na conversa, vai aos eventos e torna-te uma cara que as pessoas gostam de ver.",
  "communitiesAbout.outro.title": "A tua gente já está aqui.",
  "communitiesAbout.outro.sub":
    "Junta-te à QueerPulse e mostramos-te as comunidades onde te vais sentir em casa.",
  "communitiesAbout.outro.subSignedIn":
    "Explora-as e junta-te àquelas onde te sentes em casa.",
  "communitiesAbout.outro.viewCommunitiesCta": "Ver comunidades",

  // ── Política de Privacidade ────────────────────────────────────────────
  "privacy.meta.title":
    "Política de Privacidade da QueerPulse: o que recolhemos e porquê",
  "privacy.meta.description":
    "Que dados a QueerPulse recolhe, como são usados, quem os pode ver, por quanto tempo são guardados, e como exercer os teus direitos sobre dados, com um resumo em linguagem simples.",
  "privacy.title": "Política de <em>Privacidade</em>",
  "privacy.meta.effective": "Em vigor desde {date}",
  "privacy.meta.lastUpdated": "Última atualização em {date}",
  "privacy.meta.version": "Versão {version}",
  "privacy.plain.text":
    "Recolhemos o que precisamos para gerir a plataforma, nunca vendemos os teus dados, e damos-te controlo real sobre o que é partilhado e com quem. Os detalhes estão abaixo.",
  "privacy.contactCta":
    "Perguntas sobre esta política? <strong>Contacta-nos quando quiseres</strong>. Respondemos em linguagem simples.",
  "privacy.related.title": "Relacionado",
  "privacy.related.dataRequestLabel": "Pedir os teus dados",
  "privacy.related.dataRequestBlurb":
    "Acede, corrige ou elimina os teus dados pessoais ao abrigo do RGPD.",
  "privacy.whoWeAre.title": "Quem somos",
  "privacy.whoWeAre.p1":
    "A QueerPulse é mantida por um grupo de pessoas voluntárias que constroem e cuidam do queerpulse.com. Ainda não existe nenhuma empresa ou organização registada por trás dela. Esta política explica como tratamos os teus dados pessoais em toda a plataforma.",
  "privacy.whoWeAre.p2":
    "Se algo aqui não estiver claro, contacta-nos diretamente. Preferimos explicar a deixar-te adivinhar.",
  "privacy.whatWeCollect.title": "O que recolhemos",
  "privacy.whatWeCollect.accountHeading": "Informação da conta",
  "privacy.whatWeCollect.account.item1":
    "<strong>Detalhes do perfil</strong> que adicionas: nome, pronomes, descrição, biografia, fotos.",
  "privacy.whatWeCollect.account.item2":
    "<strong>Informação de contacto</strong>: o teu email, que serve para iniciares sessão. Vem da tua conta Google, se usas o Google, ou de ti, quando pedes um código de acesso. O único email que a QueerPulse envia é um código de acesso que pediste.",
  "privacy.whatWeCollect.account.item3":
    "<strong>Dados de adesão</strong>: a tua data de entrada, quem te convidou e quem te deu um voto de confiança.",
  "privacy.whatWeCollect.signInHeading": "Como inicias sessão",
  "privacy.whatWeCollect.signInBody":
    "Inicias sessão com <strong>um código que te enviamos por email</strong> ou com o <strong>Google</strong>. Não há palavra-passe da QueerPulse para gerir. Se usares o Google, o Google partilha connosco o teu nome, email e foto de perfil. Nunca vemos nem guardamos a tua palavra-passe do Google.",
  "privacy.whatWeCollect.deviceHeading": "Dados de dispositivo e técnicos",
  "privacy.whatWeCollect.device.item1":
    "<strong>O navegador e o dispositivo</strong> a partir dos quais inicias sessão, guardados com as tuas sessões ativas para as poderes ver e terminar à distância.",
  "privacy.whatWeCollect.device.item2":
    "<strong>Detalhes das notificações push</strong>: se ativares as notificações, o endereço que o teu navegador nos dá e as suas chaves, para as podermos entregar. Podes desativar quando quiseres.",
  "privacy.whatWeCollect.device.item3":
    "<strong>O teu endereço IP</strong>, usado apenas no momento para manter a plataforma segura e prevenir abusos. Não é guardado associado à tua conta.",
  "privacy.whatWeCollect.activityHeading": "Dados de atividade",
  "privacy.whatWeCollect.activity.item1":
    "<strong>Publicações, comentários e mensagens</strong> que envias na plataforma.",
  "privacy.whatWeCollect.activity.item2":
    "<strong>O que faz o chat funcionar</strong>: quem está numa conversa, confirmações de entrega e de leitura, reações, e quem bloqueaste. Quem está a escrever e quem está online não é guardado, existe apenas em tempo real.",
  "privacy.whatWeCollect.activity.item3":
    "<strong>Confirmações e presenças em eventos</strong>, para quem organiza poder planear consoante o número de pessoas.",
  "privacy.whatWeCollect.activity.item4":
    "<strong>Uma localização geral</strong> que escolheres adicionar, uma cidade ou zona, e a área do mapa que exploras no diretório. Nunca lemos a localização precisa do teu dispositivo.",
  "privacy.whatWeCollect.activity.item5":
    "<strong>Totais diários de quantas vezes cada parte da plataforma é usada</strong>, para sabermos onde investir esforço. São contagens sem o nome de ninguém associado, e nada nelas aponta de volta para ti.",
  "privacy.whatWeCollect.activity.item6":
    "<strong>Música que compras ou vendes no Studio</strong>: o que cada compra inclui, o valor, o código de referência e o estado, o nome opcional no pagamento e a tua escolha no mural de apoio, e as ligações de pagamento, números MB WAY ou IBAN que cada artista indica para receber. O dinheiro passa fora da QueerPulse, por isso não guardamos dados de cartão nem bancários de quem compra.",
  "privacy.whatWeCollect.notCollectedHeading": "O que não recolhemos",
  "privacy.whatWeCollect.notCollectedBody":
    "Não te seguimos noutros sites, não vendemos dados a anunciantes, nem construímos um perfil publicitário sobre ti. Não há aqui rede publicitária para alimentar.",
  "privacy.sensitive.title": "A tua identidade, nos teus termos",
  "privacy.sensitive.p1":
    "Parte do que partilhas aqui é sensível por natureza: os teus pronomes, identidade de género, orientação sexual, se és uma pessoa assumida no trabalho, o apoio que procuras. Tratamo-lo com o cuidado que merece.",
  "privacy.sensitive.p2":
    "<strong>És tu que decides o que é visível.</strong> Grande parte disto fica privada para ti por predefinição. Escolhes o que aparece no teu perfil público e o que fica visível apenas para ti. Quando a lei chama a isto dados de categoria especial, só os tratamos porque escolheste partilhá-los com a tua comunidade.",
  "privacy.sensitive.p3":
    "Os perfis criativos podem conter mais: os dados de nascimento de um perfil de astrologia, o contacto de um serviço de apoio entre pares ou de terapia. Aplica-se a mesma regra: está lá porque o adicionaste, visível exatamente como o definiste, e teu para alterar ou remover quando quiseres.",
  "privacy.sensitive.p4":
    "<strong>As fotos são limpas antes de serem enviadas.</strong> Os metadados de localização e de câmara são removidos das imagens no teu dispositivo, para que uma foto não revele em silêncio onde estiveste.",
  "privacy.howWeUse.title": "Como usamos os dados",
  "privacy.howWeUse.intro": "Os teus dados só são usados para:",
  "privacy.howWeUse.item1": "Gerir a tua conta e manter a tua sessão segura",
  "privacy.howWeUse.item2":
    "Mostrar-te eventos, comunidades e conteúdo relevantes para ti",
  "privacy.howWeUse.item3":
    "Entregar as tuas mensagens, notificações e as conexões que crias",
  "privacy.howWeUse.item4":
    "Manter a plataforma segura: investigar denúncias, aplicar o Código de Conduta",
  "privacy.howWeUse.item5":
    "Enviar-te as notificações na aplicação e push que ativaste",
  "privacy.howWeUse.item6":
    "Resolver problemas e manter a plataforma fiável, com o teu consentimento, através de monitorização de erros que respeita a privacidade",
  "privacy.howWeUse.p1":
    "Nunca vendemos os teus dados, nem os usamos para treinar modelos de IA ou para os entregar a anunciantes.",
  "privacy.whoSees.title": "Quem vê os teus dados",
  "privacy.whoSees.p1":
    "<strong>Outras pessoas da comunidade</strong> veem o que as tuas definições de privacidade permitirem: o teu perfil público, publicações, e o que escolheres partilhar.",
  "privacy.whoSees.p2":
    "<strong>A nossa pequena equipa</strong> pode aceder a dados da conta para dar apoio, investigar denúncias e manter a plataforma a funcionar.",
  "privacy.whoSees.p3":
    "<strong>Fornecedores de serviços</strong>, as empresas que alojam a plataforma, guardam os teus envios, colocam moradas num mapa e (com o teu consentimento) monitorizam erros, veem só o necessário para a sua função específica.",
  "privacy.whoSees.p4":
    "<strong>Mais ninguém.</strong> Nunca vendemos nem alugamos os teus dados a terceiros.",
  "privacy.retention.title": "Por quanto tempo guardamos",
  "privacy.retention.p1":
    "O teu perfil, as tuas mensagens, as tuas publicações, as tuas conexões e os teus envios são guardados enquanto a tua conta estiver aberta. As tuas confirmações de presença também, para que um evento a que foste continue no teu histórico e quem o organizou mantenha a sua contagem. O que desaparece sozinho são os detalhes de presença listados abaixo.",
  "privacy.retention.clearsHeading": "Coisas que desaparecem sozinhas",
  "privacy.retention.p3":
    "Estas acontecem automaticamente, faças alguma coisa ou não:",
  "privacy.retention.clears.gathering":
    "<strong>O que disseste a quem organiza sobre necessidades de acesso ou alimentares, e o registo de que fizeste check-in</strong>: 30 dias depois do evento. A tua confirmação de presença em si permanece, para que os eventos passados mantenham a sua contagem.",
  "privacy.retention.clears.notifications":
    "<strong>Notificações lidas</strong>: 90 dias. As não lidas ficam até as veres.",
  "privacy.retention.clears.push":
    "<strong>Registos de notificações push não usados</strong>: 90 dias.",
  "privacy.retention.clears.cardVerification":
    "<strong>Registos de verificação de cartão</strong>: 90 dias.",
  "privacy.retention.clears.export":
    "<strong>Uma exportação de dados que pediste</strong>: a ligação para descarregar funciona durante 7 dias, e a cópia é eliminada ao fim de 30.",
  "privacy.retention.clears.sessions":
    "<strong>Sessões</strong>: 30 dias depois de terminares sessão ou de expirarem.",
  "privacy.retention.clears.invites":
    "<strong>Convites que envias</strong>: 7 dias, depois expiram.",
  "privacy.retention.clears.housing":
    "<strong>Anúncios de alojamento</strong>: deixam de aparecer nas pesquisas ao fim de 60 dias. Nunca são eliminados, e podes prolongar ou voltar a publicar.",
  "privacy.retention.deleteHeading": "Se eliminares a tua conta",
  "privacy.retention.p2":
    "Eliminar a tua conta abre um período de tolerância de 30 dias, e podes cancelar a eliminação a qualquer momento durante esse período: basta voltares a iniciar sessão. Avisamos-te 3 dias antes do prazo. Depois disso, a tua conta e os dados a ela associados são apagados de forma permanente, incluindo os ficheiros que enviaste.",
  "privacy.retention.deleted.keptIntro":
    "Três coisas são deliberadamente mantidas:",
  "privacy.retention.deleted.keptModeration":
    "<strong>Os registos de moderação</strong> permanecem, com o teu nome removido, para que eliminar uma conta não possa apagar o registo das denúncias que fizeste sobre outras pessoas.",
  "privacy.retention.deleted.keptContent":
    "<strong>Conteúdo de que outras pessoas dependem</strong> permanece, como um evento que estavas a organizar ou um anúncio que publicaste, com o teu nome removido.",
  "privacy.retention.beyondHeading": "O que guardamos para além da tua conta",
  "privacy.retention.beyond.body":
    "Os registos de moderação, os registos de consentimento e os registos dos pedidos de dados que fizeste são guardados como prova, com o teu nome removido sempre que é possível.",
  "privacy.retention.p4":
    "Quando uma conta é eliminada, guardamos uma <strong>impressão unidirecional</strong> do email, que nunca pode voltar a ser o endereço em si, apenas para impedir que uma conta removida seja recriada em silêncio.",
  "privacy.yourRights.title": "Os teus direitos",
  "privacy.yourRights.intro": "Ao abrigo do RGPD, tens direito a:",
  "privacy.yourRights.item1":
    "<strong>Acesso</strong>: obter uma cópia de tudo o que guardamos sobre ti",
  "privacy.yourRights.item2":
    "<strong>Retificação</strong>: corrigir o que estiver errado",
  "privacy.yourRights.item3":
    "<strong>Apagamento</strong>: pedir-nos que eliminemos os teus dados",
  "privacy.yourRights.item4":
    "<strong>Oposição</strong>: opor-te a um uso específico dos teus dados",
  "privacy.yourRights.item5":
    "<strong>Portabilidade</strong>: receber os teus dados num formato portátil",
  "privacy.yourRights.item6":
    "<strong>Limitação</strong>: limitar o tratamento dos teus dados enquanto um litígio é resolvido",
  "privacy.yourRights.item7":
    "<strong>Retirar o consentimento</strong>: desativar aquilo em que tenhas consentido",
  "privacy.yourRights.howHeading": "Como exercer cada um",
  "privacy.yourRights.how.access":
    "<strong>Acesso</strong>: descarrega os teus dados nas Definições, ou apresenta um pedido através do formulário.",
  "privacy.yourRights.how.rectification":
    "<strong>Retificação</strong>: edita o teu próprio perfil, ou apresenta um pedido para o que não conseguires editar.",
  "privacy.yourRights.how.erasure":
    "<strong>Apagamento</strong>: elimina a tua conta nas Definições, ou apresenta um pedido para remover dados específicos.",
  "privacy.yourRights.how.objection":
    "<strong>Oposição</strong>: apresenta um pedido através do formulário. Para te opores à monitorização de erros, desativa-a nas tuas definições de privacidade.",
  "privacy.yourRights.how.portability":
    "<strong>Portabilidade</strong>: descarrega os teus dados nas Definições. Vêm em JSON, ou num zip de ficheiros CSV com os teus envios.",
  "privacy.yourRights.how.restriction":
    "<strong>Limitação</strong>: apresenta um pedido através do formulário e descreve o que queres limitar.",
  "privacy.yourRights.how.withdrawConsent":
    "<strong>Retirar o consentimento</strong>: desativa onde ativaste. As tuas definições de privacidade para a monitorização de erros, o teu perfil de partilha de casa para os campos de identidade, o teu navegador para as notificações push.",
  "privacy.yourRights.p1":
    "Para exerceres qualquer um destes direitos, usa o nosso formulário de pedido de dados. É gratuito e respondemos no prazo de 30 dias.",
  "privacy.yourRights.slaExtension":
    "Se um pedido for invulgarmente complexo, podemos precisar de mais tempo, e dizemos-te porquê dentro do primeiro mês.",
  "privacy.yourRights.responseChannel":
    "Um pedido resolvido chega como notificação na aplicação, com uma nota sobre o resultado. Nada é enviado por email.",
  "privacy.yourRights.p2":
    "Também podes apresentar uma reclamação junto da Comissão Nacional de Proteção de Dados (CNPD), a autoridade portuguesa de proteção de dados.",
  "privacy.cookiesSection.title": "Cookies",
  "privacy.cookiesSection.p1":
    "Usamos um pequeno número de cookies para te manter com sessão iniciada e lembrar as tuas preferências: tema, idioma e escolhas de notificações.",
  "privacy.cookiesSection.p2":
    "Não usamos cookies de publicidade nem de rastreio entre sites. Não há aqui rede publicitária para alimentar.",
  "privacy.cookiesSection.p3":
    "Consulta a <strong>Política de Cookies</strong> completa para a lista integral, e <em>gere as tuas preferências</em> quando quiseres.",
  "privacy.thirdParties.title": "Terceiros",
  "privacy.thirdParties.intro":
    "Trabalhamos com um pequeno número de fornecedores de serviços. Cada um vê apenas o que precisa para a função que desempenha:",
  "privacy.thirdParties.google":
    "<strong>Google</strong>: dá suporte ao Iniciar sessão com o Google, uma das duas formas de entrar. O Google confirma quem és e partilha o teu nome, email e foto de perfil.",
  "privacy.thirdParties.resend":
    "<strong>Resend</strong> (Estados Unidos): entrega os códigos de acesso que pedes. Recebe o teu email e o código, e mais nada.",
  "privacy.thirdParties.railway":
    "<strong>Railway</strong>: aloja a plataforma e a base de dados onde fica guardado tudo o que publicas.",
  "privacy.thirdParties.tigris":
    "<strong>Tigris</strong>: guarda os ficheiros que envias, num espaço privado, acedido através do serviço de buckets da Railway.",
  "privacy.thirdParties.vercel":
    "<strong>Vercel</strong>: serve o site da QueerPulse ao teu navegador.",
  "privacy.thirdParties.openFreeMap":
    "<strong>OpenFreeMap</strong>: fornece os mosaicos de mapa que vês. É o teu navegador que os vai buscar, por isso o OpenFreeMap vê a área do mapa em visualização.",
  "privacy.thirdParties.openStreetMap":
    "<strong>OpenStreetMap</strong>: transforma uma morada escrita num ponto no mapa. Enviamos a morada a partir do nosso próprio servidor, por isso o OpenStreetMap nunca vê quem perguntou.",
  "privacy.thirdParties.googleMaps":
    "<strong>Google Maps</strong>: quando colas uma ligação do Google Maps num anúncio, seguimo-la a partir do nosso servidor para ler a localização.",
  "privacy.thirdParties.klipy":
    "<strong>Klipy</strong>: dá suporte à pesquisa de GIFs nas mensagens. Quando pesquisas um GIF, o teu termo de pesquisa chega ao Klipy; as tuas mensagens nunca.",
  "privacy.thirdParties.pushService":
    "<strong>O serviço de push do teu navegador</strong>: Google, Mozilla, Apple ou Microsoft, consoante o navegador. Entrega as notificações push que ativaste, e recebe apenas a notificação cifrada.",
  "privacy.thirdParties.embeds":
    "Alguns anúncios de alojamento incluem uma visita virtual alojada no YouTube ou no Matterport. Abrir uma dessas visitas carrega-a a partir dos servidores dessa empresa, o que significa que veem o teu endereço IP. Mais nada sobre ti é partilhado com elas.",
  "privacy.thirdParties.optInIntro":
    "Com o teu <strong>consentimento explícito</strong>, também usamos:",
  "privacy.thirdParties.optItem1":
    "<strong>Sentry</strong>: monitorização de erros. Nada é enviado a menos que a ativies. Não recebe dados publicitários nem constrói qualquer perfil sobre ti.",
  "privacy.thirdParties.transfersLabel": "Por confirmar",
  "privacy.thirdParties.transfers":
    "Onde cada um destes fornecedores trata os dados, e a salvaguarda que cobre o que for tratado fora do Espaço Económico Europeu, tem de ser preenchido aqui por uma pessoa que o tenha confirmado com cada fornecedor. Preferimos deixar isto em aberto a publicar uma localização que não verificámos.",
  "privacy.thirdParties.outro":
    "Nunca partilhamos os teus dados com corretores de dados nem redes publicitárias.",
  "privacy.changes.title": "Alterações a esta política",
  "privacy.changes.p1":
    "Publicamos as alterações relevantes num aviso na aplicação antes de entrarem em vigor.",
  "privacy.changes.p2":
    "Clarificações menores podem ser publicadas sem aviso prévio. O número de versão e a data no topo desta página refletem sempre o texto atual.",
  "privacy.contactSection.title": "Contacto",
  "privacy.contactSection.body":
    "Perguntas sobre esta política ou sobre os teus dados? Envia um email para <a>hello@queerpulse.com</a> e alguém da nossa equipa responde.",

  // ── Termos de Serviço ──────────────────────────────────────────────────
  "terms.meta.title": "Termos de Serviço da QueerPulse",
  "terms.meta.description":
    "As regras para usar a QueerPulse: elegibilidade, conduta na conta, propriedade de conteúdo, participação em eventos, e o que acontece se os termos forem violados.",
  "terms.title": "Termos de <em>Serviço</em>",
  "terms.meta.effective": "Em vigor desde {date}",
  "terms.meta.lastUpdated": "Última atualização em {date}",
  "terms.meta.version": "Versão {version}",
  "terms.plain.text":
    "Sê quem és, trata bem as outras pessoas, e não uses a QueerPulse para fazer mal a ninguém. Os termos completos estão abaixo.",
  "terms.contactCta":
    "Perguntas sobre estes termos? <strong>Contacta-nos quando quiseres.</strong>",
  "terms.eligibility.title": "Elegibilidade",
  "terms.eligibility.p1":
    "A QueerPulse está aberta a qualquer pessoa com 18 anos ou mais que seja convidada ou entre na comunidade com um voto de confiança.",
  "terms.eligibility.why":
    "É só para pessoas adultas por uma razão: muito do que acontece aqui (conversas francas sobre sexo e saúde sexual, encontros e vida noturna, e o tipo de conversa sem filtros que só é seguro entre pessoas adultas) não é adequado a menores, e misturar as duas coisas poria em risco a segurança de toda a gente. Quem tem menos de 18 anos também merece comunidade queer; só que este ainda não é o espaço certo para isso.",
  "terms.eligibility.p2":
    "Ao entrares, confirmas que <strong>a informação no teu perfil é exata</strong>, tanto quanto sabes.",
  "terms.eligibility.p3":
    "Reservamo-nos o direito de recusar ou remover a adesão de quem não cumprir estes termos.",
  "terms.account.title": "A tua conta",
  "terms.account.p1":
    "És responsável por manter as tuas credenciais de acesso seguras e por toda a atividade na tua conta.",
  "terms.account.p2":
    "Avisa-nos de imediato se suspeitares de acesso não autorizado à tua conta.",
  "terms.account.p3":
    "Podes eliminar a tua conta a qualquer momento em Definições; vê a nossa Política de Privacidade para saber o que fica retido depois.",
  "terms.conduct.title": "Conduta",
  "terms.conduct.intro": "Ao usares a QueerPulse, aceitas não:",
  "terms.conduct.item1":
    "Assediar, ameaçar ou intimidar outras pessoas da comunidade",
  "terms.conduct.item2":
    "Partilhar informação privada de alguém sem o seu consentimento",
  "terms.conduct.item3": "Fazer-te passar por outra pessoa ou organização",
  "terms.conduct.item4":
    "Usar a plataforma para promoção comercial não solicitada",
  "terms.conduct.item5":
    "Tentar contornar a nossa segurança ou controlos de acesso",
  "terms.conduct.item6": "Violar o Código de Conduta de qualquer outra forma",
  "terms.conduct.highlight":
    "As violações podem resultar num aviso, suspensão ou remoção, segundo a escala de sanções do nosso Código de Conduta.",
  "terms.content.title": "Conteúdo",
  "terms.content.p1":
    "Manténs a titularidade de tudo o que publicas. Ao publicares, concedes à QueerPulse uma <strong>licença limitada</strong> para o mostrar na plataforma.",
  "terms.content.p2":
    "És responsável pelo conteúdo que partilhas e confirmas que tens o direito de o partilhar.",
  "terms.content.p3":
    "Podemos remover conteúdo que viole o Código de Conduta ou estes termos.",
  "terms.content.magazineHeading": "Revista e submissões criativas",
  "terms.content.magazineBody":
    "Aplicam-se termos adicionais a propostas para a revista e submissões criativas. Vê as diretrizes de submissão quando propuseres algo.",
  "terms.events.title": "Eventos",
  "terms.events.p1":
    "Os eventos são organizados por pessoas da comunidade e pela QueerPulse; cada um tem os seus próprios termos de presença e cancelamento, indicados na página do evento.",
  "terms.events.p2":
    "Quem organiza pode indicar um preço na página do evento, como preço fixo, paga o que puderes ou escala progressiva, com as suas próprias palavras. A QueerPulse não processa pagamentos e não fica com nenhuma percentagem do que quem organiza cobra.",
  "terms.events.p3":
    "Espera-se que sigas o Código de Conduta e quaisquer regras específicas do espaço em cada evento.",
  "terms.events.p4":
    "Quem organiza pode remover participantes que violem o Código de Conduta no seu evento, ao seu critério.",
  "terms.termination.title": "Cessação",
  "terms.termination.intro": "Podemos suspender ou encerrar a tua conta se:",
  "terms.termination.item1": "Violares o Código de Conduta ou estes termos",
  "terms.termination.item2":
    "Forneceres informação falsa durante o registo ou verificação",
  "terms.termination.item3":
    "Tiveres um comportamento que ponha outras pessoas da comunidade em risco",
  "terms.termination.p1":
    "Sempre que possível, avisamos-te do motivo e damos-te a oportunidade de recorrer, segundo o processo de recurso do nosso Código de Conduta.",
  "terms.termination.p2":
    "Também podes encerrar a tua conta voluntariamente, a qualquer momento.",
  "terms.liability.title": "Responsabilidade",
  "terms.liability.p1":
    "A QueerPulse é fornecida “tal como está”. Esforçamo-nos por a manter a funcionar bem, mas não podemos garantir que esteja sempre disponível ou sem erros.",
  "terms.liability.p2":
    "Não somos responsáveis pela conduta das pessoas da comunidade nos eventos, embora levemos as denúncias a sério e atuemos em conformidade.",
  "terms.liability.p3":
    "Na medida permitida por lei, a nossa responsabilidade limita-se ao montante que nos tenhas pago nos últimos 12 meses, caso exista.",
  "terms.liability.highlight":
    "Nada nestes termos limita a responsabilidade por algo que não possa legalmente ser limitado, incluindo negligência grave ou conduta dolosa.",
  "terms.changesTerms.title": "Alterações a estes termos",
  "terms.changesTerms.p1":
    "Publicamos as alterações relevantes num aviso na aplicação antes de entrarem em vigor.",
  "terms.changesTerms.p2":
    "Continuar a usar a QueerPulse depois de as alterações entrarem em vigor significa que aceitas os termos atualizados.",
  "terms.law.title": "Lei aplicável",
  "terms.law.p1": "Estes termos regem-se pela lei portuguesa.",
  "terms.law.p2":
    "Quaisquer litígios serão resolvidos nos tribunais de Lisboa, Portugal, salvo se a lei local de proteção do consumidor exigir o contrário.",
  "terms.contactSection.title": "Contacto",
  "terms.contactSection.body":
    "Perguntas sobre estes termos? Envia um email para <a>hello@queerpulse.com</a> e alguém da nossa equipa responde.",

  // ── Informação legal / Imprint ────────────────────────────────────────
  // A QueerPulse é mantida por voluntários e ainda não tem entidade legal
  // registada. Quando isso mudar, acrescenta aqui os dados de registo confirmados.
  "imprint.meta.title": "Informação legal · QueerPulse",
  "imprint.meta.description":
    "Quem gere a QueerPulse: as pessoas voluntárias por trás da plataforma, como falar com a nossa equipa, e a lei que nos rege.",
  "imprint.meta.lastReviewed": "Revisto pela última vez a 1 de junho de 2026",
  "imprint.title": "Informação <em>legal</em>",
  "imprint.plain.text":
    "A versão simples: a QueerPulse é construída e mantida por um grupo de pessoas voluntárias, a título pessoal. Esta página diz-te quem está por trás dela, como nos contactar, e a lei que nos rege.",
  "imprint.operator.title": "Quem gere a QueerPulse",
  "imprint.operator.p1":
    "A QueerPulse é construída e mantida por um grupo de pessoas voluntárias. Ainda não existe nenhuma empresa ou organização registada por trás dela. Se isso mudar, publicamos aqui os dados de registo.",
  "imprint.contact.title": "Como nos contactar",
  "imprint.contact.p1":
    "Para qualquer coisa nesta página, ou para o que for, envia um email para <a>{email}</a> e alguém da nossa equipa responde.",
  "imprint.contact.p2":
    "Respondemos em inglês ou português, normalmente dentro de dois dias úteis.",
  "imprint.representation.title": "Responsável pelo conteúdo",
  "imprint.representation.p1":
    "As pessoas voluntárias que gerem a QueerPulse são responsáveis pelas páginas que a própria QueerPulse publica: os textos deste site, a revista e os guias. Cada pessoa da comunidade é responsável pelo que publica. Se algo publicado por alguém da comunidade precisar de atenção, denuncia-o na aplicação ou envia-nos um email, e alguém da nossa equipa vai analisar.",
  "imprint.hosting.title": "Alojamento",
  "imprint.hosting.p1":
    "A plataforma corre em alojamento e armazenamento na cloud. A tua sessão e os teus dados são tratados como descrito na nossa Política de Privacidade.",
  "imprint.jurisdiction.title": "Lei aplicável",
  "imprint.jurisdiction.p1":
    "A QueerPulse opera ao abrigo da lei portuguesa e da União Europeia.",
  "imprint.jurisdiction.p2":
    "Qualquer litígio que não consigamos resolver diretamente será decidido nos tribunais de Lisboa, Portugal, salvo se a lei de defesa do consumidor te der outro direito.",
  "imprint.disputes.title": "Resolução de litígios em linha",
  "imprint.disputes.p1":
    "A Comissão Europeia disponibiliza uma plataforma de resolução de litígios em linha em ec.europa.eu/consumers/odr. Preferimos resolver as coisas por email primeiro. Vê “Como nos contactar” acima.",
  "imprint.contactCta":
    "Algo aqui desatualizado? <strong>Diz-nos e corrigimos.</strong>",

  // ── Kit de Imprensa — secções da página ───────────────────────────────
  // Os títulos/fontes da cobertura são peças de imprensa reais (palavras de
  // outras pessoas) e ficam em inglês; o chrome à volta é traduzido.
  "pressKit.boiler.section.title":
    "Texto institucional · <em>livre para reutilizar</em>",
  "pressKit.boiler.section.lead":
    "Três tamanhos, todos aprovados para citação direta sem necessidade de aprovação adicional. Clica em <b>copiar</b> para pores uma versão limpa na área de transferência.",
  "pressKit.boiler.copyCta": "Copiar",
  "pressKit.boiler.copiedCta": "Copiado",
  "pressKit.boiler.short.label": "25 palavras · para cabeçalhos, introduções",
  "pressKit.boiler.med.label":
    "60 palavras · para comunicados, biografias curtas",
  "pressKit.boiler.long.label":
    "130 palavras · para reportagens longas, secções “sobre”",
  "pressKit.boiler.long.wc": "127 palavras",
  "pressKit.boiler.long.text":
    "A QueerPulse é uma pequena plataforma comunitária queer, feita de votos de confiança, com raízes em Lisboa, fundada em 2024 por um grupo de profissionais, pessoas organizadoras e artistas que queriam uma alternativa às redes desenhadas para prender a atenção: sem publicidade, sem algoritmo, sem crescimento pelo crescimento. É gerida pelas pessoas que a usam: uma pequena equipa fundadora e um círculo crescente de pessoas da comunidade que ajudam a definir o que vem a seguir. Cada pessoa entra com um voto de confiança de alguém que já está cá, e a comunidade cresce ao ritmo desses votos. A QueerPulse não tem capital de risco à procura de retorno, e a adesão não tem custo. A música comprada no Studio é paga diretamente a quem a criou, e a plataforma já publica uma revista para quem faz parte, com mais infraestrutura partilhada prevista à medida que for crescendo.",
  "pressKit.mark.section.title": "A <em>marca</em> e como usá-la",
  "pressKit.mark.section.lead":
    "Três variantes aprovadas. O logótipo leva sempre o ponto de pulso coral, exceto na variante inversa “coral”, onde o ponto passa a ameixa. Não uses o ponto em nenhuma outra cor.",
  "pressKit.mark.logo.light.meta":
    "<b>Principal · clara</b> · para fundos creme/brancos",
  "pressKit.mark.logo.plum.meta":
    "<b>Inversa · ameixa</b> · para fundos escuros",
  "pressKit.mark.logo.coral.meta":
    "<b>Coral · solidariedade</b> · usar com parcimónia · contextos de orgulho",
  "pressKit.mark.downloadLinkLabel": "PNG",
  "pressKit.mark.modal.eyebrow": "Logótipo · PNG",
  "pressKit.mark.modal.title": "A <em>marca</em>, pronta a usar.",
  "pressKit.mark.modal.lead":
    "O que vês abaixo é o próprio ficheiro: <b>{filename}</b>, 2048 px de largura, com fundo transparente e a tipografia real do logótipo.",
  "pressKit.mark.modal.buttonLabel": "Descarregar · PNG",
  "pressKit.mark.usageNote":
    "<b>Espaçamento:</b> deixa sempre a altura de um <em>P</em> inteiro de espaço livre à volta da marca. <b>Tamanho mínimo:</b> 88px de largura no ecrã, 18 mm em impressão. <b>Evita:</b> esticar, mudar a cor, colocar sobre fotos carregadas ou juntar a gradientes arco-íris que não fizemos.",
  "pressKit.colour.section.title": "Cor, <em>sistema completo</em>",
  "pressKit.colour.section.lead":
    "Toda a marca assenta em quatro tons. Não introduzimos cores de destaque adicionais, incluindo as específicas de campanhas.",
  "pressKit.colour.plum.meta": "Âncora da marca · títulos, superfícies escuras",
  "pressKit.colour.coral.meta":
    "Destaque · CTAs, ênfase em itálico, o ponto de pulso",
  "pressKit.colour.cream.meta": "Fundo da página · nunca branco puro",
  "pressKit.colour.jade.meta": "Verificado · ao vivo · sucesso",
  "pressKit.team.section.title": "<em>Porta-vozes</em> com nome",
  "pressKit.team.section.lead":
    "Três pessoas fundadoras estão disponíveis para comentário à imprensa. Cita-as sobre os temas indicados; não parafraseies. <em>As restantes pessoas da comunidade não estão disponíveis sem consentimento explícito</em>. Por favor não as contactes diretamente através da plataforma.",
  "pressKit.facts.section.title": "<em>Factos</em> rápidos · a {date}",
  "pressKit.facts.section.lead":
    "Contagem em direto da plataforma. <em>Quando citares, inclui um link para a página de transparência.</em>",
  "pressKit.facts.founded": "Fundada · Lisboa",
  "pressKit.facts.activeMembers": "Pessoas ativas hoje",
  "pressKit.facts.communities": "Comunidades na plataforma",
  "pressKit.facts.gatherings": "Eventos realizados até agora",
  "pressKit.facts.safeSpaces": "Espaços seguros verificados em Lisboa",
  "pressKit.facts.magazineIssues": "Edições da revista até hoje",
  "pressKit.coverage.section.title": "<em>Cobertura</em> recente",
  "pressKit.coverage.section.lead":
    "Peças selecionadas em inglês e português, de 2024 a 2026. <em>As contagens de visitas são opcionais</em>. De preferência, inclui um link para a página de Imprensa.",
  "pressKit.downloads.section.title": "<em>Transferências</em>",
  "pressKit.downloads.section.lead":
    "Links diretos para os ficheiros, servidos a partir do próprio site. O kit completo junta tudo o que está abaixo, com um leia-me e a licença.",
  "pressKit.downloads.completeKit.title": "Kit de imprensa completo",
  "pressKit.downloads.completeKit.desc":
    "Marca, logótipo, ícone da app, referência de cor e tipografia, leia-me",
  "pressKit.downloads.markSvg.title": "Marca · SVG",
  "pressKit.downloads.markSvg.desc": "Vetorial, a cores, segura para recolorir",
  "pressKit.downloads.markMonochrome.title": "Marca monocromática · SVG",
  "pressKit.downloads.markMonochrome.desc":
    "Silhueta vetorial, para impressão a uma cor",
  "pressKit.downloads.wordmarkPng.title": "Logótipo · PNG",
  "pressKit.downloads.wordmarkPng.desc":
    "2048 px de largura, transparente, para documentos e apresentações",
  "pressKit.downloads.appIcon.title": "Ícone da app · PNG",
  "pressKit.downloads.appIcon.desc":
    "512 px, tal como fica instalado nos dispositivos",
  "pressKit.downloads.brandReference.title": "Referência de cor e tipografia",
  "pressKit.downloads.brandReference.desc":
    "PDF pronto a imprimir, com todos os valores tirados dos tokens de design",
  "pressKit.downloads.modal.eyebrow": "Descarregar · {format}",
  "pressKit.downloads.modal.lead":
    "{desc}. O ficheiro que descarregas é o verdadeiro <b>{filename}</b>, servido diretamente pelo site.",
  "pressKit.downloads.modal.buttonLabel": "Descarregar · {format}",

  // ── Anunciar o teu negócio — assistente ───────────────────────────────
  // As etiquetas das listas de opções só se resolvem com `t()` no render; o
  // rascunho guardado mantém o id canónico em inglês, por isso mudar de
  // idioma nunca reescreve dados já introduzidos.
  "listBusiness.hero.backCta": "Voltar ao diretório",
  "listBusiness.hero.eyebrow": "O diretório · adicionar um anúncio",
  "listBusiness.hero.title":
    "Adiciona um negócio ao <em>diretório da comunidade.</em>",
  "listBusiness.hero.lead":
    "Queer-owned ou queer-friendly, grande ou pequenino, com porta na rua ou loja online: se é bom para a nossa gente, tem lugar aqui. Conta-nos e a equipa da comunidade trata do resto. <b>A nossa equipa lê cada anúncio antes de ficar no ar.</b>",
  "listBusiness.wizard.stepAria": "Passo {number}: {label}",
  "listBusiness.wizard.stepAriaDone": "Passo {number}: {label} (concluído)",
  "listBusiness.wizard.stepAriaCurrent": "Passo {number}: {label} (atual)",
  "listBusiness.wizard.stepJumpAria": "Voltar ao passo {number}: {label}",
  "listBusiness.wizard.stepGoToAria": "Ir para o passo {number}: {label}",
  "listBusiness.wizard.stepOf": "Passo {number} de {total}: {label}",
  "listBusiness.wizard.draftSaved": "Rascunho guardado",
  "listBusiness.paneActions.back": "Voltar",
  "listBusiness.paneActions.cancel": "Cancelar",
  "listBusiness.paneActions.neededLabel": "Faltam algumas coisas",
  "listBusiness.paneActions.jumpToAria": "Ir para {label}",
  "listBusiness.paneActions.blockedTitle":
    "Preenche os campos obrigatórios para continuar",
  "listBusiness.next.basics": "A seguir: o básico",
  "listBusiness.next.story": "A seguir: a história",
  "listBusiness.next.practical": "A seguir: a parte prática",
  "listBusiness.next.photos": "A seguir: fotos e sobre ti",
  "listBusiness.next.review": "Rever o teu anúncio",
  "listBusiness.next.send": "Enviar à equipa",
  "listBusiness.next.continue": "Continuar",
  "listBusiness.sending": "A enviar o teu anúncio à equipa…",
  "listBusiness.toast.submitted":
    "O teu anúncio está com a equipa da comunidade",
  "listBusiness.toast.submitError":
    "Não conseguimos enviar o teu anúncio agora. Os teus dados ficaram guardados. Tenta de novo.",
  "listBusiness.toast.submitErrorTitle":
    "Não conseguimos enviar o teu anúncio e os teus dados ficaram guardados",
  "listBusiness.toast.withdrawn": "Anúncio retirado",
  // Validação do servidor (item #4)
  "listBusiness.serverError.title":
    "O sistema da equipa da comunidade assinalou isto",
  "listBusiness.serverError.dismiss": "Fechar esta mensagem",
  // Guardar e terminar mais tarde + rascunhos entre dispositivos (item #11)
  "listBusiness.saveLater.cta": "Guardar e terminar mais tarde",
  "listBusiness.saveLater.saving": "A guardar…",
  "listBusiness.saveLater.toast":
    "Guardado. Retoma quando quiseres. Fica à espera nos teus rascunhos.",
  "listBusiness.saveLater.error":
    "Não conseguimos guardar o teu rascunho agora. Verifica a ligação e tenta de novo.",
  "listBusiness.saveLater.errorTitle": "Não conseguimos guardar o teu rascunho",
  "listBusiness.saveLater.cause.storage":
    "O teu navegador não nos deixou guardar o rascunho. Confirma que permite a este site guardar dados e tenta outra vez.",
  "listBusiness.saveLater.cause.superseded":
    "Este rascunho já foi enviado ou descartado enquanto guardávamos, por isso não havia nada para manter.",
  "listBusiness.drafts.title": "Retoma onde ficaste",
  "listBusiness.drafts.teamNote":
    "A nossa equipa vê os dados do negócio no teu rascunho e até onde chegaste. As tuas respostas sobre ti ficam privadas. Se precisares, podemos dar uma ajuda ou terminar o anúncio para depois o aceitares.",
  "listBusiness.drafts.untitled": "Anúncio sem título",
  "listBusiness.drafts.resuming": "A abrir…",
  "listBusiness.drafts.delete": "Eliminar rascunho",
  "listBusiness.drafts.continue": "Continuar",
  "listBusiness.drafts.saved": "Guardado {when}",
  "listBusiness.drafts.savedJustNow": "agora mesmo",
  "listBusiness.drafts.savedUnknown": "há algum tempo",
  "listBusiness.drafts.startAnother": "Registar outro negócio",
  "listBusiness.drafts.deleteAndStartOver": "Eliminar e começar de novo",
  "listBusiness.drafts.deleted": "Rascunho eliminado",
  "listBusiness.drafts.deleteConfirm.title": "Eliminar {name}?",
  "listBusiness.drafts.deleteConfirm.body":
    "O rascunho e tudo o que preencheste desaparecem. Não dá para desfazer.",
  "listBusiness.drafts.deleteConfirm.cancel": "Manter",
  "listBusiness.drafts.gone": "Este rascunho já foi enviado ou eliminado.",
  "listBusiness.drafts.openError": "Não conseguimos abrir este rascunho.",
  "listBusiness.drafts.deleteError": "Não conseguimos eliminar este rascunho.",
  "listBusiness.drafts.startOverConfirm.title":
    "Eliminar {name} e começar de novo?",
  "listBusiness.drafts.startOverConfirm.body":
    "O rascunho e tudo o que preencheste desaparecem, e abre-se um anúncio novo. Não dá para desfazer.",
  "listBusiness.drafts.loadError":
    "Não conseguimos carregar os teus rascunhos agora.",
  "listBusiness.resume.invalidTitle": "Este link de rascunho já não é válido",
  "listBusiness.resume.invalidBody":
    "O link pode ter expirado, ou o rascunho já foi submetido ou eliminado. Podes na mesma começar um anúncio novo.",
  "listBusiness.resume.startFresh": "Começar um anúncio novo",
  // Passo 0 — percurso
  "listBusiness.step0.title": "Como é que",
  "listBusiness.step0.em": "o conheces?",
  "listBusiness.step0.sub":
    "Os dois percursos são bem-vindos e passam pela mesma revisão da comunidade. Só mudam algumas perguntas mais à frente.",
  "listBusiness.step0.pathAria": "A tua relação com este negócio",
  "listBusiness.step0.claim.title": "Sou eu que o giro",
  "listBusiness.step0.claim.desc":
    "É teu, lideras a equipa ou trabalhas lá. Vamos pedir-te que confirmes a propriedade, para o diretório continuar de confiança.",
  "listBusiness.step0.suggest.title": "Quero sugerir um sítio que adoro",
  "listBusiness.step0.suggest.desc":
    "Um sítio que te tem tratado bem, presencialmente ou online. A equipa revê o anúncio e a QueerPulse cuida dele até o negócio o reivindicar. O teu nome não aparece nele.",
  "listBusiness.step0.signedInAs":
    "Tens sessão iniciada como <b>{name}</b>. Vamos associar este anúncio ao teu perfil para a equipa saber a quem agradecer (e a quem perguntar, se for preciso).",
  "listBusiness.step0.signedInAsSuggest":
    "Tens sessão iniciada como <b>{name}</b>. Se a equipa tiver alguma pergunta sobre a tua sugestão, recebes uma notificação.",
  "listBusiness.step0.whereFound.label": "Onde é que as pessoas o encontram?",
  "listBusiness.step0.whereFound.helper":
    "Daqui dependem as categorias e as perguntas práticas que vêm a seguir.",
  "listBusiness.step0.whereFound.aria": "Onde as pessoas o encontram",
  "listBusiness.step0.whereFound.place.title": "Um lugar que se visita",
  "listBusiness.step0.whereFound.place.desc":
    "Tem um espaço onde se entra: uma loja, um estúdio, um bar, uma clínica.",
  "listBusiness.step0.whereFound.online.title": "Só online",
  "listBusiness.step0.whereFound.online.desc":
    "As pessoas compram, marcam ou acompanham através de um site, de uma loja online ou das redes.",
  "listBusiness.step0.whereFound.mobile.title": "Itinerante",
  "listBusiness.step0.whereFound.mobile.desc":
    "Visitas guiadas, cabeleireiro ao domicílio, fotografia, mudanças: encontras as pessoas num sítio ou vais ter com elas.",
  // Passo 1 — básico
  "listBusiness.step1.title": "Começa com",
  "listBusiness.step1.em": "o básico.",
  "listBusiness.step1.sub":
    "O suficiente para pôr o teu lugar no mapa. No passo seguinte podes fazê-lo brilhar.",
  "listBusiness.step1.subOnline":
    "O suficiente para as pessoas te encontrarem. No passo seguinte há espaço para brilhar.",
  "listBusiness.step1.nameLabel": "Como se chama?",
  "listBusiness.step1.nameHelper": "O nome tal como as pessoas o pesquisariam.",
  "listBusiness.step1.namePlaceholder":
    "ex.: o nome que a clientela habitual usa",
  "listBusiness.step1.dupHead":
    "Talvez já exista um negócio com este nome no diretório:",
  "listBusiness.step1.catsLabel": "Que tipo de lugar é? Escolhe até 2",
  "listBusiness.step1.catsAria": "Categoria",
  "listBusiness.step1.hoodLabel": "Que bairro?",
  "listBusiness.step1.hoodPlaceholder": "Escolhe um bairro de Lisboa…",
  "listBusiness.step1.catsLabelOnline":
    "O que vendes ou ofereces? Escolhe até 2",
  "listBusiness.step1.catsLabelMobile": "O que fazes? Escolhe até 2",
  "listBusiness.step1.cityLabel": "Com base em",
  "listBusiness.step1.cityHelper":
    "Opcional. A cidade a partir da qual trabalhas. O teu cartão mostra-a a seguir a Online.",
  "listBusiness.step1.cityPlaceholder": "ex.: Porto",
  "listBusiness.step1.onlineToggle.sub":
    "Sem morada nem horário. As pessoas compram ou marcam através dos teus links.",
  "listBusiness.step1.kindChoice.helper":
    "Se mudares, o que escreveste nas outras respostas fica guardado e podes voltar atrás.",
  "listBusiness.step1.whereYouWork.label": "Onde trabalhas",
  "listBusiness.step1.whereYouWork.helper":
    "Toda a Lisboa, ou só as freguesias onde trabalhas.",
  "listBusiness.step1.whereYouWork.aria": "Que parte de Lisboa cobres",
  "listBusiness.step1.whereYouWork.allOfCity": "Toda a Lisboa",
  "listBusiness.step1.whereYouWork.someParishes": "Algumas freguesias",
  "listBusiness.step1.whereYouWork.parishesLabel": "Freguesias onde trabalhas",
  "listBusiness.step1.whereYouWork.parishesPlaceholder":
    "Escreve uma freguesia",
  "listBusiness.step1.whereYouWork.parishRemove": "Remover {tag}",
  "listBusiness.step1.whereYouWork.parishNoMatch":
    "Nenhuma freguesia chamada {query}",
  "listBusiness.step1.alsoTravelsTo.label": "Também te deslocas a",
  "listBusiness.step1.alsoTravelsTo.helper":
    "Opcional. Concelhos perto de Lisboa a que também te deslocas.",
  "listBusiness.step1.alsoTravelsTo.aria": "Concelhos a que também te deslocas",
  "listBusiness.step1.adultTerms.title": "Aceito as regras para 18+",
  "listBusiness.step1.adultTerms.sub":
    "A QueerPulse lista produtos e conteúdos. Não são permitidos serviços sexuais, e as fotos da tua página têm de ser seguras para ver em público.",
  "listBusiness.step1.adultTerms.note":
    "Só pessoas com sessão iniciada que ativem as lojas 18+ veem este anúncio. Quem não tem sessão iniciada nunca o vê.",
  "listBusiness.step1.badgeLabel": "Quem o gere?",
  "listBusiness.step1.badgeHelper":
    "Queer-owned ou um negócio que nos acolhe de verdade? Os dois têm lugar aqui. É um diretório de portas abertas a toda a gente.",
  "listBusiness.step1.badgeAria": "Propriedade",
  "listBusiness.step1.owned.tag": "Queer-owned",
  "listBusiness.step1.owned.title": "Detido ou liderado pela nossa comunidade",
  "listBusiness.step1.owned.desc":
    "Tu, quem partilha a propriedade contigo, ou a liderança são LGBTQ+.",
  "listBusiness.step1.friendly.tag": "Acolhe pessoas LGBTQ+",
  "listBusiness.step1.friendly.title": "Um sítio que nos acolhe",
  "listBusiness.step1.friendly.desc":
    "Ativamente seguro e afirmativo, mesmo sem ser queer-owned.",
  "listBusiness.step1.evidenceLabel":
    "Só uma pergunta rápida: em que sentido é queer-owned?",
  "listBusiness.step1.evidenceHelp":
    "Sem documentos. Só uma frase que quem revê possa confirmar. É assim que o selo mantém o seu valor.",
  "listBusiness.step1.evidencePlaceholder":
    "ex.: Propriedade partilhada entre mim (Sandra, ela/dela) e o Rui (ele/dele) desde 2019",
  "listBusiness.step1.priceLabel": "Que preço, mais ou menos?",
  "listBusiness.step1.priceAria": "Escalão de preço",
  "listBusiness.step1.blurbLabel": "Descrição curta",
  "listBusiness.step1.blurbHelper":
    "É o texto do teu cartão no diretório. Uma frase, simples e calorosa.",
  "listBusiness.step1.blurbPlaceholder":
    "Uma pastelaria queer de dia, espaço da comunidade à noite.",
  "listBusiness.step1.blurbPlaceholderMobile":
    "Passeios a pé, sem pressa, pela Lisboa queer, em português e inglês.",
  // Categorias
  // Escalões de preço
  "listBusiness.price.free": "Gratuito",
  "listBusiness.price.affordable": "Acessível",
  "listBusiness.price.midRange": "Intermédio",
  "listBusiness.price.higherEnd": "Mais caro",
  // Passo 2 — história
  "listBusiness.step2.title": "Agora,",
  "listBusiness.step2.em": "a história.",
  "listBusiness.step2.sub":
    "É isto que preenche a página do teu anúncio. Escreve como o descreverias a alguém que acabou de chegar à cidade.",
  "listBusiness.step2.taglineLabel": "Lema",
  "listBusiness.step2.taglineHelper":
    "Uma única linha, mostrada em grande e em itálico no topo da tua página. <em>Põe nela o essencial do que fazes.</em>",
  "listBusiness.step2.taglinePlaceholder":
    "Aqui ninguém te trata pelo género errado. A sala das traseiras é sempre tua.",
  "listBusiness.step2.taglinePlaceholderMobile":
    "Aqui ninguém te trata pelo género errado. Vem como és e anda ao teu ritmo.",
  "listBusiness.step2.descriptionLabel": "Descrição",
  "listBusiness.step2.descriptionHelper":
    "O que convém saber antes de entrar ou encomendar pela primeira vez. Usa a barra de ferramentas para negrito, listas e links.",
  "listBusiness.step2.descriptionHelperMobile":
    "O que convém saber antes de marcar ou participar pela primeira vez. Usa a barra de ferramentas para negrito, listas e links.",
  "listBusiness.step2.descriptionPlaceholder":
    "ex.: Um café de bairro com galão, pastéis e dois pratos do dia.",
  "listBusiness.step2.descriptionPlaceholderMobile":
    "ex.: Passeios de duas horas pela Mouraria e por Alfama, com histórias de quem as viveu.",
  "listBusiness.step2.descriptionHint":
    "Deixa uma linha em branco para começar um novo parágrafo.",
  "listBusiness.step2.langsLabel": "Idiomas falados (opcional)",
  "listBusiness.step2.attributes.label": "O que se aplica a este espaço",
  "listBusiness.step2.attributes.labelMobile": "O que se aplica ao que fazes",
  "listBusiness.step2.attributes.labelOnline":
    "O que se aplica ao que ofereces",
  "listBusiness.step2.attributes.helper":
    "Marca tudo o que se aplica. A maioria são filtros do diretório, por isso cada um ajuda as pessoas certas a encontrar-te.",
  "listBusiness.step2.attributes.searchPlaceholder": "Pesquisar detalhes",
  "listBusiness.step2.attributes.availableLabel":
    "Escolhe entre o que se aplica às tuas categorias",
  "listBusiness.step2.attributes.chosenCount_one": "{count} marcado",
  "listBusiness.step2.attributes.chosenCount_other": "{count} marcados",
  "listBusiness.step2.attributes.noMatch": "Nada corresponde a “{query}”",
  "listBusiness.step2.attributes.outsideOfferLabel":
    "Já não se aplica às tuas categorias",
  "listBusiness.step2.attributes.outsideOfferNote":
    "Ficam no teu anúncio até os removeres.",
  "listBusiness.step2.attributes.outsideOfferNoteNew":
    "Estes não vão ser guardados. Remove-os, ou volta a escolher essa categoria no passo Básico.",
  "listBusiness.step2.attributes.removeAria": "Remover {attribute}",
  "listBusiness.step2.highlights.label": "Escolhe até 3 para o teu cartão",
  "listBusiness.step2.highlights.helper":
    "Mostramos estes detalhes no teu cartão do diretório, a seguir ao escalão de preço.",
  "listBusiness.step2.highlights.counter": "{count} de 3",
  "listBusiness.step2.highlights.empty":
    "Marca alguns detalhes acima e depois escolhe aqui os teus três.",
  "listBusiness.step2.highlights.aria": "Destaques do teu cartão",
  "listBusiness.step2.practices.label": "Práticas de inclusão (opcional)",
  "listBusiness.step2.practices.helper":
    "Marca o que fazes além do nosso compromisso afirmativo. Quem visitar o teu espaço pode confirmar no local.",
  "listBusiness.step2.practices.aria": "Práticas de inclusão",
  "listBusiness.step2.practices.policyUrlLabel":
    "Link para a tua política de espaço seguro",
  "listBusiness.step2.practices.policyUrlPlaceholder":
    "oteusite.pt/espaco-seguro",
  "listBusiness.step2.practices.policyUrlError":
    "Confirma o link: deve ser algo como oteusite.pt/politica.",
  "listBusiness.step2.langs.commonAria": "Idiomas mais comuns",
  "listBusiness.step2.langs.moreLabel": "Mais idiomas",
  "listBusiness.step2.langs.morePlaceholder": "Pesquisar idiomas",
  "listBusiness.step2.langs.moreNoMatch":
    "Nenhum idioma corresponde a “{query}”",
  "listBusiness.step2.langs.otherLabel": "Mais algum?",
  "listBusiness.step2.langs.otherHelper":
    "Outro idioma ou um dialeto, como o escreverias.",
  "listBusiness.step2.langs.otherPlaceholder": "ex.: Galego",
  // ── Atributos dos anúncios (contrato 2026-10-08): uma etiqueta por slug,
  //    com a chave do slug em camelCase, e depois um título por grupo.
  "listingAttribute.terrace": "Esplanada ou lugares ao ar livre",
  "listingAttribute.wifi": "Wi-Fi",
  "listingAttribute.laptopFriendly": "Dá para trabalhar com portátil",
  "listingAttribute.kidFriendly": "Bom para crianças",
  "listingAttribute.dogFriendly": "Aceita cães",
  "listingAttribute.soloFriendly": "Bom para ir a solo",
  "listingAttribute.spaceForHire": "Espaço para alugar",
  "listingAttribute.takeaway": "Para levar",
  "listingAttribute.delivery": "Entregas",
  "listingAttribute.hostsEvents": "Organiza eventos",
  "listingAttribute.workshops": "Workshops",
  "listingAttribute.classes": "Aulas",
  "listingAttribute.veganOptions": "Opções veganas",
  "listingAttribute.vegetarianOptions": "Opções vegetarianas",
  "listingAttribute.glutenFreeOptions": "Opções sem glúten",
  "listingAttribute.halal": "Halal",
  "listingAttribute.alcoholFreeDrinks": "Boas bebidas sem álcool",
  "listingAttribute.brunch": "Brunch",
  "listingAttribute.kitchenOpenLate": "Cozinha aberta até tarde",
  "listingAttribute.liveMusic": "Música ao vivo",
  "listingAttribute.djNights": "Noites com DJ",
  "listingAttribute.dragShows": "Espetáculos drag",
  "listingAttribute.karaoke": "Karaoke",
  "listingAttribute.dancefloor": "Pista de dança",
  "listingAttribute.quietCorner": "Canto sossegado para conversar",
  "listingAttribute.smokingArea": "Zona de fumadores",
  "listingAttribute.coatCheck": "Bengaleiro",
  "listingAttribute.adultsOnly": "Só maiores de 18",
  "listingAttribute.exhibitions": "Exposições",
  "listingAttribute.readingsAndTalks": "Leituras e conversas",
  "listingAttribute.screenings": "Sessões de cinema",
  "listingAttribute.englishSubtitles": "Sessões com legendas em inglês",
  "listingAttribute.lgbtqSection": "Secção LGBTQ+",
  "listingAttribute.bookClub": "Clube de leitura",
  "listingAttribute.secondHand": "Em segunda mão",
  "listingAttribute.supportGroups": "Grupos de apoio",
  "listingAttribute.kitchenAccess": "Acesso à cozinha",
  "listingAttribute.projectorAndSound": "Projetor e som",
  "listingAttribute.quietRoom": "Sala sossegada",
  "listingAttribute.openToNonMembers": "Aberto a pessoas de fora",
  "listingAttribute.pricedByService":
    "Preço por serviço e comprimento do cabelo",
  "listingAttribute.curlyTexturedHair": "Cabelo encaracolado e crespo",
  "listingAttribute.colourSpecialist": "Especialista em cor",
  "listingAttribute.shavesAndBeards": "Barba e barbear",
  "listingAttribute.facialHairRemoval": "Remoção de pelos faciais",
  "listingAttribute.makeup": "Maquilhagem",
  "listingAttribute.privateRoom": "Sala privada disponível",
  "listingAttribute.dropInClasses": "Aulas avulsas",
  "listingAttribute.dayPasses": "Passes diários",
  "listingAttribute.classPacks": "Pacotes de aulas",
  "listingAttribute.memberships": "Planos de adesão",
  "listingAttribute.beginnerSessions": "Sessões para aprender o básico",
  "listingAttribute.transNonbinarySessions":
    "Sessões para pessoas trans e não binárias",
  "listingAttribute.privateChanging": "Cabines privadas para mudar de roupa",
  "listingAttribute.personalTraining": "Treino personalizado",
  "listingAttribute.takesInsurance": "Aceita seguros de saúde",
  "listingAttribute.onlineConsultations": "Também tem consultas online",
  "listingAttribute.homeVisits": "Consultas ao domicílio",
  "listingAttribute.sameWeekAppointments": "Marcações na mesma semana",
  "listingAttribute.sexualHealthPrep": "Saúde sexual e PrEP",
  "listingAttribute.transCareExperience":
    "Experiência em cuidados a pessoas trans",
  "listingAttribute.madeToOrder": "Feito por encomenda",
  "listingAttribute.customCommissions": "Peças por encomenda personalizada",
  "listingAttribute.localMakers": "Criação local",
  "listingAttribute.repairs": "Reparações",
  "listingAttribute.giftWrapping": "Embrulho para oferta",
  "listingAttribute.refurbished": "Equipamentos recondicionados",
  "listingAttribute.dataRecovery": "Recuperação de dados",
  "listingAttribute.beginnerHelp": "Ajuda com paciência enquanto aprendes",
  "listingAttribute.tradeIns": "Retoma de equipamentos",
  "listingAttribute.queerHistory": "História queer",
  "listingAttribute.walkingTours": "A pé",
  "listingAttribute.privateTours": "Visitas privadas",
  "listingAttribute.smallGroups": "Grupos pequenos",
  "listingAttribute.stepFreeRoute": "Percurso sem degraus",
  "listingAttribute.freeQuotes": "Orçamentos grátis",
  "listingAttribute.sameDay": "No próprio dia ou em urgência",
  "listingAttribute.weekendVisits": "Visitas ao fim de semana",
  "listingAttribute.insured": "Com seguro",
  "listingAttribute.smallJobs": "Trabalhos pequenos são bem-vindos",
  "listingAttribute.byAppointment": "Por marcação",
  "listingAttribute.beginnerFriendly": "Bom para aprender",
  "listingAttribute.goodForGifts": "Bom para presentes",
  "listingAttribute.giftCards": "Cartões-oferta",
  "listingAttribute.freeFirstCall": "Primeira conversa grátis",
  "listingAttribute.slidingScale": "Preço solidário",
  "listingAttribute.payWhatYouCan": "Paga o que puderes",
  "listingAttribute.studentDiscount": "Desconto para estudantes",
  "listingAttribute.group.around": "No espaço",
  "listingAttribute.group.food": "Comida e bebida",
  "listingAttribute.group.nightlife": "Noites",
  "listingAttribute.group.culture": "Cultura",
  "listingAttribute.group.space": "O espaço",
  "listingAttribute.group.grooming": "Cabelo e cuidados",
  "listingAttribute.group.fitness": "Treino",
  "listingAttribute.group.health": "Cuidados de saúde",
  "listingAttribute.group.design": "Feito aqui",
  "listingAttribute.group.tech": "Ajuda com tecnologia",
  "listingAttribute.group.tours": "Visitas",
  "listingAttribute.group.homeServices": "Em tua casa",
  "listingAttribute.group.onlineOffering": "O que oferecemos",
  "listingAttribute.group.onlineFood": "Comida e bebida",
  "listingAttribute.group.onlineOrdering": "Encomendas",
  "listingAttribute.group.onlineSessions": "Sessões",
  "listingAttribute.group.pricing": "Preços",
  "listingAttribute.group.other": "Mais detalhes",
  // ── Como se entra, como se paga, práticas de inclusão e idiomas.
  "listingFacts.entry.walkIn": "Entra quando quiseres",
  "listingFacts.entry.walkInMobile": "É só aparecer",
  "listingFacts.entry.bookingRecommended": "Reserva recomendada",
  "listingFacts.entry.appointmentOnly": "Só por marcação",
  "listingFacts.entry.membersOnly": "Só para membros",
  "listingFacts.cover.free": "Entrada livre",
  "listingFacts.cover.freeBefore": "Entrada livre até às {time}",
  "listingFacts.cover.freeBeforeChoice": "Entrada livre até certa hora",
  "listingFacts.cover.cover": "Entrada paga",
  "listingFacts.cover.ticketed": "Com bilhete",
  "listingFacts.payment.card": "Cartão",
  "listingFacts.payment.mbway": "MB WAY",
  "listingFacts.payment.multibanco": "Multibanco",
  "listingFacts.payment.cash": "Dinheiro",
  "listingFacts.payment.cashOnly": "Só dinheiro",
  "listingFacts.practice.chosenName":
    "Trata as pessoas pelo nome que escolheram",
  "listingFacts.practice.chosenNameHelp":
    "A tua equipa pergunta a cada pessoa que nome usa e trata-a por esse nome, mesmo que o documento de identificação diga outro.",
  "listingFacts.practice.saferSpacePolicy":
    "Tem uma política de espaço seguro pública",
  "listingFacts.practice.saferSpacePolicyHelp":
    "Uma política escrita que qualquer pessoa pode ler antes de vir. Cola o link no campo em baixo.",
  "listingFacts.practice.namedContact": "Tem uma pessoa de contacto no local",
  "listingFacts.practice.namedContactHelp":
    "Em cada turno, uma pessoa da equipa resolve qualquer problema, e quem vem sabe a quem se dirigir.",
  "listingFacts.practice.harmReduction": "Redução de riscos disponível",
  "listingFacts.practice.harmReductionHelp":
    "Água, preservativos, tiras de teste ou naloxona à mão, e uma equipa que sabe onde estão.",
  // Os endónimos ficam iguais; só os Sinais Internacionais se traduzem.
  "listingFacts.language.pt": "Português",
  "listingFacts.language.ptBR": "Português (Brasil)",
  "listingFacts.language.en": "English",
  "listingFacts.language.es": "Español",
  "listingFacts.language.fr": "Français",
  "listingFacts.language.it": "Italiano",
  "listingFacts.language.de": "Deutsch",
  "listingFacts.language.uk": "Українська",
  "listingFacts.language.ru": "Русский",
  "listingFacts.language.zh": "中文",
  "listingFacts.language.hi": "हिन्दी",
  "listingFacts.language.ne": "नेपाली",
  "listingFacts.language.bn": "বাংলা",
  "listingFacts.language.ar": "العربية",
  "listingFacts.language.kea": "Kriolu (Cabo Verde)",
  "listingFacts.language.lgp": "LGP (língua gestual)",
  "listingFacts.language.ils": "Sinais Internacionais",
  "listingFacts.nif.yes": "Sim",
  "listingFacts.nif.no": "Não",
  // Passo 3 — prático
  "listBusiness.step3.title": "A parte",
  "listBusiness.step3.em": "prática",
  "listBusiness.step3.sub":
    "Como as pessoas te encontram, o horário e onde te contactar. Partilha só o que quiseres tornar público.",
  "listBusiness.step3.onlineOnly.title": "Este negócio é só online",
  "listBusiness.step3.onlineOnly.note":
    "Não precisas de morada. Adiciona o teu site ou redes sociais abaixo para que saibam como te contactar.",
  "listBusiness.step3.addressLabel": "Morada",
  "listBusiness.step3.addressHelper":
    "Basta a rua e o número. Colocamos o pino a partir daí.",
  "listBusiness.step3.addressPlaceholder":
    "R. Antero de Quental 26, 1170-024 Lisboa",
  "listBusiness.step3.locateAddress": "Localizar esta morada",
  "listBusiness.step3.locateError":
    "Não conseguimos encontrar essa morada. Tenta acrescentar a cidade ou o código postal, ou coloca um pino no teu bairro abaixo.",
  "listBusiness.step3.locateDemoHint":
    "No modo demo não é possível procurar uma morada online. Colocámos um pino perto do teu bairro. Arrasta-o para o local exato.",
  "listBusiness.step3.dropNeighbourhoodPin": "Colocar um pino em {hood}",
  "listBusiness.step3.mapLinkLabel": "Link do Google Maps",
  "listBusiness.step3.mapLinkHelper":
    "Abre o teu espaço no Google Maps, toca em Partilhar e cola o link. Colocamos o pino por ti.",
  "listBusiness.step3.mapLinkPlaceholder": "https://maps.app.goo.gl/…",
  "listBusiness.step3.findOnMap": "Encontrar no mapa",
  "listBusiness.step3.resolving": "A localizar…",
  "listBusiness.step3.resolveError":
    "Não conseguimos ler esse link. Cola um link de um local do Google Maps e tenta de novo.",
  "listBusiness.step3.unsupportedLinkDemo":
    "No modo demo, cola o link completo google.com/maps/… Os links curtos só funcionam fora do modo demo.",
  "listBusiness.step3.pinPlaced": "Pino colocado perto de {place}",
  "listBusiness.step3.usePlaceName": "Usar “{place}” como morada",
  "listBusiness.step3.mapAria":
    "Mapa: arrasta o pino para definir o local exato.",
  "listBusiness.step3.hoursHeading": "Horário de funcionamento *",
  "listBusiness.step3.hoursHint":
    "Ativa um dia para definir o horário. Junta um segundo período para a pausa de almoço.",
  "listBusiness.step3.copyMonday": "Copiar segunda-feira para todos os dias",
  "listBusiness.step3.markAllClosed": "Marcar tudo como fechado",
  "listBusiness.step3.open": "Aberto",
  "listBusiness.step3.closed": "Fechado",
  "listBusiness.step3.opensAria": "{day}: abertura",
  "listBusiness.step3.closesAria": "{day}: fecho",
  "listBusiness.step3.dayOpenAria": "Aberto: {day}",
  "listBusiness.step3.addHoursAria": "Adicionar segundo período em {day}",
  "listBusiness.step3.addHoursTip": "Adicionar pausa",
  "listBusiness.step3.removeHoursAria": "Remover segundo período de {day}",
  "listBusiness.step3.removeFirstHoursAria":
    "Remover primeiro período de {day}",
  "listBusiness.step3.removeSecondWindow": "Remover segundo período",
  "listBusiness.step3.nextDay": "dia seguinte",
  "listBusiness.step3.hoursWarning":
    "Verifica estes horários: um período está em branco, tem duração zero ou sobrepõe-se.",
  "listBusiness.step3.hoursNoteLabel":
    "Uma nota curta sobre o horário (opcional)",
  "listBusiness.step3.hoursNotePlaceholder":
    "Fechado à segunda. A sala das traseiras reserva-se à parte.",
  "listBusiness.step3.hoursNotePlaceholderMobile":
    "Folga à segunda. Os grupos privados marcam-se à parte.",
  "listBusiness.step3.onlineHeading": "Onde te encontrar online",
  "listBusiness.step3.onlineHeadingOnline": "Outras formas de te contactar",
  "listBusiness.step3.onlineHint":
    "És tu que escolhes o que é público. Deixa em branco o que preferires manter fora do anúncio.",
  "listBusiness.step3.gettingInHeading": "Como se entra e como se paga",
  "listBusiness.step3.notSaying": "Prefiro não dizer",
  "listBusiness.step3.entry.label": "Como é que as pessoas entram?",
  "listBusiness.step3.entry.helper":
    "Escolhe o que se aplica na maioria dos dias.",
  "listBusiness.step3.entry.appointmentLinked":
    "Isto também marca o teu horário como Só por marcação.",
  "listBusiness.step3.cover.label": "Entrada",
  "listBusiness.step3.cover.helper": "Quanto custa entrar numa noite normal.",
  "listBusiness.step3.cover.timeLabel": "Livre até às",
  "listBusiness.step3.cover.timeError":
    "Indica até que horas a entrada é livre.",
  "listBusiness.step3.pay.label": "Formas de pagamento no local",
  "listBusiness.step3.pay.helper":
    "Marca todas as formas de pagamento que aceitas.",
  "listBusiness.step3.nif.label": "Faturas com NIF",
  "listBusiness.step3.nif.helper":
    "As pessoas podem pedir fatura com o número de contribuinte?",
  "listBusiness.step3.titleOnline": "Como é que as pessoas",
  "listBusiness.step3.emOnline": "te compram",
  "listBusiness.step3.subBuy":
    "Onde se compra ou marca, como chega às pessoas e como te contactam. Partilha só o que queres tornar público.",
  "listBusiness.online.mainLink.label": "Link principal",
  "listBusiness.online.mainLink.helper":
    "Onde as pessoas compram, marcam ou leem o teu trabalho. O botão Visitar do teu cartão abre-o.",
  "listBusiness.online.mainLink.helperPlace":
    "Onde as pessoas compram ou marcam online. A tua página mostra-o em Encomendas e entregas.",
  "listBusiness.online.mainLink.placeholder": "atualoja.pt",
  "listBusiness.online.mainLink.kindLabel": "O que o link abre",
  "listBusiness.online.mainLink.kind.shop": "Loja",
  "listBusiness.online.mainLink.kind.booking": "Marcações",
  "listBusiness.online.mainLink.kind.website": "Site",
  "listBusiness.online.mainLink.kind.newsletter": "Newsletter",
  "listBusiness.online.moreLinks.label": "Mais links",
  "listBusiness.online.moreLinks.helper":
    "Até 4. Escolhe a plataforma, para a tua página mostrar o nome dela.",
  "listBusiness.online.moreLinks.platformLabel": "Plataforma",
  "listBusiness.online.moreLinks.platformPlaceholder": "Escolhe uma plataforma",
  "listBusiness.online.moreLinks.urlLabel": "Link",
  "listBusiness.online.moreLinks.urlLabelRow": "Link {position}",
  "listBusiness.online.moreLinks.platformLabelRow":
    "Plataforma do link {position}",
  "listBusiness.online.moreLinks.rowPlatformMissing":
    "Escolhe a plataforma deste link.",
  "listBusiness.online.moreLinks.rowUrlMissing":
    "Acrescenta o endereço do link, ou remove esta linha.",
  "listBusiness.online.moreLinks.urlPlaceholder":
    "etsy.com/shop/onomedatualoja",
  "listBusiness.online.moreLinks.addCta": "Adicionar um link",
  "listBusiness.online.moreLinks.remove": "Remover o link {position}",
  "listBusiness.online.moreLinks.ceilingHint":
    "Chegaste ao limite de {count} links.",
  "listBusiness.online.platform.etsy": "Etsy",
  "listBusiness.online.platform.vinted": "Vinted",
  "listBusiness.online.platform.bandcamp": "Bandcamp",
  "listBusiness.online.platform.kofi": "Ko-fi",
  "listBusiness.online.platform.patreon": "Patreon",
  "listBusiness.online.platform.substack": "Substack",
  "listBusiness.online.platform.tiktok": "TikTok",
  "listBusiness.online.platform.linktree": "Linktree",
  "listBusiness.online.platform.other": "Outro site",
  "listBusiness.online.fulfilment.label": "Como é que as pessoas o recebem",
  "listBusiness.online.fulfilment.helperClaim":
    "Escolhe todas as opções que se aplicam. Um formato de sessão mais abaixo também conta.",
  "listBusiness.online.fulfilment.helperClaimNoSessions":
    "Escolhe todas as opções que se aplicam. É preciso pelo menos uma.",
  "listBusiness.online.fulfilment.helperSuggest":
    "Opcional. Escolhe o que souberes.",
  "listBusiness.online.fulfilment.helperPlace":
    "Escolhe todas as formas de te encomendarem online.",
  "listBusiness.online.fulfilment.shipsPortugal": "Envia para Portugal",
  "listBusiness.online.fulfilment.shipsEu": "Envia para toda a UE",
  "listBusiness.online.fulfilment.shipsWorldwide": "Envia para todo o mundo",
  "listBusiness.online.fulfilment.digital": "Download digital",
  "listBusiness.online.fulfilment.pickupLisbon": "Recolha em Lisboa",
  "listBusiness.online.pickupNote.label": "Onde e quando recolher",
  "listBusiness.online.pickupNote.placeholder":
    "Na Livraria Rosa, no Intendente, aos sábados",
  "listBusiness.online.shipsFrom.label": "Envia a partir de",
  "listBusiness.online.shipsFrom.portugal": "Portugal",
  "listBusiness.online.shipsFrom.eu": "Outro país da UE",
  "listBusiness.online.shipsFrom.outsideEu": "Fora da UE",
  "listBusiness.online.vat.title":
    "Os preços incluem IVA e taxas de importação (IOSS)",
  "listBusiness.online.vat.sub":
    "Deixa desligado quando quem compra em Portugal paga IVA e taxas na entrega. A tua página explica o que isso significa.",
  "listBusiness.online.payments.label": "Formas de pagamento",
  "listBusiness.online.payment.mbway": "MB WAY",
  "listBusiness.online.payment.multibanco": "Multibanco",
  "listBusiness.online.payment.card": "Cartão",
  "listBusiness.online.payment.paypal": "PayPal",
  "listBusiness.online.payment.bankTransfer": "Transferência bancária",
  "listBusiness.online.sessions.label": "Formatos das sessões",
  "listBusiness.online.sessions.helper":
    "Como decorrem as tuas sessões ou aulas.",
  "listBusiness.online.session.video": "Vídeo",
  "listBusiness.online.session.phone": "Telefone",
  "listBusiness.online.session.chat": "Chat",
  "listBusiness.online.session.inPerson": "Presencial em Lisboa",
  "listBusiness.online.registration.label": "Registo profissional",
  "listBusiness.online.registration.helper":
    "Opcional. A tua página mostra-o tal como o indicas. A QueerPulse não verifica registos.",
  "listBusiness.online.registration.bodyLabel": "Entidade de registo",
  "listBusiness.online.registration.body.none": "Sem registo",
  "listBusiness.online.registration.body.opp": "OPP (Ordem dos Psicólogos)",
  "listBusiness.online.registration.body.ordemMedicos": "Ordem dos Médicos",
  "listBusiness.online.registration.body.other": "Outra ordem profissional",
  "listBusiness.online.registration.numberLabel": "Número de registo",
  "listBusiness.online.replyNote.label": "Quando respondes e envias",
  "listBusiness.online.replyNote.placeholder":
    "Embalamos encomendas às terças e sextas. Respondemos a mensagens em menos de um dia.",
  "listBusiness.online.alsoSells.title": "Também vendemos online",
  "listBusiness.online.alsoSells.sub":
    "Acrescenta o link da loja e como se encomenda. O teu cartão ganha a etiqueta Também online.",
  "listBusiness.online.alsoSells.heading": "Vender online",
  "listBusiness.step3.meetingPoint.title":
    "As pessoas vêm ter connosco a um sítio fixo",
  "listBusiness.step3.meetingPoint.sub":
    "Deixa desligado se vais ter com as pessoas. A tua página não mostra mapa nem morada.",
  "listBusiness.step3.meetingPoint.note":
    "Fica visível para toda a gente. Escolhe um sítio público, como uma praça ou a porta de um café.",
  "listBusiness.step3.byAppointment.title": "Só por marcação",
  "listBusiness.step3.byAppointment.sub":
    "Sem horário fixo. As pessoas contactam-te para marcar.",
  "listBusiness.step3.byAppointment.linked":
    "Isto também muda “Como se entra” para “Só por marcação”.",
  "listBusiness.social.instagram.placeholder": "Instagram · @nome",
  "listBusiness.social.website.placeholder": "Site · oteulugar.pt",
  "listBusiness.social.website.err": "Isso não parece um endereço web.",
  "listBusiness.social.email.placeholder": "Email · ola@oteulugar.pt",
  "listBusiness.social.email.err": "Isso não parece um email.",
  "listBusiness.social.phone.placeholder": "Telefone · +351 …",
  "listBusiness.social.phone.err": "Isso não parece um número de telefone.",
  // Dias
  "listBusiness.day.mon": "Segunda-feira",
  "listBusiness.day.tue": "Terça-feira",
  "listBusiness.day.wed": "Quarta-feira",
  "listBusiness.day.thu": "Quinta-feira",
  "listBusiness.day.fri": "Sexta-feira",
  "listBusiness.day.sat": "Sábado",
  "listBusiness.day.sun": "Domingo",
  // Passo 4 — fotos e tu
  "listBusiness.step4.title": "Fotos, e",
  "listBusiness.step4.em": "um pouco sobre ti.",
  "listBusiness.step4.sub":
    "As fotos ajudam as pessoas a sentir o ambiente antes de chegarem. E gostamos de saber quem abre a porta.",
  "listBusiness.step4.photosLabel": "Algumas fotos (opcional)",
  "listBusiness.step4.coverLabel": "Foto de capa (opcional)",
  "listBusiness.step4.coverHelper":
    "Aparece no teu cartão no diretório. Sem ela, o cartão usa o teu plano geral. Horizontal · pelo menos 400px de largura.",
  "listBusiness.step4.coverHelperFirstPhoto":
    "Aparece no teu cartão no diretório. Sem ela, o cartão usa a tua primeira foto. Horizontal · pelo menos 400px de largura.",
  "listBusiness.step4.cover.placeholder": "Aparece no teu cartão do diretório",
  "listBusiness.step4.alt.cover": "Capa · texto alternativo",
  "listBusiness.step4.photosHelper":
    "Mostra o espaço, alguns detalhes e as pessoas que lhe dão vida. O formato horizontal resulta melhor · idealmente ≥1200px de largura · sem gráficos carregados de texto.",
  "listBusiness.step4.gallery.wide": "Plano geral do espaço",
  "listBusiness.step4.gallery.detail": "Um detalhe",
  "listBusiness.step4.gallery.vibe": "Pessoas / ambiente",
  "listBusiness.step4.subOnline":
    "As fotos ajudam as pessoas a ver o que fazes antes de comprarem. E gostamos de saber quem está por trás.",
  "listBusiness.step4.subMobile":
    "As fotos ajudam as pessoas a imaginar o que fazes e quem vão conhecer. E gostamos de saber quem está por trás.",
  "listBusiness.step4.photosHelperOnline":
    "Os teus produtos, o teu espaço de trabalho ou o teu logótipo, tudo serve. O formato horizontal resulta melhor.",
  "listBusiness.step4.photosHelperMobile":
    "Tu a trabalhar ou o ponto de encontro, qualquer um serve. O formato horizontal resulta melhor.",
  "listBusiness.step4.photosRepositionNote":
    "As fotos podem parecer desalinhadas neste editor. Quando o anúncio estiver publicado, usa Reposicionar fotos na página para enquadrar cada uma.",
  "listBusiness.step4.gallery.wideOnline":
    "Os teus produtos, o teu espaço de trabalho ou o teu logótipo",
  "listBusiness.step4.gallery.wideMobile":
    "Tu a trabalhar, ou o ponto de encontro",
  "listBusiness.step4.gallery.detailOnline": "Um produto de perto",
  "listBusiness.step4.gallery.detailMobile": "O teu trabalho de perto",
  "listBusiness.step4.gallery.detail2Mobile": "Outro momento do teu trabalho",
  "listBusiness.step4.gallery.vibeOnline": "Tu a trabalhar",
  "listBusiness.step4.gallery.vibeMobile": "As pessoas no dia",
  "listBusiness.step4.alt.wide": "Plano geral · texto alternativo",
  "listBusiness.step4.alt.d1": "Detalhe 1 · texto alternativo",
  "listBusiness.step4.alt.d2": "Detalhe 2 · texto alternativo",
  "listBusiness.step4.alt.vibe": "Ambiente · texto alternativo",
  "listBusiness.step4.alt.forCaption": "{caption} · texto alternativo",
  "listBusiness.step4.altPlaceholder":
    "Descreve a imagem para pessoas cegas ou com baixa visão",
  "listBusiness.step4.altPlaceholderRequired":
    "Obrigatório: descreve a imagem para pessoas cegas ou com baixa visão",
  "listBusiness.step4.photo.upload": "Carregar",
  "listBusiness.step4.photo.change": "Trocar",
  "listBusiness.step4.photo.remove": "Remover foto",
  "listBusiness.step4.photo.serverRejected":
    "Não conseguimos guardar esta foto. Carrega-a de novo ou escolhe outra.",
  "listBusiness.step4.aboutYouHeading": "Um pouco sobre ti",
  "listBusiness.step4.relLabel": "A tua relação com o negócio",
  "listBusiness.step4.relAria": "A tua relação",
  "listBusiness.step4.ownerNameLabel": "O teu nome",
  "listBusiness.step4.ownerNamePlaceholder": "ex.: Sandra Lopes",
  "listBusiness.step4.ownerNameFromAccount": "O nome da tua conta.",
  "listBusiness.step4.ownerNameCustomHelper":
    "Aparece no anúncio em vez do nome da tua conta.",
  "listBusiness.step4.ownerNameUseCustom": "Usar outro nome",
  "listBusiness.step4.ownerNameUseAccount": "Usar o nome da minha conta",
  "listBusiness.step4.ownerRoleLabel": "O teu papel",
  "listBusiness.step4.ownerRolePlaceholder": "Escolhe o teu papel",
  "listBusiness.step4.ownerBioLabel": "Uma linha ou duas sobre ti (opcional)",
  "listBusiness.step4.ownerBioPlaceholder":
    "Pegámos numa pastelaria com 60 anos em 2019 e reconstruímo-la à volta de uma regra: toda a gente é bem-vinda, exatamente como é.",
  "listBusiness.step4.visLabel": "Quem pode ver o teu nome?",
  "listBusiness.step4.visAria": "Visibilidade do nome",
  "listBusiness.step4.linkProfileLabel": "Ligar ao teu perfil? (opcional)",
  "listBusiness.step4.linkProfileTitle": "Mostrar que faço parte da QueerPulse",
  "listBusiness.step4.linkProfileDesc":
    "Põe um rosto familiar e verificado no anúncio. Tens sessão iniciada como {name}.",
  "listBusiness.step4.linkProfileToggleLabel": "Ligar ao perfil",
  "listBusiness.step4.ownedByLabel": "De quem é e quem o gere? (opcional)",
  "listBusiness.step4.ownedByHelper":
    "Marca as opções que se aplicam, ou nenhuma. Cada uma aparece como etiqueta no anúncio, e as pessoas podem filtrar o diretório por ela.",
  "listBusiness.step4.ownedByAria": "De quem é e quem o gere",
  "listBusiness.step4.ownedBy.women.title": "Mulheres",
  "listBusiness.step4.ownedBy.women.sub":
    "Mulheres cis e trans, sem distinção.",
  "listBusiness.step4.ownedBy.trans.title": "Pessoas trans",
  "listBusiness.step4.ownedBy.trans.sub": "Pessoas trans de qualquer género.",
  "listBusiness.step4.ownedBy.nonbinary.title": "Pessoas não binárias",
  "listBusiness.step4.ownedBy.nonbinary.sub":
    "Incluindo pessoas genderqueer, agénero e de género fluido.",
  "listBusiness.step4.ownedBy.bipoc.title": "Pessoas BIPOC",
  "listBusiness.step4.ownedBy.bipoc.sub":
    "Pessoas negras, indígenas e racializadas.",
  "listBusiness.step4.ownedBy.migrant.title": "Pessoas migrantes",
  "listBusiness.step4.ownedBy.migrant.sub":
    "Pessoas que vieram de outro país para Portugal.",
  "listBusiness.step4.ownedByPublicNote":
    "Estas etiquetas são públicas, mesmo que mantenhas o teu nome privado. Num negócio pequeno, uma etiqueta pode apontar diretamente para ti, por isso marca só o que não te importas que toda a gente saiba. Podes mudar isto quando quiseres.",
  "listBusiness.step4.loopHeading": "Fica a par",
  "listBusiness.step4.notifyNote":
    "Uma notificação da QueerPulse avisa-te quando o teu anúncio ficar no ar, e as perguntas da equipa chegam por mensagem na QueerPulse.",
  "listBusiness.step4.consent":
    "És tu que controlas o que é público. <b>Os contactos que deixares em branco ficam fora do anúncio.</b> Queres o teu nome privado? Escolhe “só o papel” ou “anonimato” acima. Não há problema nenhum.",
  "listBusiness.step4.suggest.title": "Algumas",
  "listBusiness.step4.suggest.em": "fotos.",
  "listBusiness.step4.suggest.sub":
    "As fotos ajudam as pessoas a imaginar o sítio antes de irem. Partilha as que tiveres, e o negócio pode juntar as suas mais tarde.",
  "listBusiness.step4.suggest.subOnline":
    "As fotos ajudam as pessoas a imaginar o que vão receber. Partilha as que tiveres, e o negócio pode juntar as suas mais tarde.",
  "listBusiness.step4.suggest.subMobile":
    "As fotos ajudam as pessoas a imaginar o trabalho e quem vão conhecer. Partilha as que tiveres, e o negócio pode juntar as suas mais tarde.",
  // Opções de ligação
  "listBusiness.ownerRole.owner": "Pessoa proprietária",
  "listBusiness.ownerRole.coOwner": "Pessoa coproprietária",
  "listBusiness.ownerRole.founder": "Pessoa fundadora",
  "listBusiness.ownerRole.coFounder": "Pessoa cofundadora",
  "listBusiness.ownerRole.manager": "Gerente",
  "listBusiness.ownerRole.headChef": "Chef",
  "listBusiness.ownerRole.host": "Pessoa anfitriã",
  "listBusiness.ownerRole.teamMember": "Pessoa da equipa",
  "listBusiness.rel.own.label": "É meu, ou em parte meu",
  "listBusiness.rel.own.desc": "O negócio pertence-te, no todo ou em parte.",
  "listBusiness.rel.run.label": "Faço a gestão ou ajudo a gerir",
  "listBusiness.rel.run.desc": "No dia a dia, é em parte teu.",
  "listBusiness.rel.work.label": "Trabalho aqui",
  "listBusiness.rel.work.desc":
    "Fazes parte da equipa e tens luz verde da pessoa proprietária para anunciar.",
  "listBusiness.rel.regular.label": "Sou cliente habitual e adoro",
  "listBusiness.rel.regular.desc": "Sugeres um negócio que te tem tratado bem.",
  // Opções de visibilidade
  "listBusiness.vis.public.label": "O meu nome e o meu papel",
  "listBusiness.vis.public.desc": "Ambos aparecem no anúncio.",
  "listBusiness.vis.role.label": "Só o meu papel",
  "listBusiness.vis.role.desc": "“Pessoa proprietária”, mas sem nome.",
  "listBusiness.vis.anon.label": "Manter o anonimato",
  "listBusiness.vis.anon.desc": "Visível só para a equipa da comunidade.",
  // Passo 5 — revisão
  "listBusiness.step5.title": "Uma última vista de olhos",
  "listBusiness.step5.em": "antes de ir para a equipa.",
  "listBusiness.step5.sub":
    "Aqui está tudo o que nos contaste. Volta atrás para editar qualquer parte. Nada fica fechado até enviares.",
  "listBusiness.step5.edit.title": "Uma última vista de olhos",
  "listBusiness.step5.edit.em": "às tuas alterações.",
  "listBusiness.step5.edit.sub":
    "É assim que o anúncio vai ficar depois de guardares. Volta atrás para mudar qualquer parte.",
  "listBusiness.step5.slugLabel": "O teu anúncio vai ficar em",
  "listBusiness.step5.slugDomain": "queerpulse.app/directory/",
  "listBusiness.step5.editCta": "Editar",
  "listBusiness.step5.notAdded": "Por preencher",
  "listBusiness.step5.group.pathPlace": "Tu e o negócio",
  "listBusiness.step5.group.basics": "Básico",
  "listBusiness.step5.group.story": "História",
  "listBusiness.step5.group.practical": "Prático",
  "listBusiness.step5.group.photosYou": "Fotos e tu",
  "listBusiness.step5.row.listingAs": "A anunciar como",
  "listBusiness.step5.row.name": "Nome",
  "listBusiness.step5.row.category": "Categoria",
  "listBusiness.step5.row.neighbourhood": "Bairro",
  "listBusiness.step5.row.ownership": "Propriedade",
  "listBusiness.step5.row.ownedBy": "De quem é e quem gere",
  "listBusiness.step5.row.price": "Preço",
  "listBusiness.step5.row.oneLiner": "Descrição curta",
  "listBusiness.step5.row.tagline": "Lema",
  "listBusiness.step5.row.whatItIs": "Descrição",
  "listBusiness.step5.row.languages": "Idiomas",
  "listBusiness.step5.row.attributes": "O que se aplica",
  "listBusiness.step5.row.highlights": "Destaques do cartão",
  "listBusiness.step5.row.practices": "Práticas de inclusão",
  "listBusiness.step5.row.entry": "Como se entra",
  "listBusiness.step5.row.cover": "Entrada",
  "listBusiness.step5.row.nif": "Faturas com NIF",
  "listBusiness.step5.row.address": "Morada",
  "listBusiness.step5.row.hours": "Horário",
  "listBusiness.step5.row.online": "Online",
  "listBusiness.step5.row.whereFound": "Onde as pessoas o encontram",
  "listBusiness.step5.row.basedIn": "Com base em",
  "listBusiness.step5.row.adultTerms": "Regras 18+",
  "listBusiness.step5.adultTermsAccepted": "Aceites",
  "listBusiness.step5.row.mainLink": "Link principal",
  "listBusiness.step5.row.howGet": "Como o recebem",
  "listBusiness.step5.row.payments": "Formas de pagamento",
  "listBusiness.step5.row.paymentsInPerson": "Formas de pagamento no local",
  "listBusiness.step5.row.sessions": "Formatos das sessões",
  "listBusiness.step5.row.replyNote": "Respostas e envios",
  "listBusiness.step5.row.alsoOnline": "Também vende online",
  "listBusiness.step5.row.whereYouWork": "Onde trabalhas",
  "listBusiness.step5.row.meetingPoint": "Ponto de encontro",
  "listBusiness.step5.meetingPoint.none": "Sem sítio fixo",
  "listBusiness.step5.row.you": "Tu",
  "listBusiness.step5.row.nameShown": "Nome mostrado",
  "listBusiness.step5.listingAs.claim": "Sou eu que giro este negócio",
  "listBusiness.step5.listingAs.suggest": "A sugerir um negócio de que gosto",
  "listBusiness.step5.nameShown.public": "O meu nome e o meu papel",
  "listBusiness.step5.nameShown.role": "Só o meu papel",
  "listBusiness.step5.nameShown.anon": "Anonimato",
  "listBusiness.step5.online.instagram": "Instagram",
  "listBusiness.step5.online.website": "Site",
  "listBusiness.step5.online.email": "Email",
  "listBusiness.step5.online.phone": "Telefone",
  "listBusiness.step5.vouchLine":
    "<b>Com o teu voto de confiança, {name}.</b> O teu nome vai junto para a equipa saber que há alguém de confiança por trás disto. Depois de ficar no ar, outras pessoas podem juntar o seu voto de confiança.",
  "listBusiness.step5.beforeSendHeading": "Antes de enviares",
  "listBusiness.step5.consentOuting.title":
    "Percebo que este anúncio vai ser público e pesquisável.",
  "listBusiness.step5.consentOuting.sub":
    "Anunciar um negócio como queer-owned, com um nome associado, é uma divulgação pública. Escolhi acima o que fica visível e aceito que isto fique à vista de toda a gente.",
  "listBusiness.step5.consentGuide.title":
    "Está tudo aqui correto, tanto quanto sei.",
  "listBusiness.step5.consentGuide.sub":
    "Li as diretrizes da comunidade e a forma como os meus dados são usados.",
  "listBusiness.step5.submitNote":
    "<b>A nossa equipa revê cada anúncio.</b> É isto que mantém o diretório verificado pela comunidade. Nada é publicado automaticamente. Lemo-lo em poucos dias, e a QueerPulse avisa-te quando ficar no ar (ou a equipa manda-te mensagem se tivermos uma pergunta). Podes editá-lo ou retirá-lo a qualquer momento até lá.",
  "listBusiness.step5.suggestNote":
    "<b>A nossa equipa revê cada anúncio.</b> A QueerPulse cuida deste até o negócio o reivindicar, e o teu nome fica de fora. Recebes uma notificação quando estiver no ar.",
  // Painel de sucesso
  "listBusiness.success.stage.review": "Em revisão",
  "listBusiness.success.stage.question": "Pergunta rápida",
  "listBusiness.success.stage.live": "No ar no diretório",
  "listBusiness.success.title.review.text": "Já está com",
  "listBusiness.success.title.review.em": "a comunidade.",
  "listBusiness.success.title.question.text": "Só",
  "listBusiness.success.title.question.em": "uma coisinha.",
  "listBusiness.success.title.live.text": "Estás",
  "listBusiness.success.title.live.em": "no mapa.",
  "listBusiness.success.title.suggestLive.text": "Está",
  "listBusiness.success.title.suggestLive.em": "no mapa.",
  "listBusiness.success.note.review":
    "Agradecemos o contributo para o diretório. <b>A nossa equipa da comunidade lê cada anúncio</b> antes de ficar no ar. É essa a promessa por trás do nosso selo de verificação pela comunidade. Revemos em <b>poucos dias</b> e recebes uma notificação da QueerPulse assim que estiver no ar.",
  "listBusiness.success.note.question":
    "<b>A equipa tem uma pequena pergunta</b> antes de ficar no ar. Está à tua espera nas mensagens da QueerPulse. Não se passa nada de errado; basta uma resposta rápida e segue tudo em frente.",
  "listBusiness.success.note.live":
    "<b>Já está no ar no diretório.</b> O teu anúncio já pode ser encontrado pela comunidade. Agradecemos a ajuda a tornar o diretório um bocadinho mais completo.",
  "listBusiness.success.note.suggestReview":
    "Agradecemos a sugestão. <b>A nossa equipa da comunidade lê cada anúncio</b> antes de ficar no ar. A QueerPulse cuida dele até o negócio o reivindicar, e o teu nome fica de fora. Recebes uma notificação assim que estiver no ar.",
  "listBusiness.success.note.suggestLive":
    "<b>Já está no ar no diretório.</b> Agradecemos a ajuda a tornar o diretório um bocadinho mais completo. Se afinal és tu que geres este negócio, podes reivindicá-lo a partir da página dele.",
  "listBusiness.success.fallbackName": "O teu negócio",
  "listBusiness.success.withdrawConfirm":
    "Retirar <b>{name}</b>? Isto tira-o da revisão. Podes sempre anunciá-lo outra vez mais tarde.",
  "listBusiness.success.withdrawFallbackName": "este anúncio",
  "listBusiness.success.keepIt": "Manter",
  "listBusiness.success.yesWithdraw": "Sim, retirar",
  "listBusiness.success.backToDirectory": "Voltar ao diretório",
  "listBusiness.success.viewOnProfile": "Ver no teu perfil",
  "listBusiness.success.editSubmission": "Editar submissão",
  "listBusiness.success.listAnother": "Anunciar outro negócio",
  "listBusiness.success.sendCorrection": "Enviar uma correção",
  "listBusiness.success.withdraw": "Retirar",
  "listBusiness.success.reference":
    "Referência · <b>{ref}</b>  ·  guarda-a algures",
  // Etiquetas dos chips de "o que falta"
  "listBusiness.missing.path": "como conheces o negócio",
  "listBusiness.missing.name": "um nome",
  "listBusiness.missing.cats": "uma categoria",
  "listBusiness.missing.hood": "um bairro",
  "listBusiness.missing.badge": "quem o gere",
  "listBusiness.missing.price": "um escalão de preço",
  "listBusiness.missing.blurb": "a descrição curta",
  "listBusiness.missing.tagline": "um lema",
  "listBusiness.missing.whatItIs": "uma descrição",
  "listBusiness.missing.address": "uma morada",
  "listBusiness.missing.pin": "um pino no mapa",
  "listBusiness.missing.hours": "o horário",
  "listBusiness.missing.hoursInvalid": "uma correção no horário",
  "listBusiness.missing.hoursExceptionsInvalid":
    "uma correção nas exceções por data",
  "listBusiness.missing.socialFormat":
    "o formato dos links de contacto corrigido",
  "listBusiness.missing.rel": "a tua ligação",
  "listBusiness.missing.ownerName": "o teu nome",
  "listBusiness.missing.ownerRole": "o teu papel",
  "listBusiness.missing.alt": "texto alternativo para as tuas fotos",
  "listBusiness.missing.consent": "as duas confirmações",
  "listBusiness.missing.services": "um nome e um preço em cada serviço",
  "listBusiness.missing.menu":
    "um nome em cada item do menu, um preço (um número) em cada item fora de uma subsecção, e um nome em cada secção e subsecção",
  "listBusiness.missing.menuLink":
    "um endereço web que funcione no link do teu menu",
  "listBusiness.missing.affirmingBaseline": "o compromisso afirmativo",
  "listBusiness.missing.saferSpacePolicyUrl":
    "um link para a tua política de espaço seguro",
  "listBusiness.missing.saferSpacePolicyUrlFormat":
    "o formato do link da política corrigido",
  "listBusiness.missing.coverFreeBefore": "a hora até à qual a entrada é livre",
  "listBusiness.missing.whereFound": "onde as pessoas o encontram",
  "listBusiness.missing.parishes": "as freguesias onde trabalhas",
  "listBusiness.missing.hoursOrAppointment": 'o horário ou "só por marcação"',
  "listBusiness.missing.catsOffered": "uma categoria desta lista",
  "listBusiness.missing.adultTerms": "as regras 18+ aceites",
  "listBusiness.missing.mainLink": "um link principal",
  "listBusiness.missing.onlineLinkFormat": "o formato do link corrigido",
  "listBusiness.missing.moreLinks":
    "uma plataforma e um link em cada link extra",
  "listBusiness.missing.fulfilment": "como as pessoas o recebem",
  "listBusiness.missing.registrationNumber": "o número de registo",
  "listBusiness.missing.shopItems":
    "um nome em cada artigo da loja, e links que funcionem",
  "listBusiness.server.adultTermsRequired":
    "Aceita as regras 18+ no passo Básico e guarda de novo.",
  // Coluna de pré-visualização ao vivo
  "listBusiness.preview.head":
    "Pré-visualização ao vivo · atualiza enquanto escreves",
  "listBusiness.preview.addPhoto": "Adicionar foto de capa",
  "listBusiness.preview.placeholderName": "O teu negócio",
  "listBusiness.preview.placeholderMeta": "Categoria · bairro",
  "listBusiness.preview.placeholderBlurb":
    "O teu anúncio vai aparecer aqui à medida que preencheres o formulário, exatamente como ficará na grelha do diretório.",
  "listBusiness.preview.placeholderTagline":
    "O teu lema torna-se a citação em destaque no topo da tua página.",
  "listBusiness.preview.whatItIs": "Descrição",
  "listBusiness.preview.languages": "Idiomas",
  "listBusiness.preview.whatsHere": "O que há aqui",
  "listBusiness.preview.gettingIn": "Antes de ir",
  "listBusiness.preview.practices": "Práticas de inclusão",
  "listBusiness.preview.hours": "Horário",
  "listBusiness.preview.ordering": "Encomendas e entregas",
  "listBusiness.preview.roleShown": "Papel visível · nome privado",
  "listBusiness.preview.yourRole": "O teu papel",
  "listBusiness.preview.fullCta": "Pré-visualizar a página completa",
  "listBusiness.preview.fullDisabledTitle":
    "Indica primeiro um nome para pré-visualizares a página completa",
  "listBusiness.preview.foot":
    "Estás a ver uma pré-visualização. O teu anúncio só fica no ar depois de a equipa da comunidade o rever.",
  // Legendas dos campos da pré-visualização em direto (editor + assistente)
  "listBusiness.livePreview.caption.idle":
    "Toca ou clica num campo para veres onde aparece.",
  "listBusiness.livePreview.caption.path":
    "Serve para a equipa de revisão saber como conheces o negócio. Não aparece no teu anúncio.",
  "listBusiness.livePreview.caption.name":
    "O nome do teu negócio aparece aqui, por baixo da foto do teu cartão.",
  "listBusiness.livePreview.caption.cats":
    "A tua primeira categoria aparece aqui, no teu cartão.",
  "listBusiness.livePreview.caption.hood":
    "O teu bairro aparece aqui, ao lado da categoria.",
  "listBusiness.livePreview.caption.badge":
    "O teu selo aparece aqui, na foto do teu cartão.",
  "listBusiness.livePreview.caption.evidence":
    "Só quem gere este anúncio e a equipa de revisão veem isto. Serve para comprovar o selo.",
  "listBusiness.livePreview.caption.price":
    "O teu escalão de preço aparece aqui, na primeira etiqueta do cartão.",
  "listBusiness.livePreview.caption.blurb":
    "A tua descrição curta aparece aqui, no teu cartão do diretório.",
  "listBusiness.livePreview.caption.tagline":
    "O teu lema aparece aqui, em destaque no topo da tua página.",
  "listBusiness.livePreview.caption.whatItIs":
    "A tua descrição aparece aqui, na tua página.",
  "listBusiness.livePreview.caption.langs":
    "Os idiomas que falas aparecem aqui, na tua página.",
  "listBusiness.livePreview.caption.attributes":
    "Tudo o que marcares aparece aqui, na tua página, debaixo do respetivo título.",
  "listBusiness.livePreview.caption.highlights":
    "Os teus três aparecem aqui, no teu cartão, a seguir ao escalão de preço.",
  "listBusiness.livePreview.caption.inclusionPractices":
    "As tuas práticas aparecem na tua página, em “O que há aqui”.",
  "listBusiness.livePreview.caption.saferSpacePolicyUrl":
    "A tua página tem aqui o link para a tua política, ao lado da prática.",
  "listBusiness.livePreview.caption.langsOther":
    "O que escreveres aparece aqui, a seguir aos idiomas que escolheres.",
  "listBusiness.livePreview.caption.entryMode":
    "Como se entra aparece aqui, na tua página.",
  "listBusiness.livePreview.caption.coverPolicy":
    "Quanto custa entrar aparece aqui, na tua página.",
  "listBusiness.livePreview.caption.coverPolicyOff":
    "Só perguntamos pela entrada a espaços de noite e cultura, por isso a tua página não a mostra.",
  "listBusiness.livePreview.caption.waysToPay":
    "As tuas formas de pagamento aparecem aqui, na tua página.",
  "listBusiness.livePreview.caption.nifInvoices":
    "A tua resposta aparece aqui, na tua página.",
  "listBusiness.livePreview.caption.gettingInOnline":
    "Um anúncio online não tem porta, por isso a tua página deixa isto de fora.",
  "listBusiness.livePreview.caption.address":
    "A tua morada aparece na página completa, com um mapa. Abre-a para veres onde.",
  "listBusiness.livePreview.caption.hours":
    "O teu horário: aberto ou fechado no cartão, e a semana na tua página.",
  "listBusiness.livePreview.caption.hoursExceptions":
    "As datas especiais aparecem na página completa, e o cartão segue-as no dia.",
  "listBusiness.livePreview.caption.social":
    "Os teus links aparecem na tua página completa. Abre-a para veres onde.",
  "listBusiness.livePreview.caption.cover":
    "A tua capa aparece aqui, no teu cartão no diretório. Quem navega no diretório vê-a.",
  "listBusiness.livePreview.caption.photos":
    "A tua primeira foto aparece aqui até adicionares uma capa. As outras vão para a galeria da página.",
  "listBusiness.livePreview.caption.photosGallery":
    "Estas vão para a galeria da tua página. O cartão mostra a tua foto de capa.",
  "listBusiness.livePreview.caption.rel":
    "Só tu e a equipa de revisão veem isto. Ajuda-a a perceber o teu anúncio.",
  "listBusiness.livePreview.caption.ownerName":
    "O teu nome aparece aqui. Com o perfil ligado, o cartão mostra o teu primeiro nome.",
  "listBusiness.livePreview.caption.ownerRole":
    "O teu papel aparece aqui, ao lado do teu nome.",
  "listBusiness.livePreview.caption.consent":
    "Isto fica entre ti e a equipa de revisão. Mantém o anúncio honesto.",
  "listBusiness.livePreview.caption.services":
    "O que ofereces e quanto custa aparece na tua página completa.",
  "listBusiness.livePreview.caption.accessibility":
    'As respostas aparecem na página completa. As respostas "sim" aparecem também no cartão.',
  "listBusiness.livePreview.caption.affirmingBaseline":
    "Todos os anúncios fazem esta promessa, e a tua página completa mostra-o.",
  "listBusiness.livePreview.placeholder.whatItIs":
    "A tua descrição vai aparecer aqui.",
  "listBusiness.livePreview.placeholder.languages":
    "Os idiomas que escolheres vão aparecer aqui.",
  "listBusiness.livePreview.placeholder.whatsHere":
    "Os detalhes que marcares vão aparecer aqui.",
  "listBusiness.livePreview.placeholder.gettingIn":
    "Como se entra e se paga vai aparecer aqui.",
  "listBusiness.livePreview.placeholder.practices":
    "As práticas que marcares vão aparecer aqui.",
  "listBusiness.livePreview.placeholder.hours":
    "Os teus dias e horas de abertura vão aparecer aqui.",
  "listBusiness.livePreview.placeholder.owner":
    "O teu nome e o teu papel vão aparecer aqui.",
  "listBusiness.livePreview.caption.willShow":
    "Isto aparece no teu cartão quando o anúncio tiver nome.",
  "listBusiness.livePreview.caption.online":
    "Ligado, o cartão diz Online aqui. A tua página deixa de mostrar o mapa e o horário.",
  "listBusiness.livePreview.caption.hoursNote":
    "A tua nota aparece na página completa, junto ao horário.",
  "listBusiness.livePreview.caption.ownerNameRoleMode":
    "Neste modo, só tu e a equipa de revisão veem o teu nome. Quem visita vê o teu papel.",
  "listBusiness.livePreview.caption.ownerNameAnon":
    "Só tu e a equipa de revisão veem o teu nome. O anúncio não nomeia ninguém.",
  "listBusiness.livePreview.caption.ownerRoleInPlace":
    "O teu papel aparece aqui, no lugar do teu nome.",
  "listBusiness.livePreview.caption.ownerRoleAnon":
    "O anonimato tira o teu papel do anúncio. Quem gere o anúncio e a equipa de revisão continuam a vê-lo.",
  "listBusiness.livePreview.caption.ownerRoleCoManager":
    "Este papel aparece aqui, a menos que a pessoa proprietária tenha escolhido o anonimato.",
  "listBusiness.livePreview.caption.ownerBio":
    "A tua página não mostra isto por agora. Fica guardado com o anúncio.",
  "listBusiness.livePreview.caption.ownerVisibility":
    "Isto define o que aparece aqui: nome e papel, só o papel, ou ninguém.",
  "listBusiness.livePreview.caption.ownerVisibilityAnon":
    "O anonimato tira-te do anúncio. A equipa de revisão continua a ver o teu nome.",
  "listBusiness.livePreview.caption.linkProfile":
    "O cartão mostra o teu primeiro nome, a etiqueta Gerido por uma pessoa da comunidade e a tua foto, se a mostrares.",
  "listBusiness.livePreview.caption.ownedBy":
    "As tuas etiquetas aparecem aqui e na página do anúncio, seja qual for a tua escolha para o nome.",
  "listBusiness.livePreview.caption.linkProfileUnused":
    "Isto só conta quando mostras o teu nome. Por agora, nada liga ao teu perfil.",
  "listBusiness.livePreview.caption.pricingMode":
    "A tua página completa mostra a lista que escolheres. A outra fica guardada.",
  "listBusiness.livePreview.caption.operatingState":
    "Qualquer alteração aparece aqui e na tua página. Fechado de vez sai das listas do diretório.",
  "listBusiness.livePreview.caption.directoryVisibility":
    "Pausar tira o teu cartão e a tua página do diretório até voltares a mostrá-los.",
  "listBusiness.livePreview.caption.accessibilityCard":
    'Até três respostas "sim" aparecem aqui. Todas aparecem na tua página completa.',
  "listBusiness.livePreview.caption.coManagers":
    "Só quem gere este anúncio e a equipa de revisão veem quem o pode editar.",
  "listBusiness.livePreview.caption.whereFound":
    "Só online põe Online no teu cartão, onde iria o bairro.",
  "listBusiness.livePreview.caption.city":
    "O teu cartão mostra Online · e a cidade que indicares aqui.",
  "listBusiness.livePreview.caption.adultTerms":
    "Só tu e a equipa de revisão veem isto. Mantém a categoria 18+ dentro das regras.",
  "listBusiness.livePreview.caption.hasOnlineShop":
    "O teu cartão ganha a etiqueta Também online, e a tua página um bloco Encomendas e entregas.",
  "listBusiness.livePreview.caption.mainLink":
    "O botão Visitar do teu cartão abre este link. A tua página também o mostra como botão.",
  "listBusiness.livePreview.caption.fulfilment":
    "O teu cartão diz como as pessoas o recebem, e a tua página lista todas as opções.",
  "listBusiness.livePreview.caption.sessionFormats":
    "Sem opção de entrega escolhida, o teu cartão mostra o primeiro formato.",
  "listBusiness.livePreview.caption.ordering":
    "Aparece na tua página, em Encomendas e entregas.",
  "listBusiness.livePreview.caption.sellingOff":
    "Ativa Também vendemos online para isto aparecer na tua página.",
  "listBusiness.livePreview.caption.operatingStateOnline":
    "Qualquer alteração aparece no teu cartão e na tua página.",
  "listBusiness.livePreview.placeholder.ordering":
    "Aqui vai aparecer como te compram.",
  "listBusiness.livePreview.placeholder.ownerCoManaged":
    "Na página real, o nome ou o papel da pessoa proprietária aparece aqui, como ela escolheu partilhar.",
  "listBusiness.livePreview.hours.dayRange": "de {from} a {to}",
  "listBusiness.livePreview.hours.pair": "{first} e {second}",
  "listBusiness.livePreview.hours.group": "{days}: {hours}",
  "listBusiness.livePreview.caption.hoursOnline":
    "Os anúncios online não mostram horário. O teu cartão diz como as pessoas recebem o que vendes.",
  "listBusiness.livePreview.caption.hoursNoteOnline":
    "Online, a página deixa o horário de fora, por isso esta nota não aparece por agora.",
  "listBusiness.livePreview.caption.hoursExceptionsOnline":
    "Os anúncios online não mostram datas especiais.",
  "listBusiness.livePreview.caption.whereYouWork":
    "O teu cartão diz onde trabalhas. A tua página mostra-o em Onde trabalha.",
  "listBusiness.livePreview.caption.whereYouWorkPage":
    "A tua página mostra onde trabalhas em Onde trabalha. O teu cartão indica o ponto de encontro.",
  "listBusiness.livePreview.caption.meetingPoint":
    "O teu cartão diz onde as pessoas te encontram, e a tua página mostra o sítio num mapa.",
  "listBusiness.livePreview.caption.meetingPointOff":
    "Sem ponto de encontro, a tua página não mostra mapa nem morada.",
  "listBusiness.livePreview.caption.byAppointment":
    "O teu cartão diz Por marcação, e a tua página mostra-o onde ficaria o horário.",
  "listBusiness.livePreview.caption.hoursByAppointment":
    "Só por marcação está ligado, por isso a tua página não mostra horário.",
  "listBusiness.livePreview.placeholder.ownerRoleMode":
    "O teu papel vai aparecer aqui.",
  // Modal de pré-visualização da página completa
  "listBusiness.fullPreview.eyebrow": "Pré-visualização da página completa",
  "listBusiness.fullPreview.sub":
    "É assim que o teu anúncio vai ficar no diretório depois de a equipa o aprovar.",
  "listBusiness.fullPreview.whatItIs": "Descrição",
  "listBusiness.fullPreview.whatsHere": "O que há aqui",
  "listBusiness.fullPreview.gettingIn": "Antes de ir",
  "listBusiness.fullPreview.practices": "Práticas de inclusão",
  "listBusiness.fullPreview.hours": "Horário de funcionamento",
  "listBusiness.fullPreview.ordering": "Encomendas e entregas",
  "listBusiness.fullPreview.shop": "Na loja",
  "listBusiness.fullPreview.findIt": "Onde fica",
  "listBusiness.fullPreview.whoRunsIt": "Quem o gere",
  "listBusiness.fullPreview.instagramPrefix": "Instagram · {handle}",

  "listBusiness.edit.title": "Editar o teu anúncio",
  "listBusiness.edit.saveCta": "Guardar alterações",
  "listBusiness.edit.saving": "A guardar as alterações…",
  "listBusiness.edit.saved": "O teu anúncio foi atualizado.",
  "listBusiness.edit.savedInReview":
    "As tuas alterações foram guardadas. O anúncio continua em revisão.",
  "listBusiness.edit.status.liveBody":
    "Este anúncio está ativo. Guardar as alterações atualiza a página pública de imediato.",
  "listBusiness.edit.status.reviewBody":
    "Este anúncio ainda não é público. A moderação está a lê-lo, e guardar atualiza o que a equipa vê.",
  "listBusiness.edit.status.questionBody":
    "A moderação tem uma pergunta sobre este anúncio antes de poder ficar ativo. Guardar atualiza o que a equipa vê.",
  "listBusiness.edit.verifiedBadge.title": "Selo queer-owned verificado",
  "listBusiness.edit.verifiedBadge.body":
    "A moderação confirmou este selo para o negócio tal como está hoje. Alterar o nome do negócio, o selo Queer-owned ou LGBTQ+ friendly, ou a ligação deste anúncio ao teu perfil, remove o selo até a moderação confirmar o negócio outra vez. Tudo o resto que editares aqui não lhe toca.",
  "listBusiness.edit.saveError":
    "Não conseguimos guardar as alterações. Tenta de novo.",
  "listBusiness.edit.saveErrorTitle": "Não conseguimos guardar o teu anúncio",
  "listBusiness.edit.cause.ownerOnly":
    "Só a pessoa proprietária pode alterar os dados dela, como o nome, a bio e os consentimentos. Repõe esses campos como estavam e guarda outra vez.",
  "listBusiness.edit.cause.gone":
    "Já não podes editar este anúncio, ou ele foi removido. Atualiza a página para veres o estado dele.",
  "listBusiness.edit.cause.tooLarge":
    "Este anúncio é demasiado grande para enviar de uma vez. Remove algumas fotos ou encurta descrições longas e tenta outra vez.",
  "listBusiness.edit.discardConfirm":
    "Descartar as alterações não guardadas a este anúncio?",
  "listBusiness.edit.notAllowed":
    "Só podes editar um anúncio que tenhas submetido.",

  // ── Editor de anúncio num só ecrã (modo de edição). O fluxo de criação
  //    continua um assistente guiado; a edição põe tudo numa página.
  "listBusiness.editor.section.aboutYou": "Sobre ti",
  "listBusiness.editor.section.permissions": "Permissões",
  "listBusiness.editor.nav.label": "Ir para",
  "listBusiness.editor.nav.aria": "Ir para uma secção do teu anúncio",
  "listBusiness.editor.nav.missingCount": "Por preencher: {count}",
  "listBusiness.editor.unsavedChanges": "Tens alterações por guardar.",
  "listBusiness.editor.noChanges": "Está tudo guardado.",
  "listBusiness.editor.previewCta": "Pré-visualizar página",
  "listBusiness.editor.preview.eyebrow":
    "Pré-visualização, com as alterações por guardar",
  "listBusiness.editor.preview.keepEditing": "Continuar a editar",
  "listBusiness.editor.preview.sub":
    "A página do teu anúncio como quem visita a vai ver. Nada fica guardado até carregares em guardar.",
  "listBusiness.editor.preview.subCoManager":
    "A página do anúncio como quem visita a vai ver. Nada fica guardado até carregares em guardar. O bloco sobre a pessoa por trás do negócio aparece vazio nesta pré-visualização e preenchido na página real.",

  "listBusiness.editor.section.services": "Quanto custa",
  "listBusiness.editor.section.menu": "Menu",
  "listBusiness.editor.section.shop": "Na loja",
  "listBusiness.editor.section.practicalOnline": "Como te compram",
  "listBusiness.editor.section.accessibilityOnline": "Acesso online",
  "listBusiness.editor.section.accessibility": "Como se entra",
  "listBusiness.editor.section.accessibilityMobile": "Como se participa",
  "listBusiness.editor.section.tradingAndVisibility":
    "Atividade e visibilidade",
  "listBusiness.editor.section.whoCanEdit": "Quem pode editar",
  "listBusiness.editor.section.roleOnListing": "Papel mostrado no anúncio",
  "listBusiness.editor.section.dangerZone": "Zona de perigo",
  "listBusiness.editor.section.history": "Histórico",
  "listBusiness.editor.history.intro":
    "As alterações a este anúncio, das mais recentes para as mais antigas: o que tu e a tua equipa editaram e o que a moderação da QueerPulse fez.",
  "listBusiness.editor.history.empty.title": "Ainda não há nada registado",
  "listBusiness.editor.history.empty.description":
    "As alterações a este anúncio vão aparecer aqui. As tuas edições e as da tua equipa ficam registadas assim que o anúncio estiver ativo.",
  "listBusiness.editor.history.showOlder": "Mostrar mais antigas",
  "listBusiness.editor.history.loadingOlder": "A carregar…",
  "listBusiness.editor.history.olderError":
    "Não conseguimos carregar as alterações mais antigas.",
  "listBusiness.editor.history.moderatorNote":
    "Alguém da moderação acrescentou uma nota sobre isto. Foi enviada nas Mensagens à pessoa proprietária do anúncio na altura.",
  "listBusiness.editor.history.actor.unknownTeamMember": "Alguém da equipa",
  "listBusiness.editor.history.actor.previousTeam":
    "Alguém que já fez parte da equipa",
  "listBusiness.editor.history.actor.moderation": "A moderação da QueerPulse",
  "listBusiness.editor.history.event.ownerEdited":
    "<strong>{actor}</strong> alterou {fields}",
  "listBusiness.editor.history.event.staffEdited":
    "<strong>{actor}</strong> editou {fields}",
  "listBusiness.editor.history.event.suggestionApplied":
    "<strong>{actor}</strong> aplicou uma correção sugerida a {fields}",
  "listBusiness.editor.history.event.directoryPaused":
    "<strong>{actor}</strong> pausou o anúncio no diretório",
  "listBusiness.editor.history.event.directoryResumed":
    "<strong>{actor}</strong> voltou a mostrar o anúncio no diretório",
  "listBusiness.editor.history.event.teamChanged":
    "<strong>{actor}</strong> alterou quem pode editar este anúncio",
  "listBusiness.editor.history.event.statusUpdated":
    "<strong>{actor}</strong> atualizou o estado de revisão do anúncio",
  "listBusiness.editor.history.event.removed":
    "<strong>{actor}</strong> removeu o anúncio",
  "listBusiness.editor.history.event.questionAsked":
    "<strong>{actor}</strong> fez uma pergunta",
  "listBusiness.editor.history.event.answered": "A pergunta foi respondida",
  "listBusiness.editor.history.event.ownershipTransferred":
    "<strong>{actor}</strong> transferiu a propriedade deste anúncio",
  "listBusiness.editor.history.event.staffCreated":
    "<strong>{actor}</strong> criou este anúncio",
  "listBusiness.editor.history.field.listingDetails": "os detalhes do anúncio",
  "listBusiness.editor.history.field.path":
    "se o anúncio é reivindicado ou sugerido",
  "listBusiness.editor.history.field.name": "o nome do negócio",
  "listBusiness.editor.history.field.cats": "as categorias",
  "listBusiness.editor.history.field.hood": "o bairro",
  "listBusiness.editor.history.field.city": "a cidade",
  "listBusiness.editor.history.field.timezone": "o fuso horário",
  "listBusiness.editor.history.field.badge":
    "o selo Queer-owned ou LGBTQ+ friendly",
  "listBusiness.editor.history.field.evidence":
    "as provas que sustentam o selo",
  "listBusiness.editor.history.field.price": "o escalão de preço",
  "listBusiness.editor.history.field.blurb": "a descrição curta",
  "listBusiness.editor.history.field.tagline": "o lema",
  "listBusiness.editor.history.field.whatItIs": "a descrição",
  "listBusiness.editor.history.field.tags": "as etiquetas",
  "listBusiness.editor.history.field.goodFor": "as etiquetas “bom para”",
  "listBusiness.editor.history.field.accessibilityAnswers":
    "as respostas sobre acessibilidade",
  "listBusiness.editor.history.field.accessibilityNote":
    "a nota sobre acessibilidade",
  "listBusiness.editor.history.field.services": "os serviços e preços",
  "listBusiness.editor.history.field.menu": "o menu",
  "listBusiness.editor.history.field.pricingMode":
    "se o anúncio mostra serviços ou um menu",
  "listBusiness.editor.history.field.langs": "os idiomas falados",
  "listBusiness.editor.history.field.attributes": "os detalhes e comodidades",
  "listBusiness.editor.history.field.highlights": "os destaques do cartão",
  "listBusiness.editor.history.field.entryMode": "como se entra",
  "listBusiness.editor.history.field.coverPolicy": "o preço da entrada",
  "listBusiness.editor.history.field.coverFreeBefore":
    "a hora da entrada livre",
  "listBusiness.editor.history.field.payments": "as formas de pagamento",
  "listBusiness.editor.history.field.issuesNifInvoices":
    "a resposta sobre faturas com NIF",
  "listBusiness.editor.history.field.inclusionPractices":
    "as práticas de inclusão",
  "listBusiness.editor.history.field.saferSpacePolicyUrl":
    "o link da política de espaço seguro",
  "listBusiness.editor.history.field.langsOther": "os outros idiomas falados",
  "listBusiness.editor.history.field.online": "a opção só online",
  "listBusiness.editor.history.field.address": "a morada",
  "listBusiness.editor.history.field.mapPin": "o marcador no mapa",
  "listBusiness.editor.history.field.hours": "o horário",
  "listBusiness.editor.history.field.hoursNote": "a nota sobre o horário",
  "listBusiness.editor.history.field.hoursExceptions":
    "o horário de feriados e datas especiais",
  "listBusiness.editor.history.field.social": "os contactos e as redes sociais",
  "listBusiness.editor.history.field.photoGallery": "as fotos",
  "listBusiness.editor.history.field.photoFraming": "o enquadramento das fotos",
  "listBusiness.editor.history.field.coverPhoto": "a foto de capa",
  "listBusiness.editor.history.field.rel": "a relação com o negócio",
  "listBusiness.editor.history.field.ownerName":
    "o nome da pessoa proprietária",
  "listBusiness.editor.history.field.ownerRole": "a função mostrada no anúncio",
  "listBusiness.editor.history.field.ownerBio": "a bio da pessoa proprietária",
  "listBusiness.editor.history.field.visibility":
    "o que o anúncio mostra sobre a pessoa proprietária",
  "listBusiness.editor.history.field.linkToProfile":
    "a ligação ao perfil da pessoa proprietária",
  "listBusiness.editor.history.field.ownedBy":
    "de quem é o negócio e quem o gere",
  "listBusiness.editor.history.field.hasOnlineShop":
    "a opção de também vender online",
  "listBusiness.editor.history.field.onlineDetails": "como te compram",
  "listBusiness.editor.history.field.shopItems": "os artigos da loja",
  "listBusiness.editor.history.field.mobile": "o modo itinerante",
  "listBusiness.editor.history.field.mobileDetails": "onde trabalhas",
  "listBusiness.editor.history.field.contactEmail": "o email de contacto",
  "listBusiness.editor.history.field.consentOuting":
    "a confirmação de anúncio público",
  "listBusiness.editor.history.field.consentGuide": "a confirmação de exatidão",
  "listBusiness.editor.history.event.coManagerAdded":
    "<strong>{actor}</strong> juntou-se à equipa de cogestão",
  "listBusiness.editor.history.loadingHistory": "A carregar o histórico…",
  "listBusiness.editor.history.olderLoaded":
    "Alterações mais antigas carregadas",
  "listBusiness.editor.history.loadError.title":
    "Não conseguimos carregar o <em>histórico</em>",
  "listBusiness.editor.history.event.statusLive":
    "<strong>{actor}</strong> publicou o anúncio",
  "listBusiness.editor.history.event.statusReview":
    "<strong>{actor}</strong> voltou a pôr o anúncio em análise",
  "listBusiness.editor.history.event.statusQuestion":
    "<strong>{actor}</strong> parou a análise para fazer uma pergunta",
  "listBusiness.editor.dangerZone.body":
    "Eliminar este anúncio é permanente. Se preferires dar um passo atrás, podes escondê-lo ou marcá-lo como fechado: as duas opções estão em Atividade e visibilidade, mais acima.",
  "listBusiness.editor.dangerZone.deleteCta": "Eliminar este anúncio",
  "listBusiness.editor.dangerZone.deletedToast": "Anúncio eliminado: {name}.",
  "listBusiness.deleteFlow.title": "Eliminar {name}?",
  "listBusiness.deleteFlow.stepOf": "Passo {step} de {total}",
  "listBusiness.deleteFlow.losses.heading": "O que desaparece",
  "listBusiness.deleteFlow.losses.intro.owner":
    "Eliminar o teu anúncio remove-o de vez, com tudo o que lhe está associado.",
  "listBusiness.deleteFlow.losses.intro.moderator":
    "Eliminar o anúncio de outra pessoa remove-o de vez, com tudo o que lhe está associado:",
  "listBusiness.deleteFlow.losses.reviews":
    "As avaliações e as respostas que receberam",
  "listBusiness.deleteFlow.losses.enquiries":
    "A caixa de entrada do negócio: pedidos de contacto e todas as conversas lá dentro",
  "listBusiness.deleteFlow.losses.coManagers": "O acesso de quem ajuda a gerir",
  "listBusiness.deleteFlow.losses.offers":
    "Ofertas de posse pendentes e sugestões de edição",
  "listBusiness.deleteFlow.losses.photos": "As fotos",
  "listBusiness.deleteFlow.losses.publicPage":
    "A página pública e o respetivo link",
  "listBusiness.deleteFlow.losses.gatheringsStay":
    "Os eventos ligados ficam, mas sem o local associado.",
  "listBusiness.deleteFlow.losses.noUndo.owner":
    "Não há forma de desfazer e não fica nenhuma cópia.",
  "listBusiness.deleteFlow.losses.noUndo.moderator":
    "Não há forma de desfazer.",
  "listBusiness.deleteFlow.gentler.heading":
    "Talvez algo mais suave sirva melhor",
  "listBusiness.deleteFlow.gentler.hide.button":
    "Esconder em Atividade e visibilidade",
  "listBusiness.deleteFlow.gentler.hide.detail":
    "Tira-o do diretório. Fica tudo guardado e podes trazê-lo de volta quando quiseres.",
  "listBusiness.deleteFlow.gentler.closed.button":
    "Marcar como fechado em Atividade e visibilidade",
  "listBusiness.deleteFlow.gentler.closed.detail":
    "Continua visível, marcado como fechado de vez, para as pessoas deixarem de aparecer à porta.",
  "listBusiness.deleteFlow.acknowledge.heading": "Confirma que percebeste",
  "listBusiness.deleteFlow.acknowledge.intro":
    "Tudo isto acontece no momento em que eliminas.",
  "listBusiness.deleteFlow.acknowledge.permanent":
    "É permanente e não há forma de desfazer.",
  "listBusiness.deleteFlow.acknowledge.reviewsAndEnquiries":
    "As avaliações e os pedidos de contacto são eliminados com o anúncio.",
  "listBusiness.deleteFlow.acknowledge.coManagers":
    "Quem ajuda a gerir perde o acesso.",
  "listBusiness.deleteFlow.acknowledge.ownerMessage":
    "A pessoa dona do anúncio recebe uma mensagem com o meu motivo.",
  "listBusiness.deleteFlow.reason.heading":
    "Explica o motivo à pessoa dona do anúncio",
  "listBusiness.deleteFlow.reason.intro":
    "A pessoa dona do anúncio recebe isto numa mensagem direta. Escreve de forma clara e específica, para que perceba o que aconteceu.",
  "listBusiness.deleteFlow.reason.label": "Motivo da remoção",
  "listBusiness.deleteFlow.reason.placeholder":
    "O que estava errado neste anúncio?",
  "listBusiness.deleteFlow.confirmName.heading":
    "Escreve o nome para confirmar",
  "listBusiness.deleteFlow.confirmName.intro":
    "Para o eliminar, escreve o nome do anúncio exatamente como aparece:",
  "listBusiness.deleteFlow.confirmName.label": "Nome do anúncio",
  "listBusiness.deleteFlow.confirmName.helper": "As maiúsculas contam.",
  "listBusiness.deleteFlow.error":
    "Não foi possível eliminar o anúncio. Tenta outra vez daqui a pouco.",
  "listBusiness.deleteFlow.cause.gone":
    "Este anúncio já não existe, por isso não há nada para eliminar. Atualiza a página para veres em que ponto está.",
  "listBusiness.deleteFlow.hint.acknowledge":
    "Marca as três caixas para continuar.",
  "listBusiness.deleteFlow.hint.reason": "Escreve um motivo para continuar.",
  "listBusiness.deleteFlow.hint.confirmName":
    "Eliminar de vez fica disponível quando o nome corresponder.",
  "listBusiness.deleteFlow.actions.cancel": "Cancelar",
  "listBusiness.deleteFlow.actions.back": "Voltar",
  "listBusiness.deleteFlow.actions.continue": "Continuar",
  "listBusiness.deleteFlow.actions.delete": "Eliminar de vez",
  "listBusiness.deleteFlow.actions.deleting": "A eliminar…",

  // ── Cogestão. Quem mais pode editar uma página, e o convite que os leva lá.
  //    Só para membros: nada disto chega à página pública.
  "listBusiness.coManagers.introOwner":
    "Gerir um espaço raramente é trabalho para uma pessoa só. Convida alguém de confiança para ajudar a manter este anúncio atualizado. Essa pessoa pode alterar tudo sobre o negócio. Os teus dados pessoais e a decisão sobre quem pode editar continuam contigo.",
  "listBusiness.coManagers.introCoManager":
    "Todas as pessoas que tratam deste anúncio. Só a pessoa proprietária pode convidar pessoas ou tirar o lugar a alguém.",
  "listBusiness.coManagers.status.active": "Pode editar",
  "listBusiness.coManagers.status.invited": "À espera de resposta",
  "listBusiness.coManagers.formerMember": "Alguém que entretanto saiu",
  "listBusiness.coManagers.invitedOn": "Convite enviado a {date}",
  "listBusiness.coManagers.editingSince": "A ajudar desde {date}",
  "listBusiness.coManagers.removeCta": "Retirar",
  "listBusiness.coManagers.cancelInviteCta": "Cancelar convite",
  "listBusiness.coManagers.removeConfirm":
    "Retirar <b>{name}</b> deste anúncio? Fica tudo o que essa pessoa acrescentou, e podes voltar a convidá-la quando quiseres.",
  "listBusiness.coManagers.cancelInviteConfirm":
    "Cancelar o convite para <b>{name}</b>? Podes voltar a enviá-lo quando quiseres.",
  "listBusiness.coManagers.keepCta": "Voltar atrás",
  "listBusiness.coManagers.removeYes": "Retirar",
  "listBusiness.coManagers.cancelInviteYes": "Cancelar convite",
  "listBusiness.coManagers.empty.title": "Por agora, só tu",
  "listBusiness.coManagers.empty.descriptionOwner":
    "Ainda não há mais ninguém a editar este anúncio. Convida alguém aqui em baixo quando quiseres ajuda.",
  "listBusiness.coManagers.empty.descriptionCoManager":
    "Neste momento não há mais ninguém a tratar deste anúncio.",
  "listBusiness.coManagers.removedToast":
    "Essa pessoa deixou de editar este anúncio.",
  "listBusiness.coManagers.removeError":
    "Não conseguimos fazer essa alteração agora. Tenta outra vez.",
  "listBusiness.coManagers.removeErrorTitle":
    "Não conseguimos retirar essa pessoa",
  "listBusiness.coManagers.cause.gone":
    "Esse lugar já não existe. Atualiza a página para veres quem ajuda a gerir este anúncio agora.",
  "listBusiness.coManagers.inviteHeading": "Convidar alguém para ajudar",
  "listBusiness.coManagers.inviteIntro":
    "Escolhe alguém com quem tens conexão e envia o convite. Nada muda para essa pessoa até aceitar.",
  "listBusiness.coManagers.seats":
    "{used} de {cap} lugares ocupados. Um convite ocupa um lugar enquanto espera resposta.",
  "listBusiness.coManagers.seatsFullNotice":
    "Os lugares estão todos ocupados. Retira alguém, ou cancela um convite, para libertar um.",
  "listBusiness.coManagers.searchPlaceholder":
    "Pesquisar nas tuas conexões pelo nome",
  "listBusiness.coManagers.loadingConnections":
    "A procurar as pessoas com quem tens conexão.",
  "listBusiness.coManagers.noConnections":
    "Podes convidar qualquer pessoa com quem tens conexão. Assim que tiveres conexões, aparecem aqui.",
  "listBusiness.coManagers.allListedHelping":
    "Quem corresponde à pesquisa já ajuda a gerir este anúncio ou tem um convite à espera.",
  "listBusiness.coManagers.connectionsLoadError":
    "Não conseguimos carregar as tuas conexões.",
  "listBusiness.coManagers.sendCta": "Enviar convite",
  "listBusiness.coManagers.sendingCta": "A enviar...",
  "listBusiness.coManagers.invitedToast": "Convite enviado.",
  "listBusiness.coManagers.error.self": "Já podes editar este anúncio.",
  "listBusiness.coManagers.error.seatsFull":
    "Os lugares estão todos ocupados. Retira alguém, ou cancela um convite, para libertar um.",
  "listBusiness.coManagers.error.alreadyThere":
    "Essa pessoa já tem lugar aqui, ou um convite à espera.",
  "listBusiness.coManagers.error.generic":
    "Não conseguimos enviar esse convite. Tenta outra vez.",
  "listBusiness.coManagers.stepDownHeading": "Deixar de gerir este anúncio",
  "listBusiness.coManagers.stepDownIntro":
    "Podes devolver este lugar quando quiseres. Tudo o que acrescentaste fica no anúncio.",
  "listBusiness.coManagers.stepDownCta": "Deixar de gerir",
  "listBusiness.coManagers.stepDownConfirm":
    "Deixar de ajudar a gerir {name}? O teu acesso termina de imediato, e só a pessoa proprietária te pode voltar a dar acesso.",
  "listBusiness.coManagers.stepDownCancel": "Voltar atrás",
  "listBusiness.coManagers.stepDownYes": "Sim, deixar de gerir",
  "listBusiness.coManagers.leftToast": "Já não ajudas a gerir {name}.",
  "listBusiness.coManagers.leaveError":
    "Não conseguimos fazer isso agora. Tenta outra vez.",
  "listBusiness.coManagers.leaveErrorTitle":
    "Não conseguimos registar a tua saída",
  "listBusiness.coManagerInvites.errorTitle":
    "Não conseguimos enviar a tua resposta",
  "listBusiness.coManagerInvites.cause.gone":
    "Este convite ou o anúncio já não existe. Atualiza a página para veres o que está à tua espera.",
  "listBusiness.coManagerInvites.cause.alreadyAnswered":
    "Este convite já foi respondido. Atualiza a página para veres em que ponto está.",
  "listBusiness.ownerOffers.errorTitle":
    "Não conseguimos enviar a tua resposta",
  "listBusiness.ownerOffers.cause.gone":
    "Esta oferta ou o anúncio já não existe. Atualiza a página para veres o que está à tua espera.",
  "listBusiness.ownerOffers.cause.alreadyAnswered":
    "Esta oferta já foi respondida. Atualiza a página para veres em que ponto está.",
  "listBusiness.ownerOffers.cause.claimedSince":
    "Outra pessoa reivindicou este anúncio depois de a oferta ser feita, por isso já não pode ser aceite. Recusa-a para a tirares da tua lista.",
  "listBusiness.coManagers.banner.title": "Ajudas a gerir este anúncio",
  "listBusiness.coManagers.banner.titleNamed":
    "Ajudas {name} a gerir {listing}",
  "listBusiness.coManagers.banner.body":
    "Podes alterar tudo sobre o negócio: o que diz, os horários, as fotos, os serviços, as respostas de acessibilidade e as respostas a avaliações. Os dados de contacto e as escolhas de perfil da pessoa proprietária são privados, e só ela pode eliminar o anúncio ou mudar quem o pode editar.",
  "listBusiness.coManagers.roleFieldLabel": "Função mostrada no anúncio",
  "listBusiness.coManagers.roleFieldHelper":
    "O cargo apresentado ao lado do negócio na página pública.",
  "listBusiness.coManagers.ownerPrivateNotice":
    "O nome, a bio, o email de contacto e as escolhas de perfil da pessoa proprietária são privados. Não aparecem aqui e nada do que guardares os altera.",

  // ── Vocabulário de acessibilidade. As seis perguntas são fixas e
  //    partilhadas com a API, que guarda os slugs tal e qual.
  "listBusiness.accessibility.question.stepFree.label": "Entrada sem degraus",
  "listBusiness.accessibility.question.stepFree.help":
    "Dá para chegar da rua à porta sem subir degraus.",
  "listBusiness.accessibility.question.stepFree.labelMobile":
    "Sem degraus do início ao fim",
  "listBusiness.accessibility.question.stepFree.helpMobile":
    "Sem degraus no ponto de encontro, no local de trabalho ou ao longo do percurso.",
  "listBusiness.accessibility.question.interior.label":
    "Interior acessível em cadeira de rodas",
  "listBusiness.accessibility.question.interior.help":
    "Há espaço para circular e chegar à zona principal em cadeira de rodas.",
  "listBusiness.accessibility.question.interior.labelMobile":
    "Pessoas em cadeira de rodas podem participar em tudo",
  "listBusiness.accessibility.question.interior.helpMobile":
    "Alguém em cadeira de rodas pode participar do início ao fim.",
  "listBusiness.accessibility.question.accessibleToilet.label":
    "Casa de banho acessível",
  "listBusiness.accessibility.question.accessibleToilet.help":
    "Uma casa de banho com o espaço e os apoios de que uma pessoa em cadeira de rodas precisa.",
  "listBusiness.accessibility.question.genderNeutralToilet.label":
    "Casa de banho sem género",
  "listBusiness.accessibility.question.genderNeutralToilet.help":
    "Pelo menos uma casa de banho onde ninguém tem de escolher uma porta marcada por género.",
  "listBusiness.accessibility.question.quietHours.label":
    "Horas calmas, com poucos estímulos",
  "listBusiness.accessibility.question.quietHours.help":
    "Horários regulares com a música baixa e as luzes suaves.",
  "listBusiness.accessibility.question.quietHours.labelMobile":
    "Opção calma, com poucos estímulos",
  "listBusiness.accessibility.question.quietHours.helpMobile":
    "Um horário mais calmo ou uma versão mais sossegada que se pode pedir.",
  "listBusiness.accessibility.question.assistanceAnimals.label":
    "Animais de assistência bem-vindos",
  "listBusiness.accessibility.question.assistanceAnimals.help":
    "Cães-guia e outros animais de assistência podem entrar. A política sobre animais de companhia é uma pergunta à parte.",
  "listBusiness.accessibility.question.assistanceAnimals.helpMobile":
    "Cães-guia e outros animais de assistência podem vir também.",
  "listBusiness.accessibility.introOnline":
    "Quatro perguntas sobre como é fácil comprar-te algo ou participar. Responde ao que souberes.",
  "listBusiness.accessibility.introMobile":
    "Quatro perguntas que alguém pode precisar de ver respondidas antes de decidir se consegue participar. Responde ao que souberes.",
  "listBusiness.accessibility.question.imageDescriptions.label":
    "Descrições das imagens dos produtos",
  "listBusiness.accessibility.question.imageDescriptions.help":
    "As fotos dos produtos têm descrições escritas que um leitor de ecrã consegue ler.",
  "listBusiness.accessibility.question.videoCaptions.label":
    "Legendas em vídeos e aulas",
  "listBusiness.accessibility.question.videoCaptions.help":
    "Os vídeos e as aulas ao vivo têm legendas.",
  "listBusiness.accessibility.question.sizeInclusive.label":
    "Gama de tamanhos inclusiva",
  "listBusiness.accessibility.question.sizeInclusive.help":
    "A roupa e o material existem numa grande variedade de tamanhos.",
  "listBusiness.accessibility.question.plainLanguage.label":
    "Marcação e pagamento em linguagem simples",
  "listBusiness.accessibility.question.plainLanguage.help":
    "Marcar e pagar faz-se em passos curtos e claros.",

  // Palavras de quem lê na página pública; palavras de quem gere no editor.
  "listBusiness.accessibility.answer.yes.reader": "Sim",
  "listBusiness.accessibility.answer.yes.owner": "Sim",
  "listBusiness.accessibility.answer.no.reader": "Não",
  "listBusiness.accessibility.answer.no.owner": "Não",
  "listBusiness.accessibility.answer.unknown.reader": "Ninguém nos disse",
  "listBusiness.accessibility.answer.unknown.owner": "Ainda não sei",

  "listBusiness.accessibility.intro":
    "Seis perguntas que alguém pode precisar de ver respondidas antes de decidir se consegue vir. Responde ao que souberes.",
  "listBusiness.accessibility.reassurance":
    "Um não honesto é útil. Quem anda em cadeira de rodas prefere muito mais ler que há dois degraus à tua porta do que aparecer e descobrir na hora. Nada disto conta contra o teu anúncio.",
  "listBusiness.accessibility.reassuranceOnline":
    "Um não honesto é útil. Quem depende de legendas prefere muito mais ler que uma aula não as tem do que se inscrever e descobrir na hora. Nada disto conta contra o teu anúncio.",
  "listBusiness.accessibility.reassuranceMobile":
    "Um não honesto é útil. Quem anda em cadeira de rodas prefere muito mais ler que o percurso tem degraus do que aparecer e descobrir na hora. Nada disto conta contra o teu anúncio.",
  "listBusiness.accessibility.noteLabel":
    "Mais alguma coisa que valha a pena saber",
  "listBusiness.accessibility.noteHint":
    "Os detalhes que não cabem numa lista. Diz o que uma pessoa vai mesmo encontrar à porta.",
  "listBusiness.accessibility.noteHintOnline":
    "Os detalhes que não cabem numa lista. Diz o que uma pessoa vai mesmo encontrar quando te compra algo ou participa.",
  "listBusiness.accessibility.noteHintMobile":
    "Os detalhes que não cabem numa lista. Diz o que uma pessoa vai mesmo encontrar no dia.",
  "listBusiness.accessibility.notePlaceholder":
    "Dois degraus à porta da frente e a equipa ajuda com a rampa. Toca à campainha da esquerda.",
  "listBusiness.accessibility.notePlaceholderOnline":
    "Todas as fotos dos produtos têm descrição e as aulas ao vivo têm legendas. Os tamanhos vão do XS ao 4XL.",
  "listBusiness.accessibility.notePlaceholderMobile":
    "O passeio sobe duas colinas íngremes e fazemos uma pausa para sentar a meio. O ponto de encontro não tem degraus.",

  // ── Serviços com preço, do lado de quem gere.
  "listBusiness.services.intro":
    "O que vendes e quanto custa. O teu escalão de preço dá a ideia rápida; aqui dizes o que se paga com ele. Deixa em branco se os teus preços não funcionarem assim.",
  "listBusiness.services.empty":
    "Ainda não há nada. Adiciona uma linha para cada coisa cujo preço queres mostrar.",
  "listBusiness.services.addCta": "Adicionar um serviço",
  "listBusiness.services.addHint":
    "Opcional. A maioria dos anúncios fica bem com meia dúzia.",
  "listBusiness.services.ceilingHint":
    "Chegaste ao limite de {count}. Uma lista de preços mais longa fica melhor no teu próprio site.",
  "listBusiness.services.nameLabel": "O que é",
  "listBusiness.services.namePlaceholder": "Consulta, primeira sessão",
  "listBusiness.services.nameError":
    "Dá um nome a esta linha, ou apaga o preço para a remover.",
  "listBusiness.services.priceLabel": "Quanto custa",
  "listBusiness.services.pricePlaceholder": "Desde 25 EUR, escala variável",
  "listBusiness.services.priceError":
    "Diz quanto custa. Serve tudo o que for verdade: um número, um intervalo ou uma escala variável.",
  "listBusiness.services.noteLabel": "Uma linha de detalhe",
  "listBusiness.services.noteHint": "Opcional.",
  "listBusiness.services.notePlaceholder":
    "45 minutos, inclui mensagem de seguimento",
  "listBusiness.services.unnamedRow": "linha {position}",
  "listBusiness.services.moveUp": "Subir {name}",
  "listBusiness.services.moveDown": "Descer {name}",
  "listBusiness.services.remove": "Remover {name}",

  // ── Serviços ou menu, do lado de quem gere.
  "listBusiness.pricing.modeLabel": "O que a tua página mostra",
  "listBusiness.pricing.mode.services": "Serviços",
  "listBusiness.pricing.mode.menu": "Menu",
  "listBusiness.pricing.mode.shop": "Na loja",
  "listBusiness.shop.intro":
    "Até seis coisas que vendes, cada uma com o preço nas tuas palavras. Foto e link são opcionais.",
  "listBusiness.shop.empty":
    "Ainda não há artigos. Acrescenta as coisas que as pessoas procuram na tua loja.",
  "listBusiness.shop.addCta": "Adicionar um artigo",
  "listBusiness.shop.addHint":
    "Opcional. Uma foto ajuda o artigo a destacar-se na tua página.",
  "listBusiness.shop.ceilingHint": "Chegaste ao limite de {count} artigos.",
  "listBusiness.shop.nameLabel": "Artigo",
  "listBusiness.shop.namePlaceholder": "Zine em risografia, número 4",
  "listBusiness.shop.nameError": "Dá um nome a este artigo.",
  "listBusiness.shop.priceLabel": "Preço",
  "listBusiness.shop.pricePlaceholder": "12 EUR",
  "listBusiness.shop.linkLabel": "Link",
  "listBusiness.shop.linkHint": "Opcional. Onde se compra este.",
  "listBusiness.shop.linkPlaceholder": "atualoja.pt/zine-4",
  "listBusiness.shop.photoLabel": "Foto",
  "listBusiness.shop.photoLabelNamed": "Foto de {name}",
  "listBusiness.shop.photoPlaceholder": "Acrescenta uma foto deste artigo",
  "listBusiness.shop.altLabel": "Descreve a foto",
  "listBusiness.shop.unnamedRow": "artigo {position}",
  "listBusiness.pricing.keptHint":
    "O que escreveste nas outras opções fica guardado. Só uma aparece na tua página de cada vez.",

  // ── O menu, do lado de quem gere.
  "listBusiness.menu.intro":
    "O que serves e quanto custa. Agrupa tudo como no teu menu: bebidas, petiscos, brunch. Escolhe uma moeda para o menu todo e escreve cada preço como número.",
  "listBusiness.menu.currencyLabel": "Moeda do menu todo",
  "listBusiness.menu.currencyHint": "Todos os preços abaixo usam esta moeda.",
  "listBusiness.menu.empty":
    "Ainda sem secções. Adiciona uma para cada parte do teu menu, como bebidas ou brunch.",
  "listBusiness.menu.addSectionCta": "Adicionar secção",
  "listBusiness.menu.addSectionHint":
    "Opcional. Também podes poupar a escrita e adicionar o teu menu como ficheiro ou link aqui em baixo.",
  "listBusiness.menu.sectionCeilingHint":
    "Chegaste ao limite de {count} secções.",
  "listBusiness.menu.itemCeilingHint":
    "Chegaste ao limite de {count} itens no menu todo. O resto pode ir no ficheiro do menu.",
  "listBusiness.menu.sectionTitleLabel": "Nome da secção",
  "listBusiness.menu.sectionTitlePlaceholder": "Bebidas",
  "listBusiness.menu.sectionTitleError": "Dá um nome a esta secção.",
  "listBusiness.menu.unnamedSection": "secção {position}",
  "listBusiness.menu.moveSectionUp": "Subir {name}",
  "listBusiness.menu.moveSectionDown": "Descer {name}",
  "listBusiness.menu.removeSection": "Remover {name}",
  "listBusiness.menu.removeSectionConfirmTitle": "Remover {name}?",
  "listBusiness.menu.removeSectionConfirmBody":
    "Isto remove a secção e tudo o que está nela.",
  "listBusiness.menu.removeSectionConfirmCta": "Remover secção",
  "listBusiness.menu.addSubsectionCta": "Adicionar subsecção",
  "listBusiness.menu.subsectionsHint":
    "Opcional. Divide uma secção em partes, como Tinto, Branco e Rosé dentro de Vinhos.",
  "listBusiness.menu.subsectionCeilingHint":
    "Chegaste ao limite de {count} subsecções nesta secção.",
  "listBusiness.menu.subsectionTitleLabel": "Nome da subsecção",
  "listBusiness.menu.subsectionTitlePlaceholder": "Tinto",
  "listBusiness.menu.subsectionTitleError": "Dá um nome a esta subsecção.",
  "listBusiness.menu.unnamedSubsection": "subsecção {position}",
  "listBusiness.menu.moveSubsectionUp": "Subir {name}",
  "listBusiness.menu.moveSubsectionDown": "Descer {name}",
  "listBusiness.menu.removeSubsection": "Remover {name}",
  "listBusiness.menu.removeSubsectionConfirmTitle": "Remover {name}?",
  "listBusiness.menu.removeSubsectionConfirmBody":
    "Isto remove a subsecção e tudo o que está nela.",
  "listBusiness.menu.removeSubsectionConfirmCta": "Remover subsecção",
  "listBusiness.menu.itemPriceGlassLabel": "Ao copo",
  "listBusiness.menu.itemPriceBottleLabel": "À garrafa",
  "listBusiness.menu.itemPriceGlassPlaceholder": "4,50",
  "listBusiness.menu.itemPriceBottlePlaceholder": "22,00",
  "listBusiness.menu.priceGlassBottleGroup":
    "Preço ao copo e à garrafa, ambos opcionais",
  "listBusiness.menu.itemPriceGlassFormatError":
    "Escreve o preço ao copo em algarismos, como 4,50.",
  "listBusiness.menu.itemPriceBottleFormatError":
    "Escreve o preço à garrafa em algarismos, como 22,00.",
  "listBusiness.menu.addItemCta": "Adicionar item",
  "listBusiness.menu.itemNameLabel": "O que é",
  "listBusiness.menu.itemNamePlaceholder": "Galão",
  "listBusiness.menu.subsectionItemNamePlaceholder": "Douro Reserva",
  "listBusiness.menu.subsectionItemDetailPlaceholder":
    "Fruta escura, final longo",
  "listBusiness.menu.itemNameError":
    "Dá um nome a este item, ou apaga o preço para o remover.",
  "listBusiness.menu.itemPriceLabel": "Quanto custa",
  "listBusiness.menu.itemPricePlaceholder": "1,80",
  "listBusiness.menu.itemPriceError":
    "Escreve quanto custa, em número, como 2,50.",
  "listBusiness.menu.itemPriceFormatError":
    "Um preço precisa de pelo menos um dígito, como 2,50.",
  "listBusiness.menu.itemPriceLegacyHint":
    "Guardado como texto: '{price}'. Aparece na tua página tal como está até escreveres aqui um número.",
  "listBusiness.menu.itemDescriptionLabel": "Uma linha de detalhe",
  "listBusiness.menu.itemDescriptionHint": "Opcional.",
  "listBusiness.menu.itemDescriptionPlaceholder":
    "Dose dupla, leite gordo ou de aveia",
  "listBusiness.menu.unnamedItem": "item {position}",
  "listBusiness.menu.moveItemUp": "Subir {name}",
  "listBusiness.menu.moveItemDown": "Descer {name}",
  "listBusiness.menu.removeItem": "Remover {name}",
  "listBusiness.menu.dietaryLabel": "Sempre válido para este item",
  "listBusiness.menu.dietaryHint":
    "Marca só o que é sempre verdade. 'Sem glúten a pedido' vai na linha de detalhe.",
  "listBusiness.menu.dietary.vegan": "Vegano",
  "listBusiness.menu.dietary.vegetarian": "Vegetariano",
  "listBusiness.menu.dietary.glutenFree": "Sem glúten",
  "listBusiness.menu.dietary.alcoholFree": "Sem álcool",
  "listBusiness.menu.fileHeading": "O teu menu completo",
  "listBusiness.menu.fileHint":
    "Tens o menu em PDF ou uma foto do quadro? Adiciona-o aqui para as pessoas poderem ver o menu completo.",
  "listBusiness.menu.fileAddCta": "Adicionar PDF ou foto",
  "listBusiness.menu.fileReplaceCta": "Substituir",
  "listBusiness.menu.fileRemoveCta": "Remover",
  "listBusiness.menu.fileUploading": "A enviar",
  "listBusiness.menu.fileError.type":
    "Esse tipo de ficheiro não funciona. Usa PDF, JPG, PNG ou WebP.",
  "listBusiness.menu.fileError.size":
    "Esse ficheiro passa dos {max}. Experimenta um PDF mais pequeno ou uma foto.",
  "listBusiness.menu.fileError.upload": "O envio falhou. Tenta outra vez.",
  "listBusiness.menu.fileError.rejected":
    "O nosso armazenamento não aceitou este ficheiro. Usa um PDF, JPG, PNG ou WebP e tenta outra vez.",
  "listBusiness.menu.fileError.tooManyUploads":
    "Enviaste muitos ficheiros em pouco tempo. Espera um minuto e tenta outra vez.",
  "listBusiness.menu.linkLabel": "Menu no teu site",
  "listBusiness.menu.linkHint":
    "Opcional. Um link para o menu que já manténs atualizado.",
  "listBusiness.menu.linkPlaceholder": "https://oteusite.pt/menu",
  "listBusiness.menu.linkError":
    "Isso não parece um endereço web. Experimenta algo como oteusite.pt/menu.",

  // ── A pausa de quem gere. Uma pergunta diferente do estado de atividade
  //    acima: isto é sobre se o ANÚNCIO aparece, e não diz nada sobre se o
  //    negócio está aberto.
  "listBusiness.visibility.heading": "A aparecer no diretório",
  "listBusiness.visibility.intro":
    "Retira o teu anúncio do diretório durante um tempo e volta a pô-lo quando quiseres. Fica tudo onde está enquanto estiver fora.",
  "listBusiness.visibility.distinction":
    "É diferente do estado de atividade acima. Fechado temporariamente mantém-te no diretório e diz às pessoas que o negócio está fechado por agora. Pausar tira o anúncio da exploração, da pesquisa e do mapa, e não diz nada sobre se o negócio está aberto.",
  "listBusiness.visibility.state.showing.title":
    "O teu anúncio está a aparecer",
  "listBusiness.visibility.state.showing.sub":
    "As pessoas encontram-no na exploração, na pesquisa e no mapa.",
  "listBusiness.visibility.state.hidden.title": "O teu anúncio está em pausa",
  "listBusiness.visibility.state.hidden.sub":
    "Neste momento está fora da exploração, da pesquisa e do mapa. Ninguém o encontra no diretório até o voltares a pôr.",
  "listBusiness.visibility.hiddenSince": "Em pausa {when}",
  "listBusiness.visibility.kept.reviews":
    "As tuas avaliações, classificações e respostas ficam exatamente como estão.",
  "listBusiness.visibility.kept.content":
    "Fotografias, horários, contactos e os selos que tiveres ficam todos guardados.",
  "listBusiness.visibility.kept.reversible":
    "Podes voltar a pô-lo quando quiseres, e volta tal como estava.",
  "listBusiness.visibility.hideCta": "Pôr este anúncio em pausa",
  "listBusiness.visibility.showCta": "Voltar a mostrar",
  "listBusiness.visibility.applying": "A atualizar…",
  "listBusiness.visibility.saved.hidden":
    "O teu anúncio ficou em pausa. Está fora do diretório até o voltares a pôr.",
  "listBusiness.visibility.saved.shown": "O teu anúncio voltou ao diretório.",
  "listBusiness.visibility.saveError":
    "Não foi possível atualizar. Tenta novamente.",
  "listBusiness.visibility.banner.title": "Este anúncio está em pausa",
  "listBusiness.visibility.banner.body":
    "Neste momento está fora da exploração, da pesquisa e do mapa. As tuas alterações guardam-se normalmente, e ninguém as vê até voltares a mostrar o anúncio.",

  // ── O compromisso afirmativo, assumido uma vez na submissão. Fora do
  //    pedido de atualização de propósito: não há edição que o desfaça.
  "listBusiness.baseline.title":
    "A única coisa com que <em>todos os anúncios concordam.</em>",
  "listBusiness.baseline.body":
    "Os negócios deste diretório comprometem-se a acolher e servir pessoas LGBTQ+, e a agir quando alguém no seu espaço fica aquém. É esse compromisso que faz esta lista valer a pena.",
  "listBusiness.baseline.scope":
    "É sobre a forma como tratas as pessoas que serves. Não dá a ninguém autorização para recusar uma pessoa por quem ela é.",
  "listBusiness.baseline.agreeTitle": "Concordamos com isto",
  "listBusiness.baseline.agreeSub":
    "Obrigatório. Todos os anúncios do diretório concordaram com o mesmo.",
  "listBusiness.baseline.noticeTitle":
    "Concordaste com o compromisso afirmativo LGBTQ+ quando este anúncio foi criado.",
  "listBusiness.baseline.noticeBody":
    "Mantém-se enquanto o anúncio existir, por isso não há nada para mudar aqui. Todos os negócios do diretório concordaram com o mesmo.",

  // ── Rascunho no servidor para o editor da pessoa responsável. OFERECE o
  //    rascunho listing_edit; o formulário mantém-se igual ao anúncio
  //    publicado até a pessoa carregar em repor, por isso nada publicado é
  //    substituído em silêncio.
  "listBusiness.editor.restore.title": "Tens alterações por guardar de {when}",
  "listBusiness.editor.restore.sub":
    "Guardámo-las como rascunho. O teu anúncio publicado não mudou.",
  "listBusiness.editor.restore.serverChanged":
    "Atenção: este anúncio foi atualizado depois de essas alterações terem sido guardadas, por isso repô-las substituiria o texto mais recente.",
  "listBusiness.editor.restore.restoreCta": "Repor",
  "listBusiness.editor.restore.discardCta": "Descartar",
  "listBusiness.editor.restore.justNow": "há instantes",
  "listBusiness.editor.restore.unknownWhen": "uma sessão anterior",
  "listBusiness.editor.restore.discardError":
    "Não conseguimos descartar as alterações guardadas. Tenta outra vez",
  "listBusiness.editor.draftClearError":
    "As tuas alterações estão guardadas. Não conseguimos apagar o rascunho, que desaparece sozinho dentro de 90 dias",
  // CreatorDraftNotice junto ao estado de gravação do editor de espaços
  "creatorDraftNote.body":
    "A nossa equipa pode ver as tuas alterações antes de as guardares e dar-te uma mão se precisares",
  // Restore review: the diff a saved draft would bring back, per area.
  "listBusiness.editor.restore.review.title":
    "Trazer de volta as alterações por guardar?",
  "listBusiness.editor.restore.review.sub":
    "Guardadas {when}. Marca as áreas que queres de volta.",
  "listBusiness.editor.restore.review.selectAll": "Marcar todas",
  "listBusiness.editor.restore.review.clearAll": "Desmarcar todas",
  "listBusiness.editor.restore.review.changeCount_one": "{count} alteração",
  "listBusiness.editor.restore.review.changeCount_other": "{count} alterações",
  "listBusiness.editor.restore.review.areaKept":
    "Fica de fora: esta área mantém-se como está agora, e as alterações guardadas para ela são apagadas do rascunho.",
  "listBusiness.editor.restore.review.legend.now": "No ecrã agora",
  "listBusiness.editor.restore.review.legend.back": "Volta",
  "listBusiness.editor.restore.review.legend.spoken":
    "Removido é o que está agora no ecrã; adicionado é o que volta.",
  "listBusiness.editor.restore.review.removedPrefix": "removido:",
  "listBusiness.editor.restore.review.addedPrefix": "adicionado:",
  "listBusiness.editor.restore.review.empty": "vazio",
  "listBusiness.editor.restore.review.choiceChange": "{before} passa a {after}",
  "listBusiness.editor.restore.review.status.added": "Adicionado",
  "listBusiness.editor.restore.review.status.removed": "Removido",
  "listBusiness.editor.restore.review.status.changed": "Alterado",
  "listBusiness.editor.restore.review.paragraph": "Parágrafo {position}",
  "listBusiness.editor.restore.review.keepCta": "Manter o que está aqui",
  "listBusiness.editor.restore.review.confirmAll": "Trazer tudo de volta",
  "listBusiness.editor.restore.review.confirmNone":
    "Marca uma área para a trazer de volta",
  "listBusiness.editor.restore.review.confirmSome_one":
    "Trazer de volta {count} área",
  "listBusiness.editor.restore.review.confirmSome_other":
    "Trazer de volta {count} áreas",
  "listBusiness.editor.restore.review.emptyState":
    "Nada aqui difere do que está agora no ecrã.",
  "listBusiness.editor.restore.review.discardCta": "Descartar a cópia guardada",
  "listBusiness.editor.restore.review.closeCta": "Fechar",
  "listBusiness.editor.restore.diff.field.name": "Nome do negócio",
  "listBusiness.editor.restore.diff.field.cats": "Categorias",
  "listBusiness.editor.restore.diff.field.catsOrder":
    "Ordem das categorias (a primeira é a principal)",
  "listBusiness.editor.restore.diff.field.hood": "Bairro",
  "listBusiness.editor.restore.diff.field.badge": "Quem o gere",
  "listBusiness.editor.restore.diff.field.evidence":
    "Em que sentido é queer-owned",
  "listBusiness.editor.restore.diff.field.price": "Escalão de preço",
  "listBusiness.editor.restore.diff.field.blurb": "Descrição curta",
  "listBusiness.editor.restore.diff.field.tagline": "Lema",
  "listBusiness.editor.restore.diff.field.whatItIs": "Descrição",
  "listBusiness.editor.restore.diff.field.langs": "Idiomas falados",
  "listBusiness.editor.restore.diff.field.attributes": "Detalhes e comodidades",
  "listBusiness.editor.restore.diff.field.highlights": "Destaques do cartão",
  "listBusiness.editor.restore.diff.field.entryMode": "Como se entra",
  "listBusiness.editor.restore.diff.field.coverPolicy": "Entrada",
  "listBusiness.editor.restore.diff.field.coverFreeBefore": "Entrada livre até",
  "listBusiness.editor.restore.diff.field.issuesNifInvoices": "Faturas com NIF",
  "listBusiness.editor.restore.diff.field.inclusionPractices":
    "Práticas de inclusão",
  "listBusiness.editor.restore.diff.field.saferSpacePolicyUrl":
    "Link da política de espaço seguro",
  "listBusiness.editor.restore.diff.field.langsOther": "Outros idiomas",
  "listBusiness.editor.restore.diff.field.services": "Serviços e preços",
  "listBusiness.editor.restore.diff.field.pricingMode":
    "O que a tua página mostra",
  "listBusiness.editor.restore.diff.field.menu": "Menu",
  "listBusiness.editor.restore.diff.field.online": "Só online",
  "listBusiness.editor.restore.diff.field.address": "Morada",
  "listBusiness.editor.restore.diff.field.mapPin": "Marcador no mapa",
  "listBusiness.editor.restore.diff.field.hours": "Horário de funcionamento",
  "listBusiness.editor.restore.diff.field.hoursNote": "Nota sobre o horário",
  "listBusiness.editor.restore.diff.field.hoursExceptions":
    "Horário em feriados e datas especiais",
  "listBusiness.editor.restore.diff.field.social": "Contactos e redes sociais",
  "listBusiness.editor.restore.diff.field.instagram": "Instagram",
  "listBusiness.editor.restore.diff.field.website": "Site",
  "listBusiness.editor.restore.diff.field.email": "Email",
  "listBusiness.editor.restore.diff.field.phone": "Telefone",
  "listBusiness.editor.restore.diff.field.accessibility":
    "Respostas de acessibilidade",
  "listBusiness.editor.restore.diff.field.photos": "Fotos",
  "listBusiness.editor.restore.diff.field.coverPhoto": "Foto de capa",
  "listBusiness.editor.restore.diff.field.rel": "A tua relação com o negócio",
  "listBusiness.editor.restore.diff.field.ownerName": "O teu nome",
  "listBusiness.editor.restore.diff.field.ownerRole":
    "Função mostrada no anúncio",
  "listBusiness.editor.restore.diff.field.ownerBio": "Sobre ti",
  "listBusiness.editor.restore.diff.field.visibility":
    "Quem pode ver o teu nome",
  "listBusiness.editor.restore.diff.field.linkToProfile":
    "Ligação ao teu perfil",
  "listBusiness.editor.restore.diff.field.ownedBy": "De quem é e quem o gere",
  "listBusiness.editor.restore.diff.field.city": "Com base em",
  "listBusiness.editor.restore.diff.field.hasOnlineShop": "Também vende online",
  "listBusiness.editor.restore.diff.field.onlineDetails": "Como te compram",
  "listBusiness.editor.restore.diff.field.adultTermsAccepted": "Regras 18+",
  "listBusiness.editor.restore.diff.field.mainLink": "Link principal",
  "listBusiness.editor.restore.diff.field.moreLinks": "Mais links",
  "listBusiness.editor.restore.diff.field.fulfilment": "Como o recebem",
  "listBusiness.editor.restore.diff.field.pickupNote": "Nota de recolha",
  "listBusiness.editor.restore.diff.field.shipsFrom": "Envia a partir de",
  "listBusiness.editor.restore.diff.field.isVatIncluded":
    "Preços com IVA e taxas de importação",
  "listBusiness.editor.restore.diff.field.payments": "Formas de pagamento",
  "listBusiness.editor.restore.diff.field.paymentsInPerson":
    "Formas de pagamento no local",
  "listBusiness.editor.restore.diff.field.sessionFormats":
    "Formatos das sessões",
  "listBusiness.editor.restore.diff.field.registration": "Registo profissional",
  "listBusiness.editor.restore.diff.field.replyNote": "Respostas e envios",
  "listBusiness.editor.restore.diff.field.shopItems": "Artigos da loja",
  "listBusiness.editor.restore.diff.field.mobile": "Itinerante",
  "listBusiness.editor.restore.diff.field.hasMeetingPoint": "Ponto de encontro",
  "listBusiness.editor.restore.diff.field.whereYouWork": "Onde trabalhas",
  "listBusiness.editor.restore.diff.field.alsoTravelsTo": "Também se desloca a",
  "listBusiness.editor.restore.diff.field.byAppointment": "Só por marcação",
  "listBusiness.editor.restore.diff.field.consentOuting":
    "Confirmação de anúncio público",
  "listBusiness.editor.restore.diff.field.consentGuide":
    "Confirmação de exatidão",
  "listBusiness.editor.restore.diff.value.yes": "Sim",
  "listBusiness.editor.restore.diff.value.no": "Não",
  "listBusiness.editor.restore.diff.value.onScreen": "Como está agora no ecrã",
  "listBusiness.editor.restore.diff.value.savedCopy":
    "Como está na tua cópia guardada",
  "listBusiness.editor.restore.diff.pin.none": "Fora do mapa",
  "listBusiness.editor.restore.diff.pin.exact": "Marcado na morada",
  "listBusiness.editor.restore.diff.pin.approximate": "Marcado perto do bairro",
  "listBusiness.editor.restore.diff.pin.moved": "Marcado noutro sítio",
  "listBusiness.editor.restore.diff.hours.interval": "{from} às {to}",
  "listBusiness.editor.restore.diff.hours.openNoTimes":
    "Aberto, ainda sem horas definidas",
  "listBusiness.editor.restore.diff.hours.timeNotSet": "(hora por definir)",
  "listBusiness.editor.restore.diff.field.mainCategory": "Categoria principal",
  "listBusiness.editor.restore.diff.row.untitled": "Sem nome",
  "listBusiness.editor.restore.diff.row.exceptionWithNote": "{date} · {note}",
  "listBusiness.editor.restore.diff.row.menuItem": "{section}: {item}",
  "listBusiness.editor.restore.diff.row.menuSubsection":
    "{section} / {subsection}",
  "listBusiness.editor.restore.diff.row.menuSubsectionItem":
    "{section} / {subsection}: {item}",
  "listBusiness.editor.restore.diff.row.otherChange":
    "Alguns detalhes são diferentes",
  "listBusiness.editor.restore.diff.photo.wide": "Plano geral",
  "listBusiness.editor.restore.diff.photo.cover": "Foto de capa",
  "listBusiness.editor.restore.diff.photo.d1": "Detalhe 1",
  "listBusiness.editor.restore.diff.photo.d2": "Detalhe 2",
  "listBusiness.editor.restore.diff.photo.vibe": "Pessoas e ambiente",

  // ── Estado de funcionamento: o que o próprio negócio diz sobre si. Definir
  //    isto nunca mexe no estado de moderação nem obriga a nova revisão.
  "listBusiness.trading.groupAria": "Este negócio ainda está em atividade?",
  "listBusiness.trading.currently": "Neste momento",
  "listBusiness.trading.since": "definido {when}",
  "listBusiness.trading.justNow": "há instantes",
  "listBusiness.trading.unknownWhen": "há algum tempo",
  "listBusiness.trading.state.open.label": "Aberto como sempre",
  "listBusiness.trading.state.open.desc":
    "A funcionar normalmente. Não aparece nada de extra na tua página.",
  "listBusiness.trading.state.temporarilyClosed.label":
    "Fechado temporariamente",
  "listBusiness.trading.state.temporarilyClosed.desc":
    "Continua listado em todo o lado, com um aviso de fecho na tua página.",
  "listBusiness.trading.state.moved.label": "Mudou de morada",
  "listBusiness.trading.state.moved.desc":
    "Continua listado em todo o lado, com a morada nova na tua página.",
  "listBusiness.trading.state.permanentlyClosed.label": "Fechado de vez",
  "listBusiness.trading.state.permanentlyClosed.desc":
    "Retirado da exploração, da pesquisa e do mapa.",
  "listBusiness.trading.noteLabel": "O que é que as pessoas devem saber?",
  "listBusiness.trading.noteHint":
    "Aparece no teu anúncio: escreve algo curto e simples.",
  "listBusiness.trading.notePlaceholder":
    "Fechado para obras, reabrimos em setembro.",
  "listBusiness.trading.movedToLabel": "Onde é que te encontram agora?",
  "listBusiness.trading.movedToHint":
    "Sem a nova morada, quem lê fica a saber o mesmo que já tinha percebido à porta.",
  "listBusiness.trading.movedToPlaceholder": "Rua da Prata 42, Baixa",
  "listBusiness.trading.applyCta": "Atualizar estado",
  "listBusiness.trading.applying": "A atualizar…",
  "listBusiness.trading.applyHint":
    "Isto aplica-se logo, independentemente do botão de guardar abaixo.",
  "listBusiness.trading.saveError":
    "Não foi possível atualizar o estado. Tenta novamente.",
  "listBusiness.trading.saved.open":
    "O teu anúncio volta a estar aberto como sempre.",
  "listBusiness.trading.saved.temporarily_closed":
    "O teu anúncio passa a aparecer como fechado temporariamente.",
  "listBusiness.trading.saved.permanently_closed":
    "O teu anúncio ficou marcado como fechado de vez.",
  "listBusiness.trading.saved.moved":
    "O teu anúncio passa a mostrar a morada nova.",
  "listBusiness.trading.closeConfirm.title":
    "Marcar {name} como fechado de vez?",
  "listBusiness.trading.closeConfirm.lead":
    "Este é o único estado que tira o teu negócio dos resultados do diretório. Acontece exatamente o seguinte.",
  "listBusiness.trading.closeConfirm.removed":
    "Deixa de aparecer na exploração, na pesquisa, no mapa e nos resultados de espaços seguros.",
  "listBusiness.trading.closeConfirm.kept":
    "A tua página continua acessível, por isso os links guardados, as avaliações e o teu aviso de fecho mantêm-se.",
  "listBusiness.trading.closeConfirm.reversible":
    "Podes voltar a marcá-lo como aberto quando quiseres. Não se apaga nada.",
  "listBusiness.trading.closeConfirm.cancel": "Manter listado",
  "listBusiness.trading.closeConfirm.confirm": "Sim, fechar de vez",

  // ── "Continua certo?": um toque barato que carimba o anúncio como
  //    confirmado por quem o gere. Pedido com mais insistência à medida que o
  //    carimbo envelhece.
  "listBusiness.confirmDetails.title.fresh": "Estes dados estão confirmados",
  "listBusiness.confirmDetails.title.ageing": "Estes dados continuam certos?",
  "listBusiness.confirmDetails.title.stale":
    "Há algum tempo que ninguém verifica estes dados",
  "listBusiness.confirmDetails.lastConfirmed":
    "Confirmados pela última vez {when}.",
  "listBusiness.confirmDetails.never":
    "Nunca os confirmaste, por isso quem visita só conta com a data em que os escreveste.",
  "listBusiness.confirmDetails.scope":
    "Isto inclui o horário, a morada, os contactos, as comodidades e como se entra.",
  "listBusiness.confirmDetails.justNow": "há instantes",
  "listBusiness.confirmDetails.unknownWhen": "há algum tempo",
  "listBusiness.confirmDetails.cta": "Continua tudo certo",
  "listBusiness.confirmDetails.saving": "A guardar…",
  "listBusiness.confirmDetails.toast":
    "Agradecemos. O teu anúncio fica marcado como verificado hoje.",
  "listBusiness.confirmDetails.error":
    "Não foi possível registar isso agora. Tenta novamente.",
  "listBusiness.confirmDetails.errorTitle":
    "Não conseguimos confirmar os teus dados",

  // ── Exceções por data ao horário semanal (só no editor de quem gere).
  "listBusiness.hoursExceptions.heading": "Datas com horário diferente",
  "listBusiness.hoursExceptions.hint":
    "Feriados, pausa de verão, uma noite mais longa. Cada data aqui substitui o horário semanal nesse dia.",
  "listBusiness.hoursExceptions.empty":
    "Ainda não há exceções, por isso o horário semanal aplica-se todas as semanas.",
  "listBusiness.hoursExceptions.addCta": "Adicionar uma data",
  "listBusiness.hoursExceptions.clearPastCta_one": "Remover 1 data passada",
  "listBusiness.hoursExceptions.clearPastCta_other":
    "Remover {count} datas passadas",
  "listBusiness.hoursExceptions.count": "{used} de {max} datas",
  "listBusiness.hoursExceptions.capReached":
    "Chegaste ao limite de {max} datas. Remove uma para adicionar outra.",
  "listBusiness.hoursExceptions.dateLabel": "Data",
  "listBusiness.hoursExceptions.untitledDate": "esta data",
  "listBusiness.hoursExceptions.pastTag": "Passada",
  "listBusiness.hoursExceptions.removeAria": "Remover a exceção de {date}",
  "listBusiness.hoursExceptions.noteAria": "Etiqueta para {date}",
  "listBusiness.hoursExceptions.notePlaceholder":
    "Véspera de Natal, fecha mais cedo",
  "listBusiness.hoursExceptions.problem.date":
    "Indica uma data válida do calendário, como 2026-12-24.",
  "listBusiness.hoursExceptions.problem.duplicate":
    "Já existe uma entrada para esta data. Edita essa entrada.",
  "listBusiness.hoursExceptions.problem.intervals":
    "Uma data aberta precisa de pelo menos um horário, e as horas não podem coincidir nem sobrepor-se.",

  // ── Etiqueta partilhada de regresso ao hub (secção Governação) ─────────
  "hub.governanceLabel": "Governação",

  // ── Registo de alterações — chrome da página. As 18 entradas datadas
  //    (título/corpo/tag) são notas de lançamento históricas — ficam em
  //    inglês por causa do volume; sinalizado no relatório em vez de feito
  //    à pressa.
  "changelog.hero.backLabel": "Roteiro",
  "changelog.meta.title":
    "Registo de alterações da QueerPulse: o que mudou, e quando",
  "changelog.meta.description":
    "Todas as atualizações da QueerPulse, da mais recente para a mais antiga, das novidades às pequenas correções, para saberes sempre o que é diferente e porquê.",
  "changelog.hero.eyebrow": "Registo de alterações da plataforma",
  "changelog.hero.title": "O que <em>mudou,</em>",
  "changelog.hero.titleLine2": "e quando.",
  "changelog.hero.sub":
    "Todas as atualizações da QueerPulse, da mais recente para a mais antiga. Publicamos as alterações aqui para saberes sempre o que é diferente e porquê. Nada acontece sem ficar registado.",
  "changelog.hero.backText": "Voltar ao Roteiro",
  "changelog.filterAria": "Filtrar atualizações por tipo",
  "changelog.filter.all": "Tudo",
  "changelog.filter.feature": "Funcionalidades",
  "changelog.filter.improvement": "Melhorias",
  "changelog.filter.infrastructure": "Infraestrutura",
  "changelog.filter.fix": "Correções",
  "changelog.controls.expandAll": "Abrir tudo",
  "changelog.controls.collapseAll": "Fechar tudo",
  "changelog.release.highlights": "Destaques",
  "changelog.release.count.feature_one": "{count} funcionalidade",
  "changelog.release.count.feature_other": "{count} funcionalidades",
  "changelog.release.count.improvement_one": "{count} melhoria",
  "changelog.release.count.improvement_other": "{count} melhorias",
  "changelog.release.count.fix_one": "{count} correção",
  "changelog.release.count.fix_other": "{count} correções",
  "changelog.release.count.infrastructure_one":
    "{count} alteração de infraestrutura",
  "changelog.release.count.infrastructure_other":
    "{count} alterações de infraestrutura",
  // Release headlines, one per shipping day (see changelogReleases.ts).
  "changelog.releases.2026-11-30.headline":
    "Os clubes de leitura ganham casa própria, e os eventos aceitam confirmações noutro site.",
  "changelog.entries.cinema-reads-well-everywhere.title":
    "O Cinema lê-se bem em qualquer ecrã",
  "changelog.entries.cinema-reads-well-everywhere.body":
    "Todas as páginas do Cinema ficam escuras e legíveis no modo claro e cabem no telemóvel, do catálogo ao leitor.",
  "changelog.entries.cinema-credits-film-personas.title":
    "Os filmes creditam as tuas personas de cinema e vídeo",
  "changelog.entries.cinema-credits-film-personas.body":
    "Ao enviar um filme, a lista mostra só as tuas personas de cinema e vídeo e podes criar uma ali mesmo.",
  "changelog.entries.filter-chips-with-results-first.title":
    "Os filtros mostram primeiro o que tem resultados",
  "changelog.entries.filter-chips-with-results-first.body":
    "Em cada filtro de etiquetas, as opções que ainda encontram alguém ficam em cima e as que estão a 0 passam para baixo.",
  "changelog.entries.feed-posts-in-plain-type.title":
    "As publicações do feed leem-se melhor",
  "changelog.entries.feed-posts-in-plain-type.body":
    "O texto das publicações, as descrições de eventos e as bios no feed usam agora a letra simples e direita da app.",
  "changelog.entries.ask-to-join.title": "Pedir para entrar ficou mais claro",
  "changelog.entries.ask-to-join.body":
    "Cada botão de convite diz agora o que abre, e o pedido começa por saber se conheces um membro.",
  "changelog.entries.cinema-instagram-posts.title":
    "Posts e carrosséis de Instagram do Cinema no Marketing do admin",
  "changelog.entries.cinema-instagram-posts.body":
    "Quem administra pode descarregar três posts de feed do Cinema, em inglês e português, com as imagens de cada carrossel num só ZIP.",
  "changelog.entries.cinema-open-call-story.title":
    "Uma story de convocatória do Cinema no Marketing do admin",
  "changelog.entries.cinema-open-call-story.body":
    "Quem administra pode descarregar uma story de Instagram, em inglês e português, a convidar cineastas queer a mostrar os seus filmes no Cinema.",
  "changelog.entries.cinema-for-invited-members.title":
    "O Cinema abre para membros convidados",
  "changelog.entries.cinema-for-invited-members.body":
    "Vê filmes queer gratuitamente com acesso ao Cinema, pede acesso na página do Cinema e envia o teu filme à nossa equipa através de Submeter.",
  "changelog.entries.member-photo-reposition.title":
    "Reposiciona a tua foto nos cartões de membro",
  "changelog.entries.member-photo-reposition.body":
    "Arrasta e aproxima a tua foto na pré-visualização do cartão, e os membros veem-na assim enquadrada.",
  "changelog.entries.poem-reader-contents.title":
    "Os poemas abrem ao lado da coleção inteira",
  "changelog.entries.poem-reader-contents.body":
    "O leitor mostra todos os poemas ao lado do que estás a ler, com tamanho do texto e botões de copiar numa barra discreta.",
  "changelog.entries.studio-readable-links.title":
    "Os links do Studio dizem o que abrem",
  "changelog.entries.studio-readable-links.body":
    "Os links de playlists, álbuns e faixas trazem agora o nome e um código curto, e os links antigos continuam a abrir.",
  "changelog.entries.external-rsvp-links.title":
    "Os eventos aceitam confirmações noutro site",
  "changelog.entries.external-rsvp-links.body":
    "Quem organiza junta um link do Shotgun ou Eventbrite, e quem vem pode marcar presença aqui na mesma.",
  "changelog.entries.event-links-follow-renames.title":
    "Mudar o nome de um evento muda o link",
  "changelog.entries.event-links-follow-renames.body":
    "O link passa a seguir o novo nome, e os links antigos continuam a abrir o evento.",
  "changelog.releases.2026-11-29.headline":
    "Stories do Instagram para eventos e música do Studio, e instalar a app mostra o progresso.",
  "changelog.releases.2026-11-24.headline":
    "O Pulse Live liga-se à TV, ganha lobbies de treino e crachás de vitória, e os anúncios carregam no lugar.",
  "changelog.releases.2026-11-23.headline":
    "Crachás nas comunidades, saída rápida em todas as páginas e mais privacidade para todas as pessoas.",
  "changelog.releases.2026-11-22.headline":
    "A lista de tarefas da Produção Cultural agrupa o trabalho por estado e filtra sem cintilar.",
  "changelog.releases.2026-11-20.headline":
    "As comunidades nascem no telemóvel e a equipa ganha a produção cultural para planear eventos.",
  "changelog.releases.2026-11-16.headline":
    "Os contactos ganham responsáveis, os rascunhos esperam num cartão Continuar e a administração renova-se.",
  "changelog.releases.2026-11-14.headline":
    "Os contactos ganham uma lista mais limpa, um formulário por secções e uma página que abre para ler.",
  "changelog.releases.2026-11-13.headline":
    "Cria sequências VJ de clips e cenas que tocam e repetem sozinhas.",
  "changelog.releases.2026-11-09.headline":
    "Para todos os ecrãs VJ ativos de uma vez, ou passa-os para um renderizador simples no comando.",
  "changelog.releases.2026-11-08.headline":
    "O sino e a página de notificações no computador abrem agora com a foto e a mensagem.",
  "changelog.releases.2026-11-07.headline":
    "Nova função Operação VJ, as ações que falham dizem porquê, e os editores despublicam com Desfazer.",
  "changelog.releases.2026-11-06.headline":
    "O ecrã VJ ganha um motor de efeitos ao vivo e o comando toca cenas, alinhamentos e MIDI.",
  "changelog.releases.2026-11-05.headline":
    "As personas ganham um diretório renovado e um mural de caras escolhido pela equipa.",
  "changelog.releases.2026-11-04.headline":
    "Organizar um evento oferece o guia ou o formulário, e a página Eventos cabe no telemóvel.",
  "changelog.releases.2026-11-03.headline":
    "As linhas da equipa numa página de negócio cabem no ecrã do telemóvel.",
  "changelog.releases.2026-11-02.headline":
    "Os concertos ganham um editor novo, e os admins já escolhem negócios parceiros para o diretório.",
  "changelog.releases.2026-11-01.headline":
    "A Discografia e os Mixes numa página de persona apontam para o Studio para carregar lançamentos.",
  "changelog.releases.2026-10-30.headline":
    "Os negócios podem juntar membros à equipa, e as listas longas de votos de confiança nos perfis passam a caber numa legenda curta.",
  "changelog.releases.2026-10-29.headline":
    "O Studio ganha as secções Artista do mês e Novas estrelas, e a gestão musical ganha uma nova função.",
  "changelog.releases.2026-10-28.headline":
    "O Studio ganha um modo claro, os álbuns de que gostas vão para a barra lateral e a página toca artistas.",
  "changelog.releases.2026-10-27.headline":
    "Painel A tocar agora e o que ouves no Studio, mais páginas para cada público.",
  "changelog.releases.2026-10-26.headline":
    "Renovar e revogar convites em lote, retomar no Studio, nova página do Studio e barra nítida no iPhone.",
  "changelog.releases.2026-10-21.headline":
    "Convida conexões para eventos onde vais, mosaicos de géneros no Studio e barra de progresso mais suave.",
  "changelog.releases.2026-10-20.headline":
    "Persona de arquitetura, eventos do feed em calendário e menus do telemóvel que fecham ao mudar de página.",
  "changelog.releases.2026-10-19.headline":
    "Tatuadores ganham páginas para marcar, música do Studio nos chats e reclamações de direitos.",
  "changelog.releases.2026-10-14.headline":
    "O Studio ganha podcasts, spoken word e áudio de performance, ambientes, cenas, escolhas da equipa, rádio de género ou ambiente, créditos de personas, um leitor completo, lançamentos agendados e kits de imprensa.",
  "changelog.releases.2026-10-13.headline":
    "O Studio ganha playlists, artistas para seguir e géneros, o Marketing do admin ganha flyers, e encontras o teu trabalho escrevendo o nome.",
  "changelog.releases.2026-10-12.headline":
    "Organiza com comunidades convidadas, filtra anúncios pelo que oferecem e ouve música no Studio.",
  "changelog.releases.2026-10-08.headline":
    "Negócios sem loja já se podem listar, e editar um evento ganhou um editor amplo e guiado.",
  "changelog.releases.2026-10-07.headline":
    "Os negócios online têm o seu próprio formulário, e fazes o check-in das pessoas na gestão.",
  "changelog.releases.2026-10-06.headline":
    "Concursos de financiamento e angariações, eventos reais para quem visita e o teu idioma contigo.",
  "changelog.releases.2026-10-05.headline":
    "As conversas que leste ficam lidas, etiquetas BIPOC nos espaços e um registo de cada ação da equipa.",
  "changelog.releases.2026-10-02.headline":
    "O diretório ganha um separador Online e etiquetas sobre quem gere um negócio, e as personas podem importar o feed de um podcast.",
  "changelog.releases.2026-09-30.headline":
    "Um novo início de sessão com um Q vivo, e a exportação dos teus dados cobre quase toda a tua conta.",
  "changelog.releases.2026-09-29.headline":
    "Uma redação de editores redesenhada, stickers do Blip e do Chá, e avisos de remoção com recurso.",
  "changelog.releases.2026-09-28.headline":
    "Vamos juntes para quem vai a sós, pessoas embaixadoras QueerPulse e personas para mestres de jogo.",
  "changelog.releases.2026-09-25.headline":
    "Quatro categorias novas no fórum, links da QueerPulse na app e histórico de alterações nos anúncios.",
  "changelog.releases.2026-09-24.headline":
    "As personas de terapeuta ganham página completa e o mapa do diretório cresce até ecrã inteiro.",
  "changelog.releases.2026-09-23.headline":
    "Quem é dono já pode pedir espaços nas ferramentas de moderação, e o mapa do diretório passa a ecrã inteiro.",
  "changelog.releases.2026-09-22.headline":
    "Já podes responder como o teu negócio, e as comunidades podem abrir espaços.",
  "changelog.releases.2026-09-20.headline":
    "A equipa pode pôr um espaço em teu nome, e as mensagens levam stickers.",
  "changelog.releases.2026-09-18.headline":
    "As fotos do chat vão da câmara à legenda num só ecrã, e voltar de uma conversa leva-te às conversas.",
  "changelog.releases.2026-09-16.headline":
    "Grupos ganham convites com consentimento, bloqueio e denúncia, e forma de terminar ou entregar a posse.",
  "changelog.releases.2026-09-15.headline":
    "As conversas chegam a todo o histórico, escolhes o que revelam e as denúncias levam contexto.",
  "changelog.releases.2026-09-14.headline":
    "As fotos do chat abrem em ecrã inteiro com zoom e deslize, e as comunidades fechadas ficam fechadas.",
  "changelog.releases.2026-09-12.headline":
    "O teu cartão Agora mostra o que a tua disponibilidade faz, e as fotos da ficha vêm dos teus ficheiros.",
  "changelog.releases.2026-09-11.headline":
    "Quem organiza cria eventos em cinco capítulos curtos, e os guias ganham um editor completo.",
  "changelog.releases.2026-09-10.headline":
    "Cada conversa pode ter o seu papel de parede, na cor que escolheres.",
  "changelog.releases.2026-09-09.headline":
    "Os anfitriões gerem um evento a partir da página dele, e o registo de alterações lê-se como lançamentos.",
  "changelog.releases.2026-09-08.headline":
    "A biografia liga pessoas e lugares, e o menu de conta troca idioma e tema.",
  "changelog.releases.2026-09-06.headline":
    "Habitação, mensagens, fórum, revista e eventos levam todos uma volta completa.",
  "changelog.releases.2026-09-03.headline":
    "A app instalada abre com um batimento direto no teu feed, e as páginas de comunidade cabem no telemóvel.",
  "changelog.releases.2026-09-01.headline":
    "O que envias chega a uma pessoa, os filtros dizem o que deixam, e a app segue o tamanho do teu texto.",
  "changelog.releases.2026-08-31.headline":
    "Tudo o que enviaste num só sítio, podes escrever a um negócio, e a segurança leva uma volta a fundo.",
  "changelog.releases.2026-08-30.headline":
    "Vê a tua persona como um visitante a vê, e cada bairro diz quantas pessoas lá estão.",
  "changelog.releases.2026-08-29.headline":
    "As páginas abrem assim que clicas, eventos e comunidades arrumam as barras, e os filtros mostram quantos.",
  "changelog.releases.2026-08-28.headline":
    "As comunidades e o diretório recolhem os filtros, e as páginas vão direitas ao assunto.",
  "changelog.releases.2026-08-27.headline":
    "Os guias aparecem depois de um editor os verificar, e as regras abrem sem saíres da fila.",
  "changelog.releases.2026-08-26.headline":
    "O quadro de habitação abre, os anfitriões gerem a própria porta, e podes pôr algo a votação.",
  "changelog.releases.2026-08-25.headline":
    "As páginas de negócios foram refeitas, o perfil diz o que fazes, e as edições comandam a redação.",
  "changelog.releases.2026-08-24.headline":
    "Vê o cartão da comunidade enquanto o editas, e os banners de persona guardam o teu enquadramento.",
  "changelog.releases.2026-08-23.headline":
    "As comunidades ganham co-donos, avisos que chegam, e escolhes quanto cada uma te contacta.",
  "changelog.releases.2026-08-22.headline":
    "As comunidades podem dar-te um cartão de membro, com ferramenta de design, duas faces e impressão.",
  "changelog.releases.2026-08-21.headline":
    "As notificações escondem-se no ecrã bloqueado, há etiquetas nas comunidades, e o menu instala a app.",
  "changelog.releases.2026-08-20.headline":
    "Escreve a alguém novo da caixa de entrada, subscreve o teu calendário, e os membros votam.",
  "changelog.releases.2026-08-19.headline":
    "Os distintivos e níveis foram redesenhados, e os XP de Primeiros passos voltam a aparecer.",
  "changelog.releases.2026-08-18.headline":
    "Escolhe quem vê o quê no teu perfil, reclama um anúncio do diretório, e adiciona eventos ao calendário.",
  "changelog.releases.2026-08-14.headline":
    "Ganha XP, níveis e distintivos, reenquadra as tuas fotos, e acrescenta traduções a um poema.",
  "changelog.releases.2026-08-13.headline":
    "A habitação ganha mapa e visitas, a verificação tem um caminho, e os primeiros passos têm uma lista.",
  "changelog.releases.2026-08-12.headline":
    "Grupos de habitação verificados, matching explicado, e mensagens mais seguras com bloqueio e denúncia.",
  "changelog.releases.2026-08-11.headline":
    "As personas levam uma volta enorme com galerias e arrastar para ordenar, e os poemas leem-se por inteiro.",
  "changelog.releases.2026-08-10.headline":
    "As páginas de persona e a redação foram redesenhadas, e podes gerir tudo o que carregaste.",
  "changelog.releases.2026-08-09.headline":
    "Dá o teu voto de confiança a um espaço seguro, e as definições e a edição do perfil ficam mais fáceis no telemóvel.",
  "changelog.releases.2026-08-05.headline":
    "Guarda eventos em coleções, segue os temas que te importam, e vê todas as menções num só sítio.",
  "changelog.releases.2026-08-04.headline":
    "O teu feed mostra as tuas comunidades, o fórum cresce e o teu perfil cabe no telemóvel.",
  "changelog.releases.2026-08-03.headline":
    "A pesquisa abrange toda a plataforma, as notificações obedecem-te e as histórias chegam em slides.",
  "changelog.releases.2026-07-31.headline":
    "As páginas de espaços ganham um novo desenho, e as avaliações mostram quem as escreveu.",
  "changelog.releases.2026-07-30.headline":
    "Chega a pesquisa, os espaços seguros verificados entram no diretório e o cinema transmite filmes reais.",
  "changelog.releases.2026-07-29.headline":
    "Conversas de grupo, pesquisa de mensagens e GIFs chegam ao chat, e os eventos ganham uma casa só.",
  "changelog.releases.2026-07-28.headline":
    "Os eventos ganham galerias de fotos, chegam as menções e as mensagens avisam-te no telemóvel.",
  "changelog.releases.2026-07-25.headline":
    "Os subperfis ficam mais ricos, e as mensagens ganham edição, resposta e ações por toque longo.",
  "changelog.releases.2026-07-23.headline":
    "Os diretórios de habitação e colegas de casa abrem aos membros, e as rotas ficam arrumadas.",
  "changelog.releases.2026-07-22.headline":
    "O diretório local e os seus espaços abrem-se num mapa interativo.",
  "changelog.releases.2026-07-21.headline":
    "Um fluxo Genesis único configura a primeira pessoa administradora da plataforma.",
  "changelog.releases.2026-07-20.headline":
    "A QueerPulse instala-se como aplicação, e as implementações saem com fiabilidade.",
  "changelog.releases.2026-07-19.headline":
    "As páginas carregam mais depressa, e as contas oficiais usam um crachá de equipa.",
  "changelog.releases.2026-07-18.headline":
    "Correções de acessibilidade e refinamentos da interface chegam a toda a app.",
  "changelog.releases.2026-07-17.headline":
    "Toda a interface fala português, com troca a partir da navegação.",
  "changelog.releases.2026-07-16.headline":
    "Os subperfis permitem-te ter várias presenças públicas numa só conta.",
  "changelog.releases.2026-07-15.headline":
    "A app corre no seu backend real, com o modo demo ao lado.",
  "changelog.releases.2026-07-06.headline":
    "Uma página inicial redesenhada dá as boas-vindas a quem chega.",
  "changelog.releases.2026-07-05.headline":
    "O Cinema e o Estúdio juntam-se à plataforma.",
  "changelog.releases.2026-07-03.headline":
    "Os bilhetes para eventos compram-se diretamente na plataforma.",
  "changelog.releases.2026-07-01.headline":
    "Abre um diretório de negócios locais queer-friendly, e quem os gere pode adicionar o seu.",
  "changelog.releases.2026-06-30.headline":
    "O registo passa a funcionar por convite, com uma integração renovada a acompanhar.",
  "changelog.releases.2026-06-29.headline":
    "Chegam as ferramentas de moderação, a gestão de eventos e a rede de confiança.",
  "changelog.releases.2026-06-28.headline":
    "As comunidades geridas por membros e o fórum de discussão lançam-se juntos.",
  "changelog.releases.2026-06-20.headline":
    "Os novos membros têm uma integração guiada e um início de sessão mais suave.",
  "changelog.releases.2026-06-10.headline":
    "A QueerPulse arranca com as suas páginas principais e a navegação da comunidade.",
  "changelog.tag.report": "Abrir o formulário de denúncia",
  "changelog.tag.changelog": "Ver o registo de alterações",
  "changelog.entries.architect-personas.title":
    "Arquitetura ganha uma persona própria",
  "changelog.entries.architect-personas.body":
    "Mostra obra construída, projetos, concursos e prémios, para arquitetura de edifícios, interiores, paisagem e cidade.",
  "changelog.entries.feed-upcoming-calendar-tiles.title":
    "Os próximos eventos no feed parecem um calendário",
  "changelog.entries.feed-upcoming-calendar-tiles.body":
    "Cada evento tem um bloco com a data, o de hoje destaca-se a roxo e a linha de baixo mostra o dia, a hora e o sítio.",
  "changelog.entries.feed-event-cards-show-date.title":
    "Os eventos no feed mostram quando acontecem",
  "changelog.entries.feed-event-cards-show-date.body":
    "O dia e a hora substituem a data de publicação, e os eventos passados dizem quando aconteceram.",
  "changelog.entries.events-hide-empty-highlights.title":
    "Eventos esconde os destaques quando não há nada para mostrar",
  "changelog.entries.events-hide-empty-highlights.body":
    "Com só um evento a seguir, o título Vale a pena aparecer já não fica por cima de uma grelha vazia.",
  "changelog.entries.studio-creator-phone-layout.title":
    "As páginas de criador do Studio cabem no telemóvel",
  "changelog.entries.studio-creator-phone-layout.body":
    "A barra de cima sai ao fazer scroll, os cartões usam a largura toda e o botão do lançamento fica dentro do cartão.",
  "changelog.entries.studio-resume-fades-in.title":
    "As músicas voltam suavemente quando carregas no play",
  "changelog.entries.studio-resume-fades-in.body":
    "Ao retomar depois de uma pausa, o som sobe do silêncio em menos de meio segundo e nunca entra logo no volume todo.",
  "changelog.entries.studio-player-go-to-track.title":
    "Volta num toque à música que estás a ouvir",
  "changelog.entries.studio-player-go-to-track.body":
    "Em qualquer parte do QueerPulse, a seta do leitor ou o painel de definições levam-te à página da faixa no Studio.",
  "changelog.entries.hide-community-events.title":
    "Esconde eventos das comunidades que escolheres",
  "changelog.entries.hide-community-events.body":
    "Escolhe-as em Explorar, num cartão de evento ou nas Definições, e os eventos delas deixam de te aparecer.",
  "changelog.entries.event-payment-details.title":
    "Diz a quem vem como pagar o teu evento",
  "changelog.entries.event-payment-details.body":
    "Eventos pagos podem ter um link de pagamento e instruções, como MB WAY ou dinheiro à porta.",
  "changelog.entries.finance-ledger-breakdown-bar.title":
    "Cartões de receita e despesa mais claros",
  "changelog.entries.finance-ledger-breakdown-bar.body":
    "Uma barra mostra a fatia de cada linha no total, e o valor ainda sem linha aparece numa linha própria.",
  "changelog.entries.landing-visitor-preview-links.title":
    "Vê as páginas de entrada como visitante",
  "changelog.entries.landing-visitor-preview-links.body":
    "Atalhos no admin abrem a página inicial e o Studio tal como os visitantes não autenticados os veem, sem saíres.",
  "changelog.entries.spending-total-from-lines.title":
    "O total de despesas soma-se sozinho",
  "changelog.entries.spending-total-from-lines.body":
    "O editor de finanças soma as linhas de despesa visíveis no total, e cada despesa aparece como valor negativo.",
  "changelog.entries.studio-leftovers-sweep.title":
    "Pontas soltas do Studio resolvidas",
  "changelog.entries.studio-leftovers-sweep.body":
    "O Studio segue o tema claro na entrada e no início de sessão, mostra cartões partilhados com opção de tentar de novo e envia um aviso de lançamento por artista por dia.",
  "changelog.entries.profile-hosted-events.title":
    "Vê os eventos que um membro organiza",
  "changelog.entries.profile-hosted-events.body":
    "Os perfis mostram os eventos que cada membro organiza ou coorganiza, primeiro os próximos e os passados à parte.",
  "changelog.entries.choose-your-studio-page-header.title":
    "Escolhe o que aparece no topo da tua página no Studio",
  "changelog.entries.choose-your-studio-page-header.body":
    "Artistas escolhem um banner, o avatar redondo ou os dois, e veem cada opção ao vivo em Editar página no Studio.",
  "changelog.entries.more-ambassador-focus-areas.title":
    "A equipa pode dar mais áreas de foco às pessoas embaixadoras",
  "changelog.entries.more-ambassador-focus-areas.body":
    "As novas incluem deficiência, redução de riscos, fé e segurança online, e podes filtrar o diretório por cada uma.",
  "changelog.entries.one-player-menu-at-a-time.title":
    "O leitor abre um menu de cada vez",
  "changelog.entries.one-player-menu-at-a-time.body":
    "Abrir a fila fecha as opções do leitor, e abrir as opções fecha a fila.",
  "changelog.entries.genesis-closes-after-use.title":
    "O Genesis fecha de vez depois de usado",
  "changelog.entries.genesis-closes-after-use.body":
    "A página de arranque verifica primeiro e mostra que está fechada, sem botão de reivindicar ou convidar.",
  "changelog.entries.landing-page-visit-counts.title":
    "Vê as visitas à página inicial no painel de admin",
  "changelog.entries.landing-page-visit-counts.body":
    "Contagens diárias anónimas por origem mostram que publicações e links trazem pessoas à página inicial.",
  "changelog.entries.sign-in-with-an-email-code.title":
    "Entra com um código enviado para o teu email",
  "changelog.entries.sign-in-with-an-email-code.body":
    "Quem usa Proton ou outro email pode entrar com um código de 6 dígitos, e quem recebe um convite pode juntar-se da mesma forma.",
  "changelog.entries.pause-member-invites.title":
    "Quem administra pode pôr em pausa os convites de uma pessoa",
  "changelog.entries.pause-member-invites.body":
    "Quem tiver os convites em pausa vê porquê em cada ecrã de convites e mantém o resto da conta.",
  "changelog.entries.invite-quotas-search.title":
    "Pesquisa membros ao definir limites de convites",
  "changelog.entries.invite-quotas-search.body":
    "Quem administra vê os convites de cada membro este mês face ao limite, e muda-o ali mesmo.",
  "changelog.entries.more-menu-clears-studio-player.title":
    "A Pesquisa no menu Mais já não fica escondida atrás do leitor do Studio",
  "changelog.entries.more-menu-clears-studio-player.body":
    "No telemóvel, o menu deixa espaço acima do leitor, por isso a última ligação fica à vista.",
  "changelog.entries.listing-bands-fit-phones.title":
    "Ajusta as faixas de dono e moderação ao telemóvel",
  "changelog.entries.listing-bands-fit-phones.body":
    "O cartão do dono perde o espaço vazio, e os botões de moderação ficam numa só linha com o olho no topo.",
  "changelog.entries.audience-links-move-to-admin.title":
    "Abre as páginas por público no painel de admin",
  "changelog.entries.audience-links-move-to-admin.body":
    "Os atalhos no admin abrem agora as quatro, e a página inicial deixa a faixa de quatro cartões.",
  "changelog.entries.welcome-email-send-count.title":
    "Os emails de boas-vindas mostram quantas vezes foram enviados",
  "changelog.entries.welcome-email-send-count.body":
    "O cartão do convite conta cada email de boas-vindas enviado e pergunta antes de mandar outra cópia.",
  "changelog.entries.community-filters-show-counts.title":
    "Os filtros da Comunidade mostram quantos resultados correspondem",
  "changelog.entries.community-filters-show-counts.body":
    "Cada filtro nas páginas da Comunidade mostra quantos resultados tem, e uma opção sem nenhum deixa de dar para clicar.",
  "changelog.entries.directory-filters-show-counts.title":
    "Os filtros do diretório mostram quantos sítios correspondem",
  "changelog.entries.directory-filters-show-counts.body":
    "Cada filtro na barra lateral mostra quantos sítios tem, e um filtro sem nenhum deixa de dar para clicar.",
  "changelog.entries.queue-health-at-a-glance.title":
    "Lê o estado das filas de moderação num relance",
  "changelog.entries.queue-health-at-a-glance.body":
    "Cada fila mostra barras face aos seus níveis de alerta, com totais e um botão para atualizar no topo.",
  "changelog.entries.safe-space-card-stops-floating.title":
    "Mantém os cartões do espaço seguro no lugar no telemóvel",
  "changelog.entries.safe-space-card-stops-floating.body":
    "O cartão de partilha de um espaço verificado acompanha agora a página e deixa à vista as promessas abaixo dele.",
  "changelog.entries.studio-always-dark.title": "O Studio fica sempre escuro",
  "changelog.entries.studio-always-dark.body":
    "Todas as páginas do Studio abrem agora em modo escuro, e o resto da QueerPulse mantém o tema que escolheste.",
  "changelog.entries.event-producer-page-revamp.title":
    "Vê o que vem a seguir e as noites que ficaram para trás",
  "changelog.entries.event-producer-page-revamp.body":
    "As páginas de produção de eventos mostram o que vem a seguir e os eventos passados por ano, com datas de cartaz, e cada evento abre com o cartaz, o local e um botão para adicionar ao calendário.",
  "changelog.entries.poet-page-revamp.title":
    "Lê a obra de um poeta como um livro, poema a poema",
  "changelog.entries.poet-page-revamp.body":
    "Os poemas agrupam-se por ano, o leitor alinha o verso como num livro e Próximo poema percorre a coleção.",
  "changelog.entries.persona-professions-by-work-area.title":
    "Encontra personas pelas mesmas áreas de trabalho que escolhes ao entrar",
  "changelog.entries.persona-professions-by-work-area.body":
    "O filtro de profissão agrupa as opções em áreas como Música ou Restauração e gastronomia, com títulos mais claros.",
  "changelog.entries.official-replies-reach-team-mailbox.title":
    "Respostas antigas chegam à caixa da QueerPulse Team",
  "changelog.entries.official-replies-reach-team-mailbox.body":
    "Quem respondeu às nossas mensagens antes de a caixa abrir aparece agora lá para a equipa.",
  "changelog.entries.persona-photo-on-every-layout.title":
    "As páginas de persona mostram a foto de perfil em todos os estilos",
  "changelog.entries.persona-photo-on-every-layout.body":
    "Produtoras de eventos, estúdios, designers e galerias sem banner ficavam sem imagem na própria página.",
  "changelog.entries.rsvp-notice-names-event.title":
    "O aviso de presença diz qual é o evento",
  "changelog.entries.rsvp-notice-names-event.body":
    "Quando alguém confirma presença, o sino mostra agora em qual dos teus eventos.",
  "changelog.entries.more-sheet-professional-card.title":
    "O diretório profissional abre o menu Mais no telemóvel",
  "changelog.entries.more-sheet-professional-card.body":
    "Fica agora com o cartão coral da Comunidade, e Comunidades saiu do menu porque já está na barra de baixo.",
  "changelog.entries.notifications-content-first-on-desktop.title":
    "As notificações também abrem com a foto no computador",
  "changelog.entries.notifications-content-first-on-desktop.body":
    "O sino e a página de notificações mostram agora a foto ao alto e a mensagem primeiro, com o tipo e a hora por baixo.",
  "changelog.entries.notifications-page-on-phones.title":
    "Uma página de notificações mais limpa no telemóvel",
  "changelog.entries.notifications-page-on-phones.body":
    "Fotos maiores ao alto, a mensagem primeiro com o tipo e a hora por baixo, e os filtros numa só linha.",
  "changelog.entries.studio-payment-methods-save.title":
    "Os métodos de pagamento do Studio voltam a guardar",
  "changelog.entries.studio-payment-methods-save.body":
    "Adicionar as formas como te podem pagar no Studio falhava sempre, e agora fica guardado.",
  "changelog.entries.studio-purchase-notices.title":
    "Avisos de compras do Studio na tua língua",
  "changelog.entries.studio-purchase-notices.body":
    "Os avisos de compra chegam em português, e uma denúncia a uma persona pode indicar um pagamento nunca confirmado.",
  "changelog.entries.invite-pickers-keep-unticked-picks.title":
    "Os seletores de convite guardam quem desmarcas",
  "changelog.entries.invite-pickers-keep-unticked-picks.body":
    "Depois de uma nova pesquisa, desmarcar alguém que escolheste mantém essa pessoa na lista para a voltares a marcar.",
  "changelog.entries.failed-actions-say-why.title":
    "As ações que falham dizem porquê",
  "changelog.entries.failed-actions-say-why.body":
    "Formulários, carregamentos e respostas indicam a causa real, como uma ligação perdida ou um evento cheio.",
  "changelog.entries.vj-remote-descriptions.title":
    "Vê o que faz cada controlo VJ e que efeitos estão ligados",
  "changelog.entries.vj-remote-descriptions.body":
    "Um botão ? explica cada controlo do dock, e uma faixa sobre os pads mostra os efeitos ligados para os desligares num toque.",
  "changelog.entries.partner-cards-redesign.title":
    "Cartões de parceiros mais ricos no diretório",
  "changelog.entries.partner-cards-redesign.body":
    "Os negócios parceiros têm um cartão largo com a foto, uma etiqueta de parceria e a nota da nossa equipa.",
  "changelog.entries.quick-start-community.title":
    "Cria uma comunidade no telemóvel em três passos",
  "changelog.entries.quick-start-community.body":
    "Dás-lhe um nome, dizes para quem é e abres, e uma lista na página mostra o que juntar a seguir.",
  "changelog.entries.own-profile-preview-inert.title":
    "Ver o teu perfil como visitante já não te contacta a ti",
  "changelog.entries.own-profile-preview-inert.body":
    "Os botões de Disponível para e do quadro de trocas ficam inativos, e nenhum pedido chega à tua conta.",
  "changelog.entries.studio-persona-owner-names.title":
    "Artistas do Studio com o nome da área mostram quem são",
  "changelog.entries.studio-persona-owner-names.body":
    "Uma persona ainda chamada Poet ou Musician aparece agora com o nome de quem a liga, ao lado da área.",
  "changelog.entries.chat-event-link-cards.title":
    "Os links de eventos no chat mostram o evento",
  "changelog.entries.chat-event-link-cards.body":
    "Um evento partilhado mostra a capa, a data e o local, e um evento que não podes abrir avisa-te disso.",
  "changelog.entries.chat-back-keeps-conversation.title":
    "Voltar atrás no telemóvel leva-te de volta à conversa",
  "changelog.entries.chat-back-keeps-conversation.body":
    "Abre um evento a partir de uma conversa, volta atrás e ficas nessa mesma conversa.",
  "changelog.entries.sign-in-loader-vouch-tree.title":
    "Entrar agora faz crescer a tua árvore de recomendações",
  "changelog.entries.sign-in-loader-vouch-tree.body":
    "As caras ramificam-se a partir de ti como no nosso filme de lançamento enquanto o feed se prepara.",
  "changelog.entries.community-discussion-tidier.title":
    "As discussões das comunidades estão mais fáceis de ler e responder",
  "changelog.entries.community-discussion-tidier.body":
    "Começa uma discussão no topo do separador, vê quando cada resposta foi publicada e responde à vontade no telemóvel.",
  "changelog.entries.members-tab-cards-fit-any-screen.title":
    "Os cartões no separador Membros alinham em qualquer ecrã",
  "changelog.entries.members-tab-cards-fit-any-screen.body":
    "Os botões ficam todos em baixo, os distintivos partilham uma linha e no telemóvel vês uma lista arrumada.",
  "changelog.entries.studio-share-submenu.title":
    "Os menus do Studio juntam todas as formas de partilhar em Partilhar",
  "changelog.entries.studio-share-submenu.body":
    "No telemóvel abre no mesmo sítio com um botão para voltar, e no computador abre ao lado.",
  "changelog.entries.dialog-close-easier-to-tap.title":
    "Fechar uma janela ficou mais fácil de tocar",
  "changelog.entries.dialog-close-easier-to-tap.body":
    "O botão de fechar de cada janela e painel tem uma área de toque completa em qualquer ecrã.",
  "changelog.entries.book-clubs-own-home.title":
    "Os clubes de leitura têm casa própria",
  "changelog.entries.book-clubs-own-home.body":
    "Cria um clube de leitura num formulário curto e encontra-o em Clubes de leitura, à parte das tuas comunidades.",
  "changelog.entries.instagram-story-studio.title":
    "Partilha música do Studio na tua story do Instagram",
  "changelog.entries.instagram-story-studio.body":
    "Faixas, lançamentos, playlists e versos criam uma imagem para story, e no telemóvel a partilha abre logo.",
  "changelog.entries.instagram-story-events.title":
    "Partilha eventos na tua story do Instagram",
  "changelog.entries.instagram-story-events.body":
    "Os eventos públicos, e qualquer evento que organizes, criam uma imagem para story com a foto de capa e o link copiado.",
  "changelog.entries.admin-members-sort.title":
    "Ordena a lista de pessoas na administração",
  "changelog.entries.admin-members-sort.body":
    "Ordena por nome nos dois sentidos, ou por quem entrou há menos ou há mais tempo.",
  "changelog.entries.notifications-celebrate-good-news.title":
    "As notificações celebram as tuas boas notícias",
  "changelog.entries.notifications-celebrate-good-news.body":
    "Cada tipo tem o seu ícone e cor, e aprovações ou conquistas ganham uma estrela e umas faíscas.",
  "changelog.entries.page-endings-for-members.title":
    "As páginas públicas deixam de pedir aos membros para entrar",
  "changelog.entries.page-endings-for-members.body":
    "Com sessão iniciada, o fim de 14 páginas tem agora um botão para uma parte relacionada da QueerPulse.",
  "changelog.entries.community-reply-threads.title":
    "As respostas nas comunidades abrem em conversa",
  "changelog.entries.community-reply-threads.body":
    "As respostas mostram a foto de cada membro, podes editar ou eliminar as tuas e mais respostas carregam ali mesmo.",
  "changelog.entries.sign-in-constellation-loader.title":
    "Entrar junta agora a tua gente no ecrã",
  "changelog.entries.sign-in-constellation-loader.body":
    "Pontos coloridos juntam-se à tua volta e ligam-se enquanto o feed fica pronto, e depois abrem-se para ele.",
  "changelog.entries.communities-header-spotlight.title":
    "A página de comunidades abre com uma comunidade em destaque",
  "changelog.entries.communities-header-spotlight.body":
    "O topo mostra a comunidade em destaque ao lado do título, com foto, próximo evento e um caminho para entrares.",
  "changelog.entries.feed-newest-joined-week-first.title":
    "Quem chegou há menos tempo aparece primeiro no feed",
  "changelog.entries.feed-newest-joined-week-first.body":
    "Quem se juntou esta semana aparece acima de quem se juntou na semana passada, mesmo que já conheças alguém.",
  "changelog.entries.communities-on-one-page.title":
    "Comunidades numa só página",
  "changelog.entries.communities-on-one-page.body":
    "As tuas comunidades ficam no topo para voltares depressa, e um seletor As minhas / Outras filtra o diretório.",
  "changelog.entries.feed-cards-fit-phones-and-tablets.title":
    "Cartões do feed arrumados para telemóveis e tablets",
  "changelog.entries.feed-cards-fit-phones-and-tablets.body":
    "Conta comigo e Responder numa só linha, o Conectar vira ícone nas listas e a comunidade aparece só uma vez.",
  "changelog.entries.events-page-on-phones.title":
    "Página de eventos refeita para telemóveis e modo escuro",
  "changelog.entries.events-page-on-phones.body":
    "Os filtros abrem numa folha, tocar num dia do calendário mostra logo os eventos desse dia e os cartões mostram primeiro o essencial.",
  "changelog.entries.watch-the-app-install.title":
    "Acompanha a instalação da app",
  "changelog.entries.watch-the-app-install.body":
    "Depois de aceitares a instalação, um ecrã acompanha-a e podes continuar a navegar até um aviso dizer que está pronta.",
  "changelog.entries.quiz-win-badges.title":
    "Quem vence as noites de quiz oficiais ganha crachás",
  "changelog.entries.quiz-win-badges.body":
    "A nossa equipa associa crachás aos quizzes de um evento, e quem vence encontra-os na página de crachás.",
  "changelog.entries.pulse-live-tv-pairing.title":
    "Emparelha o ecrã grande com um código",
  "changelog.entries.pulse-live-tv-pairing.body":
    "Abre /play/tv em qualquer TV e escreve o código no comando; quem ajuda apresenta a partir do telemóvel.",
  "changelog.entries.pulse-live-studio-tools.title":
    "Cria quizzes mais depressa no estúdio",
  "changelog.entries.pulse-live-studio-tools.body":
    "Cola perguntas ou importa um CSV, experimenta uma ronda sozinha e imprime as folhas de quem apresenta e de respostas.",
  "changelog.entries.pulse-live-practice-and-teams.title":
    "Ensaia num lobby de treino",
  "changelog.entries.pulse-live-practice-and-teams.body":
    "Os jogos de treino não guardam resultados, as equipas têm tempo para conversar e um aquecimento pode abrir a noite.",
  "changelog.entries.pulse-live-giving-link.title":
    "Convida quem joga a contribuir no fim",
  "changelog.entries.pulse-live-giving-link.body":
    "Quando a comunidade do evento aceita donativos, o ecrã final leva toda a gente à página de contribuições.",
  "changelog.entries.pulse-live-steadier-nights.title":
    "Jogos ao vivo estáveis em Wi-Fi cheio",
  "changelog.entries.pulse-live-steadier-nights.body":
    "Os telemóveis voltam a ligar sozinhos depois de uma falha ou atualização, e cada recusa diz o motivo.",
  "changelog.entries.pulse-live-join-from-link.title":
    "Entra num jogo direto pelo link",
  "changelog.entries.pulse-live-join-from-link.body":
    "Sem sessão iniciada, o link mostra o nome e o estado do jogo, com um toque para entrar e jogar.",
  "changelog.entries.community-insights-load-again.title":
    "O painel da comunidade volta a abrir",
  "changelog.entries.community-insights-load-again.body":
    "As contagens de membros e as tendências semanais voltam a carregar para quem gere uma comunidade.",
  "changelog.entries.iphone-install-screenshots.title":
    "Os passos para instalar no iPhone têm capturas de ecrã",
  "changelog.entries.iphone-install-screenshots.body":
    "Cada passo mostra os ecrãs do Safari na tua língua, com o sítio onde tens de tocar assinalado.",
  "changelog.entries.back-keeps-your-place.title":
    "Voltar atrás guarda o teu sítio",
  "changelog.entries.back-keeps-your-place.body":
    "Ao voltares atrás, ficas onde deixaste a página, mesmo em listas longas que demoram a encher.",
  "changelog.entries.listing-page-skeleton.title":
    "Vê os anúncios a ganhar forma ao carregar",
  "changelog.entries.listing-page-skeleton.body":
    "Ao abrires um anúncio, vês o contorno da página enquanto carrega, e ele aparece com as fotografias todas prontas.",
  "changelog.entries.vj-default-cut.title": "Os ecrãs VJ cortam por defeito",
  "changelog.entries.vj-default-cut.body":
    "Um espetáculo novo troca de clip na hora, e os fades e outras transições ficam a um toque no comando.",
  "changelog.entries.community-composer-formatting.title":
    "Escreve publicações nas comunidades com formatação",
  "changelog.entries.community-composer-formatting.body":
    "O Pulse e a Discussão ganham a barra do fórum, um campo que cresce e pré-visualização, para textos longos se lerem bem.",
  "changelog.entries.quicker-app-install.title":
    "Instala a app diretamente a partir da página inicial",
  "changelog.entries.quicker-app-install.body":
    "No telemóvel, um toque abre o instalador do Android ou os passos para o teu browser, incluindo o Instagram.",
  "changelog.entries.community-badges.title":
    "As comunidades celebram as pessoas com crachás e presentes",
  "changelog.entries.community-badges.body":
    "As pessoas ganham crachás ao participar e usam um junto ao nome, e a equipa pode enviar presentes.",
  "changelog.entries.quick-exit-everywhere.title":
    "A saída rápida funciona em todas as páginas",
  "changelog.entries.quick-exit-everywhere.body":
    "Termina a sessão e limpa o que este dispositivo guardou, seja no feed, numa conversa ou num perfil.",
  "changelog.entries.community-ownership-offers.title":
    "A titularidade de uma comunidade passa por proposta",
  "changelog.entries.community-ownership-offers.body":
    "Quem recebe a proposta aceita ou recusa, e um indicador avisa quando há uma à espera.",
  "changelog.entries.invite-request-email-code.title":
    "Pedir um convite confirma primeiro o teu email",
  "changelog.entries.invite-request-email-code.body":
    "Introduzes um código enviado para o teu email antes de o pedido seguir para a nossa equipa.",
  "changelog.entries.private-members-stay-private.title":
    "Os perfis privados ficam fora da lista de membros e da pesquisa",
  "changelog.entries.private-members-stay-private.body":
    "Quem escolhe Só a rede aparece apenas às suas ligações diretas.",
  "changelog.entries.hide-profile-from-them.title":
    "Esconde o teu perfil de uma pessoa",
  "changelog.entries.hide-profile-from-them.body":
    "Escolhe Esconder o meu perfil em qualquer perfil e essa pessoa deixa de ver o teu.",
  "changelog.entries.security-privacy-hardening.title":
    "Mais proteção de segurança e privacidade",
  "changelog.entries.security-privacy-hardening.body":
    "Publicações e personas anónimas ficam anónimas, as fotos já não revelam quem as publicou, e entrar é mais seguro.",
  "changelog.entries.cultural-production-task-list.title":
    "Uma lista de tarefas mais clara na Produção Cultural",
  "changelog.entries.cultural-production-task-list.body":
    "As tarefas agrupam-se por estado com uma coluna de prazo própria, e o menu de estado abre por cima de todas as linhas.",
  "changelog.entries.cultural-production.title":
    "Produção cultural para a equipa que organiza os eventos do QueerPulse",
  "changelog.entries.cultural-production.body":
    "Ideias de eventos, uma lista de tarefas partilhada com responsáveis e prazos, e guias que se tornam as tarefas de um evento.",
  "changelog.entries.vj-custom-speed.title":
    "Escreve qualquer velocidade VJ, como 0,85x ou 1,15x",
  "changelog.entries.vj-custom-speed.body":
    "Debaixo das velocidades predefinidas do comando, um campo numérico põe o clip ao vivo entre 0,25x e 4x.",
  "changelog.entries.vj-fallback-transitions-cut.title":
    "Os ecrãs VJ cortam direto para o próximo clip quando uma transição não pode correr",
  "changelog.entries.vj-fallback-transitions-cut.body":
    "Zoom blur, glitch e luma fade no renderizador de reserva, ou um flash que o ecrã retém, passam a cortar a seco.",
  "changelog.entries.admin-console-redesign.title":
    "Todas as páginas de administração partilham agora um design calmo e compacto",
  "changelog.entries.admin-console-redesign.body":
    "Uma nova barra lateral, pesquisa de páginas com Cmd+K, uma lista de alertas real e os mesmos separadores, tabelas e avisos.",
  "changelog.entries.staff-leads-assignees.title":
    "A equipa pode pôr colegas como responsáveis por um contacto",
  "changelog.entries.staff-leads-assignees.body":
    "Cada contacto mostra quem o acompanha, a lista filtra os teus e o número em Contactos conta os teus ou sem responsável.",
  "changelog.entries.listing-draft-continue.title":
    "Os anúncios por acabar ficam à tua espera",
  "changelog.entries.listing-draft-continue.body":
    "Sair do formulário do negócio no telemóvel guarda tudo, e ao voltar tens um cartão Continuar no teu passo.",
  "changelog.entries.leads-list-and-add-lead-tidied.title":
    "Lista de contactos e formulário mais limpos",
  "changelog.entries.leads-list-and-add-lead-tidied.body":
    "As linhas mostram seguimentos em atraso e a última atividade, e Adicionar contacto agrupa os campos em secções.",
  "changelog.entries.lead-page-opens-to-read.title":
    "A página de um contacto abre como uma ficha para ler",
  "changelog.entries.lead-page-opens-to-read.body":
    "Os detalhes ficam num só cartão, o formulário só abre em Editar detalhes e Voltar aos contactos guarda os teus filtros.",
  "changelog.entries.lead-stage-moves-undo-cleanly.title":
    "Muda a fase de um contacto na lista e desfaz sem rasto",
  "changelog.entries.lead-stage-moves-undo-cleanly.body":
    "A mudança grava logo, e Desfazer anula-a durante 10 minutos sem deixar uma segunda linha no histórico do contacto.",
  "changelog.entries.vj-sequences.title": "Sequências VJ que tocam sozinhas",
  "changelog.entries.vj-sequences.body":
    "Alinha clips e cenas com a duração de cada passo, carrega em Tocar e deixa-as correr e repetir.",
  "changelog.entries.vj-simple-renderer.title":
    "Renderizador simples para os ecrãs VJ",
  "changelog.entries.vj-simple-renderer.body":
    "Um interruptor no comando passa todos os ecrãs para fades simples entre clips e de volta, sem recarregar.",
  "changelog.entries.vj-live-connections.title":
    "Vê e para os ecrãs e comandos VJ ativos",
  "changelog.entries.vj-live-connections.body":
    "A biblioteca VJ mostra cada ecrã e comando ligado, e Parar tudo desliga-os de uma vez.",
  "changelog.entries.vj-smooth-fades-and-pack-switch.title":
    "Fades VJ e trocas de pack suaves",
  "changelog.entries.vj-smooth-fades-and-pack-switch.body":
    "Os fades entre vídeos mantêm a fluidez total do ecrã, e a grelha do comando faz crossfade entre packs.",
  "changelog.entries.vj-ping-pong-no-flash.title":
    "Clips em ping-pong viram sem piscar",
  "changelog.entries.vj-ping-pong-no-flash.body":
    "Um vídeo em ping-pong segura o frame enquanto salta para trás, e a outra ponta já não pisca no ecrã.",
  "changelog.entries.bulk-actions-skip-unchanged-listings.title":
    "As ações em massa nas listagens só oferecem mudanças reais",
  "changelog.entries.bulk-actions-skip-unchanged-listings.body":
    "Publicar e Voltar a revisão desligam-se quando todas as listagens selecionadas já lá estão, e uma seleção mista diz quantas vão mudar.",
  "changelog.entries.vj-gifs-load-on-projector.title":
    "Os GIFs voltam a carregar no projetor VJ",
  "changelog.entries.vj-gifs-load-on-projector.body":
    "As regras de segurança do site impediam o ecrã de ler os GIFs guardados, e cada clipe GIF falhava.",
  "changelog.entries.vj-operator-role.title":
    "Dá acesso ao VJ à equipa sem a consola de admin",
  "changelog.entries.vj-operator-role.body":
    "A nova função Operação VJ abre a biblioteca de clips, o ecrã do projetor e o comando no telemóvel, e mais nada.",
  "changelog.entries.vj-clip-load-reasons.title":
    "Vê porque é que um clipe VJ não carrega no ecrã",
  "changelog.entries.vj-clip-load-reasons.body":
    "O comando diz-te o que tentar a seguir, e os GIFs que o descodificador recusa passam a tocar pelo navegador.",
  "changelog.entries.unpublish-pieces-from-the-desk.title":
    "Despublica peças a partir da mesa de edição",
  "changelog.entries.unpublish-pieces-from-the-desk.body":
    "Um só botão Despublicar no quadro ou no menu da linha, escolhes rascunho ou análise ao confirmar, e há Desfazer.",
  "changelog.entries.vj-effects-engine.title":
    "Os ecrãs VJ ganham um motor de efeitos ao vivo",
  "changelog.entries.vj-effects-engine.body":
    "34 efeitos, cortes no tempo da batida, uma camada de mistura e um limite de flashes que protege cada ecrã",
  "changelog.entries.vj-playable-remote.title":
    "O comando VJ toca-se como um instrumento",
  "changelog.entries.vj-playable-remote.body":
    "Pads de efeitos, tap tempo, teclado e MIDI, e a batida lida pelo microfone do ecrã",
  "changelog.entries.vj-scenes-and-set-lists.title":
    "Guarda looks VJ como cenas e toca-as em alinhamentos",
  "changelog.entries.vj-scenes-and-set-lists.body":
    "Chama um look num toque, avança pelo alinhamento e mostra o cartão do evento ligado com o QR",
  "changelog.entries.persona-type-change.title":
    "Muda o tipo de uma persona e mantém tudo o que lá está",
  "changelog.entries.persona-type-change.body":
    "Muda uma persona para outro tipo do mesmo grupo. O identificador, os seguidores, os créditos e as publicações ficam, e as secções que o novo tipo não usa ficam escondidas até voltares atrás.",
  "changelog.entries.admin-vj-screen-and-remote.title":
    "Controla os visuais dos sets de DJ a partir do telemóvel",
  "changelog.entries.admin-vj-screen-and-remote.body":
    "Clips e GIFs ficam em packs, mudam com fade ou corte num ecrã de projetor e continuam sem wifi",
  "changelog.entries.staff-leads-directory.title":
    "A equipa mantém uma lista partilhada das pessoas que contacta",
  "changelog.entries.staff-leads-directory.body":
    "Cada contacto guarda os links, notas com data, uma fase e uma data de seguimento, e a persona quando a pessoa entra.",
  "changelog.entries.lyric-timing-keeps-page-scrolling.title":
    "Fecha Marcar os tempos da letra e a página volta a deslizar",
  "changelog.entries.lyric-timing-keeps-page-scrolling.body":
    "Alternar entre Marcar a ouvir e Colar LRC deixava a página presa até a recarregares.",
  "changelog.entries.studio-track-rows-open-smoothly.title":
    "Abre um lançamento em Os teus números e as faixas deslizam",
  "changelog.entries.studio-track-rows-open-smoothly.body":
    "Todas as faixas abrem e fecham juntas num só movimento suave, com a seta a rodar ao mesmo ritmo.",
  "changelog.entries.business-event-public-address.title":
    "Organiza um evento pelo teu negócio e a morada fica preenchida",
  "changelog.entries.business-event-public-address.body":
    "A morada pública do negócio aparece a toda a gente na página do evento, sem precisar de confirmar presença.",
  "changelog.entries.persona-wall-curation.title":
    "Vê no topo do diretório de pessoas as personas escolhidas pela nossa equipa",
  "changelog.entries.persona-wall-curation.body":
    "A nossa equipa escolhe as primeiras caras, e as restantes entram por recomendações, seguidores, novidade ou mistura diária.",
  "changelog.entries.persona-following-grid.title":
    "Vê as personas que segues em cartões de retrato",
  "changelog.entries.persona-following-grid.body":
    "Cada cartão diz desde quando segues, e deixar de seguir mantém o cartão no lugar para poderes desfazer.",
  "changelog.entries.persona-directory-credits.title":
    "Explora as personas num diretório renovado",
  "changelog.entries.persona-directory-credits.body":
    "Os cartões mostram com quem cada persona foi creditada, e a faixa Feito em conjunto reúne trabalhos recentes.",
  "changelog.entries.profile-theme-removed.title":
    "O tema do perfil saiu das Definições",
  "changelog.entries.profile-theme-removed.body":
    "O seletor de bandeira para a capa nunca apareceu no teu perfil público, por isso tirámo-lo das Definições.",
  "changelog.entries.footer-evenly-balanced.title": "O rodapé fica equilibrado",
  "changelog.entries.footer-evenly-balanced.body":
    "As colunas de links espalham-se ao lado da marca e o seletor de língua fica em frente ao copyright.",
  "changelog.entries.browse-pages-share-members-layout.title":
    "Personas, comunidades, voluntariado e casas seguem os Membros",
  "changelog.entries.browse-pages-share-members-layout.body":
    "Cada uma abre agora com o cabeçalho dos Membros e filtra na mesma barra lateral, numa folha no telemóvel.",
  "changelog.entries.housing-dark-badges-pt-counts.title":
    "As etiquetas das casas aparecem no modo escuro",
  "changelog.entries.housing-dark-badges-pt-counts.body":
    "O tipo de anúncio lê-se nos cartões escuros, a lista do mapa encaixa em baixo e as contagens seguem a tua língua.",
  "changelog.entries.directory-fits-phones.title":
    "O diretório de negócios cabe no telemóvel",
  "changelog.entries.directory-fits-phones.body":
    "Uma barra de ferramentas arrumada, a contagem ao lado de Usar a minha localização e o primeiro sítio logo no primeiro ecrã.",
  "changelog.entries.events-page-fits-phones.title":
    "A página Eventos cabe no telemóvel",
  "changelog.entries.events-page-fits-phones.body":
    "Cartões, separadores e calendário ficam compactos em ecrãs pequenos, e o Explorar mostra uns cinco eventos de cada vez.",
  "changelog.entries.host-event-choice-modal.title":
    "Escolhe como começar a organizar um evento",
  "changelog.entries.host-event-choice-modal.body":
    "Organizar um evento, na página Eventos, pergunta agora se queres o guia para organizar ou o formulário do evento.",
  "changelog.entries.team-rows-fit-a-phone.title":
    "As linhas da equipa cabem no telemóvel",
  "changelog.entries.team-rows-fit-a-phone.body":
    "Num ecrã estreito, as setas de ordem ficam ao lado do nome e Editar função e Remover da equipa partilham uma linha.",
  "changelog.entries.add-a-month-of-events.title":
    "Adiciona um mês de eventos de uma vez",
  "changelog.entries.add-a-month-of-events.body":
    "Quem organiza com acesso antecipado escolhe datas num calendário e publica um evento por data a partir de um evento seu.",
  "changelog.entries.past-events-sit-at-their-date.title":
    "Eventos passados ficam na sua data no feed",
  "changelog.entries.past-events-sit-at-their-date.body":
    "Um evento publicado depois de acontecer fica agora no feed na data em que aconteceu.",
  "changelog.entries.local-directory-filters-sidebar.title":
    "Filtros do diretório local numa barra lateral",
  "changelog.entries.local-directory-filters-sidebar.body":
    "Como em Membros, os filtros ficam em secções ao lado dos lugares, e a lista, o mapa e as lojas começam mais acima.",
  "changelog.entries.chat-composer-above-iphone-keyboard.title":
    "Caixa de mensagem acima do teclado do iPhone",
  "changelog.entries.chat-composer-above-iphone-keyboard.body":
    "No iOS 26 a conversa ajusta-se ao ecrã visível, vês o que escreves e já não fica uma faixa vazia em baixo.",
  "changelog.entries.read-ticks-on-every-message.title":
    "Vistos em todas as mensagens",
  "changelog.entries.read-ticks-on-every-message.body":
    "Quando alguém lê várias mensagens seguidas, cada uma que enviaste mostra agora os vistos.",
  "changelog.entries.photo-uploads-say-to-wait.title":
    "Os carregamentos de fotos pedem para esperar",
  "changelog.entries.photo-uploads-say-to-wait.body":
    "Enquanto uma foto carrega, avisamos que pode demorar até um minuto, para ninguém a adicionar duas vezes.",
  "changelog.entries.admin-member-drawer-see-profile.title":
    "As administradoras abrem o perfil de uma pessoa a partir do painel",
  "changelog.entries.admin-member-drawer-see-profile.body":
    "Um botão Ver perfil está logo no início do rodapé do painel e vai direto à página dessa pessoa.",
  "changelog.entries.persona-long-names-fit.title":
    "Os nomes longos de persona cabem no primeiro ecrã",
  "changelog.entries.persona-long-names-fit.body":
    "As páginas em estilo cartaz encolhem um nome longo para duas ou três linhas, e os botões ficam à vista.",
  "changelog.entries.studio-playlist-save-waits-for-a-change.title":
    "Guardar os detalhes da playlist espera por uma alteração",
  "changelog.entries.studio-playlist-save-waits-for-a-change.body":
    "Guardar detalhes fica desativado até mudares o nome, a descrição ou como aparece.",
  "changelog.entries.studio-top-listeners-on-by-default.title":
    "Quem mais ouve aparece por defeito",
  "changelog.entries.studio-top-listeners-on-by-default.body":
    "Quem ouves vê-te entre quem mais o ouve com a tua conta, e podes desligar isso na página de cada artista.",
  "changelog.entries.studio-new-album-opens-at-top.title":
    "Abrir outro álbum começa no topo",
  "changelog.entries.studio-new-album-opens-at-top.body":
    "Escolher um lançamento em Mais de, num álbum ou artista, leva-te agora direto à capa.",
  "changelog.entries.studio-long-titles-fit.title":
    "Os títulos longos de lançamentos cabem no Studio",
  "changelog.entries.studio-long-titles-fit.body":
    "Álbuns, singles e faixas com um título muito longo encolhem para três linhas, e a capa e o Play ficam à vista.",
  "changelog.entries.chat-photos-swipe-smoothly.title":
    "As fotos no chat deslizam suavemente quando passas o dedo",
  "changelog.entries.chat-photos-swipe-smoothly.body":
    "A foto seguinte entra ao lado da que estás a arrastar, e basta um gesto rápido para avançar.",
  "changelog.entries.more-menu-icon-grid.title":
    "O menu Mais no telemóvel está mais calmo e com as cores da marca",
  "changelog.entries.more-menu-icon-grid.body":
    "Comunidades e negócios locais abrem em cartões coral e ameixa, e as restantes páginas ficam numa lista tranquila.",
  "changelog.entries.gigs-editor-redo.title":
    "Gere os teus concertos numa secção renovada do editor de persona",
  "changelog.entries.gigs-editor-redo.body":
    "Cada concerto mostra data, local, hora de abertura e estado, e o formulário traz cartaz, link de bilhetes e pré-visualização.",
  "changelog.entries.directory-partners.title":
    "Vê os negócios parceiros no topo do diretório",
  "changelog.entries.directory-partners.body":
    "Admins escolhem até 12 negócios parceiros, com uma nota opcional, mostrados numa fila acima dos resultados do diretório.",
  "changelog.entries.listing-editor-tabs-under-top-bar.title":
    "Os separadores do editor de espaços ficam presos à barra de topo no telemóvel",
  "changelog.entries.listing-editor-tabs-under-top-bar.body":
    "Ficam logo abaixo da barra e sobem com ela quando fazes scroll, e o formulário já não aparece por cima.",
  "changelog.entries.poster-persona-banners.title":
    "Mostra o teu banner nas páginas de persona Cartaz",
  "changelog.entries.poster-persona-banners.body":
    "Agora ocupa toda a largura no topo da página, e a opção Borda do banner também funciona aí.",
  "changelog.entries.chat-reaches-screen-edge.title":
    "As conversas no iPhone chegam ao fundo do ecrã",
  "changelog.entries.chat-reaches-screen-edge.body":
    "A app instalada perde a faixa vazia que ficava por baixo da caixa de mensagem.",
  "changelog.entries.musician-page-name-higher.title":
    "As páginas de músico põem o nome mais acima",
  "changelog.entries.musician-page-name-higher.body":
    "O nome passa a ficar sobre a foto de capa, e as etiquetas Música e Artista da fundação ficam na mesma linha.",
  "changelog.entries.persona-studio-music-chapters.title":
    "Carrega lançamentos a partir dos capítulos da tua persona",
  "changelog.entries.persona-studio-music-chapters.body":
    "A Discografia e os Mixes passam a ligar ao carregamento no Studio, ou deixam-te pedir acesso ao Studio no editor.",
  "changelog.entries.business-team-members.title":
    "Junta membros à equipa do teu negócio",
  "changelog.entries.business-team-members.body":
    "Um negócio pode convidar as suas conexões para a equipa, e elas aparecem na página dele quando aceitarem.",
  "changelog.entries.compact-voucher-roster.title":
    "Mantém curtas as listas longas de votos de confiança nos perfis",
  "changelog.entries.compact-voucher-roster.body":
    "Primeiro aparecem alguns rostos e nomes, e a lista completa abre por baixo da linha.",
  "changelog.entries.studio-tiled-layout.title":
    "As páginas do Studio ficam em blocos separados no computador",
  "changelog.entries.studio-tiled-layout.body":
    "A barra lateral, a página e o painel A tocar agora são blocos arredondados com um espaço entre eles.",
  "changelog.entries.studio-your-profile.title":
    "Abre o teu perfil do Studio a partir do menu da conta",
  "changelog.entries.studio-your-profile.body":
    "As tuas playlists, artistas mais ouvidos, artistas que segues e ouvidos recentes estão numa só página privada.",
  "changelog.entries.send-welcome-email-from-approvals.title":
    "Envia o email de boas-vindas a partir da fila de aprovações",
  "changelog.entries.send-welcome-email-from-approvals.body":
    "Quem revê envia o email do convite num clique a partir do pedido aprovado, em inglês ou português.",
  "changelog.entries.bulk-refresh-and-revoke-invites.title":
    "Renova ou revoga vários convites de uma vez",
  "changelog.entries.bulk-refresh-and-revoke-invites.body":
    "Quem administra escolhe convites para renovar ou revogar em conjunto, ou reativa todos os expirados de uma vez.",
  "changelog.entries.coverless-personas-skip-the-banner.title":
    "Páginas de persona sem banner abrem no nome",
  "changelog.entries.coverless-personas-skip-the-banner.body":
    "A faixa vazia às riscas desapareceu: o avatar e o nome ficam logo abaixo da navegação até juntares uma capa.",
  "changelog.entries.profile-activity-timeline.title":
    "Lê a atividade recente de um perfil numa linha do tempo",
  "changelog.entries.profile-activity-timeline.body":
    "Os momentos ficam agrupados por semana com a altura de cada um, e uma persona republicada aparece só uma vez.",
  "changelog.entries.studio-track-byline-links.title":
    "Salta de uma faixa para o álbum ou artista",
  "changelog.entries.studio-track-byline-links.body":
    "Toca no nome do artista ou do álbum por baixo do título da faixa e a página desliza até lá, capa incluída.",
  "changelog.entries.studio-sliders-easier-to-grab.title":
    "Arrasta os controlos do leitor do Studio com mais facilidade",
  "changelog.entries.studio-sliders-easier-to-grab.body":
    "As pegas são maiores, as bandas do equalizador são mais longas e a transição e o equalizador têm agora o mesmo aspeto.",
  "changelog.entries.member-growth-shows-real-total.title":
    "O crescimento mostra o total real de pessoas",
  "changelog.entries.member-growth-shows-real-total.body":
    "O gráfico de admin mostra agora o total de pessoas semana a semana e a etiqueta do Orgulho que sobrou desapareceu.",
  "changelog.entries.event-map-pins-your-address.title":
    "O mapa do evento marca a morada quando confirmas",
  "changelog.entries.event-map-pins-your-address.body":
    "Quando confirmas presença, o Como chegar marca a morada exata no mapa, para veres a porta antes de saíres.",
  "changelog.entries.feature-usage-reach-over-time.title":
    "Vê o alcance dia a dia na utilização de funcionalidades",
  "changelog.entries.feature-usage-reach-over-time.body":
    "Cada funcionalidade mostra barras diárias face ao período anterior, com as datas, e abre num gráfico completo.",
  "changelog.entries.member-growth-range-and-hover.title":
    "Escolhe o período no gráfico de crescimento",
  "changelog.entries.member-growth-range-and-hover.body":
    "Muda entre 4 semanas e um ano inteiro e passa o rato em qualquer ponto da linha para ler essa semana.",
  "changelog.entries.crisp-app-bar-on-iphone.title":
    "Os ícones da barra de cima ficam nítidos no iPhone",
  "changelog.entries.crisp-app-bar-on-iphone.body":
    "Os ícones e contadores de não lidas da barra de cima ficam nítidos no iPhone, agora que a barra é sólida como a de baixo.",
  "changelog.entries.trust-network-ties-in-full-colour.title":
    "Ligações da rede de confiança com cor plena",
  "changelog.entries.trust-network-ties-in-full-colour.body":
    "Votos de confiança mútuos, convites e votos retirados têm agora as cores da legenda e os anéis leem-se num relance.",
  "changelog.entries.studio-account-menu-clears-the-player.title":
    "O Sair já não fica tapado pelo leitor de música",
  "changelog.entries.studio-account-menu-clears-the-player.body":
    "O menu da conta no Studio acaba agora acima da barra do leitor, por isso as últimas linhas estão sempre à mão.",
  "changelog.entries.studio-resume-where-you-left-off.title":
    "Retoma o Studio onde ficaste",
  "changelog.entries.studio-resume-where-you-left-off.body":
    "Liga Retomar e a tua fila volta depois de fechares o separador, com Tocado recentemente neste dispositivo.",
  "changelog.entries.staff-pdf-page-tool.title":
    "Uma ferramenta de páginas de PDF para a equipa",
  "changelog.entries.staff-pdf-page-tool.body":
    "A equipa pode remover, rodar, reordenar, juntar e dividir páginas de PDF no navegador, e os ficheiros ficam no dispositivo.",
  "changelog.entries.listing-menu-subsections.title":
    "Os menus ganham subsecções, com preços ao copo e à garrafa",
  "changelog.entries.listing-menu-subsections.body":
    "Põe Tinto, Branco e Rosé dentro de Vinhos, e cada vinho pode ter um preço ao copo e outro à garrafa.",
  "changelog.entries.directory-menu-peek.title":
    "O menu de um anúncio mostra só um avanço e abre a pedido",
  "changelog.entries.directory-menu-peek.body":
    "A secção do menu começa recolhida nos primeiros itens e abre com um clique; os atalhos já não cortam ao passar o rato.",
  "changelog.entries.listing-view-as-visitor.title":
    "Vê um anúncio como um visitante o vê",
  "changelog.entries.listing-view-as-visitor.body":
    "Moderadores e proprietários pré-visualizam a página do anúncio sem os controlos de moderação, de admin ou de proprietário.",
  "changelog.entries.listing-photo-reposition.title":
    "Reposiciona as fotos na página do teu anúncio",
  "changelog.entries.listing-photo-reposition.body":
    "Se geres um anúncio, podes arrastar e aproximar cada foto da galeria na própria página e ver como fica no telemóvel.",
  "changelog.entries.listing-public-questions-removed.title":
    "As perguntas públicas nos anúncios deixaram de existir",
  "changelog.entries.listing-public-questions-removed.body":
    "As páginas dos anúncios já não têm uma secção de perguntas públicas. Usa Enviar mensagem a este negócio para falares diretamente com quem gere.",
  "changelog.entries.calendar-location-is-the-street-address.title":
    "As entradas de calendário usam agora a morada",
  "changelog.entries.calendar-location-is-the-street-address.body":
    "Quem vai e quem organiza recebe a morada exata, e o Google, a Apple e o Outlook mostram o evento no mapa.",
  "changelog.entries.listing-whats-here-rows.title":
    "As páginas dos anúncios agrupam “O que há aqui” em linhas",
  "changelog.entries.listing-whats-here-rows.body":
    "Cada grupo mostra um ícone e o nome ao lado das suas etiquetas, e até uma lista longa fica compacta.",
  "changelog.entries.studio-artist-spotlight.title":
    "Conhece as novas secções Artista do mês e Novas estrelas no Studio",
  "changelog.entries.studio-artist-spotlight.body":
    "A gestão musical passa a organizar toda a página inicial do Studio no admin, incluindo as duas secções novas.",
  "changelog.entries.music-manager-producer.title":
    "Organiza eventos de música do QueerPulse com uma nova função",
  "changelog.entries.music-manager-producer.body":
    "A gestão musical marca artistas do Studio, gere a lista de pessoas e a entrada, e Música passa a ser uma família de eventos.",
  "changelog.entries.now-playing-no-side-scroll.title":
    "A coluna A tocar agora já não desliza para o lado",
  "changelog.entries.now-playing-no-side-scroll.body":
    "A etiqueta Mais ações no painel lateral do Studio deixou de fazer a coluna deslizar para os lados.",
  "changelog.entries.notifications-show-their-text.title":
    "As notificações mostram sempre o texto",
  "changelog.entries.notifications-show-their-text.body":
    "As linhas do sino e da página de notificações já não aparecem em branco enquanto o teu idioma ainda está a carregar.",
  "changelog.entries.bandcamp-artist-links.title":
    "Os links do Bandcamp abrem a página da pessoa artista",
  "changelog.entries.bandcamp-artist-links.body":
    "Um nome do Bandcamp num perfil passa a levar a nome.bandcamp.com, onde a música está mesmo.",
  "changelog.entries.studio-buy-music.title":
    "Compra música diretamente a artistas do Studio",
  "changelog.entries.studio-buy-music.body":
    "Pagas diretamente à pessoa artista, que confirma, e depois descarregas e podes aparecer no mural Com o apoio de.",
  "changelog.entries.menu-currency.title": "Moeda para o teu menu todo",
  "changelog.entries.menu-currency.body":
    "Escolhe uma moeda para o teu menu todo, no topo do editor. Cada campo de preço aceita um número e mostra a tua moeda ao lado, e a tua página mostra os valores nessa moeda.",
  "changelog.entries.studio-gapless-badge.title":
    "Vê quando um lançamento toca sem pausas",
  "changelog.entries.studio-gapless-badge.body":
    "Um pequeno ícone junto ao título explica porque é que a transição fica em pausa entre as faixas desse lançamento",
  "changelog.entries.studio-shelves-console.title":
    "Cura as prateleiras do Studio com as capas à frente",
  "changelog.entries.studio-shelves-console.body":
    "O destaque é agora um cartão grande, as prateleiras mostram capas e a escolha lista primeiro os lançamentos novos",
  "changelog.entries.studio-landing-v2.title":
    "Ouve artistas do Studio antes de entrares",
  "changelog.entries.studio-landing-v2.body":
    "A página do Studio toca faixas dos seus artistas, convence quem faz música e deixa pedir acesso.",
  "changelog.entries.studio-several-genres.title":
    "Escolhe vários géneros para um lançamento",
  "changelog.entries.studio-several-genres.body":
    "Álbuns, EPs e singles podem ter até cinco géneros, e o primeiro fica em destaque.",
  "changelog.entries.studio-daylight-light-mode.title":
    "O Studio ganha um novo modo claro",
  "changelog.entries.studio-daylight-light-mode.body":
    "Páginas brancas, cinzentos suaves e um só coral para ouvir e gostar, com o topo de cada lançamento tingido pela capa.",
  "changelog.entries.large-photos-upload.title":
    "Carrega fotos grandes do telemóvel sem erro",
  "changelog.entries.large-photos-upload.body":
    "As fotos grandes do telemóvel são reduzidas antes do envio e ficam tão nítidas como antes na plataforma.",
  "changelog.entries.library-folders-open-smoothly.title":
    "Abre e fecha pastas da Biblioteca com suavidade",
  "changelog.entries.library-folders-open-smoothly.body":
    "Os cartões de uma pasta entram e recolhem com calma, e tudo o que está por baixo desliza sem saltos.",
  "changelog.entries.studio-liked-genre-filter.title":
    "Filtra as tuas músicas de que gostas por género",
  "changelog.entries.studio-liked-genre-filter.body":
    "Por cima das músicas de que gostas há um botão por género, com quantas tens de cada um, e um toque mostra só esse género.",
  "changelog.entries.studio-welcome-once-per-account.title":
    "A boas-vindas do Studio aparece uma vez por conta",
  "changelog.entries.studio-welcome-once-per-account.body":
    "Acabas as boas-vindas uma vez e todos os teus dispositivos saltam-nas e guardam as tuas escolhas de género e humor.",
  "changelog.entries.studio-sidebar-covers.title":
    "Capas na barra lateral aberta do Studio",
  "changelog.entries.studio-sidebar-covers.body":
    "Com a barra lateral aberta, cada playlist, álbum e programa aparece ao lado da sua capa e reconheces cada uma num relance.",
  "changelog.entries.studio-menus-stay-below-header.title":
    "Os menus do Studio já não tapam a barra de cima",
  "changelog.entries.studio-menus-stay-below-header.body":
    'Um menu "..." fecha quando o botão dele passa por baixo da barra de cima, e a pesquisa fica sempre à vista.',
  "changelog.entries.studio-folded-sidebar.title":
    "Uma barra lateral recolhida mais limpa no Studio",
  "changelog.entries.studio-folded-sidebar.body":
    "Cada ícone e capa alinha numa só coluna ao centro, e a página onde estás acende num quadrado suave.",
  "changelog.entries.toasts-paper-slip.title":
    "Um novo visual para as mensagens de confirmação",
  "changelog.entries.toasts-paper-slip.body":
    "Um sinal de estado que se desenha sozinho, espaço para uma linha de contexto e várias juntam-se numa pilha.",
  "changelog.entries.studio-hero-fits-now-playing.title":
    "As páginas do Studio cabem ao lado de A tocar agora",
  "changelog.entries.studio-hero-fits-now-playing.body":
    "Com A tocar agora aberto, os botões passam a ícones para caberem numa linha e a cor da capa estende-se por baixo do painel.",
  "changelog.entries.studio-like-albums.title":
    "Dá gosto a álbuns, podcasts e playlists",
  "changelog.entries.studio-like-albums.body":
    "Álbuns, podcasts e playlists ganham um coração no lugar de Guardar, e o que gostas fica junto às tuas playlists.",
  "changelog.entries.badge-drawer-layout.title":
    "Uma folha de detalhe do emblema mais arrumada",
  "changelog.entries.badge-drawer-layout.body":
    "Espaço uniforme entre secções, uma faixa de dados mais limpa e um interruptor de perfil legível no telemóvel.",
  "changelog.entries.persona-open-studio-page.title":
    "Da persona para a sua página no Studio",
  "changelog.entries.persona-open-studio-page.body":
    "As personas de artista têm agora um botão Abrir página no Studio para quem tem acesso ao Studio.",
  "changelog.entries.studio-view-as-visitor.title":
    "Vê a tua página do Studio como um visitante",
  "changelog.entries.studio-view-as-visitor.body":
    "Os artistas podem pré-visualizar a sua página do Studio sem as ferramentas de dono e voltar à edição.",
  "changelog.entries.studio-link-previews.title":
    "Os links do Studio mostram pré-visualização quando os partilhas",
  "changelog.entries.studio-link-previews.body":
    "Um link do Studio enviado no WhatsApp, Instagram ou iMessage mostra o título, a descrição e uma imagem do Studio.",
  "changelog.entries.studio-now-playing-panel.title":
    "Painel A tocar agora no Studio",
  "changelog.entries.studio-now-playing-panel.body":
    "Quem faz cada faixa aparece ao lado de qualquer página do Studio, com a bio, Seguir, eventos e links de apoio.",
  "changelog.entries.studio-your-listening.title":
    "O que ouves, contagem de audições e apoiantes no Studio",
  "changelog.entries.studio-your-listening.body":
    "Audições anónimas para quem faz a música, os teus artistas de topo, um histórico para pausar ou limpar e apoio opcional.",
  "changelog.entries.audience-landing-pages.title":
    "Páginas para negócios, comunidades, artistas e profissionais",
  "changelog.entries.audience-landing-pages.body":
    "Quatro páginas novas mostram a cada grupo o que o QueerPulse lhes oferece, com listagens, eventos e páginas de persona de exemplo.",
  "changelog.entries.studio-dashboard-extras.title":
    "Crescimento, playlists e marcos no teu painel do Studio",
  "changelog.entries.studio-dashboard-extras.body":
    "Vê as pessoas novas por semana, as playlists públicas com as tuas faixas, uma lista por lançamento e marcos para partilhar.",
  "changelog.entries.studio-landing-page.title":
    "Nova página de entrada do Studio com ecrãs reais",
  "changelog.entries.studio-landing-page.body":
    "Quem visita vê o Studio em capturas, como se compara às grandes apps de streaming e como pedir um convite.",
  "changelog.entries.studio-playlist-folders.title":
    "Arruma as tuas playlists em pastas",
  "changelog.entries.studio-playlist-folders.body":
    "Junta playlists em pastas na tua biblioteca e na barra lateral, e só tu vês como as arrumas.",
  "changelog.entries.studio-artist-banner-hero.title":
    "Dá uma foto larga à tua página no Studio",
  "changelog.entries.studio-artist-banner-hero.body":
    "Põe uma foto de capa na tua página de artista e escolhe o layout de ponta a ponta ou o teu avatar sobre a foto.",
  "changelog.entries.studio-select-many-tracks.title":
    "Escolhe várias faixas de uma vez",
  "changelog.entries.studio-select-many-tracks.body":
    "Mantém premido ou marca as linhas e põe na fila, guarda ou tira o lote todo na barra que aparece.",
  "changelog.entries.studio-menus-everywhere.title":
    "Clique direito ou toque longo em tudo no Studio",
  "changelog.entries.studio-menus-everywhere.body":
    "Cartões, linhas e playlists abrem o mesmo menu de ações, e ele fica aberto quando levantas o dedo.",
  "changelog.entries.studio-one-button-look.title":
    "Um só estilo de botão em todo o Studio",
  "changelog.entries.studio-one-button-look.body":
    "Os botões do Studio têm agora um só aspeto, com mais contraste e uma área de toque inteira no telemóvel.",
  "changelog.entries.studio-calmer-now-playing.title":
    "Um ecrã A tocar mais calmo",
  "changelog.entries.studio-calmer-now-playing.body":
    "Capa e controlos cabem em qualquer ecrã, deslizar salta sem piscar e o Mais abre como folha no telemóvel.",
  "changelog.entries.studio-single-key-shortcuts-switch.title":
    "Desliga os atalhos de uma só tecla",
  "changelog.entries.studio-single-key-shortcuts-switch.body":
    "Um novo interruptor nas Definições desliga os atalhos de letras do leitor do Studio se te atrapalharem.",
  "changelog.entries.toasts-clear-the-notch.title":
    "As notificações ficam abaixo do entalhe do iPhone",
  "changelog.entries.toasts-clear-the-notch.body":
    "Na app instalada no iPhone, as notificações aparecem agora abaixo da barra de estado, nítidas e legíveis.",
  "changelog.entries.rsvp-connection-invites.title":
    "Leva conexões a um evento, cada uma com o seu convite",
  "changelog.entries.rsvp-connection-invites.body":
    "Escolhe conexões na tua confirmação. Cada pessoa aceita com os seus dados e, em eventos só por convite, quem organiza aprova.",
  "changelog.entries.trust-network-filters-redesigned.title":
    "Filtros da rede de confiança mais claros",
  "changelog.entries.trust-network-filters-redesigned.body":
    "Estado e tipo de conexão são chips com cor, e as datas têm atalhos como os últimos 3 meses.",
  "changelog.entries.studio-genre-mood-tiles.title":
    "Explora géneros e ambientes do Studio em mosaicos de cor",
  "changelog.entries.studio-genre-mood-tiles.body":
    "Cada género e ambiente tem a sua cor, um desenho próprio e a capa do lançamento mais recente.",
  "changelog.entries.studio-rail-exit.title":
    "Sai do Studio pelo fundo da barra lateral",
  "changelog.entries.studio-rail-exit.body":
    "Uma linha Voltar ao QueerPulse fica no fundo da barra, e o logótipo passa a abrir o início do Studio.",
  "changelog.entries.cleaner-playlist-owner-view.title":
    "Gere as tuas playlists numa página mais limpa",
  "changelog.entries.cleaner-playlist-owner-view.body":
    "Apagar e Sair ficam à parte a vermelho num menu calmo, e no computador os botões de cada faixa só surgem ao passar o rato.",
  "changelog.entries.studio-open-call-story.title":
    "Uma story da chamada aberta do Studio no Marketing do admin",
  "changelog.entries.studio-open-call-story.body":
    "Os admins podem descarregar uma story de Instagram, em inglês e português, a convidar artistas e DJs queer de Lisboa a juntar a sua música ao Studio.",
  "changelog.entries.playlist-invite-refusal-reasons.title":
    "Um convite recusado para uma playlist já diz porquê",
  "changelog.entries.playlist-invite-refusal-reasons.body":
    "Ao convidar quem edita, vês porque é que cada pessoa não pode entrar, como ainda não ter acesso ao Studio.",
  "changelog.entries.studio-seek-bar.title":
    "Percorre as faixas do Studio com uma barra de progresso mais suave",
  "changelog.entries.studio-seek-bar.body":
    "Ao passar o rato vês para onde saltas, arrastar só salta ao largar, e um toque na duração mostra o que falta.",
  "changelog.entries.rsvp-guest-stepper.title":
    "Escolhe quantas pessoas trazes com botões de mais e menos",
  "changelog.entries.rsvp-guest-stepper.body":
    "Ícones mostram o teu grupo num relance, e tudo cabe numa linha no telemóvel, seja qual for o tamanho.",
  "changelog.entries.team-portrait-cards.title":
    "Conhece a equipa mostra cada membro num cartão com retrato",
  "changelog.entries.team-portrait-cards.body":
    "Foto maior sobre uma faixa colorida, o @handle, a função numa etiqueta coral e quatro cartões por linha no computador.",
  "changelog.entries.team-shows-persona-owner.title":
    "As equipas dos negócios mostram quem está por trás de cada persona",
  "changelog.entries.team-shows-persona-owner.body":
    'Uma persona ligada chamada só "Poesia" ou "Programação" mostra agora o nome e as iniciais de quem a tem.',
  "changelog.entries.studio-headers-fit.title":
    "Os cabeçalhos do Studio voltam a caber",
  "changelog.entries.studio-headers-fit.body":
    "Nos álbuns e playlists, os botões de ouvir ficam numa só linha em tablets, e o logótipo QueerPulse já não tem espaço a meio.",
  "changelog.entries.studio-keeps-playing-when-locked.title":
    "O Studio continua a tocar com o Android bloqueado",
  "changelog.entries.studio-keeps-playing-when-locked.body":
    "Mudar de música com o ecrã desligado parava tudo poucos segundos depois de começar a faixa seguinte.",
  "changelog.entries.studio-listening-sidebar.title":
    "A barra lateral do Studio é para ouvir",
  "changelog.entries.studio-listening-sidebar.body":
    "As tuas playlists estão na barra lateral, e as ferramentas de criação passaram para o menu do teu perfil.",
  "changelog.entries.studio-play-without-gaps.title":
    "Os lançamentos podem tocar sem pausas",
  "changelog.entries.studio-play-without-gaps.body":
    "A transição junta agora as faixas de um álbum com volume estável, e álbuns ao vivo e mixes marcados seguem direto.",
  "changelog.entries.studio-waveform-shows-loud-songs.title":
    "As músicas altas ganham uma onda a sério no Studio",
  "changelog.entries.studio-waveform-shows-loud-songs.body":
    "A onda segue a energia de cada momento da música, por isso as faixas masterizadas mostram as partes calmas e intensas.",
  "changelog.entries.nav-closes-on-page-change.title":
    "Os menus do telemóvel fecham quando mudas de página",
  "changelog.entries.nav-closes-on-page-change.body":
    "Com o menu Você ou Mais aberto, toca num separador ou no sino e o menu fecha ao abrir a nova página.",
  "changelog.entries.community-giving.title":
    "As comunidades ganham um separador Apoiar",
  "changelog.entries.community-giving.body":
    "Quem gere a comunidade lista links de donativos, números MB WAY e IBANs, e qualquer pessoa os abre ou copia num toque.",
  "changelog.entries.mobile-profile-trust.title":
    "Perfis no telemóvel mostram quem deu voto de confiança e quem conheces em comum",
  "changelog.entries.mobile-profile-trust.body":
    "Por baixo da bio vês agora as caras e os nomes de cada voto de confiança e as vossas conexões em comum.",
  "changelog.entries.studio-safety-moderation.title":
    "O Studio ganha avisos de conteúdo e reivindicações de direitos",
  "changelog.entries.studio-safety-moderation.body":
    "As faixas podem levar um aviso que pergunta antes de tocar, e a nossa equipa analisa cada reivindicação de direitos.",
  "changelog.entries.community-volunteering-tab.title":
    "Encontra funções de voluntariado em cada comunidade",
  "changelog.entries.community-volunteering-tab.body":
    "O separador Voluntariado mostra as funções abertas de uma comunidade, e quem a gere pode publicar uma ali.",
  "changelog.entries.volunteer-closed-signups.title":
    "As funções de voluntariado fechadas deixam de aceitar inscrições",
  "changelog.entries.volunteer-closed-signups.body":
    "As funções publicadas por comunidades privadas também ficam fora do quadro público de voluntariado.",
  "changelog.entries.admin-creator-drafts.title":
    "Rascunhos em curso no painel de administração",
  "changelog.entries.admin-creator-drafts.body":
    "Quem administra pré-visualiza rascunhos por acabar de comunidades, personas e negócios e pode escrever a quem os criou.",
  "changelog.entries.drafts-saved-to-your-account.title":
    "Os rascunhos seguem-te entre dispositivos",
  "changelog.entries.drafts-saved-to-your-account.body":
    "Rascunhos de eventos, comunidades e alterações de anúncios ficam na tua conta e abrem noutro dispositivo.",
  "changelog.entries.trust-network-rebuilt-for-admins.title":
    "Rede de confiança refeita para a moderação",
  "changelog.entries.trust-network-rebuilt-for-admins.body":
    "Casos para rever com motivos, árvore de convites, filtros, vista em lista, ligações para partilhar e versão para telemóvel.",
  "changelog.entries.tattoo-artist-pages.title":
    "Tatuadores ganham uma página para marcarem sessões",
  "changelog.entries.tattoo-artist-pages.body":
    "Estado da agenda, preços, trabalho cicatrizado e de cicatrizes, guest spots e loja, com fotos desfocadas até tocares.",
  "changelog.entries.business-team.title":
    "Conhece a equipa nas páginas de negócios",
  "changelog.entries.business-team.body":
    "Os negócios mostram as personas que lá trabalham, e cada persona mostra onde trabalha.",
  "changelog.entries.studio-wav-aiff-uploads.title":
    "Envia masters WAV e AIFF para o Studio",
  "changelog.entries.studio-wav-aiff-uploads.body":
    "Larga masters WAV ou AIFF no Studio e o teu navegador converte-os em MP3 antes do envio.",
  "changelog.entries.studio-rich-cards.title":
    "Partilha música do Studio em conversas e publicações",
  "changelog.entries.studio-rich-cards.body":
    "Faixas, lançamentos e playlists tocam dentro das mensagens, grupos, publicações, feed, fórum e páginas de personas.",
  "changelog.entries.studio-collaborative-playlists.title":
    "Edita playlists do Studio em conjunto",
  "changelog.entries.studio-collaborative-playlists.body":
    "Convida conexões ou quem gere a tua persona contigo para editarem uma playlist do Studio.",
  "changelog.entries.event-cover-posters.title":
    "As capas dos eventos aceitam cartazes verticais",
  "changelog.entries.event-cover-posters.body":
    "Carrega o cartaz do teu evento como capa e ele aparece inteiro, rodeado por uma versão desfocada de si.",
  "changelog.entries.event-description-limit.title":
    "As descrições de eventos param nos 1200 caracteres",
  "changelog.entries.event-description-limit.body":
    "O contador e o servidor usam o mesmo limite, por isso o que escreves cabe no cartão do quadro.",
  "changelog.entries.feed-connect-shows-pending.title":
    "Os cartões do feed mostram Pendente depois de pedires para conectar",
  "changelog.entries.feed-connect-shows-pending.body":
    "Atualizar a página já não volta a pôr o botão em Conectar, e ao tocá-lo vês o pedido que já está à espera.",
  "changelog.entries.chat-stays-with-the-newest-message.title":
    "As mensagens ficam no ecrã enquanto escreves no iPhone",
  "changelog.entries.chat-stays-with-the-newest-message.body":
    "Ao escrever, a mensagem mais recente fica à vista, o cabeçalho no ecrã e a caixa de mensagem assente no teclado.",
  "changelog.entries.manifesto-links-open-in-place.title":
    "Lê onde nos posicionamos sem sair da página inicial",
  "changelog.entries.manifesto-links-open-in-place.body":
    "Onde nos posicionamos e Como mantemos isto seguro abrem agora como resumos, cada um com ligação à página completa.",
  "changelog.entries.unread-count-in-browser-tab.title":
    "Contagem de não lidas no separador do browser",
  "changelog.entries.unread-count-in-browser-tab.body":
    "O título do separador mostra algo como (3) QueerPulse, somando as tuas conversas e notificações por ler.",
  "changelog.entries.tags-and-snippets-type-normally.title":
    "As tags de um item aceitam vírgulas, e os trechos de código uma nova linha",
  "changelog.entries.tags-and-snippets-type-normally.body":
    "Uma vírgula ou um Enter que acabaste de escrever já não desaparece, por isso podes escrever várias tags e trechos com várias linhas, não só colá-los.",
  "changelog.entries.directory-online-tab.title":
    "O diretório ganha um separador Online",
  "changelog.entries.directory-online-tab.body":
    "Os negócios queer e queer-friendly que só existem online têm agora a sua própria vista, ao lado de Lista e Mapa.",
  "changelog.entries.online-only-businesses-no-blank-location.title":
    "Os negócios só online já não mostram uma localização em branco",
  "changelog.entries.online-only-businesses-no-blank-location.body":
    "O cabeçalho da página diz Só online em vez de dois pontos soltos, e nunca recebem um pin no mapa.",
  "changelog.entries.item-editor-drawer-redesign.title":
    "Uma gaveta mais clara para editar os itens da persona",
  "changelog.entries.item-editor-drawer-redesign.body":
    "O conteúdo fica numa coluna e as definições numa barra lateral, e o rodapé diz porque é que Guardar está ou não pronto.",
  "changelog.entries.collaborators-from-your-connections.title":
    "Credita colaborações a partir das tuas conexões",
  "changelog.entries.collaborators-from-your-connections.body":
    "O seletor de colaborações procura agora só entre as pessoas com quem estás conectade. Os créditos que já deste a outras pessoas ficam, e podes removê-los.",
  "changelog.entries.new-sections-show-in-preview.title":
    "As secções novas aparecem na pré-visualização ao vivo",
  "changelog.entries.new-sections-show-in-preview.body":
    "O primeiro item acrescentado a uma secção vazia, ou um novo Destaque, já não fica invisível na pré-visualização.",
  "changelog.entries.product-manager-and-cultural-producer-roles.title":
    "Duas novas funções na equipa: Gestão de produto e Produção cultural",
  "changelog.entries.product-manager-and-cultural-producer-roles.body":
    "Gestão de produto cuida do roadmap, do uso das funcionalidades e da fila de ideias; Produção cultural, da página inicial, do kit de imprensa e dos filmes.",
  "changelog.entries.persona-preview-shows-every-edit.title":
    "A pré-visualização da persona mostra cada alteração enquanto a fazes",
  "changelog.entries.persona-preview-shows-every-edit.body":
    "As redes sociais e os links de Parte de aparecem antes de guardares, e a pré-visualização vai até ao bloco que estás a preencher.",
  "changelog.entries.descriptions-keep-line-breaks.title":
    "As descrições dos itens mantêm as mudanças de linha",
  "changelog.entries.descriptions-keep-line-breaks.body":
    "Na tua página de persona, na pré-visualização e na vista ampliada do Studio, as linhas e os parágrafos leem-se como os escreveste.",
  "changelog.entries.game-master-page-blocks.title":
    "As páginas de mestre de jogo são mais fáceis de preencher",
  "changelog.entries.game-master-page-blocks.body":
    "À mesa divide-se em cartões com título, os formatos e as ferramentas de segurança explicam cada opção, e os sistemas trazem sugestões a um toque.",
  "changelog.entries.campaigns-and-sessions-in-your-words.title":
    "Campanhas e sessões à medida de como as mesas funcionam",
  "changelog.entries.campaigns-and-sessions-in-your-words.body":
    "Uma campanha diz quando jogas por palavras tuas, como Domingos, de 15 em 15 dias. As sessões têm seletores de dia e hora e dizem Mesa cheia quando enchem.",
  "changelog.entries.second-starred-item-stays.title":
    "Um segundo item com estrela já não desaparece",
  "changelog.entries.second-starred-item-stays.body":
    "Só o item em Destaque sai da sua secção. Qualquer outro item com estrela fica na tua página.",
  "changelog.entries.gathering-names-its-community.title":
    "A página de um evento diz com que comunidade é organizado",
  "changelog.entries.gathering-names-its-community.body":
    "Aparece no cabeçalho e por baixo de quem organiza, com link. O nome de uma comunidade privada só aparece a quem é membro e a quem organiza.",
  "changelog.entries.hosting-with-a-community-is-for-its-team.title":
    "Só quem é dono, co-dono ou modera uma comunidade pode organizar com ela",
  "changelog.entries.hosting-with-a-community-is-for-its-team.body":
    "Organizar com uma comunidade põe o nome dela no evento, por isso o seletor só mostra comunidades que ajudas a gerir.",
  "changelog.entries.host-with-a-community-is-not-visibility.title":
    "Organizar com uma comunidade já não parece uma definição de visibilidade",
  "changelog.entries.host-with-a-community-is-not-visibility.body":
    "O seletor diz agora Organizar com uma comunidade, e que isso não muda quem o pode ver. Um evento Público também pode ter uma.",
  "changelog.entries.launch-films-and-marketing-videos.title":
    "Filmes de lançamento, feitos a partir da própria QueerPulse",
  "changelog.entries.launch-films-and-marketing-videos.body":
    "Três filmes curtos feitos com o design e as palavras da app, com uma banda sonora gerada em código, que a equipa vê na administração.",
  "changelog.entries.podcast-feed-import.title":
    "Importa os episódios de um podcast a partir do feed",
  "changelog.entries.podcast-feed-import.body":
    "Cola o teu feed no editor da persona. Os episódios novos esperam que os publiques, ou publicam-se sozinhos se ligares essa opção.",
  "changelog.entries.video-and-audio-persona-kinds.title":
    "Personas para criação de vídeo, produção de podcast e rádio",
  "changelog.entries.video-and-audio-persona-kinds.body":
    "Quatro tipos novos, e o seletor de criação sugere agora os tipos que encaixam no trabalho do teu perfil.",
  "changelog.entries.who-owns-and-runs-it-tags.title":
    "Mostra quem é dono e gere um negócio",
  "changelog.entries.who-owns-and-runs-it-tags.body":
    "Quem é dono pode marcar um espaço como gerido por mulheres, pessoas trans ou pessoas não binárias, e o diretório pode filtrar por isso.",
  "changelog.entries.listing-photos-use-the-photo-picker.title":
    "Fotos de listagens, avaliações e espaços usam o seletor",
  "changelog.entries.listing-photos-use-the-photo-picker.body":
    "Escolhe entre os teus carregamentos ou carrega uma nova, confirma antes de remover e vê a capa recortada como no cartão.",
  "changelog.entries.persona-next-saves-chapter.title":
    "Seguinte guarda os blocos da página da persona",
  "changelog.entries.persona-next-saves-chapter.body":
    "Passar ao capítulo seguinte, ou a Pôr no ar, guarda o que acabaste de mudar.",
  "changelog.entries.publish-listing-confirm.title":
    "Confirma um espaço antes de ficar público",
  "changelog.entries.publish-listing-confirm.body":
    "Publicar pede agora confirmação, na fila, na pré-visualização ou numa seleção em massa, antes de chegar aos membros.",
  "changelog.entries.every-sent-invite-shows.title":
    "Todos os convites que enviaste aparecem na lista",
  "changelog.entries.every-sent-invite-shows.body":
    "Mostrar mais carrega os teus convites enviados mais antigos de 20 em 20, e cada separador conta todos os seus.",
  "changelog.entries.forum-replies-read-as-a-tree.title":
    "As respostas do fórum ligam-se como uma árvore de conversa",
  "changelog.entries.forum-replies-read-as-a-tree.body":
    "Linhas ligam cada resposta àquela a que responde. Toca numa linha para recolher o ramo; conversas longas abrem ali mesmo.",
  "changelog.entries.persona-chats-name-the-person.title":
    "Conversas com uma persona com o nome do ofício mostram quem está por trás",
  "changelog.entries.persona-chats-name-the-person.body":
    'Uma persona ligada com o nome do ofício aparece como "Nome | Ofício" nas conversas, citações e notificações.',
  "changelog.entries.listing-wizard-phone-and-dark-fixes.title":
    "Os formulários de espaços cabem em telemóveis pequenos e leem-se no modo escuro",
  "changelog.entries.listing-wizard-phone-and-dark-fixes.body":
    "A barra de passos vê-se no modo escuro e a 375px, e a barra de gravar do editor fica acima dos separadores.",
  "changelog.entries.admin-listing-edits-save-anywhere.title":
    "Editar um espaço na administração guarda a partir de qualquer passo",
  "changelog.entries.admin-listing-edits-save-anywhere.body":
    "Espaços publicados ganham Guardar e publicar, e a página mostra o espaço e o estado dele.",
  "changelog.entries.listing-languages-asked-once.title":
    "Os idiomas são pedidos uma só vez ao listar um espaço",
  "changelog.entries.listing-languages-asked-once.body":
    "Os idiomas falados ficam só no campo próprio, por isso as seis etiquetas ficam livres para o resto.",
  "changelog.entries.no-focus-frame-around-pages.title":
    "Acabaram as linhas vermelhas soltas à volta da página",
  "changelog.entries.no-focus-frame-around-pages.body":
    "Abrir uma página depois de usares o teclado já não desenha uma moldura de foco a toda a largura do ecrã.",
  "changelog.entries.flat-success-in-dialogs.title":
    "As confirmações dentro de uma janela ficam lisas",
  "changelog.entries.flat-success-in-dialogs.body":
    "Enviar uma mensagem ou sinalizar um espaço seguro acaba agora num ecrã de conclusão desenhado na própria janela.",
  "changelog.entries.listing-queue-row-edit.title":
    "Edita um espaço diretamente na fila de revisão",
  "changelog.entries.listing-queue-row-edit.body":
    "Quem é admin tem um botão Editar em cada espaço que ainda não tem dono, ao lado de Ver página.",
  "changelog.entries.admin-listing-full-editor.title":
    "A equipa edita espaços com todos os campos de quem os gere",
  "changelog.entries.admin-listing-full-editor.body":
    "A edição de espaços da equipa passa a ter menu, serviços e loja, acessibilidade e horários de dias especiais.",
  "changelog.entries.admin-listing-edit-jump-ahead.title":
    "A equipa salta direto para qualquer passo ao editar um espaço",
  "changelog.entries.admin-listing-edit-jump-ahead.body":
    "Cada passo no topo da edição abre-se com um toque, desde que os passos anteriores estejam completos.",
  "changelog.entries.notes-on-declined-invite-requests.title":
    "A equipa pode anotar os pedidos de convite recusados",
  "changelog.entries.notes-on-declined-invite-requests.body":
    "Uma nota privada em cada pedido recusado guarda o porquê e quem a editou por último. Quem pediu nunca a vê.",
  "changelog.entries.member-cards-full-photo.title":
    "Os cartões de membros abrem com uma foto em altura total",
  "changelog.entries.member-cards-full-photo.body":
    "No computador, os cartões do feed e do diretório mostram a foto ao lado dos detalhes, ou as iniciais quando não há.",
  "changelog.entries.online-listings-drop-place-fields.title":
    "Os negócios só online têm uma página à medida",
  "changelog.entries.online-listings-drop-place-fields.body":
    "Sem direções, bairro, horário nem perguntas de acesso físico; a opção só online aparece logo no início do registo.",
  "changelog.entries.community-invite-search-every-connection.title":
    "Os convites de comunidade procuram em todas as tuas conexões",
  "changelog.entries.community-invite-search-every-connection.body":
    "Quem fica além das primeiras vinte também aparece, e só podes convidar pessoas com quem tens conexão.",
  "changelog.entries.draft-history-compact-timeline.title":
    "Um histórico de versões mais arrumado no editor de artigos",
  "changelog.entries.draft-history-compact-timeline.body":
    "Cada versão guardada cabe numa linha, a mais recente fica marcada e os históricos longos recolhem-se.",
  "changelog.entries.decided-requests-show-what-they-sent.title":
    "Os pedidos decididos guardam o que a pessoa enviou",
  "changelog.entries.decided-requests-show-what-they-sent.body":
    "Abre um pedido decidido para reler a mensagem, a cidade, como soube de nós e quem a recomendou.",
  "changelog.entries.iphone-push-keeps-arriving.title":
    "As notificações no iPhone continuam a chegar",
  "changelog.entries.iphone-push-keeps-arriving.body":
    "As notificações no iPhone continuam a chegar mesmo depois de dias sem abrir a app, nas mensagens e no resto.",
  "changelog.entries.lists-survive-failed-page.title":
    "As listas guardam o que já carregaram",
  "changelog.entries.lists-survive-failed-page.body":
    "Quando falha carregar mais, o que já tens fica no ecrã e aparece um Tentar de novo por baixo.",
  "changelog.entries.errors-follow-your-language.title":
    "As mensagens de erro seguem a tua língua",
  "changelog.entries.errors-follow-your-language.body":
    "Quem lê em português vê as recusas em português, e os limites diários dizem claramente o que aconteceu.",
  "changelog.entries.update-always-finishes.title":
    "A atualização já não fica presa",
  "changelog.entries.update-always-finishes.body":
    "O cartão de atualização mostra uma linha de progresso e recarrega sempre, mesmo num separador aberto com recarga forçada.",
  // 6 Oct 2026: linhas transitadas das análises (PRD-320, PRD-323, PRD-325, PRD-327, PRD-329, ENG-190).
  "changelog.entries.gathering-links-from-feed-open.title":
    "As ligações para eventos no feed já abrem",
  "changelog.entries.gathering-links-from-feed-open.body":
    "As ligações no feed e nas notificações abrem o evento certo, incluindo os que já passaram, marcados como terminados.",
  "changelog.entries.new-member-cards-show-what-you-share.title":
    "Os cartões de novas pessoas mostram o que têm em comum",
  "changelog.entries.new-member-cards-show-what-you-share.body":
    "O que a pessoa escreveu vem primeiro, os interesses em comum à frente e várias chegadas num só cartão.",
  "changelog.entries.connect-request-note-when-answering.title":
    "Vê o que te escreveram antes de responder ao pedido",
  "changelog.entries.connect-request-note-when-answering.body":
    'O painel "pediu-te primeiro" mostra a mensagem e o motivo, com as três respostas na mesma linha.',
  "changelog.entries.message-arrival-chime.title":
    "Um som suave quando chega uma mensagem",
  "changelog.entries.message-arrival-chime.body":
    "Toca com o aviso de nova mensagem, ignora conversas silenciadas e desliga-se em Definições, Notificações.",
  "changelog.entries.new-members-grouped-by-week.title":
    "Quem chegou, agrupado pela semana em que se juntou",
  "changelog.entries.new-members-grouped-by-week.body":
    "Cada semana tem o seu cartão no separador Tudo, e Ver todas abre-se com suavidade.",
  "changelog.entries.gathering-venue-fills-address.title":
    "Escolher um espaço preenche a morada",
  "changelog.entries.gathering-venue-fills-address.body":
    "Escolhe um sítio do diretório e a morada vem com ele, só tens de dizer como se entra.",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.title":
    "A coorganização tem etiqueta e o local ganha destaque num evento",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.body":
    "Em Quem vai, a coorganização aparece marcada ao lado de quem organiza, e o nome do local abre o Como chegar em letra grande.",
  "changelog.entries.checkin-tab.title": "Faz o check-in a partir da gestão",
  "changelog.entries.checkin-tab.body":
    "Lê cartões seguidos, procura na lista toda e mantém o ecrã ligado no modo foco à porta.",
  "changelog.entries.manage-field-editors.title":
    "Edita cada detalhe do evento no seu próprio editor",
  "changelog.entries.manage-field-editors.body":
    "Data, hora, capacidade e descrição abrem cada uma o seu editor, e mudar a data agora fica mesmo guardado.",
  "changelog.entries.film-preview-sound-at-once.title":
    "As pré-visualizações dos filmes de marketing tocam a música logo",
  "changelog.entries.film-preview-sound-at-once.body":
    "Cada filme traz a banda sonora já gravada, e a pré-visualização deixa de esperar que a música seja composta.",
  "changelog.entries.film-full-screen-fills-the-window.title":
    "Os filmes de marketing expandem num só movimento",
  "changelog.entries.film-full-screen-fills-the-window.body":
    "O ecrã inteiro agora ocupa a janela no próprio sítio, e o filme cresce e encolhe sem o salto do navegador.",
  "changelog.entries.resize-keeps-your-place.title":
    "Redimensionar a janela mantém o teu lugar",
  "changelog.entries.resize-keeps-your-place.body":
    "Separadores e texto escrito sobrevivem à passagem para largura de telemóvel, e os de Gerir mostram o foco inteiro.",
  "changelog.entries.feed-holds-still-while-loading.title":
    "O feed fica quieto enquanto carregam mais cartões",
  "changelog.entries.feed-holds-still-while-loading.body":
    "Os cartões semanais de novos membros que já vês ficam iguais ao fazer scroll, e quem aparece depois tem cartão próprio.",
  "changelog.entries.tag-people-in-gathering-descriptions.title":
    "Marca membros e negócios na descrição dos eventos",
  "changelog.entries.tag-people-in-gathering-descriptions.body":
    "Usa @ ou b/ ao escrever, e os membros e donos de negócios marcados recebem uma notificação de menção.",
  "changelog.entries.edit-notified-count.title":
    "Vê quantas pessoas uma edição avisou mesmo",
  "changelog.entries.edit-notified-count.body":
    "Depois de guardares, o número mostra quem foi avisado de uma nova hora ou local, e não aparece nas outras edições.",
  "changelog.entries.empty-now-card-leads-with-doors.title":
    "Um cartão Agora sem estado abre com aquilo para que estás disponível",
  "changelog.entries.empty-now-card-leads-with-doors.body":
    "Quem visita vê as portas logo no topo sem um título vazio, e tu tens uma pergunta que abre o editor.",
  "changelog.entries.forum-post-menu-opens-smoothly.title":
    "O menu dos tópicos e respostas do fórum abre com suavidade",
  "changelog.entries.forum-post-menu-opens-smoothly.body":
    "Surge aos poucos a partir do botão de três pontos, e aparece logo com o movimento reduzido ligado.",
  "changelog.entries.social-profile-link-shows-destination.title":
    "Os links de quem pede para entrar mostram para onde vão",
  "changelog.entries.social-profile-link-shows-destination.body":
    "Na revisão, cada link de rede social tem um ícone de novo separador e mostra o endereço real sempre que a grafia parece estranha.",
  "changelog.entries.invite-social-profile.title":
    "Partilha um perfil numa rede social ao pedir para entrar",
  "changelog.entries.invite-social-profile.body":
    "É opcional e só a nossa equipa de revisão o vê, e ajuda-nos a receber novas pessoas mais depressa.",
  "changelog.entries.other-approval-note.title":
    "Explica por palavras tuas uma aprovação por Outro motivo",
  "changelog.entries.other-approval-note.body":
    "Escolher Outro ao acolher alguém pede agora uma nota curta, que aparece no pedido decidido.",
  "changelog.entries.tidier-applicant-card.title":
    "Um cabeçalho mais arrumado nos pedidos para entrar",
  "changelog.entries.tidier-applicant-card.body":
    "A caixa de seleção passa para o canto e um pedido só mostra um selo vermelho quando passa do prazo.",
  "changelog.entries.copy-applicant-email.title":
    "Copia o email de quem pediu para entrar num clique",
  "changelog.entries.copy-applicant-email.body":
    "Os pedidos decididos têm um botão de copiar ao lado do email, pronto a colar na mensagem com o convite.",
  "changelog.entries.out-and-about-access-questions.title":
    "Os negócios itinerantes têm as suas próprias perguntas de acesso",
  "changelog.entries.out-and-about-access-questions.body":
    "Visitas e serviços ao domicílio respondem sobre o percurso, e os cartões dos eventos mostram quem os dinamiza.",
  "changelog.entries.suggested-people-reasons-line-up.title":
    "Os motivos em Pessoas que talvez conheças ficam alinhados",
  "changelog.entries.suggested-people-reasons-line-up.body":
    "O motivo de cada sugestão fica logo acima de Conectar, à mesma altura em todos os cartões.",
  "changelog.entries.tab-unread-count-clears.title":
    "A contagem de não lidas no separador desaparece quando lês",
  "changelog.entries.tab-unread-count-clears.body":
    "Em algumas páginas o (1) ficava no título do separador depois de o sino esvaziar, até recarregares.",
  "changelog.entries.share-my-plans-in-the-header.title":
    "Partilhar os meus planos sobe para o topo do evento",
  "changelog.entries.share-my-plans-in-the-header.body":
    "Quando vais, um ícone de escudo ao lado de Adicionar ao calendário envia os teus planos a alguém de confiança.",
  "changelog.entries.studio-v2.title":
    "Playlists, artistas para seguir e géneros no Studio",
  "changelog.entries.studio-v2.body":
    "Cria e partilha playlists, segue artistas para saberes dos lançamentos, explora por género e vê os teus números.",
  "changelog.entries.studio-phone-tabs.title":
    "Separadores do Studio e menu lateral no telemóvel",
  "changelog.entries.studio-phone-tabs.body":
    "Início, Pesquisar, Biblioteca e Concursos ficam numa barra em baixo, e o teu avatar abre o resto do Studio.",
  "changelog.entries.readable-placeholder-initials.title":
    "Iniciais mais legíveis nos espaços de foto",
  "changelog.entries.readable-placeholder-initials.body":
    "As iniciais e legendas nos círculos de foto vazios cumprem agora as regras de contraste, no modo claro e escuro.",
  "changelog.entries.studio-light-mode-account-menu.title":
    "Studio em modo claro, com o seu menu de conta",
  "changelog.entries.studio-light-mode-account-menu.body":
    "O Studio segue o tema da app, e o teu avatar abre a biblioteca, as páginas de artista e o regresso ao QueerPulse.",
  "changelog.entries.studio-v2-fixes.title":
    "Studio mais legível e ordem das faixas estável",
  "changelog.entries.studio-v2-fixes.body":
    "As páginas do Studio leem-se bem no telemóvel e em português, e remover um carregamento falhado mantém a ordem das faixas.",
  "changelog.entries.studio-liked-songs.title":
    "Põe gosto numa música e guarda-a nas Músicas de que gostas",
  "changelog.entries.studio-liked-songs.body":
    "Toca no coração de qualquer faixa e ela vai para uma playlist privada que todos os membros têm desde o início.",
  "changelog.entries.studio-close-player.title":
    "Fecha o leitor do Studio quando acabares",
  "changelog.entries.studio-close-player.body":
    "Um botão de fechar para o som e esconde a barra até tocares algo novo.",
  "changelog.entries.studio-smooth-waveform.title":
    "A barra do player do Studio mexe-se com suavidade",
  "changelog.entries.studio-smooth-waveform.body":
    "A onda desliza a cada frame e o play, o volume, a troca de faixa e a própria barra entram no sítio com suavidade.",
  "changelog.entries.studio-queue-clears-nav.title":
    "A fila do Studio fica abaixo do menu do site",
  "changelog.entries.studio-queue-clears-nav.body":
    "Nas páginas fora do Studio, a fila aberta começa por baixo da barra do menu e o título e o botão de fechar ficam à vista.",
  "changelog.entries.studio-artist-kinds.title":
    "Podcasts, spoken word e áudio de performance no Studio",
  "changelog.entries.studio-artist-kinds.body":
    "Podcasts, poesia e performance chegam ao Studio: episódios, transcrições e fontes creditadas.",
  "changelog.entries.studio-listening.title": "Um leitor completo no Studio",
  "changelog.entries.studio-listening.body":
    "Fila, ecrã A tocar agora, letras sincronizadas, capítulos nas misturas, forma de onda, volume equilibrado, transição entre faixas, temporizador e atalhos de teclado.",
  "changelog.entries.studio-v3-artist-tools.title":
    "Lançamentos agendados, kits de imprensa e novidades no Studio",
  "changelog.entries.studio-v3-artist-tools.body":
    "Agenda lançamentos com Avisa-me, partilha pré-escutas privadas, junta links de compra, imprime a folha e publica novidades.",
  "changelog.entries.studio-discovery.title":
    "Descobre música do Studio por ambiente, cena e escolhas da equipa",
  "changelog.entries.studio-discovery.body":
    "Ouve rádio de género ou ambiente e credita personas nas tuas faixas depois de a pessoa artista creditada aceitar.",
  "changelog.entries.studio-open-pages.title":
    "Ajuda, direitos e definições do Studio abertos",
  "changelog.entries.studio-open-pages.body":
    "Ajuda, Direitos, Termos e Definições já funcionam para quem tem acesso ao Studio, um lançamento retirado explica-se e quem publica pode contestar uma retirada.",
  "changelog.entries.see-everyone-going.title":
    "Vê toda a gente que vai a um evento",
  "changelog.entries.see-everyone-going.body":
    'Toca em "+N mais" em Quem vai e a lista completa abre ali mesmo, sem quem escolheu ir em privado.',
  "changelog.entries.pending-ownership-claims-count.title":
    "As reivindicações à espera mostram um número",
  "changelog.entries.pending-ownership-claims-count.body":
    "O menu de administração e o separador de reivindicações contam as que esperam, e aprovar uma pede agora confirmação.",
  "changelog.entries.balanced-headline-wraps.title":
    "Os títulos já não deixam a última palavra sozinha",
  "changelog.entries.balanced-headline-wraps.body":
    "Os títulos dividem-se por igual entre linhas, por isso um destaque como o do guia para anfitriões mantém a frase junta.",
  "changelog.entries.host-guide-fits-phones.title":
    "O guia para anfitriões lê-se melhor no telemóvel",
  "changelog.entries.host-guide-fits-phones.body":
    "Os passos usam a largura toda do ecrã, os formatos ficam em linhas compactas e o botão de criar já não se repete.",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.title":
    "Posts do fórum cabem no telemóvel",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.body":
    "Escrever um post no fórum cabe no ecrã do telemóvel, e uma persona que deixas de seguir sai logo da tua lista.",
  "changelog.entries.calendar-entries-carry-description-and-host.title":
    "As entradas de calendário trazem a descrição do evento",
  "changelog.entries.calendar-entries-carry-description-and-host.body":
    "As notas trazem a descrição, quem organiza e para que comunidades, antes da ligação.",
  "changelog.entries.community-menu-local-places.title":
    "Os espaços locais passam para o menu Comunidade",
  "changelog.entries.community-menu-local-places.body":
    "O diretório e a Habitação estão em Eventos e lugares e os Parceiros em Pessoas, e a barra de topo tem menos um menu.",
  "changelog.entries.marketing-flyers.title":
    "Flyers de eventos e ficheiros da t-shirt da equipa no Marketing do admin",
  "changelog.entries.marketing-flyers.body":
    "A equipa admin pode ver e descarregar o flyer do primeiro evento e os ficheiros de impressão da t-shirt da equipa.",
  "changelog.entries.search-first-work-picker.title":
    "Encontra o teu trabalho escrevendo o nome",
  "changelog.entries.search-first-work-picker.body":
    '"O que fazes?" abre numa caixa de pesquisa, com todas as áreas arrumadas em 10 grupos para explorar.',
  "changelog.entries.taken-down-gatherings-off-venue-pages.title":
    "Eventos retirados saem das páginas dos espaços",
  "changelog.entries.taken-down-gatherings-off-venue-pages.body":
    "Também deixam de contar para o selo que diz que um espaço acolhe eventos.",
  "changelog.entries.settings-save-bar-on-phones.title":
    "A barra de guardar das Definições cabe no telemóvel",
  "changelog.entries.settings-save-bar-on-phones.body":
    "Fica longe do campo que acabaste de mudar, e os chips dos seletores têm a altura de um polegar no ecrã tátil.",
  "changelog.entries.guest-communities-on-gatherings.title":
    "Organiza um evento com outras comunidades",
  "changelog.entries.guest-communities-on-gatherings.body":
    "Convida outras comunidades como convidadas: quando a equipa aceita, aparece na página delas e chega a quem as integra.",
  "changelog.entries.studio-v1.title": "Ouve e carrega música no Studio",
  "changelog.entries.studio-v1.body":
    "Com acesso ao Studio, ouves lançamentos de personas de música e DJ em toda a app e carregas os teus.",
  "changelog.entries.private-notes-on-invites.title":
    "Notas privadas nos convites que envias",
  "changelog.entries.private-notes-on-invites.body":
    "Aponta para quem é cada convite, ao criá-lo ou mais tarde. Só tu e a nossa equipa veem a nota.",
  "changelog.entries.admin-refresh-expired-invites.title":
    "Os admins podem renovar o convite expirado de qualquer pessoa",
  "changelog.entries.admin-refresh-expired-invites.body":
    "A mesma ligação volta a funcionar durante 7 dias, e quem a enviou mantém os convites do mês.",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.title":
    "Os votos de confiança anónimos ficam anónimos nas notificações",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.body":
    "O sino e os alertas do telemóvel dizem que alguém te deu um voto de confiança, e os antigos deixam de nomear quem o deu.",
  "changelog.entries.update-card-waits-for-member-pages.title":
    "O cartão de atualização espera que entres",
  "changelog.entries.update-card-waits-for-member-pages.body":
    "Aparece no teu feed e nas outras páginas de membro, para nunca interromper o registo ou o início de sessão.",
  "changelog.entries.calendar-entries-link-to-the-gathering.title":
    "Os eventos no calendário levam-te de volta ao evento",
  "changelog.entries.calendar-entries-link-to-the-gathering.body":
    "Ao adicionares um evento ao calendário, as notas do evento trazem o link dele no QueerPulse.",
  "changelog.entries.access-answers-lead-with-what-is-there.title":
    "A acessibilidade começa pelo que existe",
  "changelog.entries.access-answers-lead-with-what-is-there.body":
    "O que está confirmado forma uma lista leve, as falhas ficam numa linha discreta e um evento sem respostas esconde-a.",
  "changelog.entries.gathering-shows-community-avatar.title":
    "Um evento mostra o avatar da sua comunidade",
  "changelog.entries.gathering-shows-community-avatar.body":
    "Em Organizado com, a imagem da própria comunidade substitui o ícone genérico sempre que existe uma.",
  "changelog.entries.listing-photo-buttons-easier-to-tap.title":
    "Os botões das fotos são mais fáceis de tocar quando listas um negócio",
  "changelog.entries.listing-photo-buttons-easier-to-tap.body":
    "No telemóvel os botões de carregar têm o tamanho certo, e o Adicionar foto de capa da pré-visualização aparece quando os passos anteriores estão feitos.",
  "changelog.entries.listing-cover-photo.title":
    "Dá ao teu anúncio a sua própria foto de capa",
  "changelog.entries.listing-cover-photo.body":
    "Uma foto de capa pequena para o teu cartão no diretório, à parte da galeria; sem ela, o cartão mostra o teu plano geral.",
  "changelog.entries.no-fixed-premises-listings.title":
    "Lista um negócio sem loja",
  "changelog.entries.no-fixed-premises-listings.body":
    "Visitas guiadas e serviços ao domicílio dizem onde trabalham em Lisboa, e os eventos nomeiam o negócio que os dinamiza.",
  "changelog.entries.listing-attributes.title":
    "Os anúncios mostram o que oferecem, e podes filtrar por isso",
  "changelog.entries.listing-attributes.body":
    "Quem gere um negócio marca o que se aplica e escolhe três para o cartão, e filtras por entrada, pagamento ou idioma.",
  "changelog.entries.wider-gathering-editor.title":
    "Edita o teu evento num editor mais amplo e guiado",
  "changelog.entries.wider-gathering-editor.body":
    "Salta entre secções, vê o que mudou numa pré-visualização do cartão e recebe um aviso antes de perder alterações.",
  "changelog.entries.date-fields-keep-your-hour.title":
    "Os campos de data acertam as horas",
  "changelog.entries.date-fields-keep-your-hour.body":
    "As setas passam das 11 da manhã ao meio-dia, escrever 12 mantém os dois dígitos e o Escape fecha só o calendário.",
  "changelog.entries.more-gathering-themes.title":
    "Escolhe entre muitos mais temas para o teu evento",
  "changelog.entries.more-gathering-themes.body":
    "Os temas cobrem agora para quem é, a língua, o acesso e o ambiente, agrupados para encontrares os três certos.",
  "changelog.entries.checkin-guest-details.title":
    "Vê a foto e os detalhes de cada pessoa à porta",
  "changelog.entries.checkin-guest-details.body":
    "Toca numa pessoa para veres a foto e as respostas ao RSVP antes de registares a entrada.",
  "changelog.entries.listed-venue-address-open.title":
    "Vê a morada de um espaço listado antes de confirmares",
  "changelog.entries.listed-venue-address-open.body":
    "Os eventos num negócio do diretório mostram a morada a toda a gente, tal como a página do negócio.",
  "changelog.entries.smoother-checkin-moves.title":
    "Fazer ou desfazer um check-in mexe a pessoa com suavidade",
  "changelog.entries.smoother-checkin-moves.body":
    "A pessoa sai de uma lista e entra na outra a dobrar, sem linhas a passar por cima umas das outras.",
  "changelog.entries.smoother-focus-mode.title":
    "O modo foco abre e fecha com suavidade",
  "changelog.entries.smoother-focus-mode.body":
    "A lista de convidados desliza entre o seu lugar na página e o ecrã inteiro, enquanto a página se esbate atrás.",
  "changelog.entries.gathering-guest-preview.title":
    "Vê o teu evento como um convidado",
  "changelog.entries.gathering-guest-preview.body":
    "Os anfitriões podem ver a página do evento como um membro, alguém que vai ou alguém em lista de espera.",
  "changelog.entries.roomier-venue-editor.title":
    "Escolhe o local de um evento numa lista completa",
  "changelog.entries.roomier-venue-editor.body":
    "O editor de local abre largo, com os locais por perto à vista e uma linha para usares qualquer nome que escrevas.",
  "changelog.entries.bell-hide-keeps-notifications.title":
    "Esconde notificações do sino e mantém-nas na página",
  "changelog.entries.bell-hide-keeps-notifications.body":
    "Apagar uma na página de Notificações agora pede confirmação e remove-a em todos os teus dispositivos.",
  "changelog.entries.share-plans-side-by-side.title":
    "Partilhar planos com escolha e mensagem lado a lado",
  "changelog.entries.share-plans-side-by-side.body":
    "A lista de conexões e a tua mensagem ficam em duas colunas, e a pesquisa fica à vista enquanto deslizas.",
  "changelog.entries.forum-replies-read-as-one-conversation.title":
    "As respostas do fórum leem-se como uma conversa",
  "changelog.entries.forum-replies-read-as-one-conversation.body":
    "As respostas agrupam-se pelo espaço e pelas linhas, Denunciar fica no menu e o editado aparece junto à data.",
  "changelog.entries.gathering-where-map.title":
    "Os eventos mostram no mapa onde acontecem",
  "changelog.entries.gathering-where-map.body":
    "No computador, o local aparece num mapa ao lado dos detalhes, com um botão que abre o caminho no Google Maps.",
  "changelog.entries.thread-mentions-read-as-names.title":
    "As menções nos tópicos leem-se como nomes",
  "changelog.entries.thread-mentions-read-as-names.body":
    "Quem mencionas num tópico do fórum ou de uma comunidade aparece pelo nome, esteja onde estiver no diretório.",
  "changelog.entries.online-listings-own-fields.title":
    "Negócios online têm o seu próprio formulário",
  "changelog.entries.online-listings-own-fields.body":
    "As lojas online mostram como enviam, como recebem e como atendem, com categorias e artigos da loja próprios.",
  "changelog.entries.film-instagram-post-cut.title":
    "Renderiza o filme Pro como publicação de Instagram",
  "changelog.entries.film-instagram-post-cut.body":
    "Um corte vertical de 1080 por 1350 com layout próprio em cada cena, e a pré-visualização alterna entre 16:9 e 4:5.",
  "changelog.entries.online-card-shows-its-website.title":
    "Os cartões de negócios online mostram o próprio site",
  "changelog.entries.online-card-shows-its-website.body":
    "A pequena barra de browser em cada cartão do separador Online mostra o site da loja, ou o Instagram se não tiver site.",
  "changelog.entries.logo-concepts-from-the-q.title":
    "Compara conceitos de logótipo feitos a partir do Q",
  "changelog.entries.logo-concepts-from-the-q.body":
    "A equipa vê três marcas e cinco variantes do Fio em cada esquema de cores e tamanho de avatar, e descarrega-as.",
  "changelog.entries.smooth-tab-switching.title":
    "Mudar de separador desliza em vez de saltar",
  "changelog.entries.smooth-tab-switching.body":
    "O sublinhado desliza até ao separador que escolhes, e os painéis de Gerir um evento entram desse lado.",
  "changelog.entries.venue-change-opens-search.title":
    "Alterar um local ligado deixa-te escolher outro",
  "changelog.entries.venue-change-opens-search.body":
    "Carregar em Alterar em Editar local ou no assistente de criação abre a pesquisa no diretório, pronta a escrever.",
  "changelog.entries.manage-description-keeps-line-breaks.title":
    "As descrições dos eventos mantêm as quebras de linha na gestão e no feed",
  "changelog.entries.manage-description-keeps-line-breaks.body":
    "Os parágrafos e espaços aparecem no separador Visão geral e nos cartões do feed tal como os escreveste.",
  "changelog.entries.message-sound-plays-reliably.title":
    "O som de nova mensagem toca sempre que deve",
  "changelog.entries.message-sound-plays-reliably.body":
    "A primeira mensagem depois de abrires a app também toca, e o som volta depois de o telemóvel bloquear.",
  "changelog.entries.agenda-sections-spaced.title":
    "As secções de Os meus eventos ganham espaço",
  "changelog.entries.agenda-sections-spaced.body":
    '"Já aconteceram" deixa de ficar colado ao cartão de cima, e os cartões ganham mais margem interior.',
  "changelog.entries.event-menu-stays-anchored.title":
    "Os menus dos eventos ficam junto ao evento",
  "changelog.entries.event-menu-stays-anchored.body":
    "O menu Mais em Os meus eventos acompanha o cartão quando fazes scroll e abre para cima no fundo do ecrã.",
  "changelog.entries.lineup-invites.title":
    "Quem atua aceita o convite antes de aparecer no lineup",
  "changelog.entries.lineup-invites.body":
    "Convidas as tuas ligações ou quem vai ao evento, e a pessoa entra ou recusa a partir da notificação.",
  "changelog.entries.lineup-editor-in-manage.title":
    "Quem vai já vê a lineup do evento",
  "changelog.entries.lineup-editor-in-manage.body":
    "Marcas quem atua em Gerir evento, e a página do evento mostra essas pessoas quando há alguém marcado.",
  "changelog.entries.date-pickers-take-keyboard-focus.title":
    "Seletores de data e ferramentas de anfitrião funcionam com o teclado",
  "changelog.entries.date-pickers-take-keyboard-focus.body":
    "Ao abrir um seletor de data ou o menu de anfitrião, o foco entra logo nele e as setas funcionam de imediato.",
  "changelog.entries.gathering-share-menu.title":
    "Partilha eventos, comunidades, locais e artigos como quiseres",
  "changelog.entries.gathering-share-menu.body":
    "Um só menu Partilhar: envia numa mensagem, no WhatsApp ou para outra app, ou copia uma mensagem pronta com o link.",
  "changelog.entries.events-browse-poster-cards.title":
    "Explorar eventos parece uma parede de cartazes",
  "changelog.entries.events-browse-poster-cards.body":
    "O A seguir passa a ser um cartaz grande que podes guardar e cada evento ganha um cartão com a data e quem vai.",
  "changelog.entries.hidden-going-counts-stay-hidden.title":
    "Contagens escondidas ficam escondidas nas listas",
  "changelog.entries.hidden-going-counts-stay-hidden.body":
    "Quando quem organiza esconde quantas pessoas vão, as listas, a página inicial e a página do evento deixam de enviar o número.",
  "changelog.entries.calendar-fits-every-month.title":
    "O calendário dos teus eventos cabe em todos os meses",
  "changelog.entries.calendar-fits-every-month.body":
    "Os meses que começam a meio da semana já não fazem a grelha dos dias sair do cartão do calendário.",
  "changelog.entries.gathering-description-keeps-line-breaks.title":
    "As descrições dos eventos mantêm os parágrafos",
  "changelog.entries.gathering-description-keeps-line-breaks.body":
    "As quebras de linha e os espaços que quem organiza escreve aparecem agora na página tal como foram escritos.",
  "changelog.entries.my-events-ended-greyed-at-bottom.title":
    "Vê os eventos que já acabaram a cinzento, no fim de Os meus eventos",
  "changelog.entries.my-events-ended-greyed-at-bottom.body":
    "A página lê agora a data real, por isso um evento que já acabou deixa de aparecer como próximo.",
  "changelog.entries.gathering-live-card-sits-straight.title":
    "Pré-visualização direita quando o teu evento fica no ar",
  "changelog.entries.gathering-live-card-sits-straight.body":
    'O cartão ao lado de "O teu evento está no ar" fica agora direito, tal como aparece no quadro.',
  "changelog.entries.film-preview-full-screen.title":
    "Vê os filmes de marketing em ecrã inteiro",
  "changelog.entries.film-preview-full-screen.body":
    "O filme cresce suavemente a partir da pré-visualização e volta ao lugar, e os controlos saem da frente enquanto toca.",
  "changelog.entries.film-preview-closes-at-once.title":
    "Fechar a pré-visualização de um filme já não bloqueia a página",
  "changelog.entries.film-preview-closes-at-once.body":
    "A banda sonora é composta à parte e fica guardada, por isso reabrir um filme toca logo com som.",
  "changelog.entries.spending-lines-split-into-items.title":
    "As linhas de despesa dividem-se em itens",
  "changelog.entries.spending-lines-split-into-items.body":
    "Os admins listam o que cada linha de despesa cobre, como alojamento e ferramentas de IA, e a discriminação pública soma tudo.",
  "changelog.entries.feed-gatherings-show-their-photo.title":
    "Os eventos no feed mostram a foto",
  "changelog.entries.feed-gatherings-show-their-photo.body":
    "Um evento com foto de capa abre o cartão no feed com ela, e cada cartão tem um só botão de Detalhes.",
  "changelog.entries.feed-cards-keep-their-column.title":
    "Os cartões do feed ficam no lugar quando um se abre",
  "changelog.entries.feed-cards-keep-their-column.body":
    "Abrir um cartão só desliza os que estão por baixo, e os que já viste mantêm a coluna.",
  "changelog.entries.dropdown-escape-keeps-dialog-open.title":
    "Escape numa lista fecha só a lista",
  "changelog.entries.dropdown-escape-keeps-dialog-open.body":
    "O teu rascunho fica na janela, e Pedir conexão mantém o botão de fechar à mão enquanto fazes scroll.",
  "changelog.entries.connect-request-preview.title":
    "Vê o teu pedido de conexão antes de o enviares",
  "changelog.entries.connect-request-preview.body":
    "Em ecrãs largos, o cartão que a pessoa vai receber aparece ao lado do formulário e muda enquanto escreves.",
  "changelog.entries.connect-dialog-centred-on-desktop.title":
    "Pedir conexão abre a meio do ecrã no computador",
  "changelog.entries.connect-dialog-centred-on-desktop.body":
    "Em ecrãs largos aparece uma janela centrada com cantos redondos; no telemóvel fica a folha de baixo.",
  "changelog.entries.funding-grants-forum.title":
    "Partilha concursos abertos no novo fórum Financiamento e Apoios",
  "changelog.entries.funding-grants-forum.body":
    "Os concursos mostram financiador, valor e prazo à hora de Lisboa, fecham a horas e os guardados avisam 7 dias e 1 dia antes.",
  "changelog.entries.community-fundraisers.title":
    "Pede à comunidade que apoie a tua angariação",
  "changelog.entries.community-fundraisers.body":
    "Os moderadores verificam cada página de crowdfunding antes de ir ao ar e a QueerPulse nunca mexe no dinheiro.",
  "changelog.entries.online-listings-get-their-own-tags.title":
    "Negócios online ganham etiquetas à medida",
  "changelog.entries.online-listings-get-their-own-tags.body":
    "Envios, formas de pagamento e sessões substituem esplanadas e noites com DJ nas listagens só online.",
  "changelog.entries.governance-shows-entered-figures.title":
    "A governação mostra só números introduzidos pela equipa",
  "changelog.entries.governance-shows-entered-figures.body":
    "Os números de exemplo das finanças e da saúde da comunidade saíram até a equipa publicar um trimestre real.",

  "changelog.entries.sober-page-lists-what-exists.title":
    "A página Sóbrie mostra só o que existe",
  "changelog.entries.sober-page-lists-what-exists.body":
    "Os eventos de exemplo, as inscrições e as etiquetas de espaços saíram, e ainda podes propor organizar um.",

  "changelog.entries.sexual-health-guide-in-portuguese.title":
    "Guia de saúde sexual em português",
  "changelog.entries.sexual-health-guide-in-portuguese.body":
    "A informação sobre PrEP, testes e VIH está em português, com as regras atuais sobre onde levantar a PrEP.",

  "changelog.entries.safety-messages-reach-team-first.title":
    "As mensagens de segurança chegam primeiro à equipa",
  "changelog.entries.safety-messages-reach-team-first.body":
    "Uma preocupação de segurança enviada pela página de contacto avisa a equipa e fica no topo da caixa de entrada.",

  "changelog.entries.data-requests-work-signed-out.title":
    "Os pedidos de dados explicam o que fazer sem sessão",
  "changelog.entries.data-requests-work-signed-out.body":
    "Quem não tem sessão iniciada recebe um link para entrar e voltar ao formulário, ou o caminho de privacidade no Contacto.",

  "changelog.entries.volunteer-pages-in-portuguese.title":
    "Páginas de voluntariado em português",
  "changelog.entries.volunteer-pages-in-portuguese.body":
    "As páginas de oportunidades estão todas em português, e quem visita vê uma explicação antes dos links só para membros.",

  "changelog.entries.volunteer-teams-respect-blocks.title":
    "As páginas de voluntariado respeitam bloqueios",
  "changelog.entries.volunteer-teams-respect-blocks.body":
    "As páginas públicas não mostram membros a quem visita, e a lista da equipa deixa de fora quem bloqueaste.",

  "changelog.entries.roadmap-counts-the-board.title":
    "Os números do roteiro contam o quadro",
  "changelog.entries.roadmap-counts-the-board.body":
    "O topo do roteiro conta em direto o que foi entregue, está em curso ou planeado, e quem visita entra antes de votar.",

  "changelog.entries.newsletter-signup-removed.title":
    "Registo na newsletter sem uso retirado",
  "changelog.entries.newsletter-signup-removed.body":
    "O registo guardava endereços de email sem propósito, por isso o endpoint e todos os endereços guardados foram apagados.",

  "changelog.entries.changemaker-stories-members-only.title":
    "As histórias de quem faz a mudança ficam só para membros",
  "changelog.entries.changemaker-stories-members-only.body":
    "A API das histórias pede agora uma sessão de membro, tal como a página.",

  "changelog.entries.dates-follow-your-language.title":
    "As datas seguem o teu idioma",
  "changelog.entries.dates-follow-your-language.body":
    "As datas da Privacidade, dos Termos e do registo de alterações aparecem agora em português.",

  "changelog.entries.homepage-shows-real-gatherings.title":
    "Quem visita vê eventos e histórias reais",
  "changelog.entries.homepage-shows-real-gatherings.body":
    "A equipa pode destacar eventos públicos e histórias publicadas na página inicial para quem ainda não entrou.",
  "changelog.entries.group-join-shows-your-standing.title":
    "Os grupos de habitação mostram o estado do teu pedido",
  "changelog.entries.group-join-shows-your-standing.body":
    "Depois de pedires para entrar, o grupo mostra que o pedido está à espera, e Os teus quartos assinalam remoções.",
  "changelog.entries.expired-listings-come-back-right.title":
    "Anúncios expirados voltam da forma certa",
  "changelog.entries.expired-listings-come-back-right.body":
    "Prolongar vem primeiro quando volta a publicar, casas expiradas fecham pedidos de visita e os guardados respeitam bloqueios.",
  "changelog.entries.message-rooms-in-housing-groups.title":
    "Envia mensagem ou denuncia quartos em grupos de habitação",
  "changelog.entries.message-rooms-in-housing-groups.body":
    "Os quartos dos grupos de habitação mostram agora quem os publicou, com botões para enviar mensagem ou denunciar.",
  "changelog.entries.call-off-accepted-viewing.title":
    "Cancela uma visita já aceite",
  "changelog.entries.call-off-accepted-viewing.body":
    "Qualquer das partes pode cancelar uma visita confirmada, e bloquear, ocupar ou republicar uma casa fecha a morada.",
  "changelog.entries.housing-respects-blocks.title":
    "A habitação respeita bloqueios e guarda o histórico",
  "changelog.entries.housing-respects-blocks.body":
    "As casas de quem bloqueaste saem do teu quadro e dos alertas, e um anúncio apagado mantém as avaliações registadas.",
  "changelog.entries.safe-space-updates-read-right.title":
    "Novidades de espaços seguros com texto próprio",
  "changelog.entries.safe-space-updates-read-right.body":
    "As novidades de nomeações e selos chegam agora no teu idioma, escritas como notícias da revisão.",
  "changelog.entries.language-follows-you.title": "O teu idioma acompanha-te",
  "changelog.entries.language-follows-you.body":
    "Escolhe inglês ou português uma vez e cada telemóvel ou navegador novo abre nesse idioma, notificações incluídas.",
  "changelog.entries.search-speaks-your-language.title":
    "A pesquisa fala a tua língua",
  "changelog.entries.search-speaks-your-language.body":
    "Os atalhos de páginas estão traduzidos, uma pesquisa vazia sugere o próximo passo e os resultados tocados ficam nos recentes.",
  "changelog.entries.lighter-app-install.title": "Instalar a app pesa menos",
  "changelog.entries.lighter-app-install.body":
    "A primeira visita descarrega agora cerca de 3,7 MB a menos, por isso a app fica pronta mais cedo com dados móveis.",
  "changelog.entries.sign-in-keeps-your-link.title":
    "Iniciar sessão mantém o link que abriste",
  "changelog.entries.sign-in-keeps-your-link.body":
    "Links com separador, filtro ou pesquisa levam-te exatamente onde apontavam depois de iniciares sessão.",
  "changelog.entries.directory-cards-one-line.title":
    "Os cartões do diretório voltam a alinhar",
  "changelog.entries.directory-cards-one-line.body":
    "As etiquetas de acessibilidade ficam numa só linha; passa o rato no +N para veres o resto.",
  "changelog.entries.who-runs-it-bipoc-tag.title":
    "Os espaços podem mostrar que são geridos por pessoas BIPOC",
  "changelog.entries.who-runs-it-bipoc-tag.body":
    "Quem é dono pode agora marcar um espaço como gerido por pessoas BIPOC, e o filtro Quem gere do diretório encontra-o.",
  "changelog.entries.local-filters-skip-empty-results.title":
    "Os filtros do Local que não encontram nada ficam desativados",
  "changelog.entries.local-filters-skip-empty-results.body":
    "Com todos os locais carregados, um tipo, necessidade de acesso ou filtro rápido sem resultados deixa de dar para escolher.",
  "changelog.entries.approvals-record-who-and-why.title":
    "As aprovações registam quem e porquê",
  "changelog.entries.approvals-record-who-and-why.body":
    "Acolher alguém pede um motivo, e o separador Decididos mostra quem decidiu e porquê.",
  "changelog.entries.local-filter-chips-stop-flickering.title":
    "Os filtros do Local já não piscam ao escolher",
  "changelog.entries.local-filter-chips-stop-flickering.body":
    "Marcar ou desmarcar um filtro muda-o de uma vez, e o nome nunca se perde no fundo.",
  "changelog.entries.bigger-new-member-photos.title":
    "Vê fotos maiores nos cartões Nova pessoa",
  "changelog.entries.bigger-new-member-photos.body":
    "No telemóvel, o cartão Nova pessoa do feed mostra uma foto maior, com o nome e os pronomes ao lado, um por linha.",
  "changelog.entries.admin-platform-log.title":
    "Vê todas as ações da equipa num só registo",
  "changelog.entries.admin-platform-log.body":
    "Filtra por categoria, período ou membro, e os admins veem também os eventos públicos dos membros.",
  "changelog.entries.admin-platform-log.tag":
    "Ferramenta da equipa: o registo da plataforma",
  "changelog.entries.back-arrow-after-the-more-menu.title":
    "A seta para voltar aparece outra vez depois de abrires uma página pelo Mais",
  "changelog.entries.back-arrow-after-the-more-menu.body":
    "Abrir uma página pelo Mais escondia a seta o resto da visita, em todos os perfis que abrias a seguir.",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.title":
    "Dizer olá já não aumenta o zoom da página no iPhone",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.body":
    "A caixa da mensagem usa texto de 16px, por isso a barra de baixo fica toda no ecrã quando a fechas.",
  "changelog.entries.dropdowns-reach-every-option-on-phones.title":
    "Os menus de escolha abrem mais altos e mostram todas as opções no telemóvel",
  "changelog.entries.dropdowns-reach-every-option-on-phones.body":
    "A última opção já não fica tapada no fundo do ecrã, e a lista mostra mais linhas antes de precisares de deslizar.",
  "changelog.entries.invite-pickers-search-every-connection.title":
    "Os convites procuram em todas as tuas conexões",
  "changelog.entries.invite-pickers-search-every-connection.body":
    "Grupos, eventos, personas, comunidades, listagens e posts no fórum procuram agora em todas as tuas conexões.",
  "changelog.entries.own-messages-stay-yours-after-rename.title":
    "As tuas mensagens ficam do teu lado depois de mudares o nome de utilizador",
  "changelog.entries.own-messages-stay-yours-after-rename.body":
    "As conversas leem logo o teu novo @username, para nada do que enviaste aparecer como da outra pessoa.",
  "changelog.entries.inbox-no-stale-selection-on-phones.title":
    "Os telemóveis já não destacam a última conversa que abriste",
  "changelog.entries.inbox-no-stale-selection-on-phones.body":
    "A caixa de entrada só marca a conversa aberta quando a lista e a conversa estão lado a lado, para nunca parecer por ler.",
  "changelog.entries.gathering-page-shows-cover.title":
    "As páginas dos eventos mostram a foto de capa",
  "changelog.entries.gathering-page-shows-cover.body":
    "A foto que quem organiza carregou abre agora a página como um banner largo por cima do título, também no telemóvel.",
  "changelog.entries.admin-listing-offers-search-members.title":
    "Oferece uma listagem procurando a pessoa pelo nome",
  "changelog.entries.admin-listing-offers-search-members.body":
    "As ofertas de propriedade e os convites para cogerir nas listagens do admin encontram pessoas pelo nome, sem slug.",
  "changelog.entries.dropdowns-clear-sticky-bars.title":
    "As listas abertas ficam por cima das barras fixas",
  "changelog.entries.dropdowns-clear-sticky-bars.body":
    "O seletor de zona do Go together já não esconde o campo de pesquisa por baixo da barra Voltar e Seguinte.",
  "changelog.entries.read-state-sticks.title":
    "As conversas que leste ficam lidas",
  "changelog.entries.read-state-sticks.body":
    "O contador de não lidas já não volta ao reabrir a app, e cada conversa abre onde paraste de ler.",
  "changelog.entries.staff-page-manage-in-place.title":
    "Página Equipa e papéis onde podes agir",
  "changelog.entries.staff-page-manage-in-place.body":
    "Fotos, pesquisa, filtros por nível, um painel que assinala permissões sem titular e gestão em cada linha.",
  "changelog.entries.communities-header-drops-explainer-link.title":
    "O cabeçalho das comunidades ficou mais curto",
  "changelog.entries.communities-header-drops-explainer-link.body":
    "A ligação Como funcionam as comunidades saiu de baixo da saudação, em Minhas comunidades e em Descobrir.",
  "changelog.entries.quest-banner-under-nav.title":
    "As capas das personas de aventura chegam ao topo da página",
  "changelog.entries.quest-banner-under-nav.body":
    "A narração de RPG e outras personas de aventura deixavam uma faixa escura acima da capa; agora sobe até atrás do menu.",
  "changelog.entries.admin-menu-clears-status-bar.title":
    "Os menus da consola de equipa e da redação já se tocam bem no iPhone",
  "changelog.entries.admin-menu-clears-status-bar.body":
    "Na app instalada, as barras de topo ficavam por baixo da hora e da bateria; agora começam abaixo delas.",
  "changelog.entries.hosts-are-going-to-their-own-gathering.title":
    "Quem organiza já vai ao próprio evento",
  "changelog.entries.hosts-are-going-to-their-own-gathering.body":
    "Criar um evento guarda o teu lugar, e a página mostra um painel de organização com acesso a Gerir.",
  "changelog.entries.cohost-picker-reaches-every-connection.title":
    "Adicionar pessoa coanfitriã chega agora a todas as tuas conexões",
  "changelog.entries.cohost-picker-reaches-every-connection.body":
    "Escrever um nome pesquisa todas as tuas conexões, e o que escreveste fica quando escolhes outra pessoa.",
  "changelog.entries.gathering-goes-live-screen.title":
    "Um novo ecrã de celebração quando o teu evento fica no ar",
  "changelog.entries.gathering-goes-live-screen.body":
    "O teu cartão aterra ao lado de um painel mais largo, o visto desenha-se sozinho e a partilha fica junto ao título.",
  "changelog.entries.edit-gathering-capacity.title":
    "Muda a capacidade de um evento depois de publicar",
  "changelog.entries.edit-gathering-capacity.body":
    "Editar detalhes tem agora o seletor de capacidade, e se a aumentares, quem está na lista de espera sobe.",
  "changelog.entries.gathering-invite-reaches-every-connection.title":
    "Convidar membros chega agora a todas as tuas conexões",
  "changelog.entries.gathering-invite-reaches-every-connection.body":
    "A pesquisa procura em todas as tuas conexões, e Carregar mais mostra quem fica além das primeiras vinte.",
  "changelog.entries.share-kit-story-preview-calendar-picker.title":
    "Pré-visualiza a imagem para story e escolhe o calendário depois de publicar",
  "changelog.entries.share-kit-story-preview-calendar-picker.body":
    "Adicionar ao calendário tem Google, Outlook e Yahoo, e a imagem para story aparece primeiro com Descarregar e Partilhar.",
  "changelog.entries.gathering-review-step.title":
    "Uma última revisão antes de o teu evento ir para o ar",
  "changelog.entries.gathering-review-step.body":
    "Um sexto passo mostra tudo o que definiste, com Editar em cada parte, e o botão Publicar passa para lá.",
  "changelog.entries.no-connect-to-yourself.title":
    "O teu próprio evento já não te propõe ligares-te a ti",
  "changelog.entries.no-connect-to-yourself.body":
    "Quando és tu a organizar, o painel de RSVP deixa de mostrar o botão de contacto com a pessoa anfitriã.",
  "changelog.entries.gathering-preview-stays-whole.title":
    "A pré-visualização do evento mantém a altura toda",
  "changelog.entries.gathering-preview-stays-whole.body":
    "Em ecrãs mais baixos, a pré-visualização ao lado de um novo evento já não encolhe até ao título.",
  "changelog.entries.update-card-version-every-deploy.title":
    "O cartão de atualização mostra sempre a versão",
  "changelog.entries.update-card-version-every-deploy.body":
    "Cada atualização mostra agora a versão no cartão, incluindo as publicadas mais tarde no mesmo dia.",
  "changelog.entries.sign-in-welcome-home.title":
    "O início de sessão dá-te as boas-vindas com um Q vivo",
  "changelog.entries.sign-in-welcome-home.body":
    "Pessoas chegam e ligam-se, um aperto de mão de cada vez, até formarem o Q do QueerPulse, com boas-vindas mais calorosas.",
  "changelog.entries.sign-in-back-to-home.title":
    "O início de sessão tem um caminho de volta",
  "changelog.entries.sign-in-back-to-home.body":
    "O início de sessão tem agora uma ligação Voltar ao início no lugar do cabeçalho da marca.",
  "changelog.entries.export-covers-nearly-everything.title":
    "A exportação dos teus dados cobre agora quase toda a tua conta",
  "changelog.entries.export-covers-nearly-everything.body":
    "Definições, secções do perfil, atividade em comunidades e eventos, anúncios e escrita já vêm no teu arquivo.",
  "changelog.entries.erasure-page-for-paused-accounts.title":
    "Contas pausadas veem o que a eliminação vai passar",
  "changelog.entries.erasure-page-for-paused-accounts.body":
    "Se a tua conta estiver pausada, a página de eliminação mostra o que é teu e o que lhe acontece, e deixa-te avançar.",
  "changelog.entries.editor-desk-fits-on-phones.title":
    "As peças da mesa de edição cabem no telemóvel",
  "changelog.entries.editor-desk-fits-on-phones.body":
    "A página da peça já não sai de um ecrã estreito, e as notas do briefing leem-se bem no modo escuro.",
  "changelog.entries.quest-personas-adventurer-look.title":
    "As personas Quest ganham um visual de manual de aventureiro",
  "changelog.entries.quest-personas-adventurer-look.body":
    "Painéis emoldurados, nomes em serifa forte e um botão vermelho, numa versão clara e noutra escura que seguem o teu tema.",
  "changelog.entries.export-covers-your-whole-account.title":
    "A exportação dos teus dados cobre muito mais da tua conta",
  "changelog.entries.export-covers-your-whole-account.body":
    "Habitação, bloqueios e denúncias, sessões, dispositivos e aceitação de políticas já vêm no teu arquivo.",
  "changelog.entries.erasure-leaves-no-trace.title":
    "Apagar a tua conta não deixa rasto",
  "changelog.entries.erasure-leaves-no-trace.body":
    "Os convites já não revelam um endereço apagado, e os teus pedidos de dados não guardam as tuas palavras depois.",
  "changelog.entries.identity-check-after-a-break.title":
    "Confirmar que és tu funciona depois de uma pausa",
  "changelog.entries.identity-check-after-a-break.body":
    "A verificação antes de exportares ou apagares os teus dados renova primeiro a sessão, por isso uma pausa longa não faz mal.",
  "changelog.entries.identity-chips-in-portuguese.title":
    "Identidades e interesses aparecem em português",
  "changelog.entries.identity-chips-in-portuguese.body":
    "As tuas identidades e o que procuras aqui já aparecem em português nas definições e nos perfis.",
  "changelog.entries.consent-banner-stays-clear.title":
    "O aviso de cookies deixa os outros botões livres",
  "changelog.entries.consent-banner-stays-clear.body":
    "A saída rápida e as barras de guardar ficam acima do aviso de cookies, e os avisos de políticas tapam-no até responderes.",
  "changelog.entries.accent-folded-search.title":
    "A pesquisa encontra palavras com ou sem acentos",
  "changelog.entries.accent-folded-search.body":
    "Joao encontra João e saude encontra saúde em comunidades, eventos, sítios, guias, personas e na revista.",
  "changelog.entries.paged-lists-keep-loaded-items.title":
    "As listas guardam o que já carregaste se falhar carregar mais",
  "changelog.entries.paged-lists-keep-loaded-items.body":
    "O feed, o diretório de personas e as vagas de voluntariado mostram Tentar de novo e mantêm tudo o que já carregou.",
  "changelog.entries.camera-and-location-restored.title":
    "O leitor à porta, a câmara no chat e o Perto de mim voltam a funcionar",
  "changelog.entries.camera-and-location-restored.body":
    "Um cabeçalho do site bloqueava a câmara e a localização no próprio QueerPulse; agora permite ambas aqui.",
  "changelog.entries.error-messages-in-portuguese.title":
    "Mensagens de erro em português",
  "changelog.entries.error-messages-in-portuguese.body":
    "Quando algo é recusado, lês o motivo em português, incluindo as verificações antes de publicar.",
  "changelog.entries.update-card-names-version.title":
    "O cartão de atualização mostra a nova versão",
  "changelog.entries.update-card-names-version.body":
    "Quando há uma atualização pronta, o cartão diz-te qual é a versão que vais receber.",
  "changelog.entries.magazine-desk-writer-picker.title":
    "Escolhe quem escreve ao encomendar ou passar uma peça",
  "changelog.entries.magazine-desk-writer-picker.body":
    "A encomenda passa a guardar o valor e o ângulo, e a passagem também pode mudar quem escreve.",
  "changelog.entries.magazine-scheduled-pieces-locked.title":
    "As peças agendadas da revista ficam no lugar até serem publicadas",
  "changelog.entries.magazine-scheduled-pieces-locked.body":
    "Uma peça com data de publicação passa a Pronta e fica aí até alguém da redação cancelar o agendamento.",
  "changelog.entries.magazine-pitch-pass-bell.title":
    "Quem escreve é avisado quando a redação recusa uma proposta",
  "changelog.entries.magazine-pitch-pass-bell.body":
    "Recusar uma proposta do espaço de escrita avisa agora quem a enviou, e cada proposta só recebe uma resposta.",
  "changelog.entries.takedown-notices-and-appeals.title":
    "Recebe um aviso quando algo teu é removido",
  "changelog.entries.takedown-notices-and-appeals.body":
    "O aviso indica o motivo e abre logo o recurso dessa decisão.",
  "changelog.entries.one-appeal-per-decision.title":
    "Cada decisão só pode ser contestada uma vez",
  "changelog.entries.one-appeal-per-decision.body":
    "Uma pessoa moderadora que não fez parte da decisão original revê o caso, e essa decisão é final.",
  "changelog.entries.safer-report-forms.title":
    "Denúncia e bloqueio deixam de vir com uma razão pré-escolhida",
  "changelog.entries.safer-report-forms.body":
    "Denúncias sobre uma comunidade vão agora direto para a moderação da plataforma, que age de forma independente dos donos.",
  "changelog.entries.takedowns-reach-everywhere.title":
    "Um evento retirado deixa de lembrar quem se inscreveu",
  "changelog.entries.takedowns-reach-everywhere.body":
    "Também sai dos calendários subscritos, e uma oportunidade de voluntariado removida desaparece das listas.",
  "changelog.entries.my-reports-show-what.title":
    "Vê do que trata cada uma das tuas denúncias",
  "changelog.entries.my-reports-show-what.body":
    "Cada entrada passa a dizer se é sobre uma publicação, uma mensagem, um membro ou outra coisa.",
  // Section 11, core member journeys (PRD-01..PRD-18).
  // Menus para bares, cafés e restaurantes, 23 Set 2026.
  "changelog.entries.lighter-first-load.title":
    "As páginas abrem mais depressa na primeira visita",
  "changelog.entries.lighter-first-load.body":
    "Cerca de 480 KB a menos de JavaScript antes do primeiro ecrã, porque os dados de demonstração só carregam onde são usados.",
  "changelog.entries.dark-mode-chip-washes.title":
    "As etiquetas do fórum, eventos e parceiros aparecem no modo escuro",
  "changelog.entries.dark-mode-chip-washes.body":
    "Os fundos tingidos e os discos dos ícones de bloquear e silenciar seguem agora o tema e leem-se bem no fundo escuro.",
  "changelog.entries.mobile-app-bar-search.title":
    "A pesquisa está agora na barra do topo no telemóvel",
  "changelog.entries.mobile-app-bar-search.body":
    "Um toque abre a pesquisa no telemóvel, e quem visita já não vê uma ligação de Pesquisa que só leva ao início de sessão.",
  "changelog.entries.enquiries-share-first-contact-composer.title":
    "Pedidos ao diretório e à habitação usam o compositor de mensagens comum",
  "changelog.entries.enquiries-share-first-contact-composer.body":
    "Ambos avisam antes de partilhares um telefone ou IBAN e guardam o rascunho quando o envio falha.",
  "changelog.entries.homepage-member-feed-cta.title":
    "Quem é membro tem na página inicial um caminho de volta ao feed",
  "changelog.entries.homepage-member-feed-cta.body":
    "Com sessão iniciada, os botões do topo e do fim dizem Ir para o teu feed, onde antes ofereciam um convite.",
  "changelog.entries.private-message-files-out-of-media-console.title":
    "Os ficheiros das mensagens privadas ficam fora da consola de media",
  "changelog.entries.private-message-files-out-of-media-console.body":
    "O navegador de media da equipa ignora fotos e documentos enviados em DMs, e cada eliminação forçada regista quem a fez.",
  "changelog.entries.housing-group-join-requests-reach-staff.title":
    "Os pedidos de entrada em grupos de habitação chegam à fila da equipa",
  "changelog.entries.housing-group-join-requests-reach-staff.body":
    "A moderação é avisada, e esconder um anúncio de grupo pede uma razão que chega a quem o publicou.",
  "changelog.entries.staff-queues-show-load-errors.title":
    "As filas da equipa avisam quando não conseguem carregar",
  "changelog.entries.staff-queues-show-load-errors.body":
    "O painel, a fila de convites e a lista de pessoas mostram um erro com um botão para tentar outra vez.",
  "changelog.entries.chat-list-keeps-opened-chats-in-place.title":
    "A lista de conversas mantém as abertas no lugar",
  "changelog.entries.chat-list-keeps-opened-chats-in-place.body":
    "Conversas abertas mais abaixo ficam no sítio ao carregar mais, e ficheiros e stickers antigos aparecem bem.",
  "changelog.entries.taken-down-communities-stay-closed.title":
    "Comunidades retiradas e tópicos restritos ficam fechados",
  "changelog.entries.taken-down-communities-stay-closed.body":
    "Uma comunidade retirada recusa novas publicações e respostas, e os alertas param quando perdes acesso a um tópico.",
  "changelog.entries.work-taxonomy-isco.title":
    "Áreas de trabalho das vagas e dos perfis refeitas com base na ISCO-08",
  "changelog.entries.work-taxonomy-isco.body":
    "Vagas e perfis partilham 43 áreas sem opção Outro, e o quadro de vagas filtra por grupo de áreas.",
  "changelog.entries.shared-values-search-from-first-letter.title":
    "As pesquisas de valores e de ofícios filtram logo à primeira letra",
  "changelog.entries.shared-values-search-from-first-letter.body":
    "Os dois seletores procuram o início das palavras e a lista de ofícios da persona encolhe e desliza com suavidade.",
  "changelog.entries.community-edit-saves-without-values.title":
    "A edição da comunidade diz o que falta para guardar",
  "changelog.entries.community-edit-saves-without-values.body":
    "Um Guardar desativado mostra os campos obrigatórios vazios, e comunidades sem valores partilhados já guardam.",
  "changelog.entries.like-forum-threads-from-feed.title":
    "Gosta de tópicos do fórum diretamente no feed",
  "changelog.entries.like-forum-threads-from-feed.body":
    "O coração num cartão do fórum no teu feed é o gosto do próprio tópico, com a mesma contagem.",
  "changelog.entries.sheets-stay-put-on-iphone.title":
    "As janelas deslizantes ficam no lugar no iPhone",
  "changelog.entries.sheets-stay-put-on-iphone.body":
    "Chegar ao fim de uma janela, como o cartão de uma comunidade só para membros, já não a arrasta para fora do ecrã.",
  "changelog.entries.onboarding-community-join.title":
    "Juntar-te a comunidades na configuração inicial volta a funcionar",
  "changelog.entries.onboarding-community-join.body":
    "As comunidades com regras mostram-nas antes de entrares, e cada adesão diz-te como correu.",
  "changelog.entries.forward-to-any-group.title":
    "Reencaminha uma mensagem para qualquer um dos teus grupos",
  "changelog.entries.forward-to-any-group.body":
    "O seletor de reencaminhar encontra agora qualquer grupo teu pelo nome, esteja onde estiver na tua caixa.",
  "changelog.entries.mentions-respect-private-spaces.title":
    "Menções em comunidades privadas e tópicos restritos ficam lá dentro",
  "changelog.entries.mentions-respect-private-spaces.body":
    "Uma menção aí só notifica quem pode ler a publicação, e os nomes só aparecem onde os consegues ver.",
  "changelog.entries.emoji-safe-captions.title":
    "Legendas e excertos mantêm todos os emojis inteiros",
  "changelog.entries.emoji-safe-captions.body":
    "Uma legenda que acaba num emoji no limite de tamanho é enviada, e edições antigas mostram o que escreveste.",
  "changelog.entries.stickers-in-portuguese.title":
    "Os stickers trazem os nomes em português",
  "changelog.entries.stickers-in-portuguese.body":
    "Os nomes dos stickers seguem a tua língua nas conversas e pré-visualizações, e a pesquisa de emojis iguala a dos stickers.",
  "changelog.entries.open-chats-stay-current.title":
    "As conversas abertas mantêm-se atualizadas",
  "changelog.entries.open-chats-stay-current.body":
    "Nomes, afixados, silenciados e membros mudam logo, e reenviar ou reencaminhar leva-te à mensagem mais recente.",
  "changelog.entries.going-visibility-honoured.title":
    "Quem pode ver que vais já funciona",
  "changelog.entries.going-visibility-honoured.body":
    "As minhas conexões e Só quem organiza tiram-te das listas e da atividade do perfil; quem organiza vê as notas.",
  "changelog.entries.go-together-member-safety.title":
    "Bloqueia ou denuncia uma pessoa do teu grupo do Vamos juntes",
  "changelog.entries.go-together-member-safety.body":
    "As conversas dos grupos mostram só o primeiro nome, também nas menções e notificações.",
  "changelog.entries.go-together-host-changes.title":
    "Quem organiza pode desligar o Vamos juntes ou mudar uma pergunta com justiça",
  "changelog.entries.go-together-host-changes.body":
    "Quem está à espera fica a saber porquê, e quem respondeu a uma pergunta alterada volta a responder.",
  "changelog.entries.go-together-sturdier.title":
    "Os grupos do Vamos juntes aguentam-se melhor",
  "changelog.entries.go-together-sturdier.body":
    "Os grupos nunca passam de cinco, sair depois do início mantém a revelação e eventos apagados fecham as conversas.",
  "changelog.entries.notifications-sync-across-screens.title":
    "As notificações ficam sincronizadas entre ecrãs",
  "changelog.entries.notifications-sync-across-screens.body":
    "Ler ou limpar uma notificação num dispositivo atualiza o sino em todos os outros separadores e dispositivos que tens abertos.",
  "changelog.entries.directory-cards-fit-long-names.title":
    "Os cartões do diretório aguentam nomes longos e colunas estreitas",
  "changelog.entries.directory-cards-fit-long-names.body":
    "Avaliação compacta, nomes em duas linhas e etiquetas numa só linha; no telemóvel, os sítios perto deslizam de lado.",
  "changelog.entries.persona-craft-search.title":
    "Pesquisa o teu ofício pelo nome ao começar uma nova persona",
  "changelog.entries.persona-craft-search.body":
    "O primeiro passo está mais largo, oferece Por ofício ou Copiar uma, e ajuda-te a escolher o mais parecido quando nada serve.",
  "changelog.entries.listings-queue-table.title":
    "A fila de moderação de espaços é agora uma tabela fácil de percorrer",
  "changelog.entries.listings-queue-table.body":
    "Cada linha mostra foto, categoria e autor, com uma ação principal e as restantes no menu.",
  "changelog.entries.listing-actions-menu-animates.title":
    "O menu de mais ações na fila de espaços abre e fecha com suavidade",
  "changelog.entries.listing-actions-menu-animates.body":
    "Cresce a partir do botão de três pontos e recolhe-se nele, e aparece logo com o movimento reduzido ligado.",
  "changelog.entries.added-listing-next-steps.title":
    "Adicionar um espaço termina com um link para ele e um atalho para o próximo",
  "changelog.entries.added-listing-next-steps.body":
    "A equipa começa o próximo espaço num clique, e abre no diretório um que publicou logo à primeira.",
  "changelog.entries.empty-search-dropdowns-stay-on-top.title":
    "Os menus ficam por cima quando a pesquisa não encontra nada",
  "changelog.entries.empty-search-dropdowns-stay-on-top.body":
    "O seletor de bairro ao registar um espaço, e o filtro de convites do admin, ficam acima do campo seguinte.",
  "changelog.entries.badge-notifications-open-the-badge.title":
    "As notificações de crachá abrem o crachá que ganhaste",
  "changelog.entries.badge-notifications-open-the-badge.body":
    "Ao tocar numa, vais para a página de emblemas com esse crachá aberto; uma subida de nível também te leva lá.",
  "changelog.entries.listing-review-keeps-line-breaks.title":
    "O passo de revisão do espaço mantém as quebras de linha",
  "changelog.entries.listing-review-keeps-line-breaks.body":
    "Os parágrafos e quebras de linha da tua descrição aparecem na revisão final, como na pré-visualização.",
  "changelog.entries.persona-takedowns-take-effect.title":
    "As remoções da moderação passam a esconder personas",
  "changelog.entries.persona-takedowns-take-effect.body":
    "Uma persona removida sai do diretório, da pesquisa e da sua página, e as personas privadas ficam fora dos perfis.",
  "changelog.entries.persona-renames-stay-live.title":
    "Mudar o endereço de uma persona mantém-na no ar",
  "changelog.entries.persona-renames-stay-live.body":
    "Os links antigos reencaminham durante 30 dias, e passar a pseudónimo começa do zero, sem seguidores nem recomendações.",
  "changelog.entries.persona-editor-save-conflicts.title":
    "O editor de personas avisa quando alguém guardou primeiro",
  "changelog.entries.persona-editor-save-conflicts.body":
    "Uma gravação que apagaria alterações mais recentes de outra pessoa para, e Recarregar traz a versão mais recente.",
  "changelog.entries.unclaimed-listings-take-no-questions.title":
    "Espaços sem dono deixam de receber perguntas",
  "changelog.entries.unclaimed-listings-take-no-questions.body":
    "Sem ninguém para responder, um espaço sem dono esconde a caixa de perguntas e, se vazia, a secção inteira.",
  "changelog.entries.mailbox-staff-names-stay-private.title":
    "Personas não ligadas nunca mostram quem respondeu",
  "changelog.entries.mailbox-staff-names-stay-private.body":
    "As respostas de uma persona que mantém em privado quem a gere já não mostram nenhum primeiro nome, nem no ecrã bloqueado.",
  "changelog.entries.suggested-places-notify-suggesters.title":
    "Os lugares sugeridos agora avisam-te por notificação",
  "changelog.entries.suggested-places-notify-suggesters.body":
    "Publicação, perguntas, revisões e remoções chegam na tua língua, com ligação e um formulário rápido de correção.",
  "changelog.entries.ambassador-grant-history.title":
    "A página de pessoas embaixadoras ganha histórico e paginação",
  "changelog.entries.ambassador-grant-history.body":
    "A equipa vê o registo de cada pessoa, as vantagens mostram o limite real de convites e o lugar da equipa acaba com o cargo.",
  "changelog.entries.therapist-registration-self-declared.title":
    "Números de cédula de terapeutas aparecem como autodeclarados",
  "changelog.entries.therapist-registration-self-declared.body":
    "O visto verde desapareceu e “Também vale a pena ver” agora roda por página, sem lugares fixos para ninguém.",
  "changelog.entries.member-profiles-respect-hiding.title":
    "Quem se afasta ou é removido continua escondido",
  "changelog.entries.member-profiles-respect-hiding.body":
    "Links antigos, filtros do diretório e listas de votos respeitam desativações, remoções, bios privadas e zonas ocultas.",
  "changelog.entries.membership-cards-respect-suspension.title":
    "Os cartões de membro deixam de ser válidos para quem está suspenso",
  "changelog.entries.membership-cards-respect-suspension.body":
    "A porta e o check-in dos eventos recusam quem está suspenso, por cartão ou nome, e a foto segue o teu interruptor de foto.",
  "changelog.entries.community-rosters-respect-blocks.title":
    "As listas de membros das comunidades respeitam bloqueios",
  "changelog.entries.community-rosters-respect-blocks.body":
    "Quem bloqueaste, ou quem te bloqueou, sai das listas de membros das comunidades; a moderação continua a ver todos.",
  "changelog.entries.forum-review-queue.title":
    "As conversas em revisão têm uma fila para a equipa",
  "changelog.entries.forum-review-queue.body":
    "A moderação aprova ou recusa em Revisão do fórum, com uma nota opcional para quem escreveu.",
  "changelog.entries.forum-privacy-everywhere.title":
    "Conversas anónimas, agendadas e com aviso ficam assim em todo o lado",
  "changelog.entries.forum-privacy-everywhere.body":
    "O feed, os temas, os perfis, a pesquisa e as notificações escondem autorias ocultas, conversas por publicar e avisos.",
  "changelog.entries.homepage-faces-respect-privacy.title":
    "A página inicial só mostra quem escolheu aparecer",
  "changelog.entries.homepage-faces-respect-privacy.body":
    "As caras das comunidades na página inicial deixam de fora perfis privados, escondidos, suspensos e fotos desligadas.",
  "changelog.entries.town-square-cross-posting.title":
    '"Mostrar também na praça" já funciona',
  "changelog.entries.town-square-cross-posting.body":
    "Uma conversa de comunidade que partilhas na praça fica legível em todo o fórum, e as respostas ficam na comunidade.",
  "changelog.entries.forum-co-author-consent.title":
    "Quem foi creditado pode tirar o nome de uma conversa",
  "changelog.entries.forum-co-author-consent.body":
    "Não dá para creditar alguém que te bloqueou, e quem foi creditado tira o nome no menu da publicação.",
  "changelog.entries.forum-drafts-and-polls-hold.title":
    "Os rascunhos do fórum guardam bem e as sondagens contam um voto",
  "changelog.entries.forum-drafts-and-polls-hold.body":
    "O guardar automático recupera de conflitos e guarda quando sais, e os prazos agendados contam a partir da publicação.",
  "changelog.entries.erasure-keeps-forum-replies.title":
    "Sair do QueerPulse mantém as respostas das outras pessoas",
  "changelog.entries.erasure-keeps-forum-replies.body":
    "As conversas que começaste ficam sem o teu nome onde houve respostas, e as que estavam por publicar são apagadas.",
  "changelog.entries.sticker-search.title":
    "Pesquisa stickers por nome ou palavra-chave",
  "changelog.entries.sticker-search.body":
    "Escreve no seletor para encontrar um sticker em todos os packs. Os nomes já aparecem também em português.",
  "changelog.entries.notifications-say-what-happened.title":
    "Cada notificação diz agora o que aconteceu",
  "changelog.entries.notifications-say-what-happened.body":
    "Trinta e uma notificações genéricas dizem agora do que tratam, e as recusas mostram o motivo da moderação.",
  "changelog.entries.notification-boundaries-hold.title":
    "As notificações respeitam os teus limites",
  "changelog.entries.notification-boundaries-hold.body":
    "Fotos ocultas, pessoas bloqueadas e palavras removidas ficam fora do sino, das menções e da exportação de dados.",
  "changelog.entries.gathering-reminders-follow-settings.title":
    "Os lembretes de eventos seguem as tuas definições",
  "changelog.entries.gathering-reminders-follow-settings.body":
    "Os lembretes respeitam o teu interruptor e as pré-visualizações ocultas, nomeiam o evento e abrem-no na tua língua.",
  "changelog.entries.notification-bell-reads-unread-count.title":
    "Os leitores de ecrã ouvem quantas estão por ler",
  "changelog.entries.notification-bell-reads-unread-count.body":
    "O sino anuncia quantas notificações são novas, e cada linha por ler di-lo.",
  "changelog.entries.group-history-from-join.title":
    "Novos membros de um grupo veem as mensagens a partir da entrada",
  "changelog.entries.group-history-from-join.body":
    "Os links de convite de grupo expiram agora ao fim de 7 dias, e o painel do link mostra quando o teu termina.",
  "changelog.entries.private-chat-mentions-stay-private.title":
    "Menções e pré-visualizações em conversas privadas ficam privadas",
  "changelog.entries.private-chat-mentions-stay-private.body":
    "Só quem está na conversa recebe as menções, e as pré-visualizações ignoram mensagens de quem bloqueaste ou após saíres.",
  "changelog.entries.sign-out-clears-message-drafts.title":
    "Terminar sessão apaga as mensagens por enviar e os rascunhos",
  "changelog.entries.sign-out-clears-message-drafts.body":
    "Quem usar o dispositivo a seguir não encontra mensagens a meio, mesmo que nunca tenhas aberto as Mensagens.",
  "changelog.entries.jump-to-any-message.title":
    "Salta para qualquer mensagem, por mais antiga que seja",
  "changelog.entries.jump-to-any-message.body":
    "Resultados e links abrem a conversa certa além das primeiras 30, e as legendas das fotos podem ser editadas e pesquisadas.",
  "changelog.entries.gated-community-joining.title":
    "Entrar em comunidades fechadas volta a funcionar",
  "changelog.entries.gated-community-joining.body":
    "Podes ler as regras da casa, pedir para entrar ou aceitar um convite, e ver ou retirar o teu pedido pendente.",
  "changelog.entries.community-invites-expire.title":
    "Os convites para comunidades agora expiram e respeitam bloqueios",
  "changelog.entries.community-invites-expire.body":
    "Os convites duram 30 dias e deixam de valer se quem o enviou sair da moderação ou se uma das pessoas bloquear a outra.",
  "changelog.entries.community-reads-follow-moderation.title":
    "Comunidades escondidas e arquivadas ficam mesmo fechadas",
  "changelog.entries.community-reads-follow-moderation.body":
    "Numa comunidade escondida, publicações e lista fecham-se a quem é de fora; numa arquivada, manténs a Biblioteca e o pulso.",
  "changelog.entries.feed-tab-switch-no-stale-cards.title":
    "Os separadores do feed deixam de mostrar de relance os cartões do separador anterior",
  "changelog.entries.feed-tab-switch-no-stale-cards.body":
    "Um separador que ainda está a carregar mostra agora espaços reservados até chegarem as publicações dele.",
  "changelog.entries.admin-edit-ownerless-listing.title":
    "Admins editam um anúncio sem dono a partir da página dele",
  "changelog.entries.admin-edit-ownerless-listing.body":
    "A faixa de moderação num anúncio que ainda ninguém gere tem agora um botão Editar anúncio para admins.",
  "changelog.entries.profile-recognition-in-rail.title":
    "Nível e emblemas passam para baixo da foto do perfil",
  "changelog.entries.profile-recognition-in-rail.body":
    "No computador, nível, emblemas e vantagens vão para a coluna da esquerda, acima dos sinais de confiança.",
  "changelog.entries.update-ready-card.title":
    "Um cartão mais calmo quando há atualização",
  "changelog.entries.update-ready-card.body":
    "Fica no canto inferior direito, e O que mudou recarrega-te direto para esta página.",
  "changelog.entries.one-loader-on-first-load.title":
    "Um só ecrã de carregamento ao abrir",
  "changelog.entries.one-loader-on-first-load.body":
    "A marca a juntar-se e o nome QueerPulse levam-te da verificação da sessão até à página numa só espera contínua.",
  "changelog.entries.work-picker-smooth-motion.title":
    "Escolhe o teu trabalho com movimento suave",
  "changelog.entries.work-picker-smooth-motion.body":
    "Os chips entram e saem, a lista de funções abre-se e os botões deslizam, no registo, nas Definições e no perfil.",
  "changelog.entries.guidelines-checkbox-opens-guidelines.title":
    "Tocar na caixa das diretrizes abre as diretrizes",
  "changelog.entries.guidelines-checkbox-opens-guidelines.body":
    "No onboarding e no pedido de convite, a caixa de consentimento bloqueada abre as diretrizes para leres em vez de abanar.",
  "changelog.entries.editor-desk-redesign.title":
    "A redação é reconstruída em quatro secções",
  "changelog.entries.editor-desk-redesign.body":
    "Uma tabela agrupada com uma coluna fixa, um painel de consulta rápida e uma vista de quadro com arrastar e largar.",
  "changelog.entries.editor-desk-planning-tools.title":
    "Novas ferramentas de planeamento na redação",
  "changelog.entries.editor-desk-planning-tools.body":
    "Um calendário de fecho, previsão da edição, tempo em cada fase, vistas guardadas e presença nas peças.",
  "changelog.entries.editor-desk-workflow.title":
    "Datas de fecho, insistências e triagem de propostas",
  "changelog.entries.editor-desk-workflow.body":
    "As ações em lote insistem com quem escreve, uma pessoa de cada vez, e uma peça publicada só sai ao ser despublicada.",
  "changelog.entries.editor-desk-due-dates-and-shortcuts.title":
    "Prazos definidos diretamente na tabela da redação",
  "changelog.entries.editor-desk-due-dates-and-shortcuts.body":
    "As peças sem data ganham um seletor na própria linha, os atalhos de uma tecla podem ser desligados e os decks ligados publicam pelo controlo de cuidado da peça.",
  "changelog.entries.onboarding-steps-arrive-sharp.title":
    "Os passos do registo chegam nítidos",
  "changelog.entries.onboarding-steps-arrive-sharp.body":
    "Cada passo aparece agora com o texto nítido desde o primeiro instante, onde antes começava desfocado.",
  "changelog.entries.invite-flat-on-phones.title":
    "A página de convite fica lisa no telemóvel",
  "changelog.entries.invite-flat-on-phones.body":
    'Ocupa o ecrã todo e desliza como uma página, e "Ainda não tens 18?" abre agora dentro do próprio convite.',
  "changelog.entries.onboarding-age-asked-once.title":
    "O registo pergunta a idade uma vez",
  "changelog.entries.onboarding-age-asked-once.body":
    "Confirmas que tens 18 anos ou mais antes de entrar com o Google, por isso o passo das diretrizes já não pergunta outra vez.",
  "changelog.entries.directory-card-shows-tags.title":
    "Os cartões do diretório mostram as etiquetas e o preço",
  "changelog.entries.directory-card-shows-tags.body":
    "Os cartões da página Local mostram o nível de preço e as primeiras etiquetas, tal como a pré-visualização ao criar o anúncio.",
  "changelog.entries.meet-ping-404.title": "Conhece Ping, numa nova página 404",
  "changelog.entries.meet-ping-404.body":
    "Ping procura a página em falta, segue o teu cursor e sugere pesquisa e sítios populares.",
  "changelog.entries.calm-crash-page.title":
    "O ecrã de erro é agora uma página inteira e calma",
  "changelog.entries.calm-crash-page.body":
    "Um pulso a respirar, a garantia de que o que guardaste está a salvo e a opção de recarregar se falhar.",
  "changelog.entries.branded-page-loader.title":
    "Os ecrãs de carregamento pulsam com a marca QueerPulse",
  "changelog.entries.branded-page-loader.body":
    "Adeus ao spinner simples: a marca junta os seus pontos enquanto ondas coral saem do centro.",
  "changelog.entries.forum-new-post-tags-from-list.title":
    "Novos posts escolhem etiquetas da lista do fórum",
  "changelog.entries.forum-new-post-tags-from-list.body":
    "Pesquisa a lista, toca numa sugestão ou vê todas as etiquetas por grupo, e cada post fica numa etiqueta filtrável.",
  "changelog.entries.directory-drops-member-age-filter.title":
    "Filtro de tempo na comunidade saiu do diretório",
  "changelog.entries.directory-drops-member-age-filter.body":
    "A barra de filtros de membros já não mostra o intervalo de anos na QueerPulse, ficam os filtros que usas mesmo.",
  "changelog.entries.volunteer-card-community-avatar.title":
    "As vagas de voluntariado mostram o avatar da comunidade",
  "changelog.entries.volunteer-card-community-avatar.body":
    "Uma vaga publicada por uma comunidade leva a imagem dela, e a vaga de um parceiro mostra a marca desse parceiro.",
  "changelog.entries.blip-and-tea-sticker-packs.title":
    "Dois novos packs de stickers: o Blip e Chá, indiretas e brilho",
  "changelog.entries.blip-and-tea-sticker-packs.body":
    "O Blip tem 22 estados de espírito em qualquer cor ou bandeira e o calão queer ganha 12 stickers na cor que escolheres.",
  "changelog.entries.page-change-no-flash.title":
    "Mudar de página já não mostra a página antiga por cima da nova",
  "changelog.entries.page-change-no-flash.body":
    "A página antiga sai logo, a navegação fica no lugar enquanto a página carrega e a nova aparece quando está pronta.",
  "changelog.entries.profile-staff-shield-icon.title":
    "O selo de equipa nos perfis passa a ser um escudo ao lado do nome",
  "changelog.entries.profile-staff-shield-icon.body":
    "Passa o cursor, toca ou foca o escudo para ver a função; a linha sob o nome fica só com função e pronomes.",
  "changelog.entries.feed-tab-footer-steady.title":
    "Trocar de separador no feed já não faz o rodapé saltar",
  "changelog.entries.feed-tab-footer-steady.body":
    "O feed desliza diretamente para a altura real do novo separador e o rodapé assenta num só movimento.",
  "changelog.entries.directory-map-single-load.title":
    "O mapa do diretório Local carrega numa só revelação suave",
  "changelog.entries.directory-map-single-load.body":
    "A animação de carregamento corre uma única vez, do primeiro instante até o mapa assentar.",
  "changelog.entries.local-multi-place-types.title":
    "Escolhe vários tipos de lugar de uma vez no diretório Local",
  "changelog.entries.local-multi-place-types.body":
    "Cada tipo ganha o seu chip removível, e o Limpar tudo e a gaveta Refinar agora animam com suavidade.",
  "changelog.entries.map-photo-pins.title":
    "Os pinos do mapa de Lisboa mostram a foto e o nome de cada sítio",
  "changelog.entries.map-photo-pins.body":
    "Cada foto tem o anel da categoria, os grupos mostram a mistura e um pino tocado abre um cartão com o bairro.",
  "changelog.entries.map-holds-zoom-leaving-place.title":
    "O mapa fica onde está quando voltas a todos os locais",
  "changelog.entries.map-holds-zoom-leaving-place.body":
    "Fechar o cartão de um local mantém o zoom e o bairro, e os outros pinos voltam a aparecer à volta.",
  "changelog.entries.map-fullscreen-search.title":
    "Pesquisa e filtra sem sair do mapa em ecrã inteiro",
  "changelog.entries.map-fullscreen-search.body":
    'No computador, a pesquisa, "Usar a minha localização" e Refinar ficam por cima do mapa em ecrã inteiro.',
  "changelog.entries.map-streets-read-clearly.title":
    "As ruas do mapa são mais fáceis de seguir",
  "changelog.entries.map-streets-read-clearly.body":
    "Todas as ruas passam a brancas entre quarteirões suaves, e os limites das freguesias somem quando aproximas.",
  "changelog.entries.map-parish-follows-the-pin.title":
    "As freguesias do mapa contam os sítios pela posição do pin",
  "changelog.entries.map-parish-follows-the-pin.body":
    "Um anúncio cujo bairro indica outra zona aparece na freguesia onde o pin está.",
  "changelog.entries.admin-member-search-whole-directory.title":
    "A pesquisa de membros na administração encontra toda a gente",
  "changelog.entries.admin-member-search-whole-directory.body":
    "Pesquisa o diretório inteiro no servidor, por isso encontra também quem só aparecia com Mostrar mais.",
  "changelog.entries.focus-and-glossary-language-fixes.title":
    "O foco do teclado fica na página e as etiquetas do glossário seguem a língua",
  "changelog.entries.focus-and-glossary-language-fixes.body":
    "Páginas com esqueleto de carregamento mantêm o foco lá dentro e os cabeçalhos de admin já não encolhem no telemóvel.",
  "changelog.entries.admin-guide-and-glossary-preview.title":
    "Pré-visualiza guias e termos do glossário na consola de admin",
  "changelog.entries.admin-guide-and-glossary-preview.body":
    "Quem edita lê um guia ainda por rever tal como os leitores o vão ver, e confere um termo em inglês e português.",
  "changelog.entries.queerpulse-ambassadors.title":
    "A equipa pode nomear pessoas embaixadoras QueerPulse",
  "changelog.entries.queerpulse-ambassadors.body":
    "As pessoas embaixadoras ganham uma etiqueta junto ao nome, mais 10 convites por mês e um círculo privado com cartão próprio.",
  "changelog.entries.volunteer-org-typed-or-linked.title":
    "Ao publicar voluntariado, escreve a organização ou associa uma tua",
  "changelog.entries.volunteer-org-typed-or-linked.body":
    "Só podes associar parceiros que geres e comunidades que moderas, e a publicação mostra o nome associado.",
  "changelog.entries.volunteer-why-it-matters-upfront.title":
    "Ao publicar voluntariado, porque é que importa aparece logo",
  "changelog.entries.volunteer-why-it-matters-upfront.body":
    "Porque é que a função importa e para quem é indicada aparecem logo a seguir ao essencial, e continuam opcionais.",
  "changelog.entries.volunteer-cause-and-commitment-pickers.title":
    "Escolha de causa e compromisso mais clara ao publicar uma função",
  "changelog.entries.volunteer-cause-and-commitment-pickers.body":
    "As causas ocupam o formulário todo, com contagem e a causa principal; os dois níveis mostram o que significam.",
  "changelog.entries.volunteer-role-edits-save-only-changes.title":
    "Editar uma oportunidade de voluntariado ganha Guardar e fechar",
  "changelog.entries.volunteer-role-edits-save-only-changes.body":
    "Guardar fica esbatido até mudares alguma coisa, e o novo botão Guardar e fechar guarda e leva-te de volta à oportunidade.",
  "changelog.entries.profile-photos-keep-your-framing.title":
    "As fotos de perfil ficam com o enquadramento que escolhes",
  "changelog.entries.profile-photos-keep-your-framing.body":
    "A foto reenquadrada fica assim em todo o lado, e o ecrã de reenquadrar mostra-a em redondo e em quadrado.",
  "changelog.entries.community-guidelines-in-mod-tools.title":
    "As ferramentas de moderação mostram os valores partilhados de cada comunidade",
  "changelog.entries.community-guidelines-in-mod-tools.body":
    "Pedidos de entrada e denúncias listam os valores com que moderas, e num espaço os herdados vêm primeiro.",
  "changelog.entries.messages-badge-matches-inbox.title":
    "O contador de mensagens bate sempre certo com a tua caixa",
  "changelog.entries.messages-badge-matches-inbox.body":
    "Depois de perderes a ligação, uma conversa que abres conta como lida quando chegas à mensagem mais recente.",
  "changelog.entries.directory-search-finds-professions.title":
    "Encontra membros pelo que fazem",
  "changelog.entries.directory-search-finds-professions.body":
    "Escreve uma profissão ou área na pesquisa do diretório, como enfermagem ou design, para veres quem a faz.",
  "changelog.entries.search-roles-when-picking-work.title":
    "Pesquisa a tua função quando dizes o que fazes",
  "changelog.entries.search-roles-when-picking-work.body":
    "Escreve uma função ou área ao criar conta, no perfil ou nas Definições e vê tudo o que existe, por área.",
  "changelog.entries.screen-info-chips-retired.title":
    "Os títulos das páginas perdem o botão de informação",
  "changelog.entries.screen-info-chips-retired.body":
    'As janelas "Como usar" saíram de 40 ecrãs; nas Comunidades, Como funcionam as comunidades fica como link.',
  "changelog.entries.decided-invite-requests-fold-and-revoke.title":
    "Pedidos de convite decididos arrumam-se, filtram-se e revogam-se",
  "changelog.entries.decided-invite-requests-fold-and-revoke.body":
    "Os pedidos decididos abrem fechados, filtram-se pela ligação usada, e uma ligação ativa pode ser revogada.",
  "changelog.entries.tag-fields-match-everywhere.title":
    "Os campos de etiquetas são iguais em todo o lado",
  "changelog.entries.tag-fields-match-everywhere.body":
    "As etiquetas entram e deslizam no teu perfil, pronomes, Disponível para, competências, fórum e anúncios.",
  "changelog.entries.suggested-places-held-by-queerpulse.title":
    "Os sítios sugeridos ficam com a QueerPulse até o negócio os reclamar",
  "changelog.entries.suggested-places-held-by-queerpulse.body":
    "O teu nome fica fora do sítio que sugeres, e a equipa pode editá-lo, publicá-lo e entregá-lo ao dono.",
  "changelog.entries.list-business-more-neighbourhoods.title":
    "Mais bairros ao listar um negócio",
  "changelog.entries.list-business-more-neighbourhoods.body":
    "A lista passa de 15 para 50 zonas, com Belém, Chiado, Parque das Nações, Almada, Cascais e Sintra.",
  "changelog.entries.profile-actions-toolbar.title":
    "As ações do perfil passaram para uma barra discreta",
  "changelog.entries.profile-actions-toolbar.body":
    "Editar, pré-visualizar e o menu ficam no canto superior direito no computador, e numa linha sob o teu nome no telemóvel.",
  "changelog.entries.go-together.title":
    "Vamos juntes: entra num pequeno grupo quando vais a um evento a sós",
  "changelog.entries.go-together.body":
    "Responde a um questionário curto, entra num evento e chega com 4 ou 5 pessoas com quem tens afinidade.",
  "changelog.entries.friendly-businesses-keep-their-listing.title":
    "Os negócios que acolhem pessoas LGBTQ+ mantêm o seu anúncio",
  "changelog.entries.friendly-businesses-keep-their-listing.body":
    "Os membros já lhes podem enviar mensagens, e ninguém pode reclamar um anúncio que o dono já gere.",
  "changelog.entries.standalone-personas-need-own-address.title":
    "Personas independentes precisam de endereço próprio",
  "changelog.entries.standalone-personas-need-own-address.body":
    "Escolhes um nome /p/ antes de guardar, abrir ao vivo ou publicar, e o tipo de persona sozinho não serve.",
  "changelog.entries.map-pin-follows-card-hover.title":
    "Os pinos do mapa acendem enquanto percorres a lista",
  "changelog.entries.map-pin-follows-card-hover.body":
    "Passa o rato ou navega com o teclado por um cartão e o pino cresce com um halo coral, ou o seu grupo.",
  "changelog.entries.practice-pages-one-place-per-fact.title":
    "As páginas de prática pedem cada detalhe uma vez",
  "changelog.entries.practice-pages-one-place-per-fact.body":
    "Valores, disponibilidade e formação têm agora um só lugar; respostas antigas ficam visíveis até as moveres ou limpares.",
  "changelog.entries.slimmer-phone-save-bar.title":
    "Uma barra de guardar mais fina no telemóvel",
  "changelog.entries.slimmer-phone-save-bar.body":
    "As alterações por guardar cabem numa linha com Descartar e Guardar, e a Pré-visualização passou para o topo.",
  "changelog.entries.persona-page-in-one-place.title":
    "Edita toda a página da persona num só sítio",
  "changelog.entries.persona-page-in-one-place.body":
    "Cada secção e foto está agora nos capítulos dos Blocos da página, pela ordem da tua página, em todas as personas.",
  "changelog.entries.every-job-in-the-work-picker.title":
    "Todas as profissões no seletor de trabalho",
  "changelog.entries.every-job-in-the-work-picker.body":
    "Mais 180 funções em onze novas áreas, uma opção Neste momento para estudantes e pessoas reformadas, e uma área de trabalho sexual que só as tuas conexões veem.",
  "changelog.entries.business-work-fields.title":
    "Funções de marketing, operações e RH no diretório de membros",
  "changelog.entries.business-work-fields.body":
    "Cinco novas áreas, de pessoas e RH a finanças e vendas, para os trabalhos de escritório terem lugar.",
  "changelog.entries.feed-masonry-layout.title":
    "Os cartões do feed encaixam sem buracos",
  "changelog.entries.feed-masonry-layout.body":
    "Cada cartão fica logo abaixo do anterior, e um cartão de membro mais alto já não deixa um espaço vazio ao lado.",
  "changelog.entries.submissions-join-writer-workspace.title":
    "As submissões de histórias passam para o espaço de escrita",
  "changelog.entries.submissions-join-writer-workspace.body":
    "Quem escreve acompanha agora as suas submissões num separador em /magazine/writer, e o link antigo leva lá.",
  "changelog.entries.date-picker-calendar-fits-again.title":
    "Os calendários dos seletores de data abrem no tamanho certo",
  "changelog.entries.date-picker-calendar-fits-again.body":
    "A grelha do mês abre como um painel compacto por baixo do campo em vez de se esticar pelo ecrã.",
  "changelog.entries.personas-live-at-one-address.title":
    "Todas as personas vivem num só endereço /p/",
  "changelog.entries.personas-live-at-one-address.body":
    "As personas ligadas ganham um identificador como alex-therapist, e os links antigos do perfil levam até ele.",
  "changelog.entries.quest-personas.title":
    "Personas para mestres de jogo, streamers e cosplayers",
  "changelog.entries.quest-personas.body":
    'Vinte novos ofícios e uma página Aventura, e procurar "DM" já encontra mestres de jogo queer.',
  "changelog.entries.staff-notification-rows-read-cleanly.title":
    "As notificações da equipa leem-se bem",
  "changelog.entries.staff-notification-rows-read-cleanly.body":
    "O selo da equipa fica por cima da frase, e os convites de cogestão mostram a pessoa com ligação ao perfil.",
  "changelog.entries.onboarding-flat-on-phones.title":
    "No telemóvel, o onboarding desliza como uma página normal",
  "changelog.entries.onboarding-flat-on-phones.body":
    "Os passos assentam na página sem cartão a flutuar, por isso deslizar move sempre a página e chegas a todos os botões.",
  "changelog.entries.onboarding-fields-clear-the-keyboard.title":
    "No iPhone, os campos do onboarding ficam à vista",
  "changelog.entries.onboarding-fields-clear-the-keyboard.body":
    "Com o teclado aberto, a barra de Continuar fica no fim do passo e deixa de tapar o campo onde escreves.",
  "changelog.entries.changelog-releases-open-smoothly.title":
    "Os dias do registo de alterações abrem com suavidade",
  "changelog.entries.changelog-releases-open-smoothly.body":
    "Ao abrires um dia no registo de alterações, a lista completa desliza para o lugar sem saltar.",
  "changelog.entries.people-you-might-know-one-row.title":
    "Pessoas que talvez conheças cabe numa só linha",
  "changelog.entries.people-you-might-know-one-row.body":
    "Quatro sugestões lado a lado acima do feed, a deslizar para o lado em ecrãs estreitos, para o feed ficar à vista.",
  "changelog.entries.housing-map-like-directory.title":
    "O mapa da habitação funciona agora como o mapa do diretório",
  "changelog.entries.housing-map-like-directory.body":
    "Um pin por bairro, uma lista de casas por cima do mapa, ecrã inteiro e a vista de mapa guardada no link.",
  "changelog.entries.email-template-editor-save-and-back.title":
    "Guardar um modelo de email espera por uma alteração, com volta",
  "changelog.entries.email-template-editor-save-and-back.body":
    "O editor de modelos ganha um botão Voltar junto a Guardar e uma ligação no topo para todos os modelos.",
  "changelog.entries.listing-editor-save-needs-changes.title":
    "Guardar na ficha só acende quando mudas alguma coisa",
  "changelog.entries.listing-editor-save-needs-changes.body":
    "No editor da ficha e na pré-visualização completa, Guardar só fica ativo quando há uma alteração por guardar.",
  "changelog.entries.email-template-mail-client-preview.title":
    "Os modelos de email pré-visualizam-se numa app de email simulada",
  "changelog.entries.email-template-mail-client-preview.body":
    "O editor ocupa a largura toda e o email aparece numa caixa de entrada ou num telemóvel sempre à vista.",
  "changelog.entries.listing-preview-full-width.title":
    "A pré-visualização do espaço abre em largura total, com botão de guardar",
  "changelog.entries.listing-preview-full-width.body":
    "A pré-visualização mostra a tua página com o layout real de computador e podes guardar a partir dela.",
  "changelog.entries.location-maps-scroll-zoom.title":
    "Os mapas de espaços e casas fazem zoom com a roda do rato",
  "changelog.entries.location-maps-scroll-zoom.body":
    "Com o cursor sobre o mapa, a roda do rato ou o trackpad aproximam e afastam.",
  "changelog.entries.listing-description-rich-text.title":
    "Os anúncios ganham um só campo de descrição com formatação",
  "changelog.entries.listing-description-rich-text.body":
    "Substitui as linhas curtas, e negrito, listas, citações e links aparecem como os escreveste na página pública.",
  "changelog.entries.mailbox-settings-open-in-switcher.title":
    "As definições da caixa abrem dentro do seletor",
  "changelog.entries.mailbox-settings-open-in-switcher.body":
    "A roda dentada troca a lista de caixas pelas definições na mesma janela, com uma seta para voltar.",
  "changelog.entries.unpublished-personas-no-mailbox.title":
    "As personas que nunca publicaste saem das tuas caixas",
  "changelog.entries.unpublished-personas-no-mailbox.body":
    "Uma persona em rascunho só ganha caixa depois de publicada; se a despublicares, mantém as conversas.",
  "changelog.entries.directory-map-reaches-hours.title":
    "Mapa maior nas fichas do diretório",
  "changelog.entries.directory-map-reaches-hours.body":
    'Em ecrãs largos, o mapa de "Onde fica" cresce até o cartão alinhar com o fim do horário.',
  "changelog.entries.community-suggestions-show-mark.title":
    "As sugestões de comunidades mostram o ícone e a descrição",
  "changelog.entries.community-suggestions-show-mark.body":
    'O cartão "Comunidades que podes gostar" mostra agora o ícone de cada uma e duas linhas da descrição.',
  "changelog.entries.therapist-insurer-picker.title":
    "Terapeutas escolhem as seguradoras de uma lista",
  "changelog.entries.therapist-insurer-picker.body":
    "Escreve umas letras para encontrar a ADSE, a Médis, a Multicare e mais 16, ou escreve outra que falte.",
  "changelog.entries.inbox-row-menu-under-date.title":
    "O menu da lista de conversas fica por baixo da hora",
  "changelog.entries.inbox-row-menu-under-date.body":
    "O botão do menu aparece por baixo da hora de cada conversa, e a data e os ícones ficam quietos quando passas o rato.",
  "changelog.entries.page-editor-rows-glide.title":
    "Reordena links, tópicos e todas as listas com suavidade",
  "changelog.entries.page-editor-rows-glide.body":
    "Redes sociais, Parte de, links e tópicos reordenam-se com arrasto ou Alt+seta, e as linhas deslizam para o lugar.",
  "changelog.entries.therapist-expectations-as-rows.title":
    "As listas do editor são agora linhas reordenáveis",
  "changelog.entries.therapist-expectations-as-rows.body":
    "Pílulas e listas antigas passaram a linhas. Enter adiciona uma linha, colar várias divide-as, arrasta para reordenar.",
  "changelog.entries.therapist-approach-rich-text.title":
    "Terapeutas escrevem a abordagem num só campo com formatação",
  "changelog.entries.therapist-approach-rich-text.body":
    "Negrito, itálico, listas e links já funcionam, e uma linha em branco começa um novo parágrafo na página.",
  "changelog.entries.persona-preview-device-morph.title":
    "A pré-visualização da persona transforma-se entre telemóvel e computador",
  "changelog.entries.persona-preview-device-morph.body":
    "O cartão da pré-visualização fica no ecrã e estica ou encolhe com o painel enquanto a página muda de layout.",
  "changelog.entries.therapist-cost-rolling-total.title":
    "O total do custo da terapia rola até ao novo preço",
  "changelog.entries.therapist-cost-rolling-total.body":
    "Os dígitos sobem quando o preço mensal aumenta e descem quando baixa, e ficam parados com movimento reduzido.",
  "changelog.entries.email-template-editor-compact.title":
    "O editor de modelos de email ficou mais compacto",
  "changelog.entries.email-template-editor-compact.body":
    "As definiÃ§Ãµes partilham uma linha, idioma e aÃ§Ãµes ficam numa sÃ³ barra, e a prÃ©-visualizaÃ§Ã£o comeÃ§a perto do topo.",
  "changelog.entries.welcome-email-preview.title":
    "Pré-visualiza o email de boas-vindas antes de o copiar",
  "changelog.entries.welcome-email-preview.body":
    "Os pedidos aprovados abrem o email já preenchido com o nome, a ligação de convite e a data de expiração.",
  "changelog.entries.numbers-roll-everywhere.title":
    "Os números rolam até ao novo valor em toda a app",
  "changelog.entries.numbers-roll-everywhere.body":
    "Calculadoras, votos, reações, contadores de não lidas, filtros e totais de resultados sobem ou descem a rolar.",
  "changelog.entries.therapist-topics-one-blank-line.title":
    "Os temas de terapeuta mantêm uma linha vazia de cada vez",
  "changelog.entries.therapist-topics-one-blank-line.body":
    '"Adicionar uma linha" e Enter levam-te agora à linha vazia que o tema já tem.',
  "changelog.entries.persona-picker-chips-animate.title":
    "Os seletores da persona animam enquanto escolhes",
  "changelog.entries.persona-picker-chips-animate.body":
    "As opções que escolhes deslizam para a fila de etiquetas acima, e a lista abre e fecha com suavidade.",
  "changelog.entries.members-results-shuffle.title":
    "Os resultados de membros reorganizam-se quando filtras",
  "changelog.entries.members-results-shuffle.body":
    "Os cartões que continuam a corresponder deslizam para o novo lugar, os novos aparecem e a grelha nunca fica vazia.",
  "changelog.entries.listing-restore-review.title":
    "Revê as alterações por guardar antes de as trazeres de volta",
  "changelog.entries.listing-restore-review.body":
    "Uma comparação agrupa cada alteração por área, e marcas as áreas que voltam.",
  "changelog.entries.listing-hours-roomier.title":
    "Horário de funcionamento mais arejado no anúncio",
  "changelog.entries.listing-hours-roomier.body":
    "Cada dia tem um interruptor e uma linha própria, e o + junta uma pausa de almoço sem apertar a semana.",
  "changelog.entries.listing-form-no-contact-email.title":
    "Criar um anúncio já não pede o teu email",
  "changelog.entries.listing-form-no-contact-email.body":
    "A equipa fala contigo por notificações e mensagens do QueerPulse, por isso deixámos de guardar um endereço à parte.",
  "changelog.entries.listing-danger-zone-on-demand.title":
    "Apagar o anúncio fica guardado até o pedires",
  "changelog.entries.listing-danger-zone-on-demand.body":
    "A Zona de perigo abre pelo link na barra lateral e volta a fechar quando saltas para outra secção.",
  "changelog.entries.shared-places-show-place-card.title":
    "Os sítios partilhados no chat mostram o seu cartão",
  "changelog.entries.shared-places-show-place-card.body":
    "Um link do diretório numa mensagem mostra a foto, a avaliação e a zona, na bolha e na pré-visualização.",
  "changelog.entries.homepage-community-card-opens-community.title":
    "Os botões de comunidade levam-te direto lá dentro",
  "changelog.entries.homepage-community-card-opens-community.body":
    "Com sessão iniciada, o cartão em destaque e o explicador das comunidades levam-te às comunidades.",
  "changelog.entries.account-menu-clear-labels.title":
    "Menu da conta mais claro",
  "changelog.entries.account-menu-clear-labels.body":
    "Personas e Convidar dizem agora o que são, e nenhum nome do menu fica cortado.",
  "changelog.entries.chat-list-row-seams.title":
    "As linhas da lista de conversas voltam a encostar",
  "changelog.entries.chat-list-row-seams.body":
    "Já não aparecem riscos coloridos entre conversas, vindos das ações de deslizar escondidas.",
  "changelog.entries.therapist-preview-animates-edits.title":
    "A pré-visualização da tua página de terapeuta anima enquanto editas",
  "changelog.entries.therapist-preview-animates-edits.body":
    "As etiquetas aparecem, as linhas crescem no lugar e os blocos novos abrem-se, a par do editor ao lado.",
  "changelog.entries.listing-editor-live-preview.title":
    "Vê o teu anúncio a ganhar forma enquanto o editas",
  "changelog.entries.listing-editor-live-preview.body":
    "O teu cartão do diretório fica ao lado do formulário, e cada campo destaca onde aparece ou diz quem o vê.",
  "changelog.entries.listing-change-history.title":
    "Um histórico de alterações em cada anúncio",
  "changelog.entries.listing-change-history.body":
    "Quem gere o anúncio vê quem editou o quê e quando, e que correções a moderação aplicou.",
  "changelog.entries.persona-editor-wider.title":
    "O editor de personas usa o ecrã inteiro",
  "changelog.entries.persona-editor-wider.body":
    "Em ecrãs largos o editor estica até 1680px, com mais espaço para o formulário e a pré-visualização.",
  "changelog.entries.inbox-row-menu-never-clipped.title":
    "Os menus das conversas nas últimas linhas abrem por inteiro",
  "changelog.entries.inbox-row-menu-never-clipped.body":
    "Perto do fundo da caixa de entrada, o menu de opções de uma conversa abre para cima, com todas as opções à vista.",
  "changelog.entries.forum-composer-smooth-motion.title":
    "A página de nova publicação move-se com suavidade",
  "changelog.entries.forum-composer-smooth-motion.body":
    "Painéis, etiquetas, menus e janelas no editor do fórum agora abrem, fecham e trocam com um movimento suave.",
  "changelog.entries.listing-tags-pick-existing.title":
    "As etiquetas dos anúncios vêm de uma lista comum",
  "changelog.entries.listing-tags-pick-existing.body":
    "Escolhe até seis etiquetas agrupadas, como Música ao vivo ou Preço solidário, e todos os anúncios falam igual.",
  "changelog.entries.forum-four-new-categories.title":
    "Quatro categorias novas no fórum",
  "changelog.entries.forum-four-new-categories.body":
    "Convívio e Apresentações, Legal e Migração, Amor e Relações e Plataforma e Sugestões juntam-se ao fórum.",
  "changelog.entries.persona-editor-back-button.title":
    "Volta às tuas personas com um botão redondo",
  "changelog.entries.persona-editor-back-button.body":
    "Em ecrãs largos fica na margem, para o nome da persona alinhar com a barra lateral por baixo.",
  "changelog.entries.inbox-header-fits-small-phones.title":
    "O cabeçalho das Mensagens cabe em telemóveis pequenos",
  "changelog.entries.inbox-header-fits-small-phones.body":
    "Em ecrãs estreitos o símbolo do logótipo sai de cena para o nome e o seletor de caixa caberem inteiros.",
  "changelog.entries.chat-app-links-stay-in-app.title":
    "Links da QueerPulse abrem dentro da app",
  "changelog.entries.chat-app-links-stay-in-app.body":
    "Tocar num link num chat, post do fórum, artigo ou guia mantém-te na app instalada.",
  "changelog.entries.persona-linking-creator-only.title":
    "Só quem criou uma persona a pode ligar ao seu perfil",
  "changelog.entries.persona-linking-creator-only.body":
    "Quem partilha a persona continua a editar o resto, porque ligar mostra o nome de quem a criou.",
  "changelog.entries.persona-creator-handoff.title":
    "Quem partilha uma persona fica com ela quando quem a criou sai",
  "changelog.entries.persona-creator-handoff.body":
    "Quem partilha a persona há mais tempo passa a ser responsável, e as ligações antigas levam ao novo endereço.",
  "changelog.entries.gathering-page-header-toolbar.title":
    "Ações mais arrumadas na página de um evento",
  "changelog.entries.gathering-page-header-toolbar.body":
    "Guardar, calendário e partilhar são ícones junto ao título, e quem organiza tem editar, cancelar e eliminar num só menu.",
  "changelog.entries.document-upload-thumbnails.title":
    "Os teus PDFs carregados mostram um bloco próprio",
  "changelog.entries.document-upload-thumbnails.body":
    "Em As minhas imagens, menus e documentos das conversas mostram agora um bloco de ficheiro com o tipo.",
  "changelog.entries.listing-menus.title":
    "Menus para bares, cafés e restaurantes",
  "changelog.entries.listing-menus.body":
    "Os espaços de comida e noite já podem mostrar um menu por secções com etiquetas alimentares, e ainda um PDF ou um link para o menu completo.",
  // Listas guardadas partilhadas passam a ser só para membros, 23 Set 2026.
  "changelog.entries.owner-name-from-account.title":
    "O teu nome num espaço vem da tua conta",
  "changelog.entries.owner-name-from-account.body":
    "Acompanha o nome da tua conta, e “Usar outro nome” deixa-te mostrar outro.",
  "changelog.entries.search-shows-loading-state.title":
    "A pesquisa mostra quando ainda está a procurar",
  "changelog.entries.search-shows-loading-state.body":
    "Aparecem linhas provisórias enquanto a pesquisa corre, e “Sem resultados” só surge depois da resposta.",
  "changelog.entries.listing-role-dropdown.title":
    "Escolhe o teu papel num espaço a partir de uma lista",
  "changelog.entries.listing-role-dropdown.body":
    "Dono/a, cofundador/a, gerente, chef e mais; um papel escrito antes à mão continua disponível.",
  "changelog.entries.shared-lists-members-only.title":
    "Listas partilhadas só abrem para membros",
  "changelog.entries.shared-lists-members-only.body":
    "Um link de partilha pede agora para iniciares sessão, e cada item da lista abre a sua própria página.",
  // Pedidos de espaços, 23 Set 2026.
  "changelog.entries.portuguese-loads-on-first-visit.title":
    "As páginas em português mostram o texto logo na primeira visita",
  "changelog.entries.portuguese-loads-on-first-visit.body":
    "Abrir uma página em português já não deixa títulos e etiquetas em branco até mudares de idioma.",
  // Biblioteca de modelos de email, 24 Set 2026.
  "changelog.entries.email-template-library.title":
    "Modelos de email no painel de administração",
  "changelog.entries.email-template-library.body":
    "Escreve os emails de boas-vindas uma vez, em inglês e português, e copia-os já preenchidos de um convite aprovado.",
  "changelog.entries.persona-part-of-real-links.title":
    'O "Parte de" da persona só liga sítios onde estás mesmo',
  "changelog.entries.persona-part-of-real-links.body":
    "Escolhe entre as comunidades de que fazes parte e os eventos a que vais, e o link sai quando deixas de estar.",
  "changelog.entries.persona-dashboard-list-view.title":
    "Vê as tuas personas em cartões ou numa lista",
  "changelog.entries.persona-dashboard-list-view.body":
    "Um botão na página das personas mostra linhas compactas que continuas a poder arrastar; a escolha fica guardada.",
  "changelog.entries.persona-preview-owner-name.title":
    "As pré-visualizações da persona usam o teu nome quando a página tem o nome da profissão",
  "changelog.entries.persona-preview-owner-name.body":
    "Uma página ligada que ainda tem o nome da profissão mostra o teu primeiro nome na pré-visualização, como ao vivo.",
  "changelog.entries.persona-address-preview.title":
    "O endereço da persona mostra o link completo",
  "changelog.entries.persona-address-preview.body":
    "O site e o caminho do teu perfil aparecem antes do endereço, e o que escreves fica logo no formato do URL.",
  "changelog.entries.therapist-page-edit-links.title":
    "Terapeutas podem editar qualquer parte da página a partir da própria página",
  "changelog.entries.therapist-page-edit-links.body":
    "Um lápis ao lado de cada secção abre o editor mesmo no campo que o altera.",
  "changelog.entries.listing-page-essentials-first.title":
    "As páginas dos locais mostram primeiro o essencial",
  "changelog.entries.listing-page-essentials-first.body":
    "A descrição fica logo abaixo do nome, o mapa passa para a coluna lateral e os formulários abrem com um toque.",
  "changelog.entries.editor-savebar-above-tab-bar.title":
    "A barra de gravação do editor fica visível no telemóvel",
  "changelog.entries.editor-savebar-above-tab-bar.body":
    "Agora fica acima da barra de separadores, por isso Guardar todas as alterações está sempre à mão.",
  "changelog.entries.therapist-editor-refined-fields.title":
    "Campos mais calmos e claros no editor da página de terapeuta",
  "changelog.entries.therapist-editor-refined-fields.body":
    "Os exemplos leem-se como exemplos, a citação mostra o destaque coral enquanto escreves e as listas curtas pedem um toque.",
  "changelog.entries.listing-page-alignment.title":
    "Os anúncios alinham de ponta a ponta",
  "changelog.entries.listing-page-alignment.body":
    "O trilho de navegação, o cabeçalho, o horário, o mapa e os sítios perto partilham agora as mesmas margens em cada anúncio.",
  "changelog.entries.directory-map-full-width.title":
    "Direções e um mapa mais largo nos anúncios",
  "changelog.entries.directory-map-full-width.body":
    "Leva-me lá e Copiar morada ficam por baixo da morada completa, e o mapa ocupa o cartão inteiro.",
  "changelog.entries.save-and-leave-editor.title":
    "Guarda as tuas edições ao sair",
  "changelog.entries.save-and-leave-editor.body":
    "Personas, definições, o teu perfil, peças da revista e anúncios oferecem Guardar e sair antes de saíres.",
  "changelog.entries.trade-and-service-professions.title":
    "Escolhe ofícios e serviços como o teu trabalho",
  "changelog.entries.trade-and-service-professions.body":
    "Seis novas áreas, de Beleza a Transportes, trazem opções como Barbearia, Eletricidade e Apoio domiciliário.",
  "changelog.entries.therapist-topics-inline-editor.title":
    "Mais fácil dizer em que ajudas, como terapeuta",
  "changelog.entries.therapist-topics-inline-editor.body":
    "Os temas e as suas linhas escrevem-se em Como trabalhas, dispostos tal como aparecem na tua página.",
  "changelog.entries.page-change-scroll-flash.title":
    "Mudar de página já não faz piscar o topo da anterior",
  "changelog.entries.page-change-scroll-flash.body":
    "A página que deixas desvanece exatamente onde estavas a ler enquanto a próxima carrega.",
  "changelog.entries.listing-delete-danger-zone.title":
    "Elimina anúncios do diretório com segurança, passo a passo",
  "changelog.entries.listing-delete-danger-zone.body":
    "Antes de um anúncio desaparecer, vês o que se perde, marcas três confirmações e escreves o nome.",
  "changelog.entries.email-template-masthead-design.title":
    "Os modelos de email ganham um cabeçalho ameixa da marca",
  "changelog.entries.email-template-masthead-design.body":
    "Palavras do título em itálico coral, um botão maior e um rodapé ameixa, pensados para ler bem no telemóvel.",
  "changelog.entries.persona-editor-rail-collapse.title":
    "Recolhe a barra lateral do editor de personas",
  "changelog.entries.persona-editor-rail-collapse.body":
    "Um botão recolhe a lista de secções, com suavidade, numa faixa de ícones com o nome ao passar o rato, e guarda a tua escolha.",
  "changelog.entries.email-template-list-preview.title":
    "Pré-visualiza modelos de email a partir da lista",
  "changelog.entries.email-template-list-preview.body":
    "Uma janela mostra o assunto e o email preenchidos com valores de exemplo, em inglês ou português.",
  "changelog.entries.editor-leave-dialog.title":
    "As secções do editor de persona mudam sem aviso",
  "changelog.entries.editor-leave-dialog.body":
    "As alterações por guardar seguem contigo entre secções, e sair do editor pergunta agora no nosso diálogo.",
  "changelog.entries.persona-preview-desktop.title":
    "Vê a tua persona no computador enquanto editas",
  "changelog.entries.persona-preview-desktop.body":
    "A pré-visualização ao vivo abre na largura do teu dispositivo e alterna entre telemóvel e portátil.",
  "changelog.entries.studio-teaser-page.title":
    "O Studio ganha um teaser enquanto é construído",
  "changelog.entries.studio-teaser-page.body":
    "Uma primeira audição às páginas de artista, aos sets ao vivo locais e ao porquê de apoiar música queer perto de ti.",
  "changelog.entries.persona-order-glide.title":
    "Reordenar as tuas personas desliza",
  "changelog.entries.persona-order-glide.body":
    "Arrasta uma persona ou carrega numa seta e cada cartão desliza suavemente para o novo lugar.",
  "changelog.entries.cinema-teaser-page.title":
    "O cinema ganha um teaser enquanto é construído",
  "changelog.entries.cinema-teaser-page.body":
    "Uma primeira espreitadela às temporadas, aos filmes locais e ao porquê de apoiar quem faz cinema queer perto de ti.",
  "changelog.entries.therapist-fee-quick-picks.title":
    "Honorários de terapeuta com escolhas rápidas",
  "changelog.entries.therapist-fee-quick-picks.body":
    "Frequência, pagamento, recibos e antecedência para cancelar passam a ser opções, mostradas na língua de quem lê.",
  "changelog.entries.therapist-page-training-photos.title":
    "Páginas de terapeuta mostram formação e fotos do espaço",
  "changelog.entries.therapist-page-training-photos.body":
    "A formação mostra a entidade e o ano, e as fotos do espaço abrem em ecrã inteiro a partir de uma grelha.",
  "changelog.entries.therapist-page-editor-chapters.title":
    "Um editor mais claro para páginas de terapeuta",
  "changelog.entries.therapist-page-editor-chapters.body":
    "Seis capítulos pela ordem da página, com etiquetas, campos em euros, linhas compactas e pré-visualização ao vivo.",
  "changelog.entries.therapist-lived-languages-select.title":
    "Terapeutas escolhem línguas, métodos e com quem trabalham a partir de listas",
  "changelog.entries.therapist-lived-languages-select.body":
    "Marca várias numa só lista, acrescenta as tuas palavras, e a página mostra-as na língua de quem lê.",
  "changelog.entries.therapist-persona-profile.title":
    "Personas de terapeuta ganham página própria",
  "changelog.entries.therapist-persona-profile.body":
    "Preços, escala variável, calculadora de custos, disponibilidade, primeira sessão, votos de confiança e perguntas numa só página.",
  "changelog.entries.compact-mailbox-switcher.title":
    "Cabeçalho das mensagens mais arrumado no telemóvel",
  "changelog.entries.compact-mailbox-switcher.body":
    "O seletor de caixas de mensagens mostra as iniciais no telemóvel, e a marca QueerPulse fica numa só linha.",
  "changelog.entries.smooth-directory-map-expand.title":
    "O mapa do diretório cresce até ecrã inteiro",
  "changelog.entries.smooth-directory-map-expand.body":
    "O mapa expande-se a partir do sítio onde está na página até ocupar a janela, e encolhe de volta quando o fechas.",
  "changelog.entries.quieter-community-hero-actions.title":
    "Ações mais discretas nas comunidades",
  "changelog.entries.quieter-community-hero-actions.body":
    "Guardar, Partilhar, notificações e Denunciar ficam juntos como ícones; Enviar numa mensagem passou para o menu Partilhar.",
  "changelog.entries.space-requests.title":
    "Pede espaços nas ferramentas de moderação",
  "changelog.entries.space-requests.body":
    "Quem gere a comunidade pode pedir à equipa do QueerPulse para ativar espaços, e a aprovação abre-os logo.",
  // Criar um espaço redesenhado, 23 Set 2026.
  "changelog.entries.create-a-space-redesigned.title":
    "Criar um espaço ficou mais claro",
  "changelog.entries.create-a-space-redesigned.body":
    "A moderação abre-o num botão, escolhe quem entra em cartões explicados e o endereço preenche-se sozinho.",
  // Os grupos de leitura ganham nome próprio, 23 Set 2026.
  "changelog.entries.reading-groups-get-their-own-names.title":
    "Os grupos de leitura ganham nome próprio",
  "changelog.entries.reading-groups-get-their-own-names.body":
    "Dá um nome ao teu grupo quando o propões, e quem o gere pode mudar o livro que estão a ler agora.",
  // Cooperativas de habitação passam a ser só para membros, 23 Set 2026.
  "changelog.entries.housing-coops-members-only.title":
    "As cooperativas de habitação passam a ser só para membros",
  "changelog.entries.housing-coops-members-only.body":
    "A lista de cooperativas e o pedido para entrar ficam atrás da mesma porta que o resto da habitação.",
  // Stickers Progress Pride e Intersexo, 23 Set 2026.
  "changelog.entries.progress-and-intersex-stickers.title":
    "Stickers Progress Pride e Intersexo",
  "changelog.entries.progress-and-intersex-stickers.body":
    "Os stickers Uno reverse já incluem a divisa da Progress Pride e o anel da bandeira Intersexo.",
  // Redesenho do construtor de packs de stickers, 23 Set 2026.
  "changelog.entries.sticker-pack-builder-redesign.title":
    "O construtor de packs de stickers ficou mais claro e seguro",
  "changelog.entries.sticker-pack-builder-redesign.body":
    "A equipa escolhe bandeiras em mosaico, vê-as num chat, revê antes de adicionar e substitui ou reordena stickers.",
  // Seccao 4 (Comunidades), 6 Set 2026.
  "changelog.entries.listings-reachable-through-co-managers.title":
    "Os cogestores mantêm um espaço contactável sem quem o criou",
  "changelog.entries.listings-reachable-through-co-managers.body":
    "Se quem criou o espaço for suspenso ou apagar a conta, os cogestores ativos continuam a receber novos contactos.",
  "changelog.entries.business-chat-clear-is-personal.title":
    "Limpar uma conversa do negócio só te afeta a ti",
  "changelog.entries.business-chat-clear-is-personal.body":
    "Os colegas mantêm o histórico todo, e as tuas citações, fixações e transferências continuam a funcionar.",
  "changelog.entries.listing-answers-earn-no-points.title":
    "Responder a perguntas de espaços deixa de dar pontos",
  "changelog.entries.listing-answers-earn-no-points.body":
    "Só a equipa do espaço ou a moderação pode responder, e os pontos que já ganhaste ficam contigo.",
  "changelog.entries.share-to-chat-shows-a-preview.title":
    "Partilhar numa mensagem mostra uma pré-visualização",
  "changelog.entries.share-to-chat-shows-a-preview.body":
    "A janela de partilha, mais larga, mostra ao lado a mensagem que vão receber, com cartão e nota.",
  "changelog.entries.moderator-band-reaches-the-top.title":
    "A faixa de moderação vai até ao topo da página",
  "changelog.entries.moderator-band-reaches-the-top.body":
    "Numa ficha, a faixa de moderação cor de ameixa preenche agora também o espaço atrás da navegação.",
  "changelog.entries.suggested-communities-no-duplicates.title":
    "As comunidades sugeridas já não se repetem na lista",
  "changelog.entries.suggested-communities-no-duplicates.body":
    "Cada comunidade aparece uma só vez em Descobrir, e o resto da lista tem agora o seu próprio título.",
  "changelog.entries.directory-map-full-screen.title":
    "O mapa do diretório passa a ecrã inteiro",
  "changelog.entries.directory-map-full-screen.body":
    "A lista de sítios flutua agora sobre o mapa, e o ecrã inteiro leva os dois.",
  "changelog.entries.pages-stay-in-one-language.title":
    "As páginas ficam numa só língua",
  "changelog.entries.pages-stay-in-one-language.body":
    "A página inicial já não mostra texto em inglês por baixo de um cabeçalho em português enquanto carrega.",
  "changelog.entries.invite-requests-ask-where-you-heard-about-us.title":
    "Os pedidos de convite perguntam onde ouviste falar de nós",
  "changelog.entries.invite-requests-ask-where-you-heard-about-us.body":
    "Uma pergunta obrigatória no formulário de pedido, e quem revê vê a tua resposta junto ao pedido.",
  "changelog.entries.photos-match-your-screen-instead-of-a-guess.title":
    "As fotos passam a acertar com o teu ecrã em vez de adivinhar",
  "changelog.entries.photos-match-your-screen-instead-of-a-guess.body":
    "As imagens passam a pedir a resolução que o teu ecrã mostra, por isso carregam mais leves e ficam mais nítidas. Escolher e recortar uma foto foi refeito.",
  "changelog.entries.you-can-step-back-from-a-connection-without-blocking.title":
    "Podes afastar-te de uma conexão sem bloquear",
  "changelog.entries.you-can-step-back-from-a-connection-without-blocking.body":
    "Terminar conexão no menu da conexão pede confirmação, não avisa a outra pessoa e as mensagens ficam na tua caixa de entrada.",
  // ── Secção 10 (Recursos, sobre e cívico), 6 set 2026 ────────────────────
  "changelog.entries.help-centre-search.title": "Pesquisa no centro de ajuda",
  "changelog.entries.help-centre-search.body":
    "Uma caixa de pesquisa percorre todas as respostas de todos os separadores, e encontra em português com ou sem acentos.",
  "changelog.entries.how-communities-work-fits-on-one-screen.title":
    "Como funcionam as comunidades cabe agora num só ecrã",
  "changelog.entries.how-communities-work-fits-on-one-screen.body":
    "Os três passos para entrar ficam lado a lado num único ecrã mais largo, com o botão de convite no fim.",
  "changelog.entries.pick-your-neighbourhood-from-a-list.title":
    "Escolhe o teu bairro numa lista",
  "changelog.entries.pick-your-neighbourhood-from-a-list.body":
    "O bairro do perfil é um seletor com as 24 freguesias de Lisboa e bairros, e a mesma lista serve o filtro do diretório.",
  "changelog.entries.one-place-to-switch-between-light-and-dark.title":
    "Um só sítio para trocar entre claro e escuro",
  "changelog.entries.one-place-to-switch-between-light-and-dark.body":
    "O segundo botão de tema do rodapé saiu; o claro e o escuro continuam no menu da conta e na barra de topo.",
  "changelog.entries.a-library-of-shared-values-to-choose-from.title":
    "Uma biblioteca de valores partilhados à escolha",
  "changelog.entries.a-library-of-shared-values-to-choose-from.body":
    "Percorre oitenta valores partilhados em dez temas e marca os que encaixam, ao fundar ou ao editar uma comunidade.",
  "changelog.entries.find-any-admin-page-by-name.title":
    "Encontra qualquer página de administração pelo nome",
  "changelog.entries.find-any-admin-page-by-name.body":
    "Um campo de procura no topo do menu de administração reduz-o às páginas que correspondem, e Enter abre a primeira.",
  "changelog.entries.the-homepage-card-walks-itself.title":
    "O cartão da página inicial percorre o que construímos",
  "changelog.entries.the-homepage-card-walks-itself.body":
    "O cartão avança sozinho a cada vinte segundos e para de vez assim que escolhes uma linha.",
  "changelog.entries.delete-a-piece-from-the-desk.title":
    "Apagar uma peça na redação",
  "changelog.entries.delete-a-piece-from-the-desk.body":
    "Cada linha tem um menu com Apagar; a confirmação diz o que vai com a peça e a proposta de origem volta à caixa de entrada.",
  "changelog.entries.tap-what-is-missing-to-go-straight-to-it.title":
    "Toca no que falta para ires direto ao campo",
  "changelog.entries.tap-what-is-missing-to-go-straight-to-it.body":
    "Cada linha da lista é um botão que desliza até ao campo, põe lá o cursor e destaca-o por um momento.",
  "changelog.entries.the-gathering-wizard-says-what-it-needs.title":
    "O assistente de eventos diz o que precisa",
  "changelog.entries.the-gathering-wizard-says-what-it-needs.body":
    "Cada etapa abre a dizer se é obrigatória ou opcional, e uma lista por cima de Continuar mostra o que ainda falta.",
  "changelog.entries.bio-mentions-read-as-names.title":
    "As menções na bio leem-se como nomes",
  "changelog.entries.bio-mentions-read-as-names.body":
    "Quem mencionas na tua bio passa a aparecer pelo nome, esteja onde estiver no diretório.",
  "changelog.entries.vouching-happens-on-each-profile.title":
    "Os votos de confiança dão-se no perfil de cada pessoa",
  "changelog.entries.vouching-happens-on-each-profile.body":
    "A página própria dos votos de confiança e o atalho no menu saíram. Abre o perfil de alguém para lhe dares o teu voto.",
  "changelog.entries.turn-a-blocked-location-back-on.title":
    "Volta a ligar uma localização bloqueada a partir do diretório",
  "changelog.entries.turn-a-blocked-location-back-on.body":
    "Passos para o teu navegador e dispositivo e, no Chrome, um botão que volta a pedir a localização.",
  "changelog.entries.a-clearer-inbox-filter-row.title":
    "Uma barra de filtros da caixa mais clara",
  "changelog.entries.a-clearer-inbox-filter-row.body":
    "Arquivadas e Pedidos ficam à direita, Pedidos tem um ícone próprio e uma contagem vazia deixa de mostrar zero.",
  "changelog.entries.you-can-tell-which-links-leave-queerpulse.title":
    "Vês logo que links saem do QueerPulse",
  "changelog.entries.you-can-tell-which-links-leave-queerpulse.body":
    "Os links numa mensagem passam a ler-se como links, e os que te levam para fora do QueerPulse trazem uma seta pequena para saberes antes de tocar.",
  "changelog.entries.links-you-share-preview-in-the-bubble.title":
    "Os links que partilhas mostram o cartão dentro do balão",
  "changelog.entries.links-you-share-preview-in-the-bubble.body":
    "Um endereço longo encurta para o site e a página, e uma mensagem que é só um link passa a ser o cartão.",
  "changelog.entries.the-messages-panel-is-just-messages.title":
    "O painel de mensagens é só mensagens",
  "changelog.entries.the-messages-panel-is-just-messages.body":
    "O sino das notificações saiu da coluna da caixa de entrada; o sino que já conheces continua no resto da plataforma, a um clique pelo caminho de volta.",
  "changelog.entries.sent-messages-settle-instantly.title":
    "As mensagens enviadas assentam de imediato",
  "changelog.entries.sent-messages-settle-instantly.body":
    "A hora de envio aparece logo, o visto de entrega mantém o tamanho e não pisca nenhuma linha falsa de leitura.",
  "changelog.entries.other-chats-now-show-their-unread-dot.title":
    "As outras conversas voltam a mostrar o ponto de não lida",
  "changelog.entries.other-chats-now-show-their-unread-dot.body":
    "Uma mensagem nova numa conversa que não tens aberta acende logo o ponto de não lida, sem esperares por um recarregamento.",
  "changelog.entries.inbox-search-stops-flashing-empty.title":
    "A pesquisa deixa de piscar vazio primeiro",
  "changelog.entries.inbox-search-stops-flashing-empty.body":
    "O estado vazio só aparece quando uma pesquisa real termina; consultas curtas pedem que continues a escrever.",
  "changelog.entries.send-button-waits-for-your-words.title":
    "O botão de enviar espera pelas tuas palavras",
  "changelog.entries.send-button-waits-for-your-words.body":
    "O enviar passa a ficar dentro da caixa de mensagem e só aparece quando já escreveste alguma coisa.",
  "changelog.entries.message-box-sits-on-the-keyboard.title":
    "A caixa de mensagem encosta ao teclado",
  "changelog.entries.message-box-sits-on-the-keyboard.body":
    "Tocar para escrever no iPhone já não deixa uma faixa vazia entre a conversa e o teclado.",
  "changelog.entries.photos-you-attach-actually-send.title":
    "As fotos que anexas são mesmo enviadas",
  "changelog.entries.photos-you-attach-actually-send.body":
    "Escolher uma foto ou um ficheiro no menu de anexos já não perde o ficheiro quando o menu fecha.",
  "changelog.entries.older-messages-keep-their-time.title":
    "As mensagens antigas mantêm a hora",
  "changelog.entries.older-messages-keep-their-time.body":
    "Cada balão mostra agora a hora a que foi enviado, por mais antigo que seja, com a data no separador acima.",
  "changelog.entries.forum-tags-come-from-a-list.title":
    "Escolhe as etiquetas do fórum de uma lista",
  "changelog.entries.forum-tags-come-from-a-list.body":
    "Pesquisa o vocabulário, adiciona uma popular num toque ou percorre todas as etiquetas por categoria.",
  "changelog.entries.a-tighter-community-history-log.title":
    "Um registo de histórico mais compacto",
  "changelog.entries.a-tighter-community-history-log.body":
    "Cada entrada junta a ação e quem a fez na mesma linha, por isso cabe mais um terço do histórico no ecrã.",
  "changelog.entries.tidier-chat-message-bar.title":
    "Uma barra de mensagem mais arrumada",
  "changelog.entries.tidier-chat-message-bar.body":
    "Os botões de anexo e de atalhos passaram para dentro da caixa de mensagem, e um clipe abre agora fotos, ficheiros e GIFs.",
  "changelog.entries.chat-photo-viewer.title":
    "Abre fotos em ecrã inteiro no chat",
  "changelog.entries.chat-photo-viewer.body":
    "Belisca ou toca duas vezes para ampliar, desliza pelas outras e descarrega, responde, reencaminha ou destaca a que vês.",
  "changelog.entries.media-caption-screen.title":
    "Legenda fotos e GIFs antes de enviar",
  "changelog.entries.media-caption-screen.body":
    "Escolher uma foto ou GIF abre uma pré-visualização em ecrã inteiro com campo de legenda, e ambos seguem numa só mensagem.",
  "changelog.entries.choose-what-your-chats-reveal.title":
    "Escolhe o que as tuas conversas revelam sobre ti",
  "changelog.entries.choose-what-your-chats-reveal.body":
    "Desliga as confirmações de leitura, a escrita e o estado online, todos recíprocos, e escolhe quem te pode escrever.",
  "changelog.entries.spot-a-risky-link-or-request.title":
    "Repara num link ou pedido arriscado numa conversa",
  "changelog.entries.spot-a-risky-link-or-request.body":
    "Aparece um aviso quando uma mensagem te leva para outra app, pede um pagamento ou disfarça um link.",
  "changelog.entries.moderators-read-a-report-in-context.title":
    "A moderação lê uma denúncia com o contexto",
  "changelog.entries.moderators-read-a-report-in-context.body":
    "Pode abrir as 20 mensagens de cada lado da denúncia, e cada abertura fica no registo de auditoria.",
  "changelog.entries.a-message-straight-from-queerpulse.title":
    "Uma mensagem vinda da QueerPulse",
  "changelog.entries.a-message-straight-from-queerpulse.body":
    "A administração pode escrever como QueerPulse a um membro ou a toda a gente, e o aviso chega às tuas conversas.",
  "changelog.entries.report-and-block-in-one-move.title":
    "Denuncia uma mensagem e bloqueia num só passo",
  "changelog.entries.report-and-block-in-one-move.body":
    "Basta um motivo, podes denunciar de forma anónima e, ao bloquear, levar contigo as mensagens recentes.",
  "changelog.entries.a-deleted-message-can-still-be-reported.title":
    "Uma mensagem apagada continua a poder ser denunciada",
  "changelog.entries.a-deleted-message-can-still-be-reported.body":
    "Apagar para todos guarda-a 30 dias para quem a recebeu, e a moderação consegue vê-la com o anexo.",
  "changelog.entries.slow-down-unwanted-first-contact.title":
    "Trava o primeiro contacto indesejado",
  "changelog.entries.slow-down-unwanted-first-contact.body":
    "Os pedidos novos têm limite por dia e à espera, e param quando várias pessoas denunciam alguém.",
  "changelog.entries.erasing-an-account-keeps-a-report-readable.title":
    "Apagar a conta mantém legível uma denúncia aberta",
  "changelog.entries.erasing-an-account-keeps-a-report-readable.body":
    "Essas mensagens ficam na conversa com denúncia aberta e, nas outras, aparecem como apagadas.",
  "changelog.entries.your-download-carries-what-you-reported.title":
    "A tua transferência leva o que denunciaste",
  "changelog.entries.your-download-carries-what-you-reported.body":
    "A exportação passa a incluir as mensagens à volta das tuas e as conversas completas que denunciaste.",
  "changelog.entries.media-links-and-docs-in-every-chat.title":
    "Encontra fotos, links e documentos em qualquer conversa",
  "changelog.entries.media-links-and-docs-in-every-chat.body":
    "Abre Multimédia, links e documentos no menu da conversa ou na informação do grupo para veres tudo o que foi partilhado.",
  "changelog.entries.read-recent-chats-offline.title":
    "Lê as tuas conversas recentes offline",
  "changelog.entries.read-recent-chats-offline.body":
    "As conversas recentes ficam neste dispositivo para as releres sem rede, e terminar sessão apaga-as.",
  "changelog.entries.search-and-filter-starred-messages.title":
    "Pesquisa e filtra as tuas mensagens guardadas",
  "changelog.entries.search-and-filter-starred-messages.body":
    "Encontra uma mensagem guardada pelo texto, remetente ou conversa, ou mostra só fotos, documentos ou links.",
  "changelog.entries.chat-actions-match-what-you-can-do.title":
    "A pesquisa mostra nomes de grupos e as ações batem com o que podes fazer",
  "changelog.entries.chat-actions-match-what-you-can-do.body":
    "Grupos que deixaste já não oferecem Fixar nem Editar, e uma mensagem que apagaste para ti fica escondida nas respostas.",
  "changelog.entries.chat-photo-albums-message-info.title":
    "Álbuns de fotos, info da mensagem e quem reagiu nas conversas",
  "changelog.entries.chat-photo-albums-message-info.body":
    "Fotos seguidas juntam-se numa grelha, a Info mostra a entrega e ao manter uma reação vês quem reagiu.",
  "changelog.entries.chat-group-attribution-accessibility.title":
    "Os grupos mostram o membro certo e leem-se melhor em voz alta",
  "changelog.entries.chat-group-attribution-accessibility.body":
    "As mensagens de membros diferentes já não se juntam sob um só nome e os leitores de ecrã dizem cada remetente uma vez.",
  "changelog.entries.send-several-photos-and-files-at-once.title":
    "Envia várias fotos ou ficheiros de uma vez, cada um com legenda",
  "changelog.entries.send-several-photos-and-files-at-once.body":
    "O envio começa assim que escolhes, com progresso e cancelar, e no telemóvel tens atalho para a câmara.",
  "changelog.entries.forward-to-several-chats.title":
    "Reencaminha uma mensagem para até cinco conversas de uma vez",
  "changelog.entries.forward-to-several-chats.body":
    "Vês uma pré-visualização do que reencaminhas e continuas na conversa que estavas a ler.",
  "changelog.entries.paste-or-drop-files-into-a-chat.title":
    "Cola ou arrasta fotos e ficheiros diretamente para a conversa",
  "changelog.entries.paste-or-drop-files-into-a-chat.body":
    "A caixa de mensagem também mostra quando estás perto do limite de 5000 caracteres.",
  "changelog.entries.chat-actions-for-keyboards-and-screen-readers.title":
    "Reações e ações nas mensagens funcionam com teclado e leitor de ecrã",
  "changelog.entries.chat-actions-for-keyboards-and-screen-readers.body":
    "As reações têm nomes traduzidos, as setas percorrem os seletores e fixar ou guardar mostra uma confirmação.",
  "changelog.entries.safety-notice-ignores-dates-and-prices.title":
    "O aviso de segurança deixa de assinalar datas e preços",
  "changelog.entries.safety-notice-ignores-dates-and-prices.body":
    "Também o podes fechar, e fica fechado nessa conversa.",
  "changelog.entries.reply-to-an-enquiry-straight-away.title":
    "Responde logo a um pedido de contacto",
  "changelog.entries.reply-to-an-enquiry-straight-away.body":
    "Quem recebe um contacto sobre casa ou diretório pode responder logo, e os teus pedidos enviados aparecem em Pedidos.",
  "changelog.entries.send-things-in-a-message.title":
    "Envia artigos, espaços e anúncios numa mensagem",
  "changelog.entries.send-things-in-a-message.body":
    "Escolhe até cinco conversas, junta uma nota, e o link chega com a pré-visualização.",
  "changelog.entries.mute-a-chat-for-a-while.title":
    "Silencia uma conversa por 8 horas, uma semana ou de vez",
  "changelog.entries.mute-a-chat-for-a-while.body":
    "Silenciar está agora também no menu da conversa aberta, junto a um link para quem bloqueaste.",
  "changelog.entries.message-buttons-open-the-right-person.title":
    "Os botões de mensagem abrem a conversa certa",
  "changelog.entries.message-buttons-open-the-right-person.body":
    "Empresas, trocas e anfitriões abrem a própria conversa, e Dizer olá agora envia mesmo a mensagem.",
  "changelog.entries.inbox-rows-show-drafts-and-mentions.title":
    "As conversas mostram rascunhos, menções e quem falou por último",
  "changelog.entries.inbox-rows-show-drafts-and-mentions.body":
    "As linhas mostram Rascunho:, Tu: e um @ quando te mencionam, e os leitores de ecrã ouvem cada estado.",
  "changelog.entries.unread-badge-matches-your-inbox.title":
    "O contador de não lidas bate certo com a caixa",
  "changelog.entries.unread-badge-matches-your-inbox.body":
    "As conversas marcadas por ler contam, as arquivadas saem do contador, e arquivar ou eliminar dá para desfazer.",
  "changelog.entries.inbox-says-when-loading-failed.title":
    "A caixa de entrada avisa quando algo falha",
  "changelog.entries.inbox-says-when-loading-failed.body":
    "Caixa, pesquisa e procura de membros oferecem tentar outra vez, e deslizar uma conversa volta a funcionar no telemóvel.",
  "changelog.entries.chat-realtime-reliability.title":
    "As mensagens continuam a chegar depois de uma falha de ligação",
  "changelog.entries.chat-realtime-reliability.body":
    "As mensagens em fila saem por ordem a partir de qualquer página, e a ligação recupera sozinha.",
  "changelog.entries.scroll-back-through-a-whole-conversation.title":
    "Percorre uma conversa inteira para trás",
  "changelog.entries.scroll-back-through-a-whole-conversation.body":
    "As conversas abrem nas mensagens novas, e uma citação, mensagem fixada ou pesquisa encontra até as mais antigas.",
  "changelog.entries.group-notifications-say-which-group.title":
    "As notificações de grupo dizem qual é o grupo",
  "changelog.entries.group-notifications-say-which-group.body":
    "Os alertas no ecrã bloqueado mostram o grupo e quem escreveu, e sabes quando alguém te adiciona a um grupo.",
  "changelog.entries.new-messages-reach-you-inside-the-app.title":
    "As mensagens novas chegam com a app aberta",
  "changelog.entries.new-messages-reach-you-inside-the-app.body":
    "Um aviso mostra mensagens de outras conversas, e tocar numa notificação abre a conversa sem recarregar.",
  "changelog.entries.signing-out-stops-this-devices-notifications.title":
    "Terminar sessão desliga as notificações deste dispositivo",
  "changelog.entries.signing-out-stops-this-devices-notifications.body":
    "Quem usar o telemóvel a seguir já não recebe as tuas mensagens, e ler uma conversa limpa o alerta.",
  "changelog.entries.photos-in-chat-lost-their-square-corners.title":
    "As fotos no chat perderam os cantos quadrados",
  "changelog.entries.photos-in-chat-lost-their-square-corners.body":
    "Imagens, GIFs e cartões de ficheiro ficam agora arredondados, a condizer com as mensagens à volta.",
  "changelog.entries.the-emoji-panel-sits-square.title":
    "O painel de emoji fica alinhado",
  "changelog.entries.the-emoji-panel-sits-square.body":
    "Os separadores de categoria passaram para cima do campo de pesquisa, aquele onde estás fica sublinhado, e as colunas terminam à mesma distância dos dois lados.",
  "changelog.entries.emoji-sections-you-can-jump-between.title":
    "Salta entre secções de emoji",
  "changelog.entries.emoji-sections-you-can-jump-between.body":
    "O painel identifica agora cada grupo e realça aquele onde estás, por isso tocar numa categoria leva-te diretamente até lá.",
  "changelog.entries.pick-an-emoji-from-the-message-box.title":
    "Escolhe um emoji na caixa de mensagem",
  "changelog.entries.pick-an-emoji-from-the-message-box.body":
    "No computador, pesquisa o conjunto todo em português ou inglês, e os últimos que usaste ficam no topo.",
  "changelog.entries.staff-roles-fold-into-one-panel.title":
    "As funções de equipa ficam num só painel",
  "changelog.entries.staff-roles-fold-into-one-panel.body":
    "A gaveta de um membro diz quantas das oito estão atribuídas e só abre os interruptores quando pedires.",
  "changelog.entries.staff-roles-fold-into-one-panel.tag":
    "Abrir o diretório de membros",
  "changelog.entries.photos-grow-out-of-the-bubble.title":
    "Toca numa foto e ela cresce a partir do balão",
  "changelog.entries.photos-grow-out-of-the-bubble.body":
    "Ao fechar, volta a encolher para esse mesmo balão, e uma foto que saiu do ecrã abre com um fundido discreto.",
  "changelog.entries.chat-photo-viewer-whatsapp-layout.title":
    "Um visualizador de fotos mais arrumado no chat",
  "changelog.entries.chat-photo-viewer-whatsapp-layout.body":
    "O nome e a hora de quem enviou ficam no topo, ícones rápidos tratam de descarregar, responder, reencaminhar e destacar, e no computador uma tira de miniaturas deixa-te saltar para qualquer foto da conversa.",
  "changelog.entries.mutual-connections-show-real-faces.title":
    "As conexões em comum mostram caras reais",
  "changelog.entries.mutual-connections-show-real-faces.body":
    "O cartão no perfil de um membro mostra agora a foto de cada conexão partilhada em vez das iniciais.",
  "changelog.entries.arrange-the-personas-on-your-profile.title":
    "Arruma as personas no teu perfil",
  "changelog.entries.arrange-the-personas-on-your-profile.body":
    "Arrasta-as para a ordem que quiseres, no painel de personas. Cada pessoa arruma o seu próprio perfil.",
  "changelog.entries.edit-a-persona-on-a-phone.title":
    "Edita uma persona no telemóvel",
  "changelog.entries.edit-a-persona-on-a-phone.body":
    "Uma barra fixa diz-te em que secção estás e avança para as seguintes, uma folha salta direto para qualquer uma, e o gesto de voltar recua uma secção em vez de sair do editor.",
  "changelog.entries.publish-a-persona-knowing-what-is-left.title":
    "Publica uma persona sabendo o que falta",
  "changelog.entries.publish-a-persona-knowing-what-is-left.body":
    "A lista de verificação está viva enquanto escreves, cada coisa por terminar leva-te direto ao campo, e uma persona pode ficar no ar antes de ter trabalho nenhum.",
  "changelog.entries.closed-communities-stay-closed.title":
    "As comunidades fechadas ficam fechadas",
  "changelog.entries.closed-communities-stay-closed.body":
    "Quem está fora de uma comunidade que avalia ou convida os membros passa a ver um cartão curto com o essencial.",
  "changelog.entries.board-posts-that-breathe.title":
    "Renova uma publicação do quadro, ou responde à de outra pessoa",
  "changelog.entries.board-posts-that-breathe.body":
    "As publicações do quadro mostram agora quanto tempo lhes resta, quem se ofereceu para ajudar, e quando a publicação de outra pessoa responde à tua.",
  "changelog.entries.people-close-by-cards-say-why.title":
    "As pessoas por perto dizem porque estão perto",
  "changelog.entries.people-close-by-cards-say-why.body":
    "Cartões maiores, com foto, e um facto em cada um: um voto de confiança, uma comunidade, uma disponibilidade ou o ofício.",
  "changelog.entries.your-now-card-shows-what-your-openness-does.title":
    "O teu cartão Agora mostra o que a tua disponibilidade faz",
  "changelog.entries.your-now-card-shows-what-your-openness-does.body":
    "A tua nota de limites vive aqui também, com olás por etiqueta e um empurrão para trocares as mais paradas.",
  "changelog.entries.the-app-opens-on-your-feed-not-a-blank-screen.title":
    "A app instalada abre no teu mural, não num ecrã vazio",
  "changelog.entries.the-app-opens-on-your-feed-not-a-blank-screen.body":
    "Abrir a app no telemóvel já não deixa um ecrã de espaço vazio acima do teu mural até fazeres scroll.",
  "changelog.entries.admins-see-which-address-you-sign-in-with.title":
    "A administração vê com que endereço um membro entra na conta",
  "changelog.entries.admins-see-which-address-you-sign-in-with.body":
    "A gaveta do membro mostra-o em parte, e revelá-lo por inteiro fica registado na auditoria com o nome de quem o fez.",
  "changelog.entries.sign-in-with-a-different-google-account.title":
    "Inicia sessão com outra conta Google",
  "changelog.entries.sign-in-with-a-different-google-account.body":
    "Depois de uma sessão recusada, o botão abre o seletor de contas da Google em vez de repetir a mesma conta.",
  "changelog.entries.listing-photos-come-from-your-uploads.title":
    "As fotos da ficha vêm dos teus ficheiros",
  "changelog.entries.listing-photos-come-from-your-uploads.body":
    "Adiciona fotos à tua ficha de negócio carregando-as, para que cada imagem continue a funcionar e passe pelo mesmo recorte e verificação de tamanho.",
  "changelog.entries.accepting-a-connection-request-works-again.title":
    "Aceitar um pedido de conexão volta a funcionar",
  "changelog.entries.accepting-a-connection-request-works-again.body":
    "Desde 31 de agosto, aceitar dava erro e o pedido ficava à espera; já podes aceitar esses pedidos.",
  "changelog.entries.read-more-on-a-workshop-persona-keeps-your-place.title":
    "Ler mais numa persona Oficina mantém-te onde estavas",
  "changelog.entries.read-more-on-a-workshop-persona-keeps-your-place.body":
    "Uma bio longa abre-se agora abaixo da linha que estavas a ler, também em personas com poucas secções ou nenhuma.",
  "changelog.entries.listing-photos-flag-problems-before-you-submit.title":
    "As fotos do negócio assinalam problemas antes de enviares",
  "changelog.entries.listing-photos-flag-problems-before-you-submit.body":
    "Tipos de ficheiro não suportados e ficheiros demasiado grandes ficam assinalados na foto.",
  "changelog.entries.show-a-photo-of-your-certificate-on-a-persona.title":
    "Junta a foto do teu certificado a uma persona",
  "changelog.entries.show-a-photo-of-your-certificate-on-a-persona.body":
    "Credenciais e formações aceitam a foto do diploma, em tamanho real, com um lembrete para tapares números de identificação.",
  "changelog.entries.the-directory-stops-pitching-invites-to-members.title":
    "O diretório deixa de sugerir um convite a quem já é membro",
  "changelog.entries.the-directory-stops-pitching-invites-to-members.body":
    "Só membros com sessão iniciada abrem o diretório, por isso o apelo para aderir no fundo da página saiu.",
  "changelog.entries.list-your-business-from-the-directory-hero.title":
    "Regista o teu negócio a partir do topo do diretório",
  "changelog.entries.list-your-business-from-the-directory-hero.body":
    "O botão fica ao lado da nota de verificação, sem teres de percorrer todos os resultados para o encontrar.",
  "changelog.entries.reposition-a-photo-you-already-uploaded.title":
    "Reposiciona uma foto que já carregaste",
  "changelog.entries.reposition-a-photo-you-already-uploaded.body":
    "Cada foto em As tuas fotos ganha um botão para a aproximar e mover sem a voltares a carregar.",
  "changelog.entries.edit-a-gatherings-care-and-rsvps-after-publishing.title":
    "Edita os cuidados e as confirmações de um evento já publicado",
  "changelog.entries.edit-a-gatherings-care-and-rsvps-after-publishing.body":
    "As confirmações podem fechar quando o evento começa, e os eventos que se repetem mantêm a hora quando os relógios mudam.",
  "changelog.entries.calendars-open-in-front-of-dialogs.title":
    "Os calendários abrem à frente das janelas",
  "changelog.entries.calendars-open-in-front-of-dialogs.body":
    "O calendário abre agora por cima quando escolhes uma data num editor, como a formação de um perfil alternativo.",
  "changelog.entries.the-personas-section-shows-who-sees-each-side.title":
    "A secção de perfis alternativos mostra quem vê cada lado",
  "changelog.entries.the-personas-section-shows-who-sees-each-side.body":
    "Escolhe um perfil alternativo para veres a página dele ao lado de quem o encontra e se está ligado ao teu nome.",
  "changelog.entries.guide-editor-workspace.title":
    "Edita guias de recursos num espaço de trabalho completo",
  "changelog.entries.guide-editor-workspace.body":
    "Formatação, pré-visualização ao vivo, cartões, ligações para onde cada guia aparece e rascunhos guardados no navegador.",
  "changelog.entries.create-a-gathering-in-five-short-chapters.title":
    "Cria um evento em cinco capítulos curtos, com pré-visualização ao vivo",
  "changelog.entries.create-a-gathering-in-five-short-chapters.body":
    "Agora podes juntar regras da casa, avisos de conteúdo, temas, perguntas ao confirmar presença e um prazo para confirmar.",
  "changelog.entries.the-landing-page-drops-the-bottom-bar-for-visitors.title":
    "A página inicial no telemóvel deixa de mostrar a barra de baixo a visitantes",
  "changelog.entries.the-landing-page-drops-the-bottom-bar-for-visitors.body":
    "Sem sessão iniciada, lês a apresentação em ecrã inteiro, com os links do rodapé de volta no fim da página.",
  "changelog.entries.the-phone-top-bar-slides-away-as-you-scroll.title":
    "A barra de cima no telemóvel esconde-se ao deslizares a página",
  "changelog.entries.the-phone-top-bar-slides-away-as-you-scroll.body":
    "Ao descer lês com o ecrã inteiro, e a barra volta suavemente mal deslizas para cima.",
  "changelog.entries.communities-takes-the-members-tab.title":
    "As Comunidades ficam com o separador dos Membros no telemóvel",
  "changelog.entries.communities-takes-the-members-tab.body":
    "A barra de baixo abre agora Comunidades e Coletivos, e o diretório de membros fica em Mais.",
  "changelog.entries.the-bell-opens-your-recent-notifications.title":
    "O sino abre as tuas notificações recentes ali mesmo",
  "changelog.entries.the-bell-opens-your-recent-notifications.body":
    "Percorre as mais recentes em qualquer página e abre a lista completa no botão ao fundo.",
  "changelog.entries.messages-on-a-phone-gets-its-own-header.title":
    "As mensagens no telemóvel têm o seu próprio cabeçalho",
  "changelog.entries.messages-on-a-phone-gets-its-own-header.body":
    "A barra superior sai do caminho, e uma seta ao lado do logótipo QueerPulse leva-te de volta para onde estavas.",
  "changelog.entries.writer-and-poet-personas-show-their-photo.title":
    "As personas de escrita e poesia mostram a sua foto",
  "changelog.entries.writer-and-poet-personas-show-their-photo.body":
    "Jornalistas, editores, tradutores e académicos também: a foto que carregas aparece agora como retrato por cima do nome.",
  "changelog.entries.writing-a-post-has-a-page-of-its-own.title":
    "Escrever um post tem agora uma página só para isso",
  "changelog.entries.writing-a-post-has-a-page-of-its-own.body":
    "Espaço para escreveres, uma pré-visualização do cartão que as pessoas vão ver, e conversas que já respondem à tua pergunta enquanto escreves.",
  "changelog.entries.chat-wallpapers-are-patterns.title":
    "Os papéis de parede das conversas são padrões",
  "changelog.entries.chat-wallpapers-are-patterns.body":
    "Seis padrões desenhados à mão para escolheres: rabiscos, botânico, céu noturno, confetti, ondas e terrazzo, ou liso.",
  "changelog.entries.pick-a-wallpaper-for-each-chat.title":
    "Escolhe um papel de parede para cada conversa",
  "changelog.entries.pick-a-wallpaper-for-each-chat.body":
    "Seis cores de fundo e um padrão suave de rabiscos, por conversa ou em todas de uma vez.",
  "changelog.entries.messages-fills-the-screen.title":
    "As mensagens ocupam o ecrã",
  "changelog.entries.messages-fills-the-screen.body":
    "No computador a barra do site sai da frente, e o teu perfil, os alertas e a saída ficam por baixo da caixa de entrada.",
  "changelog.entries.the-landing-page-has-its-own-nav.title":
    "A página inicial tem a sua própria barra",
  "changelog.entries.the-landing-page-has-its-own-nav.body":
    "Sem sessão iniciada, a barra troca os menus por ligações às secções da página, entrar e pedir um convite.",
  "changelog.entries.a-long-bio-folds-until-you-open-it.title":
    "Uma bio longa fica dobrada até a abrires",
  "changelog.entries.a-long-bio-folds-until-you-open-it.body":
    "Os perfis de membro e de persona mostram as primeiras linhas, com Ler mais para o resto.",
  "changelog.entries.housing-explains-itself-before-the-door.title":
    "O alojamento explica-se antes de te pedir para entrares",
  "changelog.entries.housing-explains-itself-before-the-door.body":
    "Sem sessão iniciada, o botão de alojamento da página inicial abre o que é, em vez do ecrã de entrada.",
  "changelog.entries.pick-the-gathering-you-actually-want-to-host.title":
    "Escolhe o evento que queres mesmo organizar",
  "changelog.entries.pick-the-gathering-you-actually-want-to-host.body":
    "Nove tipos e cinquenta e seis formatos substituem os oito antigos, e agora o formato já define um tamanho sensato e faz as suas próprias perguntas.",
  "changelog.entries.a-gathering-can-run-past-midnight.title":
    "Um evento pode passar da meia-noite",
  "changelog.entries.a-gathering-can-run-past-midnight.body":
    "Diz quando o teu acaba, mesmo que seja às quatro da manhã ou três dias depois.",
  "changelog.entries.the-changelog-reads-as-releases.title":
    "O registo de alterações lê-se como lançamentos",
  "changelog.entries.the-changelog-reads-as-releases.body":
    "Cada dia é um lançamento com versão, título, destaques e entradas agrupadas por tipo, que podes abrir e fechar.",
  "changelog.entries.run-your-gathering-from-its-own-page.title":
    "Gere o teu evento a partir da página dele",
  "changelog.entries.run-your-gathering-from-its-own-page.body":
    "Uma faixa de anfitrião por baixo do RSVP deixa-te editar, cancelar ou apagar o evento onde estás.",
  "changelog.entries.a-persona-page-is-one-colour-again.title":
    "As páginas de persona abrem na cor certa",
  "changelog.entries.a-persona-page-is-one-colour-again.body":
    "A faixa por trás da navegação flutuante passa a ter o fundo da própria persona, no tema claro e no escuro.",
  "changelog.entries.link-people-and-places-from-your-bio.title":
    "Liga pessoas e lugares a partir da tua biografia",
  "changelog.entries.link-people-and-places-from-your-bio.body":
    "Escreve @, c/, e/ ou t/ na biografia para ligar um membro, comunidade, evento ou tópico do fórum; ninguém é notificado.",
  "changelog.entries.see-what-a-save-will-change-before-you-save-it.title":
    "Vê o que uma gravação vai alterar antes de gravares",
  "changelog.entries.see-what-a-save-will-change-before-you-save-it.body":
    "As definições da comunidade listam o que Guardar vai escrever, e mudar valores avisa que todos concordam outra vez.",
  "changelog.entries.the-tag-list-folds-away-once-you-have-picked.title":
    "A lista de etiquetas fecha-se depois de escolheres",
  "changelog.entries.the-tag-list-folds-away-once-you-have-picked.body":
    "Editar uma comunidade mostra só as etiquetas que escolheste, com um botão para abrir as 53 quando quiseres mudar.",
  "changelog.entries.switch-language-from-your-account-menu.title":
    "Muda de idioma a partir do teu menu de conta",
  "changelog.entries.switch-language-from-your-account-menu.body":
    "English e Português ficam ao lado do seletor de claro e escuro no menu de conta, e no painel de conta no telemóvel.",
  "changelog.entries.the-theme-switch-moves-into-your-account-menu.title":
    "O seletor de tema passa para o teu menu de conta",
  "changelog.entries.the-theme-switch-moves-into-your-account-menu.body":
    "O claro e o escuro ficam junto a Guardados e Definições no menu de conta; sem sessão, o seletor fica na barra superior.",
  "changelog.entries.the-account-menu-drops-the-maintenance-controls.title":
    "O menu de conta deixa de ter os controlos de manuten\u00e7\u00e3o",
  "changelog.entries.the-account-menu-drops-the-maintenance-controls.body":
    "Preencher a plataforma, Simulações de fluxo e o seletor de Navegação aparecem só a admins da plataforma.",
  "changelog.entries.the-homepage-personas-take-turns.title":
    "As personas da página inicial passam a alternar",
  "changelog.entries.the-homepage-personas-take-turns.body":
    "A montra de personas avança a cada vinte segundos, para sob o rato e fica parada de vez quando escolhes uma.",
  "changelog.entries.persona-cards-now-show-the-banner.title":
    "Os cartões de persona já mostram o banner",
  "changelog.entries.persona-cards-now-show-the-banner.body":
    "Os cartões do diretório mostram o teu banner no topo, enquadrado como o posicionaste; sem banner, fica a mancha de cor.",
  "changelog.entries.save-profile-stays-off-until-you-change-something.title":
    "Guardar perfil só fica ativo quando mudas alguma coisa",
  "changelog.entries.save-profile-stays-off-until-you-change-something.body":
    "O botão fica apagado até mudares mesmo alguma coisa, e enquanto não mexeres em nada o outro diz Voltar.",
  "changelog.entries.hear-your-name-before-you-save-it.title":
    "Ouve o teu nome antes de o guardares",
  "changelog.entries.hear-your-name-before-you-save-it.body":
    "Um botão ouvir sob o campo da pronúncia usa a mesma voz que as visitas ouvem, para ajustares a grafia até soar a ti.",
  "changelog.entries.every-cookie-we-set-now-has-its-real-name.title":
    "Cada cookie que usamos passa a ter o nome verdadeiro",
  "changelog.entries.every-cookie-we-set-now-has-its-real-name.body":
    "A página de cookies lista os quatro cookies que usamos, o que cada um faz e quanto dura, e as escolhas de privacidade também.",
  "changelog.entries.a-safe-space-badge-has-to-be-earned.title":
    "Um emblema de espaço seguro tem de ser conquistado",
  "changelog.entries.a-safe-space-badge-has-to-be-earned.body":
    "As três visitas são verificadas antes de atribuir o emblema; a equipa pode atribuir com menos, com a razão registada.",
  "changelog.entries.rooms-in-a-vetted-group-are-for-its-members.title":
    "Os quartos de um grupo vetado são para os seus membros",
  "changelog.entries.rooms-in-a-vetted-group-are-for-its-members.body":
    "Os quartos de um grupo de habitação com triagem só são visíveis aos membros; o grupo, a cidade e as regras ficam abertos.",
  "changelog.entries.a-viewing-that-tells-you-what-happened.title":
    "Uma visita que te diz o que aconteceu",
  "changelog.entries.a-viewing-that-tells-you-what-happened.body":
    "Pedidos, aceitações, propostas de outro horário, recusas e cancelamentos chegam-te agora como notificações na aplicação.",
  "changelog.entries.the-exact-address-once-you-connect.title":
    "A morada exata, assim que se ligam",
  "changelog.entries.the-exact-address-once-you-connect.body":
    "Quem anuncia pode indicar a morada, visível só para conexões e visitas aceites; os outros continuam a ver o bairro.",
  "changelog.entries.an-answer-on-your-housing-application.title":
    "Uma resposta à tua candidatura de habitação",
  "changelog.entries.an-answer-on-your-housing-application.body":
    "Recebes notificação quando uma cooperativa ou grupo de habitação decide, e as páginas mostram o estado do teu pedido.",
  "changelog.entries.filter-for-pets-furnishing-and-deposit.title":
    "Filtra por animais, mobília e caução",
  "changelog.entries.filter-for-pets-furnishing-and-deposit.body":
    "Mobilado e Aceita animais são filtros, e quem anuncia pode indicar a caução, à qual podes pôr um limite na pesquisa.",
  "changelog.entries.a-warning-before-your-listing-expires.title":
    "Um aviso antes de o teu anúncio expirar",
  "changelog.entries.a-warning-before-your-listing-expires.body":
    "O teu anúncio avisa-te uma semana antes de os sessenta dias acabarem, e o cartão mostra quantos dias faltam.",
  "changelog.entries.landlord-recommendations-say-what-they-are.title":
    "As recomendações de senhorios dizem o que são",
  "changelog.entries.landlord-recommendations-say-what-they-are.body":
    "Dizes quando arrendaste a essa pessoa, a recomendação fica marcada como declarada e não verificada, e ela pode responder.",
  "changelog.entries.counts-and-dates-you-can-trust.title":
    "Contagens e datas em que podes confiar",
  "changelog.entries.counts-and-dates-you-can-trust.body":
    "As contagens do diretório e espaços seguros são reais, as datas também, e os guias de vistos e chegada têm data de revisão.",
  "changelog.entries.reporting-without-an-account.title":
    "Denunciar sem ter conta",
  "changelog.entries.reporting-without-an-account.body":
    "Enviar uma denúncia sem sessão falhava; agora funciona a partir das páginas de segurança, de um anúncio, evento ou perfil.",
  "changelog.entries.report-from-where-you-are.title":
    "Denuncia a partir de onde encontras o problema",
  "changelog.entries.report-from-where-you-are.body":
    "Um evento pode ser denunciado na própria página sem entrares na lista; oportunidades e perfis também têm denúncia.",
  "changelog.entries.a-receipt-when-you-report.title":
    "Um comprovativo assim que denuncias",
  "changelog.entries.a-receipt-when-you-report.body":
    "Uma confirmação com a referência do caso fica logo nas tuas notificações, para a guardares depois de fechares a mensagem.",
  "changelog.entries.every-decision-carries-a-reason.title":
    "Todas as decisões vêm com a sua justificação",
  "changelog.entries.every-decision-carries-a-reason.body":
    "Um moderador tem de escrever a justificação que recebes antes de registar aviso, restrição, suspensão, bloqueio ou remoção.",
  "changelog.entries.appeal-dates-you-can-hold-us-to.title":
    "Prazos de recurso a que nos podes obrigar",
  "changelog.entries.appeal-dates-you-can-hold-us-to.body":
    "A página de recurso mostra quanto tempo tens para o apresentar, e o teu recurso mostra a data em que te devemos resposta.",
  "changelog.entries.guides-and-partners-without-signing-in.title":
    "Páginas públicas que abrem mesmo sem sessão iniciada",
  "changelog.entries.guides-and-partners-without-signing-in.body":
    "O glossário, os parceiros, o voluntariado, o registo de governação e as listas de apoio jurídico e testagem abrem sem sessão.",
  "changelog.entries.a-code-to-follow-your-concern.title":
    "Um código para acompanhar uma preocupação que levantaste",
  "changelog.entries.a-code-to-follow-your-concern.body":
    "Levantar uma preocupação sem conta dá-te um código de referência para veres se está à espera, em análise ou fechada.",
  "changelog.entries.the-decision-log-can-grow.title":
    "O registo de decisões já pode receber a próxima decisão",
  "changelog.entries.the-decision-log-can-grow.body":
    "A equipa de governação escreve, edita e reordena entradas do registo público nas duas línguas, sem esperar por atualização.",
  "changelog.entries.partners-keep-their-own-page.title":
    "As organizações parceiras mantêm a sua própria página",
  "changelog.entries.partners-keep-their-own-page.body":
    "Uma organização parceira aprovada edita telefone, morada e descrição; nível e data de entrada ficam com a equipa.",
  "changelog.entries.one-way-to-apply-as-a-partner.title":
    "Uma só forma de te candidatares a parceria",
  "changelog.entries.one-way-to-apply-as-a-partner.body":
    "A página Para Organizações e o formulário levam à candidatura de parceria verdadeira, e a resposta chega na aplicação.",
  "changelog.entries.the-glossary-reads-in-portuguese.title":
    "O glossário abre na tua língua",
  "changelog.entries.the-glossary-reads-in-portuguese.body":
    "As etiquetas de categoria abrem também na tua língua, até seres tu a mudar, e a pesquisa lê as definições em português.",
  "changelog.entries.suggest-a-glossary-term.title":
    "Sugerir um termo que falta",
  "changelog.entries.suggest-a-glossary-term.body":
    "As sugestões chegam à equipa editorial, que tem uma consola para acrescentar o termo e terminar a definição em português.",
  "changelog.entries.reach-the-team-behind-an-opportunity.title":
    "Falar com a equipa por trás de uma oportunidade de voluntariado",
  "changelog.entries.reach-the-team-behind-an-opportunity.body":
    "Enviar mensagem à equipa abre uma conversa com quem publicou, e quem pode rever candidaturas vê a lista na sua publicação.",
  "changelog.entries.approved-resources-appear-straight-away.title":
    "Um recurso aprovado aparece no diretório",
  "changelog.entries.approved-resources-appear-straight-away.body":
    "Aprovar a sugestão de um membro publica a ficha no mesmo passo, com os dados confirmados antes.",
  "changelog.entries.guides-get-reviewed-on-time.title":
    "Os guias são revistos a tempo",
  "changelog.entries.guides-get-reviewed-on-time.body":
    "Um guia fica escondido até ser confirmado; os fora de prazo sinalizam a fila de administração e avisam quem os cuida.",
  "changelog.entries.the-trans-healthcare-guide-in-portuguese.title":
    "O guia de saúde trans, em português",
  "changelog.entries.the-trans-healthcare-guide-in-portuguese.body":
    "Os percursos clínicos e o diretório QTIPOC estão todos traduzidos, com tempos de espera, custos e referências legais.",
  "changelog.entries.forms-instead-of-email-links.title":
    "Formulários em vez de ligações de email",
  "changelog.entries.forms-instead-of-email-links.body":
    "Sugestões e perguntas de imprensa passam por formulários na app, para terem fila e resposta.",
  "changelog.entries.send-a-document-in-a-message.title":
    "Já podes enviar um documento numa mensagem",
  "changelog.entries.send-a-document-in-a-message.body":
    "Anexa um PDF, ficheiro de texto, CSV ou folha de cálculo até 20 MB; chega como cartão com nome, formato e tamanho.",
  "changelog.entries.delete-a-message-just-for-you.title":
    "Já podes eliminar uma mensagem só para ti",
  "changelog.entries.delete-a-message-just-for-you.body":
    "Eliminar só para mim fica ao lado de eliminar para todos; a mensagem sai só da tua vista, em todos os teus dispositivos.",
  "changelog.entries.mark-a-conversation-unread.title":
    "Já podes marcar uma conversa como não lida",
  "changelog.entries.mark-a-conversation-unread.body":
    "Marcar como não lida está no menu da conversa, vale em todos os dispositivos e limpa-se quando abres a conversa outra vez.",
  "changelog.entries.new-messages-reach-you-wherever-you-are.title":
    "As mensagens novas chegam-te onde quer que estejas",
  "changelog.entries.new-messages-reach-you-wherever-you-are.body":
    "A caixa de entrada e o contador de não lidas atualizam-se assim que chega mensagem a qualquer conversa, fechadas incluídas.",
  "changelog.entries.an-enquiry-reply-no-longer-fails-in-silence.title":
    "Responder a um contacto sobre casa já não falha em silêncio",
  "changelog.entries.an-enquiry-reply-no-longer-fails-in-silence.body":
    "Responder a um contacto sobre casa precisa de uma conexão; a conversa di-lo e oferece-te o pedido de conexão ali mesmo.",
  "changelog.entries.notifications-you-can-clear-that-open-the-right-thing.title":
    "Notificações que consegues limpar e que abrem o que dizem",
  "changelog.entries.notifications-you-can-clear-that-open-the-right-thing.body":
    "Limpam-se de vez em todos os dispositivos, abrem a publicação ou mensagem certa, e o número no topo bate certo com o sino.",
  "changelog.entries.hiding-your-photo-now-holds-everywhere.title":
    "Desligar a tua foto passa a valer em todo o lado",
  "changelog.entries.hiding-your-photo-now-holds-everywhere.body":
    "Mostrar a tua foto passa por uma única verificação em mensagens, eventos, conexões, cartões de membro e página pública.",
  "changelog.entries.someone-you-blocked-can-no-longer-vouch-for-you.title":
    "Quem bloqueaste já não te pode dar voto de confiança",
  "changelog.entries.someone-you-blocked-can-no-longer-vouch-for-you.body":
    "Bloquear recusa o voto de confiança, um voto existente deixa de contar e de aparecer no teu perfil, e desbloquear repõe-no.",
  "changelog.entries.a-hidden-vouch-list-no-longer-reads-as-none.title":
    "Uma lista de votos de confiança escondida já não se lê como nenhum voto",
  "changelog.entries.a-hidden-vouch-list-no-longer-reads-as-none.body":
    "Com a lista de votos de confiança privada, o cabeçalho do perfil mostra o número verdadeiro e diz que os nomes são privados.",
  "changelog.entries.a-private-profile-now-says-so-instead-of-looking-abandoned.title":
    "Um perfil privado passa a dizê-lo em vez de parecer abandonado",
  "changelog.entries.a-private-profile-now-says-so-instead-of-looking-abandoned.body":
    "Um perfil privado, ou só para conexões, tem uma nota curta a dizer que foi escolha da pessoa e o que mudaria.",
  "changelog.entries.hiding-yourself-now-holds-on-the-people-like-you-row.title":
    "Esconderes-te passa a valer na fila Pessoas como tu",
  "changelog.entries.hiding-yourself-now-holds-on-the-people-like-you-row.body":
    "Aplica bloqueios, esconderes-te de uma pessoa, Esconder-me durante 24 horas e remoções pela moderação, como qualquer lista.",
  "changelog.entries.renaming-your-username-no-longer-breaks-every-link-to-you.title":
    "Mudar de nome de utilizador já não parte todas as ligações para ti",
  "changelog.entries.renaming-your-username-no-longer-breaks-every-link-to-you.body":
    "As ligações antigas para o teu nome encaminham para o endereço novo e dizem-no, no perfil e na página pública.",
  "changelog.entries.you-can-search-the-member-directory-by-name.title":
    "Podes procurar no diretório de pessoas pelo nome",
  "changelog.entries.you-can-search-the-member-directory-by-name.body":
    "Uma caixa de procura encontra parte de um nome e funciona ao lado dos filtros que já tinhas.",
  "changelog.entries.the-persona-directory-now-searches-all-of-it-at-once.title":
    "O diretório de personas passa a procurar em tudo de uma vez",
  "changelog.entries.the-persona-directory-now-searches-all-of-it-at-once.body":
    "A procura corre no servidor sobre todas as personas, por isso vê para lá da número dois mil num único pedido.",
  "changelog.entries.a-co-owned-persona-link-opens-the-right-persona.title":
    "Uma persona partilhada abre a persona certa",
  "changelog.entries.a-co-owned-persona-link-opens-the-right-persona.body":
    "Cada persona tem um endereço só, no telemóvel e no computador, por isso uma ligação do perfil de quem copossui abre a certa.",
  "changelog.entries.no-more-persona-share-links-and-qr-codes-that-lead-nowhere.title":
    "Acabaram as ligações e códigos QR de personas que não levam a lado nenhum",
  "changelog.entries.no-more-persona-share-links-and-qr-codes-that-lead-nowhere.body":
    "Partilhar, código QR, cartão de contacto e Ver usam o endereço real da persona, ou ficam indisponíveis a dizer o que fazer.",
  "changelog.entries.co-owners-are-offered-leave-instead-of-a-delete-that-fails.title":
    "Quem copossui recebe Sair em vez de um Eliminar que falha",
  "changelog.entries.co-owners-are-offered-leave-instead-of-a-delete-that-fails.body":
    "Só quem criou a persona pode Eliminar, por isso quem copossui vê Sair nesse lugar; o aviso conta bem as pessoas afetadas.",
  "changelog.entries.the-personas-you-follow-now-have-a-home.title":
    "As personas que segues passam a ter um sítio",
  "changelog.entries.the-personas-you-follow-now-have-a-home.body":
    "Um separador Que segues no diretório de personas lista-as com deixar de seguir em cada linha e avisa quando publicam.",
  "changelog.entries.badges-levels-and-perks-now-read-in-your-language.title":
    "Distintivos e níveis passam a ler-se na tua língua",
  "changelog.entries.badges-levels-and-perks-now-read-in-your-language.body":
    "Os nomes dos distintivos, o que cada um pede, os filtros por categoria e os sete níveis seguem a língua que escolheste.",
  "changelog.entries.a-membership-card-check-shows-a-real-role-name.title":
    "A verificação de um cartão mostra um nome de função a sério",
  "changelog.entries.a-membership-card-check-shows-a-real-role-name.body":
    "Ler o cartão de quem copossui à porta mostra o nome da função; uma função desconhecida mostra algo legível.",
  "changelog.entries.invite-only-communities-can-finally-let-people-in.title":
    "As comunidades por convite já conseguem deixar entrar",
  "changelog.entries.invite-only-communities-can-finally-let-people-in.body":
    "Quem convidas para uma comunidade privada ou por convite vê-a e entra diretamente, e podes retirar o convite.",
  "changelog.entries.your-invitations-now-wait-for-you-in-one-place.title":
    "Os teus convites ficam à tua espera num só sítio",
  "changelog.entries.your-invitations-now-wait-for-you-in-one-place.body":
    "Uma página lista as comunidades que te pediram para entrar e quem te convidou, com abrir ou recusar; recusar é discreto.",
  "changelog.entries.an-archived-community-stays-readable-to-its-members.title":
    "Uma comunidade arquivada continua legível para quem a construiu",
  "changelog.entries.an-archived-community-stays-readable-to-its-members.body":
    "Quem era membro continua a ler todas as publicações e recursos, e ninguém pode publicar, responder, reagir ou entrar.",
  "changelog.entries.leaving-a-community-you-run-now-points-you-somewhere.title":
    "Sair de uma comunidade que é tua já te leva a algum lado",
  "changelog.entries.leaving-a-community-you-run-now-points-you-somewhere.body":
    "Uma comunidade não pode ficar sem quem responda por ela, por isso dizemos-to e levamos-te à passagem de testemunho.",
  "changelog.entries.the-communities-home-tab-shows-your-real-week.title":
    "O separador inicial das comunidades mostra a tua semana a sério",
  "changelog.entries.the-communities-home-tab-shows-your-real-week.body":
    "A vista geral lê das tuas comunidades: o que foi publicado, o que vem aí e o que está à tua espera.",
  "changelog.entries.you-can-see-a-communitys-gatherings-before-you-join.title":
    "Já podes ver os eventos de uma comunidade antes de entrares",
  "changelog.entries.you-can-see-a-communitys-gatherings-before-you-join.body":
    "Os eventos abertos veem-se de fora; o que a comunidade reserva a quem é membro continua reservado, e a página diz-to.",
  "changelog.entries.communities-can-set-a-mark-and-a-welcome-note.title":
    "As comunidades podem ter uma marca e uma nota de boas-vindas",
  "changelog.entries.communities-can-set-a-mark-and-a-welcome-note.body":
    "Uma marca pequena e quadrada ao lado do nome e uma nota de boas-vindas para quem chega; ambas são opcionais.",
  "changelog.entries.a-post-taken-down-now-comes-with-a-reason.title":
    "Uma publicação removida passa a vir com um motivo",
  "changelog.entries.a-post-taken-down-now-comes-with-a-reason.body":
    "A moderação pode dar um motivo e citar a regra da casa; isso chega-te e fica no registo da comunidade.",
  "changelog.entries.you-can-take-back-a-request-to-join.title":
    "Já podes retirar um pedido para entrar",
  "changelog.entries.you-can-take-back-a-request-to-join.body":
    "O botão de pedido enviado retira o teu pedido sem custo, e podes pedir outra vez de imediato.",
  "changelog.entries.finding-the-busiest-communities-is-instant.title":
    "Encontrar as comunidades mais activas é instantâneo",
  "changelog.entries.finding-the-busiest-communities-is-instant.body":
    "Ordenar o Descobrir por mais activas acontece do nosso lado, por isso os primeiros resultados chegam de uma vez.",
  "changelog.entries.an-outage-no-longer-looks-like-an-empty-page.title":
    "Uma falha já não parece uma página vazia",
  "changelog.entries.an-outage-no-longer-looks-like-an-empty-page.body":
    "Quando algo falha a carregar, dizemos isso e damos Tentar de novo; a mensagem de vazio só aparece quando é verdade.",
  "changelog.entries.onboarding-never-guesses-your-visibility.title":
    "As boas-vindas nunca adivinham a tua visibilidade",
  "changelog.entries.onboarding-never-guesses-your-visibility.body":
    "O passo das intenções avisa quando não carregou as tuas escolhas e oferece tentar de novo; nunca escreve um palpite.",
  "changelog.entries.reporting-a-person-says-what-actually-happens.title":
    "Denunciar uma pessoa diz o que acontece mesmo",
  "changelog.entries.reporting-a-person-says-what-actually-happens.body":
    "A confirmação descreve o que a moderação vai fazer; o texto antigo era o de sinalizar o selo de um espaço seguro.",
  "changelog.entries.mod-tools-bans-read-in-words-again.title":
    "As expulsões nas ferramentas de moderação voltam a ler-se por palavras",
  "changelog.entries.mod-tools-bans-read-in-words-again.body":
    "A duração, a citação da regra e o editor de expulsões aparecem em inglês e em português nas Ferramentas de moderação.",
  "changelog.entries.offline-no-longer-clears-what-youre-typing.title":
    "Perder rede já não apaga o que estavas a escrever",
  "changelog.entries.offline-no-longer-clears-what-youre-typing.body":
    "A página fica onde estava, com uma barra pequena a avisar que a ligação caiu; o ecrã offline fica só para abrir a app.",
  "changelog.entries.back-button-leaves-an-editor-cleanly.title":
    "Voltar atrás sai do editor num só toque",
  "changelog.entries.back-button-leaves-an-editor-cleanly.body":
    "As páginas que avisam sobre edições por guardar deixavam um passo escondido no histórico; agora é limpo, saias como saíres.",
  "changelog.entries.signed-out-tab-bar-is-whole-again.title":
    "A barra de separadores sem sessão está completa outra vez",
  "changelog.entries.signed-out-tab-bar-is-whole-again.body":
    "Sem conta, a barra do telemóvel oferece a biblioteca de recursos, o guia de espaços seguros e o Sobre, todos sem sessão.",
  "changelog.entries.installing-the-app-takes-one-tap-again.title":
    "Instalar a app volta a ser um toque",
  "changelog.entries.installing-the-app-takes-one-tap-again.body":
    "A página, a janela de instalação e a app partilham o único convite do navegador, por isso instalas com um toque.",
  "changelog.entries.notification-taps-land-on-the-right-screen.title":
    "Tocar numa notificação abre o ecrã certo",
  "changelog.entries.notification-taps-land-on-the-right-screen.body":
    "Na app instalada, a notificação de uma mensagem termina de abrir a conversa antes que algo a possa interromper.",
  "changelog.entries.the-installed-app-keeps-itself-current.title":
    "A app instalada mantém-se atualizada",
  "changelog.entries.the-installed-app-keeps-itself-current.body":
    "Uma app deixada aberta verifica se há versão nova cerca de uma vez por hora e oferece-te a habitual pastilha de atualização.",
  "changelog.entries.pausing-your-account-now-pauses-it.title":
    "Pausar a tua conta agora pausa mesmo",
  "changelog.entries.pausing-your-account-now-pauses-it.body":
    "O teu perfil sai de vista, deixas de ser contactável e a sessão termina; a confirmação só aparece depois disso.",
  "changelog.entries.pause-and-delete-live-in-one-place.title":
    "Pausar e apagar num só sítio",
  "changelog.entries.pause-and-delete-live-in-one-place.body":
    "Uma só página explica o que pausar e apagar fazem, e todos os outros ecrãs levam-te até lá.",
  "changelog.entries.content-settings-actually-filter-your-feed.title":
    "As definições de conteúdo em Interesses já funcionam",
  "changelog.entries.content-settings-actually-filter-your-feed.body":
    "Desligar eventos, saúde mental, ou sexualidade e identidade esconde essas comunidades do teu feed; o acesso fica igual.",
  "changelog.entries.you-can-stop-being-suggested-to-strangers.title":
    "Podes deixar de ser sugerido a quem não conheces",
  "changelog.entries.you-can-stop-being-suggested-to-strangers.body":
    "Em Visibilidade, podes sair da faixa de sugestões das outras pessoas; continuas a ver sugestões e ficas no diretório.",
  "changelog.entries.the-activity-switch-is-one-switch.title":
    "O interruptor de atividade é o mesmo nos dois sítios",
  "changelog.entries.the-activity-switch-is-one-switch.body":
    "Mudas a atividade recente nas Definições ou no teu perfil e vale nos dois, e cada um diz-te como apareces agora.",
  "changelog.entries.answer-a-connection-request-where-you-read-it.title":
    "Podes responder a um pedido de conexão onde o lês",
  "changelog.entries.answer-a-connection-request-where-you-read-it.body":
    "O perfil oferece aceitar, a notificação traz aceitar e recusar, e o que escreveste vai contigo para a conversa.",
  "changelog.entries.a-gathering-tells-you-when-it-is-nearly-full.title":
    "Um evento pode avisar-te quando faltam poucos lugares",
  "changelog.entries.a-gathering-tells-you-when-it-is-nearly-full.body":
    "Para eventos guardados ou com talvez, podes pedir um aviso quando faltam lugares; desligado por defeito, cala-se se abrir.",
  "changelog.entries.blocked-and-muted-in-one-place.title":
    "Pessoas bloqueadas e silenciadas na mesma lista",
  "changelog.entries.blocked-and-muted-in-one-place.body":
    "O painel lista quem bloqueaste e quem silenciaste, com a data e um toque para desfazer.",
  "changelog.entries.your-join-request-shows-its-deadline.title":
    "O teu pedido de adesão mostra o prazo, e um convite expirado não é o fim",
  "changelog.entries.your-join-request-shows-its-deadline.body":
    "Os sete dias começam quando és avisado; a página de estado mostra o prazo e pode reativar um convite expirado.",
  "changelog.entries.losing-your-google-account-is-no-longer-final.title":
    "Perder a conta Google já não significa perder a tua adesão",
  "changelog.entries.losing-your-google-account-is-no-longer-final.body":
    "Um administrador pode religar a tua adesão a uma nova conta Google que já provou controlar o teu endereço.",
  "changelog.entries.vouching-has-a-front-door.title":
    "Dar um voto de confiança a alguém passou a ter porta de entrada",
  "changelog.entries.vouching-has-a-front-door.body":
    "A página dos votos de confiança está no menu da tua conta e ao lado das tuas conexões, e o passo de início leva-te até lá.",
  "changelog.entries.recognition-counts-people-not-volume.title":
    "O reconhecimento conta pessoas e não volume",
  "changelog.entries.recognition-counts-people-not-volume.body":
    "Os pontos vêm só de coisas em que outra pessoa participou; os distintivos que ganhas sozinho continuam teus e à vista.",

  "changelog.entries.declining-a-connection-request-now-holds.title":
    "Recusar um pedido de conexão passa a valer",
  "changelog.entries.declining-a-connection-request-now-holds.body":
    "Um novo pedido tem de esperar, a espera cresce a cada recusa da mesma pessoa, e recusas suficientes impedem novos pedidos.",

  "changelog.entries.you-can-report-a-whole-community.title":
    "Podes denunciar uma comunidade inteira",
  "changelog.entries.you-can-report-a-whole-community.body":
    "A partir da página dela, com motivos como expor a identidade, divulgar dados pessoais, assédio, ódio e discriminação.",

  "changelog.entries.housing-reports-can-reach-the-urgent-queue.title":
    "As denúncias de habitação chegam à fila urgente",
  "changelog.entries.housing-reports-can-reach-the-urgent-queue.body":
    "Oferecem expor a identidade e divulgar dados pessoais como motivos, e uma denúncia urgente nunca é travada pelo limite.",

  "changelog.entries.hiding-a-housing-profile-now-hides-it.title":
    "Esconder um perfil de habitação passa a escondê-lo",
  "changelog.entries.hiding-a-housing-profile-now-hides-it.body":
    "Um perfil de quem partilha casa ou de quem arrenda que a moderação esconde desaparece ao navegar, na pesquisa e por link.",

  "changelog.entries.you-choose-whether-a-report-is-anonymous.title":
    "És tu que escolhes se uma denúncia é anónima",
  "changelog.entries.you-choose-whether-a-report-is-anonymous.body":
    "O anonimato é uma escolha tua, com o que cada opção te custa explicado; o campo de email volta a ser só um campo de email.",

  "changelog.entries.barring-someone-forever-needs-two-people.title":
    "Barrar alguém para sempre passa a precisar de duas pessoas",
  "changelog.entries.barring-someone-forever-needs-two-people.body":
    "A remoção continua imediata e barra por trinta dias; torná-la permanente espera por uma segunda pessoa dona ou moderadora.",

  "changelog.entries.a-community-can-read-its-own-history.title":
    "Uma comunidade passa a poder ler a sua própria história",
  "changelog.entries.a-community-can-read-its-own-history.body":
    "Donos e moderadores leem o registo nas ferramentas de moderação: remoções, papéis, congelamentos e passagens a privada.",

  "changelog.entries.we-now-publish-government-data-requests.title":
    "Passamos a publicar os pedidos de dados de tribunais e governos",
  "changelog.entries.we-now-publish-government-data-requests.body":
    "O relatório de transparência ganha uma secção para estes pedidos: quantos recebemos, o que pediam e o que fizemos.",

  "changelog.entries.dark-mode-gives-feedback-again.title":
    "O modo escuro volta a responder-te",
  "changelog.entries.dark-mode-gives-feedback-again.body":
    "O realce do cursor e do teclado pintava quase a cor da página em 69 superfícies; corrigido, com a opção de menu e o brilho.",

  "changelog.entries.persona-pages-had-text-you-could-barely-read.title":
    "As páginas de persona tinham texto quase ilegível",
  "changelog.entries.persona-pages-had-text-you-could-barely-read.body":
    "Treze aparências tinham texto discreto, datas e linhas de ajuda demasiado ténues; cada uma cumpre agora o mínimo de 4,5.",

  "changelog.entries.things-that-were-meant-to-move-now-move.title":
    "O que era suposto mexer volta a mexer",
  "changelog.entries.things-that-were-meant-to-move-now-move.body":
    "Onze animações não faziam nada: listas e seletores de data abriam de repente e mudar de persona cortava; voltam a correr.",

  "changelog.entries.your-identity-details-now-reach-only-real-matches.title":
    "Os teus detalhes de identidade chegam agora só a matches reais",
  "changelog.entries.your-identity-details-now-reach-only-real-matches.body":
    "A identidade de género e as necessidades de espaço seguro no perfil de casa chegam a alguém só depois de ambos darem like.",

  "changelog.entries.review-queues-no-longer-hide-people-who-are-waiting.title":
    "As filas de revisão já não escondem quem está à espera",
  "changelog.entries.review-queues-no-longer-hide-people-who-are-waiting.body":
    "As filas de comunidades, reivindicações e habitação paravam nos primeiros 200 pedidos; agora carregam tudo e mostram o total.",

  "changelog.entries.press-kit-photos-can-be-uploaded-again.title":
    "As fotografias do kit de imprensa podem ser carregadas",
  "changelog.entries.press-kit-photos-can-be-uploaded-again.body":
    "A fotografia de um contacto de imprensa só podia ser um link; podes carregá-la, e os links limitam-se a sítios que servimos.",

  "changelog.entries.a-mistyped-address-says-not-found.title":
    "Um endereço mal escrito diz que não existe",
  "changelog.entries.a-mistyped-address-says-not-found.body":
    "Um identificador danificado num link dava um erro de servidor; cerca de vinte endereços dizem agora que aquilo não existe.",
  "changelog.tag.about": "L\u00ea onde nos posicionamos",
  "changelog.tag.partners": "Vê os nossos parceiros",
  "changelog.tag.aboutCommunities": "Ver como funcionam as comunidades",
  "changelog.tag.work": "Abrir o teu Trabalho",
  "changelog.tag.settings": "Definições de notificações",
  "changelog.tag.privacySettings": "Abrir as tuas definições de privacidade",
  "changelog.tag.messages": "Abrir mensagens",
  "changelog.tag.createGathering": "Criar um evento",
  "changelog.tag.startCommunity": "Começar uma comunidade",
  "changelog.tag.communities": "Ver comunidades",
  "changelog.tag.bookClubs": "Clubes de leitura",
  "changelog.tag.subprofiles": "Ver subperfis",
  "changelog.tag.personas": "Ver personas",
  "changelog.tag.gettingStarted": "Primeiros passos",
  "changelog.tag.housing": "Ver habitação",
  "changelog.tag.housingViewings": "Ver as tuas visitas",
  "changelog.tag.directory": "Abrir o diretório",
  "changelog.tag.cinema": "Visitar o Cinema",
  "changelog.tag.forum": "Visitar o fórum",
  "changelog.tag.sessions": "Vê as tuas sessões ativas",
  "changelog.tag.profile": "Abrir o teu perfil",
  "changelog.tag.gatherings": "Ver eventos",
  "changelog.tag.members": "Conhecer os membros",
  "changelog.tag.events": "Abrir o Events Hub",
  "changelog.tag.roadmap": "Abrir o roteiro",
  "changelog.tag.magazine": "Abrir a revista",
  "changelog.tag.magazineSections": "Navegar por seção",
  "changelog.tag.magazineWriter": "Ferramenta da equipa: o espaço de escrita",
  "changelog.tag.badges": "Ver emblemas e níveis",
  "changelog.tag.safety": "Ver a nossa abordagem à segurança",
  "changelog.tag.editProfile": "Editar o teu perfil",
  "changelog.tag.employerReviews": "Ler avaliações de empregadores",
  "changelog.tag.studio": "Visitar o Studio",
  "changelog.tag.search": "Experimentar a pesquisa global",
  "changelog.tag.topics": "Ver os tópicos",
  "changelog.tag.perks": "Vê as tuas vantagens",
  "changelog.tag.volunteer": "Encontra o teu caminho",
  "changelog.tag.postVolunteer": "Publicar oportunidade",
  "changelog.tag.notifications": "Abrir as tuas notificações",
  "changelog.tag.connections": "Abrir as tuas conexões",
  "changelog.tag.trustNetwork": "Ferramenta da equipa: a rede de confiança",
  "changelog.tag.invite": "Convidar alguém",
  "changelog.tag.imprint": "Ler o aviso legal",
  "changelog.tag.terms": "Ler os termos",
  "changelog.tag.library": "Abrir a biblioteca",
  "changelog.tag.feed": "Abrir o teu feed",
  "changelog.tag.myEvents": "Abrir Meus Eventos",
  "changelog.tag.safeSpaces": "Encontrar um espaço seguro",
  "changelog.tag.cookies": "Ver a lista completa",
  "changelog.tag.pressKit": "Abrir o kit de imprensa",
  "changelog.tag.pushDevices": "Gerir os teus dispositivos",
  "changelog.tag.magazineDesk": "Ferramenta da equipa: a redação",
  "changelog.tag.comingOut": "Ler o guia de sair do armário",
  "changelog.tag.guidelines": "Ler as diretrizes da comunidade",
  "changelog.tag.guideIndex": "Ver todos os guias",
  "changelog.tag.requestInvite": "Juntar-me à QueerPulse",
  "changelog.tag.privacy": "Ler a política de privacidade",
  "changelog.tag.flatmates": "Ver o quadro de colegas de casa",
  "changelog.tag.tenantRights": "Conhece os teus direitos",
  "changelog.tag.workProfile": "Abrir o teu perfil de trabalho",
  "changelog.tag.help": "Abrir o centro de ajuda",
  "changelog.tag.glossary": "Abrir o glossário",
  "changelog.tag.governance": "Ver como o QueerPulse é gerido",
  "changelog.tag.appealOutcome": "Ver o estado do teu recurso",
  "changelog.tag.hateCrime": "Ler recursos sobre crimes de ódio",
  "changelog.tag.changemakers": "Ver os nossos Changemakers",
  "changelog.tag.vouch": "Dar um voto de confiança a alguém",
  "changelog.tag.culture": "Visitar a Cultura",
  "changelog.tag.myCards": "Ver os teus cartões",

  "changelog.tag.magazineSearch": "Pesquisar na revista",
  "changelog.tag.resources": "Ver os guias",
  "changelog.tag.readingGroups": "Encontrar um clube de leitura",

  "changelog.tag.arriving": "Acabaste de chegar a Lisboa?",
  "changelog.tag.housingGroups": "Ver grupos de habitação",
  "changelog.entries.post-a-room-in-a-housing-group.title":
    "Partilha um quarto dentro de um grupo de habitação",
  "changelog.entries.post-a-room-in-a-housing-group.body":
    "Publica um quarto num grupo de habitação verificado, com a renda e a acessibilidade pedidas; um moderador lê-o primeiro.",
  "changelog.entries.the-housing-board-is-open.title":
    "O quadro de alojamento está aberto",
  "changelog.entries.the-housing-board-is-open.body":
    "Quartos e casas anunciados por membros chegam ao quadro depois de moderação, e o teu anúncio mostra-te a decisão e o motivo.",
  "changelog.entries.gatherings-say-where-and-what-they-cost.title":
    "Os eventos dizem onde são e quanto custam",
  "changelog.entries.gatherings-say-where-and-what-they-cost.body":
    "A morada, as indicações de chegada, o bairro e a acessibilidade ficam guardados e à vista; a morada exata chega a quem vai.",
  "changelog.entries.hosts-run-their-own-door.title":
    "Quem organiza controla a própria porta",
  "changelog.entries.hosts-run-their-own-door.body":
    "Avisa quem vai, regista entradas à porta, vê as necessidades de acesso partilhadas, e impede alguém num evento.",
  "changelog.entries.the-safe-space-badge-has-a-mechanism.title":
    "O selo de espaço seguro passa a valer o que a página diz",
  "changelog.entries.the-safe-space-badge-has-a-mechanism.body":
    "Três pessoas sem ligação ao espaço têm de o visitar antes do selo, e cada decisão leva um motivo escrito.",
  "changelog.entries.the-directory-answers-is-it-open-and-can-i-get-in.title":
    "Está aberto? E consigo entrar?",
  "changelog.entries.the-directory-answers-is-it-open-and-can-i-get-in.body":
    "Mostra se um espaço está aberto agora, filtra pelo acesso de que precisas, e ordena pelo mais perto com tempo a pé.",
  "changelog.entries.a-venue-is-asked-before-it-hosts-you.title":
    "O espaço é consultado antes de te receber",
  "changelog.entries.a-venue-is-asked-before-it-hosts-you.body":
    "Indicar um negócio como espaço consulta quem é dono, que confirma ou retira; até lá o evento fica fora da página pública.",
  "changelog.entries.arriving-points-at-real-things.title":
    "Chegar a Lisboa aponta para coisas reais",
  "changelog.entries.arriving-points-at-real-things.body":
    "A página para quem chegou mostra eventos reais, espaços e comunidades reais, e uma lista das primeiras duas semanas.",
  "changelog.entries.what-you-send-in-now-gets-an-answer.title":
    "O que envias passa a ter resposta",
  "changelog.entries.what-you-send-in-now-gets-an-answer.body":
    "Um grupo de leitura proposto torna-se uma comunidade tua; quartos, senhorios e apresentações recebem decisão e motivo.",
  "changelog.entries.the-magazine-has-pictures.title": "A revista tem imagens",
  "changelog.entries.the-magazine-has-pictures.body":
    "Os editores carregam a imagem de abertura e colocam fotografias no texto; aparece no artigo, na capa e nos cartões.",
  "changelog.entries.an-older-piece-tells-you-where-it-stands.title":
    "Um texto mais antigo diz-te em que pé está",
  "changelog.entries.an-older-piece-tells-you-where-it-stands.body":
    "Em revisão, arquivado ou substituído, um texto continua legível com uma nota datada; também pode sair em português.",
  "changelog.entries.corrections-and-content-notes-reach-the-reader.title":
    "As correcções e os avisos de conteúdo chegam-te agora",
  "changelog.entries.corrections-and-content-notes-reach-the-reader.body":
    "As correções aparecem no artigo, com data e por ordem, e os avisos de conteúdo ficam antes do corpo, onde os podes dispensar.",
  "changelog.entries.the-magazine-front-page-is-editors-work.title":
    "A capa da revista volta a ser o trabalho dos editores",
  "changelog.entries.the-magazine-front-page-is-editors-work.body":
    "A capa abre com o texto escolhido e segue a ordem da edição atual, agrupada por secções; o cabeçalho diz a edição e a data.",
  "changelog.entries.search-the-whole-magazine-archive.title":
    "Pesquisa tudo o que a revista publicou",
  "changelog.entries.search-the-whole-magazine-archive.body":
    "Pesquisa por título, entrada, corpo e etiqueta, por relevância; as etiquetas dos artigos são ligações que podes seguir.",
  "changelog.entries.a-byline-is-a-person-now.title":
    "Uma assinatura na revista é uma pessoa a sério",
  "changelog.entries.a-byline-is-a-person-now.body":
    "Quem escreve tem um perfil de autoria editável, as assinaturas ligam ao perfil de membro, e os textos ficam lá creditados.",
  "changelog.entries.your-story-submission-gets-an-answer.title":
    "A tua proposta de texto tem agora uma resposta",
  "changelog.entries.your-story-submission-gets-an-answer.body":
    "Os editores aceitam, recusam ou encomendam uma proposta e escrevem-te uma nota; a decisão chega às tuas notificações.",
  "changelog.entries.every-guide-says-when-it-was-last-checked.title":
    "Cada guia diz quando foi visto pela última vez",
  "changelog.entries.every-guide-says-when-it-was-last-checked.body":
    "Cada guia tem uma data de revisão que a equipa acompanha; um novo índice lista-os todos, dezassete sem ligação nenhuma.",
  "changelog.entries.the-reading-group-directory-is-real.title":
    "O directório de clubes de leitura é real",
  "changelog.entries.the-reading-group-directory-is-real.body":
    "Uma proposta aprovada cria um grupo que podes encontrar, abrir e pedir para entrar, com quem o propôs como anfitrião.",
  "changelog.entries.in-this-issue-replaces-the-members-digest.title":
    "“Nesta edição” substitui a newsletter para membros",
  "changelog.entries.in-this-issue-replaces-the-members-digest.body":
    'A newsletter fica como um painel "Nesta edição" em cada página de edição, com uma notificação quando sai uma edição.',
  "changelog.entries.the-press-kit-carries-real-brand-assets.title":
    "O kit de imprensa tem ficheiros de marca a sério",
  "changelog.entries.the-press-kit-carries-real-brand-assets.body":
    "A marca em vetorial e alta resolução, uma versão monocromática, o ícone da aplicação e uma referência de cores e tipografia.",
  "changelog.entries.cinema-and-culture-say-what-they-are.title":
    "O Cinema e a Cultura deixaram de anunciar o que não existe",
  "changelog.entries.cinema-and-culture-say-what-they-are.body":
    "O Cinema e a Cultura dizem com clareza que ainda não abriram, e a revista pede a quem não tem sessão para entrar.",
  "changelog.entries.an-issue-stays-under-wraps-until-it-ships.title":
    "Uma edição fica guardada até sair",
  "changelog.entries.an-issue-stays-under-wraps-until-it-ships.body":
    "A capa, o número, o título e o tema de uma edição por publicar ficam escondidos dos leitores; a redação vê tudo.",

  "changelog.entries.the-directory-stopped-going-blank.title":
    "O directório local deixou de ficar em branco",
  "changelog.entries.the-directory-stopped-going-blank.body":
    "O diretório e o formulário para listares o teu negócio podiam abrir vazios; os nomes das categorias vivem agora por si.",
  "changelog.entries.notification-previews-stay-hidden-on-iphone.title":
    "Esconder as pré-visualizações já funciona no iPhone",
  "changelog.entries.notification-previews-stay-hidden-on-iphone.body":
    "Esconder as pré-visualizações viaja com a tua conta, a notificação sai já sem conteúdo, e vem ligada por omissão.",
  "changelog.entries.leaving-no-longer-deletes-other-peoples-gatherings.title":
    "Sair já não apaga os eventos de outras pessoas",
  "changelog.entries.leaving-no-longer-deletes-other-peoples-gatherings.body":
    "Apagar uma conta apagava os seus eventos; um futuro passa a quem co-organiza ou é cancelado com aviso a quem ia.",
  "changelog.entries.a-new-device-signing-in-tells-you.title":
    "Ficas a saber quando um novo dispositivo inicia sessão",
  "changelog.entries.a-new-device-signing-in-tells-you.body":
    "Um dispositivo desconhecido envia-te uma notificação com o tipo e a hora; a lista de sessões identifica cada uma.",
  "changelog.entries.nothing-promises-you-an-email-any-more.title":
    "Já nada te promete um email",
  "changelog.entries.nothing-promises-you-an-email-any-more.body":
    "Lista de espera, anúncios, propostas da Cultura e candidaturas dizem agora que a resposta chega nas notificações.",
  "changelog.entries.the-status-page-works-without-an-account.title":
    "A página de estado funciona sem conta",
  "changelog.entries.the-status-page-works-without-an-account.body":
    "A página mostra o estado real dos serviços e os incidentes que registámos.",
  "changelog.entries.data-requests-get-a-real-answer.title":
    "Os pedidos de dados têm uma resposta a sério",
  "changelog.entries.data-requests-get-a-real-answer.body":
    "Um pedido entra numa fila ordenada pelo prazo legal, e a decisão chega-te como notificação com o número de referência.",
  "changelog.entries.we-ask-again-when-the-rules-change.title":
    "Voltamos a perguntar quando os Termos ou as Diretrizes mudam",
  "changelog.entries.we-ask-again-when-the-rules-change.body":
    "Depois de uma mudança relevante, pedimos-te para ler o que mudou e concordar de novo, e fica um registo com data.",
  "changelog.entries.iphone-notifications-explain-the-install-step.title":
    "As notificações no iPhone explicam o passo da instalação",
  "changelog.entries.iphone-notifications-explain-the-install-step.body":
    "A definição diz-te para adicionares a QueerPulse ao ecrã principal primeiro e liga diretamente para esse passo.",
  "changelog.entries.a-heads-up-before-your-account-is-deleted.title":
    "Um aviso antes de a tua conta ser apagada",
  "changelog.entries.a-heads-up-before-your-account-is-deleted.body":
    "Recebes uma notificação três dias antes de a eliminação ficar definitiva, e cancelar continua a ser um passo só.",
  "changelog.entries.moderators-see-the-positions-at-the-queue.title":
    "A modera\u00e7\u00e3o v\u00ea as posi\u00e7\u00f5es junto \u00e0 fila",
  "changelog.entries.moderators-see-the-positions-at-the-queue.body":
    "As duas filas de denúncias abrem com as três regras que mais importam, como nunca pedir a ninguém que prove o género.",
  "changelog.entries.where-we-stand-intersectionality-and-palestine.title":
    "Onde nos posicionamos: vidas trans, Palestina, e o resto",
  "changelog.entries.where-we-stand-intersectionality-and-palestine.body":
    "A página Sobre nomeia a interseccionalidade, a autodeterminação trans, o genocídio em Gaza e três compromissos.",
  "changelog.entries.directory-cards-show-who-runs-the-place.title":
    "Quem gere um espaço mostra agora a sua cara no cartão",
  "changelog.entries.directory-cards-show-who-runs-the-place.body":
    "O círculo ao lado do nome de quem gere mostra a fotografia de perfil, ou a inicial; uma ficha anónima não mostra nenhuma.",
  "changelog.entries.members-can-put-something-to-a-vote.title":
    "Podes submeter algo a votação",
  "changelog.entries.members-can-put-something-to-a-vote.body":
    "Apresenta uma moção, junta dez assinaturas incluindo a tua, e a equipa define o período de votação.",
  "changelog.entries.a-governance-vote-now-needs-enough-people-to-count.title":
    "Uma votação de governação passa a precisar de gente suficiente para contar",
  "changelog.entries.a-governance-vote-now-needs-enough-people-to-count.body":
    "O resultado só conta com um quórum de um décimo dos membros ativos ou dez pessoas, e as propostas mostram a participação.",
  "changelog.entries.anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet.title":
    "Qualquer pessoa numa comunidade pode sinalizar um proprietário ausente",
  "changelog.entries.anyone-in-a-community-can-flag-an-owner-who-has-gone-quiet.body":
    "Reporta um proprietário ausente uma vez por dia; se ele apagar a conta, a propriedade passa a um coproprietário ou moderador.",
  "changelog.entries.the-constitution-links-through-to-the-code-of-conduct.title":
    "A Constituição liga ao Código de Conduta",
  "changelog.entries.the-constitution-links-through-to-the-code-of-conduct.body":
    "Ler o Código de Conduta passa a abri-lo; Descarregar PDF e Ver a Assembleia não levavam a nada, por isso saíram.",
  "changelog.entries.menu-resizes-smoothly.title":
    "O menu principal muda de tamanho suavemente entre secções",
  "changelog.entries.menu-resizes-smoothly.body":
    "O painel aberto ajusta a altura gradualmente ao mudares de secção no menu de topo; com movimento reduzido, muda de imediato.",
  "changelog.entries.nearby-places-full-cards.title":
    "Os locais a curta dist\u00e2ncia a p\u00e9 passam a mostrar o cart\u00e3o completo",
  "changelog.entries.nearby-places-full-cards.body":
    "As sugestões usam o cartão completo do diretório local, com foto, selo de espaço seguro, avaliação e distância a pé.",
  "changelog.entries.map-pin-opens-place.title":
    "Tocar num local no mapa passa a abri-lo",
  "changelog.entries.map-pin-opens-place.body":
    "Tocar num pino limpa o filtro de área e entrega o painel inteiro a esse local, com o mapa a aproximar-se dele.",
  "changelog.entries.review-line-breaks.title":
    "As avaliações mantêm os teus parágrafos e dobram-se quando ficam longas",
  "changelog.entries.review-line-breaks.body":
    "As quebras de parágrafo ficam como as escreveste, e as avaliações longas dobram-se nas primeiras linhas com Ler mais.",
  "changelog.entries.directory-filters-in-one-row.title":
    "A barra de filtros do diretório passa a ser uma só linha",
  "changelog.entries.directory-filters-in-one-row.body":
    "A barra assenta abaixo da navegação e mantém-se legível; os tipos de lugar mudaram para o Refinar, que conta os filtros.",
  "changelog.entries.volunteer-applicants-community-organisers.title":
    "As comunidades passam a poder rever as suas candidaturas de voluntariado",
  "changelog.entries.volunteer-applicants-community-organisers.body":
    "Quem detém, co-detém ou modera a comunidade da oportunidade pode ler as candidaturas e aceitar ou recusar.",
  "changelog.entries.invites-go-out-by-hand.title":
    "Aprovar um pedido de adesão passa a dizer com clareza o que acontece a seguir",
  "changelog.entries.invites-go-out-by-hand.body":
    "Prometia um email que a QueerPulse não envia; agora diz que os convites seguem à mão e mostra a ligação para copiar.",
  "changelog.entries.sessions-page-links-reach-a-person.title":
    "As tuas sessões ativas já conseguem chegar a uma pessoa",
  "changelog.entries.sessions-page-links-reach-a-person.body":
    "As duas ligações abrem a secção Conta da Ajuda e o formulário de contacto com o tema de acesso à conta.",
  "changelog.entries.mod-tools-sections-fade-in-as-you-switch.title":
    "As sec\u00e7\u00f5es das ferramentas de modera\u00e7\u00e3o chegam em vez de aparecerem de repente",
  "changelog.entries.mod-tools-sections-fade-in-as-you-switch.body":
    "Passar entre Resumo, Pedidos, Denúncias e o resto surge com um leve subir e esbatimento; com movimento reduzido é imediato.",
  "changelog.entries.member-rows-in-mod-tools-hold-their-actions-in-one-menu.title":
    "Gerir as pessoas de uma comunidade volta a ler-se como uma lista de pessoas",
  "changelog.entries.member-rows-in-mod-tools-hold-their-actions-in-one-menu.body":
    "Tornar alguém mod, dar cotitularidade e remover uma pessoa ficam atrás de um único botão de menu no fim da linha.",
  "changelog.entries.studio-and-cinema-speak-portuguese-in-more-places.title":
    "O Studio e o Cinema falam portugu\u00eas em mais s\u00edtios",
  "changelog.entries.studio-and-cinema-speak-portuguese-in-more-places.body":
    "Botões, títulos, separadores e estados vazios seguem a tua língua; a obra fica como o autor a escreveu.",
  "changelog.entries.your-devices-list-stops-collecting-old-sign-ins.title":
    "A tua lista de dispositivos deixa de acumular sess\u00f5es antigas",
  "changelog.entries.your-devices-list-stops-collecting-old-sign-ins.body":
    "Iniciar sessão substitui a sessão que este navegador já tinha, as caducadas saem, e um botão termina todas as outras.",
  "changelog.entries.devices-say-when-you-signed-in-and-when-you-were-last-there.title":
    "Cada dispositivo diz quando iniciaste sess\u00e3o e mais ou menos quando l\u00e1 estiveste pela \u00faltima vez",
  "changelog.entries.devices-say-when-you-signed-in-and-when-you-were-last-there.body":
    "Sessão iniciada mostra quando iniciaste mesmo sessão nesse dispositivo, mais uma linha aproximada de última atividade.",
  "changelog.entries.profile-sections-share-one-left-edge.title":
    "Todas as secções do teu perfil alinham pela mesma margem",
  "changelog.entries.profile-sections-share-one-left-edge.body":
    'As secções partilham a margem esquerda de "Espaços que geres", por isso a coluna fica alinhada, no telemóvel também.',
  "changelog.entries.my-communities-waits-instead-of-saying-you-have-none.title":
    "As minhas comunidades esperam pela tua lista em vez de dizerem que n\u00e3o tens nenhuma",
  "changelog.entries.my-communities-waits-instead-of-saying-you-have-none.body":
    "Um esqueleto segura a página até as tuas adesões carregarem, e a linha sob o título espera pelo número verdadeiro.",
  "changelog.entries.say-what-you-do-on-your-profile.title":
    "Podes dizer o que fazes no teu perfil e ser encontrada por isso",
  "changelog.entries.say-what-you-do-on-your-profile.body":
    'Escolhe a tua área e funções no editor do perfil; aparecem em "Trabalha em" e colocam-te nos filtros do diretório de membros.',
  "changelog.entries.admin-account-menu-is-real.title":
    "O botão de conta da barra de administração passou a fazer alguma coisa",
  "changelog.entries.admin-account-menu-is-real.body":
    "O botão identifica a conta com que estás autenticado e abre perfil, definições, sessões, acessos e terminar sessão.",
  "changelog.entries.admin-sidebar-grouped-sections.title":
    "A barra lateral de administração está agrupada em secções que podes fechar",
  "changelog.entries.admin-sidebar-grouped-sections.body":
    "32 links ficam em oito secções identificadas; a barra lembra o que deixaste aberto e os cabeçalhos fechados mostram totais.",
  "changelog.entries.since-friday-panel-removed.title":
    "O painel Desde sexta da redação deixou de existir",
  "changelog.entries.since-friday-panel-removed.body":
    "O feed de atividade lê o mesmo registo e cada peça mantém o separador Histórico, por isso a barra lateral ficou mais curta.",
  "changelog.entries.writer-desk-header-says-whats-due.title":
    "O cabeçalho do teu espaço de escrita passa a dizer o que está para entregar",
  "changelog.entries.writer-desk-header-says-whats-due.body":
    "O cabeçalho identifica a página, conta os trabalhos em aberto e diz a entrega mais próxima, ou que não tens nada em mãos.",
  "changelog.entries.editors-can-write-their-own-pieces.title":
    "Quem edita a revista pode escrever uma peça, e não apenas encomendá-la",
  "changelog.entries.editors-can-write-their-own-pieces.body":
    "Escrever fica ao lado de Encomendar, dispensa o briefing, cria a peça contigo como autoria e leva-te direto ao editor.",
  "changelog.entries.editor-pages-start-at-the-top.title":
    "As páginas do editor da revista já não começam com uma faixa de creme vazio",
  "changelog.entries.editor-pages-start-at-the-top.body":
    "Cada ecrã do editor reservava uma faixa para uma barra de navegação que nunca mostra; essa faixa foi libertada.",
  "changelog.entries.issue-publish-date-optional.title":
    "Uma edição da revista já não precisa de data para existir",
  "changelog.entries.issue-publish-date-optional.body":
    "Número, título e tema chegam; a data vive num cartão de Data de publicação que podes definir ou remover mais tarde.",
  "changelog.entries.cohost-invite-form-reads-properly.title":
    "Convidar quem co-organiza já se lê como deve ser",
  "changelog.entries.cohost-invite-form-reads-properly.body":
    "O passo das condições lê-se inteiro nas duas línguas, mostra quem convidaste com foto e pronomes, e descreve cada função.",
  "changelog.entries.desk-activity-reads-in-plain-language.title":
    "A atividade da reda\u00e7\u00e3o passa a ler-se em linguagem normal",
  "changelog.entries.desk-activity-reads-in-plain-language.body":
    "A Atividade e o histórico leem-se como frases: quem fez, o quê e quando; os passos automáticos aparecem como Sistema.",
  "changelog.entries.mod-tools-became-a-console.title":
    "As ferramentas de modera\u00e7\u00e3o passam a ser uma consola com barra de sec\u00e7\u00f5es",
  "changelog.entries.mod-tools-became-a-console.body":
    "Abrem no que está à tua espera, com barra para Pedidos, Denúncias, Pessoas, Convites, Cartão de membro e Zona de risco.",
  "changelog.entries.share-card-shows-your-own-gathering.title":
    "O cart\u00e3o de partilha de um conv\u00edvio mostra agora esse conv\u00edvio",
  "changelog.entries.share-card-shows-your-own-gathering.body":
    "O cartão mostra o evento que estás a gerir, com título, data, local e foto de capa; Copiar dá-te o link público.",
  "changelog.entries.place-page-reads-in-one-piece.title":
    "A p\u00e1gina de um espa\u00e7o passa a ler-se como um todo",
  "changelog.entries.place-page-reads-in-one-piece.body":
    'O horário vive num só cartão, a semana em duas colunas e o estado ao lado do título; "Onde fica" é também um só cartão.',
  "changelog.entries.place-pages-open-all-at-once.title":
    "A p\u00e1gina de um espa\u00e7o passa a abrir j\u00e1 com as fotografias",
  "changelog.entries.place-pages-open-all-at-once.body":
    "Um ecrã de carregamento curto diz em que passo vai, e a página chega já com as fotografias no lugar.",
  "changelog.entries.browse-every-tag-by-category.title":
    "Explora todas as etiquetas por categoria em vez de adivinhar a palavra",
  "changelog.entries.browse-every-tag-by-category.body":
    'Um botão "Ver todas" abre a lista toda por categoria; toca numa etiqueta para a juntar ou retirar, ou pesquisa em todas.',
  "changelog.entries.backspace-keeps-your-tags.title":
    "O backspace deixa de apagar as etiquetas que j\u00e1 escolheste",
  "changelog.entries.backspace-keeps-your-tags.body":
    "Manter o backspace premido num campo de etiquetas limpa só o texto que escreves; as etiquetas saem no x da própria etiqueta.",
  "changelog.entries.map-loader-stays-in-its-panel.title":
    "O mapa do diret\u00f3rio passa a carregar dentro do seu pr\u00f3prio painel",
  "changelog.entries.map-loader-stays-in-its-panel.body":
    "Mudar de Lista para Mapa cobria a janela inteira com o carregamento; agora preenche o painel do mapa e a página mantém-se.",
  "changelog.entries.plum-headers-reach-the-top.title":
    "Os cabe\u00e7alhos cor de ameixa passam a chegar ao topo",
  "changelog.entries.plum-headers-reach-the-top.body":
    "Em Espaços seguros, Cultura, Empregos e Habitação ficava uma faixa de creme atrás da navegação; a cor de ameixa preenche-a.",
  "changelog.entries.footer-closes-the-page.title":
    "As páginas curtas passam a acabar no fundo da janela",
  "changelog.entries.footer-closes-the-page.body":
    "Todas as páginas chegam ao fundo da janela, por isso o rodapé fica em baixo mesmo numa página curta como os teus cartões.",
  "changelog.entries.tab-title-follows-the-page.title":
    "O separador do navegador diz em que p\u00e1gina est\u00e1s",
  "changelog.entries.tab-title-follows-the-page.body":
    "As páginas com nome próprio definem o título do separador, e todas as outras mostram o nome QueerPulse assim que chegas.",
  "changelog.entries.magazine-issues-run-the-desk.title":
    "As edições passam a mandar na redação",
  "changelog.entries.magazine-issues-run-the-desk.body":
    'Chega um botão "Nova edição" e um seletor de edição; as peças esperam em Sem edição até as arrumares, e publicar arquiva-as.',
  "changelog.entries.local-map-reads-clearly.title":
    "O mapa local voltou a ler-se bem",
  "changelog.entries.local-map-reads-clearly.body":
    "As ruas têm uma escala quente e contorno próprio, os nomes recortam-se com nitidez, e cada freguesia é nomeada uma só vez.",
  "changelog.entries.reviews-sort-on-quiet-listings.title":
    "Ordenar e filtrar avalia\u00e7\u00f5es passa a funcionar nos espa\u00e7os mais sossegados",
  "changelog.entries.reviews-sort-on-quiet-listings.body":
    "A partir da segunda avaliação ordena por recentes, antigas, úteis ou classificação, ou filtra por foto ou resposta.",
  "changelog.entries.map-narrows-to-the-area-you-pick.title":
    "Escolher uma zona no mapa limpa as restantes",
  "changelog.entries.map-narrows-to-the-area-you-pick.body":
    "Escolher uma freguesia deixa apenas os pinos dessa zona; clica outra vez na zona destacada para trazer tudo de volta.",
  "changelog.entries.pages-open-at-the-top.title":
    "Mudar de p\u00e1gina leva-te ao topo de imediato",
  "changelog.entries.pages-open-at-the-top.body":
    "O botão de retroceder continua a devolver-te ao ponto onde estavas, e tocar no separador atual continua a subir suavemente.",
  "changelog.entries.queer-owned-says-queer-owned.title":
    "Os neg\u00f3cios queer j\u00e1 o dizem no cart\u00e3o",
  "changelog.entries.queer-owned-says-queer-owned.body":
    "O selo tem três níveis honestos, negócio queer verificado, negócio queer ou LGBTQ+ friendly, com o escudo jade ao lado.",
  "changelog.entries.review-appears-immediately.title":
    "A tua avaliação aparece assim que a publicas",
  "changelog.entries.review-appears-immediately.body":
    "A classificação conta-a logo, e as páginas de persona, os grupos de habitação e o roteiro também atualizam de imediato.",
  "changelog.entries.star-pickers-follow-your-cursor.title":
    "As estrelas j\u00e1 acompanham o cursor como deve ser",
  "changelog.entries.star-pickers-follow-your-cursor.body":
    "As estrelas ficam encostadas, por isso qualquer ponto da linha acende a classificação que apontas e o coral preenche.",
  "changelog.entries.review-stars-hint.title":
    "As avaliações já dizem porque é que o botão está desativado",
  "changelog.entries.review-stars-hint.body":
    "Dava para escrever uma avaliação inteira e encontrar o botão desativado; agora uma linha ao lado pede-te as estrelas.",
  "changelog.entries.filters-keep-your-place.title":
    "Filtrar uma p\u00e1gina j\u00e1 n\u00e3o te atira de volta para o topo",
  "changelog.entries.filters-keep-your-place.body":
    "Ativar um filtro, escrever numa pesquisa ou alternar o diretório local entre mapa e lista deixa-te onde estavas a ler.",
  "changelog.entries.directory-card-cover-photo.title":
    "A foto do teu neg\u00f3cio j\u00e1 aparece no diret\u00f3rio",
  "changelog.entries.directory-card-cover-photo.body":
    "Os cartões mostram o plano geral enquadrado como o recortaste, e o passo das fotos diz qual delas fica como capa.",
  "changelog.entries.persona-banner-reposition.title":
    "Põe o banner da tua persona exatamente onde queres",
  "changelog.entries.persona-banner-reposition.body":
    'Passa o rato pelo banner, escolhe "Reposicionar" e arrasta a imagem até enquadrar a parte certa; as setas também servem.',

  "changelog.entries.listing-owner-photo.title":
    "A cara por tr\u00e1s de um an\u00fancio aparece mesmo",
  "changelog.entries.listing-owner-photo.body":
    'O cartão "Quem gere" e as fotos ao lado das avaliações e perguntas carregam bem; quem desligou a foto continua com iniciais.',
  "changelog.entries.persona-savebar-compact.title":
    "Mais espaço para escrever ao editar uma persona no telemóvel",
  "changelog.entries.persona-savebar-compact.body":
    "A barra de alterações por guardar mostra uma linha com o número de alterações à espera; toca para abrir a lista completa.",
  "changelog.entries.sharper-photos.title":
    "Fotografias nítidas em qualquer ecrã",
  "changelog.entries.sharper-photos.body":
    "As imagens grandes são reduzidas por etapas e guardadas num formato novo, por isso um banner ou foto de perfil fica nítido.",
  "changelog.entries.listing-pages-rebuild.title":
    "Páginas de negócios, refeitas à volta do que vieste saber",
  "changelog.entries.listing-pages-rebuild.body":
    "Começa por dizer se está aberto, onde fica e como é entrar lá; podes perguntar em público ou marcar uma avaliação como útil.",
  "changelog.entries.listing-owner-control.title":
    "Mais controlo para quem gere um espaço",
  "changelog.entries.listing-owner-control.body":
    "Depois de aprovado, as correções ficam logo no ar; o editor tem pré-visualização, horários de feriado, avisos e pausa.",
  "changelog.entries.persona-banner-framing.title":
    "Banners de persona, enquadrados como tu os enquadraste",
  "changelog.entries.persona-banner-framing.body":
    "Os banners reenquadram-se em 3:1, a forma com que aparecem, e a página mantém o que centraste; sobem com mais resolução.",
  "changelog.entries.card-check-page-rebuild.title":
    "A p\u00e1gina de verifica\u00e7\u00e3o do cart\u00e3o passa a mostrar a fotografia",
  "changelog.entries.card-check-page-rebuild.body":
    "A verificação chega como o próprio cartão: nome, pronomes, comunidade, papel, número e foto; um cartão que falha diz porquê.",
  "changelog.entries.persona-rights-footer-once.title":
    "Um s\u00f3 aviso de direitos por p\u00e1gina de persona",
  "changelog.entries.persona-rights-footer-once.body":
    "O aviso aparece uma vez no fim, a cobrir todo o trabalho dessa persona; um poema ou obra aberta em separado mostra o seu.",
  "changelog.entries.community-card-live-preview.title":
    "Vê o cartão da tua comunidade enquanto a editas",
  "changelog.entries.community-card-live-preview.body":
    "A janela de edição mostra o cartão ao lado do formulário, com o que escreves, para veres a capa ou a frase curta antes.",

  "changelog.entries.card-co-owner-role.title":
    "Os cartões de sócie identificam corretamente quem é cotitular",
  "changelog.entries.card-co-owner-role.body":
    "Cotitular aparece no cartão, no painel de titulares e na página do código; promover alguém atualiza o cartão de imediato.",

  "changelog.entries.profile-community-cards.title":
    "As tuas comunidades ficam iguais no perfil e na página de comunidades",
  "changelog.entries.profile-community-cards.body":
    "Usam o cartão da página de comunidades: capa, caras, descrição, etiquetas e atividade da semana, com um selo do teu papel.",

  "changelog.entries.profile-places-directory-cards.title":
    "Os teus espaços ficam iguais no perfil e no diretório",
  "changelog.entries.profile-places-directory-cards.body":
    "Usam o mesmo cartão do diretório local: foto de capa, selos, categoria, etiquetas e o horário de hoje.",

  "changelog.entries.community-co-owners.title":
    "Quem é responsável pode partilhar a comunidade com alguém cotitular",
  "changelog.entries.community-co-owners.body":
    "Nas Ferramentas de moderação, torna alguém cotitular e partilha pedidos, moderação e definições; retira quando quiseres.",

  "changelog.entries.card-art-counted-as-in-use.title":
    "A arte do cartão de sócio passa a contar como imagem em uso",
  "changelog.entries.card-art-counted-as-in-use.body":
    "O brasão e o fundo escolhidos para o cartão de sócio contam como imagens em uso e ligam à comunidade.",

  "changelog.entries.community-house-rules.title":
    "As regras da casa chegam com o convite",
  "changelog.entries.community-house-rules.body":
    "Entrar passa por ler e aceitar as regras primeiro; se mudarem, quem já está dentro é convidado uma vez a ler a nova versão.",
  "changelog.entries.community-removal-bars-return.title":
    "Sair por decisão da moderação passa a significar isso mesmo",
  "changelog.entries.community-removal-bars-return.body":
    "Quem é removido fica impedido de voltar logo; a moderação pode deixar a porta aberta e levantar qualquer impedimento.",
  "changelog.entries.community-announcements.title":
    "Quem é responsável pode dizer algo que se destaca",
  "changelog.entries.community-announcements.body":
    "Quem é responsável, cotitular ou modera pode publicar um anúncio que fica fixado no topo e chega a quem é membro.",
  "changelog.entries.community-notification-levels.title":
    "Escolhe quanto é que cada comunidade te chega",
  "changelog.entries.community-notification-levels.body":
    "Cada comunidade tem a sua definição na linha de separadores: tudo, só anúncios, só menções ou silenciada.",
  "changelog.entries.community-invites-any-time.title":
    "Convida pessoas para a tua comunidade a qualquer momento",
  "changelog.entries.community-invites-any-time.body":
    "Convida nas Ferramentas de moderação quando quiseres; um convite é uma mensagem, e entrar é decisão da outra pessoa.",
  "changelog.entries.community-join-review-context.title":
    "Ver um pedido de entrada mostra-te a pessoa",
  "changelog.entries.community-join-review-context.body":
    "Os pedidos trazem pronomes, tempo na QueerPulse, conexões e comunidades em comum, e o nome ligado ao perfil.",
  "changelog.entries.community-resources-shelf.title":
    "Uma prateleira a sério para os links da comunidade",
  "changelog.entries.community-resources-shelf.body":
    "Quem é responsável, cotitular ou modera constrói uma prateleira de recursos reordenável que aparece no separador Sobre.",
  "changelog.entries.community-co-ownership.title":
    "Cotitulares, e uma forma de sinalizar ausências",
  "changelog.entries.community-co-ownership.body":
    "Quem é cotitular partilha os poderes diários, e a moderação pode pedir à equipa da plataforma que veja um caso de ausência.",
  "changelog.entries.community-governance-history.title":
    "Cada comunidade vê o seu próprio histórico",
  "changelog.entries.community-governance-history.body":
    "Quem gere a comunidade lê agora o registo de mudanças de papel, remoções, impedimentos levantados, pausas e transferências.",
  "changelog.entries.community-public-teaser.title":
    "Partilha uma comunidade com quem está de fora",
  "changelog.entries.community-public-teaser.body":
    "Quem é responsável pode ligar uma página pública curta para quem não tem sessão, que nunca mostra membros nem publicações.",
  "changelog.entries.community-place-and-language.title":
    "Encontra comunidades perto de ti, na tua língua",
  "changelog.entries.community-place-and-language.body":
    "As comunidades podem dizer onde se encontram e em que línguas funcionam, e o Descobrir filtra por ambos.",
  "changelog.entries.community-welcome-and-search.title":
    "Boas-vindas à chegada, e pesquisa dentro da comunidade",
  "changelog.entries.community-welcome-and-search.body":
    "Quem é responsável escreve uma saudação que quem chega vê uma vez, e as publicações são pesquisáveis em todo o histórico.",
  "changelog.entries.community-insight-trends.title":
    "As estatísticas da comunidade mostram direção",
  "changelog.entries.community-insight-trends.body":
    "O painel de estatísticas junta doze semanas de entradas e publicações, apenas em totais da comunidade inteira.",
  "changelog.entries.community-pause-reason.title":
    "Uma comunidade em pausa explica-se com honestidade",
  "changelog.entries.community-pause-reason.body":
    "O aviso de pausa diz qual dos três motivos se aplica, quando a pausa começou, e mostra a nota da moderação quando existe.",
  "changelog.entries.community-card-covers.title":
    "As comunidades mostram a sua fotografia",
  "changelog.entries.community-card-covers.body":
    "A foto de capa é o cabeçalho do cartão, categoria e acesso sobre um véu escuro, e todos os cartões têm a mesma altura.",
  "changelog.entries.community-founded-month.title":
    "Fundada, at\u00e9 ao m\u00eas",
  "changelog.entries.community-founded-month.body":
    "A página da comunidade indica o mês de fundação além do ano, escrito como a tua língua o escreve.",
  "changelog.entries.card-text-legibility.title":
    "Cart\u00f5es que se leem \u00e0 dist\u00e2ncia",
  "changelog.entries.card-text-legibility.body":
    "Quem é responsável escolhe como o cartão escurece o fundo: painel atrás dos nomes, sombra em cima e em baixo, ou véu total.",
  "changelog.entries.my-communities-cards.title":
    "As tuas comunidades, como comunidades",
  "changelog.entries.my-communities-cards.body":
    "As tuas comunidades abrem a página como cartões completos, cada um a mostrar quantas pessoas estiveram por lá esta semana.",
  "changelog.entries.cards-load-whole.title": "O teu cartão chega inteiro",
  "changelog.entries.cards-load-whole.body":
    "Um cartão de sócie espera pela bandeira, pelo emblema e pela fotografia antes de aparecer, com um espaço a segurar a forma.",
  "changelog.entries.pronouns-on-membership-cards.title":
    "Pronomes no cartão de sócie",
  "changelog.entries.pronouns-on-membership-cards.body":
    "Uma comunidade pode mostrar os pronomes do perfil ao lado do nome no cartão, e qualquer pessoa pode desligar os seus.",
  "changelog.entries.printed-membership-cards.title":
    "Cartões de membro para imprimir",
  "changelog.entries.printed-membership-cards.body":
    "A folha que se corta e dobra leva o código do cartão no telemóvel, e substituir um cartão perdido inutiliza as cópias.",
  "changelog.entries.profile-back-to-origin.title":
    "A saída de um perfil leva-te de volta a onde estavas",
  "changelog.entries.profile-back-to-origin.body":
    "O link por cima de um perfil diz de que página vieste e deixa-te no ponto da lista onde tocaste.",

  "changelog.entries.card-holder-open-card.title":
    "Abrir o cartão de uma pessoa a partir da lista",
  "changelog.entries.card-holder-open-card.body":
    "Qualquer linha abre o cartão real dessa pessoa em tamanho inteiro, com suspender, revogar e reativar no cartão aberto.",

  "changelog.entries.card-photo-legibility.title":
    "Fotografias que se leem bem em qualquer cartão",
  "changelog.entries.card-photo-legibility.body":
    "A fotografia e o emblema ganham contorno de dois tons e sombra suave, para se lerem sobre bandeira, imagem ou cor lisa.",

  "changelog.entries.card-member-photos.title":
    "Cartões de sócie com fotografia, e a última palavra fica com a pessoa",
  "changelog.entries.card-member-photos.body":
    "A foto do perfil pode ir para o cartão para quem está à porta ligar cartão a pessoa, e qualquer pessoa pode desligar a sua.",

  "changelog.entries.card-two-sides.title":
    "O teu cartão de sócio passou a ter verso, e uma frente que vale a pena ver",
  "changelog.entries.card-two-sides.body":
    "A frente traz a bandeira ou cor da comunidade, o brasão e o teu nome; o verso traz um código grande, número, datas e papel.",

  "changelog.entries.cohost-invite-copy.title":
    "Os convites para coanfitrião voltam a ler-se, e a semana em português começa à segunda",
  "changelog.entries.cohost-invite-copy.body":
    "Papéis, compromissos de tempo, ligações expiradas e notificação leem-se bem, e os seletores de data começam à segunda-feira.",

  "changelog.entries.card-backgrounds.title":
    "Põe uma bandeira, ou a tua própria fotografia, no cartão da comunidade",
  "changelog.entries.card-backgrounds.body":
    "Escolhe uma de treze bandeiras do orgulho ou carrega uma foto; uma camada fixa mantém o código legível por cima.",

  "changelog.entries.card-designer.title":
    "Uma verdadeira ferramenta de desenho para o cartão de sócio da tua comunidade",
  "changelog.entries.card-designer.body":
    "Uma tela em ecrã largo com pré-visualização grande, estilos em miniatura, verificação em claro e escuro e a data de validade.",

  "changelog.entries.membership-cards.title":
    "As comunidades já podem dar-te um cartão de sócio",
  "changelog.entries.membership-cards.body":
    "Uma comunidade tua pode emitir-te um cartão, tapado até o mostrares, que qualquer pessoa verifica ao ler o código.",

  "changelog.entries.push-preview-privacy.title":
    "Esconde o que as tuas notificações dizem no ecrã bloqueado",
  "changelog.entries.push-preview-privacy.body":
    "Um interruptor nas notificações do telemóvel mantém o remetente e o texto fora do ecrã bloqueado; só se vê que chegou algo.",

  "changelog.entries.honest-success-states.title":
    "Os botões deixaram de dizer que resultou quando não resultou",
  "changelog.entries.honest-success-states.body":
    "As ações passam a esperar pela resposta real do servidor antes de confirmar, e repõem o teu conteúdo se falhar.",

  "changelog.entries.reports-really-filed.title":
    "Denúncias que falham passam a dizê-lo",
  "changelog.entries.reports-really-filed.body":
    "Todos os caminhos de denúncia confirmam só depois de ela ficar registada, e mantêm o que escreveste para tentares de novo.",

  "changelog.entries.message-previews-and-drafts.title":
    "As mensagens enviadas antes de a conversa existir já não desaparecem",
  "changelog.entries.message-previews-and-drafts.body":
    "A primeira mensagem de uma conversa nova passa a chegar, e os rascunhos ficam guardados por conta num aparelho partilhado.",

  "changelog.entries.moderation-holds.title":
    "As decisões de moderação já não podem ser desfeitas por quem publicou",
  "changelog.entries.moderation-holds.body":
    "As remoções registam quem as fez, por isso só a moderação desfaz uma remoção sua, e ganhar um recurso repõe o conteúdo.",

  "changelog.entries.housing-listings-stay-reviewed.title":
    "As edições a um anúncio publicado voltam a passar por revisão",
  "changelog.entries.housing-listings-stay-reviewed.body":
    "Editar as partes moderadas de um anúncio publicado devolve-o a revisão, e pedir uma visita exige o compromisso afirmativo.",

  "changelog.entries.article-titles-render-plain.title":
    "Os títulos da revista com um E comercial voltam a ler-se bem",
  "changelog.entries.article-titles-render-plain.body":
    "Os títulos ficam guardados como texto simples, por isso o & lê-se bem no artigo, nos cartões e na pré-visualização.",

  "changelog.entries.communities-hub-hero-restore.title":
    "As Comunidades voltaram a ter as boas-vindas",
  "changelog.entries.communities-hub-hero-restore.body":
    "O topo volta a encostar à navegação, com título, uma linha sobre o espaço e o alternador Minhas comunidades e Descobrir.",

  "changelog.entries.community-tags-discovery.title":
    "Descobre comunidades por etiquetas e conexões",
  "changelog.entries.community-tags-discovery.body":
    "A página mostra comunidades semelhantes por etiquetas em comum, e o Descobrir destaca onde as tuas conexões já estão.",

  "changelog.entries.community-tags.title":
    "As comunidades já podem ter etiquetas",
  "changelog.entries.community-tags.body":
    "Quem gere uma comunidade escolhe até 8 etiquetas de uma lista curada; aparecem nos cartões e filtram o Descobrir.",

  "changelog.entries.account-menu-install-app.title":
    "Instala a app a partir do menu da conta",
  "changelog.entries.account-menu-install-app.body":
    'No telemóvel, o menu da conta tem uma linha "Instalar a app" com os passos para o teu aparelho, que some depois de instalada.',

  "changelog.entries.member-directory-filter-crossfade.title":
    "Filtragem mais suave no diretório de pessoas",
  "changelog.entries.member-directory-filter-crossfade.body":
    "Mudar um filtro faz a grelha transitar suavemente entre resultados; com menos movimento, trocam de imediato.",

  "changelog.entries.excerpt-line-editor-reorder.title":
    "Uma forma mais limpa de escrever e reordenar linhas da página",
  "changelog.entries.excerpt-line-editor-reorder.body":
    "Cada linha de excerto ocupa uma fila própria: arrasta a pega ou usa as setas para reordenar, e remove com um toque.",

  "changelog.entries.collaborator-member-picker.title":
    "Credita pessoas colaboradoras procurando por membros",
  "changelog.entries.collaborator-member-picker.body":
    "Escreves um nome ou identificador, escolhes a pessoa na lista, e ela aparece como etiqueta que podes remover.",

  "changelog.entries.unified-searchable-select.title":
    "Menus onde podes escrever para procurar",
  "changelog.entries.unified-searchable-select.body":
    "Escreve para filtrar listas longas de categorias, idiomas ou bairros; as escolhas múltiplas surgem como etiquetas.",

  "changelog.entries.persona-date-month-picker.title":
    "Escolhe o mês e o ano dos teus trabalhos, sem os escrever à mão",
  "changelog.entries.persona-date-month-picker.body":
    "As datas dos itens de persona têm um seletor de mês e ano no teu idioma; as que escreveste à mão ficam como estavam.",

  "changelog.entries.unified-date-picker.title":
    "Um novo seletor de datas em toda a plataforma, mais acolhedor e totalmente acessível por teclado",
  "changelog.entries.unified-date-picker.body":
    "Todos os campos de data e hora usam um só calendário onde podes escrever diretamente ou percorrer por mês e ano.",

  "changelog.entries.protect-your-work.title": "Protege o teu trabalho",
  "changelog.entries.protect-your-work.body":
    "As peças publicadas têm linha de direitos de autor, um registo de autoria descarregável e histórico de versões restaurável.",

  "changelog.entries.verification-signals-bulk-keyboard.title":
    "Quem revê pedidos agora vê sinais, decide em lote e avança pelo teclado",
  "changelog.entries.verification-signals-bulk-keyboard.body":
    "Os pedidos mostram a idade da conta, rejeições anteriores e um aviso quando um telefone ou referência surge em duas contas.",

  "changelog.entries.verification-request-review.title":
    "Pede verificação, e vê como está o teu pedido",
  "changelog.entries.verification-request-review.body":
    "Pede por email, telefone ou identidade com uma nota curta, acompanha o pedido até à decisão e recorre se precisares.",

  "changelog.entries.verification-audit-trail.title":
    "Passas a saber quando o teu estado de verificação muda",
  "changelog.entries.verification-audit-trail.body":
    "Uma mudança de nível por um administrador envia-te uma notificação com o motivo, e a consola regista quem decidiu o quê.",

  "changelog.entries.community-safety-enforcement.title":
    "Definições de segurança da comunidade que passam a agir",
  "changelog.entries.community-safety-enforcement.body":
    "Exige-se um segundo voto de confiança antes da entrada, e o congelamento automático pára publicações e entradas numa denúncia grave.",

  "changelog.entries.community-settings-persist.title":
    "Definições da comunidade que guardam mesmo",
  "changelog.entries.community-settings-persist.body":
    "Definições abre nome, descrição, modo de adesão e regras, e as duas opções de segurança mantêm-se depois de recarregar.",

  "changelog.entries.community-health-explainer.title":
    "Vê exatamente como o índice de saúde de uma comunidade é calculado",
  "changelog.entries.community-health-explainer.body":
    'Uma vista "Como é calculada" mostra os quatro sinais, os pesos, as contas da própria comunidade e os escalões.',

  "changelog.entries.modals-cover-full-screen.title":
    "As janelas de diálogo passam a escurecer o ecrã inteiro",
  "changelog.entries.modals-cover-full-screen.body":
    "O fundo escurecido cobre a janela inteira e o diálogo fica centrado, em qualquer ecrã.",

  "changelog.entries.inbox-menu-dropdown-visibility.title":
    "O menu de ações de conversa passa a aparecer corretamente",
  "changelog.entries.inbox-menu-dropdown-visibility.body":
    "O menu abre por cima da conversa seguinte, para veres Fixar, Favorito e Eliminar.",

  "changelog.entries.member-directory-filters-fix.title":
    "Os filtros do diretório de membros passam a filtrar mesmo",
  "changelog.entries.member-directory-filters-fix.body":
    "Aberto a, Onde estão, O que fazem, Profissão, Tempo de casa e Idiomas funcionam mesmo; define os teus em Definições.",

  "changelog.entries.directory-ownership-claims.title":
    "Posse real no diretório local",
  "changelog.entries.directory-ownership-claims.body":
    "O selo “negócio queer-owned verificado” significa uma confirmação da moderação; podes reclamar a listagem de um negócio teu.",

  "changelog.entries.session-expired-toast-fix.title":
    "Corrigida uma mensagem falsa de “sessão expirada”",
  "changelog.entries.session-expired-toast-fix.body":
    "Só aparece quando realmente tiveste uma sessão que expirou.",

  "changelog.entries.join-request-form-fix.title":
    "Simplificámos o formulário de pedido para entrar numa comunidade",
  "changelog.entries.join-request-form-fix.body":
    "O campo de email desapareceu, e “como gostarias de participar” partilha um passo com a nota que deixas para a moderação.",

  "changelog.entries.community-pulse-and-insights.title":
    "As comunidades já mostram os seus eventos, discussões e oportunidades de voluntariado reais",
  "changelog.entries.community-pulse-and-insights.body":
    "O separador Eventos lista os eventos reais, a barra lateral mostra discussões recentes, e quem gere tem um painel novo.",
  "changelog.entries.onboarding-identity-and-notifications.title":
    "A configuração inicial já pergunta pronomes e preferências de notificação",
  "changelog.entries.onboarding-identity-and-notifications.body":
    "A configuração tem passos opcionais para pronomes, uma bio curta e ativar notificações, e termina nos Primeiros passos.",

  "changelog.entries.getting-started-vouch-fix.title":
    "Corrigido o passo “Dá um voto de confiança a alguém” do Início Rápido",
  "changelog.entries.getting-started-vouch-fix.body":
    "O passo só fica concluído depois de dares um voto de confiança a alguém; receber um voto de confiança por um convite pessoal estava a marcá-lo por erro.",

  "changelog.entries.admin-invite-quota-controls.title":
    "Administradores podem definir limites de convites por membro",
  "changelog.entries.admin-invite-quota-controls.body":
    "A página de supervisão de convites sobe ou desce quantos convites um membro pode enviar por mês.",

  "changelog.entries.invite-approval-email.title":
    "Os convites aprovados enviam-se sozinhos",
  "changelog.entries.invite-approval-email.body":
    "Aprovar um pedido envia logo por email a ligação de convite; quem revê continua a poder copiá-la à mão como reserva.",

  "changelog.entries.join-request-mutual-member-field.title":
    "Nomear alguém que te pode dar um voto de confiança passa a ser um dado real",
  "changelog.entries.join-request-mutual-member-field.body":
    "O campo “alguém que te pode dar um voto de confiança” é enviado como campo próprio, para quem revê o poder associar diretamente.",

  "changelog.entries.post-opportunity-team-picker.title":
    "Publicar uma oportunidade já vem preenchido com os teus dados",
  "changelog.entries.post-opportunity-team-picker.body":
    "Equipa e contacto preenche o teu identificador e o slug de parceiro; a equipa vem de um seletor das tuas conexões.",

  "changelog.entries.side-quests-getting-started.title":
    "Missões secundárias assim que estiveres pronto",
  "changelog.entries.side-quests-getting-started.body":
    "Cada crachá que te falta tem um botão para onde o ganhas, mais as regalias por reclamar; há também quatro crachás novos.",

  // Ver a nota em en/marketing.ts: entrada corrigida a 26 de agosto de 2026.
  "changelog.entries.join-request-invite-email.title":
    "Correção: quem foi aprovade nunca recebeu um email de convite",
  "changelog.entries.join-request-invite-email.body":
    "A QueerPulse não envia email: aprovar um pedido cria a ligação de convite na fila de revisão, e quem revê fá-la chegar.",
  "changelog.entries.article-editor-header-and-send-on.title":
    "Cabeçalho do editor de artigos corrigido, e o botão Enviar já funciona",
  "changelog.entries.article-editor-header-and-send-on.body":
    "A barra fica encostada ao topo do ecrã, e “Enviar” avança mesmo a peça para a fase editorial seguinte.",
  "changelog.entries.gathering-rsvp-fix.title":
    "Confirmar presença nos eventos já funciona",
  "changelog.entries.gathering-rsvp-fix.body":
    "“Eu vou” confirma logo, com uma notificação e a opção Cancelar presença no mesmo sítio.",
  "changelog.entries.add-to-calendar-modal.title":
    "Adiciona eventos ao teu calendário",
  "changelog.entries.add-to-calendar-modal.body":
    "Um seletor oferece o Google Calendar ou um ficheiro .ics compatível com o Apple Calendar, o Outlook e a maioria das apps.",
  "changelog.entries.recognition-xp.title": "Ganha XP, níveis e crachás",
  "changelog.entries.recognition-xp.body":
    "A lista de primeiros passos, comunidades, eventos e conexões dão experiência; acompanha na página de Crachás.",

  "changelog.entries.governance-editable-finances.title":
    "Valores financeiros editáveis, com indicação da origem de cada número",
  "changelog.entries.governance-editable-finances.body":
    "Os admins corrigem os valores do separador Finanças, cada um etiquetado como exemplo, introduzido por admin ou calculado.",

  "changelog.entries.push-devices-list.title":
    "Vê e remove todos os dispositivos que recebem as tuas notificações push",
  "changelog.entries.push-devices-list.body":
    "As Definições listam em Notificações cada dispositivo registado para push; remove os que não reconheces.",

  "changelog.entries.admin-sitewide-announcement.title":
    "Os admins podem publicar um aviso em toda a plataforma",
  "changelog.entries.admin-sitewide-announcement.body":
    "Qualquer visitante o vê, com expiração automática opcional; cada membro pode dispensá-lo, e uma edição volta a mostrá-lo.",

  "changelog.entries.admin-reports-page.title":
    "Nova página consolidada de Relatórios no admin",
  "changelog.entries.admin-reports-page.body":
    "Crescimento, volume de denúncias, saúde das comunidades e finanças da governação, com intervalo de 4 a 26 semanas e CSV.",

  "changelog.entries.magazine-sections-browse.title":
    "Navega a revista por secção",
  "changelog.entries.magazine-sections-browse.body":
    "Uma página de Secções agrupa todos os artigos e edições pela secção editorial: Reportagens, Entrevista, Ensaios e outras.",

  // Ver a nota em en/marketing.ts: entrada corrigida a 26 de agosto de 2026.
  "changelog.entries.magazine-digest-real-send.title":
    "Correção: os resumos de edição nunca chegaram a ser enviados",
  "changelog.entries.magazine-digest-real-send.body":
    "A QueerPulse não envia email, por isso nenhum resumo chegou a uma caixa de correio; a redação continua a montá-lo.",

  "changelog.entries.magazine-deck-convert-to-article.title":
    "Os decks podem converter-se em artigos",
  "changelog.entries.magazine-deck-convert-to-article.body":
    "O editor de decks transporta texto, imagens e slides de estatísticas para um artigo, e assinala os slides interativos.",

  "changelog.entries.magazine-writer-read-brief.title":
    "Os redatores podem ler o briefing real da peça",
  "changelog.entries.magazine-writer-read-brief.body":
    "“Ler o briefing” abre o briefing real: o ângulo, o que incluir e evitar, o cachê e quem encomendou a peça.",

  "changelog.entries.admin-trust-network-cite-evidence.title":
    "Os admins podem citar provas a partir do grafo da rede de confiança",
  "changelog.entries.admin-trust-network-cite-evidence.body":
    "“Citar” escreve uma nota real no histórico de auditoria do membro, a descrever a relação do voto de confiança citado.",

  "changelog.entries.admin-trust-network-ring-detection.title":
    "A deteção de anéis na rede de confiança é agora uma análise real de grafo",
  "changelog.entries.admin-trust-network-ring-detection.body":
    "O aviso vem de grupos de contas novas que só dão votos de confiança umas às outras, sem nenhum voto de confiança vindo de fora.",

  "changelog.entries.admin-reporter-credibility.title":
    "A fila de moderação mostra agora o histórico de quem denuncia, além de quem foi denunciado",
  "changelog.entries.admin-reporter-credibility.body":
    "Cada denúncia mostra quantas quem denuncia apresentou e quantas foram arquivadas, ao lado das de quem foi denunciado.",

  "changelog.entries.admin-housing-moderator-role.title":
    "Novo papel de staff: moderador só de Habitação",
  "changelog.entries.admin-housing-moderator-role.body":
    "O papel cobre anúncios e grupos de Habitação sem o nível completo de Moderador da plataforma.",

  "changelog.entries.gatherings-manage-attendees-remove-promote.title":
    "Quem organiza já pode remover uma pessoa convidada ou promovê-la da lista de espera",
  "changelog.entries.gatherings-manage-attendees-remove-promote.body":
    "Em Pessoas Convidadas, remover alguém liberta o lugar, e Promover traz alguém da lista de espera, fora de ordem se quiseres.",

  "changelog.entries.myevents-calendar-feed-subscribe.title":
    "Subscreve os teus eventos no Google ou Apple Calendar",
  "changelog.entries.myevents-calendar-feed-subscribe.body":
    "“Subscrever o teu feed” em Os Meus Eventos copia um link privado que mantém o Google ou Apple Calendar atualizado.",

  "changelog.entries.gatherings-recap-more-from-host.title":
    "Os resumos passam a apontar para mais eventos da mesma pessoa anfitriã",
  "changelog.entries.gatherings-recap-more-from-host.body":
    "A página de resumo mostra outros eventos futuros da mesma pessoa anfitriã, para marcares o próximo a partir dali.",

  "changelog.entries.myevents-rsvp-actions-real.title":
    "As ações em Os Meus Eventos já atualizam mesmo a tua inscrição",
  "changelog.entries.myevents-rsvp-actions-real.body":
    "Talvez, vou, aceitar ou recusar um convite, e sair de uma lista de espera passam a escrever na tua inscrição real.",

  "changelog.entries.myevents-block-host-real.title":
    '"Bloquear a pessoa anfitriã" em Os Meus Eventos já bloqueia mesmo',
  "changelog.entries.myevents-block-host-real.body":
    "A opção de bloquear no menu de um cartão de evento usa o mesmo bloqueio de todo o resto da QueerPulse.",

  "changelog.entries.myevents-reminder-indicator-honest.title":
    "O sino de lembrete nos cartões de evento passa a ser um estado",
  "changelog.entries.myevents-reminder-indicator-honest.body":
    "Os lembretes vão para todas as pessoas que vão ou talvez vão, com a antecedência que definires em Preferências.",

  "changelog.entries.gatherings-edit-date-time-fix.title":
    "Editar a data e hora de um evento já o reagenda mesmo",
  "changelog.entries.gatherings-edit-date-time-fix.body":
    "O campo de data em Editar detalhes guarda uma data real, e todas as pessoas com inscrição são notificadas da mudança.",

  "changelog.entries.gatherings-cancelled-page-real-content.title":
    "A página de um evento cancelado já mostra o evento real",
  "changelog.entries.gatherings-cancelled-page-real-content.body":
    "O aviso de cancelamento mostra o título, a data, a pessoa anfitriã e o local reais do evento cancelado.",

  "changelog.entries.gatherings-cohost-roster-visible.title":
    "Quem organiza já vê quem já está a coanfitrionar",
  "changelog.entries.gatherings-cohost-roster-visible.body":
    "O painel de pessoas coanfitriãs no painel de gestão lista quem já coanfitria o teu evento.",

  "changelog.entries.gatherings-remove-pricing-step.title":
    "Removido o passo de preços ao criar um evento",
  "changelog.entries.gatherings-remove-pricing-step.body":
    "A QueerPulse não processa pagamentos, por isso o passo de preços de bilhetes saiu do assistente de criação.",

  "changelog.entries.messages-message-requests.title":
    "Contacta alguém novo, diretamente da tua caixa de entrada",
  "changelog.entries.messages-message-requests.body":
    "Uma primeira mensagem em Nova Mensagem chega como pedido que a pessoa aceita ou recusa, num novo separador Pedidos.",

  "changelog.entries.messages-mute-conversation.title":
    "Silencia as notificações de uma conversa",
  "changelog.entries.messages-mute-conversation.body":
    "Silenciar fica junto de Fixar e Favoritos; uma conversa silenciada mantém o lugar e deixa de enviar notificações push.",

  "changelog.entries.messages-search-in-chat.title":
    "Pesquisa dentro de uma única conversa",
  "changelog.entries.messages-search-in-chat.body":
    "Abre uma conversa e toca no ícone de pesquisa para pesquisares só nessa conversa.",

  "changelog.entries.governance-proposals-voting.title":
    "As decisões de governação passam agora por uma votação real da comunidade",
  "changelog.entries.governance-proposals-voting.body":
    "Encerrar um lugar no conselho exige dois terços, financiamento externo maioria, com contagem ao vivo na Governação.",

  "changelog.entries.governance-figures-honesty.title":
    "A contagem de membros ativos da Governação é agora calculada ao vivo",
  "changelog.entries.governance-figures-honesty.body":
    "O número é contado a partir de contas reais, e a página diz que a equipa reporta os valores financeiros a cada trimestre.",

  "changelog.entries.communities-sister-demo-only.title":
    'As sugestões de "comunidades irmãs" ficam limitadas ao modo de demonstração',
  "changelog.entries.communities-sister-demo-only.body":
    'As sugestões de comunidades irmãs e "também em" usam dados de exemplo, por isso aparecem só na demonstração.',

  "changelog.entries.communities-category-filter.title":
    "Os filtros de categoria das comunidades funcionam para lá da primeira página",
  "changelog.entries.communities-category-filter.body":
    "O filtro de categoria pede as correspondências ao servidor, por isso continua a funcionar depois da primeira página.",

  "changelog.entries.communities-archive-reversible.title":
    "Comunidades arquivadas podem ser recuperadas",
  "changelog.entries.communities-archive-reversible.body":
    "Os administradores podem desarquivar uma comunidade, por isso arquivar por engano é reversível.",

  "changelog.entries.changemakers-nomination-reason.title":
    "As nomeações de Changemakers pedem agora a frase que prometem pedir",
  "changelog.entries.changemakers-nomination-reason.body":
    "O formulário tem um campo real para a tua frase sobre a pessoa, e quem revê pode ler o que escreveste.",

  "changelog.entries.changemakers-nomination-review.title":
    "As nomeações de Changemakers recebem agora uma resposta real",
  "changelog.entries.changemakers-nomination-review.body":
    "Os administradores podem aprovar ou recusar uma nomeação, e recebes uma notificação da decisão.",

  "changelog.entries.changemakers-connect-honest.title":
    'O botão "Contactar" num perfil de Changemaker é agora honesto sobre o que faz',
  "changelog.entries.changemakers-connect-honest.body":
    "Não há conta de membro por trás de um perfil de Changemaker, por isso Contactar encaminha-te para o canal de contacto geral.",

  "changelog.entries.moderation-assign-to-me.title":
    "Os moderadores podem reivindicar denúncias na fila",
  "changelog.entries.moderation-assign-to-me.body":
    'Reivindica ou liberta uma denúncia no painel da denúncia, e o filtro "Atribuídas a mim" reflete reivindicações reais.',

  "changelog.entries.moderation-report-history-link.title":
    "Vê o histórico completo de denúncias de um membro a partir da fila",
  "changelog.entries.moderation-report-history-link.body":
    'A contagem de "denúncias anteriores" liga a todas as outras denúncias sobre essa pessoa.',

  "changelog.entries.moderation-resolution-detail.title":
    "As denúncias resolvidas mostram o que realmente aconteceu",
  "changelog.entries.moderation-resolution-detail.body":
    'Cada uma mostra quem a resolveu, o que foi decidido e quando, e o "Encerrada há X" conta a partir da resolução.',

  "changelog.entries.moderation-sla-overdue.title":
    "As denúncias atrasadas são assinaladas na fila",
  "changelog.entries.moderation-sla-overdue.body":
    "O prazo de resposta de cada denúncia aparece na fila, com um aviso de atraso quando é ultrapassado.",

  "changelog.entries.moderation-bulk-actions-expanded.title":
    "A moderação em lote passa a incluir aviso, suspensão e banimento",
  "changelog.entries.moderation-bulk-actions-expanded.body":
    "A suspensão traz seletor de duração, e uma vaga de denúncias coordenadas pode ser tratada de uma só vez.",

  "changelog.entries.moderation-appeal-integrity.title":
    "As revisões de recursos mostram as provas reais, e já não podem ser autorrevistas",
  "changelog.entries.moderation-appeal-integrity.body":
    "O conteúdo denunciado aparece a par do resumo do moderador, e quem decidiu o caso fica impedido de rever o recurso.",

  "changelog.entries.forum-write-rate-limit.title":
    "As publicações no fórum têm agora o seu próprio limite de frequência",
  "changelog.entries.forum-write-rate-limit.body":
    "Tópicos, respostas e votos têm agora uma proteção contra abuso própria, à altura da que as comunidades já tinham.",

  "changelog.entries.forum-first-post-accuracy.title":
    'O aviso de "primeira publicação" verifica agora o teu histórico real',
  "changelog.entries.forum-first-post-accuracy.body":
    "O convite verifica se já publicaste alguma vez, por isso quem já publica deixa de ser saudado como recém-chegado.",

  "changelog.entries.forum-lock-reason.title":
    "Os tópicos encerrados podem dizer porquê",
  "changelog.entries.forum-lock-reason.body":
    "Um moderador pode acrescentar um motivo breve ao encerrar, e esse motivo aparece na faixa de encerrado.",

  "changelog.entries.forum-shareable-filters.title":
    "A categoria e a ordenação do fórum sobrevivem a uma atualização da página",
  "changelog.entries.forum-shareable-filters.body":
    "Escolher uma categoria ou ordenação atualiza o link da página, por isso atualizar ou partilhar mantém a tua vista.",

  "changelog.entries.forum-search-hint.title":
    "A pesquisa do fórum diz agora o que pesquisa",
  "changelog.entries.forum-search-hint.body":
    "Uma nota breve junto à caixa de pesquisa explica que a busca é pelos títulos dos tópicos.",

  "changelog.entries.forum-most-helpful-real.title":
    'A ordenação "Mais útil" reflete agora votos reais',
  "changelog.entries.forum-most-helpful-real.body":
    "Ordenar respostas usa votos positivos reais em toda a plataforma, e a resposta mais votada leva o distintivo de estrela.",

  "changelog.entries.recognition-locked-badges-honest.title":
    "A vitrine de emblemas só mostra emblemas que consegues mesmo ganhar",
  "changelog.entries.recognition-locked-badges-honest.body":
    "Alguns emblemas bloqueados não levavam a nada; ficam escondidos até haver uma forma real de os ganhar.",

  "changelog.entries.recognition-vouch-perk-copy.title":
    'A descrição do benefício "Poder dar votos de confiança" corresponde agora à realidade',
  "changelog.entries.recognition-vouch-perk-copy.body":
    "Dar votos de confiança nunca teve requisito de nível, por isso a vitrine diz agora que qualquer membro ativo pode dar votos de confiança.",

  "changelog.entries.recognition-visible-on-profiles.title":
    "Vê o nível e os emblemas de outros membros",
  "changelog.entries.recognition-visible-on-profiles.body":
    "O nível e os emblemas aparecem agora nos perfis de outros membros, para o reconhecimento ser um sinal visível entre membros.",

  "changelog.entries.vouch-daily-cap.title":
    "Um limite diário de votos de confiança, para manter o sinal significativo",
  "changelog.entries.vouch-daily-cap.body":
    "Além do intervalo entre votos de confiança, um limite diário generoso mantém o peso do sinal ao longo do tempo.",

  "changelog.entries.magazine-article-publish-schedule.title":
    "Publicar e agendar artigos, agora a sério",
  "changelog.entries.magazine-article-publish-schedule.body":
    "Publicar e Agendar no editor de artigos já funcionam: a tua peça vai ao ar de imediato ou na hora que escolheres.",

  "changelog.entries.magazine-writer-draft-paste-fix.title":
    'Colar um rascunho em "Entregar rascunho" deixou de o perder',
  "changelog.entries.magazine-writer-draft-paste-fix.body":
    "O texto colado passa para o editor de artigos como parágrafos reais, prontos para continuares a trabalhar.",

  "changelog.entries.magazine-live-discovery.title":
    "A revista já tem por onde navegar",
  "changelog.entries.magazine-live-discovery.body":
    "A capa, o arquivo de edições e as páginas de autores usam dados reais, e um novo diretório de autores mostra quem escreve.",

  "changelog.entries.culture-submissions-real.title":
    "As submissões do Clube, Mostra e Rádio são agora reais",
  "changelog.entries.culture-submissions-real.body":
    "Sugerir uma escolha, publicar um projeto de encomenda, submeter trabalho para a mostra e enviar uma playlist ficam guardados.",

  "changelog.entries.culture-radio-honest.title":
    "Os controlos da Rádio dizem a verdade",
  "changelog.entries.culture-radio-honest.body":
    "Reproduzir e avançar refletem o que está mesmo no ar, e Tornar-me curador abre o formulário real de submissão de playlist.",

  "changelog.entries.newsletter-unsubscribe.title":
    "O registo na newsletter acabou",
  "changelog.entries.newsletter-unsubscribe.body":
    "A QueerPulse não envia emails, por isso o registo na newsletter e a página para o cancelar foram retirados.",

  "changelog.entries.resources-crisis-hotline-coverage.title":
    "Linhas de crise aparecem agora em todas as páginas próximas de crise",
  "changelog.entries.resources-crisis-hotline-coverage.body":
    "Direito, Saúde Trans, Redução de Danos, Saúde Sexual, Segurança e Saúde Mental têm a mesma faixa do Bem-estar.",

  "changelog.entries.resources-library-consolidated.title":
    "A página de Recursos passa a mostrar dados reais de guias",
  "changelog.entries.resources-library-consolidated.body":
    "A página inicial de Recursos mostra os mesmos guias reais do resto da aplicação, com a atualidade de cada guia registada.",

  "changelog.entries.resources-guide-freshness.title":
    "Os guias mostram agora quando foram verificados pela última vez",
  "changelog.entries.resources-guide-freshness.body":
    'Cada guia mostra a data da última verificação editorial, ou um honesto "ainda não verificado".',

  "changelog.entries.resources-suggest-edit-expanded.title":
    "Sugerir uma alteração, para além do Glossário",
  "changelog.entries.resources-suggest-edit-expanded.body":
    "Abre agora também em Direito, Saúde Trans, Redução de Danos, Saúde Mental e na biblioteca de guias.",

  "changelog.entries.directory-review-reporting.title":
    "Denunciar uma avaliação individual no diretório local",
  "changelog.entries.directory-review-reporting.body":
    "Cada avaliação na página de um negócio tem a opção Denunciar; um moderador trata dela como de qualquer outra denúncia.",

  "changelog.entries.directory-search-pagination.title":
    "Pesquisa mais rápida e completa no diretório local",
  "changelog.entries.directory-search-pagination.body":
    "A pesquisa filtra no servidor e carrega mais lugares ao chegares ao fim, para uma pesquisa ampla chegar à contagem real.",

  "changelog.entries.directory-edit-suggestions-applied.title":
    "Correções de anúncios aceites agora atualizam mesmo o anúncio",
  "changelog.entries.directory-edit-suggestions-applied.body":
    "Uma correção aceite ao horário, morada, telefone, site ou descrição atualiza o anúncio e notifica a pessoa dona.",

  "changelog.entries.housing-my-listings.title":
    "Gere o quarto ou casa que publicaste, na tua própria página Os Meus Anúncios",
  "changelog.entries.housing-my-listings.body":
    "Edita, marca como preenchido, prolonga ou remove; um anúncio expira por si ao fim de alguns meses sem atualização.",

  "changelog.entries.appeal-outcome-tracking.title":
    "O resultado do recurso mostra agora o teu estado real",
  "changelog.entries.appeal-outcome-tracking.body":
    "A página de resultado usa a decisão do moderador: mantido, revertido ou a aguardar revisão.",

  "changelog.entries.quickexit-more-pages.title":
    "A saída rápida está disponível em mais páginas de segurança",
  "changelog.entries.quickexit-more-pages.body":
    "O botão de saída rápida aparece também em Bloquear e Silenciar, nas páginas de recurso e nos anúncios de Espaços Seguros.",

  "changelog.entries.legal-links-reconciled.title":
    "Todos os documentos legais estão agora listados no rodapé e no menu",
  "changelog.entries.legal-links-reconciled.body":
    "O rodapé e o menu Sobre partilham o mesmo conjunto: privacidade, termos, cookies, ficha legal, diretrizes e pedidos de dados.",

  "changelog.entries.hate-crime-resources-linked.title":
    "Recursos sobre Crimes de Ódio está agora ligado a partir do rodapé",
  "changelog.entries.hate-crime-resources-linked.body":
    "Está na coluna de Apoio do rodapé, junto de Apoio Jurídico e Denúncias e Segurança.",

  "changelog.entries.listing-quick-edit.title":
    "Edição rápida para o teu anúncio no diretório",
  "changelog.entries.listing-quick-edit.body":
    "Os Meus Espaços edita frase de apresentação, nota do horário, telefone e site no sítio; o editor completo fica a um clique.",

  "changelog.entries.topics-follow-notifications-and-directory.title":
    "Seguir um tópico já te avisa, e há um novo diretório de Tópicos",
  "changelog.entries.topics-follow-notifications-and-directory.body":
    "Recebes aviso quando alguém publica com uma etiqueta que segues, e a página de Tópicos no menu Comunidade lista todos.",

  "changelog.entries.search-topics-real-results.title":
    "Os tópicos já aparecem na pesquisa global",
  "changelog.entries.search-topics-real-results.body":
    'Tópicos com hashtag aparecem ao lado de pessoas e comunidades, e categorias com mais resultados têm uma ligação "Ver tudo".',

  "changelog.entries.feed-connections-tab.title":
    'Novo separador "Conexões" no teu feed',
  "changelog.entries.feed-connections-tab.body":
    "Publicações, tópicos do fórum e eventos das tuas conexões, tudo num só lugar na barra de separadores do feed.",

  "changelog.entries.connections-report-now-files.title":
    "Corrigido: denunciar uma conexão agora envia mesmo a denúncia",
  "changelog.entries.connections-report-now-files.body":
    "Denunciar, no menu de opções de uma conexão, abre o formulário habitual de motivo e detalhe e chega à equipa de moderação.",

  "changelog.entries.getting-started-xp-not-awarded-fix.title":
    "Corrigido: XP do Início Rápido não aparecia",
  "changelog.entries.getting-started-xp-not-awarded-fix.body":
    "O teu nível atualiza-se logo à medida que concluis passos, e cada passo concluído mostra o XP que rendeu.",

  "changelog.entries.badges-levels-v2-redesign.title":
    "Emblemas e níveis redesenhados",
  "changelog.entries.badges-levels-v2-redesign.body":
    "Um mostrador de nível, os emblemas mais perto de ganhares, um espólio filtrável, emblemas sazonais e de onde veio o teu XP.",

  "changelog.entries.listing-preview-matches-card.title":
    "A pré-visualização do anúncio agora corresponde ao cartão real do diretório",
  "changelog.entries.listing-preview-matches-card.body":
    'A pré-visualização mostra o cartão exato que as pessoas veem, foto de capa incluída, com um atalho "Adicionar foto de capa".',

  "changelog.entries.profile-shapings-editor.title":
    'Edita a secção "O que me formou"',
  "changelog.entries.profile-shapings-editor.body":
    "O filme, o livro, a música e o momento que te formaram já podem ser adicionados e editados no perfil, como as outras listas.",

  "changelog.entries.xp-breakdown.title": "Vê o que rendeu o teu XP",
  "changelog.entries.xp-breakdown.body":
    "O Início Rápido mostra as principais fontes do teu XP, e a página de Emblemas detalha cada fonte e o que falta ganhar.",

  "changelog.entries.profile-hero-rail-redesign.title":
    "Hero e barra lateral do perfil redesenhados",
  "changelog.entries.profile-hero-rail-redesign.body":
    "Os sinais de confiança, como verificado, equipa e votos de confiança, vêm com uma explicação simples, mais uma navegação por secções.",
  "changelog.entries.profile-rail-stats-redesign.title":
    "As tuas estatísticas de perfil, num relance",
  "changelog.entries.profile-rail-stats-redesign.body":
    "As conexões e os votos de confiança aparecem como números identificados, e a privacidade passou para um menu junto a Editar.",
  "changelog.entries.profile-who-sees-what-controls.title":
    "Escolhe exatamente quem vê o quê no teu perfil",
  "changelog.entries.profile-who-sees-what-controls.body":
    '"Quem vê o quê" reúne predefinições, interruptores para foto, bairro e votos de confiança, e esconder-te de pessoas específicas.',
  "changelog.entries.profile-your-data-panel.title":
    'Um painel "Os teus dados" para a tua conta',
  "changelog.entries.profile-your-data-panel.body":
    "Descarrega tudo o que a QueerPulse guarda sobre ti, afasta-te, pede a eliminação com 30 dias de margem, ou pede dados.",
  "changelog.entries.profile-board-work-name-qr-updates.title":
    "Publicações no quadro podem ser marcadas como encontradas, trabalhos ganham um segundo link, e mais",
  "changelog.entries.profile-board-work-name-qr-updates.body":
    "Marca uma publicação do quadro como encontrada, indica a pronúncia do teu nome, escreve a bio em português e abre o teu QR.",

  "changelog.entries.gathering-venue-directory-link.title":
    "Liga o espaço de um evento à sua ficha no diretório local",
  "changelog.entries.gathering-venue-directory-link.body":
    "Ao definires o espaço, podes pesquisar o diretório local e escolher um negócio real, e o nome liga à sua ficha.",
  "changelog.entries.add-to-calendar-picker-redesign.title":
    "Adicionar ao calendário passa a oferecer Google, Apple, Outlook e Yahoo",
  "changelog.entries.add-to-calendar-picker-redesign.body":
    "O seletor tem uma linha para cada serviço e usa o fuso horário indicado no evento, para a hora ficar certa.",
  "changelog.entries.local-directory-card-redesign.title":
    "Os cartões do diretório e dos espaços mostram agora foto, avaliação e horário",
  "changelog.entries.local-directory-card-redesign.body":
    "Os cartões trazem avaliação por estrelas, preço e etiquetas, um botão de guardar e o estado de horário à volta da foto.",

  "changelog.entries.forum-thread-pinning.title":
    "Os moderadores podem fixar tópicos do fórum no topo",
  "changelog.entries.forum-thread-pinning.body":
    "Fixa um tópico no menu de opções, mantendo até 3 acima da lista em qualquer separador de ordenação; desafixa da mesma forma.",

  "changelog.entries.magazine-desk-notifications-cleanup.title":
    "Menos notificações duplicadas na secretária, e Marcar tudo como lido a funcionar",
  "changelog.entries.magazine-desk-notifications-cleanup.body":
    "Edições repetidas à mesma peça pela mesma pessoa juntam-se numa só notificação, e o número no sino limpa mesmo.",

  "changelog.entries.volunteer-opportunity-edit-parity.title":
    "Editar uma oportunidade usa agora o mesmo formulário de a publicar",
  "changelog.entries.volunteer-opportunity-edit-parity.body":
    "O ecrã de edição inclui agora os campos de motivo, tarefas e compromisso.",

  "changelog.entries.local-directory-sort-fix.title":
    "Corrigido o menu de ordenação do Diretório de negócios locais",
  "changelog.entries.local-directory-sort-fix.body":
    'O menu Ordenar tem agora sempre espaço para mostrar "Em destaque", "A a Z" e "Por bairro" numa só linha.',

  "changelog.entries.governance-chart-upgrade.title":
    "Um gráfico de receita vs. despesa mais claro na área de governação",
  "changelog.entries.governance-chart-upgrade.body":
    "O gráfico trimestral ajusta-se ao espaço; passa o rato ou o foco numa barra para ver receita, despesa e excedente da reserva.",

  "changelog.entries.landing-live-preview.title":
    "Pré-visualização em tempo real ao fazer a curadoria da página inicial",
  "changelog.entries.landing-live-preview.body":
    "Adiciona, reordena, oculta ou reescreve um cartão em destaque e a pré-visualização ao lado do editor atualiza logo.",

  "changelog.entries.personas-in-directory.title":
    "As personas do teu perfil aparecem no diretório",
  "changelog.entries.personas-in-directory.body":
    "As personas ligadas ao teu perfil de membro surgem ao lado das autónomas, que continuam pseudónimas.",

  "changelog.entries.therapist-personas-directory.title":
    "Diretórios de terapeutas, com perfis reais",
  "changelog.entries.therapist-personas-directory.body":
    "Cada perfil verificado pela comunidade mostra como a pessoa trabalha, valores, disponibilidade, onde atende e votos de confiança.",
  "changelog.entries.concern-intake-live.title":
    "Levanta uma preocupação, e nós vamos mesmo vê-la",
  "changelog.entries.concern-intake-live.body":
    "As submissões da página de governação entram num painel da equipa onde são triadas e acompanhadas.",

  "changelog.entries.housing-neighbourhoods-map.title":
    "Escolhe vários bairros e explora casas num mapa",
  "changelog.entries.housing-neighbourhoods-map.body":
    "Filtra por vários bairros de Lisboa ao mesmo tempo, e toca num bairro na nova vista de mapa para o juntares aos filtros.",

  "changelog.entries.housing-outro-band.title":
    "Um convite de fecho no quadro de habitação",
  "changelog.entries.housing-outro-band.body":
    "O quadro termina com a faixa de fecho acolhedora do site, com formas rápidas de anunciar o teu espaço ou perguntar no fórum.",

  "changelog.entries.gathering-audience-scope.title":
    "Escolhe quem pode ver o teu evento",
  "changelog.entries.gathering-audience-scope.body":
    "Define até onde chega: toda a QueerPulse, quem as tuas conexões conhecem, as tuas conexões, uma comunidade ou só por convite.",

  "changelog.entries.unified-pronoun-picker.title":
    "Um seletor de pronomes consistente em todos os perfis",
  "changelog.entries.unified-pronoun-picker.body":
    "Perfil, perfil de trabalho e habitação usam uma lista partilhada; escolhe mais do que um conjunto ou acrescenta os teus.",
  "changelog.entries.work-profile-skills-focus.title":
    "Escolhe as tuas competências e áreas de foco no perfil de trabalho",
  "changelog.entries.work-profile-skills-focus.body":
    "Escolhe o que ofereces e onde queres apoio; a troca de competências usa essas etiquetas para te ligar a alguém.",
  "changelog.entries.profile-personal-fields.title":
    "O teu nome, pronomes e localização agora ficam juntos",
  "changelog.entries.profile-personal-fields.body":
    "Os dois editores de perfil começam com os três essenciais num só bloco.",
  "changelog.entries.feed-avatar-to-profile.title":
    "Toca na foto de alguém no feed para abrir o perfil",
  "changelog.entries.feed-avatar-to-profile.body":
    "Funciona em publicações, notas de nova pessoa, tópicos do fórum e cartões de evento.",
  "changelog.entries.affirming-housing-baseline.title":
    "Todas as casas e todos os colegas de casa aqui são afirmativos LGBTQ+, agora é o padrão",
  "changelog.entries.affirming-housing-baseline.body":
    "Assumes um compromisso curto antes de publicares ou contactares, e cada anúncio tem o selo.",
  // ── Wave B2: anúncios verificados, marcação de visitas, avaliações cegas ─
  "changelog.entries.housing-listing-discovery.title":
    "Encontra a casa certa: fotos a sério, filtros que encaixam e um aviso quando aparece",
  "changelog.entries.housing-listing-discovery.body":
    "Fotos em ecrã inteiro com legendas, filtros de preço, bairro, quartos, acesso e data de entrada, e procuras guardadas.",

  "changelog.entries.housing-viewings-reviews.title":
    "Vê a casa antes de pagar, e avaliações que não se manipulam",
  "changelog.entries.housing-viewings-reviews.body":
    "Pede uma visita por vídeo ou presencial, vê a morada exata quando for aceite, e depois ambos deixam uma avaliação cega.",

  // ── Wave B1: integridade dos anúncios de habitação — risco, provas, transparência ─
  "changelog.entries.housing-listing-integrity.title":
    "Anúncios de habitação em que podes confiar um pouco mais",
  "changelog.entries.housing-listing-integrity.body":
    "Cada novo anúncio indica o acesso com honestidade, diz se é membro ou agente a oferecer, e é verificado antes de entrar.",

  // ── Wave A: segurança na habitação, privacidade no mapa, mensagens, grupos ─
  "changelog.entries.housing-scam-safety-tenant-rights.title":
    "Arrenda sem cair em burlas, e conhece os teus direitos",
  "changelog.entries.housing-scam-safety-tenant-rights.body":
    "Aparece uma nota de segurança ao contactares sobre um espaço, e a página Segurança na habitação cobre os teus direitos.",

  "changelog.entries.housing-map-area-privacy.title":
    "Vê primeiro a zona, a morada exata só quando estiverem conectados",
  "changelog.entries.housing-map-area-privacy.body":
    "Os anúncios mostram um mapa ao nível do bairro que passa ao ponto exato e à morada completa quando ficarem conectados.",

  "changelog.entries.messaging-safety-block-report-pii.title":
    "Bloquear, denunciar e um lembrete antes de partilhares demais",
  "changelog.entries.messaging-safety-block-report-pii.body":
    "Bloquear tem efeito imediato, e um aviso discreto aparece se a mensagem tiver telefone, email ou dados bancários.",

  "changelog.entries.flatmate-pronoun-pre-share.title":
    "Partilha os teus pronomes com um olá, só quando quiseres",
  "changelog.entries.flatmate-pronoun-pre-share.body":
    "A opção fica no olá a um possível colega de casa, desativada por omissão e visível só para essa pessoa.",

  "changelog.entries.flatmate-discovery-mode.title":
    "Uma forma mais calma de explorar colegas de casa",
  "changelog.entries.flatmate-discovery-mode.body":
    "A vista de Descoberta mostra um perfil de cada vez com a razão do encaixe; quando ambos gostam, podes dizer olá.",

  "changelog.entries.vetted-housing-groups.title":
    "Grupos de habitação verificados em que quem arrenda queer confia",
  "changelog.entries.vetted-housing-groups.body":
    "Cada anúncio indica a renda à partida e descreve a acessibilidade; pede para entrar e alguém do grupo lê o teu pedido.",

  "changelog.entries.vouch-multiple-relationships.title":
    "Diz todas as formas como conheces alguém",
  "changelog.entries.vouch-multiple-relationships.body":
    "Um voto de confiança pode indicar todas as relações: amizade, colaboração, vizinhança, ou terem-se conhecido aqui.",

  "changelog.entries.getting-started-checklist.title":
    "Uma lista suave para os teus primeiros passos",
  "changelog.entries.getting-started-checklist.body":
    "Primeiros passos, no menu da conta, lista perfil, comunidade, voto de confiança e publicação, e cada passo assinala-se sozinho.",

  "changelog.entries.onboarding-set-up-personas-after.title":
    "Um acolhimento mais calmo: cria personas depois de entrares",
  "changelog.entries.onboarding-set-up-personas-after.body":
    "O onboarding deixa as personas para depois; cria uma para o teu ofício quando quiseres, na tua página de personas.",

  "changelog.entries.pin-favorite-chats-inbox-tabs.title":
    "Fixa, marca como favorita e filtra a tua caixa de entrada",
  "changelog.entries.pin-favorite-chats-inbox-tabs.body":
    "Fixa até 3 conversas no topo, marca favoritas, e filtra por Todas, Não lidas, Favoritas ou Grupos.",

  "changelog.entries.identity-verification-honest-badges.title":
    "Verificação de identidade real com selos honestos",
  "changelog.entries.identity-verification-honest-badges.body":
    "Confirma o telefone para anunciar ou contactar; um parceiro faz a verificação de identidade opcional, sem vermos o documento.",

  "changelog.entries.flatmate-explainable-matching.title":
    "Correspondências de colega de casa mais inteligentes e explicáveis",
  "changelog.entries.flatmate-explainable-matching.body":
    "Cada correspondência mostra porquê: orçamento, bairro, datas, estilo de vida e bases da casa; um questionário curto afina-a.",

  "changelog.entries.flatmate-safe-space-identity.title":
    "Diz quem és no quadro de colegas de casa, nos teus termos",
  "changelog.entries.flatmate-safe-space-identity.body":
    "Pronomes, género e o que torna uma casa segura são opcionais; escolhes quem vê e podes limpar quando quiseres.",

  "changelog.entries.privacy-policy-refresh.title":
    "A Política de Privacidade agora corresponde ao que a plataforma faz de facto",
  "changelog.entries.privacy-policy-refresh.body":
    "Cobre o Iniciar sessão com o Google, as notificações push, os dados de localização e mensagens, e os serviços que usamos.",

  "changelog.entries.gatherings-manage-rsvp-recap-live.title":
    "Organizar um evento já funciona a sério",
  "changelog.entries.gatherings-manage-rsvp-recap-live.body":
    "Presença e lista de espera no próprio evento; quem organiza edita, cancela, vê quem vem, junta co-anfitriões e põe fotos.",

  "changelog.entries.coop-template-portuguese.title":
    "Os modelos para formar uma cooperativa já falam português",
  "changelog.entries.coop-template-portuguese.body":
    "Carta de valores, estatutos-modelo e acordo de título de capital leem-se em português europeu; pede a um advogado que reveja.",

  "changelog.entries.members-explainer-modal.title":
    "O botão “Explorar pessoas” da página inicial agora explica-se",
  "changelog.entries.members-explainer-modal.body":
    "Quem não tem sessão recebe uma explicação curta de como funciona fazer parte, e pode pedir convite ou iniciar sessão.",

  "changelog.entries.invite-request-mutual-email.title":
    "Pedir para entrar passa a pedir o email de um membro",
  "changelog.entries.invite-request-mutual-email.body":
    "Dá o email de alguém que conheces aqui e encontramos essa pessoa para te dar um voto de confiança mais depressa; o campo continua opcional.",

  "changelog.entries.report-form-guide-split.title":
    "O formulário de denúncia e o guia de denúncias são agora páginas separadas",
  "changelog.entries.report-form-guide-split.body":
    "O guia, os princípios das decisões e o registo público de moderação têm agora uma página própria, ligada nos dois sentidos.",

  "changelog.entries.safety-page-report-form.title":
    "Denunciar uma preocupação vai direto ao formulário",
  "changelog.entries.safety-page-report-form.body":
    "A página de segurança liga ao formulário de denúncia na app, e a explicação dos votos de confiança corresponde a como a entrada funciona.",

  "changelog.entries.public-profile-eligibility-live.title":
    "Perfis públicos que podes mesmo conquistar.",
  "changelog.entries.public-profile-eligibility-live.body":
    "O progresso segue textos publicados, eventos que organizaste, votos de confiança, recomendações e o tempo que apareceste.",

  "changelog.entries.public-profile-eligibility-tracker.title":
    "Um caminho mais claro para o perfil público.",
  "changelog.entries.public-profile-eligibility-tracker.body":
    "Vês o essencial, como contribuição, confiança da comunidade e participação somam, e o próximo passo para avançares.",

  "changelog.entries.how-communities-work-page.title":
    "Uma entrada mais clara para as comunidades",
  "changelog.entries.how-communities-work-page.body":
    "Os cartões de comunidade da página inicial abrem uma página sobre como funcionam e porque importam, antes de pedires convite.",

  "changelog.entries.guidelines-read-gate.title":
    "Lê as diretrizes até ao fim antes de concordares",
  "changelog.entries.guidelines-read-gate.body":
    "As diretrizes começam pelas linhas vermelhas, como denunciar e o que acontece a quem as ultrapassa, de um aviso à remoção.",

  "changelog.entries.guidelines-in-sheet.title":
    "Lê as diretrizes da comunidade sem perderes o que escreveste",
  "changelog.entries.guidelines-in-sheet.body":
    "No pedido de convite e no acolhimento sobem numa folha que podes ler e fechar ali mesmo, sem perderes o que escreveste.",

  "changelog.entries.meganav-highlight-illustrations.title":
    "Menus ilustrados na navegação de topo",
  "changelog.entries.meganav-highlight-illustrations.body":
    "Cada menu abre com uma ilustração desenhada à mão do seu destaque: pessoas a reunir-se, a cidade, apoio, cultura, trabalho.",

  "changelog.entries.coming-out-guide-public.title":
    "O guia de sair do armário volta a estar aberto a todos",
  "changelog.entries.coming-out-guide-public.body":
    "Ficou trancado atrás do início de sessão por engano; é uma página de apoio e volta a ler-se sem conta.",

  "changelog.entries.poem-editor-v2.title":
    "Escrever um poema já parece mesmo escrever um poema",
  "changelog.entries.poem-editor-v2.body":
    "Uma pré-visualização ao vivo fica ao lado do texto, as estrofes arrastam-se, e cada poema tem um link para partilhar.",

  "changelog.entries.under18-open-invite.title":
    "A mensagem para menores de 18 passa a abrir uma porta, não a fechá-la",
  "changelog.entries.under18-open-invite.body":
    "A nota começa pelo que está aberto a todos: a biblioteca, a revista e os nossos recursos, para ler sem conta.",

  "changelog.entries.communities-explained.title":
    "Uma visão mais clara de como funcionam as comunidades",
  "changelog.entries.communities-explained.body":
    "A página explica o que é uma comunidade, como te juntas e porque importa, com um caminho para as que já existem.",

  "changelog.entries.smoother-drag-reorder.title":
    "Arrastar para reordenar mais fluido",
  "changelog.entries.smoother-drag-reorder.body":
    "Agarra uma linha de uma secção de persona pela pega e as outras deslizam; as setas continuam para teclado e leitor de ecrã.",

  "changelog.entries.poem-translations.title": "Adiciona traduções de um poema",
  "changelog.entries.poem-translations.body":
    "Um poema pode ter o original e as traduções, cada uma com nome, e quem lê troca com um toque.",

  "changelog.entries.reframe-your-photos.title": "Reenquadra as tuas fotos",
  "changelog.entries.reframe-your-photos.body":
    "Arrasta e amplia para escolher como uma foto fica enquadrada antes de guardar, em fotos de perfil, personas e tudo o resto.",

  "changelog.entries.guidelines-agree-self-tick.title":
    "A caixa das diretrizes marca-se sozinha quando lês até ao fim",
  "changelog.entries.guidelines-agree-self-tick.body":
    "As diretrizes abrem num painel, confirmar desbloqueia no fim e marca a caixa; um clique distraído deixa-a como está.",

  "changelog.entries.adults-only-explainer-modal.title":
    "“Eis porquê somos 18+” abre onde estás",
  "changelog.entries.adults-only-explainer-modal.body":
    "Um painel discreto abre por cima da verificação de idade; lês, fechas, e tudo o que escreveste continua lá.",

  "changelog.entries.adults-only-explainer.title":
    "“Eis porquê somos 18+” passa mesmo a dizer porquê",
  "changelog.entries.adults-only-explainer.body":
    "A secção Elegibilidade explica porque a QueerPulse é só para adultos e porque quem tem menos de 18 anos também pertence.",

  "changelog.entries.persona-excerpt-crash-fix.title":
    "Adicionar um excerto já não estraga o perfil",
  "changelog.entries.persona-excerpt-crash-fix.body":
    "Um só campo preenchido num excerto ou detalhe de menu deixava a página em branco; agora mostra o que já adicionaste.",

  "changelog.entries.poem-line-break-fix.title":
    "As quebras de linha dos poemas ficam guardadas",
  "changelog.entries.poem-line-break-fix.body":
    "Colar um poema juntava as linhas; cada verso mantém agora a sua própria linha, tal como o escreveste ou colaste.",

  "changelog.entries.poet-rich-poems.title": "Escreve e lê poemas na íntegra",
  "changelog.entries.poet-rich-poems.body":
    "Os perfis de poeta têm um editor com estrofes, separadores, notas, itálico e negrito, e uma vista de leitura ampla.",

  "changelog.entries.persona-editor-drag-reorder.title":
    "Arrasta para reordenar itens numa persona",
  "changelog.entries.persona-editor-drag-reorder.body":
    "A pega arrasta com o dedo ou o rato e a lista reorganiza-se ao vivo; as setas continuam para uso com teclado.",

  "changelog.entries.persona-item-link-picker-size.title":
    "Corrigidos campos em linha sobredimensionados em alguns editores",
  "changelog.entries.persona-item-link-picker-size.body":
    "O seletor de ligação da persona, as notas de conteúdo de filmes e as caixas de fotos de negócio voltam ao tamanho compacto.",

  "changelog.entries.persona-editor-wide-sheet.title":
    "Editar uma secção da tua persona abre agora um painel amplo a partir de baixo",
  "changelog.entries.persona-editor-wide-sheet.body":
    "Projetos, papéis e fotos editam-se num painel largo com os campos dois a dois; no telemóvel fica de largura total.",

  "changelog.entries.community-featured-cards.title":
    "As comunidades em destaque ganham o cartão completo, com fotografias de capa",
  "changelog.entries.community-featured-cards.body":
    "O cartão da página inicial mostra capa, categoria, quem organiza e rostos reais de membros; quem cria pode adicionar capa.",

  "changelog.entries.media-in-use-references.title":
    "Vê onde cada imagem enviada está a ser usada, e o que podes eliminar em segurança",
  "changelog.entries.media-in-use-references.body":
    "Os teus envios e a consola de imagens ligam a cada sítio onde uma imagem é usada e marcam as sem referências.",

  "changelog.entries.homepage-featured-photo-fix.title":
    "As fotografias dos membros em destaque voltam a aparecer na página inicial",
  "changelog.entries.homepage-featured-photo-fix.body":
    "O destaque mostrava cada retrato como imagem quebrada; agora resolve as fotos como qualquer outro avatar.",

  "changelog.entries.admin-media-filter-by-uploader.title":
    "As administrações podem filtrar as imagens enviadas por quem as enviou",
  "changelog.entries.admin-media-filter-by-uploader.body":
    "Restringe a grelha a um membro procurando por nome ou identificador, ou tocando no nome de quem enviou num ficheiro.",

  "changelog.entries.persona-preview-banner-bleed.title":
    "As capas das personas vão agora de ponta a ponta no teu perfil",
  "changelog.entries.persona-preview-banner-bleed.body":
    "A capa do cartão “Também a trabalhar como” preenche-o por completo, igual ao aspeto das páginas das personas.",

  "changelog.entries.magazine-archive-truthful-hero.title":
    "O arquivo da revista mostra agora só edições reais",
  "changelog.entries.magazine-archive-truthful-hero.body":
    "Números de exemplo como “nove edições desde 2024” ficam só na pré-visualização; a página real leva às edições verdadeiras.",

  "changelog.entries.persona-families-expansion.title":
    "As personas já servem muito mais ofícios",
  "changelog.entries.persona-families-expansion.body":
    "Seis novos estilos de página, entre eles cadeira de salão, passerelle e cartaz de movimento, e dezenas de novas profissões.",

  "changelog.entries.pole-dancer-persona.title": "Personas de pole dance",
  "changelog.entries.pole-dancer-persona.body":
    "Uma só persona junta os espetáculos que apresentas e as aulas que dás.",

  "changelog.entries.astrologer-persona.title":
    "Novas personas de astrologia, com a sua própria página celeste",
  "changelog.entries.astrologer-persona.body":
    "A página de mapa mostra as tuas leituras numeradas como casas, o céu de hoje e o que precisas antes de uma leitura.",

  "changelog.entries.crisp-profile-photos.title":
    "As fotos de perfil estão mais nítidas nas páginas de membros",
  "changelog.entries.crisp-profile-photos.body":
    "O retrato grande pede uma resolução à medida do espaço que preenche, por isso aparece nítido.",

  "changelog.entries.developer-persona-banner.title":
    "Os perfis de programador voltam a mostrar banner",
  "changelog.entries.developer-persona-banner.body":
    "As personas de programador, criador e afins escondiam a capa que enviaste; passa a aparecer no topo.",

  "changelog.entries.persona-preview-edit-hidden.title":
    "Pré-visualizar o teu perfil como visitante já esconde os controlos de edição",
  "changelog.entries.persona-preview-edit-hidden.body":
    "O botão Editar desaparece na pré-visualização como visitante, para veres o mesmo que os outros.",

  "changelog.entries.persona-solo-card-wide.title":
    "Um único perfil profissional com capa passa a ocupar o espaço",
  "changelog.entries.persona-solo-card-wide.body":
    "O cartão apresenta-se na horizontal, com a capa ao lado dos detalhes; personas com menos conteúdo ficam compactas.",

  "changelog.entries.persona-performance-row-mobile.title":
    "As listas de atuações dos perfis leem-se bem no telemóvel",
  "changelog.entries.persona-performance-row-mobile.body":
    "Num ecrã estreito, o ano, o título e o local ocupam cada um a sua linha, e os títulos deixam de partir letra a letra.",

  "changelog.entries.endorse-persona-by-owner-name.title":
    "Apoiar um perfil sem nome passa a usar o teu nome",
  "changelog.entries.endorse-persona-by-owner-name.body":
    "Quando uma persona só tem o nome do ofício, a janela de recomendação usa o primeiro nome da pessoa.",

  "changelog.entries.landing-featured-member-card.title":
    "Um cartão de membro em destaque mais rico na página inicial",
  "changelog.entries.landing-featured-member-card.body":
    "Um retrato grande, as palavras da própria pessoa e uma ligação ao perfil, alternando entre todos os destacados.",

  "changelog.entries.session-expiry-csrf-fix.title":
    "Menos expulsões inesperadas por “sessão expirada”",
  "changelog.entries.session-expiry-csrf-fix.body":
    "Uma sessão válida podia ser desligada, sobretudo com vários separadores abertos; agora recupera sozinha.",

  "changelog.entries.persona-image-remove-confirm.title":
    "Uma confirmação rápida antes de remover uma foto da persona",
  "changelog.entries.persona-image-remove-confirm.body":
    "Remover um avatar, capa ou imagem de item pede confirmação primeiro, para um toque acidental no caixote ser seguro.",

  "changelog.entries.persona-craft-pass.title":
    "As personas ficam melhores em todo o lado",
  "changelog.entries.persona-craft-pass.body":
    "O modo escuro fica nítido nas skins e menus, o diretório passa das 40 pessoas e podes pré-visualizar enquanto editas.",

  "changelog.entries.persona-audit-hardening.title":
    "Personas: uma passagem de polimento e segurança",
  "changelog.entries.persona-audit-hardening.body":
    "Retroceder avisa antes de perder alterações, e só quem criou pode renomear, despublicar ou eliminar uma persona partilhada.",

  "changelog.entries.persona-followers-owner-view.title":
    "Vê quem segue a tua persona",
  "changelog.entries.persona-followers-owner-view.body":
    "Abre os seguidores de uma persona tua e vê quem acompanha o teu trabalho; para os outros, seguir mantém-se privado.",

  "changelog.entries.persona-image-reuse-uploads.title":
    "Reutiliza uma foto que já carregaste",
  "changelog.entries.persona-image-reuse-uploads.body":
    "Cada espaço de imagem oferece as fotos já carregadas além de um ficheiro novo, para reutilizares em várias personas.",

  "changelog.entries.persona-banner-quality.title":
    "Banners de persona mais nítidos",
  "changelog.entries.persona-banner-quality.body":
    "Os banners mantêm mais detalhe e uma capa de largura total fica nítida em ecrãs grandes; volta a carregar um banner antigo.",

  "changelog.entries.modal-close-scroll-jump.title":
    "Adeus ao salto da página ao fechar um diálogo",
  "changelog.entries.modal-close-scroll-jump.body":
    "Fechar um diálogo deixa-te exatamente onde estavas, com a tua posição restaurada de imediato.",

  "changelog.entries.persona-gallery-multi-add.title":
    "Adiciona várias fotos à galeria de uma vez",
  "changelog.entries.persona-gallery-multi-add.body":
    "Escolhe várias fotos do dispositivo ou dos carregamentos anteriores e entram todas juntas na galeria, até ao limite de seis.",

  "changelog.entries.persona-gallery-lightbox.title":
    "Toca numa foto da persona para a veres em ecrã inteiro",
  "changelog.entries.persona-gallery-lightbox.body":
    "A foto abre sem cortes, com setas no ecrã e no teclado para passares de uma para outra.",

  "changelog.entries.persona-gig-images.title":
    "Adiciona uma foto aos teus concertos",
  "changelog.entries.persona-gig-images.body":
    "Os concertos e atuações no editor de persona aceitam uma imagem, para o teu destaque ter uma foto a sério.",

  "changelog.entries.persona-save-all-changes.title":
    "Guarda a tua persona de uma vez só",
  "changelog.entries.persona-save-all-changes.body":
    "Uma lista sempre atualizada mostra o que alteraste, e um só Guardar grava tudo.",

  "changelog.entries.persona-page-motion.title":
    "Páginas de persona que se movem contigo",
  "changelog.entries.persona-page-motion.body":
    "Cada secção surge à medida que percorres, com um ritmo próprio para cada visual; o movimento reduzido é respeitado.",

  "changelog.entries.endorse-with-note.title":
    "Endossa uma persona com uma nota",
  "changelog.entries.endorse-with-note.body":
    "Uma janela deixa-te acrescentar uma nota breve sobre o valor do trabalho; toca depois em Endossado para a editar ou retirar.",

  "changelog.entries.persona-banner-bleed.title":
    "Deixa o banner do teu perfil sangrar na página",
  "changelog.entries.persona-banner-bleed.body":
    "A opção Borda do banner, em Presença, mantém a capa contida ou desvanece-a na página; funciona com qualquer visual.",

  "changelog.entries.persona-hero-actions-tidy.title":
    "Uma linha de ações mais arrumada nas páginas de persona",
  "changelog.entries.persona-hero-actions-tidy.body":
    "Mensagem e Seguir lideram a linha, Partilhar e Denunciar ficam num menu extra, e as contagens ficam numa linha discreta.",

  "changelog.entries.fix-member-filter-collapse.title":
    "Filtros mais arrumados no diretório de membros",
  "changelog.entries.fix-member-filter-collapse.body":
    "Um grupo de filtros recolhido mostra apenas o seu título, para o painel se ler como um menu limpo.",

  "changelog.entries.fix-persona-hero-theme-colors.title":
    "O estado e as redes sociais da persona agora acompanham o tema",
  "changelog.entries.fix-persona-hero-theme-colors.body":
    "Nos visuais escuros, como o de palco, o estado e os ícones das redes seguem as cores da tua persona e ficam legíveis.",

  "changelog.entries.persona-photo-gallery.title":
    "Adiciona uma galeria de fotos à tua persona",
  "changelog.entries.persona-photo-gallery.body":
    "A galeria aceita até seis fotos.",

  "changelog.entries.persona-project-links.title":
    "Adiciona links a projetos individuais",
  "changelog.entries.persona-project-links.body":
    "Cada projeto da tua persona pode ter o seu próprio link, como um repositório no GitHub.",

  "changelog.entries.fix-persona-avatar-overlap.title":
    "As fotos das personas já não se sobrepõem ao título",
  "changelog.entries.fix-persona-avatar-overlap.body":
    "Em alguns visuais a foto saía da moldura sobre o nome e os botões; passa a ficar dentro dela, no tamanho certo.",

  "changelog.entries.network-modal-search.title":
    "Procura nas listas da tua rede",
  "changelog.entries.network-modal-search.body":
    "As listas «Conexões» e «Votos de confiança que recebeste» têm uma caixa de procura, para uma lista longa se filtrar até um nome num instante.",

  "changelog.entries.profile-your-network.title":
    "Vê a tua rede no teu próprio perfil",
  "changelog.entries.profile-your-network.body":
    "Uma linha privada A tua rede mostra as tuas conexões, os votos de confiança que deste e os que recebeste; toca num atalho para a lista.",

  "changelog.entries.fix-page-top-nav-overlap.title":
    "O conteúdo das páginas já não fica escondido por baixo do menu do topo",
  "changelog.entries.fix-page-top-nav-overlap.body":
    "Todas as páginas reservam espaço para o menu flutuante num único sítio partilhado, e títulos e botões ficam livres dele.",

  "changelog.entries.nav-rail-redesign.title": "Um menu principal mais claro",
  "changelog.entries.nav-rail-redesign.body":
    "Escolhes uma secção na coluna e as suas ligações aparecem ao lado, com uma pequena pré-visualização; menos procura.",

  "changelog.entries.persona-photo-enlarge.title":
    "Toca na foto de uma persona para a ver em tamanho grande",
  "changelog.entries.persona-photo-enlarge.body":
    "O avatar abre em ecrã inteiro como num perfil normal; toca fora, usa o botão de fechar ou carrega em Esc para sair.",

  "changelog.entries.persona-mobile-hero.title":
    "As personas ficam bem no teu telemóvel",
  "changelog.entries.persona-mobile-hero.body":
    "O cabeçalho usa a mesma coluna centrada do teu perfil, com botões de ação de largura total ao alcance do polegar.",

  "changelog.entries.fix-persona-save-conflict.title":
    "Guardar uma segunda persona já não dá erro",
  "changelog.entries.fix-persona-save-conflict.body":
    "Um erro de endereço já em uso aparecia com mais do que uma persona; um identificador em branco passa a contar como nenhum.",

  "changelog.entries.magazine-desk-two-tracks.title":
    "Duas vias na redação da revista: Destaques e Edição",
  "changelog.entries.magazine-desk-two-tracks.body":
    "Os destaques autónomos ficam separados das peças de uma edição; alterna entre vias com um toque e move peças entre elas.",

  "changelog.entries.photo-metadata-strip-hardening.title":
    "Remoção mais forte dos dados de localização escondidos nas tuas fotos",
  "changelog.entries.photo-metadata-strip-hardening.body":
    "Os metadados escondidos saem da foto no teu navegador antes de sair do dispositivo, ou o carregamento é bloqueado.",

  "changelog.entries.fix-persona-cover-overlay-leak.title":
    "As capas dos perfis aparecem limpas depois de as carregares",
  "changelog.entries.fix-persona-cover-overlay-leak.body":
    "Nas personas de música e DJ, a textura do estado vazio continuava a escurecer a capa; desaparece assim que defines uma.",

  "changelog.entries.members-filter-panel-polish.title":
    "Um painel de filtros mais calmo no diretório de membros",
  "changelog.entries.members-filter-panel-polish.body":
    "Os filtros ficam num único painel com separadores discretos, e cada cabeçalho reage ao rato e ao foco do teclado.",

  "changelog.entries.fix-persona-stage-dark-legibility.title":
    "As páginas de persona continuam legíveis no modo escuro",
  "changelog.entries.fix-persona-stage-dark-legibility.body":
    "Os estilos palco e escritor ficavam escuros sobre escuro; ambos se mantêm agora legíveis em qualquer tema.",

  "changelog.entries.fix-persona-preview-avatar.title":
    "As fotos da persona aparecem agora na pré-visualização, e o avatar voltou a ser redondo",
  "changelog.entries.fix-persona-preview-avatar.body":
    "Um avatar ou capa acabados de escolher aparecem logo na pré-visualização do editor, sem um quadrado indevido em volta.",

  "changelog.entries.fix-vouch-success-self-face.title":
    "A confirmação do teu voto de confiança mostra agora a tua cara",
  "changelog.entries.fix-vouch-success-self-face.body":
    "A confirmação podia mostrar um perfil de demonstração em vez do teu; passa a mostrar sempre o teu avatar e iniciais.",

  "changelog.entries.persona-readiness-estimate.title":
    "A estimativa de prontidão da persona reflete agora o que falta mesmo",
  "changelog.entries.persona-readiness-estimate.body":
    "A Estimativa rápida conta tudo o que ainda vale a pena acrescentar, como uma capa ou um link social, e só enche no fim.",

  "changelog.entries.fix-persona-item-drawer-scroll.title":
    "Percorre todos os campos ao editar um item da montra",
  "changelog.entries.fix-persona-item-drawer-scroll.body":
    "O painel de edição de um concerto ou projeto fica dentro do ecrã no telemóvel, e chegas a todos os campos e ao Guardar.",

  "changelog.entries.my-uploads.title":
    "Vê e faz a gestão de tudo o que enviaste",
  "changelog.entries.my-uploads.body":
    "As minhas imagens, nas Definições, lista todas as imagens carregadas, avisa quais estão em uso e deixa apagar duplicados.",

  "changelog.entries.profile-photo-picker.title":
    "Reutiliza uma foto que já carregaste",
  "changelog.entries.profile-photo-picker.body":
    "O seletor define a tua foto de perfil a partir de carregamentos anteriores, do dispositivo ou da Google, e arruma os antigos.",

  "changelog.entries.fix-persona-image-persistence.title":
    "As fotos carregadas mantêm-se depois de editar",
  "changelog.entries.fix-persona-image-persistence.body":
    "Guardar deixa em paz uma imagem em que não mexeste, e as fotos de personas, perfil, trabalho e negócios ficam onde estão.",

  "changelog.entries.dark-ghost-button-contrast.title":
    "Os botões delineados ficam legíveis no modo escuro",
  "changelog.entries.dark-ghost-button-contrast.body":
    "Botões delineados como o Partilhar ficavam quase invisíveis em fundos escuros; contorno e texto cumprem agora o contraste.",

  "changelog.entries.admin-media-delete-and-preview-fix.title":
    "As administradoras podem eliminar ficheiros guardados, e as pré-visualizações grandes já não escondem os controlos",
  "changelog.entries.admin-media-delete-and-preview-fix.body":
    "As pré-visualizações altas têm limite de altura, e um ficheiro pode ser eliminado do seu painel de detalhes.",

  "changelog.entries.persona-editor-live-preview.title":
    "A pré-visualização do editor de persona atualiza-se enquanto escreves",
  "changelog.entries.persona-editor-live-preview.body":
    "Nome, frase, bio, avatar, capa, acento e chamada para ação atualizam-se na pré-visualização antes de guardares.",

  "changelog.entries.fix-uploaded-avatar-not-showing.title":
    "As fotografias de perfil carregadas passam a aparecer depois de guardar",
  "changelog.entries.fix-uploaded-avatar-not-showing.body":
    "Uma foto de perfil guardada podia voltar como imagem partida ao recarregar; o teu retrato aparece agora em todo o lado.",

  "changelog.entries.fix-image-preview-csp.title":
    "A pré-visualização da imagem volta a aparecer ao carregar",
  "changelog.entries.fix-image-preview-csp.body":
    "Uma política de segurança bloqueava a pré-visualização local de uma foto acabada de escolher; agora aparece logo.",

  "changelog.entries.use-google-profile-photo.title":
    "Usa a tua fotografia da Google no teu perfil",
  "changelog.entries.use-google-profile-photo.body":
    "Se entraste com a Google e ainda não tens foto, o editor de perfil oferece um botão Usar foto da Google, com um toque.",

  "changelog.entries.skip-link-keyboard-only.title":
    "O atalho “Saltar para o conteúdo” deixou de aparecer sem razão",
  "changelog.entries.skip-link-keyboard-only.body":
    "O atalho aparecia por vezes durante a navegação normal; agora surge apenas quando chegas a ele com a tecla Tab.",

  "changelog.entries.enlarge-profile-photo.title":
    "Toca na foto de perfil para a ver de perto",
  "changelog.entries.enlarge-profile-photo.body":
    "A versão completa abre em grande para veres quem é antes de contactares; toca em qualquer sítio ou carrega em Escape.",

  "changelog.entries.tap-notification-to-profile.title":
    "Toca numa notificação para abrir o perfil",
  "changelog.entries.tap-notification-to-profile.body":
    "Quando alguém aceita o teu convite ou conexão, toda a notificação abre o perfil; as mais específicas abrem onde apontam.",

  "changelog.entries.more-push-notifications.title":
    "Mais do que te importa chega agora como notificação push",
  "changelog.entries.more-push-notifications.body":
    "O push cobre pedidos de conexão, menções, respostas nas tuas conversas, votos de confiança e alterações a um evento a que vais.",

  "changelog.entries.localized-push-notifications.title":
    "Notificações push no teu idioma",
  "changelog.entries.localized-push-notifications.body":
    "Com a app em português, as notificações push do sistema, como o lembrete de um evento, chegam em português.",

  "changelog.entries.magazine-desk-workspace-nav.title":
    "Um espaço próprio para a redação da revista",
  "changelog.entries.magazine-desk-workspace-nav.body":
    "Cada ecrã de edição tem navegação à esquerda com Redação, Propostas e Edição, mais o salto rápido (Cmd+K) e Desde sexta.",
  "changelog.entries.richer-push-notifications.title":
    "Notificações push que mostram quem e o quê",
  "changelog.entries.richer-push-notifications.body":
    "Uma mensagem mostra de quem é, com a foto, um lembrete mostra a capa do evento, e as mensagens agrupam-se por conversa.",

  "changelog.entries.admin-uploaded-images.tag":
    "Ferramenta da equipa: a consola de administração",
  "changelog.entries.admin-uploaded-images.title":
    "As administradoras podem ver todas as imagens enviadas",
  "changelog.entries.admin-uploaded-images.body":
    "Cada ficheiro mostra o dono, os metadados de armazenamento e a verificação do tipo real de conteúdo, para revisão.",

  "changelog.entries.events-and-my-events-merged.title":
    "Os eventos e Os meus eventos são agora uma só página",
  "changelog.entries.events-and-my-events-merged.body":
    "Vivem juntos em /events com um interruptor Os meus eventos / Descobrir; abre no teu painel quando tens eventos marcados.",

  "changelog.entries.trust-network-legend-withdrawn.title":
    "A legenda da rede de confiança já explica as linhas tracejadas",
  "changelog.entries.trust-network-legend-withdrawn.body":
    "A legenda nomeia a linha tracejada vermelha como «Voto de confiança retirado», para reconheceres um voto de confiança retirado num relance.",

  "changelog.entries.trust-network-replay-timeline.title":
    "A repetição da Rede de Confiança conta a história pessoa a pessoa",
  "changelog.entries.trust-network-replay-timeline.body":
    "A repetição percorre um voto de confiança de cada vez, por ordem real, diz quem entrou e quando, e acende a linha na lista lateral.",

  "changelog.entries.pronouns-on-member-cards.title":
    "Cartões de novos membros mais completos no feed",
  "changelog.entries.pronouns-on-member-cards.body":
    "Pronomes ao lado do nome, onde a pessoa vive e os seus interesses; a localização fica oculta em perfis privados.",

  "changelog.entries.onboarding-join-and-leave.title":
    "Junta-te (e sai) de comunidades durante o registo",
  "changelog.entries.onboarding-join-and-leave.body":
    "Toca outra vez numa comunidade a que te juntaste para sair; as sugestões só incluem comunidades totalmente abertas.",

  "changelog.entries.saved-and-searched-lists-load.title":
    "Os eventos guardados e as listas pesquisadas voltam a carregar em vez de dar erro",
  "changelog.entries.saved-and-searched-lists-load.body":
    "Separador Guardados, pesquisa de mensagens, filtro da revista por autor e pesquisa na fila de moderação voltam a funcionar.",

  "changelog.entries.admin-overview-stat-grid-responsive.title":
    "Os cartões de estatísticas do painel de administração ajustam-se ao ecrã no telemóvel",
  "changelog.entries.admin-overview-stat-grid-responsive.body":
    "Os quatro cartões de destaque reduzem-se para dois e depois um à medida que o ecrã estreita, e cada um fica legível.",

  "changelog.entries.trust-network-mobile-graph-first.title":
    "A Rede de Confiança abre no grafo no telemóvel",
  "changelog.entries.trust-network-mobile-graph-first.body":
    "Toca em alguém no grafo dos votos de confiança para deslizar os detalhes dos seus votos, e desliza para fora para voltares à vista completa.",

  "changelog.entries.magazine-article-versions.title":
    "Os rascunhos de artigos passam a guardar um histórico completo de versões",
  "changelog.entries.magazine-article-versions.body":
    "Cada rascunho entregue e gravação manual guarda uma versão; a equipa editorial compara com o atual e restaura qualquer uma.",

  "changelog.entries.magazine-article-comments.title":
    "Notas encadeadas nos rascunhos de artigos",
  "changelog.entries.magazine-article-comments.body":
    "A equipa editorial deixa notas num artigo, responde entre si e resolve uma nota depois de tratada.",

  "changelog.entries.magazine-desk-live-notifications.title":
    "O painel de atividade da mesa editorial passa a mostrar eventos reais",
  "changelog.entries.magazine-desk-live-notifications.body":
    "Cada entrada diz quem fez o quê e quando, com ligação direta à peça.",

  "changelog.entries.magazine-desk-wave-b-fixes.title":
    "Pesquisa no arquivo, resumos do índice e valores de cancelamento, agora reais",
  "changelog.entries.magazine-desk-wave-b-fixes.body":
    "A pesquisa no arquivo encontra peças publicadas, os resumos guardam-se, e quem colabora vê o valor real de cancelamento.",

  "changelog.entries.magazine-commission-editor-fix.title":
    "Encomendar um artigo funciona numa revista nova",
  "changelog.entries.magazine-commission-editor-fix.body":
    "Encomendar numa revista nova falhava com um erro de editorId; as encomendas levam agora a tua identidade de editor.",

  "changelog.entries.magazine-issue-production.title": "Produção da edição",
  "changelog.entries.magazine-issue-production.body":
    "Define alinhamento, capa e chamadas, escolhe o resumo e os cartões sociais, e publica tudo com uma lista de verificação.",

  "changelog.entries.events-page-utility-redesign.title":
    "Uma página de eventos mais limpa e rápida",
  "changelog.entries.events-page-utility-redesign.body":
    "O cabeçalho junta o interruptor Os meus eventos / Descobrir e um sítio para organizar, um destaque «A seguir» e procura.",

  "changelog.entries.magazine-writer-workspace.title":
    "O espaço de quem escreve",
  "changelog.entries.magazine-writer-workspace.body":
    "Quem escreve tem um só lugar para atribuições, propostas e pagamentos, onde escolhe a assinatura e entrega os textos.",

  "changelog.entries.persona-discovery-nudges.title":
    "Personas, mais fáceis de descobrir",
  "changelog.entries.persona-discovery-nudges.body":
    "Sugestões discretas para criares uma persona aparecem no teu perfil, no fim do diretório e no registo; podes dispensá-las.",

  "changelog.entries.magazine-deck-editor-redesign.title":
    "O editor de decks de slides, redesenhado",
  "changelog.entries.magazine-deck-editor-redesign.body":
    "Combina agora com a redação, com pré-visualização ao vivo, limites de caracteres por slide e lista de verificação.",

  "changelog.entries.magazine-desk-redesign.title":
    "A redação da revista, redesenhada",
  "changelog.entries.magazine-desk-redesign.body":
    "Um painel ao vivo com vistas de fluxo, quadro e plano da edição, caixa de propostas, vistas guardadas, Cmd+K e atalhos.",

  "changelog.entries.persona-directory-redesign.title":
    "O diretório de personas, redesenhado",
  "changelog.entries.persona-directory-redesign.body":
    "As personas ficam em seis famílias de ofício, do Palco à Mesa, e os cartões mostram tags e número de seguidores.",

  "changelog.entries.persona-editor-redesign.title":
    "Um editor redesenhado para as tuas personas",
  "changelog.entries.persona-editor-redesign.body":
    "Uma barra de secções à esquerda, pré-visualização ao lado das edições e campos mais completos para concertos e projetos.",

  "changelog.entries.magazine-article-editor.title":
    "O editor de artigos por blocos, no ar",
  "changelog.entries.magazine-article-editor.body":
    "Escreve em parágrafos, títulos, citações, imagens, perguntas e respostas e estatísticas, com menu de barra e ênfase em linha.",

  "changelog.entries.magazine-piece-record.title":
    "O registo completo da peça, aberto",
  "changelog.entries.magazine-piece-record.body":
    "Encomenda, cuidado e consentimento, dinheiro, histórico e cartas; publicar espera pelo consentimento e pela leitura sensível.",

  "changelog.entries.persona-dashboard-redesign.title":
    "As tuas personas, num painel redesenhado",
  "changelog.entries.persona-dashboard-redesign.body":
    "Cada cartão mostra anel de progresso ou selo de estado, disponibilidade e coproprietários; criar uma nova leva dois passos.",

  "changelog.entries.persona-pages-redesigned.title":
    "Páginas de persona, redesenhadas para cada ofício",
  "changelog.entries.persona-pages-redesigned.body":
    "Faixa de palco com dados de contratação, parede de estúdio com caixa de luz, folha de oficina ou cartão de menu.",

  "changelog.entries.persona-page-unavailable-reasons.title":
    'As páginas de persona já dizem porquê, não só "não encontrada"',
  "changelog.entries.persona-page-unavailable-reasons.body":
    "Diz se é privada, só para membros ou retirada; a tua página ainda não publicada mostra uma pré-visualização com o que falta.",

  "changelog.entries.meet-the-table.title": "Vê quem está à mesa",
  "changelog.entries.meet-the-table.body":
    "Os jantares de grupo mostram a mesa de cima, com quem recebe, quem vem e lugares livres; toca em alguém para saber mais.",

  "changelog.entries.settings-mobile-nav-strips.title":
    "Definições e edição de perfil mais fáceis no telemóvel",
  "changelog.entries.settings-mobile-nav-strips.body":
    "Uma faixa compacta de separadores fica fixa no topo das Definições e da edição de perfil, para saltares direto a uma secção.",

  "changelog.entries.places-card-mobile-foot.title":
    "Cartões “Espaços que geres” mais arrumados no telemóvel",
  "changelog.entries.places-card-mobile-foot.body":
    "No telemóvel, o número de referência fica numa linha própria, por cima de uma linha com Editar, Eliminar e Ver anúncio.",

  "changelog.entries.vouch-for-a-safe-space.title":
    "Dá o teu voto de confiança a um espaço seguro",
  "changelog.entries.vouch-for-a-safe-space.body":
    "Junta o teu voto de confiança à página de espaço seguro de um sítio, com nota opcional e como conheces o lugar, ou de forma anónima.",

  "changelog.entries.my-events-change-list-live.title":
    "Vê o que mudou nos Meus Eventos",
  "changelog.entries.my-events-change-list-live.body":
    "O sino abre as atualizações aos eventos a que respondeste ou para que foste convidade, cada uma marcada como não lida.",

  "changelog.entries.applications-inside-work-hub.title":
    "As Candidaturas passaram para o teu Trabalho",
  "changelog.entries.applications-inside-work-hub.body":
    "Ficam no topo do Trabalho, ao lado da mentoria e das competências; abre o Trabalho no menu de perfil para as encontrares.",

  "changelog.entries.invite-only-community-tier.title":
    "Comunidades só por convite voltam a ser restritas",
  "changelog.entries.invite-only-community-tier.body":
    "Os cartões do diretório, a página da comunidade e a folha de adesão mostram a política de adesão real e pedem um convite.",

  "changelog.entries.navbar-wordmark-no-wrap.title":
    "O logótipo da QueerPulse deixa de se empilhar",
  "changelog.entries.navbar-wordmark-no-wrap.body":
    "O nome na barra de topo mantém-se numa única linha em qualquer largura de ecrã.",

  "changelog.entries.mobile-edit-profile-refresh.title":
    "Editar o perfil combina com o novo visual",
  "changelog.entries.mobile-edit-profile-refresh.body":
    "No telemóvel usa o mesmo layout centrado, com foto redonda em cima, campos arrumados e Estado e Visibilidade numa só linha.",

  "changelog.entries.mobile-profile-header-refresh.title":
    "Um perfil mais limpo no telemóvel",
  "changelog.entries.mobile-profile-header-refresh.body":
    "Foto e nome ao centro, uma linha de estatísticas mais folgada e botões mais arrumados para dizer olá e dar um voto de confiança.",

  "changelog.entries.profile-edit-save-bar-mobile.title":
    "Guardar o teu perfil no telemóvel passa a funcionar",
  "changelog.entries.profile-edit-save-bar-mobile.body":
    "Guardar e Descartar ficam acima da barra de navegação inferior e dividem toda a largura em ecrãs estreitos.",

  "changelog.entries.follow-topics-you-care-about.title":
    "Segue os temas que te interessam",
  "changelog.entries.follow-topics-you-care-about.body":
    "Toca em Seguir em qualquer tema; os teus seguimentos ficam guardados na tua conta e acompanham-te em todos os dispositivos.",

  "changelog.entries.event-change-alerts.title":
    "Fica a saber quando um evento muda",
  "changelog.entries.event-change-alerts.body":
    "Recebes uma notificação quando um evento a que confirmaste presença ou para o qual foste convidade muda de hora ou local.",

  "changelog.entries.forms-that-really-submit.title":
    "Os formulários da aplicação passam a enviar mesmo",
  // Ver a nota em en/marketing.ts: corpo corrigido a 26 de agosto de 2026.
  "changelog.entries.forms-that-really-submit.body":
    "Contactos, candidaturas a bolsas e painéis e nomeações de espaços seguros guardam o que escreves para a equipa.",

  "changelog.entries.save-events-for-later.title":
    "Guarda eventos para mais tarde",
  "changelog.entries.save-events-for-later.body":
    "Toca em Guardar em qualquer evento; tudo o que guardas aparece no separador Guardados em Os Meus Eventos.",

  "changelog.entries.collections-are-here.title":
    "Agrupa o que guardas em coleções",
  "changelog.entries.collections-are-here.body":
    "Reúne pessoas, lugares e publicações guardadas em coleções com nome, como uma lista de leitura ou uma seleção de espaços.",

  "changelog.entries.your-mentions-in-one-place.title":
    "Todas as menções, num só sítio",
  "changelog.entries.your-mentions-in-one-place.body":
    "Uma menção com @ num tópico do fórum ou numa publicação de comunidade chega à tua caixa de Menções para pores tudo em dia.",

  "changelog.entries.new-moderation-tools.title":
    "Mais ferramentas para a equipa de moderação",
  "changelog.entries.new-moderation-tools.body":
    "Verificar ou restringir um membro, gerir moderadores, decidir propostas de grupos de leitura e publicar registos.",

  "changelog.entries.reports-reach-the-team.title":
    "As denúncias chegam agora à equipa de moderação",
  "changelog.entries.reports-reach-the-team.body":
    "A denúncia de uma publicação chega à moderação, um envio falhado permite tentar de novo, e podes denunciar uma resposta.",

  "changelog.entries.chat-recovers-after-reconnect.title":
    "O chat recupera quando voltas a ter ligação",
  "changelog.entries.chat-recovers-after-reconnect.body":
    "Uma mensagem que falha offline envia-se sozinha ao reconectares; uma faixa indica se estás offline ou a reconectar.",

  "changelog.entries.honest-live-states.title": "O que vês é real",
  "changelog.entries.honest-live-states.body":
    "Recortes de imprensa, vozes e inventário de exemplo desapareceram, e os controlos ainda em construção estão assinalados.",

  "changelog.entries.community-activity-in-your-feed.title":
    "O teu feed mostra agora o que se passa nas tuas comunidades",
  "changelog.entries.community-activity-in-your-feed.body":
    "Publicações, anúncios, eventos, tópicos e quem se juntou chegam ao feed; partilha um evento ou tópico numa comunidade.",

  "changelog.entries.assignable-staff-roles.title":
    "A administração já pode atribuir funções da equipa da revista",
  "changelog.entries.assignable-staff-roles.body":
    "No diretório de membros atribui-se Editor ou Redator da revista, e o desk editorial segue a função de Editor.",
  "changelog.entries.assignable-staff-roles.tag":
    "Abrir o diretório de membros",

  "changelog.entries.feed-scroll-no-longer-sticks.title":
    "O teu feed volta a rolar sem prender",
  "changelog.entries.feed-scroll-no-longer-sticks.body":
    "Rolar com o rato ou trackpad sobre o feed, notificações, membros e eventos podia prender; agora rola como deve ser.",

  "changelog.entries.fresh-feed-card-layout.title":
    "Um visual renovado para o teu feed",
  "changelog.entries.fresh-feed-card-layout.body":
    "Todos os cartões partilham um layout mais limpo e ficam dois por linha em ecrãs largos, para percorreres mais de relance.",

  "changelog.entries.feature-communities-cta-jump.title":
    "“Escolher comunidades” leva-te agora diretamente ao seletor",
  "changelog.entries.feature-communities-cta-jump.body":
    "O botão do bloco Comunidades abre o Editar perfil já posicionado no seletor de comunidades.",
  "changelog.entries.feature-communities-cta-jump.tag": "Escolher comunidades",

  "changelog.entries.live-homepage-curated-sections.title":
    "A página inicial mostra agora pessoas e comunidades reais, com curadoria da equipa",
  "changelog.entries.live-homepage-curated-sections.body":
    "As secções de pessoas, comunidades e agentes de mudança mostram as escolhas da equipa e escondem-se até ter algo escolhido.",

  "changelog.entries.featured-homepage-consent-toggle.title":
    "Consente ser destacade na página inicial",
  "changelog.entries.featured-homepage-consent-toggle.body":
    'Um interruptor nas definições de privacidade deixa a administração destacar-te; vem desligado e exige "Aberto a conexões".',
  "changelog.entries.featured-homepage-consent-toggle.tag":
    "Abrir as tuas definições de privacidade",

  "changelog.entries.mobile-profile-top-breathing-room.title":
    "Um topo mais calmo nos perfis no telemóvel",
  "changelog.entries.mobile-profile-top-breathing-room.body":
    "O avatar e os detalhes ficam à vontade sob o cabeçalho, e o nome “Queer Pulse” saiu da faixa superior nas páginas internas.",

  "changelog.entries.accessible-names-screen-readers.title":
    "Os leitores de ecrã passam a nomear todos os controlos",
  "changelog.entries.accessible-names-screen-readers.body":
    "Os botões e interruptores só com ícone anunciam um nome claro, e uma verificação automática mantém isso assim.",

  "changelog.entries.icons-not-text-symbols.title":
    "Ícones mais nítidos em vez de símbolos de texto",
  "changelog.entries.icons-not-text-symbols.body":
    "Setas, cursores de menus, pegas de arrastar e marcas de relógio são ícones próprios, nítidos e lidos pelos leitores de ecrã.",

  "changelog.entries.message-alerts-out-of-notifications.title":
    "Os avisos de novas mensagens saíram do centro de notificações",
  "changelog.entries.message-alerts-out-of-notifications.body":
    'As mensagens diretas contam no ícone de mensagens, e as linhas de "Tens uma nova mensagem" saem do separador de Notificações.',

  "changelog.entries.shared-ui-consistency.title":
    "Janelas e formulários mais suaves e consistentes",
  "changelog.entries.shared-ui-consistency.body":
    "Cada janela mantém o foco do teclado, fecha com Escape pela ordem certa e devolve-te ao ponto onde estavas.",

  "changelog.entries.balanced-feed-grid.title":
    "Um feed inicial mais equilibrado",
  "changelog.entries.balanced-feed-grid.body":
    "Os cartões leves, como novos membros, ficam dois ou mais por linha numa grelha, e as publicações mantêm a largura toda.",

  "changelog.entries.moderation-outcome-notifications.title":
    "Passas a saber o resultado de uma decisão de moderação",
  "changelog.entries.moderation-outcome-notifications.body":
    "Um aviso, suspensão ou encerramento de conta envia ao membro uma notificação com o motivo e uma ligação para recorrer.",

  "changelog.entries.community-page-polish.title":
    "Uma página de comunidade mais acolhedora",
  "changelog.entries.community-page-polish.body":
    "Podes partilhá-la, sair pede confirmação, Eventos mostra todos os próximos eventos, e mudar de separador atualiza o link.",

  "changelog.entries.job-application-status.title":
    "Vê em que ponto estão as tuas candidaturas",
  "changelog.entries.job-application-status.body":
    "O acompanhamento lista a que te candidataste, quando e em que ponto está cada uma; abre um cartão para rever as respostas.",

  "changelog.entries.data-request-history.title":
    "O teu histórico de pedidos de dados, num só sítio",
  "changelog.entries.data-request-history.body":
    "A página de privacidade lista os teus pedidos anteriores com a referência e o estado atual, para acompanhares um deles.",

  "changelog.entries.community-settings-controls.title":
    "Guarda, arquiva ou transfere a tua comunidade",
  "changelog.entries.community-settings-controls.body":
    "Nome, descrição e regras da casa guardam mesmo no painel de moderação; também podes arquivar ou transferir a propriedade.",

  "changelog.entries.feed-keeps-loading.title":
    "O feed continua a carregar à medida que percorres",
  "changelog.entries.feed-keeps-loading.body":
    "Parava na primeira página; agora carrega mais ao chegares ao fim, com um botão “Carregar mais” acessível por teclado.",

  "changelog.entries.faster-first-load.title":
    "Um primeiro carregamento mais rápido",
  "changelog.entries.faster-first-load.body":
    "Os textos da interface carregam por ecrã, conforme é preciso, e a app abre mais depressa no telemóvel ou numa ligação lenta.",

  "changelog.entries.readable-text-contrast.title":
    "Texto mais fácil de ler em toda a aplicação",
  "changelog.entries.readable-text-contrast.body":
    "Legendas, dicas e etiquetas nas coleções, no seletor de GIFs e nos cartões de perfil cumprem o contraste acessível.",

  "changelog.entries.ios-splash-screens.title":
    "Um ecrã de arranque cuidado no iPhone",
  "changelog.entries.ios-splash-screens.body":
    "A app no ecrã principal mostra a marca enquanto arranca, e as notificações no Android ganham um emblema mais limpo.",

  "changelog.entries.removed-content-stays-hidden.title":
    "O conteúdo removido fica escondido em todo o lado",
  "changelog.entries.removed-content-stays-hidden.body":
    "As remoções desaparecem de mensagens diretas, anúncios de negócios e habitação e personas, e deixam de contar como não lidas.",
  "changelog.entries.help-demo-example-live-hidden.title":
    "Os painéis de ajuda deixam de mostrar exemplos da demo no modo real",
  "changelog.entries.help-demo-example-live-hidden.body":
    "O exemplo “Na demo” no fim da ajuda “Sobre este ecrã” só aparece enquanto estás a explorar a demo.",

  "changelog.entries.smaller-help-icon.title":
    "Um ícone de ajuda “Sobre este ecrã” mais pequeno",
  "changelog.entries.smaller-help-icon.body":
    "O ícone ao lado do título crescia com o título; agora tem um tamanho discreto e igual em todos os ecrãs.",

  "changelog.entries.community-rules-and-tags-polish.title":
    "Regras da casa e etiquetas mais claras nos detalhes da comunidade",
  "changelog.entries.community-rules-and-tags-polish.body":
    "As regras da casa mostram o texto certo no lugar de um código interno, e as etiquetas em Sobre ficam legíveis no modo escuro.",

  "changelog.entries.co-owned-subprofiles.title":
    "Partilha a responsabilidade por uma persona",
  "changelog.entries.co-owned-subprofiles.body":
    "Convida outro membro para gerir um subperfil contigo; quando aceitar, ambos o gerem e aparece nos dois perfis.",

  "changelog.entries.smoother-mobile-navigation.title":
    "Uma forma mais suave de navegar no telemóvel",
  "changelog.entries.smoother-mobile-navigation.body":
    "A barra de separadores fica contigo no browser, cada separador guarda onde ficaste, e tocar no atual leva-te ao topo.",

  "changelog.entries.no-sideways-scroll-on-mobile.title":
    "As páginas voltam a deslizar de cima para baixo no telemóvel",
  "changelog.entries.no-sideways-scroll-on-mobile.body":
    "Links, nomes de utilizador e palavras compridas passam para a linha seguinte, e a página fica à largura do ecrã.",

  "changelog.entries.no-placeholder-people-in-live.title":
    "O modo ao vivo agora mostra apenas pessoas reais",
  "changelog.entries.no-placeholder-people-in-live.body":
    'Diretório de bem-estar, candidaturas e assinaturas da revista mostram conteúdo real ou uma nota de "ainda em construção".',

  "changelog.entries.honest-roadmap-promises.title":
    "O roteiro agora cumpre promessas, e diz que não, com sinceridade",
  "changelog.entries.honest-roadmap-promises.body":
    'Se a data de um item Assumido mudar, vês o motivo, e a lista "Não vamos construir isto, e porquê" cobre os pedidos recusados.',

  "changelog.entries.invite-resend-and-qr.title":
    "Reenvia um convite que expirou, e partilha-o com um código QR",
  "changelog.entries.invite-resend-and-qr.body":
    '"Enviar de novo" num convite expirado faz o mesmo link durar outra semana, e cada convite inclui um código QR.',
  "changelog.entries.invite-resend-and-qr.tag": "Convidar alguém",

  "changelog.entries.smoother-onboarding-first-minutes.title":
    "Um acolhimento mais suave nos teus primeiros minutos",
  "changelog.entries.smoother-onboarding-first-minutes.body":
    'Se saíres a meio da preparação, retomas onde ficaste; as etiquetas de "aqui para" aparecem no teu perfil desde o início.',

  "changelog.entries.events-open-at-top.title": "Eventos abre no topo",
  "changelog.entries.events-open-at-top.body":
    "Qualquer separador começa no topo da página, e o botão Voltar do navegador continua a levar-te para onde estavas.",
  "changelog.entries.events-open-at-top.tag": "Ver eventos",

  "changelog.entries.chat-header-tap-to-profile.title":
    "Um cabeçalho de conversa mais tranquilo",
  "changelog.entries.chat-header-tap-to-profile.body":
    "Toca no nome ou na foto no topo para abrir o perfil; os controlos de informação e mensagens marcadas ficam juntos no canto.",
  "changelog.entries.chat-header-tap-to-profile.tag": "Abrir mensagens",

  "changelog.entries.sheet-close-scroll-jump-fix.title":
    "Sem mais saltos de volta ao topo",
  "changelog.entries.sheet-close-scroll-jump-fix.body":
    "Fechar a folha da tua conta a meio de uma página fazia-a saltar para o topo; agora fica exatamente onde a deixaste.",

  "changelog.entries.mobile-account-you-tab.title":
    "A tua conta, a um toque no telemóvel",
  "changelog.entries.mobile-account-you-tab.body":
    "A tua foto na barra inferior abre uma folha com perfil, conexões, lugares guardados, candidaturas e definições.",

  "changelog.entries.instagram-style-mobile-profile.title":
    "O teu perfil, redesenhado para o telemóvel",
  "changelog.entries.instagram-style-mobile-profile.body":
    "Avatar compacto, uma linha de votos de confiança, comunidades e personas, uma faixa de destaques e secções por separadores que deslizas.",

  "changelog.entries.forum-upvotes-tags-search.title":
    "O fórum cresceu: votos, etiquetas, pesquisa e tópicos que se podem fechar",
  "changelog.entries.forum-upvotes-tags-search.body":
    "Vota em tópicos e respostas, ordena por Ativos ou Sem resposta, usa etiquetas como #habitação, e a moderação fecha tópicos.",
  "changelog.entries.forum-upvotes-tags-search.tag": "Abrir o fórum",
  "changelog.entries.list-business-wizard-overhaul.title":
    "Adicionar o teu espaço ao diretório ficou bem mais fácil",
  "changelog.entries.list-business-wizard-overhaul.body":
    "Recomendar um sítio pede só o nome, onde fica e uma frase sobre o porquê; escreve a morada ou coloca um pino no mapa.",
  "changelog.entries.list-business-wizard-overhaul.tag": "Listar o teu espaço",
  "changelog.entries.mobile-experience-pass.title":
    "Toda a app, à medida do teu polegar",
  "changelog.entries.mobile-experience-pass.body":
    "Botões, etiquetas e interruptores maiores, e menus, filtros e diálogos sobem do fundo como painéis que afastas com um gesto.",

  "changelog.entries.magazine-deck-authoring.title":
    "As pessoas editoras já podem criar os seus próprios decks interativos",
  "changelog.entries.magazine-deck-authoring.body":
    "Cinco modelos de slide, assinatura e metadados, pré-visualização, rascunhos e publicação com a etiqueta “Interativo”.",
  "changelog.entries.listings-moderation-console.title":
    "A fila de listagens ganhou uma consola de moderação a sério",
  "changelog.entries.listings-moderation-console.body":
    "Paginação, pesquisa por nome, autor ou referência, ordenação, contagem por estado e ações em várias submissões de uma vez.",

  "changelog.entries.magazine-slide-decks.title":
    "Histórias em slide-deck interativo, já na revista",
  "changelog.entries.magazine-slide-decks.body":
    "Histórias com a etiqueta Interativo leem-se em slides de ecrã inteiro: texto, fotos, números animados e antes-e-depois.",

  "changelog.entries.real-notification-settings.title":
    "Definições de notificações que finalmente fazem alguma coisa",
  "changelog.entries.real-notification-settings.body":
    "Liga ou desliga cada tipo de aviso, push do telemóvel incluído; as mensagens de segurança e de conta chegam sempre.",
  "changelog.entries.platform-wide-search.title":
    "A pesquisa passa a abranger toda a plataforma",
  "changelog.entries.platform-wide-search.body":
    "Os resultados juntam artigos da revista, empregos, habitação, recursos, workshops e subperfis, em inglês e em português.",
  "changelog.entries.save-events-communities.title":
    "Guarda eventos e comunidades, e guardados que ficam mesmo guardados",
  "changelog.entries.save-events-communities.body":
    "O mesmo marcador guarda um evento ou uma comunidade na tua coleção, e guardar empregos e curtas-metragens fica guardado.",
  "changelog.entries.invite-revoke-oversight.title":
    "Recupera um convite que enviaste",
  "changelog.entries.invite-revoke-oversight.body":
    "Revoga um convite pendente na lista de enviados e a ligação deixa de funcionar; admins têm uma vista de Convites por estado.",
  "changelog.entries.moderation-completeness.title":
    "Um conjunto de ferramentas de moderação mais completo",
  "changelog.entries.moderation-completeness.body":
    "Os moderadores podem remover um perfil ou uma avaliação, que deixa de contar para a classificação, e levantar uma suspensão.",
  "changelog.entries.account-media-safety.title":
    "Nomes de utilizador mais seguros, armazenamento mais limpo",
  "changelog.entries.account-media-safety.body":
    "O nome antigo fica reservado 30 dias, as fotos substituídas são apagadas, e as imagens de um suspenso deixam de aparecer.",
  "changelog.entries.legal-notice-imprint.title":
    "Uma página de aviso legal (imprint)",
  "changelog.entries.legal-notice-imprint.body":
    "Está em Políticas, ligada a partir do rodapé, e indica quem opera a QueerPulse e como nos contactar.",
  "changelog.entries.messages-list-virtualization.title":
    "As conversas longas agora deslizam de forma suave, por maiores que fiquem",
  "changelog.entries.messages-list-virtualization.body":
    "Só as mensagens perto do que vês são desenhadas, por isso uma conversa com milhares delas desliza tão leve como uma nova.",
  "changelog.entries.live-mode-honesty-sweep.title":
    "Sem pessoas de exemplo, confirmações falsas ou botões sem saída",
  "changelog.entries.live-mode-honesty-sweep.body":
    "Páginas em protótipo dizem em breve em vez de gente inventada, formulários sem destino avisam, e os cookies ficam guardados.",
  "changelog.entries.frontend-reliability-hardening.title":
    "Menos rascunhos perdidos, estados de erro honestos e dispositivos partilhados mais seguros",
  "changelog.entries.frontend-reliability-hardening.body":
    "Sair de uma edição a meio avisa-te, os erros deixam-te tentar de novo, e guardados e rascunhos limpam-se ao terminar sessão.",
  "changelog.entries.screen-help-signs.title":
    "Ajuda “Sobre este ecrã” em cada funcionalidade",
  "changelog.entries.screen-help-signs.body":
    "Um pequeno botão de informação ao lado do título abre um cartão curto sobre para que serve o ecrã e como o usar.",
  "changelog.entries.performance-cost-hardening.title":
    "Pesquisa mais rápida, uploads mais leves e páginas movimentadas mais estáveis",
  "changelog.entries.performance-cost-hardening.body":
    "A pesquisa usa índices de texto, as fotos encolhem antes do envio, e listas grandes carregam por páginas com carregar mais.",
  "changelog.entries.accessibility-i18n-pwa-hardening.title":
    "Acessibilidade, tradução e melhorias offline",
  "changelog.entries.accessibility-i18n-pwa-hardening.body":
    "Leitores de ecrã ouvem cada etiqueta de campo, links partilhados ganham pré-visualização, e ficar offline dá uma página real.",
  "changelog.entries.launch-hardening-p1.title":
    "Reforço de segurança, honestidade e fiabilidade",
  "changelog.entries.launch-hardening-p1.body":
    "Bloquear trava mensagens, presença, escrita e notificações e esconde o teu perfil; alterações num evento atualizam logo.",
  "changelog.entries.remove-listings-from-moderation.title":
    "Moderadores podem remover listagens do diretório",
  "changelog.entries.remove-listings-from-moderation.body":
    "A ação Remover na fila de revisão elimina uma submissão de spam ou duplicada e retira uma listagem ativa do diretório.",

  "changelog.entries.sent-invites-status-filter.title":
    "Filtra por estado os convites que enviaste",
  "changelog.entries.sent-invites-status-filter.body":
    "Os separadores Todos, Pendentes, Aceites e Expirados têm contagem, e cada convite mostra a hora exata de envio e expiração.",

  "changelog.entries.onboarding-one-time-guard.title":
    "Concluir a introdução agora fica guardado",
  "changelog.entries.onboarding-one-time-guard.body":
    "Registamos quando concluis as boas-vindas e, se voltares a cair nelas, vais para o teu feed, sem substituir as tuas escolhas.",

  "changelog.entries.trust-network-replay-by-joins.title":
    "A repetição da rede de confiança segue as pessoas",
  "changelog.entries.trust-network-replay-by-joins.body":
    "A Repetição avança pelos momentos de cada voto de confiança, com tempo igual para cada um, e mostra como a comunidade cresceu.",
  "changelog.entries.trust-network-invite-vs-vouch.title":
    "Vê quem foi convidado e quem recebeu um voto de confiança depois",
  "changelog.entries.trust-network-invite-vs-vouch.body":
    "As linhas de convite na rede de confiança do painel ganham uma cor própria, com legenda e etiquetas ao passar o rato.",
  "changelog.entries.chef-mixologist-therapist-personas.title":
    "Três novos tipos de persona: cozinha, coquetelaria e terapia",
  "changelog.entries.chef-mixologist-therapist-personas.body":
    "Cria um subperfil de cozinha, coquetelaria ou terapia, cada um com o seu modelo inicial e filtro no diretório.",
  "changelog.entries.connections-card-polish.title":
    "Cartões de conexão mais arrumados",
  "changelog.entries.connections-card-polish.body":
    "A linha de pessoas em comum aparece corretamente, e a data de Conexão mostra o dia e a hora ao minuto.",
  "changelog.entries.lightbox-focus-a11y.title":
    "Gestão de foco mais limpa no visualizador de fotos",
  "changelog.entries.lightbox-focus-a11y.body":
    "O foco deixa de prender na camada invisível de fechar atrás da foto, e leitores de ecrã e teclado continuam a funcionar.",
  "changelog.entries.directory-detail-polish.title":
    "Uma página de espaço redesenhada e mais rigorosa",
  "changelog.entries.directory-detail-polish.body":
    "Detalhes principais numa linha, galeria compacta, ações ao lado do nome, e o Aberto usa o relógio do próprio espaço.",
  "changelog.entries.review-author-avatars.title":
    "Vê quem deixou uma avaliação",
  "changelog.entries.review-author-avatars.body":
    "As avaliações mostram a foto de quem escreveu e o nome liga ao perfil; as de quem não é membro ficam iguais, sem ligação.",
  "changelog.entries.verification-in-context.title":
    "A verificação passa a estar onde estás a explorar",
  "changelog.entries.verification-in-context.body":
    "O diretório tem uma explicação curta, e cada espaço verificado traz uma linha discreta que remete para os critérios.",
  "changelog.entries.safe-spaces-in-directory.title":
    "Espaços seguros verificados, agora dentro do diretório",
  "changelog.entries.safe-spaces-in-directory.body":
    "O emblema aparece nos cartões, um filtro de Espaços seguros verificados reduz a lista, e os verificados aparecem primeiro.",

  "changelog.entries.magazine-desk-polish-sweep.title":
    "Afinações na redação da revista",
  "changelog.entries.magazine-desk-polish-sweep.body":
    "Os títulos ficam consistentes no modo escuro, o deck ligado edita-se da redação, e quem escreve controla a assinatura.",

  "changelog.entries.magazine-piece-messaging.title":
    "Pessoas editoras e quem escreve já podem trocar mensagens diretamente na peça",
  "changelog.entries.magazine-piece-messaging.body":
    "Perguntas e insistências ficam ao lado do trabalho, na própria peça, e os dois lados veem a conversa toda.",

  "changelog.entries.live-press-kit-real-data.title":
    "O kit de imprensa passa a mostrar cobertura, contactos e números reais",
  "changelog.entries.live-press-kit-real-data.body":
    "A cobertura e os contactos vêm do que a equipa publica, os números da plataforma, e as secções vazias ficam escondidas.",
  "changelog.entries.communities-and-home-merged.title":
    "Comunidades, tudo num só lugar",
  "changelog.entries.communities-and-home-merged.body":
    "O teu hub e Descobrir partilham a página /communities com um interruptor; abre no teu hub quando já pertences a alguma.",

  "changelog.entries.silent-session-recovery.title":
    "Sem o aviso de “sessão expirada” quando voltas",
  "changelog.entries.silent-session-recovery.body":
    "Uma sessão restaurável volta em silêncio e retomas onde estavas; só te avisamos quando tiveres mesmo de entrar de novo.",

  "changelog.entries.session-refresh-csrf-race.title":
    "Renovação de sessão mais suave quando o acesso expira",
  "changelog.entries.session-refresh-csrf-race.body":
    "Corrigimos uma condição de corrida na renovação da sessão: renova à primeira, sem aviso de expiração nem pedidos a mais.",

  "changelog.entries.directory-category-unify.title":
    "Categorias do diretório coerentes em todo o lado",
  "changelog.entries.directory-category-unify.body":
    "Um espaço novo mostra o pin da cor certa e a mesma categoria no cartão e no filtro, e a vida noturna já é uma escolha.",

  "changelog.entries.messages-badge-count.title":
    "Um contador de mensagens por ler mais rápido e certo",
  "changelog.entries.messages-badge-count.body":
    "O contador mantém-se certo em todas as páginas sem carregar a caixa de entrada em segundo plano, e atualiza-se em tempo real.",

  "changelog.entries.notifications-coverage.title":
    "Notificações para o que andava a passar despercebido",
  "changelog.entries.notifications-coverage.body":
    "O sino cobre RSVPs, respostas, pedidos de entrada, candidaturas, avaliações, convites aceites e denúncias resolvidas.",

  "changelog.entries.gathering-create-fix.title":
    "Criar um evento volta a funcionar, e leva-te ao teu evento",
  "changelog.entries.gathering-create-fix.body":
    "O sucesso só aparece depois de publicar, Ver o teu evento abre o evento real, e o assistente exige um início no futuro.",
  "changelog.entries.directory-collapsible-filters.title":
    "Filtros mais arrumados no diretório de espaços",
  "changelog.entries.directory-collapsible-filters.body":
    "Os refinamentos de espaços seguros e ambiente ficam atrás de um botão Refinar com contagem, e a gaveta fica como a deixaste.",
  "changelog.entries.members-collapsible-filters.title":
    "Filtros recolhíveis no diretório de membros",
  "changelog.entries.members-collapsible-filters.body":
    "As secções mostram-se ou ocultam-se com um botão, as seleções ficam aplicadas enquanto ocultas, e a tua vista fica guardada.",
  "changelog.entries.activism-volunteer-merge.title":
    "Ativismo e Voluntariado são agora um só lugar",
  "changelog.entries.activism-volunteer-merge.body":
    "O voluntariado é a porta de entrada: oportunidades reais em Lisboa por causa ou compromisso; /activism continua a funcionar.",
  "changelog.entries.spaces-map-pins.title":
    "Os pinos do mapa mostram agora que tipo de espaço é cada lugar",
  "changelog.entries.spaces-map-pins.body":
    "Cada pin é uma gota colorida com o ícone da categoria; os filtros usam a mesma cor e ícone e servem de legenda.",
  "changelog.entries.creatives-subprofile.title":
    "A montra Criativa é agora um subperfil criativo",
  "changelog.entries.creatives-subprofile.body":
    "Arte, música ou outro trabalho criativo vive agora nos subperfis; o antigo link /magazine/creatives leva-te até lá.",
  "changelog.entries.moderation-takedowns.title":
    "Ocultar e remover da moderação passam mesmo a retirar o conteúdo",
  "changelog.entries.moderation-takedowns.body":
    "Os membros não veem o conteúdo oculto, a equipa continua a vê-lo; o removido mostra uma marca de removido por um moderador.",
  "changelog.entries.directory-photos-crisp.title":
    "As fotos de capa das fichas voltam a carregar nítidas",
  "changelog.entries.directory-photos-crisp.body":
    "Fotos de capa e a pré-visualização ao adicionar carregam em resolução total; o cabeçalho fica livre da navegação flutuante.",
  "changelog.entries.admin-role-management.title":
    "Os admins podem promover moderadores e admins a partir do painel",
  "changelog.entries.admin-role-management.body":
    "Concede ou remove papéis no detalhe de um membro; o último admin não pode ser removido, e cada alteração fica registada.",
  "changelog.entries.appeal-submission.title":
    "Já podes contestar uma decisão de moderação",
  "changelog.entries.appeal-submission.body":
    "Recorre de um aviso, suspensão ou banimento a partir do ecrã da conta; vai para um moderador que não tomou a decisão.",
  "changelog.entries.honest-report-failures.title":
    "As denúncias de segurança dizem-te a verdade quando não são enviadas",
  "changelog.entries.honest-report-failures.body":
    "Se uma denúncia ou sinalização não chegar até nós, vês um erro honesto e o texto fica no formulário para tentares de novo.",
  "changelog.entries.directory-filters-and-accurate-recognition.title":
    "Filtros de membros que filtram mesmo, e emblemas e vantagens honestos",
  "changelog.entries.directory-filters-and-accurate-recognition.body":
    "Filtros do diretório devolvem as pessoas certas, e Emblemas e Vantagens mostram estados reais de carregamento, vazio e erro.",
  "changelog.entries.navigation-resilience.title":
    "O voltar atrás guarda o teu lugar, e a app aguenta as atualizações",
  "changelog.entries.navigation-resilience.body":
    "Voltar devolve-te ao mesmo ponto de scroll da lista, e uma versão nova a meio da visita atualiza a app em silêncio.",
  "changelog.entries.search-page-launcher.title":
    "Salta para qualquer lado a partir da pesquisa",
  "changelog.entries.search-page-launcher.body":
    "Começa a escrever para saltar para Membros, Comunidades, Definições e mais; um separador Páginas reúne todos os destinos.",
  "changelog.entries.donate-honest-live.title":
    "As doações são honestas sobre o pré-lançamento",
  "changelog.entries.donate-honest-live.body":
    "Não pede dados do cartão enquanto os pagamentos seguros são preparados, di-lo com clareza, e mostra para onde vai o dinheiro.",
  "changelog.entries.gathering-manage-coming-soon.title":
    "O painel de anfitrião é uma pré-visualização honesta",
  "changelog.entries.gathering-manage-coming-soon.body":
    "O modo live mostra um em breve claro; explorar e confirmar presença estão ativos, e ferramentas de anfitrião abrem na demo.",
  "changelog.entries.search-member-avatars.title": "Vê quem está a procurar",
  "changelog.entries.search-member-avatars.body":
    "Os resultados de membros mostram a foto de perfil em vez de um ícone genérico, para reconheceres o rosto de relance.",
  "changelog.entries.search-real-topics.title":
    "A pesquisa mostra agora resultados reais",
  "changelog.entries.search-real-topics.body":
    "Os tópicos em destaque e as contagens vêm da própria plataforma, a par de pessoas, comunidades e eventos reais.",
  "changelog.entries.global-search.title": "Pesquisa em toda a QueerPulse",
  "changelog.entries.global-search.body":
    "Encontra pessoas, comunidades, eventos, tópicos do fórum e negócios de qualquer lugar, com Cmd+K ou a página de pesquisa.",
  "changelog.entries.studio-coming-soon.title":
    "O Studio é agora uma pré-visualização honesta",
  "changelog.entries.studio-coming-soon.body":
    "O Studio de música em cooperativa ainda está em construção, por isso o live mostra em breve; explora-o por inteiro na demo.",
  "changelog.entries.cinema-honest-live.title":
    "O Cinema é honesto sobre o que está ativo",
  "changelog.entries.cinema-honest-live.body":
    "Catálogo e reprodução são reais; coleções, perfis de realizadores e convites abertos dizem em breve no live e abrem na demo.",
  "changelog.entries.cinema-live-streaming.title":
    "O Cinema agora transmite filmes reais",
  "changelog.entries.cinema-live-streaming.body":
    "Explora o programa real, carrega em play para ver um filme, e da próxima vez retoma de onde paraste.",
  "changelog.entries.employer-reviews-live.title":
    "Avaliações de empregadores, a sério",
  "changelog.entries.employer-reviews-live.body":
    "Abre um empregador inclusivo real para ver o perfil completo e as avaliações, ou escreve a tua avaliação anónima.",
  "changelog.entries.block-mute-from-profile.title":
    "Bloqueia ou silencia diretamente a partir do perfil",
  "changelog.entries.block-mute-from-profile.body":
    "Um menu de segurança no cabeçalho silencia alguém de imediato ou bloqueia após confirmação, com a opção de denunciar.",
  "changelog.entries.event-push-reminders.title":
    "Escolhe quando chegam os teus lembretes de eventos",
  "changelog.entries.event-push-reminders.body":
    "Escolhe o lembrete uma hora, um dia ou uma semana antes, e ativa o push no telemóvel para te chegar onde estejas.",
  "changelog.entries.report-more-surfaces.title":
    "Denuncia tudo o que não te parecer certo",
  "changelog.entries.report-more-surfaces.body":
    "Um link discreto Denunciar em eventos, negócios, empresas, vagas e personas abre o mesmo fluxo confidencial.",
  "changelog.entries.profile-photo-pronouns.title":
    "A tua cara, as tuas palavras",
  "changelog.entries.profile-photo-pronouns.body":
    "Carrega uma foto em Editar Perfil com pré-visualização imediata, e escreve os teus pronomes ao lado das opções predefinidas.",
  "changelog.entries.mobile-form-keyboard.title":
    "Os formulários ficam acima do teclado no telemóvel",
  "changelog.entries.mobile-form-keyboard.body":
    "No iOS, os formulários sobem acima do teclado e o submeter fica visível; o ícone da app ganha atalhos de toque prolongado.",

  "changelog.entries.magazine-real-content.title":
    "A revista mostra sempre edições reais",
  "changelog.entries.magazine-real-content.body":
    "O arquivo e as páginas de autoria carregam edições reais, com estados próprios de carregamento e de erro enquanto chegam.",

  "changelog.entries.community-roadmap.title":
    "O roteiro é agora feito contigo",
  "changelog.entries.community-roadmap.body":
    "Vê o que foi lançado, está em construção ou planeado, vota no que te importa ou submete uma ideia; lemos todas as sugestões.",

  "changelog.entries.listing-photos.title": "Fotos na tua ficha de negócio",
  "changelog.entries.listing-photos.body":
    "Carrega as tuas fotos e pré-visualiza a tua ficha antes de publicar.",

  "changelog.entries.business-page-live.title":
    "As páginas de negócios ganham vida",
  "changelog.entries.business-page-live.body":
    "As fotos reais do espaço enchem uma galeria de ecrã inteiro, e o horário traz um estado Aberto agora ou Encerrado ao vivo.",

  "changelog.entries.business-actions.title": "Guarda, partilha e chega lá",
  "changelog.entries.business-actions.body":
    "Uma barra de ações dá direções, telefonar, partilhar ou guardar num toque; os guardados mostram quantos membros os guardaram.",

  "changelog.entries.business-reviews-trust.title":
    "Avaliações que funcionam nos dois sentidos",
  "changelog.entries.business-reviews-trust.body":
    "Os donos respondem às avaliações, cada página mostra as estrelas por trás da média, e podes denunciar ou sugerir correções.",

  "changelog.entries.business-discovery.title": "Orienta-te no diretório",
  "changelog.entries.business-discovery.body":
    "Locais parecidos por perto, os idiomas falados no espaço e um caminho de volta ao diretório; os eventos ligam à sua página.",

  "changelog.entries.directory-filters-upgrade.title":
    "O diretório de negócios ficou muito mais fácil de filtrar",
  "changelog.entries.directory-filters-upgrade.body":
    "A pesquisa olha para descrições e etiquetas, ordenas de A a Z ou por bairro, e os filtros ficam no link, pronto a partilhar.",
  "changelog.entries.public-profile-badge.title":
    'O "Ficar público" agora vive no teu perfil',
  "changelog.entries.public-profile-badge.body":
    "Um selo discreto ao lado do teu nome mostra como os perfis públicos se desbloqueiam e ativa o teu; só tu o vês.",

  "changelog.entries.here-for-hero.title":
    '"Aqui para" agora abre o teu perfil',
  "changelog.entries.here-for-hero.body":
    "O que procuras aparece agora no topo, ao lado do nome e da bio, e continua igualmente fácil de manter privado.",

  "changelog.entries.directory-view-switcher.title":
    "Uma troca Lista / Mapa mais clara",
  "changelog.entries.directory-view-switcher.body":
    "Lista e mapa são um único seletor com etiquetas e ícones ao lado da contagem de resultados, fácil de tocar no telemóvel.",

  "changelog.entries.profile-links-fix.title":
    "Links de perfil que se comportam",
  "changelog.entries.profile-links-fix.body":
    "Um handle do Instagram simples é agora aceite como link de perfil, e o campo mantém-se no sítio quando surge uma dica.",

  "changelog.entries.subprofiles-showcase.title":
    'Um "Também a trabalhar como" mais rico',
  "changelog.entries.subprofiles-showcase.body":
    "Os cartões de persona mostram trabalho em destaque, links, disponibilidade, seguidores e endossos; edita as tuas na vitrine.",

  "changelog.entries.real-directory-map.title":
    "Um mapa a sério em cada página do diretório",
  "changelog.entries.real-directory-map.body":
    "Abre um negócio ou espaço e a localização aparece no mapa interativo de Lisboa, marcada no ponto onde o dono a colocou.",

  "changelog.entries.reply-threads.title":
    "Responde a qualquer comentário no fórum",
  "changelog.entries.reply-threads.body":
    "A tua resposta fica aninhada sob o comentário, e as conversas profundas recolhem numa linha que tocas para expandir.",

  "changelog.entries.copy-subprofile.title": "Duplica um perfil já existente",
  "changelog.entries.copy-subprofile.body":
    "A criar um subperfil novo? Duplica um que já tenhas, tudo ou só o conteúdo, e ajusta a partir daí.",

  "changelog.entries.smoother-chat.title": "Chat mais suave e reativo",
  "changelog.entries.smoother-chat.body":
    "Escrever mantém a conversa estável, deslizar para responder acompanha o teu dedo, e as mensagens novas assentam sozinhas.",

  "changelog.entries.invite-state-page.title": "Página de convite mais clara",
  "changelog.entries.invite-state-page.body":
    "Uma ligação de convite inválida mostra o convite, quem te deu um voto de confiança, porque deixou de funcionar e o passo certo a seguir.",

  "changelog.entries.chat-shortcuts.title": "Atalhos de menção no chat",
  "changelog.entries.chat-shortcuts.body":
    "Um botão de ajuda no compositor lista todos os atalhos de menção, do @ ao t/; toca num e ele entra logo na tua mensagem.",

  "changelog.entries.events-hub.title": "Uma casa só para os eventos",
  "changelog.entries.events-hub.body":
    "Eventos e Calendário são um único Events Hub com Destaques, Explorar e calendário completo, e fotos reais.",

  "changelog.entries.gifs-in-chat.title": "Envia GIFs no chat",
  "changelog.entries.gifs-in-chat.body":
    "Um botão de GIF no compositor deixa-te procurar ou ver o que está em tendência e enviar um, com filtro de conteúdo seguro.",

  "changelog.entries.privacy-and-speed.title":
    "Mais privacidade e uma app mais ágil",
  "changelog.entries.privacy-and-speed.body":
    "Personas privadas ficam privadas, quem bloqueaste sai do diretório de colegas de casa, e editar mensagens aplica-se logo.",

  "changelog.entries.leaner-prerendering.title":
    "Compilações do site mais leves e rápidas",
  "changelog.entries.leaner-prerendering.body":
    "Só a página pública essencial é pré-gerada para os motores de busca; todas continuam a ser encontradas pelo mapa do site.",

  "changelog.entries.admin-governance-real-data.title":
    "Painéis de governança agora com dados reais",
  "changelog.entries.admin-governance-real-data.body":
    "Valores financeiros, gráfico trimestral, registo de decisões e histórico de moderação leem agora dados reais da plataforma.",

  "changelog.entries.sign-in-fix.title": "Iniciar sessão volta a funcionar",
  "changelog.entries.sign-in-fix.body":
    "Uma incompatibilidade entre app e servidor impedia o início de sessão; entrar, sair e manter a sessão voltam a funcionar.",
  "changelog.entries.accessibility-mobile-polish.title":
    "Mais fácil de tocar, mais fácil de navegar",
  "changelog.entries.accessibility-mobile-polish.body":
    "Botões pequenos com áreas de toque maiores, ações de hover alcançáveis pelo teclado, e formulários preenchem nome e email.",
  "changelog.entries.platform-hardening.title": "Reforços nos bastidores",
  "changelog.entries.platform-hardening.body":
    "A API é versionada com documentação publicada, as listas longas ficam limitadas e as denúncias ganham proteção contra spam.",
  "changelog.entries.composer-reaction-polish.title":
    "Caixa de mensagem mais ampla e reações mais arrumadas",
  "changelog.entries.composer-reaction-polish.body":
    "A caixa ocupa toda a largura do compositor e cresce à medida que escreves; tocar num emoji já usado remove a tua reação.",
  "changelog.entries.chat-mentions.title": "Menciona pessoas e lugares no chat",
  "changelog.entries.chat-mentions.body":
    "Escreve @ para um membro, ou c/ b/ e/ t/ # para comunidade, negócio, evento, tópico ou tema, e escolhe uma sugestão.",
  "changelog.entries.group-chats.title": "Conversas de grupo",
  "changelog.entries.group-chats.body":
    "Cria e nomeia um grupo; os administradores gerem membros, os recibos mostram quem leu e uma bolha mostra quem escreve.",
  "changelog.entries.message-search.title": "Procura nas tuas mensagens",
  "changelog.entries.message-search.body":
    "Pesquisa em todas as conversas por aquela morada, aquela data ou aquilo que alguém disse, e salta diretamente para lá.",
  "changelog.entries.link-previews.title": "As ligações abrem-se",
  "changelog.entries.link-previews.body":
    "Uma ligação partilhada abre-se num cartão com título e imagem, para as pessoas verem para onde vai antes de tocar.",
  "changelog.entries.forward-pin-star.title": "Reencaminha, fixa e marca",
  "changelog.entries.forward-pin-star.body":
    "Passa uma mensagem para outra conversa, fixa as que um grupo revisita e marca com estrela as que queres reencontrar.",
  "changelog.entries.safe-space-view-page.title":
    "Pré-visualiza espaços seguros antes de verificar",
  "changelog.entries.safe-space-view-page.body":
    "Cada listagem na revisão de Espaços seguros tem um botão Ver página que abre a página pública num novo separador.",
  "changelog.entries.swipe-members-highlight.title":
    "Desliza pelos membros em destaque",
  "changelog.entries.swipe-members-highlight.body":
    "O cartão de membro em destaque na página inicial acompanha o teu dedo; desliza para o lado e encaixa no membro seguinte.",
  "changelog.entries.mention-names.title": "As menções mostram nomes reais",
  "changelog.entries.mention-names.body":
    "Uma menção aparece com o nome por extenso no chat, no fórum e nas comunidades; o cursor mostra o identificador.",
  "changelog.entries.forward-to-groups.title":
    "Reencaminha mensagens para os teus grupos",
  "changelog.entries.forward-to-groups.body":
    "Mantém premida qualquer mensagem, escolhe Reencaminhar e seleciona qualquer conversa de grupo de que fazes parte.",
  "changelog.entries.read-receipts.title": "Recibos de entrega e de leitura",
  "changelog.entries.read-receipts.body":
    "Os vistos mostram enviada, entregue no telemóvel e lida, para saberes onde a tua mensagem chegou.",
  "changelog.entries.message-gestures.title":
    "Desliza para responder, toca para reagir",
  "changelog.entries.message-gestures.body":
    "Desliza uma mensagem para o lado para lhe responder e toca duas vezes para reagir.",
  "changelog.entries.message-drafts.title": "Os teus rascunhos esperam por ti",
  "changelog.entries.message-drafts.body":
    "Uma mensagem que não enviaste fica guardada nessa conversa até voltares.",
  "changelog.entries.offline-outbox.title": "Envios que não se perdem",
  "changelog.entries.offline-outbox.body":
    "Envia sem rede e a mensagem fica em fila, a sair assim que voltares a ter ligação.",
  "changelog.entries.typing-indicator.title":
    "Bolha de escrita e cuidado com o leitor de ecrã",
  "changelog.entries.typing-indicator.body":
    "Uma bolha suave mostra quando a outra pessoa escreve, e a conversa fica mais fácil de acompanhar com leitor de ecrã.",
  "changelog.entries.moderation-actions.title":
    "Cada denúncia recebe uma decisão real",
  "changelog.entries.moderation-actions.body":
    "Uma denúncia oferece ocultar, avisar, restringir, remover e mais, cada uma com motivo que a pessoa lê; a fila conta bem.",
  "changelog.entries.listing-preview-and-ask.title":
    "Pré-visualiza um anúncio, faz uma pergunta",
  "changelog.entries.listing-preview-and-ask.body":
    "A moderação vê um negócio submetido tal como ficará publicado e envia uma pergunta a quem o submeteu por mensagem direta.",
  "changelog.entries.business-map-pin.title": "Coloca o teu negócio no mapa",
  "changelog.entries.business-map-pin.body":
    "Cola uma ligação do Google Maps ao listar um negócio para marcar o ponto; os anúncios ativos chegam ao mapa após moderação.",
  "changelog.entries.profile-editing.title": "Edita o teu perfil no lugar",
  "changelog.entries.profile-editing.body":
    "Edita o teu quadro, competências e grupos diretamente no perfil, com um aviso antes de saíres com alterações por guardar.",
  "changelog.entries.profile-communities-save.title":
    "Comunidades em destaque que ficam",
  "changelog.entries.profile-communities-save.body":
    "As comunidades fixadas ficam guardadas entre sessões e dispositivos, e quem visita vê-as com a tua função em cada uma.",
  "changelog.entries.mention-types.title": "Mais formas de mencionar",
  "changelog.entries.mention-types.body":
    "As menções chegam também a tópicos, negócios, eventos e discussões, e quem os gere é notificado quando é referido.",
  "changelog.entries.clear-errors.title": "Mensagens de erro mais claras",
  "changelog.entries.clear-errors.body":
    "Quando algo não pode ser guardado, a mensagem diz exatamente o que correu mal e o que corrigir.",
  "changelog.entries.messaging-reactions.title":
    "Reações a mensagens mais fluidas",
  "changelog.entries.messaging-reactions.body":
    "As reações aparecem de imediato para todos na conversa, e as tuas mensagens mantêm a posição quando reages.",
  "changelog.entries.event-photos.title": "Galerias de fotos de eventos",
  "changelog.entries.event-photos.body":
    "Quem organiza e quem participou pode partilhar fotos num evento, visíveis apenas para quem lá esteve.",
  "changelog.entries.mentions.title": "Menciona pessoas e comunidades",
  "changelog.entries.mentions.body":
    "Escreve @ para etiquetar um membro ou c/ para ligar uma comunidade nas respostas; quem mencionas recebe uma notificação.",
  "changelog.entries.push-notifications.title":
    "Notificações push para mensagens",
  "changelog.entries.push-notifications.body":
    "Ativa uma notificação no telemóvel quando chega uma mensagem direta enquanto estás ausente; desativado por predefinição.",
  "changelog.entries.delete-conversation.title": "Apagar uma conversa",
  "changelog.entries.delete-conversation.body":
    "Limpa uma conversa da tua caixa de entrada enquanto a outra pessoa mantém a cópia dela.",
  "changelog.entries.profile-communities.title": "Destaca as tuas comunidades",
  "changelog.entries.profile-communities.body":
    "Fixa no teu perfil as comunidades que geres ou de que fazes parte, cada uma com um crachá de função.",
  "changelog.entries.subprofiles-upgrade.title": "Subperfis mais ricos",
  "changelog.entries.subprofiles-upgrade.body":
    "Os subperfis ganham presença e multimédia, pré-visualização ao partilhar e exportação por código QR e vCard.",
  "changelog.entries.messaging-upgrades.title": "Melhorias nas mensagens",
  "changelog.entries.messaging-upgrades.body":
    "Toca longamente numa mensagem para ver ações, edita-a ou responde-lhe, e lê um fio de conversa mais limpo.",
  "changelog.entries.housing.title":
    "Diretórios de habitação e colegas de casa",
  "changelog.entries.housing.body":
    "Anúncios só para membros de habitação, colegas de casa e senhorios amigáveis, cada um com pontuação de compatibilidade.",
  "changelog.entries.routing-cleanup.title": "Limpeza de rotas e caminhos",
  "changelog.entries.routing-cleanup.body":
    "Os caminhos públicos em conflito e os casos extremos de rotas em toda a aplicação ficaram resolvidos.",
  "changelog.entries.maps.title": "Mapas interativos",
  "changelog.entries.maps.body":
    "Explora o diretório local e os espaços num mapa interativo.",
  "changelog.entries.genesis.title": "Fluxo de arranque do fundador",
  "changelog.entries.genesis.body":
    "Um fluxo Genesis único configura o primeiro administrador quando a plataforma é iniciada.",
  "changelog.entries.pwa-mobile.title": "Instalar como aplicação",
  "changelog.entries.pwa-mobile.body":
    "Instala-a como aplicação web progressiva, com interface móvel de aspeto nativo, melhores ícones e metadados de pesquisa.",
  "changelog.entries.deploy-stability.title":
    "Estabilização de implementação e compilação",
  "changelog.entries.deploy-stability.body":
    "Uma série de correções de implementação, compilação e pré-renderização para a app ser publicada de forma fiável.",
  "changelog.entries.performance-staff.title": "Desempenho e crachás de equipa",
  "changelog.entries.performance-staff.body":
    "As páginas carregam mais depressa, há mais rotas de administração e as contas oficiais têm um crachá de equipa QueerPulse.",
  "changelog.entries.accessibility.title":
    "Acessibilidade e refinamento da interface",
  "changelog.entries.accessibility.body":
    "Correções de acessibilidade e uma ronda de melhorias de interface em toda a aplicação.",
  "changelog.entries.i18n-complete.title": "Tradução completa para português",
  "changelog.entries.i18n-complete.body":
    "Toda a interface está disponível em inglês e português, alternável a partir da navegação.",
  "changelog.entries.subprofiles.title": "Subperfis",
  "changelog.entries.subprofiles.body":
    "Cria várias presenças públicas numa só conta: para a tua arte, o teu negócio ou um projeto.",
  "changelog.entries.live-backend.title": "Backend em produção",
  "changelog.entries.live-backend.body":
    "A app corre no seu backend real com perfis editáveis, e o modo de demonstração autónomo continua disponível a par dele.",
  "changelog.entries.landing.title": "Nova página inicial",
  "changelog.entries.landing.body":
    "Uma página inicial redesenhada, com uma ronda de refatorações do site de marketing.",
  "changelog.entries.studio-cinema.title": "Cinema e Estúdio",
  "changelog.entries.studio-cinema.body":
    "As páginas de direitos do Cinema e as páginas de produção do Estúdio juntaram-se à plataforma.",
  "changelog.entries.tickets.title": "Eventos com bilhete",
  "changelog.entries.tickets.body":
    "Paga bilhetes de eventos diretamente na plataforma, com base em dados reais dos eventos.",
  "changelog.entries.business-directory.title": "Diretório de negócios locais",
  "changelog.entries.business-directory.body":
    "Um diretório de negócios locais amigáveis, com um fluxo para os proprietários acrescentarem o seu.",
  "changelog.entries.invite-flow.title": "Fluxo de convites",
  "changelog.entries.invite-flow.body":
    "A inscrição funciona por convite, com uma integração renovada a acompanhar.",
  "changelog.entries.moderation-trust.title": "Moderação e rede de confiança",
  "changelog.entries.moderation-trust.body":
    "Ferramentas de moderação, gestão de eventos, ferramentas de administração e um grafo de confiança que liga os membros.",
  "changelog.entries.communities-forum.title": "Comunidades e fórum",
  "changelog.entries.communities-forum.body":
    "As comunidades geridas por membros e um fórum de discussão de formato longo foram lançados em conjunto.",
  "changelog.entries.onboarding.title": "Integração de membros",
  "changelog.entries.onboarding.body":
    "Um fluxo de integração guiado para novos membros, com um início de sessão mais suave.",
  "changelog.entries.launch.title": "Lançamento da QueerPulse",
  "changelog.entries.launch.body":
    "O primeiro lançamento: a meganavegação da comunidade e o conjunto principal de páginas entraram em funcionamento.",
  "changelog.empty.title": "Ainda nada registado com este filtro",
  "changelog.empty.description":
    "Ainda não houve alterações deste tipo. Limpa o filtro para ver o histórico completo.",
  "changelog.empty.clearCta": "Limpar filtros",

  // ── Roteiro — chrome da página. Os itens enviados/em construção/
  //    planeados, as ideias mais votadas e as contagens de votos são o
  //    backlog em direto — ficam em inglês; ver o relatório da varredura.
  "roadmap.meta.title": "O roteiro da QueerPulse: lançado, em curso, planeado",
  "roadmap.meta.description":
    "Vê o que a QueerPulse já lançou, o que uma pequena equipa em Lisboa está a construir agora e o que está planeado a seguir, e como submeter ideias e votar nelas.",
  "roadmap.hero.eyebrow": "O que estamos a construir",
  "roadmap.hero.title": "O <em>roteiro</em>",
  "roadmap.hero.sub":
    "A QueerPulse é feita por uma pequena equipa em Lisboa. Aqui fica o que estamos a fazer, o que já lançámos e aquilo em que podes votar a seguir.",
  "roadmap.hero.stat.shipped_one": "lançada este ano",
  "roadmap.hero.stat.shipped_other": "lançadas este ano",
  "roadmap.hero.stat.building_one": "em curso",
  "roadmap.hero.stat.building_other": "em curso",
  "roadmap.hero.stat.planned_one": "planeada",
  "roadmap.hero.stat.planned_other": "planeadas",
  "roadmap.col.done": "Feito",
  "roadmap.col.buildingNow": "Em construção",
  "roadmap.col.planned": "Planeado",
  "roadmap.card.memberRequested": "Pedido pela comunidade",
  "roadmap.card.progressAria": "Progresso de {name}",
  "roadmap.card.mostWanted": "Mais pedido",
  "roadmap.card.votesSuffix": "votos",
  "roadmap.card.committed": "Confirmado",
  "roadmap.card.slipNote": "Passou de {from} para {to}: {reason}",
  "roadmap.card.plannedFeatures": "Funcionalidades planeadas",
  "roadmap.shape.title": "Tens uma <em>ideia?</em>",
  "roadmap.shape.sub":
    "Lemos todas as sugestões. As ideias mais votadas sobem no roteiro.",
  "roadmap.submitIdea.title": "Submeter uma ideia",
  "roadmap.submitIdea.ariaLabel": "A tua ideia",
  "roadmap.submitIdea.placeholder":
    "O que tornaria a QueerPulse melhor para ti?",
  "roadmap.submitIdea.cta": "Submeter ideia",
  "roadmap.submitIdea.toast.empty": "Escreve primeiro algumas palavras",
  "roadmap.submitIdea.toast.submitted":
    "Agradecemos. Enviámos à equipa para revisão",
  "roadmap.submitIdea.toast.error":
    "Não foi possível submeter a tua ideia. Tenta de novo",
  "roadmap.submitIdea.toast.errorTitle": "Não conseguimos enviar a tua ideia",
  "roadmap.submitIdea.cause.rateLimited":
    "Enviaste algumas ideias no último minuto. Espera um minuto e envia a seguinte.",
  "roadmap.topIdeas.title": "Ideias mais pedidas",
  "roadmap.topIdeas.voted": "Votado",
  "roadmap.topIdeas.vote": "Votar",
  "roadmap.topIdeas.toast.voted": "Voto registado",
  "roadmap.topIdeas.toast.unvoted": "Voto removido",
  "roadmap.howWeDecide.title": "Como <em>decidimos</em>",
  "roadmap.howWeDecide.memberVotes.title": "Votos da comunidade",
  "roadmap.howWeDecide.memberVotes.desc":
    "As funcionalidades em que votas sobem ao topo. Revemos isto todas as semanas.",
  "roadmap.howWeDecide.safetyFirst.title": "Segurança em primeiro lugar",
  "roadmap.howWeDecide.safetyFirst.desc":
    "Analisamos cada funcionalidade a pensar em como poderia ser mal usada numa comunidade como esta.",
  "roadmap.howWeDecide.smallTeam.title": "Equipa pequena, ritmo cuidado",
  "roadmap.howWeDecide.smallTeam.desc":
    "Somos duas pessoas de engenharia e uma de design. Preferimos construir devagar e acertar.",
  "roadmap.someday.title": "Um dia, <em>sinceramente</em>",
  "roadmap.someday.sub":
    "Aqui não há datas, porque uma data seria uma promessa que ainda não podemos cumprir. Continua tudo no nosso radar: vota para ajudar uma ideia a subir.",
  "roadmap.notBuilding.title": "O que não vamos construir, e <em>porquê</em>",
  "roadmap.notBuilding.sub":
    "A lista que a maioria das plataformas esconde. Quando dizemos que não, explicamos porquê.",
  "roadmap.notBuilding.votesAsked_one": "{count} pessoa tinha pedido",
  "roadmap.notBuilding.votesAsked_other": "{count} pessoas tinham pedido",
  "roadmap.notBuilding.reason.scope.label": "Fora do que estamos a construir",
  "roadmap.notBuilding.reason.unsafe.label":
    "Não conseguimos construir isto com segurança",
  "roadmap.notBuilding.reason.capacity.label":
    "Sinceramente, não temos capacidade",
  "roadmap.notBuilding.reason.exists.label": "Já existe noutro lugar",
  "roadmap.notBuilding.reason.harm.label": "O risco supera o valor",
  "roadmap.subpageIndex.title": "Já lançado",
  "roadmap.subpageIndex.changelog.label": "Registo de alterações",
  "roadmap.subpageIndex.changelog.blurb":
    "Cada versão, com data: tudo o que lançámos até agora.",

  // ── Arquivo de Imprensa — chrome da página. Títulos/fontes/autores da
  //    cobertura são peças de imprensa de terceiros reais (palavras de
  //    outras pessoas) e ficam em inglês, o mesmo precedente da secção de
  //    cobertura do Press Kit.
  "pressArchive.hero.backLabel": "Kit de imprensa",
  "pressArchive.meta.title":
    "Arquivo de imprensa da QueerPulse: tudo o que já escreveram sobre nós",
  "pressArchive.meta.description":
    "Cobertura da QueerPulse em publicações de terceiros, indexada por ano, incluindo as críticas das quais discordámos.",
  "pressArchive.hero.eyebrow": "Arquivo de cobertura · desde 2024",
  "pressArchive.hero.title": "Tudo o que já escreveram <em>sobre nós.</em>",
  "pressArchive.hero.sub":
    "Peças sobre a QueerPulse em publicações de terceiros, indexadas por ano. <em>Inclui críticas das quais discordámos.</em>",
  "pressArchive.stats.allTime": "Peças no total",
  "pressArchive.stats.languages": "Idiomas",
  "pressArchive.stats.thisYear": "Este ano",
  "pressArchive.search.placeholder": "Pesquisa por título, fonte ou autoria",
  "pressArchive.chip.all": "Todas · {count}",
  "pressArchive.chip.features": "Reportagens · {count}",
  "pressArchive.chip.interviews": "Entrevistas · {count}",
  "pressArchive.chip.news": "Notícias · {count}",
  "pressArchive.chip.critiques": "Críticas · {count}",
  "pressArchive.pinBadge": "Destaque",
  "pressArchive.toast.opening": "A abrir em {source}…",
  "pressArchive.loadingMore": "A carregar peças mais antigas…",
  "pressArchive.loadMoreCta": "Carregar cobertura mais antiga",
  "pressArchive.endOfArchive": "É este o arquivo completo, de 2022 até hoje.",
  "pressArchive.noResults": "Ainda não há cobertura com esses filtros.",
  "pressArchive.live.title": "O arquivo de imprensa está a ser reunido",
  "pressArchive.live.body":
    "Estamos a reunir a cobertura como deve ser antes de a publicarmos aqui. A preparar um artigo? Fala com a equipa através do kit de imprensa.",

  // ── Voluntariado — chrome da página. Nomes/funções/descrições/competências
  //    das organizações vêm da API de oportunidades em direto (ou do seu
  //    mock de demonstração) — ficam em inglês; o adaptador compõe alguns
  //    fragmentos de chrome (etiqueta de compromisso, etiquetas de
  //    estatística/vagas, frase de confirmação) que também têm chave aqui
  //    para o modo em direto traduzir tal como a demonstração.
  "volunteer.meta.title": "Voluntariado na QueerPulse: escolhe causa e tempo",
  "volunteer.meta.description":
    "Explora oportunidades de voluntariado na QueerPulse por causa (direitos, saúde, juventude, habitação, artes) e por tempo disponível, ou publica uma para a tua organização.",
  "volunteer.filter.all": "Todas as oportunidades",
  "volunteer.filter.low": "Compromisso baixo",
  "volunteer.filter.medium": "Compromisso médio",
  "volunteer.filter.commitmentGroup": "Filtrar por compromisso",
  "volunteer.filter.causeGroup": "Filtrar por causa",
  "volunteer.filter.commitmentTitle": "Tempo que podes dar",
  "volunteer.filter.causeTitle": "Causa",
  "volunteer.filter.anyCommitment": "Qualquer disponibilidade",
  "volunteer.filter.anyCause": "Qualquer causa",
  "volunteer.filter.withCount_one": "{label}, {count} oportunidade",
  "volunteer.filter.withCount_other": "{label}, {count} oportunidades",
  "volunteer.resultCount_one": "{count} oportunidade",
  "volunteer.resultCount_other": "{count} oportunidades",
  "volunteer.filtersSheetLabel": "Filtrar oportunidades",
  "volunteer.showResultsCta_one": "Ver {count} oportunidade",
  "volunteer.showResultsCta_other": "Ver {count} oportunidades",
  "volunteer.loadMoreError": "Não conseguimos carregar mais oportunidades.",
  // A taxonomia de causas do voluntariado, um conjunto de chaves partilhado
  // pelos filtros do quadro, pelo seletor do formulário e pela etiqueta do
  // cartão. Substituiu dois conjuntos paralelos ("volunteer.filter.*" e
  // "postOpportunity.cause.*") que guardavam as mesmas cinco frases duas vezes.
  "cause.rights": "Direitos LGBTQ+",
  "cause.health": "Saúde e bem-estar",
  "cause.youth": "Juventude",
  "cause.housing": "Habitação",
  "cause.arts": "Artes e cultura",
  "cause.transCare": "Cuidados trans e de género",
  "cause.elders": "Pessoas mais velhas",
  "cause.mentalHealth": "Saúde mental e apoio entre pares",
  "cause.migration": "Migração e asilo",
  "cause.education": "Educação e formação",
  "cause.sport": "Desporto e movimento",
  "cause.communityEvents": "Eventos comunitários",
  "cause.fundraising": "Angariação e apoio administrativo",
  "volunteer.hero.eyebrow": "Voluntariado",
  "volunteer.hero.title": "Dá o teu tempo à <em>comunidade</em> à tua volta.",
  "volunteer.hero.sub":
    "Não precisas de ser ativista. Precisas de duas horas livres e vontade de aparecer. Aqui em baixo há organizações de Lisboa que procuram mesmo pessoas como tu.",
  "volunteer.hero.note":
    "As oportunidades são publicadas por quem as organiza. Se alguma te parecer estranha, denuncia-a",
  "volunteer.hero.postCta": "Publicar uma oportunidade",
  "volunteer.guide.eyebrow": "Primeiros passos no ativismo?",
  "volunteer.guide.title": "Queres fazer <em>mais</em> do que um turno?",
  "volunteer.guide.body":
    "O nosso guia para organizar melhor leva-te desde a primeira vez que apareces até trazeres uma competência. Não precisas de experiência.",
  "volunteer.guide.cta": "Ler o guia de ativismo",
  "volunteer.empty.noneTitle": "Ainda não há oportunidades publicadas",
  "volunteer.empty.noneDescription":
    "Ainda nenhuma organização publicou vagas aqui. Se a tua precisa de mãos, lança tu o primeiro apelo.",
  "volunteer.empty.noneCta": "Publicar uma oportunidade",
  "volunteer.empty.filteredTitle":
    "Ainda não há oportunidades com estes filtros",
  "volunteer.empty.filteredDescription":
    "Tenta alargar a pesquisa. Há muitas formas de dar o teu tempo, e há sempre vagas novas a surgir.",
  "volunteer.empty.clearCta": "Limpar filtros",
  "volunteer.card.commitLow": "Compromisso baixo",
  "volunteer.card.commitMedium": "Compromisso médio",
  "volunteer.card.seeRole": "Ver a vaga",
  "volunteer.loadingMore": "A carregar mais oportunidades…",
  "volunteer.loadMoreCta": "Carregar mais oportunidades",
  "volunteer.outro.title": "Queres envolver-te <em>mais a fundo?</em>",
  "volunteer.outro.sub":
    "Encontra quem já está a trabalhar nas causas que te importam.",
  "volunteer.outro.cta": "Conhece quem faz a mudança",
  "volunteer.signups.title": "Quem já se inscreveu",
  "volunteer.signups.loading": "A carregar inscrições…",
  "volunteer.signups.empty":
    "Ainda ninguém se inscreveu. A primeira pessoa aparece aqui.",
  "volunteer.signups.signedUp": "Inscreveu-se {when}",
  "volunteer.signups.closedTag": "Esta oportunidade está encerrada",
  "volunteer.signups.closing": "A encerrar…",
  "volunteer.signups.closeCta": "Encerrar oportunidade",
  "volunteer.signups.reviewCta": "{count} para rever",
  "volunteer.signups.memberFallback": "Uma pessoa da comunidade",

  // ── A contribuição confirmada da própria pessoa (SUS-05). Sessões e horas
  // confirmadas por quem publicou, nunca autodeclaradas.
  "volunteer.contribution.title": "O que já contribuíste",
  "volunteer.contribution.loading": "A carregar o teu voluntariado…",
  "volunteer.contribution.sessions": "sessões confirmadas",
  "volunteer.contribution.hours": "horas dadas",
  "volunteer.contribution.lastOne": "Sessão confirmada mais recente: {when}",
  "volunteer.contribution.awaiting_one":
    "1 candidatura aceite está à espera de que quem publicou confirme a sessão.",
  "volunteer.contribution.awaiting_other":
    "{count} candidaturas aceites estão à espera de que quem publicou confirme a sessão.",
  "volunteer.contribution.empty":
    "Ainda não há nada confirmado. Assim que alguém registar uma sessão em que compareceste, as horas aparecem aqui.",
  "volunteer.contribution.note":
    "As horas são confirmadas por quem publicou a oportunidade, por isso é um registo validado por outra pessoa.",
  "volunteer.hero.manageCta": "Gerir candidaturas",
  "volunteerManage.title": "Gerir candidaturas",
  "volunteerManage.sub":
    "Revê quem se inscreveu nas oportunidades publicadas por ti ou por uma comunidade que organizas, e decide.",
  "volunteerManage.loading": "A carregar as tuas oportunidades…",
  "volunteerManage.empty":
    "Ainda não publicaste nenhuma oportunidade de voluntariado, e as comunidades que organizas também não.",
  "volunteerManage.loadingApplicants": "A carregar candidaturas…",
  "volunteerManage.noApplicants": "Ainda ninguém se candidatou.",
  "volunteerManage.pendingCount": "{count} pendentes",
  "volunteerManage.status.pending": "Pendente",
  "volunteerManage.status.accepted": "Aceite",
  "volunteerManage.status.declined": "Recusada",
  "volunteerManage.accept": "Aceitar",
  "volunteerManage.decline": "Recusar",

  // ── Conclusão de sessão de voluntariado (SUS-05). Quem publicou regista o
  // que aconteceu, por isso as horas são atestadas por outra pessoa. Nenhum
  // texto aqui promete uma mensagem à pessoa voluntária: não é enviada nenhuma.
  "volunteerManage.completion.title": "Registar a sessão",
  "volunteerManage.completion.attendedLabel": "Compareceu?",
  "volunteerManage.completion.attendedYes": "Compareceu",
  "volunteerManage.completion.attendedNo": "Não compareceu",
  "volunteerManage.completion.hoursLabel": "Horas dadas",
  "volunteerManage.completion.hoursHelper":
    "Até 24 numa sessão. Podes usar quartos de hora.",
  "volunteerManage.completion.confirm": "Confirmar sessão",
  "volunteerManage.completion.confirming": "A confirmar…",
  "volunteerManage.completion.why":
    "As horas confirmadas contam para o total de horas de voluntariado que a QueerPulse pode reportar e para o reconhecimento desta pessoa.",
  "volunteerManage.completion.error":
    "Não foi possível guardar. Verifica a ligação e tenta outra vez.",
  "volunteerManage.completion.cause.hours":
    "Essas horas não foram aceites. Indica um número entre 0 e 24 e tenta outra vez.",
  "volunteerManage.completion.cause.ownSession":
    "Outra pessoa tem de confirmar a tua própria sessão de voluntariado. Pede a outra pessoa da organização que a confirme.",
  "volunteerManage.completion.alreadyDone":
    "Esta sessão já tinha sido confirmada.",
  "volunteerManage.completion.confirmedHours": "Confirmado: {hours} h a {when}",
  "volunteerManage.completion.confirmedNoShow": "Registado como falta a {when}",

  // ── Publicar uma oportunidade de voluntariado — chrome do formulário
  //    (tudo interface da plataforma).
  "postOpportunity.hero.eyebrow": "Voluntariado · Publicar uma vaga",
  "postOpportunity.hero.title": "Publica uma <em>oportunidade.</em>",
  "postOpportunity.hero.sub":
    "Procuras pessoas que queiram dar o seu tempo? Descreve a vaga com honestidade (as horas, o compromisso, para quem é indicada) e ela aparece logo no quadro de voluntariado.",
  "postOpportunity.toast.error":
    "Não foi possível publicar a tua oportunidade. Tenta outra vez.",
  "postOpportunity.toast.errorTitle":
    "Não conseguimos publicar a tua oportunidade",
  "postOpportunity.cause.invalid":
    "Alguns detalhes não foram aceites. Uma oportunidade só pode estar associada a uma organização parceira ou a uma comunidade. Confirma essa associação e os outros campos e tenta outra vez.",
  "postOpportunity.success.title": "A tua oportunidade está",
  "postOpportunity.success.em": "publicada.",
  "postOpportunity.success.closeLabel": "Ver o quadro de voluntariado",
  "postOpportunity.success.step1": "Já está visível no quadro de voluntariado",
  "postOpportunity.success.step2":
    "As pessoas podem inscrever-se a partir da ficha",
  "postOpportunity.success.step3":
    "Vais ver todas as inscrições na página da vaga",
  "postOpportunity.success.body":
    "Agradecemos teres aberto espaço para alguém ajudar. Quem tiver interesse já pode encontrar a tua vaga e candidatar-se.",
  "postOpportunity.actions.posting": "A publicar…",
  "postOpportunity.actions.submit": "Publicar oportunidade",
  "postOpportunity.actions.cancel": "Cancelar",
  "postOpportunity.tip1.title": "Sê transparente no que pedes",
  "postOpportunity.tip1.body":
    "As pessoas voluntárias ficam quando o compromisso corresponde ao que prometeste. Deixa claras logo à partida as horas, a duração e qualquer formação.",
  "postOpportunity.tip2.title": "Diz para quem é indicada",
  "postOpportunity.tip2.body":
    "As melhores vagas descrevem a pessoa de que precisam: o temperamento tanto como o currículo. Ajuda as pessoas certas a identificarem-se.",
  "postOpportunity.tip3.title": "O que acontece depois de publicares",
  "postOpportunity.tip3.body":
    "A tua vaga aparece logo no quadro de voluntariado. Quem tiver interesse inscreve-se na ficha da vaga, e é aí que vês a lista de inscrições.",
  "postOpportunity.commit.low.label": "Compromisso baixo",
  "postOpportunity.commit.low.hint":
    "Umas horas flexíveis por semana, sem prazo fixo.",
  "postOpportunity.commit.medium.label": "Compromisso médio",
  "postOpportunity.commit.medium.hint":
    "Um turno regular e um prazo mínimo: a consistência importa.",
  "postOpportunity.core.basicsHeading": "O essencial",
  "postOpportunity.core.orgLabel": "Organização",
  "postOpportunity.core.orgPlaceholder": "ex.: a tua organização",
  "postOpportunity.core.orgModeLabel": "Como indicar a organização",
  "postOpportunity.core.orgModeText": "Nome livre",
  "postOpportunity.core.orgModeLink": "Uma das minhas",
  "postOpportunity.core.orgLinkHelper":
    "Organizações parceiras e comunidades que geres ou moderas. A que escolheres aparece na publicação.",
  "postOpportunity.core.orgLinkGroupPartner":
    "As minhas organizações parceiras",
  "postOpportunity.core.orgLinkGroupCommunity": "As minhas comunidades",
  "postOpportunity.core.orgLinkGroupCurrent":
    "Associada agora a esta publicação",
  "postOpportunity.core.orgRequiredNote": "Obrigatório",
  "postOpportunity.core.roleLabel": "Título da função",
  "postOpportunity.core.rolePlaceholder": "ex.: Sensibilização Comunitária",
  "postOpportunity.core.causeLabel": "Causa",
  "postOpportunity.core.causeHelper":
    "Escolhe até {max}. A primeira que escolheres é a que aparece à frente no teu cartão.",
  "postOpportunity.core.causeHelperLead":
    "Escolhe até {max}. O teu cartão abre com {cause}.",
  "postOpportunity.core.commitLabel": "Nível de compromisso",
  "postOpportunity.core.timePlaceHeading": "Quando e onde",
  "postOpportunity.core.timeLabel": "Tempo necessário",
  "postOpportunity.core.timePlaceholder": "ex.: 2 a 4 h/semana",
  "postOpportunity.core.locationLabel": "Local",
  "postOpportunity.core.locationPlaceholder": "ex.: Presencial · Lisboa",
  "postOpportunity.core.spotsLabel": "Vagas disponíveis",
  "postOpportunity.core.spotsHelper":
    "Quantas pessoas voluntárias consegues receber nesta função?",
  "postOpportunity.core.spotsPlaceholder": "ex.: 24",
  "postOpportunity.core.pitchHeading": "A apresentação",
  "postOpportunity.core.descLabel": "Descrição breve",
  "postOpportunity.core.descHelper":
    "Uma ou duas frases mostradas no cartão da vaga.",
  "postOpportunity.core.descPlaceholder":
    "Em que é que a pessoa voluntária vai ajudar, em linguagem simples.",
  "postOpportunity.core.skillsLabel": "Competências",
  "postOpportunity.core.skillsHelper":
    "Separadas por vírgulas, mostradas como hashtags no cartão. Até {maxCount}, {maxLength} carateres cada.",
  "postOpportunity.core.skillsPlaceholder":
    "Comunicação, Idiomas, Apoio a eventos",
  "postOpportunity.edit.eyebrow": "Voluntariado · Editar",
  "postOpportunity.edit.title": "Edita esta <em>oportunidade.</em>",
  "postOpportunity.edit.sub":
    "Atualiza os detalhes que as pessoas voluntárias veem na ficha da vaga.",
  "postOpportunity.edit.saveCta": "Guardar alterações",
  "postOpportunity.missing.taskTitle": "Título da tarefa {index}",
  "postOpportunity.missing.commitmentLabel": "Título do compromisso {index}",
  "postOpportunity.missing.heading_one":
    "Falta preencher {count} campo para continuares:",
  "postOpportunity.missing.heading_other":
    "Falta preencher {count} campos para continuares:",
  "postOpportunity.edit.saving": "A guardar…",
  "postOpportunity.edit.saveAndCloseCta": "Guardar e fechar",
  "postOpportunity.edit.noChanges": "Ainda não há alterações para guardar.",
  "postOpportunity.edit.successToast": "As tuas alterações estão guardadas.",
  "postOpportunity.edit.errorToast":
    "Não foi possível guardar as alterações. Tenta outra vez.",
  "postOpportunity.edit.errorTitle": "Não conseguimos guardar as alterações",
  "postOpportunity.cause.notPoster":
    "Só quem publicou esta oportunidade a pode alterar.",
  "postOpportunity.cause.gone":
    "Esta oportunidade já não existe. Pode ter sido removida. Volta à lista para veres o que está aberto.",
  "postOpportunity.edit.notAllowed":
    "Só podes editar uma oportunidade que tenhas publicado.",
  "postOpportunity.rich.summary": "Acrescentar mais detalhe (opcional)",
  "postOpportunity.rich.whyHeading": "Porque é que importa",
  "postOpportunity.rich.whyLabel": "Porque é que esta função importa",
  "postOpportunity.rich.whyHelper":
    "Um parágrafo por linha. Até {maxCount} parágrafos, {maxLength} carateres cada.",
  "postOpportunity.rich.whyPlaceholder":
    "O que muda quando alguém aparece para isto.",
  "postOpportunity.rich.goodForLabel": "Para quem é indicada",
  "postOpportunity.rich.goodForHelper":
    "Um parágrafo por linha. Até {maxCount} parágrafos, {maxLength} carateres cada.",
  "postOpportunity.rich.goodForPlaceholder":
    "O temperamento e as competências que encaixam, tanto como o currículo.",
  "postOpportunity.rich.tasksHeading": "O que vão fazer, na prática",
  "postOpportunity.rich.taskTitleAria": "Título da tarefa {index}",
  "postOpportunity.rich.taskTitlePlaceholder": "Título da tarefa",
  "postOpportunity.rich.taskDetailAria": "Detalhe da tarefa {index}",
  "postOpportunity.rich.taskDetailPlaceholder": "Uma linha sobre o que envolve",
  "postOpportunity.rich.taskRemoveAria": "Remover tarefa {index}",
  "postOpportunity.rich.addTask": "Adicionar uma tarefa",
  "postOpportunity.rich.commitmentsHeading": "O compromisso, com honestidade",
  "postOpportunity.rich.commitLabelAria": "Título do compromisso {index}",
  "postOpportunity.rich.commitLabelPlaceholder": "ex.: formação de 6 horas",
  "postOpportunity.rich.commitDetailAria": "Detalhe do compromisso {index}",
  "postOpportunity.rich.commitDetailPlaceholder":
    "ex.: Duas noites antes de começares · obrigatório",
  "postOpportunity.rich.commitRemoveAria": "Remover compromisso {index}",
  "postOpportunity.rich.addCommitment": "Adicionar um compromisso",
  "postOpportunity.rich.teamHeading": "Equipa e contacto",
  "postOpportunity.rich.teamIntroLabel": "Apresentação da equipa",
  "postOpportunity.rich.teamIntroPlaceholder":
    "ex.: 18 pessoas voluntárias ativas na sensibilização este trimestre.",
  "postOpportunity.rich.teamLabel": "Pessoas da equipa",
  "postOpportunity.rich.teamHelper":
    "Escolhe entre as tuas conexões ou as comunidades a que pertences.",
  "postOpportunity.rich.teamPlaceholder": "Selecionar conexões ou comunidades",
  "postOpportunity.rich.teamGroupConnections": "Conexões",
  "postOpportunity.rich.teamGroupCommunities": "Comunidades",
  "postOpportunity.rich.teamEmpty":
    "Cria conexões com pessoas ou junta-te a uma comunidade para as adicionares aqui.",
  "postOpportunity.rich.applyRoleLabel": "Nome da função na candidatura",
  "postOpportunity.rich.applyRoleHelper":
    "Por predefinição, “Função · Organização”.",
  "postOpportunity.rich.applyRolePlaceholder":
    "Sensibilização Comunitária · uma associação LGBTQ+ local",
  "postOpportunity.rich.handleLabel": "Identificador de contacto",
  "postOpportunity.rich.handleHelper":
    "Onde as pessoas interessadas te podem contactar.",
  "postOpportunity.rich.handlePlaceholder": "@teu-identificador ou um email",

  // ── Detalhe da oportunidade de voluntariado — chrome da página.
  //    `opp.eyebrow` / `.urgent` / `.titleLead` / `.titleEm` / `.sub` /
  //    `.stats[].label` / `.spots[].label` / `.applyConfirm` /
  //    `.partner.text` / `.applyRole` vêm do modelo de vista partilhado que
  //    o adaptador em direto e o mock de demonstração preenchem
  //    (`volunteering.adapters.tsx`, `volunteerOpportunities.dataA/B.tsx`) —
  //    NÃO varridos nesta passagem; corrigi-los implica mudar esse tipo
  //    partilhado no adaptador + nos dois ficheiros de dados de
  //    demonstração, sinalizado no relatório da varredura como trabalho
  //    futuro. Todo o resto nesta página (títulos, botões, etiquetas fixas)
  //    é chrome e está traduzido abaixo.
  "volunteerDetail.backCta": "Todas as oportunidades de voluntariado",
  "volunteerDetail.backToCommunity": "Voltar a {community}",
  "volunteerDetail.meta.title":
    "{role} com {org}: voluntariado pela QueerPulse",
  "volunteerDetail.meta.loadingTitle":
    "A carregar uma função de voluntariado · QueerPulse",
  "volunteerDetail.error.alreadySignedUp": "Já te inscreveste nesta função.",
  "volunteerDetail.error.full":
    "Esta oportunidade acabou de ficar completa: todas as vagas estão ocupadas.",
  "volunteerDetail.error.closed":
    "Esta oportunidade fechou e já não aceita inscrições.",
  "volunteerDetail.error.alreadyOrFull":
    "Já te inscreveste, ou esta oportunidade já está completa.",
  "volunteerDetail.error.generic":
    "Algo correu mal ao enviar o teu interesse. Tenta outra vez.",
  "volunteerDetail.main.whyTitle": "Porque é que esta função <em>importa</em>",
  "volunteerDetail.main.tasksTitle": "O que vais <em>fazer, na prática</em>",
  "volunteerDetail.main.commitmentTitle":
    "O <em>compromisso</em>, com honestidade",
  "volunteerDetail.main.goodForTitle": "Para <em>quem é indicada</em>",
  "volunteerDetail.main.teamTitle": "Quem <em>já está cá</em>",
  "volunteerDetail.main.teamSignedOutCta": "Ver quem está na equipa",
  "volunteerDetail.sidebar.appliedTitle": "Estás <em>na lista.</em>",
  // PRD-262 / PRD-260: ver a nota no catálogo EN.
  "volunteerDetail.sidebar.connectToMessage": "Criar conexão com a equipa",
  "volunteerDetail.sidebar.signInToApply": "Inicia sessão para te candidatares",
  "volunteerDetail.sidebar.messageTeam": "Enviar mensagem à equipa",
  "volunteerDetail.sidebar.withdrawing": "A retirar…",
  "volunteerDetail.sidebar.withdraw": "Retirar o meu interesse",
  "volunteerDetail.sidebar.applyHeading": "Candidatura",
  "volunteerDetail.sidebar.spotsFilled": "Vagas ocupadas",
  "volunteerDetail.sidebar.roleFull": "Esta função já não tem vagas",
  "volunteerDetail.sidebar.sending": "A enviar a tua candidatura…",
  "volunteerDetail.sidebar.applyCta": "Candidatar-me",
  "volunteerDetail.sidebar.askTeam": "Perguntar à equipa",
  "volunteerDetail.sidebar.footNote":
    "Já fizeste voluntariado connosco? <a>Usa o perfil do ano passado</a> · salta este ecrã.",
  "volunteerDetail.sidebar.partnershipLabel": "Em parceria com",
  "volunteerDetail.sidebar.partnershipLink": "Sobre a parceria",
  "volunteerDetail.sidebar.communityLabel": "Organizado com",
  "volunteerDetail.sidebar.communityLink": "Sobre esta comunidade",
  "volunteerDetail.sidebar.editCta": "Editar esta oportunidade",
  "volunteerDetail.sidebar.notRightFit": "Não é a vaga certa para ti?",
  "volunteerDetail.sidebar.otherWays": "Outras formas de ajudar agora:",
  "volunteerDetail.signupModal.ariaLabel":
    "Candidatura de voluntariado para {role}",
  "volunteerDetail.signupModal.eyebrow": "A tua candidatura",
  "volunteerDetail.signupModal.title":
    "Conta-nos porque serias uma boa escolha",
  "volunteerDetail.signupModal.sub":
    "Algumas frases já chegam: a equipa lê todas as candidaturas.",
  "volunteerDetail.signupModal.noteLabel":
    "Porque queres fazer voluntariado nesta função?",
  "volunteerDetail.signupModal.notePlaceholder":
    "Partilha o que te atrai nesta vaga ou alguma experiência relevante…",
  "volunteerDetail.signupModal.cancel": "Cancelar",
  "volunteerDetail.signupModal.submit": "Enviar candidatura",
  "volunteerDetail.signupModal.sending": "A enviar…",
  "volunteerDetail.report.cta": "Denunciar esta oportunidade",
  "volunteerDetail.report.ariaLabel":
    "Denunciar a oportunidade {role} em {org}",
  "volunteerDetail.chrome.eyebrow": "Voluntariado · {org}",
  "volunteerDetail.chrome.recruiting": "A recrutar",
  "volunteerDetail.chrome.closed": "Fechada · sem recrutamento",
  "volunteerDetail.chrome.perWeek": "Por semana",
  "volunteerDetail.chrome.commitment": "Compromisso",
  "volunteerDetail.chrome.spotsOpen": "Vagas ainda abertas",
  "volunteerDetail.chrome.role": "Função",
  "volunteerDetail.chrome.location": "Local",
  "volunteerDetail.chrome.partnerText": "Em parceria com {name}.",
  "volunteerDetail.chrome.applyConfirm":
    "Candidatura enviada para <strong>{role}</strong>. Recebes aqui uma notificação quando a equipa decidir.",

  // ── VolunteerExplainerModal (PRD-454: signed-out volunteer CTAs) ──
  "volunteerExplainer.eyebrow": "Só para a comunidade",
  "volunteerExplainer.title": "A organização acontece <em>na comunidade</em>",
  "volunteerExplainer.titlePlain": "A organização acontece na comunidade",
  "volunteerExplainer.lede":
    "Qualquer pessoa pode ver aqui as vagas. Publicar uma e conhecer quem faz a mudança fica para quem já faz parte. Eis o que esse lado oferece e como podes entrar.",
  "volunteerExplainer.pillars.post.title":
    "Publica uma oportunidade, revê quem se candidata",
  "volunteerExplainer.pillars.post.body":
    "Lança um apelo pela tua organização ou comunidade, lê a nota de cada candidatura e aceita ou recusa a partir de um só painel.",
  "volunteerExplainer.pillars.record.title": "Um registo do que deste",
  "volunteerExplainer.pillars.record.body":
    "Cada sessão confirmada por quem publicou a vaga soma-se à tua contagem de sessões e horas, guardada na tua conta.",
  "volunteerExplainer.pillars.changemakers.title":
    "Perfis de quem faz o trabalho",
  "volunteerExplainer.pillars.changemakers.body":
    "Lê como começou quem faz a mudança em Lisboa e propõe alguém cujo trabalho merece estar lá.",
  "volunteerExplainer.signInCta": "Já faço parte",

  // ── Detalhe do Parceiro — chrome da página. O conteúdo sobre/trabalho
  //    conjunto/linha do tempo/como trabalhamos, as estatísticas, e os
  //    contactos são conteúdo próprio de cada organização parceira
  //    (partnerDetails.dataA/B.tsx) — ficam em inglês, o mesmo precedente da
  //    página de listagem de Parceiros.
  "partnerDetail.loadError":
    "Não conseguimos carregar esta organização parceira agora. Tenta outra vez.",
  "partnerDetail.backCta": "Todos os parceiros",
  "partnerDetail.meta.title": "{name}: uma organização parceira da QueerPulse",
  "partnerDetail.meta.loadingTitle": "A carregar um parceiro · QueerPulse",
  "partnerDetail.meta.errorTitle": "Parceiro indisponível · QueerPulse",
  "partnerDetail.tab.about": "Sobre",
  "partnerDetail.tab.work": "Trabalho conjunto",
  "partnerDetail.tab.timeline": "Linha do tempo",
  "partnerDetail.tab.how": "Como trabalhamos em conjunto",
  "partnerDetail.sidebar.atGlance": "De relance",
  "partnerDetail.sidebar.contactDirectly": "Contacta {name} diretamente",
  "partnerDetail.sidebar.becomeTitle": "Faz parceria connosco",
  "partnerDetail.sidebar.becomeBody":
    "És uma organização que devia estar operacionalmente ligada à QueerPulse? Somos uma equipa pequena e vamos com calma nisto, escreve-nos.",
  "partnerDetail.sidebar.becomeCta": "Entra em contacto",

  // ── Contacto — chrome da página. Todo o conteúdo é escrito pela plataforma
  //    (formulário/vias de contacto).
  "contact.meta.title":
    "Contacta a QueerPulse: geral, segurança, imprensa, parcerias",
  "contact.meta.description":
    "Fala com a QueerPulse, uma equipa pequena que lê e responde a cada mensagem pessoalmente. Vias para perguntas gerais, preocupações de segurança, imprensa e parcerias.",
  "contact.eyebrow": "Lemos tudo",
  "contact.hero.title": "Fala <em>connosco.</em>",
  "contact.hero.body":
    "Somos uma equipa pequena e respondemos às mensagens pela nossa mão, de pessoa para pessoa. Escolhe a via que faz mais sentido para o que precisas de dizer.",
  "contact.routes.cta": "Escreve-nos",
  "contact.routes.general.title": "Contacto geral",
  "contact.routes.general.desc":
    "Tudo o que não encaixa noutro lado: perguntas, feedback, apresentações, ideias que achas que devíamos ouvir.",
  "contact.routes.safety.title": "Preocupação de segurança",
  "contact.routes.safety.desc":
    "Se alguma coisa na rede te fez sentir insegurança ou desconforto. Tratamos com total discrição. As mensagens de segurança vão para a fila prioritária da equipa e são lidas primeiro.",
  "contact.routes.press.title": "Imprensa e media",
  "contact.routes.press.desc":
    "Jornalistas, equipas de investigação, documentaristas. Temos todo o gosto em falar sobre o que estamos a construir e porquê. Pedimos que partilhes o teu rascunho antes da publicação.",
  "contact.routes.partnerships.title": "Parcerias",
  "contact.routes.partnerships.desc":
    "Organizações, espaços e comunidades que querem trabalhar com a QueerPulse. Escolhemos com cuidado, mas temos interesse genuíno nas colaborações certas.",
  "contact.sent.body": "Vamos lê-la e responder.",
  "contact.sent.safetyBody":
    "Está na fila prioritária da equipa, onde as mensagens de segurança são lidas primeiro. Vamos responder com total discrição.",
  "contact.sent.heading": "Mensagem",
  "contact.sent.headingEm": "recebida.",
  "contact.sent.writeAnotherCta": "Escrever outra mensagem",
  "contact.sent.urgentHelp":
    "Se estás em perigo agora, liga para o <b>112</b>. Também podes contactar <link>linhas de crise gratuitas e confidenciais</link>.",
  "contact.form.title": "Escreve-<em>nos.</em>",
  "contact.form.sub":
    "Se preferires um formulário a um email, usa este. Lemos da mesma forma.",
  "contact.form.nameLabel": "O teu nome",
  "contact.form.namePlaceholder": "Como preferes que te tratemos",
  "contact.form.emailLabel": "Email",
  "contact.form.emailPlaceholder": "Para podermos responder",
  "contact.form.topicLabel": "Sobre o que é?",
  "contact.form.topicPick": "Escolhe um tema",
  "contact.form.topic.general": "Pergunta geral ou feedback",
  "contact.form.topic.account": "Acesso à conta ou segurança",
  "contact.form.topic.safety": "Preocupação de segurança",
  "contact.form.topic.accessibility": "Barreira de acessibilidade",
  "contact.form.topic.press": "Pedido de imprensa ou investigação",
  "contact.form.topic.partnership": "Proposta de parceria",
  "contact.form.topic.other": "Outra coisa",
  "contact.form.topic.listing_correction":
    "Correção de um anúncio do diretório",
  "contact.form.topic.privacy": "Privacidade ou pedido de dados",
  "contact.form.correctionNote": "Sobre o anúncio {ref}",
  "contact.form.messageLabel": "A tua mensagem",
  "contact.form.messagePlaceholder":
    "Escreve com naturalidade. Não há modelo nem limite de palavras.",
  "contact.form.sendCta": "Enviar",
  "contact.form.sendingCta": "A enviar…",
  "contact.form.error":
    "Algo correu mal ao enviar. Tenta novamente ou envia-nos um email diretamente.",
  "contact.form.errorTitle": "Não conseguimos enviar a tua mensagem",
  "contact.cause.rateLimited":
    "Enviaste várias mensagens no último minuto. Espera um minuto e envia outra vez.",
  "contact.outro.title": "Feita em Lisboa, <em>com cuidado.</em>",
  "contact.outro.sub":
    "A QueerPulse é uma rede pequena, sustentada pelas pessoas que a usam. O teu feedback ajuda a mantê-la boa.",
  "contact.outro.backCta": "Voltar ao início",

  // ── Para Organizações — chrome da página de parcerias. Os quatro registos
  //    de PARTNERS (nome/tempo de parceria/descrição) e o testemunho de
  //    Filipa Mendes são conteúdo próprio de cada organização — ficam em
  //    inglês, o mesmo precedente da página de listagem de Parceiros.
  "forOrgs.meta.title": "Parcerias operacionais com a QueerPulse",
  "forOrgs.meta.description":
    "Como as organizações podem fazer parceria com a QueerPulse através de colaborações operacionais assentes em trabalho partilhado, e como o processo começa.",
  "forOrgs.hero.eyebrow": "Para organizações · parcerias",
  "forOrgs.hero.title":
    "Trabalha <em>connosco,</em> <em>de igual para igual.</em>",
  "forOrgs.hero.dek":
    "As parcerias da QueerPulse são <b>operacionais e práticas</b>. Não vendemos acesso, não fazemos conteúdo patrocinado nem co-branding só por fazer. <em>Construímos ligações entre organizações que já fazem este trabalho.</em> Abaixo: como são essas ligações na prática, com quem já trabalhamos, e como começar uma conversa.",
  "forOrgs.hero.notDoTitle": "O que não fazemos",
  "forOrgs.notDo.prideCampaigns":
    "<b>Campanhas no mês do Orgulho.</b> Nunca as fazemos, em junho ou em qualquer mês. As pessoas da comunidade sairiam, e com razão.",
  "forOrgs.notDo.sellList":
    "<b>Vender a lista de pessoas da comunidade.</b> Sem publicidade direcionada, sem segmentação, sem apresentações pagas.",
  "forOrgs.notDo.sponsoredPosts":
    '<b>"Publicações patrocinadas" ou conteúdo de marca</b> na revista, no feed, ou no podcast.',
  "forOrgs.notDo.rainbowLogos":
    "<b>Logótipos arco-íris.</b> Não adicionamos o teu e não emprestamos o nosso.",
  "forOrgs.notDo.recruit":
    "<b>Recrutar em teu nome.</b> As empresas publicam vagas no quadro de Vagas como toda a gente.",
  "forOrgs.process.title": "Como é que as parcerias <em>realmente começam</em>",
  "forOrgs.process.sub":
    "Com calma. À base de conversa. Muitas vezes com um telefonema antes de qualquer proposta escrita. Todo o processo demora normalmente 6 a 10 semanas.",
  "forOrgs.process.step1.title": "Email ou uma chamada",
  "forOrgs.process.step1.body":
    "Diz-nos o que fazes, o que gostarias, o que não é negociável do teu lado. <em>30 minutos, sem compromisso.</em>",
  "forOrgs.process.step2.title": "Uma reunião presencial",
  "forOrgs.process.step2.body":
    "Café em Lisboa se estiveres cá, ou videochamada. Falamos sobre como a ligação funcionaria na prática.",
  "forOrgs.process.step3.title": "Proposta de duas páginas",
  "forOrgs.process.step3.body":
    "Uma das partes escreve o rascunho e ambas editam. Inclui <b>condições de saída</b>, cláusulas de discordância pública, e o fluxo de dinheiro.",
  "forOrgs.process.step4.title": "Aprovação da equipa",
  "forOrgs.process.step4.body":
    "A nossa equipa analisa cada parceria antes de a publicar. <em>Qualquer das partes pode, ainda assim, discordar publicamente depois.</em>",
  "forOrgs.proof.title": "Já a trabalhar <em>connosco</em>",
  "forOrgs.proof.sub":
    "Quatro parcerias representativas, cada uma num nível diferente. A lista completa está em Parceiros.",
  "forOrgs.proof.viewCta": "Ver parceiro",
  "forOrgs.tiers.title": "O que <em>oferecemos</em>",
  "forOrgs.tiers.sub":
    "Cada nível é um tipo diferente de relação. A nossa equipa analisa cada candidatura antes de publicarmos seja o que for.",
  "forOrgs.tiers.featuredBadge": "Mais escolhido",
  // PRD-266: ver a nota no catálogo EN.
  "forOrgs.apply.lead":
    "Diz-nos quem és e levamos-te à candidatura de parceria. É um formulário só, entra na fila de parcerias, e podes ver em que ponto está a partir da tua conta quando quiseres.",
  "forOrgs.apply.note":
    "Lemos todas as candidaturas, mesmo as menos polidas. A resposta chega dentro da app, na tua página de submissões e nas notificações. As decisões nunca vão por email.",
  "forOrgs.cta.title": "Começa uma <em>conversa.</em>",
  "forOrgs.cta.list1": "Para parcerias, normalmente ligamos antes de escrever",
  "forOrgs.cta.list2":
    "Candidaturas a financiamento: inclui uma página de resumo",
  "forOrgs.cta.pressInquiry": "Pedidos de imprensa: <a>Kit de imprensa</a>",
  "forOrgs.cta.partnerQuestion":
    "Já tens uma parceria connosco e alguma pergunta? <a>Contacta-nos</a>",
  "forOrgs.form.orgLabel": "Organização",
  "forOrgs.form.orgPlaceholder": "A tua organização",

  // ── Diretório — chrome do diretório de negócios + página de detalhe. Os
  //    registos de locais (`directoryPlaces.ts`: nomes, taglines,
  //    avaliações, biografias dos donos) são conteúdo próprio de cada
  //    negócio — ficam em inglês, o mesmo precedente das biografias/
  //    avaliações fictícias de pessoas noutras páginas.
  "directory.meta.title": "Diretório de negócios locais | QueerPulse",
  "directory.meta.description":
    "Negócios queer e profissionais queer-friendly em Lisboa, analisados pela nossa equipa antes de serem listados.",
  "directory.hero.eyebrow": "Diretório de negócios queer",
  "directory.hero.title": "Encontra <em>os lugares da tua gente.</em>",
  "directory.hero.sub":
    "Negócios queer e profissionais queer-friendly em Lisboa. Analisados pela nossa equipa antes de serem listados. Quer tenhas acabado de chegar, quer já cá estejas há anos.",
  // "atualizado mensalmente" era uma cadência que nada agendava, media ou
  // conseguia mostrar: o `DirectoryCardDTO` não traz data de atualização, por
  // isso a página não tinha como a sustentar. Substituída por quem mantém o
  // diretório, que os fluxos de reivindicação, confirmação e contestação
  // sustentam mesmo.
  "directory.hero.note":
    "Verificado pela comunidade · mantido pelas pessoas da comunidade e pelos próprios negócios",
  "directory.hero.cta": "Regista o teu negócio",
  "directory.hero.continueNamed": "Continuar {name}",
  "directory.hero.continueListing": "Continuar o teu anúncio",
  "directory.search.placeholder": "Pesquisa por nome, bairro ou tipo…",
  "directory.cat.all": "Tudo",
  "directory.cat.food": "Comida e bebida",
  "directory.cat.design": "Design e artesanato",
  "directory.cat.health": "Saúde e cuidados",
  "directory.cat.space": "Espaços",
  "directory.cat.culture": "Cultura",
  "directory.cat.tech": "Tecnologia",
  "directory.cat.grooming": "Barbearia e salão",
  "directory.cat.fitness": "Ginásio e fitness",
  "directory.cat.apparel": "Roupa e acessórios",
  "directory.cat.handmade": "Arte e artesanato",
  "directory.cat.booksMusic": "Livros, zines e música",
  "directory.cat.bodyCare": "Beleza e cuidado do corpo",
  "directory.cat.therapy": "Saúde e terapia",
  "directory.cat.classes": "Aulas e cursos",
  "directory.cat.services": "Serviços criativos",
  "directory.cat.tours": "Visitas e experiências",
  "directory.cat.homeServices": "Casa e mudanças",
  "directory.cat.digital": "Tecnologia e digital",
  "directory.cat.intimacy": "Sexo e intimidade (18+)",
  "directory.loading": "A carregar lugares…",
  "directory.loadingMore": "A carregar mais lugares…",
  // Pluralizado em `count`, definido no componente como o tamanho do conjunto
  // que está a ser contado. A chave simples fica como recurso.
  "directory.count": "A mostrar <b>{shown}</b> de {total} lugares",
  "directory.count_one": "A mostrar <b>{shown}</b> de {total} lugar",
  "directory.count_other": "A mostrar <b>{shown}</b> de {total} lugares",
  // PRD-246. A contagem citava o total do SERVIDOR contra um número já filtrado
  // no cliente, por isso lia-se "A mostrar 3 de 120 lugares", uma frase cujos
  // dois números descrevem conjuntos diferentes. Quando um filtro só do cliente
  // está a reduzir um conjunto ainda incompleto, a contagem diz o que está
  // mesmo a contar e o total do diretório passa para a nota ao lado.
  "directory.countLoaded":
    "A mostrar <b>{shown}</b> de {loaded} lugares carregados até agora",
  "directory.countLoaded_one":
    "A mostrar <b>{shown}</b> de {loaded} lugar carregado até agora",
  "directory.countLoaded_other":
    "A mostrar <b>{shown}</b> de {loaded} lugares carregados até agora",
  "directory.countLoadedTotal": "{total} em todo o diretório",
  // O separador Online conta só negócios online e carrega todas as páginas
  // enquanto está aberto, por isso nunca precisa da variante acima.
  "directory.countOnline":
    "A mostrar <b>{shown}</b> de {total} negócios online",
  "directory.countOnline_one":
    "A mostrar <b>{shown}</b> de {total} negócio online",
  "directory.countOnline_other":
    "A mostrar <b>{shown}</b> de {total} negócios online",
  // O painel de constelação do separador Online e os seus cartões.
  "directory.online.eyebrow": "À venda online",
  "directory.online.title": "Negócios que vão até <em>ti</em>.",
  "directory.online.body":
    "Lojas, estúdios e consultórios queer e queer-friendly que funcionam online, analisados pela nossa equipa tal como os lugares do mapa.",
  "directory.online.stat.businesses": "negócios online",
  "directory.online.stat.businesses_one": "negócio online",
  "directory.online.stat.businesses_other": "negócios online",
  "directory.online.stat.verified": "negócios queer verificados",
  "directory.online.stat.kinds": "tipos de trabalho",
  "directory.online.stat.kinds_one": "tipo de trabalho",
  "directory.online.stat.kinds_other": "tipos de trabalho",
  "directory.online.constellationLabel":
    "Negócios da comunidade QueerPulse que vendem online",
  "directory.online.nodeLabel": "{name}, {category}",
  "directory.online.more": "+{count} mais abaixo",
  "directory.online.reach": "Encontra-os em",
  "directory.online.adultError": "Não conseguimos carregar as lojas 18+ agora.",
  "directory.online.adultRetry": "Carregar de novo as lojas 18+",
  "directory.online.empty.title": "Ainda não há negócios online",
  "directory.online.empty.body":
    "Tens uma loja, estúdio ou consultório queer que funciona online? Adiciona-o e aparece aqui para toda a comunidade.",
  "directory.online.emptyFiltered.title": "Nenhum negócio online corresponde",
  "directory.online.emptyFiltered.body":
    "Tenta outra categoria ou outra pesquisa, ou limpa os filtros para ver todos os negócios online.",
  "directory.partners.title": "Negócios parceiros",
  "directory.partners.sub":
    "Negócios queer com quem trabalhamos e de quem gostamos",
  "directory.partners.badge": "Parceria",
  "directory.partners.cta": "Ver lugar",
  "directory.empty.title": "Nenhum lugar corresponde a esses filtros",
  "directory.empty.body":
    "Tenta uma categoria mais ampla, menos filtros ou outra pesquisa, ou limpa os filtros para ver tudo.",
  // PRD-246. O mesmo estado vazio, para quando ainda faltam páginas por chegar.
  "directory.emptyPartial.title": "Ainda não há correspondências",
  "directory.emptyPartial.body":
    "Nenhum dos {loaded} lugares carregados até agora corresponde a esses filtros, e ainda estão a chegar mais. Espera um momento, ou limpa os filtros para ver tudo.",
  "directory.noListings.title": "Ainda não há lugares",
  "directory.noListings.body":
    "Este diretório cresce a partir da comunidade. Se tens ou conheces um lugar queer ou queer-friendly em Lisboa, sê a primeira pessoa a adicioná-lo.",
  // Mostrado quando a leitura do diretório falhou. Separado do `noListings`
  // acima: uma falha apresentada como estado vazio diria a quem lê que Lisboa
  // não tem lugares queer-owned (DES-25).
  "directory.loadError.title": "Não foi possível carregar o <em>diretório</em>",
  "directory.loadError.body":
    "Desta vez os lugares não carregaram. Os teus filtros continuam ativos, por isso tenta novamente daqui a pouco.",
  "directory.clearFilters": "Limpar filtros",
  "directory.clearAll": "Limpar tudo",
  "directory.activeFilters": "Filtrado por",
  "directory.removeFilter": "Remover filtro",
  "directory.onMap": "{count} no mapa",
  "directory.sort.label": "Ordenar",
  "directory.sort.default": "Em destaque",
  // A mesma opção, com outro nome enquanto a localização está ligada: com uma
  // posição conhecida, a ordem em destaque É a ordem por proximidade.
  "directory.sort.nearest": "Mais perto primeiro",
  "directory.sort.name": "De A a Z",
  "directory.sort.hood": "Por bairro",
  "directory.badge.queerOwnedVerified": "Negócio queer verificado",
  "directory.badge.queerOwned": "Negócio queer",
  "directory.badge.friendly": "Acolhe pessoas LGBTQ+",
  "directory.card.memberRun": "Gerido por uma pessoa da comunidade",
  "directory.ownedBy.women": "Negócio de mulheres",
  "directory.ownedBy.trans": "Negócio de pessoas trans",
  "directory.ownedBy.nonbinary": "Negócio de pessoas não binárias",
  "directory.ownedBy.bipoc": "Negócio de pessoas BIPOC",
  "directory.ownedBy.migrant": "Negócio de pessoas migrantes",
  "directory.card.badge.openLate": "Aberto até tarde",
  "directory.card.badge.openSundays": "Aberto aos domingos",
  "directory.card.badge.hostsGatherings": "Organiza eventos",
  "directory.card.online": "Online",
  "directory.card.visit": "Visitar",
  "directory.card.onlineIn": "Online · {city}",
  "directory.card.alsoOnline": "Também online",
  "directory.card.meetsIn": "Ponto de encontro: {hood}",
  "directory.card.worksAcrossLisbon": "Trabalha em toda a Lisboa",
  "directory.card.worksInOne": "Trabalha em {first}",
  "directory.card.worksInTwo": "Trabalha em {first}, {second}",
  "directory.card.worksInMore": "Trabalha em {first}, {second} +{count}",
  "directory.card.byAppointment": "Por marcação",
  "directory.card.visitLinkAria": "Visitar {name}, abre num novo separador",
  "directory.card.status.session.video": "Sessões por vídeo",
  "directory.card.status.session.phone": "Sessões por telefone",
  "directory.card.status.session.chat": "Sessões por chat",
  "directory.card.status.session.inPerson": "Sessões presenciais em Lisboa",
  "directory.card.verifiedBadge": "Espaço seguro verificado",
  // O selo de espaço seguro no cartão, nos dois estados que não são um
  // "verificado" simples. Ambos falam do SELO, nunca do espaço.
  "directory.card.safeSpaceDueBadge":
    "Espaço seguro verificado, com a verificação anual pendente",
  "directory.card.safeSpacePausedBadge":
    "Selo de espaço seguro em pausa enquanto voltamos a verificar",
  "directory.card.photoComing": "Foto em breve",
  "directory.card.openTill": "Aberto até às {time}",
  "directory.card.closedNow": "Fechado",
  "directory.card.openNow": "Aberto agora",
  "directory.card.closingSoon": "Fecha às {time}",
  "directory.card.state.temporarily_closed": "Temporariamente fechado",
  "directory.card.state.permanently_closed": "Fechado definitivamente",
  "directory.card.state.moved": "Mudou de morada",
  // The city name on listing pages, for a stored "Lisbon" or no city.
  "directory.city.lisbon": "Lisboa",
  "directory.card.saveAriaLabel": "Guardar {name}",
  "directory.card.unsaveAriaLabel": "Remover {name} dos guardados",
  // As necessidades a que um local respondeu SIM, no cartão da grelha. Nunca
  // uma lista completa: um "não" e um "ninguém nos disse" são respostas
  // diferentes e ambas precisam do espaço que a página do local lhes dá.
  "directory.card.access": "Acessibilidade confirmada por este local",
  "directory.card.accessMobile":
    "O que este negócio confirmou sobre participar",
  "directory.card.moreCount": "+{count}",
  "directory.card.savedToast": "Guardaste {name}",
  "directory.card.unsavedToast": "Removeste {name} dos guardados",
  "directory.submitStrip.title":
    "Conheces um lugar que devia estar <em>aqui?</em>",
  "directory.submitStrip.body":
    "Se tens ou conheces um negócio queer ou queer-friendly em Lisboa que devia estar neste diretório, conta-nos. Revemos todas as sugestões antes de as publicar.",
  "directory.submitStrip.cta": "Regista o teu negócio",
  "directory.verify.eyebrow": "Verificado pela comunidade",
  "directory.verify.title": "Como funciona a <em>verificação.</em>",
  "directory.verify.lead":
    "O selo de verificação ganha-se na revisão. Uma pessoa da comunidade propõe um espaço, outras visitam-no e avaliam-no segundo um conjunto fixo de critérios, e cada selo volta a ser revisto um ano depois de ser atribuído, por isso um espaço também o pode perder.",
  "directory.verify.cta": "Saber tudo sobre a verificação",
  "directory.verify.pillar.nominate.title": "Proposto pela comunidade",
  "directory.verify.pillar.nominate.body":
    "Qualquer pessoa da comunidade pode propor um espaço para avaliação.",
  "directory.verify.pillar.review.title": "Avaliado de forma independente",
  "directory.verify.pillar.review.body":
    "Pessoas verificadas visitam-no e avaliam-no segundo os mesmos critérios: casas de banho, pessoal, acessibilidade e avaliações reais.",
  "directory.verify.pillar.recheck.title": "Reavaliado todos os anos",
  "directory.verify.pillar.recheck.body":
    "Nenhum selo é permanente. Qualquer pessoa da comunidade pode sinalizar um espaço, e o selo pode ser retirado.",
  "directory.detail.breadcrumbAria": "Trilho de navegação",
  "directory.detail.breadcrumbHome": "Diretório",
  "directory.detail.relatedTitleOnline": "Mais {category} para descobrir",
  "directory.detail.relatedTitle": "Mais {category} por perto",
  "directory.detail.badge.verifiedOwned": "Negócio queer verificado",
  "directory.detail.badge.owned": "Negócio queer",
  "directory.detail.badge.friendly": "Acolhe pessoas LGBTQ+",
  "directory.detail.reviewsCount": "· {count} avaliações",
  "directory.detail.newBadge": "Novo",
  "directory.detail.onlineBusiness": "Só online",
  "directory.detail.onlineBusinessIn": "Só online · com base em {city}",
  "directory.detail.goodForSub": "Nas palavras de {name}.",
  "directory.detail.goodForSubBusiness": "Como o negócio o descreve.",
  "directory.detail.whatsHere.title": "O que há <em>aqui</em>",
  "directory.detail.whatsHere.titleElsewhere": "O que <em>esperar</em>",
  "directory.detail.whatsHere.practicesTitle": "Práticas de inclusão",
  "directory.detail.whatsHere.policyLink": "Ler a política de espaço seguro",
  "directory.detail.gettingIn.title": "Antes de <em>ires</em>",
  "directory.detail.gettingIn.titleOnline": "Convém <em>saber</em>",
  "directory.detail.gettingIn.entry": "Como se entra",
  "directory.detail.gettingIn.cover": "Entrada",
  "directory.detail.gettingIn.payments": "Pagamento no local",
  "directory.detail.gettingIn.nif": "Faturas com NIF",
  "directory.detail.gettingIn.languages": "Idiomas",
  "directory.detail.hoursTitle": "Horário",
  "directory.detail.today": "Hoje",
  "directory.detail.hoursClosed": "Encerrado",
  "directory.detail.openNow": "Aberto agora",
  "directory.detail.closedNow": "Encerrado",
  "directory.detail.closingSoon": "Fecha às {time}",
  "directory.detail.formerAddress": "Morada anterior",
  "directory.detail.takeMeThere": "Leva-me lá",
  "directory.detail.copyAddress": "Copiar morada",
  "directory.detail.addressCopied": "Morada copiada",
  "directory.detail.operating.temporarily_closed.title":
    "Temporariamente fechado",
  "directory.detail.operating.temporarily_closed.lead":
    "Este espaço não está aberto de momento. Os horários abaixo são os habituais, para quando reabrir.",
  "directory.detail.operating.temporarily_closed.since": "Fechado desde {date}",
  "directory.detail.operating.temporarily_closed.chip":
    "Temporariamente fechado",
  "directory.detail.operating.temporarily_closed.hoursNote":
    "Estes são os horários habituais. Estão suspensos enquanto o espaço estiver fechado.",
  "directory.detail.operating.permanently_closed.title":
    "Fechado definitivamente",
  "directory.detail.operating.permanently_closed.lead":
    "Este negócio fechou de vez. A página fica aqui para que as avaliações, as fotografias e a história que a comunidade construiu à volta dele se mantenham.",
  "directory.detail.operating.permanently_closed.since": "Fechou a {date}",
  "directory.detail.operating.moved.title": "Este negócio mudou de morada",
  "directory.detail.operating.moved.lead":
    "Já não funciona na morada indicada nesta página.",
  "directory.detail.operating.moved.since": "Mudou a {date}",
  "directory.detail.operating.moved.newAddress": "Nova morada: {address}",
  "directory.detail.operating.moved.seeSuccessor": "Ver o anúncio de {name}",
  "directory.detail.exceptions.title": "Alterações previstas",
  "directory.detail.freshness.confirmedBy":
    "Dados confirmados por {name} a {date}",
  "directory.detail.freshness.confirmed": "Dados confirmados a {date}",
  "directory.detail.freshness.staleBy":
    "{name} confirmou estes dados pela última vez a {date}. Podem ter mudado entretanto.",
  "directory.detail.freshness.stale":
    "Estes dados foram confirmados pela última vez a {date}. Podem ter mudado entretanto.",
  "directory.detail.freshness.unconfirmedOnline":
    "Ainda ninguém confirmou estes dados. Vale a pena confirmar antes de encomendar ou marcar.",
  "directory.detail.freshness.unconfirmed":
    "Ainda ninguém confirmou estes dados. Vale a pena confirmar antes de ires.",
  "directory.detail.reviewsTitle":
    "Avaliações da comunidade · <em>{count}</em>",
  "directory.detail.reviews.emptySub":
    "Ainda sem avaliações. Sê a primeira pessoa a deixar uma.",
  "directory.detail.ratingBreakdown": "Distribuição das avaliações",
  "directory.detail.starsCount": "{stars} estrelas, {count} avaliações",
  "directory.detail.review.formTitle": "Já cá estiveste? Deixa uma avaliação",
  "directory.detail.review.starsAria": "A tua avaliação",
  "directory.detail.review.starAria": "{count} de 5 estrelas",
  "directory.detail.review.placeholder":
    "Conta como foi a tua visita, o que correu bem e para quem é.",
  "directory.detail.review.starsRequiredHint":
    "Escolhe uma classificação em estrelas para desbloquear o botão.",
  "directory.detail.review.submit": "Publicar avaliação",
  "directory.detail.review.submitting": "A publicar…",
  "directory.detail.review.successToast":
    "Agradecemos. A tua avaliação já está publicada.",
  "directory.detail.review.errorToast":
    "Não foi possível publicar a tua avaliação. Tenta novamente.",
  "directory.detail.review.errorTitle":
    "Não conseguimos publicar a tua avaliação",
  "directory.detail.review.cause.ownListing":
    "Não podes avaliar um espaço gerido por ti.",
  "directory.detail.review.cause.incomplete":
    "A tua avaliação precisa de uma classificação e de algumas palavras. Confirma as duas coisas e tenta outra vez.",
  "directory.detail.review.cause.alreadyReviewed":
    "Já avaliaste este espaço. Edita a tua avaliação para mudares o que escreveste.",
  "directory.detail.review.cause.notYours":
    "Só podes editar uma avaliação que escreveste tu.",
  "directory.detail.review.signInPrompt":
    "Inicia sessão para avaliar este espaço.",
  "directory.detail.review.signInCta": "Iniciar sessão",
  "directory.detail.review.cancel": "Cancelar",
  "directory.detail.review.leaveCta": "Deixa uma avaliação",
  "directory.detail.review.editCta": "Editar",
  "directory.detail.review.editTitle": "Editar a tua avaliação",
  "directory.detail.review.saveEdit": "Guardar alterações",
  "directory.detail.review.savingEdit": "A guardar…",
  "directory.detail.review.editSuccessToast": "A tua avaliação foi atualizada.",
  "directory.detail.review.editErrorToast":
    "Não foi possível guardar as alterações. Tenta novamente.",
  "directory.detail.review.editErrorTitle":
    "Não conseguimos guardar as alterações",
  "directory.detail.review.photo.add": "Adicionar uma foto",
  "directory.detail.review.photo.change": "Mudar a foto",
  "directory.detail.review.photo.remove": "Remover",
  "directory.detail.review.photo.previewAlt":
    "A foto que vais juntar a esta avaliação",
  "directory.detail.reply.ownerResponseTitle":
    "Resposta de quem gere este espaço",
  "directory.detail.reply.replyCta": "Responder",
  "directory.detail.reply.editReplyCta": "Editar resposta",
  "directory.detail.reply.editedAfterReply":
    "Esta avaliação foi editada depois de esta resposta ser publicada.",
  "directory.detail.reply.placeholder":
    "Escreve uma resposta pública a esta avaliação…",
  "directory.detail.reply.save": "Guardar resposta",
  "directory.detail.reply.cancel": "Cancelar",
  "directory.detail.reply.savingLabel": "A guardar…",
  "directory.detail.reply.successToast": "A tua resposta está publicada.",
  "directory.detail.reply.errorToast":
    "Não foi possível publicar a tua resposta. Tenta novamente.",
  "directory.detail.reply.errorTitle":
    "Não conseguimos publicar a tua resposta",
  "directory.detail.reply.cause.empty":
    "A tua resposta está vazia. Escreve algumas palavras e tenta outra vez.",
  "directory.detail.reviews.sortLabel": "Ordenar",
  "directory.detail.reviews.sortNewest": "Mais recentes",
  "directory.detail.reviews.sortHighest": "Melhor avaliadas",
  "directory.detail.reviews.sortLowest": "Pior avaliadas",
  "directory.detail.reviews.sortedByNewest": "Mais recentes primeiro.",
  "directory.detail.reviews.sortedByHighest": "Melhor avaliadas primeiro.",
  "directory.detail.reviews.sortedByLowest": "Pior avaliadas primeiro.",
  "directory.detail.reviews.filterAria":
    "Filtrar avaliações por número de estrelas",
  "directory.detail.reviews.filterAll": "Todas as avaliações",
  "directory.detail.reviews.filterStars_one": "{count} estrela",
  "directory.detail.reviews.filterStars_other": "{count} estrelas",
  "directory.detail.reviews.edited": "editada",
  "directory.detail.reviews.helpfulCta": "Útil",
  "directory.detail.reviews.helpfulAria_one":
    "Útil. {count} pessoa marcou esta avaliação como útil.",
  "directory.detail.reviews.helpfulAria_other":
    "Útil. {count} pessoas marcaram esta avaliação como útil.",
  "directory.detail.reviews.helpfulSignIn":
    "Inicia sessão para marcar esta avaliação como útil",
  "directory.detail.reviews.helpfulError":
    "Não foi possível registar isso. Tenta novamente.",
  "directory.detail.reviews.helpfulErrorTitle":
    "Não conseguimos registar o teu voto",
  "directory.detail.reviews.cause.ownReview":
    "Não podes marcar a tua própria avaliação como útil.",
  "directory.detail.reviews.photoAlt": "Foto da avaliação de {name}",
  "directory.detail.reviews.photoOpen": "Abrir a foto da avaliação de {name}",
  "directory.detail.reviews.sortHelpful": "Mais úteis",
  "directory.detail.reviews.sortedByHelpful": "Mais úteis primeiro.",
  "directory.detail.reviews.sortOldest": "Mais antigas",
  "directory.detail.reviews.sortedByOldest": "Mais antigas primeiro.",
  "directory.detail.reviews.filterContentAria":
    "Filtrar avaliações pelo que incluem",
  "directory.detail.reviews.filterPhotos": "Com fotos",
  "directory.detail.reviews.filterReply": "Com resposta",
  "directory.detail.reviews.noMatchingReviews":
    "Ainda não há avaliações que correspondam a estes filtros.",
  "directory.detail.reviews.clearFilters": "Limpar filtros",
  "directory.detail.reviews.noStarReviews":
    "Ainda não há avaliações de {count} estrelas.",
  "directory.detail.reviews.ratingAria": "Classificação: {count} de 5 estrelas",
  "directory.detail.reviews.readMore": "Ler mais",
  "directory.detail.reviews.showLess": "Mostrar menos",
  "directory.detail.visitTitle": "Onde fica",
  "directory.detail.visitTitleOnline": "Onde encontrar online",
  "directory.detail.visitTitleMobile": "Onde trabalha",
  "directory.detail.mobile.allOfLisbon": "Toda a Lisboa",
  "directory.detail.mobile.parishesAria": "Freguesias onde trabalha",
  "directory.detail.mobile.alsoTravelsTo": "Também se desloca a {places}",
  "directory.detail.mobile.meetingPoint": "Ponto de encontro",
  "directory.detail.byAppointmentOnly": "Só por marcação",
  "directory.detail.accessTitle": "Entrar e fazer-te entender",
  "directory.detail.accessTitleMobile": "Participar e fazer-te entender",
  "directory.detail.accessTitleOnline": "Acesso online e idiomas",
  "directory.detail.accessSub":
    "Conforme {name} declarou. Pergunta se precisares de ter a certeza.",

  // ── Respostas estruturadas de acessibilidade. Os "sim" vêm primeiro; um
  //    "não" e uma pergunta sem resposta ficam numa linha discreta cada.
  "directory.detail.accessibility.noteLabel": "Nas palavras de quem gere",
  "directory.detail.accessibility.noteLabelNamed": "Nas palavras de {name}",
  "directory.detail.accessibility.notAvailableLabel": "Não disponível",
  "directory.detail.accessibility.notMentionedLabel": "Ainda sem resposta",
  "directory.detail.accessibility.notMentionedHint":
    "Vale a pena perguntar se for importante para ti.",

  // ── Serviços com preço. A faixa de preço no cabeçalho continua a ser o
  //    sinal rápido; isto diz o que essa faixa compra.
  "directory.detail.services.title": "Quanto <em>custa.</em>",
  "directory.detail.services.sub":
    "Preços tal como o negócio os escreveu. Pergunta se precisares de um orçamento para algo específico.",
  "directory.detail.services.subNamed":
    "Preços tal como {name} os escreveu. Pergunta se precisares de um orçamento para algo específico.",
  "directory.detail.ordering.title": "Encomendas e <em>entregas</em>",
  "directory.detail.ordering.titleMobile": "Como <em>marcar</em>",
  "directory.detail.ordering.sub": "Como comprar a {name} e como te chega.",
  "directory.detail.ordering.titleSessions": "Marcações e <em>sessões</em>",
  "directory.detail.ordering.subSessions": "Como marcar com {name}.",
  "directory.detail.ordering.action.shop": "Abrir a loja",
  "directory.detail.ordering.action.booking": "Marcar uma sessão",
  "directory.detail.ordering.action.website": "Visitar o site",
  "directory.detail.ordering.action.newsletter": "Ler a newsletter",
  "directory.detail.ordering.newTab": "Abre num novo separador",
  "directory.detail.ordering.alsoOn": "Também em",
  "directory.detail.ordering.howGet": "Como recebes",
  "directory.detail.ordering.shipping": "Envio",
  "directory.detail.ordering.shipsFrom.portugal": "Envia a partir de Portugal",
  "directory.detail.ordering.shipsFrom.eu":
    "Envia a partir de outro país da UE",
  "directory.detail.ordering.shipsFrom.outsideEu":
    "Envia a partir de fora da UE",
  "directory.detail.ordering.vatIncluded":
    "Os preços incluem IVA e taxas de importação.",
  "directory.detail.ordering.vatExtra":
    "Os preços não incluem IVA nem taxas de importação. Quem compra em Portugal paga 23% de IVA na entrega, uma taxa da transportadora e uma taxa alfandegária de 3 euros por artigo (desde 1 de julho de 2026).",
  "directory.detail.ordering.pickup": "Recolha em Lisboa",
  "directory.detail.ordering.payments": "Formas de pagamento",
  "directory.detail.ordering.sessions": "Sessões",
  "directory.detail.ordering.replyNote": "Respostas e envios",
  "directory.detail.ordering.replyNoteSessions": "Respostas",
  "directory.detail.ordering.registrationLabel": "Registo",
  "directory.detail.ordering.registration.opp": "Registo na OPP, n.º {number}",
  "directory.detail.ordering.registration.ordemMedicos":
    "Registo na Ordem dos Médicos, n.º {number}",
  "directory.detail.ordering.registration.other":
    "Registo numa ordem profissional, n.º {number}",
  "directory.detail.ordering.registrationNote":
    "Tal como indicado pelo negócio.",
  "directory.detail.shop.title": "Na <em>loja</em>",
  "directory.detail.shop.sub":
    "Algumas coisas que {name} vende, com preços tal como o negócio os escreveu.",
  "directory.detail.shop.view": "Ver {item}",

  // ── O menu, do lado público.
  "directory.detail.menu.title": "O <em>menu.</em>",
  "directory.detail.menu.subNamed": "O que {name} serve e quanto custa.",
  "directory.detail.menu.dietarySummary": "Etiquetas neste menu: {labels}",
  "directory.detail.menu.jumpLabel": "Saltar para uma secção",
  "directory.detail.menu.open": "Abrir o menu",
  "directory.detail.menu.close": "Fechar o menu",
  "directory.detail.menu.fileCta.pdf": "Ver o menu completo (PDF)",
  "directory.detail.menu.fileCta.image": "Ver o menu completo (foto)",
  "directory.detail.menu.linkCta": "Menu no site do espaço",
  "directory.detail.menu.priceGlassOnly": "{price} ao copo",
  "directory.detail.menu.priceBottleOnly": "{price} à garrafa",
  "directory.detail.menu.priceGlassAndBottleAria":
    "{glass} ao copo, {bottle} à garrafa",
  "directory.detail.menu.glassBottleLegend": "Copo / garrafa",

  // ── A prova por trás do selo de negócio queer verificado, escrita como
  //    irmã da linha de verificação do espaço seguro ao lado.
  "directory.detail.queerOwned.byOnDate":
    "Negócio queer, confirmado por <strong>{verifier}</strong> a <strong>{date}</strong>.",
  "directory.detail.queerOwned.by":
    "Negócio queer, confirmado por <strong>{verifier}</strong>.",
  "directory.detail.queerOwned.onDate":
    "Negócio queer, confirmado pela última vez a <strong>{date}</strong>.",
  "directory.detail.queerOwned.nextCheck": "A confirmar de novo até {date}.",

  // ── O compromisso afirmativo, DECLARADO. Todos os anúncios daqui
  //    concordaram com ele, por isso isto é um facto sobre o diretório.
  //    Nunca um selo por anúncio e nunca um filtro de pesquisa: qualquer um
  //    dos dois faria um mínimo obrigatório parecer uma opção.
  "directory.detail.baseline.lead":
    "Todos os negócios aqui se comprometeram a acolher e <em>servir pessoas LGBTQ+.</em>",
  "directory.detail.baseline.condition":
    "Aceitá-lo é a condição para aparecer aqui. Todos os negócios do diretório assumiram o mesmo compromisso, por isso não o vais ver assinalado numas páginas e em falta noutras.",
  "directory.detail.baseline.scope":
    "O compromisso diz respeito à forma como um negócio trata as pessoas que serve e à obrigação de intervir quando alguém no espaço fica aquém. Não autoriza ninguém a recusar uma pessoa por ser quem é.",
  "directory.detail.nearby.title": "A curta distância a pé",
  "directory.detail.nearby.sub":
    "Outros sítios que podes juntar à mesma noite, com a distância contada a partir de {name}.",
  "directory.detail.nearby.metres": "{distance} m",
  "directory.detail.nearby.kilometres": "{distance} km",
  "directory.detail.visitWebsite": "Visitar o site",
  "directory.detail.getInTouch": "Entrar em contacto",
  "directory.detail.claimsFiledLink": "Ver os pedidos que enviaste",
  "directory.detail.loadingLabel": "A carregar o anúncio",
  "directory.detail.notFound.title": "Não encontrámos este espaço",
  "directory.detail.notFound.body":
    "Este anúncio pode ter sido removido, ou o link pode estar desatualizado. Todos os outros sítios que nos recebem de braços abertos continuam no diretório.",
  "directory.detail.notFound.cta": "Explorar o diretório",
  "directory.detail.reportCta": "Denunciar este anúncio",
  "directory.detail.reportAriaLabel": "Denunciar {name}",
  "directory.detail.reportReview.cta": "Denunciar",
  "directory.detail.reportReview.title": "Denunciar esta avaliação",
  "directory.detail.reportReview.sub":
    "Diz-nos o que está errado na avaliação de {name}. A moderação analisa todas as denúncias, e quem escreveu a avaliação não vai saber quem a denunciou.",
  "directory.detail.reportReview.reasonGroupAria": "Motivo da denúncia",
  "directory.detail.reportReview.cancel": "Cancelar",
  "directory.detail.reportReview.sendCta": "Enviar denúncia",
  "directory.detail.reportReview.sending": "A enviar…",
  "directory.detail.reportReview.confirmTitle":
    "Agradecemos. <em>Estamos a tratar disso.</em>",
  "directory.detail.reportReview.confirmBody":
    "A moderação vai analisar esta avaliação.",
  "directory.detail.reportReview.done": "Concluído",
  "directory.detail.reportReview.errorTitle":
    "Não foi possível enviar a denúncia",
  "directory.detail.reportReview.errorBody":
    "Algo correu mal do nosso lado. Por favor, tenta novamente.",
  "directory.detail.reportReview.retryCta": "Tentar novamente",
  "directory.detail.suggestEdit.title": "Sugerir uma correção",
  "directory.detail.suggestEdit.sub":
    "Reparaste em algo que não bate certo? Diz-nos o que corrigir. Só a nossa equipa e quem gere o anúncio, se houver, o veem.",
  "directory.detail.suggestEdit.fieldLabel": "O que precisa de atenção?",
  "directory.detail.suggestEdit.field.hours": "Horário",
  "directory.detail.suggestEdit.field.address": "Morada",
  "directory.detail.suggestEdit.field.phone": "Número de telefone",
  "directory.detail.suggestEdit.field.website": "Site",
  "directory.detail.suggestEdit.field.description": "Descrição",
  "directory.detail.suggestEdit.field.attributes": "Detalhes e comodidades",
  "directory.detail.suggestEdit.field.other": "Outra coisa",
  "directory.detail.suggestEdit.messageLabel": "O que deve mudar?",
  "directory.detail.suggestEdit.messagePlaceholder":
    "Diz o que está desatualizado ou errado e o que devia lá estar.",
  "directory.detail.suggestEdit.submit": "Enviar sugestão",
  "directory.detail.suggestEdit.submitting": "A enviar…",
  "directory.detail.suggestEdit.cancel": "Cancelar",
  "directory.detail.suggestEdit.successToast":
    "Agradecemos. Vamos passar isto a quem gere este espaço.",
  "directory.detail.suggestEdit.errorToast":
    "Não foi possível enviar a tua sugestão. Tenta novamente.",
  // O valor de substituição, opcional. O balde "outra coisa" não corresponde a
  // nenhuma coluna do anúncio, por isso aceita só texto livre e o campo nunca
  // aparece para ele.
  "directory.detail.suggestEdit.value.optional": "(opcional)",
  "directory.detail.suggestEdit.value.hint":
    "Deixa em branco se só sabes que algo está errado. A nota por si só já ajuda.",
  "directory.detail.suggestEdit.value.rejected": "{reason}",
  "directory.detail.suggestEdit.value.proseOnly":
    "Para tudo o resto, descreve a correção na nota acima. Este campo não leva valor de substituição.",
  "directory.detail.suggestEdit.value.attributesHelper":
    "Diz que detalhe está errado e como devia ser, na nota acima.",
  "directory.detail.suggestEdit.value.hours.label":
    "O que é que o horário devia dizer?",
  "directory.detail.suggestEdit.value.hours.placeholder":
    "Terça a domingo, das 12:00 às 23:00. Fechado à segunda.",
  "directory.detail.suggestEdit.value.address.label": "Qual é a morada certa?",
  "directory.detail.suggestEdit.value.address.placeholder":
    "Rua da Prata 42, 1100-052 Lisboa",
  "directory.detail.suggestEdit.value.phone.label": "Qual é o telefone certo?",
  "directory.detail.suggestEdit.value.phone.placeholder": "+351 21 000 0000",
  "directory.detail.suggestEdit.value.website.label": "Qual é o site certo?",
  "directory.detail.suggestEdit.value.website.placeholder":
    "https://exemplo.pt",
  "directory.detail.suggestEdit.value.description.label":
    "O que é que a descrição devia dizer?",
  "directory.detail.suggestEdit.value.description.placeholder":
    "Uma linha sobre o que é o espaço.",
  "directory.detail.contest.cta":
    "Sugerir uma correção ou reivindicar este anúncio",
  "directory.detail.contest.ariaLabel":
    "Sugerir uma correção ou reivindicar {name}",
  "directory.detail.contest.title":
    "Sugerir uma correção ou reivindicar este anúncio",
  "directory.detail.contest.sub":
    "Como queres ajudar a manter a página de {name} correta?",
  "directory.detail.contest.suggest.title": "Sugerir uma correção",
  "directory.detail.contest.suggest.desc":
    "Algo está desatualizado ou errado: envia uma correção a quem gere o espaço.",
  "directory.detail.contest.dispute.title": "Contestar este anúncio",
  "directory.detail.contest.dispute.desc":
    "Este espaço foi adicionado sem o seu consentimento, ou nem devia estar aqui.",
  "directory.detail.contest.claim.title": "Reivindicar este anúncio",
  "directory.detail.contest.claim.desc":
    "Estás à frente deste espaço e queres gerir o anúncio.",
  "directory.detail.dispute.ariaLabel": "Denunciar ou contestar {name}",
  "directory.detail.dispute.eyebrow": "Denunciar / contestar",
  "directory.detail.dispute.title": "Contestar <em>{name}</em>",
  "directory.detail.dispute.sub":
    "Um espaço pode ser identificado como nosso sem o saber. Diz-nos o que está errado. Uma pessoa moderadora analisa cada contestação, e nada do que escreveres é partilhado publicamente.",
  "directory.detail.dispute.reasonLabel": "Qual é o problema?",
  "directory.detail.dispute.reasonPlaceholder":
    "ex.: Gerimos este espaço e nunca nos perguntaram se queríamos aparecer aqui, ou esta informação está errada.",
  "directory.detail.dispute.emailLabel": "Email de contacto",
  "directory.detail.dispute.emailHelper":
    "Opcional. Deixa um se quiseres que a moderação te contacte fora da QueerPulse.",
  "directory.detail.dispute.emailPlaceholder": "tu@exemplo.com",
  "directory.detail.dispute.emailError": "Introduz um email válido.",
  "directory.detail.dispute.note":
    "Contestar não retira o anúncio só por si. Primeiro, a moderação analisa o caso.",
  "directory.detail.dispute.cancel": "Cancelar",
  "directory.detail.dispute.submit": "Enviar à moderação",
  "directory.detail.dispute.submitting": "A enviar…",
  "directory.detail.dispute.errorToast":
    "Não foi possível registar a tua contestação. Tenta novamente.",
  "directory.detail.dispute.errorTitle":
    "Não conseguimos registar a tua contestação",
  "directory.detail.dispute.successAriaLabel": "Contestação recebida",
  "directory.detail.dispute.successTitle": "Agradecemos. Estamos",
  "directory.detail.dispute.successEm": "a tratar disto.",
  "directory.detail.dispute.successBody":
    "A moderação vai analisar a tua denúncia sobre {name}. Se deixaste um email, só o usamos se precisarmos de dar seguimento.",
  "directory.detail.dispute.doneCta": "Concluído",
  "directory.detail.claim.ariaLabel": "Reivindicar {name}",
  "directory.detail.claim.eyebrow": "Reivindicar este anúncio",
  "directory.detail.claim.title": "És tu que geres <em>{name}</em>?",
  "directory.detail.claim.sub":
    "Conta-nos um pouco sobre ti e a moderação analisa o teu pedido. Se tudo bater certo, passas a gerir o anúncio: as avaliações, os detalhes, tudo.",
  "directory.detail.claim.noteLabel":
    "Algo que nos ajude a confirmar que és tu",
  "directory.detail.claim.notePlaceholder":
    "ex.: Sou a pessoa responsável, deixo aqui o meu contacto para confirmarem.",
  "directory.detail.claim.note":
    "Reivindicar não transfere o anúncio só por si. Primeiro, a moderação analisa cada pedido.",
  // A promessa da base afirmativa (ClaimAffirmingBaselinePledge), pedida em
  // todos os pedidos, porque reclamar uma listagem significa passares a ser
  // quem a gere.
  "directory.detail.claim.pledgeLead":
    "Reivindicar <b>{name}</b> faz de ti a pessoa que gere este espaço, com uma promessa associada. Todos os anúncios do diretório assumiram a mesma.",
  "directory.detail.claim.pledgeAgreeTitle":
    "Concordo com isto, para este anúncio",
  "directory.detail.claim.pledgeAgreeSub":
    "Se a moderação aprovar o teu pedido, a tua aceitação fica registada com o teu nome e a data.",
  "directory.detail.claim.cancel": "Cancelar",
  "directory.detail.claim.submit": "Enviar à moderação",
  "directory.detail.claim.submitting": "A enviar…",
  "directory.detail.claim.errorToast":
    "Não foi possível enviar o teu pedido. Tenta novamente.",
  "directory.detail.claim.errorTitle": "Não conseguimos enviar o teu pedido",
  "directory.detail.claim.cause.alreadyYours":
    "Este espaço já é teu, por isso não há nada a reivindicar.",
  "directory.detail.claim.cause.hasOwner":
    "Este espaço já tem uma pessoa responsável. Se o anúncio estiver errado ou te representar mal, abre uma contestação e a moderação analisa o caso.",
  "directory.detail.claim.successAriaLabel": "Pedido recebido",
  "directory.detail.claim.successTitle": "Recebido. Estamos",
  "directory.detail.claim.successEm": "a tratar disto.",
  "directory.detail.claim.successBody":
    "Uma pessoa moderadora vai analisar o teu pedido sobre {name}. Podes ver em que ponto está sempre que quiseres.",
  "directory.detail.claim.doneCta": "Concluído",
  "directory.detail.claim.policyTitle": "O que ajuda e quanto tempo demora",
  "directory.detail.claim.policyTurnaround_one":
    "Uma pessoa moderadora decide no prazo de {count} dia depois de enviares.",
  "directory.detail.claim.policyTurnaround_other":
    "Uma pessoa moderadora decide no prazo de {count} dias depois de enviares.",
  "directory.detail.claim.policyHintsLabel":
    "Algo assim na tua nota torna a análise mais rápida:",
  "directory.detail.claim.trackCta": "Ver os pedidos que enviaste",
  "directory.myClaims.backLabel": "Diretório local",
  "directory.myClaims.title": "Pedidos que enviaste",
  "directory.myClaims.sub":
    "Todos os pedidos que fizeste para assumir um anúncio criado por outra pessoa, e em que ponto está cada um.",
  "directory.myClaims.turnaround_one":
    "Cada pedido é decidido no prazo de {count} dia a contar da data de envio.",
  "directory.myClaims.turnaround_other":
    "Cada pedido é decidido no prazo de {count} dias a contar da data de envio.",
  "directory.myClaims.checkBack":
    "Volta aqui sempre que quiseres ver em que ponto está um pedido.",
  "directory.myClaims.loading": "A carregar os teus pedidos…",
  "directory.myClaims.announceEmpty": "Ainda não há pedidos.",
  "directory.myClaims.announceCount_one": "1 pedido.",
  "directory.myClaims.announceCount_other": "{count} pedidos.",
  "directory.myClaims.empty.title": "Ainda não reivindicaste nenhum anúncio",
  "directory.myClaims.empty.description":
    "Se geres um espaço que já está no diretório local, abre a página dele e escolhe reivindicar o anúncio. Uma pessoa moderadora lê todos os pedidos e, se estiver tudo certo, o anúncio passa a ser teu: as avaliações, os detalhes, tudo.",
  "directory.myClaims.empty.action": "Ver o diretório local",
  "directory.myClaims.status.pending": "À espera de análise",
  "directory.myClaims.status.approved": "Aprovado",
  "directory.myClaims.status.declined": "Recusado",
  "directory.myClaims.reference": "Referência {reference}",
  "directory.myClaims.filedOn": "Enviado a {date}",
  "directory.myClaims.waiting_one": "À espera há {count} dia.",
  "directory.myClaims.waiting_other": "À espera há {count} dias.",
  "directory.myClaims.decisionDue": "A decisão é esperada até {date}.",
  "directory.myClaims.decisionOverdue":
    "Este pedido era esperado até {date}. Continua na fila e a moderação vai tratar dele.",
  "directory.myClaims.reviewedOn": "Analisado a {date}.",
  "directory.myClaims.outcome.approved":
    "O anúncio é teu. Já o podes editar, e aparece junto dos teus espaços no teu perfil.",
  "directory.myClaims.outcome.declined":
    "Este pedido não foi aprovado. Podes voltar a reivindicar o anúncio se entretanto algo tiver mudado.",
  "directory.myClaims.noteLabel": "O que disseste à moderação",
  "directory.myClaims.viewListing": "Ver {name} no diretório",
  "directory.myClaims.editListing": "Editar {name}",
  "directory.detail.mapAria": "Mapa a mostrar onde fica {name}",
  "directory.detail.accessLabel": "Acessibilidade",
  "directory.detail.trust.lastVerifiedLabel": "Última verificação",
  "directory.detail.trust.howLine":
    "Este espaço cumpre os mesmos critérios que qualquer espaço verificado.",
  "directory.detail.trust.howLink": "Como funciona a verificação",
  "directory.detail.runBy": "Quem gere: <a>{name}</a>",
  "directory.detail.onQueerPulse": "Na QueerPulse",
  "directory.detail.addedByMember": "Adicionado por uma pessoa da comunidade",
  // Aparece quando o backend diz `ownerId === null`. DUAS situações levam a
  // isso: a equipa escrever a ficha de um negócio que ainda não se juntou,
  // e um membro apagar a conta, o que limpa a coluna via
  // `ON DELETE SET NULL` e deixa o espaço dele no ar e sem dono. A frase
  // fala só do estado da reivindicação e cala quem escreveu a ficha,
  // porque na segunda situação foi um membro. Lê o comentário longo em
  // DirectoryAsideFooter.tsx antes de mexeres nesta frase.
  "directory.detail.unclaimedNote": "Ainda ninguém reivindicou este anúncio.",
  "directory.detail.savedByMembers_one": "Guardado por {count} pessoa",
  "directory.detail.savedByMembers_other": "Guardado por {count} pessoas",
  "directory.detail.membersHereLately": "Pessoas por aqui recentemente",
  "directory.detail.upcomingHere": "Próximos eventos aqui",
  "directory.detail.upcomingRunBy": "Em breve",
  "directory.detail.upcoming.addToCalendar": "Adicionar ao calendário:",
  "directory.detail.upcoming.googleCalendar": "Google Calendar",
  "directory.detail.upcoming.downloadIcs": ".ics",
  "directory.detail.upcoming.runBy": "Dinamizado por {name}",
  "directory.detail.galleryAria": "Fotos de {name}",
  "directory.detail.viewPhoto": "Ver foto",
  "directory.detail.reposition.open": "Reposicionar fotos",
  "directory.detail.reposition.toolbarAria": "Posições das fotos",
  "directory.detail.reposition.hint":
    "Arrasta cada foto para a mover dentro da moldura e usa a barra de zoom para a aproximar. Quem visita vê exatamente o que vês aqui.",
  "directory.detail.reposition.viewAria": "Pré-visualizar em",
  "directory.detail.reposition.viewDesktop": "Computador",
  "directory.detail.reposition.viewPhone": "Telemóvel",
  "directory.detail.reposition.save": "Guardar posições",
  "directory.detail.reposition.saving": "A guardar posições",
  "directory.detail.reposition.cancel": "Cancelar",
  "directory.detail.reposition.saved": "Posições das fotos guardadas",
  "directory.detail.reposition.frameAria": "Foto {index} de {count}: {alt}",
  "directory.detail.reposition.frameAriaNoAlt": "Foto {index} de {count}",
  "directory.detail.reposition.frameHint":
    "Arrasta para mover a foto. As setas também a movem, e as teclas mais e menos fazem zoom.",
  "directory.detail.reposition.zoomAria": "Zoom da foto {index}",
  "directory.detail.reposition.zoomValue": "{zoom}x",
  "directory.detail.reposition.discard.title":
    "Descartar as alterações às posições das fotos?",
  "directory.detail.reposition.discard.body":
    "As fotos voltam às últimas posições guardadas.",
  "directory.detail.reposition.discard.confirm": "Descartar alterações",
  "directory.detail.reposition.discard.keep": "Continuar a editar",
  "directory.detail.reposition.leaveConfirm":
    "As novas posições das fotos ainda não foram guardadas. Sair desta página e perdê-las?",
  "directory.detail.reposition.error.notFound":
    "Este anúncio foi removido ou ocultado, por isso as posições das fotos não foram guardadas.",
  "directory.detail.reposition.error.notManager":
    "Já não geres este anúncio, por isso as posições das fotos não foram guardadas.",
  "directory.detail.reposition.error.notAdmin":
    "A tua conta já não tem acesso de administração, por isso as posições das fotos não foram guardadas.",
  "directory.detail.reposition.error.notLive":
    "Este anúncio está em pausa ou fora do diretório neste momento, por isso as posições das fotos não foram guardadas.",
  "directory.detail.reposition.error.photoNotInGallery":
    "Uma destas fotos foi entretanto removida do anúncio, por isso nada foi guardado. Recarrega a página para veres as fotos atuais.",
  "directory.detail.reposition.error.invalid":
    "O servidor não conseguiu aceitar uma referência de foto ou o próprio pedido, por isso as posições das fotos não foram guardadas. Recarrega a página e tenta outra vez.",
  "directory.detail.reposition.error.restricted":
    "Está em vigor uma restrição de moderação na tua conta, por isso as posições das fotos não foram guardadas. Não podes alterar anúncios enquanto a restrição durar.",
  "directory.detail.reposition.error.signedOut":
    "A tua sessão terminou. Inicia sessão outra vez e depois guarda as posições.",
  "directory.detail.reposition.error.rateLimited":
    "Guardaste demasiadas vezes em pouco tempo. Espera um minuto e guarda outra vez.",
  "directory.detail.reposition.error.offline":
    "Estás sem ligação. As tuas alterações continuam aqui, guarda outra vez quando a ligação voltar.",
  "directory.detail.reposition.error.unreachable":
    "Não foi possível contactar a QueerPulse. As tuas alterações continuam aqui, tenta guardar outra vez.",
  "directory.detail.reposition.error.server":
    "O nosso servidor teve um problema ao guardar as posições. As tuas alterações continuam aqui, tenta outra vez.",
  "directory.detail.reposition.error.refused":
    "O servidor recusou guardar as alterações (erro {status}). As tuas alterações continuam aqui.",
  "directory.detail.lightboxClose": "Fechar",
  "directory.detail.prevPhoto": "Foto anterior",
  "directory.detail.nextPhoto": "Foto seguinte",
  "directory.detail.action.directions": "Como chegar",
  "directory.detail.action.call": "Ligar",
  "directory.detail.action.share": "Partilhar",
  "directory.detail.action.save": "Guardar",
  "directory.detail.action.saved": "Guardado",
  "directory.detail.action.saveSignIn":
    "Inicia sessão para guardar este espaço",

  // ── Faixa de moderação (`DirectoryStaffBand`).
  "directory.detail.staffBand.label": "Vista de moderação",
  "directory.detail.staffBand.reference": "Ref. {reference}",
  "directory.detail.staffBand.safeSpace.verified": "Espaço seguro verificado",
  "directory.detail.staffBand.safeSpace.verifiedTier":
    "Espaço seguro verificado, nível {tier}",
  "directory.detail.staffBand.safeSpace.suspended":
    "Selo de espaço seguro suspenso",
  "directory.detail.staffBand.safeSpace.removed":
    "Selo de espaço seguro removido",
  "directory.detail.staffBand.dueForReReview":
    "Selo a precisar de nova revisão",
  "directory.detail.staffBand.editListing": "Editar anúncio",
  "directory.detail.staffBand.openInQueue": "Abrir na fila de anúncios",
  "directory.detail.staffBand.safeSpaceReview": "Revisão de espaço seguro",

  // ── Faixa do proprietário (`DirectoryOwnerBand`).
  "directory.detail.ownerBand.title": "O teu anúncio",
  "directory.detail.ownerBand.freshness.fresh":
    "Confirmaste estes dados a {date}. Quem visita vê que são recentes.",
  "directory.detail.ownerBand.freshness.stale":
    "Confirmaste estes dados pela última vez a {date}, há mais de seis meses. Uma verificação rápida mantém o horário fiável.",
  "directory.detail.ownerBand.freshness.unconfirmed":
    "Ainda não confirmaste estes dados. A página avisa quem a visita, por isso vale a pena fazer já a primeira verificação.",
  "directory.detail.ownerBand.confirm": "Confirmar que os dados estão certos",
  "directory.detail.ownerBand.confirmToast":
    "Agradecemos. O teu anúncio passa a aparecer como confirmado hoje.",
  "directory.detail.ownerBand.confirmError":
    "Não foi possível guardar. Tenta novamente.",
  "directory.detail.ownerBand.confirmErrorTitle":
    "Não conseguimos confirmar os teus dados",

  // ── Vista de visitante (`DirectoryVisitorViewToggle`,
  //    `DirectoryVisitorViewBar`).
  "directory.detail.visitorView.enter": "Ver como visitante",
  "directory.detail.visitorView.label": "A ver como visitante",
  "directory.detail.visitorView.exit": "Sair da vista de visitante",
  "directory.relative.yesterday": "Ontem",
  "directory.relative.twoDaysAgo": "há 2 dias",
  "directory.relative.threeDaysAgo": "há 3 dias",
  "directory.relative.lastWeek": "na semana passada",
  "directory.days.monday": "Segunda-feira",
  "directory.days.tuesday": "Terça-feira",
  "directory.days.wednesday": "Quarta-feira",
  "directory.days.thursday": "Quinta-feira",
  "directory.days.friday": "Sexta-feira",
  "directory.days.saturday": "Sábado",
  "directory.days.sunday": "Domingo",

  "directory.editThisListing": "Editar este anúncio",

  // ── Carimbo de revisão (`PageReviewStamp`), partilhado pelas duas páginas
  //    de orientação de Lisboa, /local/visas e /local/arriving. Uma data e uma
  //    equipa com nome, de propósito sem cadência nenhuma: nada agenda uma
  //    releitura destas páginas, por isso "revisto trimestralmente" seria o
  //    mesmo tipo de promessa sem suporte que o carimbo veio substituir.
  //    `{date}` é localizado por `fmt.date`.
  "reviewStamp.reviewed":
    "Revisto pela última vez pela equipa da QueerPulse a {date}.",

  // ── Arriving (guia para quem chega a Lisboa) — apenas chrome da página e
  //    das secções. As descrições de bairros, organizações e comunidades
  //    (`arrivingPage.data.ts`, `arrivingPageCards.data.ts`) são conteúdo de
  //    guia da cidade — ficam em inglês, o mesmo precedente das descrições
  // ── Arriving (guia para quem chega a Lisboa) — agora totalmente traduzido
  //    (LOC-13). As descrições de bairros, saúde, habitação, organizações e a
  //    checklist estavam escritas em inglês dentro de `arrivingPage.data.ts` /
  //    `arrivingPageCards.data.ts` e não podiam ser traduzidas. Passaram para
  //    aqui, nos dois catálogos. Nos ficheiros de dados fica apenas o que não
  //    se traduz: nomes de bairros e de organizações (nomes próprios, iguais
  //    nas duas línguas), destinos e ícones.
  "arriving.meta.title": "Acabaste de chegar a Lisboa? Um guia queer",
  "arriving.meta.description":
    "Um guia prático para pessoas LGBTQ+ recém-chegadas a Lisboa: bairros acolhedores, recursos de saúde, noções básicas de habitação, organizações-chave, e primeiros passos.",
  "arriving.hero.eyebrow": "Acabaste de chegar a Lisboa",
  "arriving.hero.title":
    "És queer e chegaste agora a Lisboa? <em>Boas-vindas.</em>",
  "arriving.hero.body":
    "Esta cidade tem muito para nós: uma comunidade queer real e enraizada, bairros acolhedores, organizações a fazer trabalho sério, e pessoas que te vão mesmo ajudar a instalar-te. Aqui fica o que convém saber primeiro.",
  "arriving.review.verify":
    "Rendas, taxas e horários mudam mais depressa do que esta página. Trata tudo o que está aqui como ponto de partida e confirma o detalhe atual junto do próprio serviço.",

  // Aparece ao lado de um link cujo destino precisa de conta na QueerPulse,
  // para que quem não tem sessão iniciada saiba antes de clicar.
  "arriving.memberOnly": "Só para a comunidade",

  // ── Checklist de chegada. As marcações ficam guardadas apenas no browser
  //    de quem lê; não há conta por trás nem nada é enviado para lado nenhum.
  "arriving.checklist.eyebrow": "As tuas primeiras duas semanas",
  "arriving.checklist.title": "O que vale a pena tratar <em>cedo.</em>",
  "arriving.checklist.intro":
    "Papelada, médico, um quarto, e uma sala cheia de gente. Vai riscando à medida que avanças. A lista fica guardada neste browser, por isso podes fechar o separador e voltar mais tarde.",
  "arriving.checklist.progress": "{done} de {total} feitos",
  "arriving.checklist.reset": "Recomeçar",
  "arriving.checklist.storedHere":
    "Guardado neste browser, neste aparelho. Nada é enviado para lado nenhum e mais ninguém consegue ver.",
  "arriving.checklist.steps.nif.title": "Tirar o NIF",
  "arriving.checklist.steps.nif.note":
    "O número de identificação fiscal. Quase nada funciona sem ele: contrato de arrendamento, contrato de telemóvel, conta bancária. Trata disto primeiro.",
  "arriving.checklist.steps.nif.linkLabel": "Vistos e residência",
  "arriving.checklist.steps.sns.title": "Inscrever-te no SNS",
  "arriving.checklist.steps.sns.note":
    "Assim que tiveres NIF, inscreve-te no teu Centro de Saúde. É isso que te dá direito a médico de família no Serviço Nacional de Saúde.",
  "arriving.checklist.steps.sns.linkLabel": "sns.gov.pt",
  "arriving.checklist.steps.doctor.title": "Pedir médico de família afirmativo",
  "arriving.checklist.steps.doctor.note":
    "O SNS cobre cuidados de saúde trans, e calhar com a pessoa certa no consultório continua a fazer muita diferença. Trata disto enquanto nada é urgente.",
  "arriving.checklist.steps.doctor.linkLabel": "O guia de saúde trans",
  "arriving.checklist.steps.room.title": "Começar a procurar quarto cedo",
  "arriving.checklist.steps.room.note":
    "Os quartos no centro saem em dias. Começa a procurar antes de chegares, se der, e continua a procurar depois de ficares com o primeiro.",
  "arriving.checklist.steps.room.linkLabel": "O quadro de habitação",
  "arriving.checklist.steps.rights.title":
    "Ler os teus direitos antes de assinar",
  "arriving.checklist.steps.rights.note":
    "O que a pessoa senhoria pode pedir, quanto pode ser a caução, e o que tem de ficar por escrito. Dez minutos agora poupam-te um ano mau.",
  "arriving.checklist.steps.rights.linkLabel": "Direitos de quem arrenda",
  "arriving.checklist.steps.crisis.title": "Guardar um número para um dia mau",
  "arriving.checklist.steps.crisis.note":
    "A ILGA Portugal tem uma linha de apoio para discriminação, violência e crise, e pode encaminhar-te para apoio jurídico. Guarda o número no telemóvel enquanto está tudo calmo.",
  "arriving.checklist.steps.crisis.linkLabel": "ilga-portugal.pt",
  "arriving.checklist.steps.gathering.title":
    "Ir a um evento nas primeiras duas semanas",
  "arriving.checklist.steps.gathering.note":
    "Ler sobre uma cidade é muito diferente de estar lá, numa sala cheia de gente. Uma noite muda a forma como vives o mês inteiro.",
  "arriving.checklist.steps.gathering.linkLabel": "O que aí vem",
  "arriving.checklist.steps.community.title":
    "Entrar numa comunidade que se encontre presencialmente",
  "arriving.checklist.steps.community.note":
    "Escolhe a que se encontra perto de ti. Aparecer duas vezes é o que transforma caras novas em pessoas que conheces.",
  "arriving.checklist.steps.community.linkLabel": "Ver comunidades",

  // ── Bairros. As notas costumavam mencionar pessoas que só existem no
  //    registo de demonstração e que nunca poderiam ligar a um perfil real;
  //    agora dizem algo verdadeiro sobre o sítio.
  "arriving.neighbourhoods.eyebrow": "Os bairros de Lisboa",
  "arriving.neighbourhoods.title": "Onde é que a vida queer <em>acontece.</em>",
  "arriving.neighbourhoods.intro":
    "A vida queer de Lisboa espalha-se por vários núcleos, cada um com o seu carácter. Aqui fica um guia honesto de onde está a comunidade.",
  "arriving.hoods.principeReal.tag": "Social · Criativo",
  "arriving.hoods.principeReal.body":
    "O coração da vida social queer em Lisboa. Um jardim, bares de vinhos, livrarias independentes, e muita gente criativa queer. O mais visível dos núcleos e o mais fácil de explorar.",
  "arriving.hoods.principeReal.note":
    "Um bom primeiro passeio se quiseres sentir a cidade sem planear nada.",
  "arriving.hoods.mouraria.tag": "Ativismo · Comunidade",
  "arriving.hoods.mouraria.body":
    "Um bairro que sempre fez espaço a quem vem de fora. Raízes de fado, uma grande comunidade imigrante, e boa parte do ativismo queer da cidade.",
  "arriving.hoods.mouraria.note":
    "Onde grande parte da organização e da ajuda mútua acontece de facto.",
  "arriving.hoods.bairroAlto.tag": "Noite · Artes",
  "arriving.hoods.bairroAlto.body":
    "Bares pequenos, salas de música independente, noites que acabam tarde, e uma longa história queer. É onde a Lisboa queer vai dançar.",
  "arriving.hoods.bairroAlto.note":
    "Barulhento depois das 22h e muito sossegado de manhã.",
  "arriving.hoods.caisDoSodre.tag": "Criativo · Beira-rio",
  "arriving.hoods.caisDoSodre.body":
    "Energia criativa junto ao rio. Estúdios independentes, espaços culturais, e a Pink Street. Onde a Lisboa nova encontra a Lisboa antiga.",
  "arriving.hoods.caisDoSodre.note":
    "Onde fica a Pink Street, a rua de bares queer mais conhecida da cidade.",
  "arriving.hoods.arroios.tag": "Em crescimento · Acessível",
  "arriving.hoods.arroios.body":
    "Mais acessível, mais diverso, e a crescer depressa como casa de quem chega e de gente criativa empurrada para fora do Príncipe Real. Comida excelente, comunidade próxima.",
  "arriving.hoods.arroios.note":
    "Um dos bairros mais diversos da cidade, e um sítio sensato para procurar quarto.",
  "arriving.hoods.marvila.tag": "Industrial · Lisboa nova",
  "arriving.hoods.marvila.body":
    "Armazéns, estúdios, e uma vida criativa mais sossegada. Mais longe, e cada vez mais casa de quem quer espaço para fazer coisas.",
  "arriving.hoods.marvila.note":
    "Bom para estúdios e quartos maiores com renda mais baixa.",

  // ── Saúde. Cada cartão liga a um destino real: um serviço português
  //    oficial, um guia público da QueerPulse, ou o site da própria
  //    organização.
  "arriving.health.eyebrow": "Saúde",
  "arriving.health.title": "Saúde em Lisboa, <em>o que precisas de saber.</em>",
  "arriving.health.intro":
    "Portugal tem um serviço nacional de saúde (SNS) onde te podes inscrever. Os cuidados afirmativos para pessoas trans melhoraram bastante, mas é preciso saber onde ir.",
  "arriving.health.cards.sns.title": "Inscrição no SNS",
  "arriving.health.cards.sns.body":
    "Inscreve-te no Serviço Nacional de Saúde assim que tiveres NIF. Tens direito a médico de família. Pergunta no teu Centro de Saúde: Arroios, Mouraria e Príncipe Real têm todos centros ativos.",
  "arriving.health.cards.sns.linkLabel": "sns.gov.pt",
  "arriving.health.cards.trans.title": "Cuidados afirmativos trans",
  "arriving.health.cards.trans.body":
    "A Lei de Identidade de Género portuguesa é das mais progressistas da Europa, e o SNS presta cuidados de saúde trans, hormonas incluídas. Encontrar profissionais de saúde à vontade com isto é a parte para a qual vale a pena preparar-te.",
  "arriving.health.cards.trans.linkLabel": "O guia de saúde trans",
  "arriving.health.cards.mental.title": "Apoio em saúde mental",
  "arriving.health.cards.mental.body":
    "Mudar de país pesa mesmo quando é a decisão certa: outra língua, outro tipo de visibilidade, e ninguém que te conheça há anos. Há apoio entre pares e opções mais baratas.",
  "arriving.health.cards.mental.linkLabel": "Recursos de saúde mental",
  "arriving.health.cards.crisis.title": "Crise e discriminação",
  "arriving.health.cards.crisis.body":
    "A ILGA Portugal tem uma linha de apoio para pessoas LGBTQ+ em crise ou a viver discriminação ou violência, e pode ligar-te a apoio jurídico. A linha é sobretudo em português, por isso leva contigo alguém que fale, se ajudar.",
  "arriving.health.cards.crisis.linkLabel": "ilga-portugal.pt",

  // ── Habitação. O cartão do mercado não tem link de propósito: descreve uma
  //    situação em vez de apontar para um destino.
  "arriving.housing.eyebrow": "Habitação",
  "arriving.housing.title": "Encontrar onde viver, <em>sem rodeios.</em>",
  "arriving.housing.intro":
    "O mercado de habitação em Lisboa é caro e competitivo. Aqui fica um retrato honesto do que esperar, e de onde pedir ajuda.",
  "arriving.housing.cards.market.title": "Como é o mercado, na realidade",
  "arriving.housing.cards.market.body":
    "As rendas subiram muito nos últimos cinco anos, e um quarto num bairro central é de longe a maior despesa mensal da maioria das pessoas. Define o teu orçamento pelo que está mesmo a ser pedido este mês, no quadro de habitação e nos sites de anúncios. Arroios e Mouraria ainda têm melhor relação preço-qualidade. Os bons anúncios saem em dias, por isso avança depressa quando vires um.",
  "arriving.housing.cards.board.title":
    "Quartos partilhados dentro da comunidade",
  "arriving.housing.cards.board.body":
    "As pessoas da comunidade publicam quartos, subarrendamentos e partilhas no quadro de habitação da QueerPulse. As melhores pistas chegam quase sempre por pessoas.",
  "arriving.housing.cards.board.linkLabel": "O quadro de habitação",
  "arriving.housing.cards.rights.title": "Saber o que estás a assinar",
  "arriving.housing.cards.rights.body":
    "A lei do arrendamento dá-te mais do que uma pessoa senhoria com pressa te vai dizer: quanto pode ser a caução, que pré-aviso te é devido, e o que tem de ficar por escrito.",
  "arriving.housing.cards.rights.linkLabel": "Direitos de quem arrenda",
  "arriving.housing.cards.visas.title": "Residência e casa ao mesmo tempo",
  "arriving.housing.cards.visas.body":
    "Se estás a tratar da autorização de residência ao mesmo tempo que de um contrato de arrendamento, a ordem da papelada conta. O NIF vem primeiro, e quase tudo o resto vem atrás dele.",
  "arriving.housing.cards.visas.linkLabel": "Vistos e residência",
  "arriving.housing.cards.ask.title": "Perguntar em voz alta",
  "arriving.housing.cards.ask.body":
    "Dizer que procuras quarto ou um subarrendamento curto e que chegas no mês que vem é uma coisa perfeitamente normal de publicar aqui. As pessoas respondem. Alguém costuma conhecer alguém.",
  "arriving.housing.cards.ask.linkLabel": "Ir para o fórum",

  // ── Organizações. Cada linha abre o site da própria organização, que se
  //    alcança sem conta na QueerPulse.
  "arriving.orgs.eyebrow": "Organizações",
  "arriving.orgs.title": "Conhece estas <em>três primeiro.</em>",
  "arriving.orgs.intro":
    "Estas três são as mais úteis nas tuas primeiras semanas: para apoio jurídico, saúde mental, ou simplesmente para te ligares à comunidade. Cada uma abre o site da própria organização.",
  "arriving.orgs.items.ilga.body":
    "A principal organização de direitos LGBTQ+ em Portugal. Apoio jurídico, aconselhamento contra discriminação, encaminhamento para habitação, linha de apoio, e programação comunitária. A primeira chamada para qualquer coisa séria.",
  "arriving.orgs.items.opusDiversidades.body":
    "Apoio psicológico, social e jurídico para pessoas LGBTQ+, com atenção especial a pessoas migrantes, pessoas trans e a quem está numa situação vulnerável. Um bom sítio para começar se a mudança ou a nova visibilidade estiverem a pesar.",
  "arriving.orgs.items.redeExAequo.body":
    "Associação LGBTQ+ focada em juventude, com grupos ativos em Lisboa. Apoio entre pares, ativismo, e um espaço tranquilo para quem é mais jovem ou ainda está a descobrir-se.",

  // ── Primeiro passo. Encontros reais que aí vêm, ao vivo nos dois modos.
  //    Esta secção anunciava um cartão fixo datado de 14 de junho de 2026.
  "arriving.firstStep.eyebrow": "O teu primeiro passo",
  "arriving.firstStep.title": "Vai a alguma coisa <em>em pessoa.</em>",
  "arriving.firstStep.intro":
    "Tudo o que está acima ajuda. O que muda mesmo um primeiro mês é entrar numa sala. Aqui fica o que aí vem.",
  "arriving.firstStep.eventMeta": "{hood} · {time}",
  "arriving.firstStep.loading": "A carregar o que aí vem",
  "arriving.firstStep.error":
    "A lista de eventos não carregou agora. Tenta outra vez daqui a pouco.",
  "arriving.firstStep.retry": "Tentar outra vez",
  "arriving.firstStep.empty":
    "Não há nada no calendário neste momento. Aparecem eventos novos quase todas as semanas, por isso vale a pena voltar em breve.",
  "arriving.firstStep.emptyCta": "Ver a página de eventos",
  "arriving.firstStep.allCta": "Ver todos os eventos",
  "arriving.firstStep.locked":
    "O calendário de eventos vive dentro da QueerPulse. Quem faz parte vê o que há esta semana e diz que vai.",

  // ── Comunidades. Comunidades reais, da mesma fonte que a grelha de
  //    descoberta lê, cada uma a ligar à sua própria página.
  "arriving.commQuick.eyebrow": "Por onde começar",
  "arriving.commQuick.title": "Comunidades para <em>quem chega agora.</em>",
  "arriving.commQuick.intro":
    "Comunidades acolhedoras que se encontram presencialmente aqui na cidade. Escolhe uma e aparece duas vezes.",
  "arriving.commQuick.browseCta": "Ver todas as comunidades",
  "arriving.commQuick.loading": "A carregar comunidades",
  "arriving.commQuick.empty":
    "Neste momento não há nada aberto a quem acabou de chegar. Mesmo assim, vale a pena ver a lista completa.",
  "arriving.commQuick.locked":
    "As comunidades vivem dentro da QueerPulse, para que as pessoas da comunidade falem umas com as outras sem plateia.",

  "arriving.outro.title": "Vamos conhecer <em>a comunidade?</em>",
  "arriving.outro.sub":
    "Junta-te à QueerPulse e ganha acesso à rede completa: pessoas, eventos, o quadro, e tudo o resto nesta página.",
  "arriving.outro.memberSub":
    "Encontra um evento perto de ti e conhece pessoas ao vivo enquanto te instalas em Lisboa.",
  "arriving.outro.memberCta": "Explorar eventos",

  // ── Vistos & Residência — conteúdo jurídico/imigração. Traduzido com o
  //    cuidado extra do §6 do brief de i18n: termos oficiais portugueses
  //    (NIF, NISS, AIMA, SNS, Certificado de Registo, união de facto,
  //    Autorização de Residência, IFICI, trabalhador independente, recibos
  //    verdes, Finanças, Segurança Social, Centro de Saúde, Conservatória,
  //    CAPLE/CIPLE) mantidos exatamente como no original — nunca traduzidos
  //    nem adaptados. "Cônjuge" (invariável) usado para "spouse"; "pessoa
  //    parceira" como reformulação neutra para "partner" (prioridade 1 da
  //    ordem de formas inclusivas). As citações de "Community note"
  //    atribuídas a pessoas (nomeadas ou anónimas) e os testemunhos dos
  //    advogados/advogadas avaliados pela comunidade ficam em inglês — são
  //    conteúdo/testemunho, mesmo precedente de `directoryPlaces.ts`.
  "visas.meta.title": "Vistos e residência em Portugal para pessoas LGBTQ+",
  "visas.meta.description":
    "Informação da comunidade sobre vias de visto na UE e fora da UE, autorizações de residência, e imigração para casais do mesmo sexo em Portugal, com escritórios de advocacia de imigração com avaliações. Isto não é aconselhamento jurídico.",
  "visas.hero.eyebrow": "Vistos & Residência · Portugal",
  "visas.hero.title":
    "Portugal, legalmente. <em>O teu caminho para a residência.</em>",
  "visas.hero.sub":
    "Informação prática sobre vistos, residência e cidadania em Portugal, e aquilo que os casais e famílias queer precisam de saber que a informação oficial nem sempre esclarece.",
  "visas.hero.note":
    "Informação da comunidade. Isto não é aconselhamento jurídico. A lei da imigração muda, por isso confirma sempre com uma pessoa especialista.",
  "visas.review.verify":
    "Confirma antes de entregares o pedido. Esta página indica as regras e o organismo que publica cada valor, e não escreve limiares de rendimento nem taxas: esses são revistos todos os anos, e um número desatualizado é a única coisa aqui que te pode custar um pedido.",
  "visas.routePicker.label": "De onde estás a <em>partir?</em>",
  "visas.routePicker.euCitizen.name": "Cidadania da UE / EEE",
  "visas.routePicker.euCitizen.desc":
    "Aplica-se a livre circulação. O registo é simples, mas obrigatório.",
  "visas.routePicker.euCitizen.cta": "Cidadania da UE",
  "visas.routePicker.remoteWorker.name": "Trabalho remoto / rendimento passivo",
  "visas.routePicker.remoteWorker.desc":
    "A viver de poupanças, rendimento de arrendamento, trabalho independente ou emprego remoto.",
  "visas.routePicker.remoteWorker.cta": "Visto D7",
  "visas.routePicker.digitalNomad.name": "Nómada digital",
  "visas.routePicker.digitalNomad.desc":
    "A trabalhar remotamente para uma entidade empregadora não portuguesa, com rendimento mais elevado.",
  "visas.routePicker.digitalNomad.cta": "Nómada Digital (D8)",
  "visas.routePicker.jobOffer.name": "Proposta de emprego em Portugal",
  "visas.routePicker.jobOffer.desc":
    "Tens ou estás à procura de emprego junto de uma entidade portuguesa.",
  "visas.routePicker.jobOffer.cta": "Vistos de Trabalho",
  "visas.routePicker.partner.name": "A juntar-te a uma pessoa parceira aqui",
  "visas.routePicker.partner.desc":
    "A tua pessoa parceira já está em Portugal ou muda-se contigo.",
  "visas.routePicker.partner.cta": "Trazer uma Pessoa Parceira",

  "visas.tabs.eu.label": "Cidadania da UE",
  "visas.tabs.eu.headTitle": "Pessoas cidadãs da <em>UE e do EEE</em>",
  "visas.tabs.eu.headText":
    "Pessoas cidadãs da UE e do EEE têm o direito de viver e trabalhar em Portugal sem visto. Ainda assim precisas de te registar, e, para casais queer, há questões específicas a conhecer sobre trazer uma pessoa parceira de fora da UE.",
  "visas.tabs.eu.card1.eyebrow": "Registo",
  "visas.tabs.eu.card1.title": "Certificado de Registo",
  "visas.tabs.eu.card1.body":
    "Pessoas cidadãs da UE que fiquem mais de 3 meses têm de se registar na Câmara Municipal da sua área. Vais precisar do passaporte, comprovativo de morada e comprovativo de rendimento ou de emprego. O certificado é normalmente emitido no próprio dia. Há uma pequena taxa, definida por cada Câmara: pergunta à tua qual é neste momento.",
  "visas.tabs.eu.card1.tag": "Simples, baixo custo",
  "visas.tabs.eu.card2.eyebrow": "Os teus direitos",
  "visas.tabs.eu.card2.title": "O que a residência na UE te dá",
  "visas.tabs.eu.card2.body":
    "Acesso total ao SNS (com NISS), o direito de trabalhar sem restrições, o direito de votar em eleições locais e europeias, e o direito de trazer familiares. Após 5 anos de residência legal contínua, podes pedir a residência permanente. A cidadania por naturalização pede 7 anos de residência legal a nacionais da UE desde a alteração da Lei da Nacionalidade em 2026: vê o separador Cidadania.",
  "visas.tabs.eu.card3.eyebrow": "Pessoa parceira de fora da UE",
  "visas.tabs.eu.card3.title":
    "Reagrupamento familiar para casais do mesmo sexo",
  "visas.tabs.eu.card3.body":
    "Quando já tiveres o teu Certificado de Registo, a tua pessoa parceira ou cônjuge de fora da UE pede na AIMA o cartão de residência de familiar de cidadão da União. Vai precisar do teu certificado, de prova da relação e do passaporte. Este processo segue as regras europeias de livre circulação, que não fixam um prazo mínimo de residência antes do pedido, e a lei dá à AIMA até 3 meses para emitir o cartão. Confirma os documentos e os tempos de espera atuais em aima.gov.pt.",
  "visas.tabs.eu.card3.tag": "Direitos plenos de parceria",
  "visas.tabs.eu.card3.link": "Detalhes do visto para pessoa parceira",

  "visas.tabs.d7.label": "D7, Rendimento Passivo",
  "visas.tabs.d7.headTitle": "D7, <em>Visto de Rendimento Passivo</em>",
  "visas.tabs.d7.headText":
    'O D7 é o visto de "rendimento passivo" ou de "reforma" de Portugal. Apesar do nome, é usado por qualquer pessoa com rendimento estável de trabalho remoto, trabalho independente, pensões, rendas ou investimentos. Uma das vias mais populares para pessoas queer que se mudam para Portugal.',
  "visas.tabs.d7.card1.eyebrow": "Para quem é",
  "visas.tabs.d7.card1.title": "Elegibilidade",
  "visas.tabs.d7.card1.body":
    "Pessoas de fora da UE que consigam demonstrar um rendimento passivo ou remoto estável. O limiar mínimo de rendimento está indexado ao salário mínimo português, que é revisto todos os anos, e alguns consulados pedem bastante mais. Vê o valor atual na AIMA e no consulado onde vais entregar o pedido, antes de construíres um processo à volta dele. Os pedidos são feitos no consulado português do teu país de origem, antes de chegares.",
  "visas.tabs.d7.card1.tag": "Pede antes de chegar",
  "visas.tabs.d7.card1.link": "O limiar atual em aima.gov.pt",
  "visas.tabs.d7.card2.eyebrow": "O que obténs",
  "visas.tabs.d7.card2.title": "Condições do visto",
  "visas.tabs.d7.card2.body":
    "Visto inicial válido por 4 meses; é trocado por uma autorização de residência de 2 anos (Autorização de Residência) à chegada a Portugal. Renovável por 3 anos, seguida de residência permanente. Tens de passar pelo menos 6 meses por ano em Portugal para a manter. Pessoas parceiras e descendentes a cargo podem ser incluídas.",
  "visas.tabs.d7.card3.eyebrow": "Impostos",
  "visas.tabs.d7.card3.title": "Regime fiscal do IFICI",
  "visas.tabs.d7.card3.body":
    "Portugal substituiu o regime do NHR no final de 2023 pelo regime do IFICI (informalmente chamado NHR 2.0). Está agora direcionado a profissões elegíveis (tecnologia, investigação, artes). Quem tem apenas o D7 deixou de ter acesso automático. O teu rendimento será tributado como o de qualquer pessoa residente comum. Procura aconselhamento fiscal antes de te mudares.",
  "visas.tabs.d7.card3.link": "Contactos de aconselhamento fiscal",
  "visas.tabs.d7.step1.title": "Pede no consulado português do teu país",
  "visas.tabs.d7.step1.text":
    "Entrega comprovativo de rendimento, registo criminal limpo, seguro de saúde e comprovativo de alojamento em Portugal.",
  "visas.tabs.d7.step1.note": "Processamento de 2 a 8 semanas",
  "visas.tabs.d7.step2.title": "Chega a Portugal com o teu visto",
  "visas.tabs.d7.step2.text":
    "Tens 4 meses para fazer a marcação na AIMA e trocar o visto por uma autorização de residência.",
  "visas.tabs.d7.step3.title": "Marcação na AIMA",
  "visas.tabs.d7.step3.text":
    "A AIMA (que substituiu o SEF em 2023) trata das autorizações de residência. Marca com antecedência: as esperas podem ser longas. Leva todos os documentos originais.",
  "visas.tabs.d7.step3.note": "Marca online em aima.gov.pt",
  "visas.tabs.d7.step4.title": "Recebe o teu cartão AR",
  "visas.tabs.d7.step4.text":
    "O teu cartão de Autorização de Residência é o comprovativo da tua residência legal. Guarda-o bem: é usado para tudo.",

  "visas.tabs.d8.label": "Nómada Digital (D8)",
  "visas.tabs.d8.headTitle": "Visto de <em>Nómada Digital (D8)</em>",
  "visas.tabs.d8.headText":
    "O visto D8 de Portugal, introduzido em 2022, foi pensado para quem trabalha remotamente para empresas fora de Portugal ou lhes presta serviços. Tem um limiar de rendimento mais alto do que o D7, mas é cada vez mais popular.",
  "visas.tabs.d8.card1.eyebrow": "Requisitos",
  "visas.tabs.d8.card1.title": "O que precisas para te qualificares",
  "visas.tabs.d8.card1.body":
    "Comprovativo de emprego remoto ou contratos com clientes não portugueses. O requisito de rendimento é normalmente quatro vezes o salário mínimo português, e esse salário é revisto todos os anos, por isso confirma o valor atual na AIMA, mesmo que outra página indique um montante. Seguro de saúde com cobertura em Portugal. Registo criminal limpo. NIF português (nalguns casos pode ser obtido antes do visto).",
  "visas.tabs.d8.card1.tag": "Limiar mais alto do que o D7",
  "visas.tabs.d8.card1.link": "O limiar atual em aima.gov.pt",
  "visas.tabs.d8.card2.eyebrow": "Processo",
  "visas.tabs.d8.card2.title": "Como pedir",
  "visas.tabs.d8.card2.body":
    "Tal como o D7, os pedidos são feitos no consulado português antes da chegada. À chegada, trocas por uma autorização de residência de 2 anos. Podes incluir familiares no pedido, incluindo pessoas parceiras do mesmo sexo, ou pedir mais tarde o reagrupamento familiar, que normalmente exige que tenhas a tua autorização há 2 anos: vê o separador “Trazer uma Pessoa Parceira”.",
  "visas.tabs.d8.card3.eyebrow": "IFICI / Impostos",
  "visas.tabs.d8.card3.title": "Tratamento fiscal",
  "visas.tabs.d8.card3.body":
    "Quem tem D8 e trabalha em funções elegíveis de tecnologia ou investigação pode qualificar-se para o regime IFICI (taxa fixa de 20% de IRS durante até 10 anos). Não é automático: tens de te candidatar e a tua profissão tem de ser elegível. Confirma com uma pessoa especialista fiscal antes de assumires que vais beneficiar.",
  "visas.tabs.d8.card3.link": "Aconselhamento fiscal",

  "visas.tabs.work.label": "Vistos de Trabalho",
  "visas.tabs.work.headTitle": "Vistos de <em>trabalho</em>",
  "visas.tabs.work.headText":
    "Se tens uma proposta de emprego de uma entidade empregadora portuguesa, ou estás à procura de uma, há vias de visto específicas. Estas são geralmente mais diretas do que os vistos de rendimento passivo, mas exigem o envolvimento da entidade empregadora.",
  "visas.tabs.work.card1.eyebrow": "Visto D1",
  "visas.tabs.work.card1.title": "Visto de trabalho",
  "visas.tabs.work.card1.body":
    "A via habitual para pessoas de fora da UE com uma proposta de emprego de uma entidade portuguesa. A entidade empregadora normalmente precisa de mostrar que não conseguiu preencher a vaga com uma pessoa cidadã da UE, embora este requisito seja muitas vezes dispensado na prática para funções qualificadas. Pede no consulado com o teu contrato de trabalho.",
  "visas.tabs.work.card2.eyebrow": "À procura de emprego",
  "visas.tabs.work.card2.title": "Visto de Procura de Emprego",
  "visas.tabs.work.card2.body":
    "Visto de 180 dias que te permite vir a Portugal à procura de trabalho. Exige comprovativo de fundos suficientes e qualificações. Assim que encontrares emprego, podes converter para um visto de trabalho D1 sem sair do país. Útil se quiseres chegar antes de garantir emprego.",
  "visas.tabs.work.card2.tag": "180 dias para encontrar trabalho",
  "visas.tabs.work.card3.eyebrow": "Trabalho independente",
  "visas.tabs.work.card3.title": "Profissional independente (D2)",
  "visas.tabs.work.card3.body":
    "Para freelancers e profissionais independentes que já identificaram clientes ou oportunidades em Portugal. Vais precisar de um plano de negócio e prova de rendimento previsto. Abrir atividade nas Finanças em regime de recibos verdes é a estrutura fiscal que a maioria das pessoas residentes por conta própria usa.",

  "visas.tabs.partner.label": "Trazer uma Pessoa Parceira",
  "visas.tabs.partner.headTitle": "Trazer uma <em>pessoa parceira</em>",
  "visas.tabs.partner.headText":
    "Portugal reconhece o casamento entre pessoas do mesmo sexo, a união de facto e a coabitação de longo prazo. O que isto significa para a residência depende das vossas nacionalidades e da via de visto que estás a usar, mas as notícias da comunidade são, de um modo geral, boas.",
  "visas.tabs.partner.card1.eyebrow": "Casamento entre pessoas do mesmo sexo",
  "visas.tabs.partner.card1.title":
    "Portugal reconhece plenamente o teu casamento",
  "visas.tabs.partner.card1.body":
    "Portugal reconhece o casamento entre pessoas do mesmo sexo desde 2010. Um casamento legal celebrado em qualquer parte do mundo é reconhecido para efeitos de residência em Portugal. O teu cônjuge pode pedir o reagrupamento familiar, seja qual for a sua nacionalidade ou o país onde casaram. Quando podes fazer o pedido depende de há quanto tempo tens a tua autorização de residência: vê “O processo para pessoas parceiras”.",
  "visas.tabs.partner.card1.tag": "Reconhecimento legal pleno",
  "visas.tabs.partner.card2.eyebrow": "Sem casamento",
  "visas.tabs.partner.card2.title": "Pessoas parceiras sem estatuto formal",
  "visas.tabs.partner.card2.body":
    "Sem casamento, a coabitação de longo prazo (união de facto, normalmente 2 ou mais anos) é reconhecida para efeitos de reagrupamento familiar. Tens de documentar a relação: despesas partilhadas, contas conjuntas, correspondência. Casar ou formalizar a união primeiro costuma ser mais simples do ponto de vista administrativo.",
  "visas.tabs.partner.card3.eyebrow":
    "Pessoa cidadã da UE + pessoa parceira de fora da UE",
  "visas.tabs.partner.card3.title": "O acórdão Coman",
  "visas.tabs.partner.card3.body":
    "O acórdão do Tribunal de Justiça da União Europeia de 2018 (Coman v. Roménia) estabeleceu que os Estados-membros da UE têm de reconhecer cônjuges do mesmo sexo de pessoas cidadãs da UE para efeitos de livre circulação, mesmo em países que não têm casamento entre pessoas do mesmo sexo. Na prática, uma pessoa cidadã da UE pode trazer o seu cônjuge do mesmo sexo para Portugal, independentemente da posição do seu país de origem.",
  "visas.tabs.partner.card3.tag": "Proteção do tribunal da UE",
  "visas.tabs.partner.card3.link":
    "Fala com um advogado ou advogada de imigração",
  "visas.tabs.partner.card4.eyebrow": "Reagrupamento familiar",
  "visas.tabs.partner.card4.title": "O processo para pessoas parceiras",
  "visas.tabs.partner.card4.body":
    "Quando já tiveres a tua autorização de residência, pedes na AIMA o reagrupamento familiar com a tua pessoa parceira. Desde a alteração à Lei de Estrangeiros em outubro de 2025, precisas normalmente de 2 anos de residência legal antes de fazeres o pedido. O prazo desce para 15 meses se tiverem vivido em conjunto pelo menos 18 meses antes da mudança, e não há espera se tiverem filhos menores em comum ou se tiveres uma autorização para atividade altamente qualificada, um Cartão Azul UE ou uma autorização de residência para investimento. A AIMA pede o teu título de residência, prova da relação, alojamento adequado e meios de subsistência sem apoios sociais, e tem até 9 meses para decidir, prorrogáveis uma vez em casos excecionais. Confirma as regras em vigor em aima.gov.pt antes de fazeres planos com base numa data.",

  "visas.tabs.citizenship.label": "Cidadania",
  "visas.tabs.citizenship.headTitle":
    "Cidadania & <em>residência permanente</em>",
  "visas.tabs.citizenship.headText":
    "Ao fim de 5 anos de residência legal, podes pedir a residência permanente. Obter a cidadania portuguesa por naturalização demora mais: a Lei da Nacionalidade mudou em 2026 e pede agora 10 anos, ou 7 para nacionais da UE e de países de língua oficial portuguesa.",
  "visas.tabs.citizenship.card1.eyebrow": "Prazo",
  "visas.tabs.citizenship.card1.title": "7 a 10 anos até à cidadania",
  "visas.tabs.citizenship.card1.body":
    "Podes pedir a cidadania portuguesa após 10 anos de residência legal, ou 7 se tiveres a nacionalidade de um país da UE ou de um país de língua oficial portuguesa. Os períodos com título de residência válido somam-se mesmo com interrupções, desde que caibam todos num intervalo de 12 anos (9 para nacionais da UE e de países de língua oficial portuguesa).",
  "visas.tabs.citizenship.card1.tag": "Inclui passaporte da UE",
  "visas.tabs.citizenship.card1.link": "Ler a Lei da Nacionalidade em vigor",
  "visas.tabs.citizenship.card1.body2":
    "Precisas também de um teste ou certificado de língua e cultura portuguesas, de conhecer os direitos e deveres de cidadania e de não teres condenação transitada em julgado em pena de prisão superior a 3 anos pelos crimes graves que a lei enumera.",
  "visas.tabs.citizenship.card1.body3":
    "Os pedidos que já estavam pendentes quando as novas regras entraram em vigor, em maio de 2026, seguem a regra anterior dos 5 anos. Estas regras foram reescritas em 2025 e 2026, por isso lê o texto em vigor antes de fazeres planos com base numa data.",
  "visas.tabs.citizenship.card2.eyebrow": "Residência permanente",
  "visas.tabs.citizenship.card2.title": "Alternativa à cidadania",
  "visas.tabs.citizenship.card2.body":
    "Também podes pedir a residência permanente (Autorização de Residência Permanente) após 5 anos de residência legal. Dá-te o direito de ficar por tempo indeterminado, exige português básico e não mexe na tua nacionalidade. Algumas pessoas escolhem esta via para ficarem só com o passaporte de origem.",
  "visas.tabs.citizenship.card3.eyebrow": "Língua portuguesa",
  "visas.tabs.citizenship.card3.title": "Teste de língua e cultura",
  "visas.tabs.citizenship.card3.body":
    "A cidadania pede agora um teste ou certificado que mostre que conheces a língua e a cultura portuguesas, a história e os símbolos nacionais. Presume-se que nacionais de países de língua oficial portuguesa cumprem a parte da língua. Os exames CAPLE e CIPLE têm sido a prova habitual, ao nível A2; o Governo está a atualizar o regulamento, por isso confirma que testes e níveis contam hoje. O fórum da comunidade tem recomendações de professoras e professores de português queer-friendly.",
  "visas.tabs.citizenship.card3.link": "Recursos de aprendizagem da língua",

  "visas.ground.title": "No <em>terreno</em>",
  "visas.ground.sub":
    "Primeiros passos práticos, seja qual for a tua via de visto.",
  "visas.ground.nif.label": "Primeiro",
  "visas.ground.nif.title": "NIF, número de contribuinte",
  "visas.ground.nif.body":
    "Precisas de um Número de Identificação Fiscal para quase tudo: abrir uma conta bancária, assinar um contrato de arrendamento, contratar um tarifário de telemóvel. Pede-o nas Finanças com o teu passaporte. Pessoas cidadãs da UE: leva o passaporte. Fora da UE: leva o passaporte + comprovativo de morada. Se ainda não estiveres em Portugal, também podes usar um serviço de representante fiscal.",
  "visas.ground.niss.label": "Segundo",
  "visas.ground.niss.title": "NISS, segurança social",
  "visas.ground.niss.body":
    "O teu Número de Identificação de Segurança Social dá-te acesso aos cuidados de saúde do SNS e regista as tuas contribuições. Regista-te no Centro de Emprego e Formação Profissional ou na Segurança Social da tua área. Precisas dele para teres acesso a consultas do SNS.",
  "visas.ground.aima.label": "Local-chave",
  "visas.ground.aima.title": "AIMA",
  "visas.ground.aima.body":
    "A AIMA (Agência para a Integração, Migrações e Asilo) substituiu o SEF em outubro de 2023. Trata de todas as autorizações de residência, renovações e pedidos de reagrupamento familiar. Faz o agendamento online em aima.gov.pt. As esperas são longas, por isso marca assim que chegares.",
  "visas.ground.sns.label": "Saúde",
  "visas.ground.sns.title": "Acesso ao SNS",
  "visas.ground.sns.body":
    "Inscreve-te no Centro de Saúde da tua área para teres médico de família, com o teu cartão AR ou o certificado de registo da UE, mais o NISS. Os tempos de espera são longos. Muitas pessoas da comunidade usam seguro de saúde privado a par do acesso ao SNS. Na página de Bem-estar encontras profissionais de saúde queer-friendly.",

  "visas.lawyers.title":
    "<em>Advocacia de imigração</em> avaliada pela comunidade",
  "visas.lawyers.emptyBody":
    "Estamos a construir um diretório de advocacia de imigração LGBTQ+-friendly, avaliado pela comunidade. Ainda não está pronto. Até lá, as melhores recomendações vêm de pessoas que já passaram pelo processo. Pergunta no tópico do fórum sobre vistos.",
  "visas.lawyers.forumCta": "Pergunta no fórum de vistos",

  "visas.outro.title": "Estás a construir uma vida <em>aqui.</em>",
  "visas.outro.sub": "A papelada é temporária. A comunidade é permanente.",
  "visas.outro.settlingCta": "Guia para te instalares",
  "visas.outro.askCta": "Pergunta à comunidade",

  // ── Mapa (guia da cidade queer de Lisboa) — chrome de página/filtros/
  //    barra lateral. Nomes/moradas/horários/notas de espaços
  //    (`map.data.ts`) são conteúdo de diretório de negócios — ficam em
  //    inglês, mesmo precedente de `directoryPlaces.ts`. Nomes de bairros
  //    são nomes próprios de Lisboa — mantidos iguais. Os ids de `type`/
  //    `vibe` mantêm-se como strings canónicas em inglês (valores
  //    guardados/de filtro); só os rótulos apresentados abaixo são
  //    traduzidos.
  "map.filter.type.all": "Todos",
  "map.filter.type.bar": "Bar",
  "map.filter.type.club": "Discoteca",
  "map.filter.type.cafe": "Café",
  "map.filter.type.clinic": "Clínica",
  "map.filter.type.bookshop": "Livraria",
  "map.filter.type.sauna": "Sauna",
  "map.filter.type.communitySpace": "Comunidade",
  "map.filter.type.barbershop": "Barbearia / Cabeleireiro",
  "map.filter.type.gym": "Ginásio",
  "map.sidebar.allVenues": "Todos os espaços",
  "map.sidebar.acrossLisbon": "Por toda a Lisboa · {count}",
  "map.sidebar.venueCount_one": "<b>{count}</b> espaço",
  "map.sidebar.venueCount_other": "<b>{count}</b> espaços",
  "map.sidebar.clear": "Limpar",
  "map.sidebar.backToAll": "Todos os espaços",
  "map.sidebar.empty": "Nenhum espaço corresponde a estes filtros.",
  "map.jumpToList": "Ver a lista · {count}",
  "map.fullscreen.enter": "Ecrã completo",
  "map.fullscreen.exit": "Sair do ecrã completo",
  "map.venueCard.beenCount_one": "<b>{count}</b> pessoa já esteve aqui",
  "map.venueCard.beenCount_other": "<b>{count}</b> pessoas já estiveram aqui",
  "map.venueCard.beenThere": "Já estiveste aqui",
  "map.venueCard.markBeen": "Já estive aqui",
  "map.venueCard.accessible": "Acesso para cadeira de rodas",
  "map.mapError":
    "Não foi possível carregar o mapa. A lista de espaços abaixo continua a funcionar.",
  "map.mapLoading": "A dar <em>vida</em> ao mapa…",
  "map.pinAria": "{name}, {type}",
  "map.pin.meetingPoint": "Ponto de encontro",
  "map.clusterAria_one": "{count} espaço aqui, ampliar",
  "map.clusterAria_other": "{count} espaços aqui, ampliar",

  // ── Local — explorador combinado de locais em lista/mapa.
  "local.cat.nightlife": "Noite",
  "local.view.list": "Lista",
  "local.view.map": "Mapa",
  "local.view.online": "Online",
  "local.view.toggleAria": "Escolher vista de lista, mapa ou online",
  "local.card.seeFullDetails": "Ver detalhes",
  "local.filter.searchPlaceholder": "Pesquisar espaços e locais…",
  "local.filter.categoryLabel": "Tipo de lugar",
  "local.filter.refine": "Refinar",
  "local.filter.verifiedSafeSpaces": "Espaços seguros verificados",
  "local.filter.ownedByLabel": "Quem gere",
  "local.filter.ownedByNote":
    "Nas palavras de quem gere cada espaço. Escolhe mais do que uma para ver os sítios que correspondem a qualquer uma.",
  "local.filter.filters": "Filtros",
  "local.filter.hideFilters": "Ocultar filtros",
  "local.filter.quickFiltersLabel": "Filtros rápidos",
  "local.filter.openNow": "Aberto agora",
  "local.filter.outAndAbout": "Itinerante",
  "local.filter.adult": "Mostrar lojas 18+",
  "local.filter.adultActive": "Lojas 18+ visíveis",
  "local.filter.categoryLabelOnline": "O que vendem",
  "local.filter.accessLabel": "Necessidades de acesso",
  "local.filter.accessNote":
    "Mostra os locais que responderam sim a tudo o que escolheres. Um local sobre o qual ninguém perguntou fica de fora dos resultados.",
  "local.filter.entryLabel": "Como entrar",
  "local.filter.entryNote":
    "Escolhe uma opção. Um espaço sobre o qual ninguém nos disse nada fica de fora.",
  "local.filter.payLabel": "Formas de pagamento",
  "local.filter.payNote":
    "Mostra espaços que aceitam todas as formas que escolheres.",
  "local.filter.langLabel": "Idiomas",
  "local.filter.langNote":
    "Mostra espaços onde se fala qualquer um dos idiomas que escolheres.",
  "local.filter.practiceLabel": "Práticas de inclusão",
  "local.filter.practiceNote":
    "Mostra espaços que seguem todas as práticas que escolheres, nas palavras deles.",
  "local.filter.moreFilters.show": "Mostrar mais filtros",
  "local.filter.languages.showMore": "Mostrar mais idiomas",
  "local.filter.languages.showFewer": "Mostrar menos idiomas",
  "local.filter.moreFilters.hide": "Ocultar mais filtros",
  "local.filter.moreFilters.label": "Detalhes e comodidades",
  "local.filter.moreFilters.note":
    "Mostra espaços que disseram sim a tudo o que escolheres.",
  // Mostrado sob o controlo de ordenação enquanto a localização está ligada,
  // a dizer o que a posição faz pela ordenação escolhida. As duas funcionam
  // em conjunto; nenhuma substitui a outra.
  "local.filter.sortNoteHood":
    "Os bairros estão ordenados pela proximidade, e os locais dentro de cada um também.",
  "local.filter.sortNoteName":
    "Ordem alfabética. A tua localização continua a mostrar o tempo a pé em cada cartão.",
  // ── Usar a minha localização. Opcional, reversível e nunca sai do dispositivo.
  "local.nearMe.on": "Usar a minha localização",
  "local.nearMe.off": "Desligar a minha localização",
  "local.nearMe.asking": "A localizar-te…",
  "local.nearMe.privacy": "A tua localização fica neste dispositivo.",
  "local.nearMe.onNote":
    "Os tempos a pé estão ligados. A tua localização fica neste dispositivo.",
  "local.nearMe.denied":
    "A localização está desligada para este site. Podes voltar a ligá-la nas definições do navegador.",
  "local.nearMe.timeout":
    "Isto demorou demasiado. Tenta de novo quando quiseres.",
  "local.nearMe.unavailable":
    "O teu dispositivo não conseguiu perceber onde estás neste momento.",
  "local.nearMe.deniedRecoverable":
    "A localização está desligada para este site. Carrega no botão para a voltares a permitir.",
  "local.nearMe.help.open": "Mostra-me como",
  "local.nearMe.help.stillOff": "Continua sem funcionar?",
  "local.nearMe.help.title": "Volta a ligar a tua localização",
  "local.nearMe.help.sub":
    "O teu navegador está a bloquear a localização para este site, e só tu podes mudar isso. É aqui que fica a definição.",
  "local.nearMe.help.chromium.title": "No Chrome, Edge ou Brave",
  "local.nearMe.help.chromium.step1":
    "Clica no ícone no início da barra de endereço para ver as <b>informações do site</b>.",
  "local.nearMe.help.chromium.step2":
    "Liga a <b>Localização</b> ou muda-a para <b>Permitir</b>.",
  "local.nearMe.help.chromium.step3":
    "Volta aqui e carrega em <b>Tentar de novo</b>.",
  "local.nearMe.help.safari.title": "No Safari",
  "local.nearMe.help.safari.step1":
    "Na barra de menus, escolhe <b>Safari</b> e depois <b>Definições</b>.",
  "local.nearMe.help.safari.step2":
    "Abre o separador <b>Sites</b> e escolhe <b>Localização</b> na lista à esquerda.",
  "local.nearMe.help.safari.step3":
    "Muda este site para <b>Perguntar</b> ou <b>Permitir</b> e carrega em <b>Tentar de novo</b>.",
  "local.nearMe.help.firefox.title": "No Firefox",
  "local.nearMe.help.firefox.step1":
    "Clica no ícone de <b>permissões</b> no início da barra de endereço.",
  "local.nearMe.help.firefox.step2":
    "Remove o bloqueio ao lado de <b>Aceder à tua localização</b>.",
  "local.nearMe.help.firefox.step3":
    "Recarrega a página e clica em <b>Usar a minha localização</b>.",
  "local.nearMe.help.ios.title": "No iPhone ou iPad",
  "local.nearMe.help.ios.step1":
    "No Safari, abre o <b>menu da página</b> ao lado do endereço e escolhe <b>Definições do site</b>.",
  "local.nearMe.help.ios.step2":
    "Muda a <b>Localização</b> para <b>Perguntar</b> ou <b>Permitir</b>.",
  "local.nearMe.help.ios.step3":
    "Usas outro navegador? Abre <b>Definições</b>, depois <b>Apps</b>, escolhe esse navegador e permite a <b>Localização</b>.",
  "local.nearMe.help.android.title": "No Android",
  "local.nearMe.help.android.step1":
    "Toca no ícone no início da barra de endereço para ver as <b>informações do site</b>.",
  "local.nearMe.help.android.step2":
    "Toca em <b>Autorizações</b> e liga a <b>Localização</b>.",
  "local.nearMe.help.android.step3":
    "Volta aqui e toca em <b>Tentar de novo</b>.",
  "local.nearMe.help.other.title": "No teu navegador",
  "local.nearMe.help.other.step1":
    "Abre as <b>definições do site</b> desta página, normalmente a partir do ícone no início da barra de endereço.",
  "local.nearMe.help.other.step2":
    "Muda a <b>Localização</b> para <b>Permitir</b> ou <b>Perguntar</b>.",
  "local.nearMe.help.other.step3":
    "Volta aqui e carrega em <b>Tentar de novo</b>.",
  "local.nearMe.help.systemTitle": "Continua desligada?",
  "local.nearMe.help.system.mac":
    "O teu Mac pode desligar a localização para um navegador inteiro. Abre <b>Definições do Sistema</b>, depois <b>Privacidade e segurança</b>, depois <b>Serviços de localização</b>, e liga o teu navegador.",
  "local.nearMe.help.system.windows":
    "O Windows pode desligar a localização para todas as apps. Abre <b>Definições</b>, depois <b>Privacidade e segurança</b>, depois <b>Localização</b>, e liga os serviços de localização.",
  "local.nearMe.help.system.ios":
    "O teu dispositivo pode desligar a localização para o Safari inteiro. Abre <b>Definições</b>, depois <b>Privacidade e segurança</b>, depois <b>Serviços de localização</b>, e muda <b>Sites no Safari</b> para <b>Durante a utilização da app</b>.",
  "local.nearMe.help.system.android":
    "O teu telemóvel pode desligar a localização por completo. Desliza para baixo a partir do topo do ecrã e confirma que a <b>Localização</b> está ligada.",
  "local.nearMe.help.system.other":
    "O teu dispositivo também pode desligar a localização para todas as apps. Vê as definições de privacidade ou de localização e carrega em <b>Tentar de novo</b>.",
  "local.nearMe.help.tryAgain": "Tentar de novo",
  "local.nearMe.walkChip": "{minutes} min a pé",
  "local.nearMe.walkAria": "Cerca de {minutes} minutos a pé de ti",
  "local.filter.showResults_one": "Ver {count} lugar",
  "local.filter.showResults_other": "Ver {count} lugares",
  "local.filter.showResultsOnline_one": "Ver {count} negócio",
  "local.filter.showResultsOnline_other": "Ver {count} negócios",
  "local.venue.back": "Voltar ao mapa",
  "local.venue.address": "Morada",
  "local.venue.hours": "Horário",
  "local.venue.accessible": "Acesso para cadeira de rodas",
  "local.venue.onMap": "Ver no mapa",
  "local.venue.been_one": "{count} pessoa já esteve aqui",
  "local.venue.been_other": "{count} pessoas já estiveram aqui",

  // ── Constituição: texto de governação constitucional. Descreve apenas o
  //    que a QueerPulse faz hoje: todas as regras que o sistema não
  //    implementa (escalões pagos, assembleia, círculos, percentagens de
  //    orçamento, limites de parcerias, condições de expansão, dissolução,
  //    votos de alteração) eram inventadas e foram removidas. Um artigo diz
  //    com clareza quando uma regra ainda está a ser redigida. Números de
  //    versão, datas de adoção e alegações de autoria só entram aqui quando
  //    houver uma adoção real. "Pessoa-membro"/"pessoas-membro" (nunca
  //    "Membro/s") por indicação do glossário.
  "constitution.meta.title":
    "A constituição da QueerPulse: o que já está escrito",
  "constitution.meta.description":
    "A constituição da QueerPulse em linguagem simples: finalidade, adesão, votos de confiança, decisões e moderação como funcionam hoje, com as regras ainda em redação assinaladas como tal.",
  "constitution.artNumLabel": "Artigo",
  "constitution.hero.eyebrow": "Constituição · rascunho de trabalho",
  "constitution.hero.title": "O <em>regulamento,</em> até onde está escrito.",
  "constitution.hero.dek1":
    "A carta de trabalho do <b>coletivo de pessoas voluntárias</b> que gere a QueerPulse. Não é um documento jurídico, e ainda não existe nenhuma empresa ou associação registada por trás da QueerPulse.",
  "constitution.hero.dek2":
    "É intencionalmente curta e descreve apenas como a QueerPulse funciona hoje. Quando uma regra ainda está a ser redigida, o artigo diz-o. Tudo o que exige mais detalhe está no Código de Conduta.",

  "constitution.art1.toc": "I · Objeto",
  "constitution.art1.title": "Objeto",
  "constitution.art1.clause1":
    "A QueerPulse existe para prestar <strong>apoio profissional, social, cultural e material</strong> a pessoas LGBTQ+ na cidade de Lisboa.",
  "constitution.art1.clause2":
    "A QueerPulse funciona <strong>sem fins lucrativos,</strong> como um coletivo de pessoas voluntárias. Ainda não é uma empresa nem uma associação registada. Se isso alguma vez mudar, este documento muda também.",

  "constitution.art2.toc": "II · Pessoas da comunidade",
  "constitution.art2.title": "Pessoas da comunidade",
  "constitution.art2.clause1":
    "Faz parte da <strong>comunidade</strong> quem entrou por convite ou através de um pedido analisado pela nossa equipa e aceitou o Código de Conduta.",
  "constitution.art2.clause2":
    "Fazer parte da comunidade não tem custo nem escalões, por agora. Todas as pessoas da comunidade têm o mesmo estatuto.",
  "constitution.art2.clause3":
    "Nenhuma característica de uma pessoa da comunidade (incluindo idade, nacionalidade, língua, identidade, ocupação ou visibilidade) afeta os seus direitos de voto ou o modo como a moderação a trata.",

  "constitution.art3.toc": "III · Votos de confiança",
  "constitution.art3.title": "Votos de confiança",
  "constitution.art3.clause1":
    "Quem já faz parte da comunidade pode dar um <strong>voto de confiança</strong> a pessoas novas e convidar pessoas para entrar.",
  "constitution.art3.clause2":
    "Cada pessoa da comunidade tem um limite mensal de convites e um limite diário de votos de confiança. A nossa equipa define os limites, e eles existem para que um voto de confiança continue a ter peso.",

  "constitution.art4.toc": "IV · Decisões",
  "constitution.art4.title": "Como se <em>decide</em>",
  "constitution.art4.clause1":
    "A QueerPulse ainda não tem assembleia. Um órgão que decida em nome de toda a comunidade está <strong>a ser redigido,</strong> e, até existir, este documento não descreve nenhum.",
  "constitution.art4.clause2":
    "As pessoas da comunidade já podem abrir uma moção na página de Governação. Uma moção precisa de coassinaturas de outras pessoas da comunidade para chegar a votação, a nossa equipa analisa-a primeiro, e cada moção mostra a sua contagem e o seu resultado.",

  "constitution.art5.toc": "V · Equipa e conselho",
  "constitution.art5.title": "A equipa e o <em>conselho</em>",
  "constitution.art5.clause1":
    "O funcionamento do dia a dia, moderação incluída, está a cargo da equipa voluntária.",
  "constitution.art5.clause2":
    "Um conselho consultivo está <strong>a ser nomeado.</strong> Os seus lugares aparecem na página de Governação assim que forem preenchidos. Grupos permanentes para áreas como apoios ou trabalho editorial ainda estão a ser redigidos.",

  "constitution.art6.toc": "VI · Dinheiro",
  "constitution.art6.title": "Dinheiro",
  "constitution.art6.clause1":
    "As regras sobre como o dinheiro é recebido e gasto, incluindo quanto tem de ir para programas da comunidade, estão <strong>a ser redigidas.</strong> Este documento ainda não fixa nenhuma percentagem.",
  "constitution.art6.clause2":
    "As finanças que a equipa publicar aparecem na secção de Finanças da página de Governação e no Relatório de Transparência. Os valores são introduzidos pela equipa voluntária.",

  "constitution.art7.toc": "VII · Expressão",
  "constitution.art7.title": "Expressão e <em>moderação</em>",
  "constitution.art7.clause1":
    "A comunidade é moderada de acordo com o Código de Conduta.",
  "constitution.art7.clause2":
    "<strong>A QueerPulse não toma medidas contra as críticas que lhe são feitas.</strong> O Código de Conduta põe a crítica à plataforma, e também a quem a gere, entre as coisas em que a moderação não toca.",
  "constitution.art7.clause3":
    "As decisões de moderação podem ser contestadas <strong>uma vez,</strong> junto de uma pessoa moderadora que não tenha participado na decisão original. A proporção de decisões revertidas em recurso é contada a partir do registo de moderação e publicada no Relatório de Transparência.",

  "constitution.art8.toc": "VIII · Remoção",
  "constitution.art8.title": "Remoção",
  "constitution.art8.clause1":
    "Uma pessoa da comunidade só pode ser removida através da escada de aplicação descrita no §04 do Código de Conduta.",
  "constitution.art8.clause2":
    "A remoção pode ser contestada <strong>uma vez,</strong> junto de uma pessoa moderadora que não tenha participado na decisão original. Os prazos estão no Código de Conduta.",
  "constitution.art8.clause3":
    "Os dados de uma pessoa removida da comunidade são tratados como descreve a Política de Privacidade.",

  "constitution.art9.toc": "IX · Ainda em redação",
  "constitution.art9.title": "Ainda <em>em redação</em>",
  "constitution.art9.clause1":
    "Parcerias com outras organizações, abrir a QueerPulse noutras cidades, dissolver o coletivo e alterar este documento ainda não têm regras nesta Constituição.",
  "constitution.art9.clause2":
    "Tudo o que está acima descreve como a QueerPulse funciona hoje. Quando uma regra mudar, esta página muda com ela.",

  "constitution.footer.version":
    "<b>Rascunho de trabalho.</b> Muda à medida que a QueerPulse muda.",
  "constitution.footer.readCodeOfConduct": "Ler o Código de Conduta",

  // ── Biblioteca de Recursos — chrome de página/filtros/cartão. Os registos
  //    de `ORGANISATIONS` (nome/descrição/etiquetas — uma pequena lista com
  //    curadoria de organizações externas reais, mantida à parte da grade
  //    editorial de guias) é conteúdo de diretório, mesmo precedente de
  //    `directoryPlaces.ts` / da página Plataformas abaixo — ficam em
  //    inglês. `LIBRARY_SUBPAGES` (rótulo/descrição) é chrome curto de
  //    apresentação, escrito pela plataforma — traduzido.
  //    CNT-11: a grade de guias em si é dados reais, servidos pelo backend —
  //    o seu chrome de pesquisa/filtro/cartão vive nas chaves partilhadas
  //    `resources:library.*` (ver resources.ts) para não duplicar por catálogo.
  "resourceLibrary.meta.title":
    "Recursos queer em Lisboa: saúde, apoio jurídico, habitação e dinheiro",
  "resourceLibrary.meta.description":
    "Coisas que realmente ajudam: guias escritos pela comunidade e uma pequena lista de organizações de confiança, para saúde, apoio jurídico, habitação, finanças e vida trans na Lisboa queer.",
  "resourceLibrary.hero.eyebrow": "Biblioteca de Recursos",
  "resourceLibrary.hero.title": "Coisas que <em>realmente ajudam.</em>",
  "resourceLibrary.hero.sub":
    "Guias mantidos pela comunidade, organizações, contactos e ferramentas da QueerPulse, tudo num só lugar pesquisável.",
  "resourceLibrary.stats.resources": "recursos",
  "resourceLibrary.stats.categories": "categorias",
  "resourceLibrary.stats.communityLabel": "Comunidade",
  "resourceLibrary.stats.maintained": "mantida",
  "resourceLibrary.search.placeholder": "Pesquisa recursos…",
  "resourceLibrary.results_one": "{count} resultado",
  "resourceLibrary.results_other": "{count} resultados",
  "resourceLibrary.empty":
    "Nenhum recurso corresponde. Tenta um filtro mais amplo.",
  "resourceLibrary.emptyUnreviewed":
    "Ainda nenhum guia passou pela revisão editorial. Um guia aparece aqui assim que alguém da equipa editorial o ler de ponta a ponta e confirmar que está correto.",
  "resourceLibrary.card.visitSite": "Visitar site",
  "resourceLibrary.orgs.title":
    "Organizações que fazem isto <em>todos os dias.</em>",
  "resourceLibrary.orgs.lead":
    "Uma pequena lista de organizações de Lisboa e de âmbito nacional em que confiamos, para o apoio que a QueerPulse não presta diretamente.",
  "resourceLibrary.outro.title": "Sabes de algo que <em>falta?</em>",
  "resourceLibrary.outro.sub":
    "Todos os recursos aqui foram adicionados por uma pessoa da comunidade. Se algo te ajudou e não está listado, conta-nos.",
  "resourceLibrary.outro.cta": "Sugerir um recurso",
  "resourceLibrary.subpages.eyebrow": "Aprender & pertencer",
  "resourceLibrary.subpages.title": "Começa pelo básico",
  "resourceLibrary.subpages.queer101.label": "Queer 101",
  "resourceLibrary.subpages.queer101.blurb":
    "Acabaste de chegar? Começa pelo básico: identidades, linguagem e comunidade.",
  "resourceLibrary.subpages.glossary.label": "Glossário",
  "resourceLibrary.subpages.glossary.blurb":
    "Definições em linguagem simples para as palavras que a comunidade usa.",
  "resourceLibrary.subpages.intersectionality.label": "Interseccionalidade",
  "resourceLibrary.subpages.intersectionality.blurb":
    "Como as identidades sobrepostas moldam as nossas experiências, e a nossa organização coletiva.",
  "resourceLibrary.loadError.title": "Não conseguimos carregar os guias",
  "resourceLibrary.loadError.description":
    "A biblioteca não carregou. É um problema de ligação e não diz nada sobre o que revimos. Tenta outra vez daqui a pouco.",

  // ── Plataformas (a rede queer mais alargada) — chrome de página/filtros.
  //    Os registos de `PLATFORMS` (nome/descrição — apps/organizações
  //    externas nomeadas) são conteúdo de diretório, mesmo precedente da
  //    Biblioteca de Recursos acima — ficam em inglês.
  "platforms.meta.title": "Plataformas e organizações queer a conhecer",
  "platforms.meta.description":
    "Um diretório de aplicações de namoro, media, redes profissionais e organizações de defesa de direitos úteis a pessoas queer, incluindo grupos portugueses como a ILGA Portugal.",
  "platforms.hero.eyebrow": "Plataformas queer",
  "platforms.hero.title": "A rede <em>queer</em> mais alargada.",
  "platforms.hero.sub":
    "Aplicações, media, redes profissionais e organizações de defesa de direitos genuinamente úteis para pessoas queer, para além da própria QueerPulse.",
  "platforms.filter.all": "Todas",
  "platforms.filter.dating": "Namoro & Social",
  "platforms.filter.media": "Notícias & Media",
  "platforms.filter.professional": "Redes Profissionais",
  "platforms.filter.advocacy": "Defesa de Direitos",
  "platforms.filter.health": "Saúde & Bem-estar",
  "platforms.filter.portugal": "Portugal & Lisboa",
  "platforms.note.body":
    "<b>Uma nota sobre esta lista:</b> Incluímos plataformas que consideramos genuinamente úteis para pessoas queer. Não estamos a dar aval às práticas de nenhuma empresa. Faz sempre as tuas próprias escolhas informadas sobre dados, segurança e privacidade, especialmente em aplicações de namoro e redes sociais.",
  "platforms.outro.title": "Falta alguma coisa? <em>Diz-nos.</em>",
  "platforms.outro.sub":
    "Conheces uma plataforma, recurso ou comunidade que devia estar aqui? Sugere-a e nós adicionamo-la ao diretório.",
  "platforms.outro.cta": "Sugerir uma plataforma",

  // ── Candidatura a Parceiro — chrome do formulário "Candidata-te a
  //    parceria". Todo o texto é escrito pela plataforma (formulário/
  //    validação). `REGION_OPTIONS`/`DEFAULT_REGION_LABEL` mantêm o id
  //    canónico de `Region` ("pt"/"eu"/"int") como valor guardado; só o
  //    rótulo apresentado é traduzido (i18n brief §5.1).
  // PRD-266 / PRD-263: ver as notas no catálogo EN.
  "submitPartner.signedOut.title": "Entra na conta para te candidatares",
  "submitPartner.signedOut.body":
    "Uma candidatura a parceria fica ligada a uma conta, porque é aí que a resposta aparece. Entra e trazemos-te de volta a esta página com o que já escreveste.",
  "submitPartner.signedOut.signInCta": "Entrar e continuar",
  "submitPartner.signedOut.contactCta": "Só fazer uma pergunta",

  "partnerProfileEdit.meta.title": "O perfil da tua organização",
  "partnerProfileEdit.meta.description":
    "Mantém atualizada a página pública da tua organização na QueerPulse: contactos, descrição, etiquetas e financiamento.",
  "partnerProfileEdit.hero.eyebrow": "Parcerias · O teu perfil",
  "partnerProfileEdit.hero.title": "Mantém a tua página <em>verdadeira.</em>",
  "partnerProfileEdit.hero.sub":
    "Esta é a página que as pessoas encontram quando te procuram. Muda o que mudou, guarda, e fica no ar.",
  "partnerProfileEdit.empty.title": "Não geres nenhum perfil de parceria",
  "partnerProfileEdit.empty.body":
    "Esta página é para organizações já aprovadas como parceiras. Se a tua foi aprovada e não a vês aqui, pede-nos que passemos o perfil para a tua conta.",
  "partnerProfileEdit.empty.applyCta": "Candidatar a parceria",
  "partnerProfileEdit.picker.label": "Que organização?",
  "partnerProfileEdit.staffFields.title": "Definido pela equipa de parcerias",
  "partnerProfileEdit.staffFields.tier": "Nível de parceria",
  "partnerProfileEdit.staffFields.since": "Parceria desde",
  "partnerProfileEdit.staffFields.eyebrow": "Antetítulo do cartão",
  "partnerProfileEdit.staffFields.note":
    "Estes quatro campos dizem algo sobre a nossa relação, por isso definimo-los em conjunto. Pede-nos e alteramos.",
  "partnerProfileEdit.fields.regionLabel.label":
    "Região, tal como deve aparecer",
  "partnerProfileEdit.fields.regionLabel.helper":
    'As palavras impressas no teu cartão, por exemplo "Portugal" ou "Lisboa e Setúbal".',
  "partnerProfileEdit.fields.about.label": "Sobre a tua organização",
  "partnerProfileEdit.fields.about.helper":
    "Alguns parágrafos, separados por uma linha em branco. É o texto longo da tua página.",
  "partnerProfileEdit.fields.funding.label": "Como se financiam",
  "partnerProfileEdit.fields.funding.helper":
    "As pessoas leem isto. Diz de onde vem o dinheiro, com clareza.",
  "partnerProfileEdit.fields.phone.label": "Telefone",
  "partnerProfileEdit.fields.phoneNote.label": "Quando ligar",
  "partnerProfileEdit.fields.phoneNote.helper":
    'Por exemplo "Dias úteis, das 14:00 às 20:00". Deixa em branco se a linha estiver sempre aberta.',
  "partnerProfileEdit.actions.save": "Guardar alterações",
  "partnerProfileEdit.actions.saving": "A guardar\u2026",
  "partnerProfileEdit.actions.viewPublic": "Ver a tua página pública",
  "partnerProfileEdit.savedToast":
    "Guardado. A tua página pública está atualizada.",
  "partnerProfileEdit.errorToast": "Não foi possível guardar o teu perfil.",
  "submitPartner.hero.eyebrow": "Parcerias · Candidatura",
  "submitPartner.hero.title": "Candidata-te a <em>parceria.</em>",
  "submitPartner.hero.sub":
    "As parcerias da QueerPulse são operacionais e de mãos na massa. Conta-nos quem és e o que fazes, com honestidade, e vamos ler cada palavra.",
  "submitPartner.success.title": "Candidatura",
  "submitPartner.success.em": "recebida.",
  "submitPartner.success.closeLabel": "Voltar às parcerias",
  "submitPartner.success.step1": "Aguarda revisão da equipa de parcerias",
  "submitPartner.success.step2":
    "Lemos todas as candidaturas, por mais toscas que sejam",
  "submitPartner.success.step3":
    "Entraremos em contacto: um sim, um ainda não, ou uma pergunta",
  "submitPartner.success.body":
    "Agradecemos o teu contacto. A tua candidatura foi entregue. Nada fica público até termos falado contigo sobre ela.",
  "submitPartner.actions.sending": "A enviar…",
  "submitPartner.actions.submit": "Submeter candidatura",
  "submitPartner.actions.cancel": "Cancelar",

  "submitPartner.fields.sectionOrg": "A tua organização",
  "submitPartner.fields.name.label": "Nome da organização",
  "submitPartner.fields.name.placeholder": "ex.: Casa T",
  "submitPartner.fields.orgType.label": "Tipo de organização",
  "submitPartner.fields.orgType.helper":
    "Só o tipo de organização. Nós acrescentamos o rótulo “Parceiro ·”.",
  "submitPartner.fields.orgType.placeholder":
    "ex.: Clínica de saúde comunitária",
  "submitPartner.fields.city.label": "Cidade / base",
  "submitPartner.fields.city.placeholder": "ex.: Lisboa",
  "submitPartner.fields.region.label": "Região",
  "submitPartner.fields.logo.label": "Iniciais do logótipo",
  "submitPartner.fields.logo.derivedHelper":
    "Preenchido a partir do nome. Edita se preferires escolher tu as iniciais.",
  "submitPartner.fields.logo.placeholder": "ex.: CT",
  "submitPartner.fields.sectionPitch": "A apresentação",
  "submitPartner.fields.tagline.label": "Frase-síntese",
  "submitPartner.fields.tagline.helper":
    "A frase única que resume o que fazem.",
  "submitPartner.fields.tagline.placeholder":
    "Um espaço de acolhimento em Lisboa onde ninguém espera a sós por cuidados.",
  "submitPartner.fields.desc.label": "Descrição breve",
  "submitPartner.fields.desc.helper":
    "Uma ou duas frases mostradas no cartão da listagem.",
  "submitPartner.fields.desc.placeholder":
    "O que a organização faz, em linguagem simples, e quem serve em Lisboa.",
  "submitPartner.fields.tags.label": "Etiquetas",
  "submitPartner.fields.tags.pickerHelper":
    "Escolhe até 3 que se ajustem ao vosso trabalho.",
  "submitPartner.fields.tags.count": "{count}/{max}",
  "submitPartner.fields.sectionContact": "Como te contactar",
  "submitPartner.fields.website.label": "Website",
  "submitPartner.fields.website.placeholder": "ex.: casat.pt",
  "submitPartner.fields.email.label": "Email de contacto",
  "submitPartner.fields.email.placeholder": "ex.: ola@casat.pt",
  "submitPartner.fields.requiredError": "Este campo é obrigatório.",
  "submitPartner.form.sinceDefault": "Candidatura · {year}",

  "submitPartner.region.pt": "Portugal",
  "submitPartner.region.eu": "Europa",
  "submitPartner.region.int": "Internacional",

  "submitPartner.tips.readEvery.title": "Lemos todas as candidaturas",
  "submitPartner.tips.readEvery.body":
    "As parcerias aqui são operacionais e de mãos na massa. Conta-nos o que a tua organização realmente faz e a quem serve, em termos concretos.",
  "submitPartner.tips.sharedValues.title":
    "Construído sobre valores partilhados",
  "submitPartner.tips.sharedValues.body":
    "Damos prioridade a organizações que colocam no centro as identidades marginalizadas dentro dos espaços queer, e também fora deles. Diz-nos onde se situa o teu trabalho.",
  "submitPartner.tips.whatNext.title": "O que acontece a seguir",
  "submitPartner.tips.whatNext.body":
    "A tua candidatura chega como pendente. Uma pessoa da equipa revê-a, e entraremos em contacto, seja um sim, um ainda não, ou uma pergunta.",
  "submitPartner.errorFrame": "Não foi possível enviar a tua candidatura",

  "changelog.entries.resource-listings-and-suggestions.title":
    "Recursos reais para Apoio Jurídico e Testagem de Saúde Sexual",
  "changelog.entries.resource-listings-and-suggestions.body":
    "Onde existe, aparece um diretório verificado pela administração; onde não, Sugerir um recurso alimenta uma fila de revisão.",
  "changelog.tag.legal": "Ver Apoio Jurídico",

  "changelog.tag.guideRating": "Ver os guias de Legal",
  "changelog.entries.resources-guide-rating.title":
    "Avalia se um guia de recursos ajudou",
  "changelog.entries.resources-guide-rating.body":
    "Cada guia termina com polegar para cima ou para baixo, e os resultados aparecem na nova página Feedback dos guias.",

  "changelog.entries.homepage-housing-personas-showcase.title":
    "Alojamento e perfis alternativos, mais próximos do real na homepage",
  "changelog.entries.homepage-housing-personas-showcase.body":
    "Alojamento mostra dois anúncios com separador para o quarto e para o senhorio, e Perfis Alternativos um baralho de perfis.",

  // Trust, safety and moderation (section 1 build).
  "changelog.tag.transparency": "Ler o relatório de transparência",
  "changelog.tag.constitution": "Ler a constituição",
  "changelog.tag.codeOfConduct": "Ler o código de conduta",
  // ACQ-01..04, ACQ-08, ACQ-11, ID-11, ID-12, ID-15: the applicant funnel,
  // account security and export depth.
  "changelog.tag.accountSecurity": "Abrir segurança da conta",
  "changelog.tag.dataExport": "Transferir os teus dados",
  "changelog.tag.contact": "Fala connosco",
  // Lote de 26 de agosto de 2026: o acompanhamento de reivindicações e a
  // declaração de acessibilidade.
  "changelog.tag.listingClaims": "Acompanhar o teu pedido",
  "changelog.tag.accessibility": "Ler a declaração de acessibilidade",
  // Segundo lote de 26 de agosto de 2026. `changelog.tag.safety` já aponta
  // para `routes.report` numa entrada antiga com o rótulo "A nossa abordagem
  // à segurança", que se lê como explicação e não como o próprio formulário.
  "changelog.tag.reportForm": "Abrir o formulário de denúncia",

  // ── 28 de agosto de 2026 ──────────────────────────────────────────────────
  "changelog.entries.the-nomination-form-becomes-a-form.title":
    "O formulário de nomeação passa a ser um formulário",
  "changelog.entries.the-nomination-form-becomes-a-form.body":
    "Os dois campos têm etiqueta, a caixa do porquê conta até 500 caracteres, e a pessoa nomeada nunca sabe.",

  "changelog.entries.signing-a-device-out-now-signs-it-out.title":
    "Terminar sessão num dispositivo termina mesmo",
  "changelog.entries.signing-a-device-out-now-signs-it-out.body":
    "A lista identifica o dispositivo que tens na mão, sair dos outros deixa-te com sessão, e terminar sessão é imediato.",

  "changelog.entries.names-that-speak-for-queerpulse-are-reserved.title":
    "Nomes que falam pela QueerPulse ficam reservados",
  "changelog.entries.names-that-speak-for-queerpulse-are-reserved.body":
    "Cerca de trinta nomes como support, moderator e security ficam para a QueerPulse; se o teu coincidir, recebe um número.",

  "changelog.entries.badges-for-the-people-who-run-each-part.title":
    "Distintivos para quem cuida de cada área",
  "changelog.entries.badges-for-the-people-who-run-each-part.body":
    "Quem cuida da habitação, do diretório, da biblioteca, da revista e das comunidades tem um distintivo com a área indicada.",

  "changelog.entries.staying-signed-in-on-shared-wifi.title":
    "Manter a sessão em wifi partilhado",
  "changelog.entries.staying-signed-in-on-shared-wifi.body":
    "As renovações de sessão contam-se por sessão, por isso quem partilha a ligação num espaço, café ou casa mantém a sessão.",

  "changelog.entries.clearer-keyboard-focus-across-the-platform.title":
    "Foco de teclado mais claro em toda a plataforma",
  "changelog.entries.clearer-keyboard-focus-across-the-platform.body":
    "O anel de foco tem dois tons, linha escura com halo claro, para se ler em qualquer fundo; cerca de 170 controlos usam-no.",

  "changelog.entries.screen-readers-follow-along-in-more-places.title":
    "Os leitores de ecrã acompanham em mais sítios",
  "changelog.entries.screen-readers-follow-along-in-more-places.body":
    "Cinco painéis levam o foco para dentro, fecham com Escape e devolvem-te ao botão; reordenar peças da revista é anunciado.",

  "changelog.entries.see-your-persona-the-way-a-visitor-does.title":
    "Vê a tua persona como um visitante a vê",
  "changelog.entries.see-your-persona-the-way-a-visitor-does.body":
    "Ver como visitante, ao lado de Editar persona, mostra a página como um desconhecido a vê; a barra no fundo traz-te de volta.",

  "changelog.entries.filters-you-add-ease-in-and-out.title":
    "Os filtros que acrescentas entram e saem com calma",
  "changelog.entries.filters-you-add-ease-in-and-out.body":
    "Em Encontrar membros, cada pastilha de filtro cresce ao aparecer e encolhe ao sair; com Reduzir movimento, ficam quietas.",

  "changelog.entries.every-neighbourhood-says-how-many-people-are-there.title":
    "Cada bairro diz quantas pessoas lá estão",
  "changelog.entries.every-neighbourhood-says-how-many-people-are-there.body":
    "Onde estão baseadas passa a ser uma caixa por bairro com a contagem dos teus resultados; os bairros vazios ficam apagados.",

  "changelog.entries.a-persona-leads-with-its-name.title":
    "Uma persona passa a começar pelo nome",
  "changelog.entries.a-persona-leads-with-its-name.body":
    "A fotografia fica ao lado do nome, a descrição abre com o ofício em letra mais escura, e o distintivo em maiúsculas saiu.",

  "changelog.entries.pages-open-the-moment-you-click-them.title":
    "As páginas abrem no momento em que carregas",
  "changelog.entries.pages-open-the-moment-you-click-them.body":
    "A página é pedida assim que passas o rato ou tocas no link, e a estrutura aparece logo, com marcações enquanto chega.",

  "changelog.entries.people-you-might-know-swipes-sideways-on-a-phone.title":
    "As pessoas que talvez conheças passam a deslizar de lado no telemóvel",
  "changelog.entries.people-you-might-know-swipes-sideways-on-a-phone.body":
    "As sugestões por cima do mural deslizam de lado numa faixa, e o mural começa mais acima; cada cartão mantém as escolhas.",

  "changelog.entries.member-filters-show-how-many-people-are-behind-each-one.title":
    "Os filtros de membros mostram quantas pessoas estão por trás de cada um",
  "changelog.entries.member-filters-show-how-many-people-are-behind-each-one.body":
    "Cada opção da barra lateral traz o número de pessoas por trás dela, contado com o que escolheste; as vazias ficam esbatidas.",

  "changelog.entries.an-empty-browse-stops-blaming-your-filters.title":
    "Um Explorar vazio deixa de culpar os teus filtros",
  "changelog.entries.an-empty-browse-stops-blaming-your-filters.body":
    "Com filtros ligados, um Explorar vazio aponta as datas, o bairro e o tipo de evento que podes alargar.",

  "changelog.entries.one-row-of-tabs-on-events.title":
    "Uma só linha de separadores nos Eventos",
  "changelog.entries.one-row-of-tabs-on-events.body":
    "Destaques, Explorar e Calendário sobem para o cabeçalho e a segunda barra fixa saiu; as ligações diretas funcionam.",

  "changelog.entries.the-recap-card-leaves-ways-to-gather.title":
    "O cartão das retrospetivas sai das formas de nos juntarmos",
  "changelog.entries.the-recap-card-leaves-ways-to-gather.body":
    "O Revive o último apontava para uma retrospetiva que ainda não existe, por isso saiu da faixa; ficam três portas iguais.",

  "changelog.entries.a-nomination-can-say-where-to-find-them.title":
    "Uma nomeação pode dizer onde encontrar a pessoa",
  "changelog.entries.a-nomination-can-say-where-to-find-them.body":
    "Uma nomeação aceita dois extras opcionais: o perfil da pessoa aqui, ou uma ligação pública como um Instagram.",

  "changelog.entries.the-communities-toolbar-becomes-one-line.title":
    "A barra das comunidades passa a uma linha",
  "changelog.entries.the-communities-toolbar-becomes-one-line.body":
    "Quatro faixas passam a uma linha: o alternador, a pesquisa com o Refinar ao lado e Começar uma comunidade.",

  "changelog.entries.three-icons-leave-the-events-header.title":
    "Três ícones saem do cabeçalho dos eventos",
  "changelog.entries.three-icons-leave-the-events-header.body":
    "Roda dentada, sino e lupa saíram; fica o nome da página, o alternador Os meus eventos e Descobrir, e Organizar um evento.",

  "changelog.entries.browse-events-gets-the-same-refine.title":
    "Explorar eventos ganha o mesmo Refinar",
  "changelog.entries.browse-events-gets-the-same-refine.body":
    "O quadro do Descobrir ganha um campo de pesquisa e um Refinar com quando, bairro, tipo de evento e custo.",

  "changelog.entries.your-events-filters-fold-away.title":
    "Os filtros dos teus eventos recolhem-se",
  "changelog.entries.your-events-filters-fold-away.body":
    "As etiquetas de secção, os filtros e a ordenação vivem atrás de um só Refinar, que mostra um número quando algo está ligado.",

  "changelog.entries.the-communities-filters-fold-away.title":
    "Os filtros das comunidades recolhem-se",
  "changelog.entries.the-communities-filters-fold-away.body":
    "Categorias, tags, os dois interruptores e a ordenação ficam atrás de um só Refinar, o painel do diretório de Lisboa.",

  "changelog.entries.your-sort-and-your-location-both-count.title":
    "A tua ordenação e a tua localização contam as duas",
  "changelog.entries.your-sort-and-your-location-both-count.body":
    "Por bairro ordena pela proximidade e A-Z fica alfabético, com o tempo a pé em cada cartão.",

  "changelog.entries.one-line-of-controls-on-the-directory.title":
    "Uma linha de controlos no diretório",
  "changelog.entries.one-line-of-controls-on-the-directory.body":
    "A ordenação mudou-se para dentro de Refinar, e o que restringe a lista aparece em etiquetas removíveis sob a pesquisa.",

  "changelog.entries.an-empty-partner-roster-says-so.title":
    "Uma lista de parceiros vazia di-lo",
  "changelog.entries.an-empty-partner-roster-says-so.body":
    "Sem parceiros aprovados, a página de Parceiros di-lo com clareza e oferece um botão direto para a candidatura.",

  "changelog.entries.the-tag-filter-opens-in-line.title":
    "O filtro de etiquetas abre em linha",
  "changelog.entries.the-tag-filter-opens-in-line.body":
    "As Etiquetas da página das comunidades abrem sob o botão, as 53 de uma vez; no telemóvel o painel desloca-se sozinho.",

  "changelog.entries.pages-that-get-to-the-point.title":
    "Páginas que vão direto ao assunto",
  "changelog.entries.pages-that-get-to-the-point.body":
    "Onze páginas perderam o segundo título gigante e a faixa vazia por cima, e o primeiro item está no ecrã mal a página chega.",

  "changelog.entries.your-communities-start-at-the-cards.title":
    "As tuas comunidades começam nos cartões",
  "changelog.entries.your-communities-start-at-the-cards.body":
    "Um só cabeçalho leva a saudação e o alternador As minhas comunidades e Descobrir; os cartões vêm logo a seguir.",

  // ── 27 de agosto de 2026 ──────────────────────────────────────────────────
  "changelog.entries.unused-uploads-filter.title":
    "Encontrar uploads que ninguém usa",
  "changelog.entries.unused-uploads-filter.body":
    "A consola de uploads passa a filtrar pelos ficheiros que nada na plataforma referencia, ou pelos que continuam em uso. Recarrega antes de eliminar: um conjunto de referências vazio fica por verificar.",

  // ── 26 de agosto de 2026 ──────────────────────────────────────────────────
  "changelog.entries.guides-appear-once-an-editor-has-checked-them.title":
    "Os guias aparecem depois de uma editora os verificar",
  "changelog.entries.guides-appear-once-an-editor-has-checked-them.body":
    "Um guia só chega ao índice e à pesquisa depois de uma editora o ler; sem revisão, a página mostra as linhas de apoio.",
  "changelog.entries.the-rules-open-without-leaving-the-queue.title":
    "As regras de moderação abrem sem sair da fila",
  "changelog.entries.the-rules-open-without-leaving-the-queue.body":
    "As linhas vermelhas e o posicionamento da plataforma abrem numa janela por cima da fila, com um botão para a página completa.",
  "changelog.entries.reporting-that-someone-outed-you.title":
    "Denunciar que alguém te expôs",
  "changelog.entries.reporting-that-someone-outed-you.body":
    "O outing e o doxxing são motivos de denúncia no formulário e nas perguntas públicas, e vão para a fila de emergência.",
  "changelog.entries.a-quieter-option-before-you-go.title":
    "Uma opção mais calma antes de apagares a conta",
  "changelog.entries.a-quieter-option-before-you-go.body":
    "A faixa ao lado de desativar e apagar leva-te às notificações, onde escolhes o que chega e defines horas de silêncio.",
  "changelog.entries.a-refused-moderation-action-says-why.title":
    "Quem modera fica a saber porque é que uma ação foi recusada",
  "changelog.entries.a-refused-moderation-action-says-why.body":
    "Quando uma sanção não tem pessoa sobre quem recair, anúncio não reivindicado ou conta apagada, vês o caso e o que fazer.",
  "changelog.entries.the-decision-sample-says-who-decided.title":
    "A amostra de decisões diz quem decidiu cada uma",
  "changelog.entries.the-decision-sample-says-who-decided.body":
    "Cada decisão recente sobre convites nomeia quem decidiu, as tuas leem-se como Tu, e podes reduzir a amostra a uma só pessoa.",
  "changelog.entries.communities-your-connections-already-joined.title":
    "Comunidades onde as tuas pessoas já estão",
  "changelog.entries.communities-your-connections-already-joined.body":
    "A página das comunidades lista grupos onde as tuas conexões entraram sem ti, por ordem de quantas estão em cada um.",
  "changelog.entries.follow-your-listing-claim.title":
    "Acompanha a reivindicação do teu anúncio do princípio ao fim",
  "changelog.entries.follow-your-listing-claim.body":
    "Uma página lista as tuas reivindicações de anúncios: o ponto de cada uma, há quanto espera e a data prometida.",
  "changelog.entries.the-accessibility-statement-is-published.title":
    "A declaração de acessibilidade está publicada",
  "changelog.entries.the-accessibility-statement-is-published.body":
    "Cobre leitores de ecrã, teclado e movimento reduzido, diz o que não foi auditado, e tem ligação no rodapé.",
  "changelog.entries.the-privacy-policy-says-what-it-keeps.title":
    "A política de privacidade diz o que guarda, e por quanto tempo",
  "changelog.entries.the-privacy-policy-says-what-it-keeps.body":
    "A retenção é um calendário por tipo de dados, estão nomeados dez fornecedores, e cada direito aponta para onde o exerces.",
  "changelog.entries.what-we-said-we-would-delete-gets-deleted.title":
    "O que dissemos que apagávamos passa a ser apagado",
  "changelog.entries.what-we-said-we-would-delete-gets-deleted.body":
    "Acesso, notas alimentares e check-ins apagam-se 30 dias após o evento; a presença fica, as exportações expiram em 7.",
  "changelog.entries.reporting-says-why-it-is-slowing-you-down.title":
    "As denúncias dizem porque te estão a travar",
  "changelog.entries.reporting-says-why-it-is-slowing-you-down.body":
    "Fazer várias denúncias seguidas diz-te que te está a travar um instante e porquê; uma mensagem em bruto foi corrigida.",
  "changelog.entries.bulk-invite-decisions-ask-before-they-fire.title":
    "As decisões em lote sobre pedidos de convite passam a pedir confirmação",
  "changelog.entries.bulk-invite-decisions-ask-before-they-fire.body":
    "Um lote pede confirmação; se parte falhar, vês que pedido e porquê, e esses ficam selecionados para repetir.",
  "changelog.entries.decision-sampling-sits-with-the-queue.title":
    "A amostragem de decisões passou para a fila que analisa",
  "changelog.entries.decision-sampling-sits-with-the-queue.body":
    "A amostra de decisões recentes sobre convites saiu de uma página só de administração para a própria fila de pedidos.",
  "changelog.entries.every-moderation-queue-reports-its-health.title":
    "Cada fila de moderação dá conta do seu estado",
  "changelog.entries.every-moderation-queue-reports-its-health.body":
    "Um painel mostra a dimensão de cada fila, a espera mais longa e o que passou o prazo; quem modera é avisado ao limite.",
  "changelog.entries.housekeeping-the-mailer-and-two-dead-ends.title":
    "Arrumação: o serviço de email e dois becos sem saída",
  "changelog.entries.housekeeping-the-mailer-and-two-dead-ends.body":
    "O serviço de email do backend desapareceu, pois a QueerPulse não envia email; a página do protótipo de evento foi com ele.",

  "changelog.entries.the-about-page-shows-its-work-in-place.title":
    "A página Sobre mostra o seu trabalho ali mesmo",
  "changelog.entries.the-about-page-shows-its-work-in-place.body":
    "Os links de referência abrem um diálogo com um resumo da cláusula, guia ou registo, e um botão para a página completa.",
  "changelog.entries.perks-that-grant-something-real.title":
    "Vantagens que dão algo real",
  "changelog.entries.perks-that-grant-something-real.body":
    "As vantagens ao teu alcance podem ser reclamadas, uma de convites aumenta mesmo a tua quota mensal, e as vazias saíram.",
  "changelog.entries.renew-your-card-before-it-runs-out.title":
    "Renova o teu cartão antes de expirar",
  "changelog.entries.renew-your-card-before-it-runs-out.body":
    "Quando a tua comunidade o permite, renovas o cartão a partir da tua conta; um aviso chega trinta dias antes de terminar.",
  "changelog.entries.volunteering-that-counts.title": "Voluntariado que conta",
  "changelog.entries.volunteering-that-counts.body":
    "Quem publicou a oportunidade confirma que apareceste e regista as horas; as sessões confirmadas dão pontos de reconhecimento.",
  "changelog.entries.support-offers-a-community-receives.title":
    "Ofertas de apoio que a comunidade recebe",
  "changelog.entries.support-offers-a-community-receives.body":
    "Uma oferta de ajuda da equipa chega à comunidade; quem a gere é notificado e aceita ou recusa nas Ferramentas de moderação.",
  "changelog.entries.see-how-often-your-cards-are-checked.title":
    "Vê quantas vezes os cartões são verificados",
  "changelog.entries.see-how-often-your-cards-are-checked.body":
    "As Ferramentas de moderação mostram quantas vezes cada cartão foi verificado; quem verificou e onde nunca fica registado.",
  "changelog.entries.check-what-happened-to-your-invite-request.title":
    "Podes saber o que aconteceu ao teu pedido de convite",
  "changelog.entries.check-what-happened-to-your-invite-request.body":
    "O pedido dá-te um código de referência; introduz-o quando quiseres para ver como está, com o convite ali se for sim.",
  "changelog.entries.an-invite-you-can-address-to-a-person.title":
    "Um convite que podes dirigir a uma pessoa",
  "changelog.entries.an-invite-you-can-address-to-a-person.body":
    "Um convite pode levar o email da pessoa a quem se destina, e só quem inicia sessão com esse endereço o pode usar.",
  "changelog.entries.your-invites-are-where-you-can-find-them.title":
    "Os teus convites estão onde os irias procurar",
  "changelog.entries.your-invites-are-where-you-can-find-them.body":
    'O menu da conta tem uma linha "Convidar alguém" com o que te resta este mês, e o teu perfil diz quando o limite renova.',
  "changelog.entries.account-security-has-a-real-home.title":
    "A segurança da conta tem finalmente uma página sua",
  "changelog.entries.account-security-has-a-real-home.body":
    "A segurança abre uma página sobre como inicias sessão, que sessões e dispositivos estão ativos e onde apagar os dados.",
  "changelog.entries.your-photos-come-with-your-export.title":
    "As tuas fotografias vão com a exportação de dados",
  "changelog.entries.your-photos-come-with-your-export.body":
    "Todos os ficheiros que carregaste vão dentro do arquivo com um índice; escolhe o formato CSV ou Ambos para os receberes.",
  "changelog.entries.every-page-announces-itself.title":
    "Cada página anuncia-se a um leitor de ecrã",
  "changelog.entries.every-page-announces-itself.body":
    "Cada página diz o seu nome ao abrir e coloca-te no conteúdo; administração e início de sessão ganharam ligação de salto.",
  "changelog.entries.the-contact-form-reaches-a-person.title":
    "O formulário de contacto chega a uma pessoa",
  "changelog.entries.the-contact-form-reaches-a-person.body":
    "Contacto, parcerias, apoios, sugestões e Cultura chegam a uma consola, com registo de quem tratou de cada uma e quando.",
  "changelog.entries.an-approved-invite-can-be-found-again.title":
    "Um convite aprovado volta a poder ser encontrado",
  "changelog.entries.an-approved-invite-can-be-found-again.body":
    "Os pedidos decididos têm separador próprio, com o link do convite, a validade à vista e uma forma de reemitir o expirado.",
  "changelog.entries.no-stock-photo-on-a-real-application.title":
    "Nenhuma fotografia de arquivo numa candidatura real",
  "changelog.entries.no-stock-photo-on-a-real-application.body":
    "A administração associava pessoas a fotos de exemplo da demonstração; pessoas reais têm agora a sua foto ou as iniciais.",

  "changelog.entries.the-transparency-report-is-published.title":
    "O relatório de transparência foi publicado",
  "changelog.entries.the-transparency-report-is-published.body":
    "Por trimestre: o que foi denunciado e porquê, a demora das decisões e o que se seguiu; valores baixos ficam reservados.",
  "changelog.entries.a-permanent-ban-needs-two-moderators.title":
    "Uma remoção definitiva passa a precisar de um segundo moderador",
  "changelog.entries.a-permanent-ban-needs-two-moderators.body":
    "O conteúdo sai de imediato; a decisão sobre a conta espera por um segundo moderador e caduca ao fim de 72 horas.",
  "changelog.entries.appeals-have-a-deadline.title":
    "Os recursos passam a ter um prazo que é medido",
  "changelog.entries.appeals-have-a-deadline.body":
    "Tens 14 dias para recorrer e a decisão é devida em 7; a fila está ordenada pelo que vence primeiro.",
  "changelog.entries.a-community-ban-can-end.title":
    "Uma expulsão de uma comunidade pode ter data de fim",
  "changelog.entries.a-community-ban-can-end.body":
    "A moderação pode definir uma data de fim, e sabes o motivo, a regra da casa em que se baseia e o dia em que termina.",
  "changelog.entries.a-warning-now-reaches-you.title":
    "Um aviso passa mesmo a chegar-te",
  "changelog.entries.a-warning-now-reaches-you.body":
    "Os avisos fechavam em silêncio; um aviso a uma publicação, resposta, mensagem ou comentário teu chega-te com o motivo.",
  "changelog.entries.community-mods-can-read-what-was-reported.title":
    "A moderação de uma comunidade passa a ver o que foi denunciado",
  "changelog.entries.community-mods-can-read-what-was-reported.body":
    "As denúncias incluem a publicação, autoria, urgência e prazo; as urgentes sobre exposição ou dados pessoais vão à equipa.",

  // ── SecurityPolicyPage.tsx — divulgação de vulnerabilidades ────────────────────
  // Os créditos de agradecimento (securityPolicy.data.ts SECURITY_HALL_OF_FAME) são
  // registos de atribuição: nomes dos investigadores e o tipo/data da
  // vulnerabilidade. Ficam em inglês, como os restantes valores de registo
  // indicados no topo deste ficheiro, e a grelha fica escondida enquanto a
  // lista estiver vazia.
  "securityPolicy.meta.title": "Segurança e divulgação de vulnerabilidades",
  "securityPolicy.meta.description":
    "Como comunicar uma vulnerabilidade de segurança na QueerPulse, o que está dentro do âmbito e o que acontece depois de comunicares.",
  "securityPolicy.hero.eyebrow": "Divulgação de vulnerabilidades",
  "securityPolicy.hero.titleTop": "Encontraste algo?",
  "securityPolicy.hero.titleEm": "Diz-nos.",
  "securityPolicy.hero.sub":
    "Levamos a segurança a sério. Se encontraste uma vulnerabilidade na QueerPulse, queremos saber. Esta página explica como comunicá-la, o que esperar e como tratamos as divulgações.",

  "securityPolicy.commitment.eyebrow": "O nosso compromisso",
  "securityPolicy.commitment.title": "Não <em>penalizamos</em> a boa fé.",
  "securityPolicy.commitment.body1":
    "Quem investiga segurança e comunica vulnerabilidades de boa fé não vai enfrentar qualquer ação judicial da nossa parte. Não contactaremos a tua entidade patronal, o teu fornecedor de internet nem as autoridades, a menos que uses o teu acesso para prejudicar pessoas da comunidade. Acreditamos que a investigação de segurança torna toda a gente mais segura, e agradecemos sempre que alguém dedica tempo a comunicar o que encontra.",
  "securityPolicy.commitment.body2":
    "Pedimos-te que nos dês um prazo razoável para corrigir um problema antes de o divulgares publicamente. Em troca, procuramos responder à tua comunicação o mais depressa que pudermos, manter-te a par do progresso e creditar-te nos nossos agradecimentos de segurança, se assim o quiseres.",

  "securityPolicy.scope.eyebrow": "Âmbito",
  "securityPolicy.scope.title": "O que está <em>no âmbito.</em>",
  "securityPolicy.scope.inLabel": "No âmbito",
  "securityPolicy.scope.outLabel": "Fora do âmbito",
  "securityPolicy.scope.in.1": "queerpulse.com e *.queerpulse.com",
  "securityPolicy.scope.in.2": "Autenticação e gestão de sessões",
  "securityPolicy.scope.in.3": "Acesso a dados e escalada de privilégios",
  "securityPolicy.scope.in.4": "XSS armazenado e refletido",
  "securityPolicy.scope.in.5": "CSRF em endpoints autenticados",
  "securityPolicy.scope.in.6": "Injeção de SQL",
  "securityPolicy.scope.in.7": "Referências diretas inseguras a objetos",
  "securityPolicy.scope.in.8": "Exposição de dados sensíveis",
  "securityPolicy.scope.out.1": "Ataques de negação de serviço",
  "securityPolicy.scope.out.2": "Engenharia social da nossa equipa",
  "securityPolicy.scope.out.3": "Ataques físicos à infraestrutura",
  "securityPolicy.scope.out.4": "Spam ou contorno dos limites de pedidos",
  "securityPolicy.scope.out.5":
    "Infraestrutura e serviços geridos por terceiros (comunica ao fornecedor)",
  "securityPolicy.scope.out.6": "Clickjacking em páginas não sensíveis",
  "securityPolicy.scope.out.7":
    "Cabeçalhos de segurança em falta (apenas comunicação)",

  "securityPolicy.process.eyebrow": "Processo",
  "securityPolicy.process.aria": "O que acontece depois de comunicares",
  "securityPolicy.process.title":
    "O que acontece <em>depois de comunicares.</em>",
  "securityPolicy.process.step1.title": "Confirmação",
  "securityPolicy.process.step1.text":
    "Confirmamos a receção e avisamos-te de que estamos a analisar.",
  "securityPolicy.process.step1.note":
    "Procuramos responder o mais depressa que pudermos",
  "securityPolicy.process.step2.title": "Avaliação",
  "securityPolicy.process.step2.text":
    "Investigamos e avaliamos a gravidade. Mantemos-te a par e poderemos colocar perguntas de seguimento. Se não conseguirmos reproduzir o problema, explicamos-te porquê.",
  "securityPolicy.process.step2.note": "O prazo depende da comunicação",
  "securityPolicy.process.step3.title": "Correção",
  "securityPolicy.process.step3.text":
    "Para vulnerabilidades confirmadas, corrigimos e implementamos uma atualização. O prazo depende da gravidade. Os problemas críticos são tratados como emergências.",
  "securityPolicy.process.step3.note": "Os problemas mais graves vêm primeiro",
  "securityPolicy.process.step4.title": "Divulgação",
  "securityPolicy.process.step4.text":
    "Coordenamos contigo um calendário de divulgação. Creditamos-te nos nossos agradecimentos de segurança, a não ser que prefiras o anonimato.",
  "securityPolicy.process.step4.note": "Calendário combinado contigo",

  "securityPolicy.ack.eyebrow": "Agradecimentos",
  "securityPolicy.ack.title":
    "Pessoas que <em>investigam</em> segurança e nos ajudaram.",
  "securityPolicy.ack.body":
    "Agradecemos às seguintes pessoas, que divulgaram vulnerabilidades de forma responsável. (Listadas com autorização.)",
  "securityPolicy.ack.empty":
    "Ainda não há créditos aqui. Comunica algo e, se quiseres o crédito, o teu nome passa a constar.",

  "securityPolicy.report.titleTop": "Comunicar uma",
  "securityPolicy.report.titleEm": "vulnerabilidade",
  "securityPolicy.report.body":
    "Cifra a tua comunicação com a nossa chave PGP e envia-nos um email. Inclui os passos para reproduzir, o impacto potencial e qualquer prova de conceito.",
  "securityPolicy.report.cta": "Enviar email à equipa de segurança",
  "securityPolicy.pgp.label": "Chave pública PGP",
  "securityPolicy.pgp.copyCta": "Copiar chave",
  "securityPolicy.pgp.copied": "Chave PGP copiada.",
  "securityPolicy.pgp.copyFailed":
    "Falha ao copiar. Seleciona e copia manualmente.",
  "securityPolicy.pgp.unavailable":
    "Ainda não publicámos uma chave. Escreve-nos em texto simples e combinamos um canal encriptado antes de enviares qualquer detalhe.",

  "securityPolicy.outro.titleTop": "A segurança é",
  "securityPolicy.outro.titleEm": "trabalho de comunidade.",
  "securityPolicy.outro.sub":
    "Agradecemos a todas as pessoas que ajudam a manter a QueerPulse segura.",
  "securityPolicy.outro.cta": "Contactar a equipa de segurança",

  // ── Declaração de acessibilidade (/policies/accessibility) ─────────────
  // LG-01. Espelha en/marketing.ts chave a chave. Cada afirmação vem de algo
  // verificável no repositório; não acrescentes aqui nada que o código não
  // sustente.
  "accessibilityStatement.meta.title":
    "Declaração de acessibilidade da QueerPulse",
  "accessibilityStatement.meta.description":
    "Quão acessível é hoje a QueerPulse, medida face ao WCAG 2.2 nível AA: o que verificamos, o que sabemos que fica aquém, como comunicar uma barreira e o que fazer se a nossa resposta não chegar.",
  "accessibilityStatement.title": "Declaração de <em>acessibilidade</em>",
  "accessibilityStatement.meta.prepared": "Preparada a {date}",
  "accessibilityStatement.meta.reviewed": "Última revisão a {date}",
  "accessibilityStatement.meta.standard": "Medida face a {standard}",
  "accessibilityStatement.standard": "WCAG 2.2 nível AA",
  "accessibilityStatement.plain.text":
    "Apontamos ao WCAG 2.2 nível AA e estamos lá em parte. As verificações automáticas correm em cada build e são mantidas a zero falhas. Ainda ninguém testou esta plataforma com um leitor de ecrã numa sessão que possamos mostrar, e parte da nossa cor de marca fica abaixo do contraste que nos exigimos. Explicamos as duas coisas em baixo, com uma forma de nos dizeres o que nos escapou.",

  "accessibilityStatement.commitment.title": "O nosso compromisso",
  "accessibilityStatement.commitment.p1":
    "Publicamos isto porque há pessoas da comunidade que contam com esta informação. Uma plataforma que existe para poderes ser quem és em algum lado tem de ser utilizável por toda a gente, e escrever onde estamos de facto é a única forma de nos poderem pedir contas por isso.",
  "accessibilityStatement.commitment.p2":
    "Trabalhamos segundo as Diretrizes de Acessibilidade para o Conteúdo Web (WCAG) 2.2, nível AA. A norma europeia de acessibilidade EN 301 549 exige o nível AA do WCAG 2.1. O WCAG 2.2 contém tudo o que está no 2.1 e acrescenta mais, por isso apontamos à versão mais recente.",
  "accessibilityStatement.commitment.p3":
    "Publicamos isto por escolha nossa. A nossa leitura da lei portuguesa, exposta na secção seguinte, é a de que nada nos obriga a isso hoje. Preferimos que nos possam medir a beneficiar de uma isenção.",
  "accessibilityStatement.commitment.p4":
    "Quase tudo o que se segue é imposto pelo build. Onde não é, dizemo-lo.",

  "accessibilityStatement.scope.title": "O que esta declaração cobre",
  "accessibilityStatement.scope.p1":
    "Esta declaração aplica-se à aplicação web da QueerPulse, incluindo a experiência no telemóvel e a aplicação instalável, que são a mesma aplicação.",
  "accessibilityStatement.scope.p2":
    "O Cinema, o Studio e a Cultura ficam de fora. Nenhum deles abriu, cada um mostra apenas uma página a dizer que ainda não abriu, e ainda não há conteúdo por trás para tornar acessível. Esta declaração será alargada a cada um no dia em que abrir.",
  "accessibilityStatement.scope.p3":
    "O que as pessoas da comunidade escrevem e carregam pertence-lhes. Damos os campos e as indicações que permitem descrever uma imagem ou explicar como se entra num espaço. Não podemos prometer que toda a gente os preencha.",

  "accessibilityStatement.legal.title": "Onde está a lei",
  "accessibilityStatement.legal.p1":
    "Portugal transpôs o Ato Europeu da Acessibilidade, a Diretiva (UE) 2019/882, através do <lei>Decreto-Lei n.º 82/2022</lei>. Entrou em vigor a 7 de dezembro de 2022 e aplica-se aos serviços prestados a partir de 28 de junho de 2025. Duas coisas nesse diploma fazem com que, muito provavelmente, não se aplique hoje à QueerPulse.",
  "accessibilityStatement.legal.services":
    "<strong>A lista de serviços que abrange.</strong> O artigo 2.º, n.º 3 nomeia os serviços de comunicações eletrónicas; o acesso a serviços de comunicação social audiovisual; determinados elementos do transporte aéreo, de autocarro, ferroviário, marítimo e por vias navegáveis interiores de passageiros; os terminais interativos de transporte; os serviços bancários e financeiros destinados aos consumidores; os livros eletrónicos e os programas informáticos dedicados; os serviços de comércio eletrónico; e o atendimento das chamadas de emergência para o 112. Uma plataforma comunitária sem fins comerciais não está em nenhuma dessas listas. A única alínea em que poderia caber é a do comércio eletrónico, e a QueerPulse não tem nenhum processador de pagamentos nem recebe dinheiro de ninguém.",
  "accessibilityStatement.legal.microenterprise":
    "<strong>A isenção das microempresas.</strong> O artigo 2.º, n.º 5, alínea b) diz que o decreto-lei não se aplica às microempresas que prestam os serviços previstos no n.º 3. Uma microempresa, na definição que o decreto-lei vai buscar à Diretiva, emprega menos de 10 pessoas e tem um volume de negócios anual ou um balanço total anual não superior a 2 milhões de euros.",
  "accessibilityStatement.legal.p2":
    "A bilhética paga nos eventos é uma questão de produto ainda em aberto. Se a QueerPulse alguma vez vender alguma coisa, é plausível que passe a ser um serviço de comércio eletrónico ao abrigo do artigo 2.º, n.º 3, alínea g). O artigo 13.º, n.º 2, alínea b) passaria então a pedir-nos que explicássemos publicamente, por escrito e oralmente, de que forma o serviço cumpre os requisitos de acessibilidade aplicáveis, a menos que a isenção das microempresas continuasse a cobrir-nos. Escrevemos isto como um sinal para irmos verificar, e não fazemos nenhuma previsão sobre qual seria a resposta.",
  "accessibilityStatement.legal.p3":
    "A declaração de acessibilidade em que a maior parte das pessoas pensa vem de outra lei. A Diretiva sobre a Acessibilidade da Web, a (UE) 2016/2102, transposta cá pelo Decreto-Lei n.º 83/2018, vincula os organismos do setor público. A QueerPulse não é um deles.",
  "accessibilityStatement.legal.disclaimerLabel":
    "Isto não é aconselhamento jurídico",
  "accessibilityStatement.legal.disclaimer":
    "Esta secção é um resumo de como as pessoas que gerem a QueerPulse leem a lei na parte que nos toca. Não passou por revisão jurídica nem é aconselhamento jurídico, e não deves apoiar-te nela para a tua própria situação. Se achas que lemos mal a lei, diz-nos e vamos verificar.",

  "accessibilityStatement.status.title": "Estado de conformidade",
  "accessibilityStatement.status.p1":
    "A QueerPulse está <strong>parcialmente conforme</strong> com o WCAG 2.2 nível AA. Parcialmente conforme quer dizer que a maior parte da norma é cumprida e que algumas partes não são. As partes que sabemos que ficam aquém estão listadas mais abaixo, uma a uma.",
  "accessibilityStatement.status.p2":
    "Não temos nenhuma certificação de acessibilidade nem dizemos ter. Nenhuma entidade externa avaliou esta plataforma.",

  "accessibilityStatement.works.title": "O que funciona hoje",
  "accessibilityStatement.works.intro":
    "Cada um destes pontos está no produto agora e tem por trás uma verificação que faria o build falhar se fosse retirada.",
  "accessibilityStatement.works.keyboard":
    "<strong>Teclado.</strong> Cada página abre com uma ligação que salta a navegação e vai direta ao conteúdo, e tudo o que alcanças com o Tab desenha um contorno de foco visível. Esse contorno tem dois tons para se manter visível tanto nas páginas claras como nos painéis escuros: 5,38:1 sobre o fundo creme, 12,6:1 sobre o ameixa.",
  "accessibilityStatement.works.dialogs":
    "<strong>Caixas de diálogo.</strong> Abrir um diálogo leva o foco para dentro dele, o Tab fica lá dentro, o Escape fecha o que está por cima e fechar devolve o foco ao controlo que o abriu.",
  "accessibilityStatement.works.forms":
    "<strong>Formulários.</strong> Cada etiqueta visível está ligada ao seu campo, o texto de erro é anunciado e ligado ao campo a que pertence, o texto de ajuda é anunciado com o campo, e os campos obrigatórios estão marcados tanto para a vista como para os leitores de ecrã.",
  "accessibilityStatement.works.landmarks":
    "<strong>Estrutura e navegação.</strong> Cada página tem exatamente uma região principal. Um teste verifica isso diretamente na página inicial, e a passagem do axe aplica a mesma regra às outras dez páginas que cobre. As páginas fora dessas onze não são verificadas. Mudar de página anuncia a página nova e leva o foco para o seu conteúdo, coisa que uma aplicação de página única não faz sozinha.",
  "accessibilityStatement.works.motion":
    "<strong>Movimento.</strong> Quando o teu dispositivo pede movimento reduzido, as animações e o deslizamento suave desligam-se em toda a interface. As Definições têm também um interruptor de Reduzir movimento para quem tenha o dispositivo a dizer outra coisa.",
  "accessibilityStatement.works.status":
    "<strong>Mensagens de estado.</strong> As confirmações são anunciadas com discrição e as falhas interrompem, por isso um erro dificilmente passa despercebido.",
  "accessibilityStatement.works.language":
    "<strong>Idioma.</strong> A página declara o seu idioma e atualiza-o quando trocas entre inglês e português, para que um leitor de ecrã a leia com a voz certa.",

  "accessibilityStatement.shortfalls.title":
    "O que não está totalmente acessível",
  "accessibilityStatement.shortfalls.intro":
    "Estas são as falhas que conhecemos. Cada uma indica a razão e a alternativa que existe hoje. Se encontrares alguma coisa que não esteja nesta lista, diz-nos, porque quer dizer que não sabíamos.",
  "accessibilityStatement.shortfalls.colour":
    "<strong>O nosso coral, usado para dar ênfase.</strong> Medido sobre o fundo creme das páginas chega a 2,63:1, e sobre branco a 2,91:1, abaixo dos 4,5:1 que o nível AA pede para texto corrido. As palavras enfatizadas estão sempre também em itálico, por isso a cor nunca é o único sinal. Onde a cor carrega significado que tens de ler, como um erro de formulário, uma marca de campo obrigatório ou uma linha de sucesso, usamos variantes mais escuras de coral e de jade que passam. A revisão do resto da interface ainda não foi feita.",
  "accessibilityStatement.shortfalls.preferences":
    "<strong>Definições de acessibilidade que ainda não fazem nada.</strong> A secção de Acessibilidade das Definições lista alto contraste, texto maior, um tipo de letra amigo da dislexia, espaçamento mais largo, contornos de foco mais fortes, alvos de toque maiores e um tema de cor. Todos estão marcados como Em breve e desativados na interface, para que não possam anunciar uma mudança que não fazemos. Dois controlos ali são reais: Reduzir movimento e a ligação para saltar para o conteúdo.",
  "accessibilityStatement.shortfalls.textSize":
    "<strong>Tamanho do texto.</strong> O texto está definido em pixels em toda a aplicação, por isso mudar o tamanho de letra por omissão do teu navegador não o aumenta. O zoom do navegador e do sistema funciona normalmente e o layout reorganiza-se até à largura de um telemóvel. O controlo de tamanho de texto nas Definições é um dos que estão Em breve.",
  "accessibilityStatement.shortfalls.focusAfterError":
    "<strong>Foco depois de um envio falhado.</strong> Existe um auxiliar que leva o foco ao primeiro campo com erro e, por agora, só está ligado a um formulário. Em todos os outros o erro continua a ser anunciado e continua ligado ao seu campo, e o foco fica onde o deixaste.",
  "accessibilityStatement.shortfalls.sample":
    "<strong>As verificações automáticas cobrem uma amostra de páginas.</strong> A suite de testes corre o axe-core sobre onze páginas representativas e a passagem de contraste corre num navegador real sobre seis. A aplicação tem cerca de 140 componentes de página, por isso a maioria nunca foi verificada por máquina uma a uma. A amostra foi escolhida para cobrir as peças partilhadas, que é onde vive a maior parte dos defeitos.",
  "accessibilityStatement.shortfalls.assistiveTech":
    "<strong>Nenhum teste com tecnologia de apoio registado.</strong> Ainda não registámos por escrito nenhuma sessão com leitor de ecrã, dispositivo de comutação ou controlo por voz nesta plataforma. As ferramentas automáticas encontram uma minoria dos problemas de acessibilidade, por isso esta é a maior lacuna no que sabemos, e fechá-la é o próximo ponto desta lista.",
  "accessibilityStatement.shortfalls.pdf":
    "<strong>Um PDF para descarregar.</strong> O kit de imprensa oferece uma referência de marca imprimível em PDF, e essa não foi verificada quanto a etiquetagem ou ordem de leitura. Os mesmos valores de cor seguem ao lado num ficheiro de texto simples, que qualquer tecnologia de apoio lê corretamente.",
  "accessibilityStatement.shortfalls.language":
    "<strong>Duas línguas de interface.</strong> A interface está disponível em inglês e em português. O que alguém da comunidade ou da equipa editorial escreve fica na língua em que foi escrito, e não o traduzimos.",

  "accessibilityStatement.prepared.title": "Como esta declaração foi preparada",
  "accessibilityStatement.prepared.p1":
    "Esta é uma autoavaliação, preparada por quem constrói a QueerPulse a partir das ferramentas de acessibilidade que estão no código e das auditorias escritas guardadas ao lado. Nenhuma entidade externa participou e nenhum teste com pessoas utilizadoras a informou.",
  "accessibilityStatement.prepared.lint":
    "<strong>Regras de lint que bloqueiam o build.</strong> Todas as regras de acessibilidade do eslint-plugin-jsx-a11y correm sobre todo o código. Nove são erros duros, e cobrem alternativas em texto para imagens, atributos e papéis ARIA válidos, e etiquetas ligadas aos seus campos. As restantes são mantidas num orçamento de zero avisos por uma verificação que corre em primeiro lugar no build, por isso um único aviso novo em qualquer sítio faz o build falhar.",
  "accessibilityStatement.prepared.axe":
    "<strong>axe-core na suite de testes.</strong> Onze páginas representativas são renderizadas com o router real e analisadas com o axe-core, sem nada em quarentena e sem nenhuma regra suprimida, tirando a única que um renderizador headless não consegue calcular.",
  "accessibilityStatement.prepared.contrast":
    "<strong>Medição de contraste de cor.</strong> Cada par de cores que a interface desenha de facto foi calculado com a fórmula do WCAG e documentado, e depois corrigido ou dotado de uma variante que passa. Uma passagem de contraste em navegador sobre seis páginas protege contra regressões.",
  "accessibilityStatement.prepared.p2":
    "As ferramentas automáticas apanham uma minoria dos problemas de acessibilidade, normalmente estimada entre um terço e metade. Tudo o que uma máquina não vê, e toda a questão de saber se esta plataforma é mesmo utilizável com um leitor de ecrã, continua por verificar. É por isso que a secção seguinte importa mais do que as duas anteriores.",

  "accessibilityStatement.feedback.title": "Diz-nos onde está a barreira",
  "accessibilityStatement.feedback.p1":
    "Se alguma coisa aqui te bloqueia, diz-nos. Não precisas de conta nem de saber porque não funciona. Descreve o que estavas a tentar fazer e o que aconteceu de facto, e indica a página se conseguires.",
  "accessibilityStatement.feedback.p2":
    "Usa o formulário de contacto e escolhe <strong>Acessibilidade</strong> como tema. A mensagem fica guardada para quem gere a plataforma, que lê todas.",
  "accessibilityStatement.feedback.p3":
    "Qualquer resposta ao teu relato é escrita por alguém da nossa equipa para o endereço que nos deres. Procuramos responder em {days} dias úteis. Se o teu relato for sobre algo que te está a deixar de fora da tua própria conta, diz-nos e damos-lhe prioridade.",
  "accessibilityStatement.feedback.cta": "Comunicar uma barreira de acesso",

  "accessibilityStatement.enforcement.title": "Se a nossa resposta não chegar",
  "accessibilityStatement.enforcement.p1":
    "Se não respondermos, ou se a resposta deixar a barreira de pé, é aqui que podes seguir, pela ordem com mais hipóteses de te ajudar.",
  "accessibilityStatement.enforcement.tellUs":
    "<strong>Diz-nos primeiro.</strong> O formulário de contacto, no tema Acessibilidade, guarda o teu relato para as pessoas que gerem a plataforma, e é o caminho mais rápido para a barreira ser vista. Tudo o que vem a seguir parte do princípio de que esse caminho já te falhou.",
  "accessibilityStatement.enforcement.idipd":
    "<strong>IDiPD.</strong> O Instituto para os Direitos das Pessoas com Deficiência, I. P. é a entidade portuguesa que acompanha a aplicação do Decreto-Lei 82/2022 e promove os direitos das pessoas com deficiência. O artigo 36.º faz dele também a entidade que encaminha para o regulador competente as queixas que lhe cheguem diretamente. Chamava-se Instituto Nacional para a Reabilitação, I. P. até o Decreto-Lei n.º 60/2026 lhe mudar o nome. Os contactos estão <idipd>no site do próprio instituto</idipd>, onde se mantêm atualizados.",
  "accessibilityStatement.enforcement.regulator":
    "<strong>O regulador setorial, se alguma vez cairmos no artigo 28.º.</strong> O Decreto-Lei 82/2022 entrega a fiscalização de cada categoria de serviço ao respetivo regulador, sem uma entidade única de acessibilidade. Os serviços de comércio eletrónico cabem à ANACOM. Como está dito acima, não cremos que a QueerPulse seja hoje um serviço abrangido pelo decreto-lei, por isso é bem possível que este caminho não esteja aberto para ti neste momento. Dizemo-lo com clareza para não te mandarmos a um regulador que teria de te dispensar.",
  "accessibilityStatement.enforcement.p2":
    "Nada disto substitui os tribunais nem qualquer outro direito que tenhas. Se quiseres apresentar queixa e não souberes por onde começar, o IDiPD é a primeira porta certa.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  // FE Task 3 (business mailboxes, spec 2026-09-20): the delivery promise "It arrives as a direct message from your account" stops being true. An enquiry now lands in the listing's mailbox, read by whoever runs it. deliveryNote, sub and successBody are REPLACEMENT VALUES for these existing keys only; no key is added or removed.
  "directory.detail.enquiry.cta": "Enviar mensagem a este negócio",
  "directory.detail.enquiry.deliveryNote":
    "Chega à caixa de mensagens deste negócio, e só quem gere o anúncio a pode ler.",
  "directory.detail.enquiry.replyNote":
    "Podem responder-te já a esta mensagem. Podes escrever mais assim que o fizerem.",
  "directory.detail.enquiry.existingThreadCta": "Abrir a conversa que já tens",
  "directory.detail.enquiry.signInPrompt":
    "Com sessão iniciada podes escrever a um negócio aqui, sem dar um número de telefone nem um email.",
  "directory.detail.enquiry.signInCta": "Iniciar sessão",
  "directory.detail.enquiry.loadErrorTitle":
    "Não conseguimos verificar se este negócio recebe mensagens",
  "directory.detail.enquiry.loadErrorBody":
    "O resto do anúncio está bem. Só esta verificação é que não teve resposta.",
  "directory.detail.enquiry.unavailable.unclaimed":
    "Ainda ninguém reivindicou este anúncio, por isso não há uma caixa de mensagens por trás dele. Se és tu que geres {name}, reivindica o anúncio e as pessoas da comunidade passam a poder contactar-te por aqui.",
  "directory.detail.enquiry.unavailable.noAccount":
    "Este anúncio não está associado a uma conta que receba mensagens, por isso usa os contactos acima.",
  "directory.detail.enquiry.unavailable.ownListing":
    "Este anúncio é teu, por isso não há aqui ninguém a quem escrever.",
  "directory.detail.enquiry.unavailable.blocked":
    "Não é possível contactar este negócio a partir da tua conta.",
  "directory.detail.enquiry.ariaLabel": "Escrever a {name}",
  "directory.detail.enquiry.sub":
    "Chega à caixa de mensagens deste anúncio, e a resposta vem do negócio.",
  "directory.detail.enquiry.cancel": "Cancelar",
  "directory.detail.enquiry.error.rateLimited":
    "Chegaste ao limite de mensagens a negócios por agora. Dá-lhes tempo para responder e tenta mais tarde.",
  "directory.detail.enquiry.error.notAllowed":
    "Não é possível contactar este negócio a partir da tua conta.",
  "directory.detail.enquiry.error.unavailable":
    "Este anúncio já não recebe mensagens pela QueerPulse. Usa os contactos da página.",
  "directory.detail.enquiry.error.gone":
    "Este anúncio já não está disponível, por isso a tua mensagem não foi enviada.",
  "directory.detail.enquiry.error.generic":
    "A tua mensagem não foi enviada. Tenta outra vez daqui a pouco.",
  "directory.detail.enquiry.successAriaLabel":
    "A tua mensagem para {name} foi enviada",
  "directory.detail.enquiry.successTitle": "Mensagem",
  "directory.detail.enquiry.successEm": "enviada",
  "directory.detail.enquiry.successBody":
    "Está na caixa de mensagens de {name}, onde quem gere o espaço pode responder em nome de {name}.",
  "directory.detail.enquiry.successReplyStep":
    "{name} pode responder-te já a isto. Vais poder escrever mais assim que o fizer.",
  "directory.detail.enquiry.openThreadCta": "Abrir a conversa",
  "directory.detail.enquiry.doneCta": "Concluído",
  "directory.detail.enquiry.limit.thisBusiness":
    "Já escreveste a {name} hoje. Dá tempo para responderem antes de escreveres outra vez.",
  "directory.detail.enquiry.limit.directory":
    "Escreveste a muitos negócios hoje, por isso as mensagens ficam em pausa por agora.",
  "directory.detail.enquiry.limit.clearsIn": "Podes escrever de novo {when}.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // COORD-CHANGELOG — COORD - deep-scan section 13 (the vertical surfaces), the member-facing half.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  "changelog.entries.take-down-your-flatmate-profile.title":
    "Podes retirar o teu perfil de colega de casa",
  "changelog.entries.take-down-your-flatmate-profile.body":
    "Um botão no editor retira o perfil, os gostos e qualquer correspondência; as conversas já começadas ficam nas Mensagens.",
  "changelog.entries.message-a-business-without-leaving.title":
    "Podes escrever a um negócio a partir da ficha dele",
  "changelog.entries.message-a-business-without-leaving.body":
    "Antes de escreveres, a ficha diz-te se a pessoa responsável está contactável e se já lhe escreveste hoje.",
  "changelog.entries.remove-a-photo-from-a-gathering-album.title":
    "Podes remover uma foto do álbum de um evento",
  "changelog.entries.remove-a-photo-from-a-gathering-album.body":
    "Quem a publicou ou quem organiza pode removê-la por teclado ou por toque, e o ficheiro é apagado do armazenamento.",
  "changelog.entries.your-own-jobs-and-a-way-to-correct-them.title":
    "As vagas que publicaste, e uma forma de as corrigir",
  "changelog.entries.your-own-jobs-and-a-way-to-correct-them.body":
    "Uma página lista as vagas que publicaste, cada uma com as candidaturas, o botão de fechar e um formulário de edição.",
  "changelog.entries.your-own-swap-board.title":
    "O teu próprio quadro de trocas, e resposta ao que propuseste",
  "changelog.entries.your-own-swap-board.body":
    "Uma página reúne as trocas que publicaste, com editar e fechar, e as propostas que enviaste com o que foi decidido.",
  "changelog.entries.one-place-for-everything-you-have-sent.title":
    "Um só sítio para tudo o que nos enviaste",
  "changelog.entries.one-place-for-everything-you-have-sent.body":
    "Uma página na tua conta lista candidaturas a parceria, propostas de troca e sugestões de recursos, e o que lhes aconteceu.",
  "changelog.entries.employers-and-listers-can-answer-a-review.title":
    "Quem emprega e quem anuncia casa pode responder a uma avaliação",
  "changelog.entries.employers-and-listers-can-answer-a-review.body":
    "Uma resposta pública, identificada como o alvo da avaliação; a página diz se a avaliação foi editada depois da resposta.",
  "changelog.entries.register-interest-in-a-commission.title":
    "Podes registar interesse numa encomenda",
  "changelog.entries.register-interest-in-a-commission.body":
    "Diz o que gostavas de encomendar e com quem gostavas de trabalhar; fica numa fila que uma pessoa lê.",
  "changelog.entries.the-nav-says-what-is-still-being-built.title":
    "O menu diz o que ainda está a ser construído",
  "changelog.entries.the-nav-says-what-is-still-being-built.body":
    "O Cinema e o Studio ficam no menu Cultura com uma marca discreta, e o destaque passou para o que já funciona.",
  "changelog.entries.search-stops-offering-what-it-cannot-find.title":
    "A pesquisa deixa de oferecer o que não consegue encontrar",
  "changelog.entries.search-stops-offering-what-it-cannot-find.body":
    "A pesquisa mostra só os separadores das áreas abertas, por isso o separador de Vagas espera pela área de trabalho.",
  "changelog.entries.a-hidden-review-stays-hidden.title":
    "Uma avaliação escondida fica escondida de quem é avaliado",
  "changelog.entries.a-hidden-review-stays-hidden.body":
    "Uma avaliação escondida fica retida também para a pessoa avaliada, no histórico de visitas, e quem anuncia não lhe responde.",
  "changelog.entries.erasing-your-account-keeps-what-others-rely-on.title":
    "Apagar a tua conta mantém aquilo de que os outros dependem",
  "changelog.entries.erasing-your-account-keeps-what-others-rely-on.body":
    "Apagar retira o teu nome das tuas contribuições e mantém as imagens delas, para as páginas dos outros ficarem inteiras.",
  "changelog.entries.an-anonymous-owner-stays-anonymous.title":
    "Quem tem um negócio e escolheu o anonimato continua anónimo",
  "changelog.entries.an-anonymous-owner-stays-anonymous.body":
    "A notificação da resposta pública só identifica a pessoa se a página já o fizer; às antigas retirámos nome e fotografia.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // COORD-CHANGELOG-2 — COORD - the six decisions taken after the section 13 build, the member-facing half.
  // COORD-CHANGELOG — COORD - deep-scan section 13 (the vertical surfaces), the member-facing half.
  // COORD-FORORGS — COORD - the /about/for-organisations inquiry form. The promise of a personal reply in 5 working days is TRUE: a person answers from hello@queerpulse.com, out of band. What the copy did not say was by WHAT CHANNEL, on a platform that sends no automated email, so somebody could sit waiting on a notification that will never come. It now names the channel, the sending address and the address it goes to. The error state named no address to fall back to, which was a dead end; it names one now.
  // PRD-36 — PRD-36 - 'Message this business' on a directory listing: the contact-row affordance, its unavailable reasons, and the private enquiry composer. Sits under the existing marketing:directory.detail.* copy alongside claim/questions. PT follows the catalog's own terminology: a listing is a 'ficha', the business is 'negocio', the venue is 'espaco'.
  // PRD-36b — PRD-36b. Told to the member BEFORE the composer opens, from GET /directory/:slug/contact. A cap is not the business being unreachable, so the copy says the member has already written rather than that the place has gone, and it never states or implies that anything is emailed. {when} is Intl.RelativeTimeFormat output ('in 20 hours' / 'dentro de 20 horas'), rounded up so the sentence never promises a moment earlier than the truth. The clearsIn line is appended only when there is a real future instant to give.
  // PRD-37 — PRD-37. The partner-application success screen and the form's 'what happens next' tip both promised 'we'll be in touch', which QueerPulse cannot keep: the platform sends no email and never will. All three keys ALREADY EXIST in en/marketing.ts and pt/marketing.ts. These are REPLACEMENT VALUES for those existing keys, not new keys, and no key is added or removed. Approving or rejecting a partner application now emits a decision notification, and the applicant can read the outcome on their submissions page, so the copy points at those two places instead of at an inbox.
  "changelog.entries.the-app-icon-is-now-the-pulse-dot.title":
    "O ícone da aplicação é agora o ponto de pulso",
  "changelog.entries.the-app-icon-is-now-the-pulse-dot.body":
    "Ícone, favicon, ecrãs de arranque e kit de imprensa trazem o ponto coral; se o antigo ficar, reinstala a aplicação.",
  "changelog.entries.the-install-tip-now-opens-the-steps-in-place.title":
    "A dica de instalação abre agora os passos ali mesmo",
  "changelog.entries.the-install-tip-now-opens-the-steps-in-place.body":
    "Tocar no cartão de instalação no telemóvel abre os passos do teu aparelho num painel; no Android pode trazer Instalar.",
  "changelog.entries.a-community-page-now-fits-a-phone-screen.title":
    "A página de uma comunidade cabe agora num ecrã de telemóvel",
  "changelog.entries.a-community-page-now-fits-a-phone-screen.body":
    "O campo de texto ganha toda a largura, anexar e Partilhar têm linha própria, e os seis separadores deslizam de lado.",
  "changelog.entries.the-installed-app-opens-in-one-motion.title":
    "A aplicação instalada abre num só movimento",
  "changelog.entries.the-installed-app-opens-in-one-motion.body":
    "Abre na imagem que o telemóvel acabou de mostrar; o ícone encolhe até ao pulso enquanto a saudação chega.",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-the-homepage.title":
    "Abrir a aplicação instalada já não mostra a página inicial por instantes",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-the-homepage.body":
    "O fundo mantém-se roxo desde que o ícone abre até chegares à aplicação, por isso a página de entrada nunca aparece.",
  "changelog.entries.the-installed-app-now-opens-on-your-feed.title":
    "A aplicação instalada abre agora no teu feed",
  "changelog.entries.the-installed-app-now-opens-on-your-feed.body":
    "Com sessão, abre no teu feed; a página inicial continua acessível lá dentro, e quem está sem sessão aterra nela.",
  "changelog.entries.text-that-vanished-in-dark-mode-is-back.title":
    "O texto que desaparecia no modo escuro voltou",
  "changelog.entries.text-that-vanished-in-dark-mode-is-back.body":
    "As etiquetas de persona, as marcas de editado e removido e os avisos de validade seguem o tema, e leem-se numa página escura.",
  "changelog.entries.the-installed-app-now-opens-on-a-heartbeat.title":
    "A aplicação instalada abre agora num bater de coração",
  "changelog.entries.the-installed-app-now-opens-on-a-heartbeat.body":
    "A marca coral bate sobre ameixa escura, um fio fino acompanha a espera, e quem regressa é saudado pelo nome.",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-a-bare-icon.title":
    "Abrir a aplicação instalada já não mostra um ícone solto",
  "changelog.entries.opening-the-installed-app-no-longer-flashes-a-bare-icon.body":
    "O ecrã que o telemóvel desenha antes do arranque abre em ameixa escura, e os iPhones e iPads mais recentes têm imagens.",
  "changelog.entries.what-you-submit-now-reaches-a-person.title":
    "O que envias agora chega a uma pessoa",
  "changelog.entries.what-you-submit-now-reaches-a-person.body":
    "Pedidos de entrada, de verificação, sugestões de anúncio e propostas avisam uma pessoa na aplicação assim que chegam.",
  "changelog.entries.every-filter-now-tells-you-how-many-it-would-leave.title":
    "Cada filtro diz agora quantos deixaria",
  "changelog.entries.every-filter-now-tells-you-how-many-it-would-leave.body":
    "As cápsulas trazem um número contado sobre os outros filtros e ficam inativas a zero; as escolhidas continuam clicáveis.",
  "changelog.entries.browse-the-professional-directory-by-profession.title":
    "Explorar o diretório profissional por profissão",
  "changelog.entries.browse-the-professional-directory-by-profession.body":
    "Filtra por várias profissões ao mesmo tempo, cada uma com o número de personas, numa gaveta Refinar ao lado da pesquisa.",
  "changelog.entries.personas-named-after-a-craft-now-show-whose-they-are.title":
    "As personas com nome de ofício passam a mostrar de quem são",
  "changelog.entries.personas-named-after-a-craft-now-show-whose-they-are.body":
    "Uma persona com nome de ofício mostra a pessoa à frente, como Tiago Costa | Poet; as não associadas ficam anónimas.",
  "changelog.entries.empty-profile-tabs-say-so.title":
    "Separadores de perfil vazios passam a dizê-lo em vez de mostrar uma página em branco",
  "changelog.entries.empty-profile-tabs-say-so.body":
    "No telemóvel, os separadores Sobre e Comunidade dizem quando ainda não há nada e, no teu perfil, oferecem-te Editar perfil.",
  "changelog.entries.the-professional-directory-is-in-the-main-menu.title":
    "O diretório profissional está no menu principal",
  "changelog.entries.the-professional-directory-is-in-the-main-menu.body":
    "A linha fica no menu Comunidade, em Pessoas, ao lado do diretório de pessoas, para mostrares o trabalho que fazes.",
  "changelog.entries.tag-filters-show-how-many-communities-are-behind-them.title":
    "Os filtros de etiquetas mostram quantas comunidades t\u00eam por tr\u00e1s",
  "changelog.entries.tag-filters-show-how-many-communities-are-behind-them.body":
    "Cada uma das 53 etiquetas tem um número contado sobre os outros filtros; uma etiqueta vazia esbate-se e ignora o clique.",
  "changelog.entries.housing-filters-fold-away-until-you-need-them.title":
    "Os filtros de casas ficam recolhidos at\u00e9 precisares deles",
  "changelog.entries.housing-filters-fold-away-until-you-need-them.body":
    "Um botão Refinar esconde-os, como nos eventos; o que aplicaste aparece em etiquetas, e cada uma retira o seu filtro.",
  "changelog.entries.empty-category-filters-can-no-longer-be-picked.title":
    "Os filtros de categoria sem nada por tr\u00e1s ficam inativos",
  "changelog.entries.empty-category-filters-can-no-longer-be-picked.body":
    "Um filtro a 0 fica esbatido e ignora o clique, com o número ainda legível, e Todas as comunidades fica sempre disponível.",
  "changelog.entries.the-app-follows-your-browsers-text-size.title":
    "A aplicação segue o tamanho de letra do teu navegador",
  "changelog.entries.the-app-follows-your-browsers-text-size.body":
    "Aumenta a definição de letra do teu navegador e toda a interface cresce, avatares, contadores e títulos de cartões incluídos.",
  "changelog.entries.faint-outlines-are-visible-again-in-dark-mode.title":
    "Os contornos ténues voltam a ver-se no modo escuro",
  "changelog.entries.faint-outlines-are-visible-again-in-dark-mode.body":
    "Sessenta contornos ficavam escuros nos dois temas e escondiam as margens dos cartões; agora ficam creme no modo escuro.",
  "changelog.entries.deep-links-no-longer-flash-the-homepage.title":
    "Abrir uma ligação já não mostra a página inicial primeiro",
  "changelog.entries.deep-links-no-longer-flash-the-homepage.body":
    "Cada página carrega numa moldura vazia e define o próprio título e descrição, por isso a antevisão descreve-a bem.",
  "changelog.entries.report-one-photo-not-the-whole-gathering.title":
    "Podes denunciar uma foto, e não o evento inteiro",
  "changelog.entries.report-one-photo-not-the-whole-gathering.body":
    "Cada foto do álbum tem o seu botão de denúncia, com outing e exposição de dados no topo, porque chegam à fila de uma hora.",
  "changelog.entries.report-one-landlord-warning.title":
    "Podes denunciar um aviso sobre um senhorio, e a remoção pode ser revertida",
  "changelog.entries.report-one-landlord-warning.body":
    "Cada recomendação numa ficha de senhorio tem o seu botão de denúncia, e agir sobre uma deixa as outras de pé.",
  "changelog.entries.your-landlord-warning-outlives-your-account.title":
    "Um aviso que escreveste sobre um senhorio sobrevive à tua conta",
  "changelog.entries.your-landlord-warning-outlives-your-account.body":
    "Apagar a conta mantém as recomendações de senhorios que escreveste, sem o teu nome e com a classificação intacta.",
  "changelog.entries.correct-a-review-until-it-goes-public.title":
    "Podes corrigir uma avaliação de visita até ela ficar pública",
  "changelog.entries.correct-a-review-until-it-goes-public.body":
    "Podes editar a tua avaliação até ficar pública, e o formulário mostra-te o prazo enquanto escreves.",

  // ── Deep-scan section 2 (Magazine: the reader), built 2026-09-06 ─────────
  "changelog.entries.a-piece-can-no-longer-go-live-with-consent-unresolved.title":
    "Uma peça já não pode ir para o ar com consentimentos por resolver",
  "changelog.entries.a-piece-can-no-longer-go-live-with-consent-unresolved.body":
    "Publicar pára se um consentimento ou a leitura de sensibilidade estiverem por resolver, e diz-te o que falta.",
  "changelog.entries.the-desk-can-see-what-is-published-and-take-it-down.title":
    "A redação vê o que está publicado e pode retirá-lo",
  "changelog.entries.the-desk-can-see-what-is-published-and-take-it-down.body":
    "A fase Publicado guarda cada peça no ar, o registo dela liga à página publicada, e retirá-la do ar é um clique.",
  "changelog.entries.writers-hear-when-they-are-commissioned-and-when-they-are-published.title":
    "Quem escreve fica a saber quando lhe encomendam uma peça e quando é publicada",
  "changelog.entries.writers-hear-when-they-are-commissioned-and-when-they-are-published.body":
    "Recebes aviso quando te encomendam uma peça, a cada avanço na redação e quando vai para o ar, com ligação para a peça.",
  "changelog.entries.an-issue-dated-for-later-now-ships-on-that-morning.title":
    "Uma edição datada para mais tarde sai agora nessa manhã",
  "changelog.entries.an-issue-dated-for-later-now-ships-on-that-morning.body":
    "As peças ficam agendadas para as 09:00 desse dia, e o botão diz-te se vai publicar já ou agendar.",
  "changelog.entries.shipping-an-issue-holds-back-what-is-not-ready-and-says-why.title":
    "Publicar uma edição segura o que não está pronto e diz porquê",
  "changelog.entries.shipping-an-issue-holds-back-what-is-not-ready-and-says-why.body":
    "Só saem as peças prontas que passam as verificações do botão Publicar; as outras ficam listadas com o que falta a cada uma.",
  "changelog.entries.an-accepted-story-now-arrives-on-the-desk-as-a-real-piece.title":
    "Uma história aceite chega agora à redação como peça a sério",
  "changelog.entries.an-accepted-story-now-arrives-on-the-desk-as-a-real-piece.body":
    "O teu texto passa a ser o rascunho, ficas com o crédito de escrita, e a linha de administração liga ao registo na redação.",
  "changelog.entries.your-submitted-stories-page-is-open-to-everyone-who-submitted-one.title":
    "A página das histórias que enviaste está aberta a quem as enviou",
  "changelog.entries.your-submitted-stories-page-is-open-to-everyone-who-submitted-one.body":
    "Quem enviou uma história consegue agora abrir a página, e os números no topo vêm das tuas próprias submissões.",
  "changelog.entries.you-can-withdraw-a-story-you-submitted.title":
    "Podes retirar uma história que enviaste",
  "changelog.entries.you-can-withdraw-a-story-you-submitted.body":
    "Retira a história enquanto a redação ainda está a decidir, e ela sai logo da fila deles.",
  "changelog.entries.two-editors-can-no-longer-overwrite-each-other-silently.title":
    "Dois editores já não se sobrepõem em silêncio",
  "changelog.entries.two-editors-can-no-longer-overwrite-each-other-silently.body":
    "Se o rascunho mudou por baixo de ti, o editor pára, mantém o teu texto no ecrã e oferece-se para recarregar.",
  "changelog.entries.writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it.title":
    "Quem escreve pode ler o rascunho editado, e voltar a entregar já não o duplica",
  "changelog.entries.writers-can-read-the-edited-draft-and-refiling-no-longer-doubles-it.body":
    "Lê o rascunho da redação, parte dele e entrega de novo, acrescentando ou substituindo; repetir o texto não faz nada.",
  "changelog.entries.a-published-deck-can-no-longer-vanish-from-under-readers.title":
    "Um deck publicado já não desaparece por baixo de quem o lê",
  "changelog.entries.a-published-deck-can-no-longer-vanish-from-under-readers.body":
    "Um deck no ar tem de ser retirado antes de ser apagado, e um que uma peça ainda use não pode ser apagado.",
  "changelog.entries.issue-cover-art-can-be-uploaded-from-the-desk.title":
    "A capa da edição pode ser carregada a partir da redação",
  "changelog.entries.issue-cover-art-can-be-uploaded-from-the-desk.body":
    "Carrega a capa com o mesmo recorte e pré-visualização das outras imagens da redação; já não precisas de a alojar fora.",
  "changelog.entries.the-writer-workspace-reads-in-plain-language.title":
    "O espaço de quem escreve lê-se em linguagem normal",
  "changelog.entries.the-writer-workspace-reads-in-plain-language.body":
    "Datas, estados de pagamento e números de edição leem-se por palavras; um rascunho entregue mostra a contagem face ao pedido.",
  "changelog.entries.every-story-on-the-magazine-front-now-opens.title":
    "Todos os textos da capa da revista abrem agora",
  "changelog.entries.every-story-on-the-magazine-front-now-opens.body":
    "Os cartões vão direitos à peça, e os endereços antigos ainda levam o texto, por isso um link do ano passado funciona.",
  "changelog.entries.articles-show-the-kicker-and-standfirst-the-desk-wrote.title":
    "Os artigos mostram o que a redação escreveu por cima do título",
  "changelog.entries.articles-show-the-kicker-and-standfirst-the-desk-wrote.body":
    "O antetítulo, a secção, o lead e a entrada que a redação escreveu chegam-te, no artigo e em todos os cartões que lhe apontam.",
  "changelog.entries.issue-pages-show-the-cover-the-desk-chose.title":
    "As páginas de edição mostram a capa que a redação escolheu",
  "changelog.entries.issue-pages-show-the-cover-the-desk-chose.body":
    "Cada edição mostra a sua própria capa, só a edição em banca leva o selo de atual, e Todas as edições vai para o arquivo.",
  "changelog.entries.interactive-decks-have-their-own-index.title":
    "Os decks interativos passam a ter índice próprio",
  "changelog.entries.interactive-decks-have-their-own-index.body":
    "Os decks listam-se do mais recente ao mais antigo, pela capa e pelo cabeçalho; um link partilhado mostra o título.",
  "changelog.entries.magazine-lists-no-longer-stop-at-twenty.title":
    "As listas da revista já não param nos vinte",
  "changelog.entries.magazine-lists-no-longer-stop-at-twenty.body":
    "A pesquisa e a navegação por etiqueta e secção percorrem o arquivo todo; Todos os 25 artigos abre mesmo a lista completa.",
  "changelog.entries.the-magazine-now-browses-in-your-language.title":
    "A revista navega agora no teu idioma",
  "changelog.entries.the-magazine-now-browses-in-your-language.body":
    "A capa, a pesquisa, a navegação e o teu feed pedem o teu idioma, por isso um texto em português chega-te em português.",
  "changelog.entries.long-reads-have-contents-progress-and-a-resume-point.title":
    "As leituras longas têm índice, progresso e um sítio onde retomar",
  "changelog.entries.long-reads-have-contents-progress-and-a-resume-point.body":
    "Índice a partir dos subtítulos, barra de progresso, retomar onde ficaste, e partilhar abre a folha do telemóvel.",
  "changelog.entries.published-pieces-now-reach-your-feed.title":
    "As peças publicadas chegam agora ao teu feed",
  "changelog.entries.published-pieces-now-reach-your-feed.body":
    "Os artigos juntam-se às publicações, tópicos e eventos no teu feed, no teu idioma; os de quem bloqueaste ficam fora.",
  "changelog.entries.blocks-and-mutes-now-apply-under-magazine-articles.title":
    "Os bloqueios e os silenciamentos passam a valer nos artigos da revista",
  "changelog.entries.blocks-and-mutes-now-apply-under-magazine-articles.body":
    "Os comentários e as respostas dos artigos são filtrados como no fórum e no feed, remoções da moderação incluídas.",
  "changelog.entries.article-comments-page-and-keep-your-paragraphs.title":
    "Os comentários dos artigos paginam, e guardam os teus parágrafos",
  "changelog.entries.article-comments-page-and-keep-your-paragraphs.body":
    "Os comentários carregam mais a pedido, o cabeçalho conta o que conta mesmo, e os teus parágrafos ficam parágrafos.",
  "changelog.entries.the-submit-form-names-the-issue-that-is-actually-open.title":
    "O formulário de envio diz qual é a edição realmente aberta",
  "changelog.entries.the-submit-form-names-the-issue-that-is-actually-open.body":
    "Diz qual a edição que aceita propostas, mostra prazo só se alguém o definiu, e diz claramente quando não há nada aberto.",
  "changelog.entries.unshipped-headlines-no-longer-appear-on-issue-pages.title":
    "Os títulos por sair já não aparecem nas páginas de edição",
  "changelog.entries.unshipped-headlines-no-longer-appear-on-issue-pages.body":
    "O índice de uma edição mostra só as peças publicadas, por isso um título que a redação ainda não publicou fica escondido.",
  "changelog.entries.the-authors-directory-only-lists-writers-who-have-published.title":
    "O diretório de autoria lista só quem já publicou",
  "changelog.entries.the-authors-directory-only-lists-writers-who-have-published.body":
    "O diretório lista as pessoas cujo trabalho podes mesmo ler; antes contava todas as assinaturas criadas ao abrir um rascunho.",

  // ── Deep-scan section 6 (Gatherings), built 2026-09-06 ────────────────────
  "changelog.entries.your-reminder-and-cancellation-links-now-open-the-gathering.title":
    "Os links de lembrete e de cancelamento abrem agora o evento",
  "changelog.entries.your-reminder-and-cancellation-links-now-open-the-gathering.body":
    "Lembretes, cancelamentos e entradas de calendário abrem o evento, no telemóvel e no Google ou Apple Calendar.",

  "changelog.entries.online-gatherings-now-have-a-join-link.title":
    "Os eventos online passam a ter link de entrada",
  "changelog.entries.online-gatherings-now-have-a-join-link.body":
    "O assistente pede o link de vídeo e partilha-o com quem vai, como uma morada, nunca na página pública.",

  "changelog.entries.a-cancelled-gathering-now-says-so.title":
    "Um evento cancelado passa a dizê-lo",
  "changelog.entries.a-cancelled-gathering-now-says-so.body":
    "Diz que foi cancelado onde quer que o encontres, o botão de confirmação desaparece, e quem tem convite é avisado.",

  "changelog.entries.maybe-add-to-calendar-and-your-details-on-the-gathering-itself.title":
    "Talvez, adicionar ao calendário e os teus detalhes, na própria página do evento",
  "changelog.entries.maybe-add-to-calendar-and-your-details-on-the-gathering-itself.body":
    "Marca-te como talvez, adiciona a data ao calendário, e diz a quem organiza que levas mais alguém ou precisas de acesso.",

  "changelog.entries.choose-when-your-gathering-reminder-arrives.title":
    "Escolhe quando chega o lembrete do evento",
  "changelog.entries.choose-when-your-gathering-reminder-arrives.body":
    "Escolhe uma hora antes, um dia antes ou uma semana antes; as definições de notificações só tinham um interruptor.",

  "changelog.entries.hosts-can-run-a-gathering-again-and-take-the-door-list-offline.title":
    "Quem organiza pode repetir um evento e levar a lista da porta offline",
  "changelog.entries.hosts-can-run-a-gathering-again-and-take-the-door-list-offline.body":
    "Duplicar evento preenche o assistente com um evento passado, e Exportar na lista de presenças descarrega um ficheiro.",

  // Section 5 of the 2026-09-05 deep scan: forum, feed and saved items.
  "changelog.tag.saved": "Abrir as tuas coleções",
  "changelog.entries.you-can-take-down-a-whole-forum-post.title":
    "Podes remover uma publicação do fórum por inteiro",
  "changelog.entries.you-can-take-down-a-whole-forum-post.body":
    "Apagar remove título, mensagem inicial e ligação e atualiza as contagens; as respostas ficam sem caminho pelo fórum.",
  "changelog.entries.a-thread-always-shows-its-real-opening-post.title":
    "Um tópico mostra sempre a mensagem inicial verdadeira",
  "changelog.entries.a-thread-always-shows-its-real-opening-post.body":
    "Autor silenciado ou escondido deixa a primeira resposta no lugar; o cartão diz quando a mensagem inicial está indisponível.",
  "changelog.entries.sorting-replies-reorders-the-whole-conversation.title":
    "Ordenar as respostas reorganiza a conversa toda",
  "changelog.entries.sorting-replies-reorders-the-whole-conversation.body":
    "Mais recentes e Mais úteis ordenam todas as respostas do tópico, cada uma ainda aninhada por baixo da que responde.",
  "changelog.entries.the-forum-opens-on-active-and-top-means-this-month.title":
    "O fórum abre em Ativos, e Melhores passa a ser do mês",
  "changelog.entries.the-forum-opens-on-active-and-top-means-this-month.body":
    "Melhores ordena pelos votos do último mês antes de cair para a atividade recente, para que uma pergunta nova fique à vista.",
  "changelog.entries.forum-search-looks-inside-replies.title":
    "A pesquisa do fórum procura dentro das respostas",
  "changelog.entries.forum-search-looks-inside-replies.body":
    "Uma pergunta respondida três respostas abaixo aparece agora na pesquisa, e a dica por baixo da caixa diz isso.",
  "changelog.entries.you-can-move-a-post-to-the-right-category.title":
    "Podes mover uma publicação para a categoria certa",
  "changelog.entries.you-can-move-a-post-to-the-right-category.body":
    "Move a tua publicação nas primeiras 24 horas, pela etiqueta de categoria ou pelo menu; quem modera pode reorganizar sempre.",
  "changelog.entries.see-how-many-replies-arrived-since-you-last-looked.title":
    "Vê quantas respostas chegaram desde a última vez",
  "changelog.entries.see-how-many-replies-arrived-since-you-last-looked.body":
    "As linhas contam as respostas desde que abriste a publicação; abri-la marca-a como lida, e as notificações ficam à parte.",
  "changelog.entries.the-composer-keeps-your-whole-draft.title":
    "O editor guarda o teu rascunho inteiro",
  "changelog.entries.the-composer-keeps-your-whole-draft.body":
    "Um rascunho guarda título, categoria, comunidade, etiquetas e fotografia, e o fórum mostra o caminho de volta a ele.",
  "changelog.entries.links-in-threads-and-the-feed-open-up.title":
    "As ligações nos tópicos e na página inicial abrem-se",
  "changelog.entries.links-in-threads-and-the-feed-open-up.body":
    "Uma ligação colada numa publicação abre num cartão com título, descrição e imagem da página, como nas mensagens.",
  "changelog.entries.votes-on-the-forum-are-honest.title":
    "Os votos no fórum são honestos",
  "changelog.entries.votes-on-the-forum-are-honest.body":
    "Votar na tua própria publicação, em quem te bloqueou ou numa comunidade privada de que não fazes parte é recusado.",
  "changelog.entries.threads-show-a-preview-of-what-was-asked.title":
    "As publicações mostram uma antevisão do que foi perguntado",
  "changelog.entries.threads-show-a-preview-of-what-was-asked.body":
    "As linhas do fórum e os cartões no feed mostram as primeiras linhas, e a contagem deixa de fora as respostas apagadas.",
  "changelog.entries.hidden-members-stay-hidden-in-the-feed.title":
    "Quem se esconde continua escondido na página inicial",
  "changelog.entries.hidden-members-stay-hidden-in-the-feed.body":
    "Esconde o teu perfil, por 24 horas ou de uma pessoa, e o feed deixa de te anunciar como alguém que acabou de chegar.",
  "changelog.entries.new-this-week-now-means-this-week.title":
    "Novos esta semana passa a significar esta semana",
  "changelog.entries.new-this-week-now-means-this-week.body":
    "A lista lateral mostra só quem chegou nos últimos sete dias, e diz com clareza quando não chegou ninguém.",
  "changelog.entries.saved-items-tell-you-when-something-is-gone.title":
    "Os itens guardados dizem-te quando algo já não existe",
  "changelog.entries.saved-items-tell-you-when-something-is-gone.body":
    "Guardados, listas partilhadas e coleções marcam como indisponível um item cuja página saiu, e mantêm o título.",

  // Section 5 follow-up: cross-device drafts, link previews, saved lists.
  "changelog.entries.a-post-you-start-on-one-device-reopens-on-another.title":
    "Uma publicação começada num dispositivo reabre noutro",
  "changelog.entries.a-post-you-start-on-one-device-reopens-on-another.body":
    "O rascunho inteiro viaja contigo, comunidade, etiquetas e fotografia incluídas, mesmo guardado sem corpo.",
  "changelog.entries.link-previews-no-longer-run-out-on-shared-wifi.title":
    "As antevisões de ligações deixam de esgotar em wifi partilhado",
  "changelog.entries.link-previews-no-longer-run-out-on-shared-wifi.body":
    "A tua quota de cartões de antevisão é só tua e chega para uma página de ligações; antes um café inteiro partilhava uma.",
  "changelog.entries.saved-lists-flag-a-dead-item-before-you-file-it.title":
    "As listas de guardados assinalam um item morto antes de o arrumares",
  "changelog.entries.saved-lists-flag-a-dead-item-before-you-file-it.body":
    "A linha de guardados recentes nas tuas listas marca os itens cuja página saiu, como o resto dos teus guardados.",

  // Community spaces, 22 Sep 2026.
  // Business mailboxes, 22 Sep 2026.
  "changelog.entries.reply-as-your-business.title":
    "Responde como o teu negócio, persona ou empresa",
  "changelog.entries.reply-as-your-business.body":
    "Troca de caixa de mensagens nas Mensagens e responde aos contactos como o negócio, com o teu primeiro nome à vista só se quem gere o ativar.",

  "changelog.entries.community-spaces.title":
    "As comunidades podem abrir espaços",
  "changelog.entries.community-spaces.body":
    "Grupos mais pequenos dentro de uma comunidade, com as mesmas pessoas, moderação e regras.",

  // Uno reverse sticker art, 22 Sep 2026.
  "changelog.entries.hosts-can-delete-a-gathering-from-manage.title":
    "Quem organiza pode eliminar um evento no Gerir",
  "changelog.entries.hosts-can-delete-a-gathering-from-manage.body":
    "As Definições têm agora um botão Eliminar ao lado de Cancelar, com a mesma confirmação e regra de cancelar primeiro.",
  "changelog.entries.uno-reverse-stickers-look-like-the-real-card.title":
    "Os stickers Uno reverse parecem a carta a sério",
  "changelog.entries.uno-reverse-stickers-look-like-the-real-card.body":
    "Duas setas grossas em relevo dentro de um oval alto e inclinado, em cada bandeira do orgulho.",

  // Admin-authored listings and messaging stickers, 20 Sep 2026.
  "changelog.entries.admin-authored-listings.title":
    "Pôr um espaço do diretório em nome de alguém",
  "changelog.entries.admin-authored-listings.body":
    "A equipa escreve a página, junta cogestores e oferece-ta; aceitar é onde assumes o compromisso.",
  "changelog.entries.stickers-in-messages.title": "Stickers nas mensagens",
  "changelog.entries.stickers-in-messages.body":
    "Os admins têm um novo Criador de packs de stickers, a começar por uma carta Uno reverse em cada bandeira do orgulho.",

  // Section 9 (Local directory), 20 Sep 2026.
  "changelog.entries.a-listing-with-no-photos-skips-the-cover.title":
    "Uma ficha sem fotos salta a faixa de fotos",
  "changelog.entries.a-listing-with-no-photos-skips-the-cover.body":
    "Uma página de negócio sem fotos carregadas passa agora do nome direto para os horários, em vez de um painel a anunciar que ainda não há nenhuma.",
  "changelog.entries.a-listing-header-says-who-each-button-is-for.title":
    "O cabeçalho de um anúncio diz para quem é cada botão",
  "changelog.entries.a-listing-header-says-who-each-button-is-for.body":
    "Os controlos de quem gere o espaço e as ferramentas de moderação passam a ter faixas próprias, e as ações públicas são uma linha compacta de ícones com dicas.",
  "changelog.entries.who-runs-a-place-is-one-line.title":
    "Quem gere um espaço cabe numa linha",
  "changelog.entries.who-runs-a-place-is-one-line.body":
    "O cartão de quem gere acompanhava-te pela barra lateral; o nome e o papel ficam agora por baixo do nome da ficha, onde os lês uma vez e segues.",

  "changelog.entries.the-map-on-a-listing-draws-every-time.title":
    "O mapa da página de um negócio aparece sempre",
  "changelog.entries.the-map-on-a-listing-draws-every-time.body":
    "Abrir uma ficha a partir do diretório deixava um painel vazio no lugar do mapa até recarregares a página.",

  // Section 8 (Groups), 16 Sep 2026.
  "changelog.entries.reply-quotes-look-like-whatsapp.title":
    "As respostas citam a mensagem como no WhatsApp",
  "changelog.entries.reply-quotes-look-like-whatsapp.body":
    "A mensagem citada fica num painel mais escuro, com o nome a cores e a miniatura da foto na ponta.",
  "changelog.entries.chat-camera-in-one-screen.title":
    "Tira uma foto no chat num só ecrã",
  "changelog.entries.chat-camera-in-one-screen.body":
    "A câmara abre dentro da conversa, e a tua foto enche o ecrã com a legenda e o botão de enviar.",
  "changelog.entries.photo-captions-sit-in-a-bubble.title":
    "As legendas das fotos ficam num balão",
  "changelog.entries.photo-captions-sit-in-a-bubble.body":
    "A legenda por baixo de uma foto na conversa usa agora o mesmo balão de uma mensagem de texto.",
  "changelog.entries.saving-a-chat-photo-downloads-it.title":
    "Descarregar uma foto da conversa guarda-a",
  "changelog.entries.saving-a-chat-photo-downloads-it.body":
    "O botão Descarregar no visualizador de fotos guarda agora o ficheiro diretamente no teu dispositivo.",
  "changelog.entries.back-from-a-chat-returns-to-your-chats.title":
    "O gesto de voltar do telemóvel já leva de uma conversa para a lista de conversas.",
  "changelog.entries.back-from-a-chat-returns-to-your-chats.body":
    "No telemóvel, voltar de uma conversa aberta leva-te à lista de conversas, e voltar outra vez sai das Mensagens.",
  "changelog.entries.choose-who-can-add-you-to-a-group.title":
    "Escolhe quem te pode juntar a um grupo",
  "changelog.entries.choose-who-can-add-you-to-a-group.body":
    "Os convites chegam aos Pedidos com Aceitar e Recusar, mais uma notificação e um push, e ninguém é readicionado em silêncio.",
  "changelog.entries.end-a-group-or-hand-it-to-someone-else.title":
    "Termina um grupo, ou passa-o a outra pessoa",
  "changelog.entries.end-a-group-or-hand-it-to-someone-else.body":
    "Sair pede agora confirmação e diz quem fica com a posse, quer fosses ou não o dono.",
  "changelog.entries.give-a-group-a-description-and-a-join-link.title":
    "Dá a um grupo uma descrição e uma ligação de convite",
  "changelog.entries.give-a-group-a-description-and-a-join-link.body":
    "Quem é dono ou admin partilha uma ligação de convite que mostra o grupo antes, e pode repor ou desligar quando quiser.",
  "changelog.entries.block-and-report-now-reach-into-groups.title":
    "Bloquear e denunciar chegam agora aos grupos",
  "changelog.entries.block-and-report-now-reach-into-groups.body":
    "Bloqueados deixam de se ver no grupo, cada membro tem Bloquear e Denunciar, e o grupo também pode ser denunciado.",
  "changelog.entries.group-timelines-explain-what-changed.title":
    "As linhas do tempo dos grupos explicam o que mudou",
  "changelog.entries.group-timelines-explain-what-changed.body":
    "As novas mensagens marcam mudanças de admin, de dono, de foto e de descrição, e falam contigo quando a mudança é sobre ti.",
  "changelog.entries.sanctioned-members-lose-their-group-powers.title":
    "Membros sancionados perdem os poderes no grupo",
  "changelog.entries.sanctioned-members-lose-their-group-powers.body":
    "Deixam de poder adicionar, remover ou promover pessoas, mudar o nome ou a foto do grupo, e fixar passa a ter um limite.",
  "changelog.entries.leaving-a-group-actually-leaves-it-behind.title":
    "Sair de um grupo agora deixa-o mesmo para trás",
  "changelog.entries.leaving-a-group-actually-leaves-it-behind.body":
    "Quem sai perde a lista de membros e quem leu o quê, os seletores param no limite, e as menções antigas deixam de chegar.",
  "changelog.entries.co-author-credit-notice.title":
    "Coautores sabem quando os creditas",
  "changelog.entries.co-author-credit-notice.body":
    "Quem é creditado recebe um aviso e pode tirar o nome, e um bloqueio posterior retira o crédito.",
  "changelog.entries.unlinked-persona-fresh-start.title":
    "Desligar uma persona dá-lhe um novo começo",
  "changelog.entries.unlinked-persona-fresh-start.body":
    "Ganha um novo id, novos endereços de imagem e uma nova caixa de mensagens, por isso nada na página aponta para ti.",
  "changelog.entries.matched-chats-keep-surnames-private.title":
    "Os chats do Go together mantêm os apelidos privados",
  "changelog.entries.matched-chats-keep-surnames-private.body":
    "Cada membro aparece pelo primeiro nome em todo o chat combinado, incluindo menções, fotos e notificações.",
  "changelog.entries.invite-link-use-limit.title":
    "Limita quantas pessoas um link de convite deixa entrar",
  "changelog.entries.invite-link-use-limit.body":
    "Escolhe 1, 5, 25 ou utilizações ilimitadas ao criar ou repor o link de convite de um grupo.",
  "changelog.entries.your-suggested-places.title":
    "Vê os espaços que sugeriste",
  "changelog.entries.your-suggested-places.body":
    "O teu perfil mostra cada espaço que sugeriste e em que ponto está, com uma forma rápida de enviar uma correção.",
  "changelog.entries.therapist-status-confirmed.title":
    "A disponibilidade de terapeutas mostra quando foi confirmada",
  "changelog.entries.therapist-status-confirmed.body":
    "Estados com mais de 60 dias aparecem por confirmar, e cada terapeuta pode confirmar o seu com um toque.",
  "changelog.entries.housing-blocks-and-takedowns.title":
    "A habitação respeita bloqueios e explica retiradas",
  "changelog.entries.housing-blocks-and-takedowns.body":
    "Membros bloqueados veem o anúncio como indisponível, e um quarto retirado após denúncia explica porquê e como recorrer.",
  "changelog.entries.desk-scheduling-clarity.title":
    "A redação da revista é clara sobre peças agendadas",
  "changelog.entries.desk-scheduling-clarity.body":
    "Quem edita escolhe tradutores na equipa, e a redação diz quando quem escreve ou a comunidade vão ser avisados.",
  "changelog.entries.more-in-portuguese.title":
    "Mais partes do QueerPulse falam português",
  "changelog.entries.more-in-portuguese.body":
    "Notificações push, contagens de temas na pesquisa, detalhes de clínicas e fichas da biblioteca seguem o teu idioma.",
  "changelog.entries.retry-when-loading-fails.title":
    "Tenta outra vez quando uma página não carrega",
  "changelog.entries.retry-when-loading-fails.body":
    "Comentários, secções da revista, biblioteca e avaliações de empregadores oferecem Tentar de novo e mantêm o que já carregou.",
  "changelog.entries.finance-losses-in-red.title":
    "Despesas e perdas aparecem a vermelho",
  "changelog.entries.finance-losses-in-red.body":
    "No editor de finanças, as despesas e um saldo negativo passam a ler-se a vermelho num relance.",
  "changelog.entries.sharper-staff-tools.title":
    "Ferramentas mais afinadas para a equipa",
  "changelog.entries.sharper-staff-tools.body":
    "A moderação vê provas de habitação, pedidos de segurança têm fila própria e os guias editam-se secção a secção.",

  // ── Meet the team on business pages (2026-10-19) ──
  "directory.detail.team.title": "Conhece a <em>equipa</em>",
  "directory.detail.team.sub":
    "As pessoas que trabalham aqui. Toca numa para abrires a página dela",
  "directory.detail.team.memberChip": "Membro",
  "directory.detail.team.showAll": "Mostrar todas ({count})",
  "directory.detail.team.showFewer": "Mostrar menos",
  "listBusiness.editor.section.team": "Equipa",
  "listBusiness.editor.nav.awaitingCount_one":
    "{count} à espera da tua resposta",
  "listBusiness.editor.nav.awaitingCount_other":
    "{count} à espera da tua resposta",
  "listBusiness.team.intro":
    "Mostra na tua página as personas e as pessoas da comunidade que trabalham aqui. Cada uma aparece quando disser que sim",
  "listBusiness.team.notLiveNotice":
    "O teu anúncio tem de estar publicado e visível no diretório antes de poderes convidar ou aprovar alguém",
  "listBusiness.team.search.label": "Procura uma persona pelo nome ou @handle",
  "listBusiness.team.search.placeholder": "Nome ou @handle",
  "listBusiness.team.search.hint": "Escreve pelo menos 2 caracteres",
  "listBusiness.team.search.empty":
    "Nenhuma persona publicada corresponde a isso",
  "listBusiness.team.search.loadError":
    "Não conseguimos pesquisar agora. Tenta outra vez",
  "listBusiness.team.search.resultCount_one": "{count} persona encontrada",
  "listBusiness.team.search.resultCount_other": "{count} personas encontradas",
  "listBusiness.team.candidate.pending": "À espera de resposta",
  "listBusiness.team.candidate.accepted": "Na equipa",
  "listBusiness.team.candidate.askedYou": "Pediu para entrar",
  "listBusiness.team.roleLabel.label": "Função na tua página (opcional)",
  "listBusiness.team.roleLabel.placeholder": "Artista residente",
  "listBusiness.team.roleLabel.hint": "Uma linha, até 40 caracteres",
  "listBusiness.team.inviteCta": "Convidar para a equipa",
  "listBusiness.team.inviteAria": "Convidar para a equipa: {name}",
  "listBusiness.team.inviteHeading": "Convidar para a equipa",
  "listBusiness.team.invite.tabsLabel": "Quem convidar",
  "listBusiness.team.invite.tab.personas": "Personas",
  "listBusiness.team.invite.tab.members": "Membros",
  "listBusiness.team.member.hint":
    "Convida uma das tuas conexões. Aparece na tua página quando aceitar",
  "listBusiness.team.member.searchLabel":
    "Pesquisa uma pessoa entre as tuas conexões",
  "listBusiness.team.member.loadingConnections": "A carregar as tuas conexões",
  "listBusiness.team.member.noConnections":
    "Ainda não tens conexões para convidar",
  "listBusiness.team.member.connectionsLoadError":
    "Não conseguimos carregar as tuas conexões. Tenta outra vez",
  "listBusiness.team.member.allListed":
    "Toda a gente que aparece aqui já foi convidada ou está na tua equipa",
  "listBusiness.team.member.inviteCta": "Convidar membro para a equipa",
  "listBusiness.team.member.inviteAria":
    "Convidar membro para a equipa: {name}",
  "listBusiness.team.member.sendingCta": "A enviar convite",
  "listBusiness.team.member.meta": "Membro · @{slug}",
  "listBusiness.team.requests.heading": "Pedidos para entrar",
  "listBusiness.team.approveCta": "Aprovar",
  "listBusiness.team.approveAria": "Aprovar {name}",
  "listBusiness.team.declineCta": "Recusar",
  "listBusiness.team.declineAria": "Recusar {name}",
  "listBusiness.team.invites.heading": "Convites enviados",
  "listBusiness.team.cancelInviteCta": "Cancelar convite",
  "listBusiness.team.cancelInviteAria": "Cancelar convite: {name}",
  "listBusiness.team.accepted.heading": "Na tua página",
  "listBusiness.team.accepted.count": "{count} de {max}",
  "listBusiness.team.accepted.empty":
    "Ainda ninguém aparece na tua página. Convida uma persona ou uma pessoa, ou aprova um pedido",
  "listBusiness.team.moveUpAria": "Subir {name}",
  "listBusiness.team.moveDownAria": "Descer {name}",
  "listBusiness.team.movedStatus":
    "{name} está agora na posição {position} de {count}",
  "listBusiness.team.editRoleCta": "Editar função",
  "listBusiness.team.editRoleAria": "Editar função: {name}",
  "listBusiness.team.saveRoleCta": "Guardar função",
  "listBusiness.team.cancelEditCta": "Cancelar",
  "listBusiness.team.removeCta": "Remover da equipa",
  "listBusiness.team.removeAria": "Remover da equipa: {name}",
  "listBusiness.team.removeConfirm.title": "Remover {name} da tua equipa?",
  "listBusiness.team.removeConfirm.titleHidden":
    "Remover esta persona da tua equipa?",
  "listBusiness.team.removeConfirm.titleHiddenMember":
    "Remover esta pessoa da tua equipa?",
  "listBusiness.team.removeConfirm.body":
    "Esta persona deixa de aparecer na tua página de imediato. Podes voltar a convidá-la mais tarde",
  "listBusiness.team.removeConfirm.bodyMember":
    "Esta pessoa deixa de aparecer na tua página de imediato. Podes voltar a convidá-la mais tarde",
  "listBusiness.team.hiddenPersona.name":
    "Uma persona que não está visível de momento",
  "listBusiness.team.hiddenPersona.hint":
    "Volta a aparecer na tua página quando ficar visível",
  "listBusiness.team.hiddenMember.name":
    "Uma pessoa que não está visível neste momento",
  "listBusiness.team.hiddenMember.hint":
    "Volta a aparecer na tua página quando estiver visível",
  "listBusiness.team.toast.invited": "Convite enviado",
  "listBusiness.team.toast.added": "Adicionada à tua equipa",
  "listBusiness.team.toast.declined": "Pedido recusado",
  "listBusiness.team.toast.cancelled": "Convite cancelado",
  "listBusiness.team.toast.removed": "Removida da tua equipa",
  "listBusiness.team.toast.roleSaved": "Função guardada",
  "listingTeam.errors.personaNotFound": "Não encontrámos essa persona",
  "listingTeam.errors.listingNotFound":
    "Não encontrámos esse negócio. Pode estar escondido de momento",
  "listingTeam.errors.linkGone": "Isto já foi respondido ou retirado",
  "listingTeam.errors.personaIneligible":
    "Esta persona pode entrar numa equipa quando estiver publicada, tiver um handle e estiver visível para pessoas da comunidade ou para toda a gente",
  "listingTeam.errors.listingNotLive":
    "O negócio tem de estar publicado e visível no diretório primeiro",
  "listingTeam.errors.alreadyPendingInvite":
    "Já há um convite a esta persona à espera de resposta",
  "listingTeam.errors.alreadyPendingRequest":
    "Já há um pedido desta persona à espera de resposta",
  "listingTeam.errors.alreadyAccepted": "Esta persona já faz parte da equipa",
  "listingTeam.errors.cooldown":
    "Isto foi recusado há pouco tempo. Podes voltar a pedir a partir de {date}",
  "listingTeam.errors.cooldownLater":
    "Isto foi recusado há pouco tempo. Podes voltar a pedir mais tarde",
  "listingTeam.errors.teamFull":
    "Esta equipa está completa. Um negócio pode mostrar até {max} pessoas",
  "listingTeam.errors.memberNotFound":
    "Essa pessoa não é uma das tuas conexões ou não está disponível neste momento",
  "listingTeam.errors.memberIneligible":
    "Esta pessoa não pode entrar numa equipa neste momento. O perfil dela tem de estar aberto e visível",
  "listingTeam.errors.memberFull":
    "Esta pessoa já está em {max} equipas, o máximo a que pode pertencer",
  "listingTeam.errors.memberFullYou":
    "Já estás em {max} equipas, o máximo a que podes pertencer",
  "listingTeam.errors.memberAlreadyPendingInvite":
    "Já existe um convite para esta pessoa à espera de resposta",
  "listingTeam.errors.memberAlreadyAccepted":
    "Esta pessoa já faz parte da equipa",
  "listingTeam.errors.memberCooldown":
    "Esta pessoa recusou há pouco tempo. Podes voltar a convidá-la a partir de {date}",
  "listingTeam.errors.memberCooldownLater":
    "Esta pessoa recusou há pouco tempo. Podes voltar a convidá-la mais tarde",
  "listingTeam.errors.pendingFullListing":
    "Tens {max} convites e pedidos à espera. Responde ou cancela alguns antes de enviares mais",
  "listingTeam.errors.pendingFullPersona":
    "Este negócio tem demasiados pedidos à espera de momento. Tenta mais tarde",
  "listingTeam.errors.personaFull":
    "Esta persona já está em {max} equipas, o máximo possível",
  "listingTeam.errors.personaRequestsFull":
    "Esta persona tem {max} pedidos à espera. Cancela um para enviar outro",
  "listingTeam.errors.notAccepted": "Este vínculo à equipa já terminou",
  "listingTeam.errors.orderMismatch":
    "A equipa acabou de mudar. Tenta outra vez",
  "listingTeam.errors.tooFast":
    "Estás a fazer isto depressa demais. Espera um minuto e tenta outra vez",
  "listingTeam.errors.offline":
    "Não conseguimos chegar à QueerPulse. Verifica a tua ligação e tenta outra vez",
  "listingTeam.errors.timedOut":
    "A QueerPulse demorou demasiado a responder. Tenta outra vez dentro de instantes",
  "listingTeam.errors.serverProblem":
    "O nosso servidor teve um problema com isto. Tenta outra vez dentro de instantes",
  "listingTeam.errors.genericStatus":
    "Algo correu mal (erro {status}). Tenta outra vez",
  "listingTeam.errors.generic": "Algo correu mal. Tenta outra vez",
};
