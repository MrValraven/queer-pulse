import type { Catalog } from "../../types";

/**
 * Cópia da página Feed. Corpos de publicações/autores/datas, e as
 * especificidades de convívios/artigos/pessoas (`FEED_POST`, `NEW_THIS_WEEK`,
 * os convívios próximos da barra lateral, os títulos de `SavedArticleCard`/
 * `RecapCard`) ficam deliberadamente FORA deste catálogo — em modo live vêm de
 * `GET /feed` (ver `api/feed.adapters.ts`): é conteúdo escrito por pessoas da
 * comunidade, nunca traduzido. Os valores de `FEED_TABS` mantêm-se os ids
 * canónicos em inglês usados no resto da app para filtrar/persistir — só as
 * etiquetas `tab.*` abaixo são traduzidas (indireção chave-etiqueta; ver o
 * comentário de `FEED_TAB_COPY` em feed.data.ts).
 *
 * Registo: tu (nunca você). "Membros" torna-se "pessoas". Nas ações de
 * moderação (silenciar/bloquear), as confirmações usam a segunda pessoa
 * ("Silenciaste {name}") em vez de um particípio passado concordado em
 * género, para nunca presumir o género de quem foi silenciade/bloqueade.
 */
export const feed: Catalog = {
  // ── Etiquetas dos separadores (o id canónico mantém-se em inglês) ───────
  "tab.all": "Tudo",
  "tab.communities": "Comunidades",
  "tab.connections": "Conexões",
  "tab.gatherings": "Eventos",
  "tab.people": "Pessoas",
  "tab.posts": "Publicações",
  "tab.listAria": "Filtrar o teu feed",

  // ── Cópia de vazio/erro por separador (FEED_TAB_COPY) — mantida distinta ─
  "tab.all.empty.title": "O teu feed está tranquilo",
  "tab.all.empty.description":
    "Quando as pessoas e comunidades que segues publicarem, se encontrarem, ou receberem alguém novo, isso aparece aqui.",
  "tab.all.empty.action": "Encontrar pessoas para seguir",
  "tab.all.error.title": "Não foi possível carregar o teu feed",
  "tab.all.error.description":
    "Algo impediu a ligação à comunidade. Tenta outra vez.",

  "tab.communities.empty.title": "Ainda sem pulso das comunidades",
  "tab.communities.empty.description":
    "Junta-te a uma comunidade e os seus planos, notas fixadas, e conversas vão reunir-se aqui.",
  "tab.communities.empty.action": "Explorar comunidades",
  "tab.communities.error.title": "Não foi possível chegar às tuas comunidades",
  "tab.communities.error.description":
    "O pulso das tuas comunidades não chegou. Tenta novamente daqui a pouco.",

  "tab.connections.empty.title": "Ainda nada das tuas conexões",
  "tab.connections.empty.description":
    "Assim que te conectares a pessoas aqui, o que publicarem ou organizarem aparece nesta aba.",
  "tab.connections.empty.action": "Encontrar pessoas para te conectares",
  "tab.connections.error.title":
    "Não foi possível carregar o feed das tuas conexões",
  "tab.connections.error.description":
    "Não conseguimos chegar à atividade das tuas conexões. Tenta outra vez.",

  "tab.gatherings.empty.title": "Ainda nada marcado",
  "tab.gatherings.empty.description":
    "Quando um evento em que participas for anunciado ou resumido, vais encontrá-lo aqui.",
  "tab.gatherings.empty.action": "Ver o que há",
  "tab.gatherings.error.title": "Não foi possível carregar os eventos",
  "tab.gatherings.error.description":
    "Não conseguimos chegar ao que aí vem. Tenta outra vez.",

  "tab.people.empty.title": "Ainda sem caras novas",
  "tab.people.empty.description":
    "À medida que pessoas da tua rede chegarem ou partilharem algo, vão aparecer aqui.",
  "tab.people.empty.action": "Conhecer a comunidade",
  "tab.people.error.title": "Não foi possível carregar caras novas",
  "tab.people.error.description":
    "Não conseguimos chegar às chegadas mais recentes. Tenta novamente daqui a pouco.",

  "tab.posts.empty.title": "Sossegado por aqui, por agora",
  "tab.posts.empty.description":
    "Segue mais pessoas, ou começa tu a conversa, e as publicações vão preencher este espaço.",
  "tab.posts.empty.action": "Ir para o fórum",
  "tab.posts.error.title": "Não foi possível carregar publicações",
  "tab.posts.error.description":
    "A conversa não chegou desta vez. Tenta outra vez.",

  "common.viewEverything": "Ver tudo",
  "common.tryAgain": "Tentar outra vez",

  // ── Paginação por scroll (FeedLoadMore) ─────────────────────────────────
  "loadMore.cta": "Carregar mais",
  "loadMore.loading": "A carregar mais…",
  "loadMore.error": "Não conseguimos carregar mais do teu feed.",
  "loadMore.footerAria": "Mais do teu feed",

  // ── Saudação ─────────────────────────────────────────────────────────────
  "greeting.morning": "Bom dia",
  "greeting.afternoon": "Boa tarde",
  "greeting.evening": "Boa noite",
  "greeting.dateLine": "{weekday} · {city} · {date}",
  "greeting.city": "Lisboa",

  // ── FeedCards: GatheringCard ────────────────────────────────────────────

  // ── FeedCards: NewMemberCard ────────────────────────────────────────────

  // ── FeedCards: SavedArticleCard / RecapCard ─────────────────────────────
  "card.savedArticle.eyebrow": "Dos teus guardados",
  "card.recap.eyebrow": "Resumo do evento",
  "card.recap.attended": "Participaste",
  "card.recap.attendees_one": "{count} pessoa esteve lá",
  "card.recap.attendees_other": "{count} pessoas estiveram lá",

  // ── Etiquetas de ação partilhadas ────────────────────────────────────────
  "action.connect": "Conectar",
  "action.cancel": "Cancelar",
  "action.reply": "Responder",
  "action.done": "Concluído",
  "action.continueReading": "Continuar a ler",
  "action.readRecap": "Ler o resumo",

  // ── Composer de resposta ────────────────────────────────────────────────
  "composer.srLabel": "Escrever uma resposta",
  "composer.placeholder": "Escreve uma resposta…",

  // ── PostCard / PostActions ──────────────────────────────────────────────
  "post.replyCount": "<words>Responder · </words>{count}",
  "post.replyAria": "Responder à publicação",

  // ── FeedModeration: MoreMenu / BlockConfirmModal / ReportModal ──────────
  "moderation.reportPost": "Denunciar publicação",
  "moderation.mute": "Silenciar {name}",
  "moderation.unmute": "Deixar de silenciar {name}",
  "moderation.block": "Bloquear {name}",
  "moderation.unblock": "Desbloquear {name}",
  "moderation.mutedToast": "Silenciaste {name}",
  "moderation.unmutedToast": "Deixaste de silenciar {name}",
  "moderation.unblockedToast": "Desbloqueaste {name}",
  "moderation.postOptionsAria": "Opções da publicação",

  "moderation.blockConfirm.title": "Bloqueaste <em>{name}</em>",
  "moderation.blockConfirm.body":
    "Já não te pode enviar mensagens, ver o teu perfil, ou encontrar-te aqui{reportNote}. Podes desfazer isto a qualquer momento nas tuas conexões.",
  "moderation.blockConfirm.alsoReported":
    ", e a nossa equipa de segurança já tem a tua denúncia",
  "moderation.blockDialog.title": "Bloquear {name}?",
  "moderation.blockDialog.sub":
    "Não vai poder enviar-te mensagens, ver o teu perfil, ou encontrar-te, e qualquer conexão entre vocês será removida. Isto funciona nos dois sentidos.",
  "moderation.blockDialog.alsoReportLabel":
    "Denunciar também {name} à nossa equipa de segurança",
  "moderation.blockDialog.submitCta": "Bloquear {name}",

  "moderation.reportConfirm.title": "Obrigade, <em>estamos a tratar disso</em>",
  // Ver o comentário na versão EN: as linhas de banda espelham o
  // `SLA_WINDOW_MS` do `report-severity.ts` do backend.
  "moderation.reportConfirm.body":
    "A nossa equipa de moderação vai rever esta publicação sobre {name}.",
  "moderation.reportConfirm.band.emergency":
    "Foi para a banda de emergência: o motivo que escolheste é um dos dois que são vistos dentro de uma hora.",
  "moderation.reportConfirm.band.high":
    "Foi para a banda de prioridade alta, que é revista dentro de 24 horas.",
  "moderation.reportConfirm.band.medium":
    "Está na fila normal, que é revista dentro de três dias.",
  "moderation.reportConfirm.band.low":
    "Está na fila normal, que é revista dentro de sete dias.",
  "moderation.reportDialog.title": "Denunciar esta publicação",
  "moderation.reportDialog.sub":
    "Diz-nos o que está errado. As denúncias são confidenciais e revistas pela nossa equipa de segurança.",
  "moderation.reportDialog.detailPlaceholder": "Adiciona detalhes (opcional)",
  "moderation.reportDialog.submitCta": "Submeter denúncia",
  "moderation.reportDialog.retryCta": "Tentar outra vez",
  "moderation.reportDialog.failed":
    "Não conseguimos enviar essa denúncia. Ainda não foi submetida. Verifica a tua ligação e tenta outra vez.",
  "moderation.sending": "A enviar…",

  // ── FeedSidebar ─────────────────────────────────────────────────────────
  "sidebar.upcomingHeading": "Em breve",
  "sidebar.upcomingEmpty": "Ainda não tens eventos marcados.",
  "sidebar.seeCalendar": "Ver calendário completo",
  "sidebar.today": "Hoje",
  "sidebar.tomorrow": "Amanhã",
  "sidebar.newThisWeekHeading": "Pessoas novas",
  "sidebar.newMembersEmpty": "Ainda não há pessoas novas para mostrar.",
  "sidebar.browseMembers": "Ver todas as pessoas",
  "sidebar.connectionsHeading": "As tuas conexões",
  "sidebar.connectionsEmpty": "Ainda não te conectaste a ninguém.",
  "sidebar.connectionsCount_one": "{count} conexão",
  "sidebar.connectionsCount_other": "{count} conexões",
  "sidebar.manage": "Gerir",

  // ── Chrome dos cartões redesenhados (eyebrows, ações, provas/estatísticas) ─
  "card.eyebrow.gathering": "Evento",
  "card.eyebrow.community": "Comunidade",
  "card.eyebrow.communityPost": "De uma comunidade tua",
  "card.eyebrow.forumThread": "Tópico do fórum",
  "card.forumThread.officialAuthor": "QueerPulse",
  "list.regionAria": "O teu feed: {tab}",
  "card.forumThread.revealWarned": "Mostrar mesmo assim",
  "card.forumThread.meta": "{category} · {replies}",
  "card.forumThread.replies_one": "{count} resposta",
  "card.forumThread.replies_other": "{count} respostas",
  "card.forumThread.likeAria": "Gostar do tópico",
  "card.communityPost.flatContext": "Publicado para toda a gente",
  "action.viewProfileAria": "Ver o perfil de {name}",
  "action.join": "Juntar-me",
  "action.peekInside": "Espreitar",
  "action.about": "Sobre",
  "action.saveSpot": "Guardar lugar",
  "action.maybe": "Talvez",
  "action.details": "Detalhes",
  "action.seeEvent": "Ver evento",
  "action.countMeIn": "Conta comigo · {count}",
  "action.countMeInBar": "<words>Conta comigo · </words>{count}",
  "action.openThread": "Abrir conversa",
  "gathering.spots": "{going} vão · {spots} vagas livres",
  "gathering.full": "{going} vão · esgotado",
  "gathering.hostedBy": "Organizado por {host}",
  // A linha da data no cartão de um evento real, no fuso do próprio evento.
  "gathering.when": "{date} · {time}",
  "gathering.whenToday": "Hoje · {time}",
  "gathering.whenTomorrow": "Amanhã · {time}",
  "gathering.tookPlace": "Aconteceu a {date}",
  "card.gathering.anonymousHost": "QueerPulse",
  "card.gathering.free": "Gratuito",
  "card.gathering.tag.stepFree": "Espaço sem degraus",
  "card.gathering.tag.soberFriendly": "Bom para quem não bebe",
  // Alguém que a pessoa conhece e que vai, por baixo do medidor de lugares.
  "card.gathering.memberGoing": "{name} vai estar lá",
  "community.members_one": "{count} membro",
  "community.members_other": "{count} membros",
  "community.newThisWeek": "{count} novidades esta semana",
  "community.posts7d": "{count} publicações em 7 dias",
  "community.activity.daily": "Ativa todos os dias",
  "place.lisbon": "Lisboa",
  "post.inCommunityLink": "em {community}",
  "post.replies_one": "{count} resposta",
  "post.replies_other": "{count} respostas",
  "banner.joined": "{count} pessoas juntaram-se perto de ti esta semana",
  "banner.sharing": "{count} partilham as tuas comunidades",

  // ── Porque este item está no feed (SOC-04) ──────────────────────────────
  "reason.membership": "Fazes parte de {subject}",
  "reason.connection": "De {subject}, nas tuas conexões",
  "reason.topic": "Segues {subject}",
  "reason.recent": "Novo em toda a QueerPulse",

  // ── Ações diretas no cartão (SOC-04) ────────────────────────────────────
  "action.react": "Conta comigo",
  "action.reactionFailed": "A reação não ficou guardada. Tentar de novo?",
  "action.replySent": "Resposta publicada.",
  "action.replyFailed": "A resposta não foi enviada. Tentar de novo?",
  "action.replyForbidden":
    "Só podes responder em comunidades a que te juntaste, e as respostas ficam fechadas enquanto uma comunidade estiver arquivada ou em pausa.",
  "action.reactionForbidden":
    "Só podes reagir a publicações de comunidades a que te juntaste, e as reações ficam fechadas enquanto uma comunidade estiver arquivada ou em pausa.",
  "action.postGone":
    "Essa publicação já não existe, por isso nada ficou guardado. Atualiza o feed para ver o que há agora.",

  // ── Silenciar fontes no feed (SOC-18) ───────────────────────────────────
  "mute.showLess": "Mostrar menos de {name}",
  "mute.showAgain": "Voltar a mostrar {name}",
  "mute.mutedToast": "Vais ver menos de {name}. Continuas a ser membro.",
  "mute.unmutedToast": "{name} voltou ao teu feed.",
  "mute.failedToast": "Não foi possível guardar. Tentar de novo?",
  "mute.sourceGone":
    "Essa fonte já não está disponível. Atualiza o feed para ver o que há agora.",
  "mute.sidebarHeading": "Feed mais calmo",
  "mute.sidebarBlurb":
    "Baixa o volume de uma comunidade ou de um tópico sem sair.",
  "mute.manageLink": "Fontes que baixaste de volume",
  "mute.pageTitle": "Fontes que baixaste de volume",
  "mute.pageBlurb":
    "Estas aparecem menos no teu feed. Continuas a ser membro de todas as comunidades aqui, mantens o acesso completo e ninguém foi avisado.",
  "mute.backToFeed": "Voltar ao teu feed",
  "mute.emptyTitle": "Nada baixado de volume",
  "mute.emptyDescription":
    "Quando uma comunidade ou um tópico for mais do que queres no teu feed, escolhe \u2018Mostrar menos\u2019 num dos cartões. Vai aparecer aqui para o poderes trazer de volta.",
  "mute.kind.community": "Comunidade",
  "mute.kind.forum_thread": "Tópico",
  "mute.mutedOn": "Baixado a {date}",
  "mute.unmute": "Voltar a mostrar",

  // ── A revista como fonte do feed (PRD-107) ──────────────────────────────
  "card.eyebrow.article": "Da revista",
  "card.article.anonymousByline": "QueerPulse",
  "article.byline": "Por {name}",
  "article.inLanguage": "Este artigo está em {language}.",
  "action.readPiece": "Ler o artigo",

  // ── Cartão de nova pessoa ───────────────────────────────────────────────
  "memberCard.context.connected": "Já é uma conexão tua",
  "memberCard.context.sharedCommunity": "Também em {community}",
  "memberCard.context.mutualConnections_one": "{count} conexão em comum",
  "memberCard.context.mutualConnections_other": "{count} conexões em comum",
  "memberCard.context.sharedInterest": "Interesse em comum: {interest}",
  "memberCard.context.sharedTopic": "Também se interessa por {topic}",
  "memberCard.context.newcomer": "Acabou de chegar à QueerPulse",
  "memberCard.time.justNow": "agora mesmo",
  "memberCard.time.hours": "{count} h",
  "memberCard.time.days": "{count} d",
  "memberCard.action.sayHi": "Diz olá",
  "memberCard.action.sayHiAria": "Diz olá a {name}",
  "memberCard.action.connectAria": "Conectar com {name}",
  "memberCard.action.pending": "Pendente",
  "memberCard.action.pendingAria":
    "O teu pedido para conectar com {name} está pendente",
  "memberCard.emptyPrompt":
    "Acabou de chegar. Um olá rápido faz toda a diferença.",
  "memberCard.emptyPromptConnected":
    "Já são conexões. Diz olá e dá-lhe as boas-vindas.",
  "memberCard.group.thisWeek_one": "{count} pessoa juntou-se esta semana",
  "memberCard.group.thisWeek_other": "{count} pessoas juntaram-se esta semana",
  "memberCard.group.lastWeek_one": "{count} pessoa juntou-se na semana passada",
  "memberCard.group.lastWeek_other":
    "{count} pessoas juntaram-se na semana passada",
  "memberCard.group.weekOf_one": "{count} pessoa juntou-se na semana de {date}",
  "memberCard.group.weekOf_other":
    "{count} pessoas juntaram-se na semana de {date}",
  "memberCard.group.thisWeekMore_one":
    "Mais {count} pessoa juntou-se esta semana",
  "memberCard.group.thisWeekMore_other":
    "Mais {count} pessoas juntaram-se esta semana",
  "memberCard.group.lastWeekMore_one":
    "Mais {count} pessoa juntou-se na semana passada",
  "memberCard.group.lastWeekMore_other":
    "Mais {count} pessoas juntaram-se na semana passada",
  "memberCard.group.weekOfMore_one":
    "Mais {count} pessoa juntou-se na semana de {date}",
  "memberCard.group.weekOfMore_other":
    "Mais {count} pessoas juntaram-se na semana de {date}",
  "memberCard.group.showAll": "Ver todas as {count}",
  "memberCard.group.showFewer": "Ver menos",
  "memberCard.tags.inCommon": "em comum",
  "memberCard.tags.more": "+{count}",
  "memberCard.tags.moreAria_one": "+1 interesse",
  "memberCard.tags.moreAria_other": "+{count} interesses",
  "memberCard.tags.less": "Menos",
  // Cinema follow-ups: new films on the feed
  "card.eyebrow.cinema": "Novidade no Cinema",
  "cinema.sourceName": "Novidades do Cinema",
  "cinema.groupTitle": "{count} filmes novos",
  "cinema.watchCta": "Ver filme",
  "cinema.seeAllCta": "Ver no Cinema",
  "cinema.posterLink": "Abrir {title}",
  "cinema.directedBy": "Realização de {names}",
  "cinema.runtime": "{minutes} min",
  "cinema.muteCta": "Esconder filmes novos do meu feed",
  "cinema.unmuteCta": "Mostrar filmes novos no meu feed",
  "cinema.mutedToast":
    "Os filmes novos do Cinema saíram do teu feed. O Cinema, a pesquisa e os links partilhados continuam a funcionar.",
  "cinema.unmutedToast": "Os filmes novos do Cinema voltaram ao teu feed.",
  "mute.kind.cinema": "Cinema",
};
