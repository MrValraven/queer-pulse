import type { Catalog } from "../../types";

/**
 * The audience landing page for communities and collectives (`/for/communities`): its meta, hero, sections,
 * sample content and questions.
 */
export const forCommunities: Catalog = {
  "meta.title": "QueerPulse para comunidades e coletivos",
  "meta.description":
    "A tua gente, as conversas e os eventos num só sítio, geridos por quem organiza.",

  // ── Hero ──
  "hero.eyebrow": "Para comunidades e coletivos",
  "hero.title": "A tua gente, as conversas e os eventos, <em>num só sítio</em>",
  "hero.lede":
    "Clubes, crews, círculos e coletivos vivem aqui por inteiro: quem entra, o que se conversa, o próximo evento e a própria noite, tudo nas mãos de quem o organiza.",
  "hero.proof.review": "A tua equipa revê cada pedido",
  "hero.proof.team": "Organiza tudo com cotitulares e mods",
  "hero.proof.page": "Eventos, conversa e pessoas numa só página",
  "cta.startCommunity": "Criar uma comunidade",
  "cta.createEvent": "Criar um evento",

  // ── Showcase frame labels ──
  "frame.poster": "Cartaz de evento",
  "frame.communityCard": "Cartão de comunidade",
  "frame.discussion": "Publicação na página de uma comunidade",
  "frame.tiers":
    "As quatro formas de uma comunidade deixar entrar pessoas e um pedido de entrada",
  "frame.team": "Equipa com responsável, cotitular e mod",
  "frame.threads": "Tópicos na Discussão de uma comunidade",
  "frame.hosts":
    "Quem organiza um evento, com coorganização e uma comunidade convidada",
  "frame.guestList": "Lista de pessoas convidadas à porta",
  "lineup.title": "Lineup",

  // ── Sample content ──
  "sample.community.description":
    "Um coletivo queer de artes que cola cartazes, faz noites de clube e põe artistas do bairro no cartaz.",
  "sample.event.title": "Glitter Paste: Noite de Clube de Outono",
  "sample.discussion.time": "há 2 horas",
  "sample.discussion.text":
    "os cartazes da noite de outono já estão impressos e estão incríveis!! quem pode na quinta para ajudar a colá-los por Arroios, nós levamos os pincéis e a cola e no fim há petiscos",
  "sample.banHold.note":
    "pedimos duas vezes para deixar de seguir pessoas até casa depois da noite de clube e continuou",
  "sample.joinRequest.note":
    "vi os vossos cartazes por Arroios inteira e adorava ajudar a colar os próximos, tenho bicicleta e muitas noites livres",
  "sample.joinRequest.time": "3 horas",
  "sample.thread.zine.title":
    "Zine para a noite de outono: quem escreve, quem desenha?",
  "sample.thread.zine.time": "há 3 dias",
  "sample.thread.firstTimers.title":
    "Ideias para tornar a mesa de boas-vindas mais acolhedora",
  "sample.thread.firstTimers.time": "na semana passada",
  "album.title": "Fotos do evento",
  "album.count_one": "{count} foto",
  "album.count_other": "{count} fotos",

  // ── Where it all lives today ──
  "scatter.title":
    "A tua comunidade vive <em>em quatro sítios ao mesmo tempo</em>",
  "scatter.lede":
    "Se organizas um coletivo, já conheces a história. Cada parte está numa app diferente, e és tu quem segura tudo junto.",
  "scatter.chat.label": "O grupo de conversa",
  "scatter.chat.quote":
    "trezentas mensagens durante a noite e a data do próximo evento está algures lá no meio",
  "scatter.sheet.label": "A folha de cálculo",
  "scatter.sheet.quote":
    "quem fez a folha de inscrições saiu e agora ninguém a consegue editar",
  "scatter.form.label": "O formulário de entrada",
  "scatter.form.quote":
    "as respostas caem no email de alguém e ficam lá semanas",
  "scatter.photos.label": "A pasta das fotos",
  "scatter.photos.quote":
    "as fotos da última vez estão num link que expirou em março",
  "scatter.vignette.viewOnly": "Só leitura",
  "scatter.vignette.waiting": "3 semanas",
  "scatter.vignette.expired": "Link expirado",
  "scatter.together": "Tudo isto numa só página de comunidade na QueerPulse",

  // ── How it works here ──
  "walkthrough.title": "Do primeiro olá <em>à última música</em>",
  "walkthrough.lede":
    "A página da comunidade junta as pessoas, as conversas e os eventos, e quem a organiza divide o trabalho.",
  "walkthrough.join.title": "Escolhe como se entra",
  "walkthrough.join.body":
    "Aberta a todas as pessoas, por pedido, por convite pessoal, ou privada e escondida do Descobrir. Os pedidos chegam à fila da tua equipa, que aprova ou recusa cada um.",
  "walkthrough.tier.public":
    "Qualquer pessoa na QueerPulse entra com um toque.",
  "walkthrough.tier.request": "As pessoas pedem e a tua equipa responde.",
  "walkthrough.tier.invite": "Só entra quem convidas pelo nome.",
  "walkthrough.tier.private":
    "Escondida do Descobrir, visível para a tua gente e para quem convidas.",
  "walkthrough.team.title": "Organiza em conjunto",
  "walkthrough.team.body":
    "Uma pessoa responsável, cotitulares com quase todos os poderes dela, e mods que mantêm o ambiente bom. O trabalho é partilhado e ninguém fica com tudo às costas.",
  "walkthrough.team.rosterTitle": "Quem organiza",
  "walkthrough.talk.title": "Conversa num sítio fácil de encontrar",
  "walkthrough.talk.body":
    "Publicações rápidas com reações no Pulso, conversas mais longas na Discussão. Fica tudo na página da comunidade, à espera da próxima pessoa que entrar.",
  "walkthrough.events.title": "Faz eventos com a tua gente",
  "walkthrough.events.body":
    "Anuncia a noite, junta pessoas coanfitriãs, convida outras comunidades como convidadas e monta o lineup. Quem organiza convida pessoas para o cartaz, e quando aceitam aparecem com o seu ofício ao lado do nome.",
  "walkthrough.door.title": "Abre a porta na noite do evento",
  "walkthrough.door.body":
    "Faz o check-in pela lista de pessoas convidadas ou lendo o cartão de sócio, e vê as entradas a crescer. Depois do evento, quem organiza junta as fotos ao álbum do evento.",

  // ── Try it ──
  "tryIt.title": "Acompanha um evento <em>do início ao fim</em>",
  "tryIt.lede":
    "Escolhe um momento e vê os componentes reais do evento mudarem com ele.",
  "tryIt.switchLabel": "Momento da vida do evento",
  "tryIt.state.announce": "Anúncio",
  "tryIt.state.lineup": "Lineup",
  "tryIt.state.doors": "Porta",
  "tryIt.state.photos": "Fotos",
  "tryIt.frame.announce": "Cartaz de evento",
  "tryIt.frame.lineup": "Cartaz de evento com o lineup",
  "tryIt.frame.doors": "Contador de entradas na noite",
  "tryIt.frame.photos": "Álbum de fotos de um evento",
  "tryIt.caption.announce":
    "Sai o cartaz com a data, o bairro e quem organiza, e as pessoas dizem que vão.",
  "tryIt.caption.lineup":
    "O lineup enche à medida que DJs, artistas drag e quem dança aceitam os convites, cada pessoa com o seu ofício ao lado do nome.",
  "tryIt.caption.doors":
    "A porta abre e o contador soma as entradas enquanto quem organiza risca os nomes da lista.",
  "tryIt.caption.photos":
    "Depois do evento quem organiza junta as fotos, e só quem organiza e as pessoas que iam as podem ver.",

  // ── All in one place ──
  "allInOne.title": "Uma página <em>no lugar da pilha</em>",
  "allInOne.lede":
    "As ferramentas que hoje coses umas às outras, e o que a página da comunidade põe no lugar delas.",
  "allInOne.before.chat": "Um grupo de conversa que nunca dorme",
  "allInOne.before.sheet": "Uma folha de cálculo de quem está dentro",
  "allInOne.before.tickets": "Um site de bilhetes para cada evento",
  "allInOne.before.photos": "Uma pasta partilhada de fotos",
  "allInOne.before.money": "Um link de donativos que ninguém encontra",
  "allInOne.after.page":
    "Uma página da comunidade com a tua gente, publicações e conversas",
  "allInOne.after.events":
    "Eventos com coorganização, comunidades convidadas e lineup",
  "allInOne.after.door": "Check-in à porta e um álbum depois",
  "allInOne.after.support": "Um separador Apoiar com as formas de te ajudar",
  "allInOne.after.quiz":
    "Noites de quiz com o Pulse Live, jogadas no telemóvel",
  "allInOne.after.together":
    "Vamos juntes, para quem vem a solo chegar com um pequeno grupo",

  // ── Safe by design ──
  "safety.title": "Nas mãos <em>da tua gente</em>",
  "safety.lede":
    "As ferramentas que mantêm uma comunidade boa e as suas pessoas seguras já vêm incluídas.",
  "safety.bans.title": "Banimentos a duas mãos",
  "safety.bans.body":
    "Um banimento afasta a pessoa de imediato, e um banimento permanente precisa da assinatura de uma segunda pessoa da moderação.",
  "safety.log.title": "Um registo de governação",
  "safety.log.body":
    "Cada mudança de papel, remoção, banimento e alteração de definições fica registada, para a tua equipa saber quem fez o quê.",
  "safety.private.title": "Privada quando precisas",
  "safety.private.body":
    "Uma comunidade privada fica fora do Descobrir, e a sua página só abre para a tua gente e para quem convidas.",
  "safety.photos.title": "Fotos que se podem denunciar",
  "safety.photos.body":
    "Quem pode ver uma foto do evento pode denunciá-la, e quem a juntou pode retirá-la.",
  "safety.conduct.body":
    "O código de conduta da QueerPulse aplica-se em toda a plataforma, incluindo a tua comunidade e os seus eventos.",
  "safety.conduct.cta": "Ler o código de conduta",
  "safety.pledge.title":
    "Todas as comunidades aqui seguem <em>um só código de conduta.</em>",
  "safety.banFrame":
    "Um banimento à espera que uma segunda pessoa da moderação concorde",
  "safety.logFrame":
    "Entradas recentes no registo de governação de uma comunidade",
  "safety.privateFrame": "O cartão de uma comunidade privada",
  "safety.photosFrame": "Uma foto de evento com a opção de denúncia",

  // ── Questions ──
  "faq.whoSees.question": "Quem pode ver a nossa comunidade?",
  "faq.whoSees.answer":
    "A QueerPulse funciona só por convite, por isso só quem está na QueerPulse vê comunidades. As comunidades abertas, por pedido e só por convite aparecem no Descobrir. Uma comunidade <b>privada</b> fica escondida, e a sua página só abre para a sua gente e para quem tem convite.",
  "faq.private.question": "Podemos mantê-la privada?",
  "faq.private.answer":
    "Sim. Escolhe <b>Privada</b> e a comunidade sai do Descobrir. Só se entra com um convite da tua equipa.",
  "faq.team.question": "Podemos organizá-la entre várias pessoas?",
  "faq.team.answer":
    "Sim. Há uma pessoa <b>responsável</b>, e podes juntar <b>cotitulares</b> com quase todos os poderes dela, mais <b>mods</b> que cuidam das publicações, dos pedidos e das pessoas. Só a pessoa responsável pode passar a comunidade a outra pessoa ou arquivá-la.",
  "faq.together.question": "Podemos fazer eventos com outras comunidades?",
  "faq.together.answer":
    "Sim. Junta pessoas coanfitriãs a um evento e convida outras comunidades a participar como convidadas. Cada uma aceita ou recusa o convite.",
  "faq.support.question": "As pessoas podem apoiar-nos com dinheiro?",
  "faq.support.answer":
    "A tua comunidade pode ter um separador <b>Apoiar</b> com as formas de ajudar: um link de angariação, um número MB WAY ou uma transferência bancária, com uma linha sobre o destino do apoio. O dinheiro vai direto para a comunidade, e a QueerPulse nunca lhe toca.",

  // ── Closing ──
  "closing.title": "Traz a tua gente <em>para casa</em>",
  "closing.body":
    "Cria a página da tua comunidade, cola o primeiro cartaz e deixa a tua gente encontrar-se.",
};
