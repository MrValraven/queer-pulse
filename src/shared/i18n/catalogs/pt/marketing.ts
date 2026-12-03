import type { Catalog } from "../../types";

/**
 * Marketing — pt-PT inclusivo. Mesmas chaves que `en/marketing.ts`.
 *
 * O texto do Changelog está em `changelog.ts` e `changelogArchive.ts`.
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
  "listBusiness.saveLater.cause.limitReached":
    "Tens {maxDrafts} rascunhos guardados. Apaga um para começares outro.",
  "listBusiness.saveLater.cause.tooLarge":
    "Este rascunho é demasiado grande para guardar. Encurta uma lista longa e tenta outra vez.",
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
    "Uma única linha, mostrada em grande no topo da tua página. <em>Põe nela o essencial do que fazes.</em>",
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
  "listBusiness.trading.cause.movedToListingNotYours":
    "Só podes indicar outro anúncio que geres.",
  "listBusiness.trading.cause.movedToListingNotLive":
    "Esse anúncio ainda não está publicado no diretório.",
  "listBusiness.trading.movedToListing.label":
    "O teu novo espaço também está aqui?",
  "listBusiness.trading.movedToListing.hint":
    "Escolhe o anúncio dele e a tua página antiga passa a levar diretamente até lá.",
  "listBusiness.trading.movedToListing.none": "Sem anúncio na QueerPulse",
  "listBusiness.trading.movedToListing.empty":
    "Ainda não tens outro anúncio publicado para ligar. Quando o teu novo espaço estiver publicado aqui, podes ligá-lo a partir desta página.",
  "listBusiness.trading.movedToListing.loadFailed":
    "Os teus outros anúncios não carregaram, por isso agora não dá para ligar nenhum. {cause}",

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
  "volunteerManage.decide.full":
    "Todas as vagas já estão preenchidas, por isso não dá para aceitar esta candidatura.",
  "volunteerManage.decide.alreadyDecided": "Esta candidatura já foi decidida.",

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
    "Escolhe entre as tuas conexões. Cada pessoa recebe um convite e aparece na equipa quando aceitar.",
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
  "submitPartner.cause.alreadyPending":
    "Já te candidataste por esta organização. Vamos dar-te uma resposta.",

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
  "volunteerTeam.invites.title": "Convites para equipas",
  "volunteerTeam.invites.note":
    "Apareces numa equipa quando aceitas o convite.",
  "volunteerTeam.invites.roleAtOrg": "{role} em {org}",
  "volunteerTeam.invites.invitedBy": "{name} convidou-te para esta equipa",
  "volunteerTeam.actions.accept": "Aceitar convite",
  "volunteerTeam.actions.decline": "Recusar convite",
  "volunteerTeam.actions.leave": "Sair da equipa",
  "volunteerTeam.status.invited":
    'Foste convidade para esta equipa. Apareces em "Quem já está cá" quando aceitares.',
  "volunteerTeam.status.accepted": "Fazes parte desta equipa.",
  "volunteerTeam.status.pendingForPoster": "À espera de resposta de {names}",
  "volunteerTeam.error.inviteGone": "Este convite já não está aberto.",
  "volunteerTeam.error.closed":
    "Esta oportunidade fechou, por isso a equipa já não recebe mais ninguém.",
  "volunteerTeam.error.generic":
    "Não conseguimos guardar a tua resposta. Tenta outra vez.",
};
