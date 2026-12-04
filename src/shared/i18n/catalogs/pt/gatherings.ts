import type { Catalog } from "../../types";

/**
 * Convívios — pt-PT inclusivo. Mesmas chaves que `en/gatherings.ts`.
 *
 * Notas de tradução:
 * - "Members" → *pessoas* / *a comunidade*, nunca *Membros* (masculino por
 *   omissão, genderiza toda a comunidade).
 * - Registo `tu`, caloroso, nunca `você`.
 * - Nomes próprios (bairros de Lisboa, como Príncipe Real ou Intendente) e a
 *   marca QueerPulse ficam iguais.
 * - Títulos, descrições e biografias fictícias dos eventos NÃO são traduzidos —
 *   em modo live vêm da API como texto de quem os escreveu.
 */
export const gatherings: Catalog = {
  // ── Página de entrada (GatheringsPage) ────────────────────────────────────
  "landing.hero.title": "A comunidade, <em>cara a cara.</em>",

  "landing.ways.title": "Descobre por onde <em>entrar.</em>",
  "landing.ways.browse.title": "Vê o que há",
  "landing.ways.browse.body":
    "Jantares partilhados, convívios, visitas a ateliês, sessões de cinema e trocas de saberes: filtra por bairro, tipo e data.",
  "landing.ways.browse.cta": "Ver todos os eventos",
  "landing.ways.calendar.title": "A vista de calendário",
  "landing.ways.calendar.body":
    "O mês inteiro num relance, com as presenças que confirmaste e os eventos perto de ti em destaque.",
  "landing.ways.calendar.cta": "Abrir o calendário",
  "landing.ways.host.title": "Organiza o teu",
  "landing.ways.host.body":
    "Um guia passo a passo para organizares um jantar, uma oficina ou uma sessão de cinema, com espaços parceiros e apoio da comunidade.",
  "landing.ways.host.cta": "Organizar um evento",

  // ── Bairros de Lisboa ─────────────────────────────────────────────────────
  // Nomes próprios: iguais em ambos os catálogos.
  "hood.principeReal": "Príncipe Real",
  "hood.alfama": "Alfama",
  "hood.marvila": "Marvila",
  "hood.mouraria": "Mouraria",
  "hood.graca": "Graça",
  "hood.caisDoSodre": "Cais do Sodré",
  "hood.arroios": "Arroios",
  "hood.bairroAlto": "Bairro Alto",

  // ── Linha de vagas no cartão do evento ────────────────────────────────────
  // "{count} pessoas vão" evita particípios genderizados ("confirmados").
  "spots.seatsLeft_one": "Resta {count} lugar",
  "spots.seatsLeft_other": "Restam {count} lugares",
  "spots.spotsLeft_one": "Resta {count} vaga",
  "spots.spotsLeft_other": "Restam {count} vagas",
  "spots.going_one": "{count} pessoa vai",
  "spots.going_other": "{count} pessoas vão",
  "spots.goingSoFar_one": "Para já vai {count} pessoa",
  "spots.goingSoFar_other": "Para já vão {count} pessoas",
  "spots.goingWithWaitlist_one":
    "{count} pessoa vai · {waitlist} em lista de espera",
  "spots.goingWithWaitlist_other":
    "{count} pessoas vão · {waitlist} em lista de espera",
  "spots.goingWithPrice_one": "{count} pessoa vai · {price}",
  "spots.goingWithPrice_other": "{count} pessoas vão · {price}",
  "spots.goingPayWhatYouCan_one": "{count} pessoa vai · pagas o que puderes",
  "spots.goingPayWhatYouCan_other": "{count} pessoas vão · pagas o que puderes",
  "spots.goingOnline_one": "{count} pessoa vai · online",
  "spots.goingOnline_other": "{count} pessoas vão · online",
  "spots.casual": "Informal",
  "spots.openToAll": "Aberto a toda a gente",
  "spots.familyFriendly": "Para toda a família",
  "spots.online": "Online",
  "spots.allPaces": "Todos os ritmos",
  "spots.ages1625": "Dos 16 aos 25",
  "spots.byAppointment": "Com marcação",
  "spots.noAudition": "Sem audição",
  "spots.dropIn": "Entra quando quiseres",
  "spots.waitlistOpen": "Lista de espera aberta",

  // ── Ações de inscrição ────────────────────────────────────────────────────
  "cta.reserveSeat": "Reservar lugar",
  "cta.reserveSpot": "Reservar vaga",
  "cta.requestSpot": "Pedir uma vaga",
  "cta.illBeThere": "Eu vou",
  "cta.rsvp": "Confirmar presença",
  "cta.joinOnline": "Entrar online",
  "cta.bookSlot": "Marcar horário",
  "cta.joinWaitlist": "Entrar na lista de espera",

  // ── In-event RSVP control (GatheringRsvpControl) ──────────────────────────
  // RSVP é uma ação dentro do detalhe do convívio: a ação principal, o estado
  // confirmado "vais estar lá" / lista de espera, e o cancelamento.
  "rsvpControl.waitlistCta": "Entrar na lista de espera",
  "rsvpControl.pendingCta": "Um momento…",
  "rsvpControl.hostingTitle": "És tu quem <em>organiza</em>",
  "rsvpControl.hostingNote":
    "Também estás na lista de quem vai, por isso ocupas um dos lugares.",
  "rsvpControl.hostingNoteUncapped": "Também estás na lista de quem vai.",
  "rsvpControl.hostingCount_one": "Por agora, só tu.",
  "rsvpControl.hostingCount_other":
    "Para já vão {count} pessoas, contando contigo.",
  "rsvpControl.hostingManageCta": "Gerir evento",
  "rsvpControl.externalCta": "Confirmar presença em {host}",
  "rsvpControl.markGoingCta": "Marcar que vou",
  "rsvpControl.markGoingCaption": "Já confirmaste em {host}?",
  "rsvpControl.markGoingClosedTitle": "Já não dá para marcar aqui",
  "rsvpControl.externalReminder": "Encontras a tua confirmação em {host}",
  "rsvpControl.externalMaybeNote":
    "Decide quando quiseres. Depois de confirmares em {host}, marca aqui que vais.",
  "rsvpControl.hostingExternalNote":
    "Quem vem confirma em {host}. Esta contagem inclui quem também marcou aqui que vai.",
  "rsvpControl.goingTitle": "Vais <em>estar lá</em>",
  "rsvpControl.waitlistTitle": "Estás na <em>lista de espera</em>",
  "rsvpControl.goingCount_one": "{count} pessoa confirmada até agora",
  "rsvpControl.goingCount_other": "{count} pessoas confirmadas até agora",
  "rsvpControl.waitlistPosition": "És o número {position} na fila",
  "rsvpControl.waitlistNote":
    "Recebes uma notificação da QueerPulse assim que abrir uma vaga.",
  "rsvpControl.cancelCta": "Cancelar presença",
  "rsvpControl.goingToast": "Vais estar lá",
  "rsvpControl.waitlistToast": "Estás na lista de espera",
  "rsvpControl.cancelledToast": "Presença cancelada",

  // ── Linha de detalhe de quem vai (attendeeMeta) ───────────────────────────
  // Os pronomes ao lado são as palavras da própria pessoa — não se traduzem.
  "attendee.rsvpdOn": "Confirmou em {date}",
  "attendee.waitlistedSince": "Em lista de espera desde {date}",
  "attendee.waitlistPosition": "#{position}",

  // ── Legenda do calendário ─────────────────────────────────────────────────
  "calendar.legend.queerpulse": "QueerPulse",
  "calendar.legend.community": "Comunidade",

  // ── Event, RSVP, gathering detail, cancelled, cohost invite ───────────────
  // Shared/cross-page chrome
  "common.backToGatherings": "Eventos",
  "common.hostedBy": "Organização de",
  "common.calendarHostedBy": "Organização de {host}",
  "common.calendarHostedByFor": "Organização de {host} para {communities}",
  "common.runBy": "Dinamizado por",
  "common.hostRemoved": "Uma pessoa que já não está por cá",
  "common.timeRangeTo": "às",
  "common.connectCta": "Conectar",

  // GatheringPage
  "gathering.badge.event": "Evento QueerPulse",
  "gathering.badge.gathering": "Evento da comunidade",
  "gathering.spotsRemainingLabel": "vagas restantes",
  "gathering.hostedWithHeading": "Organizado com",
  "gathering.hostedWithRole": "Comunidade",
  "gathering.spotsUrgencyNote": "Se te interessa, não demores",
  "gathering.spotsHostNote": "Ainda livres para quem vier",
  "gathering.locationHostNote":
    "Quem confirmar que vai passa a ver a morada completa.",
  "gathering.locationNote":
    "Vês a localização completa depois de confirmares presença.",
  "gathering.moreTitle": "Mais <em>eventos</em>",
  "gathering.coverAlt": "Foto de capa de {title}",
  "gathering.notFoundTitle": "Não encontrámos este evento",
  "gathering.notFoundDescription":
    "Pode ter sido cancelado ou o link pode estar desatualizado.",

  // GoingAttendeesPreview (MSG-12)
  "gathering.attendeesPreview.heading": "Quem vai",
  "gathering.attendeesPreview.hostTag": "Organização",
  "gathering.attendeesPreview.cohostTag": "Coorganização",
  "gathering.attendeesPreview.moreLabel": "+{count} mais",
  "gathering.attendeesPreview.moreAriaLabel_one":
    "Mostrar mais {count} pessoa que vai",
  "gathering.attendeesPreview.moreAriaLabel_other":
    "Mostrar mais {count} pessoas que vão",
  "gathering.attendeesPreview.showLess": "Mostrar menos",
  "gathering.attendeesPreview.goingPrivately_one":
    "Mais {count} pessoa vai em privado",
  "gathering.attendeesPreview.goingPrivately_other":
    "Mais {count} pessoas vão em privado",
  "gathering.attendeesPreview.loadError":
    "Não conseguimos carregar toda a gente que vai.",
  "gathering.attendeesPreview.retry": "Tentar de novo",

  // GatheringSuccessPanel
  "successPanel.ariaLabel": "Confirmação",
  "successPanel.closeAriaLabel": "Fechar",
  "successPanel.defaultCloseLabel": "Concluído",

  // RsvpPage (reading-group RSVP confirmation)
  "rsvp.eyebrow": "Vais participar",
  "rsvp.title": "Está <em>combinado.</em>",
  "rsvp.details.dateTime": "Data e hora",
  "rsvp.details.location": "Localização",
  "rsvp.details.host": "Organização",
  "rsvp.withLabel": "Vais com",
  "rsvp.othersCount_one": "e mais {count} pessoa",
  "rsvp.othersCount_other": "e mais {count} pessoas",
  "rsvp.host.roleLabel": "Organização do clube de leitura",
  "rsvp.calendar.label": "Adicionar ao calendário",
  "rsvp.calendar.googleCta": "Google Calendar",
  "rsvp.calendar.appleCta": "Apple / .ics",
  "rsvp.calendar.downloadedToast": "Ficheiro de calendário descarregado.",
  "rsvp.viewDetailsCta": "Ver detalhes do evento",
  "rsvp.inviteCta": "Conta a alguém: copiar link de convite",
  "rsvp.inviteCopiedToast":
    "Link de convite copiado. Partilha-o com alguém que devia vir.",
  "rsvp.inviteCopyFailedToast":
    "Não conseguimos aceder à área de transferência. Copia o link na barra de endereço.",
  "rsvp.coc.title": "O que <em>esperar</em>",
  "rsvp.coc.affirming.strong": "Este é um espaço de afirmação.",
  "rsvp.coc.affirming.rest":
    "Traz-te por inteiro, incluindo as partes que normalmente deixas à porta. Identidade queer, vivência trans, neurodivergência, deficiência: aqui há lugar para ti tal como és.",
  "rsvp.coc.consent.strong": "Praticamos o consentimento ativo.",
  "rsvp.coc.consent.rest":
    "Pergunta antes de tocar, confirma antes de partilhar fotografias e presta atenção às outras pessoas. Na dúvida, pergunta.",
  "rsvp.coc.privacy.strong": "O que acontece aqui fica aqui.",
  "rsvp.coc.privacy.rest":
    "Esta é uma comunidade privada. Pedimos que não partilhes informação pessoal, histórias ou fotografias dos eventos sem consentimento.",
  "rsvp.coc.organiser.strong":
    "Se alguma coisa não te parecer bem, avisa a organização.",
  "rsvp.coc.organiser.rest":
    "{host} está lá para que o espaço funcione para toda a gente. Não tens de lidar com isto por tua conta.",
  "rsvp.footer.membership": "Confirmaste presença como pessoa da QueerPulse.",
  "rsvp.footer.cancelCta": "Cancelar presença",
  "rsvp.footer.cancelledToast": "A tua presença foi cancelada.",
  "rsvp.footer.cancelErrorToast":
    "Não conseguimos cancelar agora. Tenta daqui a pouco.",
  "rsvp.footer.privacyCta": "Política de privacidade",

  // CoHostInvitePage
  "cohostInvite.back": "Notificações",
  // Opções de convite para coanfitrião. Os ids são validados no backend
  // (`cohost-invite-options.ts`); o texto é do frontend e vive aqui.
  "cohostInvite.role.greeter.label": "Acolhimento",
  "cohostInvite.role.greeter.description":
    "Receber as pessoas à porta e ajudar quem chega sem companhia a encontrar o seu lugar.",
  "cohostInvite.role.room_lead.label": "Responsável de sala",
  "cohostInvite.role.room_lead.description":
    "Tomar conta do espaço: montagem, circulação e arrumação no fim.",
  "cohostInvite.role.comoderator.label": "Comoderação",
  "cohostInvite.role.comoderator.description":
    "Zelar pelos limites do espaço com quem organiza e intervir quando for preciso.",
  "cohostInvite.role.page_editor.label": "Edição da página",
  "cohostInvite.role.page_editor.description":
    "Manter a página do evento em dia: detalhes, fotos e as respostas que as pessoas procuram.",
  "cohostInvite.commitment.light.label": "Só no próprio dia",
  "cohostInvite.commitment.light.description":
    "Uma ajuda no dia, sem nada a fazer antes.",
  "cohostInvite.commitment.half_event.label": "Metade do evento",
  "cohostInvite.commitment.half_event.description":
    "Presente durante boa parte, com o resto assegurado por outra pessoa.",
  "cohostInvite.commitment.full_event.label": "O evento inteiro",
  "cohostInvite.commitment.full_event.description": "Da montagem à arrumação.",
  "cohostInvite.commitment.ongoing.label": "Contínuo",
  "cohostInvite.commitment.ongoing.description":
    "Este e os seguintes, como pessoa coanfitriã regular.",
  "cohostInvite.notFoundTitle": "Este convite já não está disponível",
  "cohostInvite.notFoundDescription":
    "Pode ter sido retirado, ou o evento a que pertencia deixou de existir. Não foi nada que tenhas feito.",
  "cohostInvite.alreadyRespondedTitle": "Já respondeste a este convite",
  "cohostInvite.alreadyAcceptedDescription":
    "Estás a coorganizar com {host}. Tens acesso às ferramentas de organização.",
  "cohostInvite.alreadyDeclinedDescription":
    "Recusaste este. {host} pode sempre convidar-te para o próximo.",
  "cohostInvite.eyebrow": "Convite para coorganizar",
  "cohostInvite.title": "{host} convida-te para <em>coorganizar</em>.",
  "cohostInvite.hostedCount_one": "Organizou {count} evento",
  "cohostInvite.hostedCount_other": "Organizou {count} eventos",
  "cohostInvite.mutualsCount_one": "{count} conexão em comum",
  "cohostInvite.mutualsCount_other": "{count} conexões em comum",
  "cohostInvite.replyBy": "Responde até {date}",
  "cohostInvite.rsvpsAndWaitlist":
    "{rsvps} confirmações · {waitlist} em lista de espera",
  "cohostInvite.rolesTitle": "O que significa <em>coorganizar</em>",
  "cohostInvite.declineCta": "Recusar com delicadeza",
  "cohostInvite.acceptCta": "Sim, coorganizar com {host}",
  "cohostInvite.acceptedToast":
    "Estás a coorganizar com {host}. Ferramentas de organização desbloqueadas",
  "cohostInvite.declinedToast":
    "Recusa enviada a {host}. Ela vai encontrar outra ajuda.",
  "cohostInvite.permissionsNote":
    "Ao aceitares, podes editar a página, enviar mensagens às pessoas convidadas e gerir as confirmações. <b>Só {host} pode cancelar o evento e gerir o fundo da pessoa anfitriã.</b>",

  // GatheringCancelledPage
  "cancelled.back": "Voltar ao calendário",
  "cancelled.stampTitle": "Este evento foi cancelado.",
  "cancelled.stampBody":
    "Estavas na lista. Fica a saber o que acontece a seguir.",
  // Apenas em modo real: sem "cancelado há N horas" nem motivo inventados,
  // o backend não regista um motivo de cancelamento, por isso fica genérico.
  "cancelled.stampBodyLive":
    "Ficam aqui os detalhes e onde encontrar os próximos eventos.",
  "cancelled.explainerTitle": "Porque foi cancelado",
  "cancelled.hostSentLabel": "organização · enviou o cancelamento",
  "cancelled.sendWellWishesCta": "Enviar votos de melhoras",
  "cancelled.infoTitle": "O que muda <em>para ti</em>",
  "cancelled.refundTitle":
    "O teu bilhete de {price} é reembolsado automaticamente",
  "cancelled.headcountTitle": "Saíste da contagem de presenças",
  "cancelled.headcountBody":
    "O estúdio sabia exatamente quem vinha. Não há mais nada a fazer.",
  "cancelled.rescheduleTitle": "A visita de {date} está aberta a confirmações",
  "cancelled.rescheduleBody":
    "Podes garantir já o dia {date}. {host} costuma abrir as confirmações mais tarde, mas desta vez antecipámos. <a>Salta para lá</a>",
  "cancelled.concernTitle": "Alguma coisa não te parece bem?",
  "cancelled.concernBody":
    "Se o cancelamento te preocupa ou queres assinalar um padrão, fala com a nossa equipa",
  "cancelled.noteEyebrow": "Uma nota breve · de {host}",
  "cancelled.noteSentVia":
    "enviada {time} através das ferramentas de organização",
  "cancelled.altHeading": "Próxima visita ou outro plano este fim de semana",
  "cancelled.altRsvpsOpen": "Confirmações abertas",
  "cancelled.calendarCta": "Calendário",
  "cancelled.rsvpCta": "Confirmar para {date}",

  // ── Calendar, events board, recap, photo album ────────────────────────────
  // Calendar
  "calendar.prevMonth": "Mês anterior",
  "calendar.nextMonth": "Mês seguinte",
  "calendar.emptyTitle": "Sem eventos marcados",
  "calendar.emptyDescription":
    "Para já, o calendário está calmo. Explora o que se passa na comunidade ou sê tu a começar alguma coisa.",
  "calendar.browseEventsCta": "Explorar eventos",
  "calendar.selectedDayLabel": "Dia selecionado",
  "calendar.selectDayPrompt": "Escolhe um dia com eventos para os veres",
  "calendar.today": "Hoje",
  "calendar.dayAria_one": "{date}, {count} evento",
  "calendar.dayAria_other": "{date}, {count} eventos",
  "calendar.dayAriaToday_one": "{date}, hoje, {count} evento",
  "calendar.dayAriaToday_other": "{date}, hoje, {count} eventos",
  "calendar.chipMore_one": "+{count} mais",
  "calendar.chipMore_other": "+{count} mais",
  "calendar.stillOn": "Ainda a decorrer",
  "calendar.noEventsDay": "Sem eventos neste dia.",
  "calendar.feedNote":
    "Os eventos a que vais podem aparecer no Google Calendar, no Apple Calendar ou no Outlook através do teu próprio feed.",
  "calendar.feedCta": "Subscrever em Os meus eventos",
  "calendar.monthUpcomingTitle": "Próximos eventos em {month}",
  "calendar.monthEmpty": "Ainda não há próximos eventos em {month}.",
  "calendar.hostCta": "Organiza o teu evento",

  // Events
  "events.eyebrow": "O que se passa",
  "events.subtitle":
    "Todos os eventos daqui são organizados pela QueerPulse ou por pessoas da comunidade. Explora a temporada e encontra a tua gente.",
  "events.kindEvent": "Evento",
  "events.kindGathering": "Evento",
  "events.ticketedTag": "Com bilhete",
  "events.priceSingle": "{price}",
  "events.priceRange": "{min} a {max}",

  // Recap
  "recap.eyebrow": "Resumo do evento",
  "recap.attendedCount_one": "{count} pessoa esteve presente",
  "recap.attendedCount_other": "{count} pessoas estiveram presentes",
  "recap.linkCopiedToast": "Link copiado!",
  "recap.photoAddedToast": "A tua foto foi adicionada ao resumo.",
  "recap.uploadErrorToast":
    "Não foi possível adicionar essa foto. Tenta novamente.",
  "recap.writeupEyebrow": "O resumo escrito",
  "recap.gatheringHeading": "O <em>evento</em>",
  "recap.fromTheDayEyebrow": "Do dia",
  "recap.photoPlaceholder": "foto do evento",
  "recap.photosByMembers": "Fotos de pessoas da comunidade",
  "recap.submitYoursCta": "Partilha a tua",
  "recap.whoWasThereEyebrow": "Quem esteve presente",
  "recap.attendedHeading_one": "{count} pessoa <em>esteve presente</em>",
  "recap.attendedHeading_other": "{count} pessoas <em>estiveram presentes</em>",
  "recap.moreAttended_one": "+ {count} pessoa também esteve presente",
  "recap.moreAttended_other": "+ {count} pessoas também estiveram presentes",
  "recap.eventDetailsLabel": "Detalhes do evento",
  "recap.dateLabel": "Data",
  "recap.venueLabel": "Local",
  "recap.attendedLabel": "Presenças",
  "recap.hostLabel": "Quem organiza",
  "recap.comingUpNextEyebrow": "A seguir",
  "recap.moreFromHostEyebrow": "Mais de {name}",
  "recap.moreFromHostCta": "Ver evento",
  "recap.seriesNextUpEyebrow": "Este evento repete-se",
  "recap.seriesNextUpCta": "Ver a próxima data",
  "recap.attendedThisGathering": "Estiveste neste evento",
  "recap.yearInReviewCta": "Adicionar ao teu resumo do ano",
  "recap.soonBadge": "Brevemente",
  "recap.shareThisRecap": "Partilhar este resumo",
  "recap.copyLinkCta": "Copiar link",

  // Recap — photo upload modal
  "recap.upload.title": "Adicionar uma foto",
  "recap.upload.subtitle":
    "Partilha um momento do evento. Escolhe uma foto e adiciona uma legenda.",
  "recap.upload.choosePhotoLabel": "Escolhe uma foto",
  "recap.upload.captionLabel": "Legenda",
  "recap.upload.captionPlaceholder": "Diz algo sobre este momento…",
  "recap.upload.photoPlaceholder": "a tua foto",
  "recap.upload.cancelCta": "Cancelar",
  "recap.upload.addPhotoCta": "Adicionar foto",
  "recap.upload.confirmTitle": "Adicionada ao <em>resumo</em>",
  // "Obrigado/a" genderiza quem fala — rephrasing neutro em vez disso.
  "recap.upload.confirmBody":
    "Agradecemos a partilha. A tua foto já está na galeria para todas as pessoas que estiveram presentes.",
  "recap.upload.doneCta": "Concluído",
  "recap.upload.defaultCaption": "Um momento do dia",

  // Photos (gathering photo album)
  "photos.chipAll": "Todas",
  "photos.backToRecap": "Voltar ao resumo",
  "photos.addCta": "Adicionar fotos",
  "photos.uploadingCta": "A carregar a foto…",
  "photos.emptyLive": "Ainda não há fotos.",
  "photos.uploadError": "Não foi possível enviar essa foto. Tenta novamente.",
  "photos.albumLabel_one": "Álbum de fotos · {count} foto",
  "photos.albumLabel_other": "Álbum de fotos · {count} fotos",
  "photos.hostedBy": "Organizado por",
  "photos.photosByLabel": "Fotos de",
  "photos.plusAttendees_one": "+ {count} pessoa",
  "photos.plusAttendees_other": "+ {count} pessoas",
  "photos.photosLabel_one": "foto",
  "photos.photosLabel_other": "fotos",
  "photos.consentToPublish": "com consentimento para publicar",
  "photos.downloadAllCta": "Transferir tudo",
  "photos.slideshowCta": "Apresentação",
  "photos.policyTitle": "Como tratamos as <em>fotos dos eventos</em>",
  "photos.policyBody1":
    "Todas as fotos aqui foram tiradas por uma pessoa presente, com consentimento das pessoas fotografadas. <b>Os rostos são desfocados por predefinição</b>, a menos que a pessoa tenha optado por aparecer identificada. É assim que garantimos que as pessoas voltam da próxima vez.",
  "photos.policyBody2":
    'Se te vires numa foto e quiseres que seja removida (ou que deixe de estar desfocada), envia um email para <mailLink>hello@queerpulse.com</mailLink>. Tratamos disso em 24 horas, sem perguntas. <em>Também podes desativar globalmente "aparecer em fotos de eventos"</em> nas <privLink>Definições de privacidade</privLink>.',
  "photos.photographersTitle": "Quem fotografou <em>este evento</em>",
  "photos.readRecapCta": "Ler o resumo",
  "photos.nextClinicCta": "Próximo balcão de apoio · {date}",
  "photos.flagCta": "Sinalizar uma foto",
  "photos.viewerAriaLabel": "Visualizador de fotos",
  "photos.pauseSlideshowAriaLabel": "Pausar apresentação",
  "photos.playSlideshowAriaLabel": "Reproduzir apresentação",
  "photos.closeAriaLabel": "Fechar",
  "photos.prevPhotoAriaLabel": "Foto anterior",
  "photos.nextPhotoAriaLabel": "Foto seguinte",

  // ── gatheringCatalog.ts: famílias, formatos e as perguntas do formato ───
  // O único vocabulário com que um convívio se descreve. As chaves são
  // VALORES GUARDADOS (`events.event_type`, `events.gathering_family`), por
  // isso nunca mudam quando o texto muda.
  "catalog.family.meet.name": "Conhecer e jogar",
  "catalog.family.eat.name": "Comer e beber",
  "catalog.family.party.name": "Festa e noite",
  "catalog.family.music.name": "Música",
  "catalog.family.make.name": "Fazer e criar",
  "catalog.family.learn.name": "Aprender e conversar",
  "catalog.family.watch.name": "Ver e ouvir",
  "catalog.family.move.name": "Movimento e ar livre",
  "catalog.family.care.name": "Cuidar e apoiar",
  "catalog.family.organise.name": "Organizar e agir",

  "catalog.format.mixer.name": "Convívio",
  "catalog.format.mixer.sub": "Conhecer gente nova, sem pressão",
  "catalog.format.meetup.name": "Encontro",
  "catalog.format.meetup.sub": "Um encontro regular",
  "catalog.format.coffee-morning.name": "Manhã de café",
  "catalog.format.coffee-morning.sub": "De dia, sem pressas",
  "catalog.format.newcomers-night.name": "Noite de quem chegou agora",
  "catalog.format.newcomers-night.sub": "Para quem chegou há pouco à cidade",
  "catalog.format.elders-tea.name": "Chá entre gerações",
  "catalog.format.elders-tea.sub": "Entre gerações, com lugares sentados",
  "catalog.format.games-night.name": "Noite de jogos",
  "catalog.format.games-night.sub": "Jogos de tabuleiro, cartas",
  "catalog.format.quiz.name": "Quiz",
  "catalog.format.quiz.sub": "Equipas, perguntas, prémios",

  "catalog.format.supper-club.name": "Jantar comunitário",
  "catalog.format.supper-club.sub": "Refeição partilhada, organizada",
  "catalog.format.potluck.name": "Mesa partilhada",
  "catalog.format.potluck.sub": "Cada pessoa traz um prato",
  "catalog.format.picnic.name": "Piquenique",
  "catalog.format.picnic.sub": "Ao ar livre, traz uma manta",
  "catalog.format.brunch.name": "Brunch",
  "catalog.format.brunch.sub": "Fim de manhã, mesa comprida",
  "catalog.format.cooking-together.name": "Cozinhar em conjunto",
  "catalog.format.cooking-together.sub": "Primeiro cozinhar, depois comer",
  "catalog.format.drinks.name": "Copos",
  "catalog.format.drinks.sub": "Um bar, uma mesa, umas horas",

  "catalog.format.house-party.name": "Festa em casa",
  "catalog.format.house-party.sub": "Em casa de alguém, traz quem quiseres",
  "catalog.format.club-night.name": "Noite de discoteca",
  "catalog.format.club-night.sub": "Até tarde, som alto, muita dança",
  "catalog.format.listening-party.name": "Sessão de escuta",
  "catalog.format.listening-party.sub": "Um disco, do início ao fim",
  "catalog.format.karaoke.name": "Karaoke",
  "catalog.format.karaoke.sub": "Cantar mal, em conjunto",
  "catalog.format.drag-night.name": "Noite de drag",
  "catalog.format.drag-night.sub": "Performances, gorjetas, aplausos",
  "catalog.format.dance.name": "Dança",
  "catalog.format.dance.sub": "Dança social, qualquer nível",

  "catalog.format.collage-night.name": "Noite de colagem",
  "catalog.format.collage-night.sub": "Tesouras, cola, revistas velhas",
  "catalog.format.craft-circle.name": "Roda de artesanato",
  "catalog.format.craft-circle.sub":
    "Traz o teu projeto e trabalha ao lado de outras pessoas",
  "catalog.format.zine-making.name": "Fazer fanzines",
  "catalog.format.zine-making.sub": "Dobrar, agrafar, fotocopiar",
  "catalog.format.life-drawing.name": "Desenho de modelo vivo",
  "catalog.format.life-drawing.sub": "Alguém a posar, papel, zero julgamentos",
  "catalog.format.writing-circle.name": "Roda de escrita",
  "catalog.format.writing-circle.sub":
    "Escrever em conjunto, partilhar se te apetecer",
  "catalog.format.jam-session.name": "Jam session",
  "catalog.format.jam-session.sub": "Traz um instrumento",
  "catalog.format.studio-visit.name": "Visita ao ateliê",
  "catalog.format.studio-visit.sub": "Abre o teu espaço",

  "catalog.format.workshop.name": "Oficina",
  "catalog.format.workshop.sub": "Mãos na massa, sais a saber fazer",
  "catalog.format.talk-or-panel.name": "Conversa ou painel",
  "catalog.format.talk-or-panel.sub": "Alguém fala, depois há perguntas",
  "catalog.format.skills-exchange.name": "Troca de saberes",
  "catalog.format.skills-exchange.sub": "Aprendizagem mútua",
  "catalog.format.book-club.name": "Clube de leitura",
  "catalog.format.book-club.sub": "Um livro, uma noite",
  "catalog.format.language-exchange.name": "Troca de línguas",
  "catalog.format.language-exchange.sub":
    "Praticas português, ofereces a tua língua",
  "catalog.format.discussion.name": "Grupo de discussão",
  "catalog.format.discussion.sub": "Leitura em grupo, debate",
  "catalog.format.info-night.name": "Sessão de esclarecimento",
  "catalog.format.info-night.sub": "Respostas práticas sobre um tema",

  "catalog.format.screening.name": "Sessão de cinema",
  "catalog.format.screening.sub": "Um filme, numa parede ou num ecrã",
  "catalog.format.live-performance.name": "Espetáculo ao vivo",
  "catalog.format.live-performance.sub": "Música, teatro, dança",
  "catalog.format.open-mic.name": "Microfone aberto",
  "catalog.format.open-mic.sub": "Inscreves-te, cinco minutos por pessoa",
  "catalog.format.poetry-reading.name": "Leitura de poesia",
  "catalog.format.poetry-reading.sub": "Palavras ditas em voz alta",
  "catalog.format.open-rehearsal.name": "Ensaio aberto",
  "catalog.format.open-rehearsal.sub": "Vês o trabalho a acontecer",

  "catalog.format.walk-or-hike.name": "Caminhada",
  "catalog.format.walk-or-hike.sub": "Um percurso, um ritmo, companhia",
  "catalog.format.run-club.name": "Clube de corrida",
  "catalog.format.run-club.sub": "Corridas regulares, todos os ritmos",
  "catalog.format.swim.name": "Nadar",
  "catalog.format.swim.sub": "Piscina, rio ou mar",
  "catalog.format.beach-day.name": "Dia de praia",
  "catalog.format.beach-day.sub": "Sol, mar, uma tarde longa",
  "catalog.format.bike-ride.name": "Passeio de bicicleta",
  "catalog.format.bike-ride.sub": "Uma volta, mudanças leves",
  "catalog.format.yoga-or-movement.name": "Yoga ou movimento",
  "catalog.format.yoga-or-movement.sub": "Alonga, respira, mexe-te",
  "catalog.format.pickup-sport.name": "Desporto informal",
  "catalog.format.pickup-sport.sub": "Futebol, voleibol, o que houver",

  "catalog.format.support-circle.name": "Círculo de apoio",
  "catalog.format.support-circle.sub": "Com facilitação, confidencial",
  "catalog.format.peer-group.name": "Grupo de pares",
  "catalog.format.peer-group.sub": "Pessoas com uma experiência em comum",
  "catalog.format.clinic.name": "Balcão de apoio",
  "catalog.format.clinic.sub": "Apoio jurídico, de saúde ou burocrático",
  "catalog.format.mutual-aid.name": "Apoio mútuo",
  "catalog.format.mutual-aid.sub": "Dá o que puderes, leva o que precisares",
  "catalog.format.office-hours.name": "Horas de atendimento",
  "catalog.format.office-hours.sub": "Aparece com uma dúvida",

  "catalog.format.meeting.name": "Reunião",
  "catalog.format.meeting.sub": "Ordem de trabalhos e decisões",
  "catalog.format.assembly.name": "Assembleia",
  "catalog.format.assembly.sub": "Aberta a toda a gente, grandes questões",
  "catalog.format.volunteer-shift.name": "Turno de voluntariado",
  "catalog.format.volunteer-shift.sub": "Aparece e dá uma mão",
  "catalog.format.fundraiser.name": "Angariação de fundos",
  "catalog.format.fundraiser.sub": "Juntar dinheiro para uma causa",
  "catalog.format.market.name": "Feira",
  "catalog.format.market.sub": "Bancas, quem faz, quem vende",
  "catalog.format.launch.name": "Lançamento",
  "catalog.format.launch.sub": "Algo novo é apresentado",

  "catalog.format.other.name": "Outra coisa",
  "catalog.format.other.sub": "Dá-lhe tu o nome",
  "catalog.format.unset": "Evento",

  "catalog.details.bring.label": "O que trazer",
  "catalog.details.bring.hint":
    "Uma linha. Quem vai ao evento vê isto na página.",
  "catalog.details.isAdultsOnly.label": "Só maiores de 18",
  "catalog.details.isAdultsOnly.hint":
    "Diz já se há verificação de idade à porta.",
  "catalog.details.isSoberFriendly.label": "Bom para quem não bebe",
  "catalog.details.isSoberFriendly.hint":
    "Há boas bebidas sem álcool e ninguém te pressiona a beber.",
  "catalog.details.terrain.label": "Terreno",
  "catalog.details.terrain.hint": "Quão inclinado e regular é o piso.",
  "catalog.details.terrain.flat": "Plano",
  "catalog.details.terrain.mixed": "Misto",
  "catalog.details.terrain.steep": "Íngreme",
  "catalog.details.isBeginnerFriendly.label": "Bom para aprender",
  "catalog.details.isBeginnerFriendly.hint":
    "Ninguém precisa de já ter feito isto antes.",
  "catalog.details.runtimeMinutes.label": "Duração, em minutos",
  "catalog.details.runtimeMinutes.hint":
    "Quanto tempo dura o filme, o set ou o espetáculo.",

  "catalog.goodToKnow.title": "Convém saber",
  "catalog.goodToKnow.adultsOnly": "Só maiores de 18",
  "catalog.goodToKnow.soberFriendly": "Bom para quem não bebe",
  "catalog.goodToKnow.beginnerFriendly": "Bom para aprender",
  "catalog.goodToKnow.runtime": "Dura cerca de {minutes} min",

  // gatheringExtras.ts: etiquetas dos temas, avisos de conteúdo, fecho das
  // confirmações e tipo de custo. Os valores guardados ficam em kebab-case.
  "extras.theme.transLed": "Liderado por pessoas trans",
  "extras.theme.sober": "Sem álcool",
  "extras.theme.adultsOnly": "18+",
  "extras.theme.beginnersWelcome": "Para quem quer aprender",
  "extras.theme.portuguesePractice": "Praticar português",
  "extras.theme.newcomersToLisbon": "Para quem chegou a Lisboa",
  "extras.theme.familyFriendly": "Para famílias",
  "extras.theme.sapphic": "Sáfico",
  "extras.theme.transAndNonbinary": "Pessoas trans e não binárias",
  "extras.theme.gayAndBiMen": "Homens gays e bi",
  "extras.theme.biAndPan": "Bi e pan",
  "extras.theme.aceAndAro": "Ace e aro",
  "extras.theme.intersex": "Intersexo",
  "extras.theme.qtpoc": "Pessoas queer racializadas",
  "extras.theme.blackQueer": "Pessoas queer negras",
  "extras.theme.polyamorous": "Poliamor",
  "extras.theme.neurodivergent": "Neurodivergente",
  "extras.theme.disabledLed": "Liderado por pessoas com deficiência",
  "extras.theme.ages18To25": "Dos 18 aos 25",
  "extras.theme.over40": "Mais de 40",
  "extras.theme.queerParents": "Parentalidade queer",
  "extras.theme.migrantsAndRefugees": "Pessoas migrantes e refugiadas",
  "extras.theme.questioningWelcome": "Para quem se está a questionar",
  "extras.theme.alliesWelcome": "Pessoas aliadas bem-vindas",
  "extras.theme.inPortuguese": "Em português",
  "extras.theme.inEnglish": "Em inglês",
  "extras.theme.portugueseAndEnglish": "Português e inglês",
  "extras.theme.inSpanish": "Em espanhol",
  "extras.theme.inFrench": "Em francês",
  "extras.theme.languageExchange": "Troca de línguas",
  "extras.theme.signLanguageInterpreted": "Com intérprete de LGP",
  "extras.theme.lowSensory": "Pouca estimulação sensorial",
  "extras.theme.quietRoom": "Sala tranquila no local",
  "extras.theme.mostlySeated": "Quase tudo sentado",
  "extras.theme.captioned": "Com legendas",
  "extras.theme.masksRequested": "Pede-se máscara",
  "extras.theme.childcareOnSite": "Há quem cuide das crianças",
  "extras.theme.greeterAtTheDoor": "Alguém te recebe à porta",
  "extras.theme.phoneFree": "Sem telemóveis",
  "extras.theme.noPhotos": "Sem fotografias",
  "extras.theme.smokeFree": "Sem fumo",
  "extras.theme.dogsWelcome": "Cães bem-vindos",
  "extras.theme.goodToComeSolo": "Bom para vir a solo",
  "extras.theme.makingFriends": "Fazer amizades",
  "extras.theme.flirtingWelcome": "Flirt à vontade",
  "extras.theme.lowKey": "Descontraído",
  "extras.theme.highEnergy": "Muita energia",
  "extras.theme.dressUp": "Look produzido",
  "extras.theme.kinkFriendly": "Aberto a kink",
  "extras.theme.drag": "Drag",
  "extras.theme.ballroom": "Ballroom",
  "extras.theme.pride": "Pride",
  "extras.theme.fundraiser": "Angariação de fundos",
  "extras.theme.mutualAid": "Apoio mútuo",
  "extras.theme.activism": "Ativismo",
  "extras.theme.queerProfessionals": "Profissionais queer",
  "extras.theme.faithAndSpirituality": "Fé e espiritualidade",
  "extras.theme.outdoors": "Ao ar livre",
  "extras.themeGroup.whoItsFor": "Para quem é",
  "extras.themeGroup.language": "Língua",
  "extras.themeGroup.accessAndComfort": "Acesso e conforto",
  "extras.themeGroup.moodAndPurpose": "Ambiente e propósito",
  "extras.contentNote.sexualContent": "Conteúdo sexual",
  "extras.contentNote.violence": "Violência",
  "extras.contentNote.transphobiaDiscussion": "Conversa sobre transfobia",
  "extras.contentNote.flashingLights": "Luzes intermitentes",
  "extras.contentNote.loudSound": "Som alto",
  "extras.contentNote.alcoholPresent": "Há álcool",
  "extras.rsvpCutoff.atStart": "Quando começar",
  "extras.rsvpCutoff.untilEnd": "Quando acabar",
  "extras.rsvpCutoff.oneHourBefore": "1 hora antes",
  "extras.rsvpCutoff.dayBefore": "Um dia antes",
  "extras.rsvpCutoff.threeDaysBefore": "3 dias antes",
  "extras.costKind.free": "Gratuito",
  "extras.costKind.payWhatYouCan": "Paga o que puderes",
  "extras.costKind.fixed": "Preço fixo",

  // ── Create-gathering wizard + host guide ──────────────────────────────────
  // steps/FormatPicker.tsx: escolher família e formato
  "create.step1.searchLabel": "Pesquisar em todos os formatos",
  "create.step1.searchPlaceholder": "Piquenique, karaoke, clube de leitura",
  "create.step1.searchResultsLabel": "Formatos correspondentes",
  "create.step1.searchEmpty":
    "Ainda não há nada que corresponda. Tenta outra palavra, ou escolhe um tipo abaixo.",
  "create.step1.familyLabel": "Tipo de evento",
  "create.step1.formatLabel": "Formato",
  "create.step1.otherLabel": "Dá um nome ao teu formato",
  "create.step1.otherPlaceholder": "Em poucas palavras, o que é?",
  "create.step1.otherRequired":
    "Escreve o que é o teu evento, em poucas palavras.",

  // steps/WhatChapter.tsx, CapacityStepperField.tsx, WhoChapter.tsx: as
  // perguntas da família e os dois valores que definiu
  "create.step3.formatDetailsLabel": "Detalhes do formato",
  "create.step3.capHostHint": "Este número inclui-te.",
  "create.step3.capIncludesHostHint": "Este número inclui quem organiza.",
  "create.step3.capDefaultHint":
    "{count} é o tamanho habitual para este formato. Muda à vontade.",
  "create.step3.attendeeCountLabel": "Mostrar quantas pessoas vão",
  "create.step3.attendeeCountHint":
    "A maioria dos eventos mostra a contagem. Nos eventos de cuidar e apoiar, começa escondida.",

  // BrowseFilterBar.tsx: a fila de chips de família
  "hub.browse.familyLabel": "Tipo de evento",
  "hub.browse.familyAny": "Qualquer tipo",

  // EditDetailsModal.tsx: família e formato, editáveis depois de publicar
  "manage.editModal.fieldFamily": "Tipo de evento",
  "manage.editModal.fieldFormat": "Formato",
  "manage.editModal.fieldFormatOther": "Dá um nome ao teu formato",
  "manage.editModal.familyNone": "Por definir",
  "manage.editModal.formatNone": "Por definir",

  // createGathering.data.ts — neighbourhoods not already in gatherings:hood.*
  "create.hood.intendente": "Intendente",
  "create.hood.santos": "Santos",
  "create.hood.online": "Online",
  "create.hood.otherInLisbon": "Outro local em Lisboa",

  // createGathering.data.ts — gathering languages
  "create.lang.bilingual": "PT / EN bilingue",
  "create.lang.ptOnly": "Só português",
  "create.lang.enOnly": "Só inglês",
  "create.lang.other": "Outro",

  // CreateGatheringPage.tsx / CreateGatheringSuccess.tsx
  "create.eyebrow": "Publica o teu evento",
  "create.title": "Cria o teu <em>evento.</em>",
  "create.toast.publishError":
    "Não foi possível publicar o teu evento. Tenta novamente.",
  "create.toast.venueRefused":
    "O teu evento ainda não está no ar. Já não dá para associar o local que escolheste, por isso escolhe outro.",
  "create.toast.runByRefused":
    "Esse negócio não pode aparecer como responsável por este evento. Escolhe outro, ou nenhum.",
  "create.toast.published": "O teu evento está no ar",
  "create.success.title": "O teu evento <em>está no ar.</em>",
  "create.success.viewCta": "Ver no quadro",
  "create.success.eventCta": "Ver a página do teu evento",
  "create.nav.cancel": "Cancelar",
  "create.nav.leaveConfirm":
    "Tens um evento por publicar aqui. Queres sair sem o guardar?",
  "create.nav.publish": "Publicar evento",
  "create.nav.continue": "Continuar",

  // ── Create-gathering v2: six chapters, live preview, review and publish ───
  // CreateGatheringPage.tsx / CreateGatheringFields.tsx: the page lead, the rail, field chrome
  "create.v2.lead":
    "Cinco capítulos curtos e uma última vista de olhos antes de ir para o ar. O cartão à direita preenche-se à medida que avanças, para veres exatamente o que aparece no quadro.",
  "create.v2.rail.label": "Pré-visualização ao vivo",
  "create.v2.field.optional": "opcional",

  // DraftResumeStrip.tsx / useCreateGatheringDraft.ts: saving and resuming a draft
  "create.v2.saved.saving": "A guardar…",
  "create.v2.saved.label": "Guardado · {age}",
  "create.v2.saved.retrying": "Por guardar, a tentar outra vez",
  "create.v2.saved.tooLarge": "Demasiado longo para guardar",
  "create.v2.saved.notSaved": "Por guardar",
  "create.v2.saved.conflict": "Em pausa até escolheres",
  "create.v2.draft.age.justNow": "agora mesmo",
  "create.v2.draft.age.minutes_one": "{count} min",
  "create.v2.draft.age.minutes_other": "{count} min",
  "create.v2.draft.age.hours_one": "{count} h",
  "create.v2.draft.age.hours_other": "{count} h",
  "create.v2.draft.age.days_one": "{count} dia",
  "create.v2.draft.age.days_other": "{count} dias",
  "create.v2.draft.resumeTitle": "Retomar o rascunho?",
  "create.v2.draft.resumeSub": "{label} · {age}",
  "create.v2.draft.untitled": "Rascunho sem título",
  "create.v2.draft.resume": "Retomar",
  "create.v2.draft.startFresh": "Começar de novo",
  "create.v2.toast.draftResumed": "Rascunho retomado",
  "create.v2.toast.draftDiscardFailed":
    "Não conseguimos apagar o teu rascunho antigo. Continua guardado",
  // CreatorDraftNotice no assistente de eventos
  "creatorDraftNote.body":
    "A nossa equipa pode ver este rascunho de evento e dar-te uma mão se precisares",

  // usePublishGathering.ts: a co-host invite that did not go out after publishing
  "create.v2.toast.cohostInviteFailed_one":
    "O teu evento está no ar, mas 1 convite para coorganizar não foi enviado. Podes voltar a convidar na página de gestão.",
  "create.v2.toast.cohostInviteFailed_other":
    "O teu evento está no ar, mas {count} convites para coorganizar não foram enviados. Podes voltar a convidar na página de gestão.",

  // CreateGatheringChapter.tsx / createGathering.data.ts: the six chapter heads
  "create.v2.chapter.what.title": "O que vais <em>organizar?</em>",
  "create.v2.chapter.what.intro":
    "Escolhe o formato que te sai naturalmente. Os melhores eventos são os que quem organiza gosta mesmo de fazer.",
  "create.v2.chapter.whenWhere.title": "Quando e <em>onde?</em>",
  "create.v2.chapter.whenWhere.intro":
    "O bairro aparece no anúncio. A morada completa só é partilhada com quem confirmar.",
  "create.v2.chapter.who.title": "Para quem <em>é?</em>",
  "create.v2.chapter.who.intro":
    "Define um limite realista. É mais fácil abrir mais lugares do que mandar pessoas embora à porta.",
  "create.v2.chapter.access.title": "Toda a gente <em>consegue entrar?</em>",
  "create.v2.chapter.access.intro":
    "Marca só o que consegues confirmar. Um “não” é tão útil como um “sim”: as pessoas organizam-se com base nos dois. “Ainda não sei” fica visível no teu evento, para as pessoas saberem que ainda está em aberto.",
  "create.v2.chapter.care.title": "Cuidar de quem <em>vem.</em>",
  "create.v2.chapter.care.intro":
    "Duas linhas que dão o tom. Aparecem na página do teu evento, para as pessoas saberem o que esperar antes de confirmarem presença.",
  "create.v2.chapter.review.title": "Rever e <em>publicar.</em>",
  "create.v2.chapter.review.intro":
    "Tudo o que definiste, num só sítio. Revê com calma e usa Editar para mudar uma parte. Assim que publicares, aparece no quadro de imediato.",
  "create.v2.chapter.open": "Abrir",
  "create.v2.chapter.edit": "Editar",
  "create.v2.chapter.optional": "opcional",
  "create.v2.chapter.done": "Concluído.",
  "create.v2.chapter.stillNeeded": "Falta: {items}",

  // createGatheringChapters.ts: what Continue still needs, joined into chapter.stillNeeded
  "create.v2.need.format": "um formato",
  "create.v2.need.title": "um nome",
  "create.v2.need.date": "uma data e hora de início no futuro",
  "create.v2.need.joinLink":
    "um link de entrada começado por http:// ou https://",
  "create.v2.need.paymentLink": "um link de pagamento que comece por https://",
  "create.v2.need.externalRsvpLink":
    "um link de confirmação que comece por https://",
  "create.v2.need.recurrence": "um calendário de repetição completo",

  // createGatheringChapters.ts: the one-line summary of a closed chapter
  "create.v2.summary.what.empty": "Formato e nome",
  "create.v2.summary.whenWhere.empty": "Data, hora e local",
  "create.v2.summary.who.spots_one": "{count} lugar",
  "create.v2.summary.who.spots_other": "{count} lugares",
  "create.v2.summary.who.noCap": "Sem limite de lugares",
  "create.v2.summary.who.externalRsvp": "Confirmações em {host}",
  "create.v2.summary.who.cohosts_one": "+{count} pessoa coanfitriã",
  "create.v2.summary.who.cohosts_other": "+{count} pessoas coanfitriãs",
  "create.v2.summary.access.answered":
    "{confirmed} confirmadas · {answered} de {total} respondidas",
  "create.v2.summary.access.empty": "Ainda sem respostas",
  "create.v2.summary.care.houseRules": "Regras da casa",
  "create.v2.summary.care.contentNotes_one": "{count} aviso de conteúdo",
  "create.v2.summary.care.contentNotes_other": "{count} avisos de conteúdo",
  "create.v2.summary.care.questions_one": "{count} pergunta ao confirmar",
  "create.v2.summary.care.questions_other": "{count} perguntas ao confirmar",
  "create.v2.summary.care.empty": "Opcional: regras, avisos, perguntas",
  "create.v2.summary.review.ready": "Tudo pronto para publicar",
  "create.v2.summary.review.progress":
    "{met} de {total} detalhes · {checked} de {pledges} confirmadas",

  // CreateGatheringReviewRecap.tsx / CreateGatheringReviewGroups.tsx / CreateGatheringReviewParts.tsx / reviewRecapReadings.ts: chapter 6's recap
  "create.v2.review.group.what": "O quê",
  "create.v2.review.group.whenWhere": "Quando e onde",
  "create.v2.review.group.who": "Para quem",
  "create.v2.review.group.access": "Acesso",
  "create.v2.review.group.care": "Cuidar",
  "create.v2.review.edit": "Editar",
  "create.v2.review.editLabel": "Editar: {section}",
  "create.v2.review.notAdded": "Por preencher",
  "create.v2.review.needed": "Em falta",
  "create.v2.review.row.format": "Formato",
  "create.v2.review.row.description": "Descrição",
  "create.v2.review.row.cover": "Imagem de capa",
  "create.v2.review.row.when": "Data e hora",
  "create.v2.review.row.repeats": "Repetição",
  "create.v2.review.row.where": "Onde",
  "create.v2.review.row.joinLink": "Link de entrada",
  "create.v2.review.row.language": "Língua",
  "create.v2.review.row.spots": "Lugares",
  "create.v2.review.row.visibility": "Quem pode ver",
  "create.v2.review.row.community": "Comunidade",
  "create.v2.review.row.cohosts": "Pessoas coanfitriãs",
  "create.v2.review.row.houseRules": "Regras da casa",
  "create.v2.review.row.contentNotes": "Avisos de conteúdo",
  "create.v2.review.row.rsvpQuestions": "Perguntas ao confirmar",
  "create.v2.review.value.added": "Adicionada",
  "create.v2.review.value.oneDate": "Só uma data",
  "create.v2.review.value.on": "Ligada",
  "create.v2.review.value.off": "Desligada",
  "create.v2.review.value.alwaysAsked": "{question} (perguntamos sempre)",
  "create.v2.review.value.quoted": "“{text}”",
  // CreateGatheringReview.tsx: the list above the pledges
  "create.v2.review.missingLabel": "Falta para publicares",

  // CreateGatheringReview.tsx / CreateGatheringPublishParts.tsx: what publishing still needs, the two pledges, Publish
  "create.v2.ready.item.format": "Escolhe um formato",
  "create.v2.ready.item.title": "Dá nome ao evento",
  "create.v2.ready.item.date": "Data e hora de início no futuro",
  "create.v2.ready.item.joinLink":
    "O link de entrada começa por http:// ou https://",
  "create.v2.ready.item.paymentLink": "O link de pagamento começa por https://",
  "create.v2.ready.item.externalRsvpLink":
    "O link de confirmação começa por https://",
  "create.v2.ready.item.recurrence": "Calendário de repetição completo",
  "create.v2.ready.item.hood": "Bairro escolhido",
  "create.v2.ready.item.accessibility":
    "Perguntas de acessibilidade respondidas",
  "create.v2.ready.item.cover": "Imagem de capa adicionada",
  "create.v2.ready.optional": "(opcional)",
  "create.v2.ready.itemDone": "Feito:",
  "create.v2.ready.itemTodo": "Por fazer:",
  "create.v2.ready.go": "Ir",
  "create.v2.ready.jumpHint": "Ir para este campo.",
  "create.v2.ready.pledgesLabel": "Antes de publicares",
  "create.v2.ready.hintReady":
    "Aparece no quadro de imediato. Podes editar ou cancelar na página do teu evento.",
  "create.v2.ready.hintDetails_one": "Falta {count} detalhe",
  "create.v2.ready.hintDetails_other": "Faltam {count} detalhes",
  "create.v2.ready.hintConfirms_one": "{count} confirmação por marcar",
  "create.v2.ready.hintConfirms_other": "{count} confirmações por marcar",
  "create.v2.ready.publishing": "A publicar…",
  // CreateGatheringReadback.tsx: the host's accessibility answers, read back before publishing
  "create.v2.ready.accessAnswer": "{question}: {answer}",
  "create.v2.ready.accessNoteLabel": "A tua nota",
  "create.v2.ready.accessUnanswered_one":
    "{count} pergunta ainda por responder",
  "create.v2.ready.accessUnanswered_other":
    "{count} perguntas ainda por responder",
  "create.v2.confirm.codeOfCare":
    "Este evento segue o Código de Cuidado da QueerPulse.",
  "create.v2.confirm.codeOfCareLink": "Lê o Código de Cuidado",
  "create.v2.confirm.accessibility":
    "As respostas de acessibilidade que dei são exatas, tanto quanto sei.",

  // CreateGatheringMobileBar.tsx: the sticky review and publish bar on small screens
  "create.v2.mobileBar.label": "Progresso da publicação",
  "create.v2.mobileBar.ready": "<strong>Tudo pronto para publicar</strong>",
  "create.v2.mobileBar.progress":
    "<strong>{met}/{total}</strong> detalhes · <strong>{checked}/{pledges}</strong> confirmadas",
  "create.v2.mobileBar.review": "Rever",

  // preview/*: the live card, as the board and as confirmed attendees see it
  "create.v2.preview.eyebrow": "Como fica no quadro",
  "create.v2.preview.titlePlaceholder": "O teu título, dito com clareza",
  "create.v2.preview.modeLabel": "Pré-visualizar como",
  "create.v2.preview.modeBoard": "No quadro",
  "create.v2.preview.modeAttendees": "Quem confirma vê",
  "create.v2.preview.cardLabel": "Pré-visualização do cartão do teu evento",
  "create.v2.preview.coverFamily": "{family} · a capa aparece aqui",
  "create.v2.preview.coverEmpty": "A imagem de capa aparece aqui",
  "create.v2.preview.formatPlaceholder": "Formato",
  "create.v2.preview.datePlaceholder": "Data",
  "create.v2.preview.weekdayMonth": "{weekday}, {month}",
  "create.v2.preview.timeWithNote": "{time} {note}",
  "create.v2.preview.dateAndTime": "{date} · {time}",
  "create.v2.preview.venueInHood": "{venue}, {hood}",
  "create.v2.preview.hoodPlaceholder": "Bairro",
  "create.v2.preview.spots_one": "{count} lugar",
  "create.v2.preview.spots_other": "{count} lugares",
  "create.v2.preview.spotsNoWaitlist_one":
    "{count} lugar · sem lista de espera",
  "create.v2.preview.spotsNoWaitlist_other":
    "{count} lugares · sem lista de espera",
  "create.v2.preview.languageBilingual": "PT / EN",
  "create.v2.preview.repeatTag_one": "{cadence} · {count} data",
  "create.v2.preview.repeatTag_other": "{cadence} · {count} datas",
  "create.v2.preview.contentNotes": "Avisos de conteúdo: {notes}",
  "create.v2.preview.hostedBy": "Organização de <b>{names}</b>",
  "create.v2.preview.hostYou": "Tu",
  "create.v2.preview.payWhatYouCanAmount": "Paga o que puderes · {amount}",
  "create.v2.preview.attendeesLabel": "Quem confirma também vê",
  "create.v2.preview.joinLinkPlaceholder":
    "Link de entrada (adiciona antes de começar)",
  "create.v2.preview.addressPlaceholder": "Morada completa",
  "create.v2.preview.rsvpsCloseAt": "As confirmações fecham {date}, às {time}",
  "create.v2.preview.rsvpsCloseBefore": "As confirmações fecham: {cutoff}",
  "create.v2.preview.rsvpsOpenUntilEnd":
    "As confirmações ficam abertas até o evento acabar",
  "create.v2.preview.withWaitlist": "{line} · lista de espera ativa",
  "create.v2.preview.askedOnRsvp": "Perguntado ao confirmar presença:",
  "create.v2.preview.askedDietary": "Restrições alimentares",
  "create.v2.preview.askedPronouns": "Pronomes",
  "create.v2.preview.lockNote":
    "<b>O quadro mostra o bairro.</b> A morada completa vai para quem confirmar presença.",

  // steps/WhatChapter.tsx, TitleField.tsx, CoverImageField.tsx, titleSuggestions.ts: chapter 1
  "create.v2.what.titleHint":
    "Diz claramente o que é: “Jantar de quinta, 8 lugares” vale mais do que “Uma noite de conexão”.",
  "create.v2.what.suggestionsLabel": "Experimenta:",
  "create.v2.what.suggestion.atVenue": "{format} em {venue}",
  "create.v2.what.suggestion.weekday_one":
    "{format} de {weekday}, {count} lugar",
  "create.v2.what.suggestion.weekday_other":
    "{format} de {weekday}, {count} lugares",
  "create.v2.what.suggestion.inHood": "{format} em {hood}",
  "create.v2.what.suggestion.firstEdition": "{format}: primeira edição",
  "create.v2.what.coverLabel": "Imagem de capa",
  "create.v2.what.coverPlaceholder": "Adiciona uma foto de capa ou o cartaz",
  "create.v2.what.coverHint":
    "Os cartões com foto destacam-se no quadro, e um cartaz vertical aparece inteiro. Sem foto, o teu cartão fica na cor do teu formato.",
  "create.v2.what.themesLabel": "Temas",
  "create.v2.what.themesHint": "Aparecem no teu cartão. Escolhe até três.",
  "create.v2.what.descriptionOverBudget":
    "Os cartões no quadro mostram cerca dos primeiros {budget} caracteres. O resto continua na página do evento.",

  // steps/SameAsLastTimeStrip.tsx: chapter 2, reusing the last gathering's details
  "create.v2.when.lastTime.title": "Igual à última vez?",
  "create.v2.when.lastTime.use": "Usar estes",
  "create.v2.when.lastTime.notNow": "Agora não",
  "create.v2.when.lastTime.spots_one": "{count} lugar",
  "create.v2.when.lastTime.spots_other": "{count} lugares",
  "create.v2.when.lastTime.toast": "Preenchido a partir do teu último evento",

  // steps/PlaceFields.tsx: chapter 2, the address only confirmed attendees get
  "create.v2.when.addressLabel": "Morada completa",
  "create.v2.when.addressNote": "só partilhada com quem confirmar",
  "create.v2.when.addressNoteLinkedVenue":
    "pública, já está na página do negócio",
  "create.v2.when.addressFromListing": "Do anúncio de {name}",
  "create.v2.when.directionsLabel": "Como chegar",

  // steps/DateNotes.tsx: chapter 2, notes on the chosen date
  "create.v2.when.note.holiday":
    "<strong>{name}.</strong> Feriado: as lojas fecham cedo e alguns espaços encerram. Bom para um almoço longo, mais difícil para uma noite longa.",
  "create.v2.when.note.clash":
    "<strong>{title}</strong> começa às {time} em {hood} nesse dia. Mesmo público, mesmo bairro: considera outra hora ou coorganizar.",
  "create.v2.when.note.lateSunday":
    "Domingo à noite: o último metro é por volta da 01:00, e os eventos noturnos juntam menos gente aos domingos.",

  // steps/dateNotes.data.ts: fixed-date Portuguese public holidays, plus Santo António
  "create.v2.when.holiday.newYear": "Dia de Ano Novo",
  "create.v2.when.holiday.freedomDay": "Dia da Liberdade (25 de Abril)",
  "create.v2.when.holiday.labourDay": "Dia do Trabalhador",
  "create.v2.when.holiday.portugalDay": "Dia de Portugal",
  "create.v2.when.holiday.santoAntonio": "Santo António, as festas de Lisboa",
  "create.v2.when.holiday.assumption": "Assunção de Nossa Senhora",
  "create.v2.when.holiday.republicDay": "Implantação da República",
  "create.v2.when.holiday.allSaints": "Dia de Todos os Santos",
  "create.v2.when.holiday.restoration": "Restauração da Independência",
  "create.v2.when.holiday.immaculateConception": "Imaculada Conceição",
  "create.v2.when.holiday.christmas": "Dia de Natal",

  // steps/RepeatsFields.tsx / SeriesPreview.tsx: chapter 2, a repeating gathering
  "create.v2.when.repeatsDescription":
    "Um evento fixo, semanal ou mensal. Cada data é publicada como um evento próprio, com as suas próprias confirmações.",
  "create.v2.when.series.empty": "Define a data acima e a série aparece aqui.",
  "create.v2.when.series.summary":
    "<strong>{dates}</strong> · {first}<arrow>a</arrow>{last}. Cada uma é publicada como um evento próprio.",
  "create.v2.when.series.listLabel": "Todas as datas da série",
  "create.v2.when.series.dates_one": "{count} data",
  "create.v2.when.series.dates_other": "{count} datas",
  "create.v2.when.series.weekday.sunday_one": "{count} domingo",
  "create.v2.when.series.weekday.sunday_other": "{count} domingos",
  "create.v2.when.series.weekday.monday_one": "{count} segunda-feira",
  "create.v2.when.series.weekday.monday_other": "{count} segundas-feiras",
  "create.v2.when.series.weekday.tuesday_one": "{count} terça-feira",
  "create.v2.when.series.weekday.tuesday_other": "{count} terças-feiras",
  "create.v2.when.series.weekday.wednesday_one": "{count} quarta-feira",
  "create.v2.when.series.weekday.wednesday_other": "{count} quartas-feiras",
  "create.v2.when.series.weekday.thursday_one": "{count} quinta-feira",
  "create.v2.when.series.weekday.thursday_other": "{count} quintas-feiras",
  "create.v2.when.series.weekday.friday_one": "{count} sexta-feira",
  "create.v2.when.series.weekday.friday_other": "{count} sextas-feiras",
  "create.v2.when.series.weekday.saturday_one": "{count} sábado",
  "create.v2.when.series.weekday.saturday_other": "{count} sábados",

  // steps/WhoChapter.tsx, CapacityStepperField.tsx, CostKindField.tsx, CohostPickerField.tsx: chapter 3
  "create.v2.who.capacityDecrease": "Menos lugares",
  "create.v2.who.capacityIncrease": "Mais lugares",
  "create.v2.who.costDetailLabel": "Quanto as pessoas devem contar pagar",
  "create.v2.who.costPlaceholderPayWhatYouCan":
    "ex. 5 a 15 EUR, escala variável",
  "create.v2.who.costPlaceholderFixed": "ex. 8 EUR à porta",
  "create.v2.who.costHint":
    "Nas tuas palavras. Ninguém paga através da QueerPulse.",
  "create.v2.who.cohostsLabel": "Pessoas coanfitriãs",
  "create.v2.who.cohostsPlaceholder": "Pesquisa na tua rede",
  "create.v2.who.cohostsHint":
    "Recebem um convite para coorganizar assim que publicares.",
  "create.v2.who.cohostsResultsLabel": "Pessoas da tua rede",
  "create.v2.who.cohostsNoMatch": "Ninguém com esse nome na tua rede.",
  "create.v2.who.cohostsNoConnections":
    "As tuas conexões aparecem aqui assim que tiveres algumas.",
  "create.v2.who.cohostsLoading": "A carregar a tua rede…",
  "create.v2.who.cohostsLoadError": "A tua rede não carregou.",
  "create.v2.who.cohostsPickedLabel": "Pessoas coanfitriãs que escolheste",
  "create.v2.who.cohostRemove": "Remover {name}",
  "create.v2.who.waitlistTitle": "Lista de espera quando esgotar",
  "create.v2.who.waitlistDescription":
    "As pessoas ficam em fila e são avisadas assim que abre um lugar.",
  "create.v2.who.rsvpCutoffLabel": "As confirmações fecham",
  "create.v2.who.communityLabel": "Organizar com uma comunidade",
  "create.v2.who.runByLabel": "Dinamizado por um dos teus negócios",
  "create.v2.who.runByHint":
    "A página do evento tem um link para o negócio que escolheres.",
  "create.v2.who.runByNone": "Nenhum negócio",
  "create.v2.who.runByPrefilled":
    "Usámos {name} como ponto de encontro. Podes mudá-lo.",
  "create.v2.who.runByVenueLinked":
    "Usámos o local e a morada de {name}. Podes mudá-los.",
  "create.v2.who.runByRefused":
    "Este negócio não pode organizar este evento. Escolhe outro, ou nenhum.",
  "create.v2.who.paymentLinkLabel": "Link de pagamento",
  "create.v2.who.paymentLinkHint":
    "Uma página onde te podem pagar, como um link Revolut, PayPal ou Ko-fi.",
  "create.v2.who.paymentLinkPlaceholder": "https://revolut.me/oteunome",
  "create.v2.who.paymentLinkNotHttps":
    "Os links de pagamento precisam de https:// no início.",
  "create.v2.who.paymentLinkNoDomain":
    "Escreve o endereço completo, como revolut.me/oteunome.",
  "create.v2.who.paymentLinkTooLong":
    "Os links de pagamento podem ter até 500 caracteres.",
  "create.v2.who.paymentLinkUnparseable":
    "Este link tem caracteres que um endereço web não aceita, como espaços.",
  "create.v2.who.paymentInstructionsLabel": "Instruções de pagamento",
  "create.v2.who.paymentInstructionsPlaceholder":
    "MB WAY para 912 345 678 com o teu nome, ou dinheiro à porta",
  "create.v2.who.externalRsvpTitle": "As confirmações são feitas noutro site",
  "create.v2.who.externalRsvpDescription":
    "Quem vem confirma no teu link, por isso os lugares e a lista de espera saem deste evento. Na mesma, pode marcar aqui que vai, para receber a morada e os lembretes.",
  "create.v2.who.externalRsvpLinkLabel": "Link de confirmação",
  "create.v2.who.externalRsvpLinkPlaceholder":
    "shotgun.live/events/o-teu-evento",
  "create.v2.who.externalRsvpLinkEmpty":
    "Adiciona o link onde as pessoas confirmam, ou desliga esta opção",
  "create.v2.who.externalRsvpLinkNotHttps":
    "O link de confirmação tem de começar por https://",
  "create.v2.who.externalRsvpLinkNoDomain":
    "O link de confirmação precisa de um endereço web completo, como shotgun.live/events/o-teu-evento",
  "create.v2.who.externalRsvpLinkTooLong":
    "O link de confirmação tem mais de 500 caracteres",
  "create.v2.who.externalRsvpLinkUnparseable":
    "Esse link de confirmação não é um endereço web que consigamos abrir",

  // steps/AccessChapter.tsx: chapter 4
  "create.v2.access.questionsLabel": "Seis perguntas",
  "create.v2.access.answeredCount": "{answered} de {total} respondidas",
  "create.v2.access.notesLabel": "Notas de acessibilidade",

  // steps/CareChapter.tsx / careChapter.data.ts: chapter 5
  "create.v2.care.houseRulesLabel": "Regras da casa",
  "create.v2.care.houseRulesPlaceholder": "ex. Sem telemóveis à mesa",
  "create.v2.care.contentNotesLabel": "Avisos de conteúdo",
  "create.v2.care.askOnRsvpLabel": "Perguntar ao confirmar presença",
  "create.v2.care.question.dietary.title": "Restrições alimentares",
  "create.v2.care.question.dietary.description": "Alergias, vegano, halal…",
  "create.v2.care.question.pronouns.title": "Pronomes",
  "create.v2.care.question.pronouns.description":
    "Para que etiquetas e apresentações saiam bem.",
  "create.v2.care.question.access.title": "Necessidades de acesso",
  "create.v2.care.question.access.alwaysAsked":
    "Perguntamos sempre, para ninguém ter de explicar o que precisa duas vezes.",
  "create.v2.care.customQuestionLabel": "A tua pergunta",
  "create.v2.care.customQuestionPlaceholder": "ex. O que vais trazer?",

  // CreateGatheringSuccess.tsx / shareKit/*: the published screen and the share kit
  "create.v2.success.lead":
    "Já está no quadro. As confirmações aparecem nas tuas notificações e a morada completa só vai para quem confirmar presença.",
  "create.v2.success.leadSeries":
    "Já estão {dateCount} datas no quadro. As confirmações aparecem nas tuas notificações e a morada completa só vai para quem confirmar presença.",
  "create.v2.success.shareLabel": "Partilha o teu evento",
  "create.v2.success.copyLink": "Copiar link",
  "create.v2.success.linkCopied": "Link copiado",
  "create.v2.success.copyFallback": "Copia este link para o partilhares: {url}",
  "create.v2.success.whatsApp": "Partilhar no WhatsApp",
  "create.v2.success.opensInNewTab": "(abre num novo separador)",
  "create.v2.success.storyImage": "Imagem para story",
  "create.v2.success.storyImageBusy": "A criar a imagem",
  "create.v2.success.storyFailed":
    "Não foi possível criar a imagem para story. Tenta outra vez.",
  "create.v2.success.addToCalendar": "Adicionar ao calendário",
  "create.v2.success.calendarDownloaded": "Ficheiro de calendário descarregado",
  "create.v2.success.calendarSeriesNote_one":
    "O Google, o Outlook e o Yahoo adicionam a primeira data. O Apple ou o ficheiro de calendário adicionam {count} data.",
  "create.v2.success.calendarSeriesNote_other":
    "O Google, o Outlook e o Yahoo adicionam a primeira data. O Apple ou o ficheiro de calendário adicionam as {count}.",
  "create.v2.success.storyPreviewTitle": "A tua imagem para story",
  "create.v2.success.storyPreviewSub":
    "No tamanho certo para stories do Instagram e do WhatsApp.",
  "create.v2.success.storyPreviewAlt": "Imagem para story de {title}",
  "create.v2.success.storySpots_one": "{count} lugar",
  "create.v2.success.storySpots_other": "{count} lugares",
  "create.v2.success.storyPlaceFallback": "Lisboa",

  // steps/FormatPicker.tsx, TitleField.tsx, WhatChapter.tsx: capítulo 1
  "create.step1.typeRequired": "Escolhe um formato para começar.",
  "create.step1.familyRequired":
    "Escolhe um tipo de evento para veres os formatos.",
  "create.step1.titleLabel": "Título do evento",
  "create.step1.titlePlaceholder":
    "Um título claro e específico que diga exatamente o que é",
  "create.step1.descLabel": "Descrição breve",
  "create.step1.descPlaceholder":
    "O que é que as pessoas vão fazer? O que devem esperar? O que faz este evento valer a pena?",

  // steps/ScheduleFields.tsx, PlaceFields.tsx: capítulo 2, data e local
  "create.step2.dateLabel": "Começa",
  "create.step2.dateRequired":
    "Escolhe uma data e hora de início no futuro para as pessoas se poderem organizar.",
  "create.step2.endTimeLabel": "Acaba",
  "create.step2.duration": "Dura {duration}",
  "create.step2.endsNextDay": "acaba no dia seguinte",
  "create.step2.hoodLabel": "Bairro",
  "create.step2.hoodPlaceholder": "Seleciona…",
  "create.step2.venueLabel": "Nome do espaço",
  "create.step2.addressPlaceholder": "Morada",
  "create.step2.directionsPlaceholder":
    "ex. Toca a campainha da esquerda, 5 min a pé do metro do Intendente",

  // steps/RepeatsFields.tsx: capítulo 2, repetições (MSG-10)
  "create.step2b.toggle": "Este evento repete-se",
  "create.step2b.cadenceLabel": "Com que frequência",
  "create.step2b.endTypeLabel": "Termina",
  "create.step2b.endType.count": "Depois de um número de datas",
  "create.step2b.endType.date": "Numa data",
  "create.step2b.endCountLabel": "Número de datas",
  "create.step2b.endCountHint": "Entre 2 e {max} datas.",
  "create.step2b.endUntilLabel": "Última data possível",
  "create.step2b.invalidHint":
    "Escolhe um número de datas ou uma data de fim depois do início do teu evento.",
  "create.repeats.cadence.weekly": "Semanal",
  "create.repeats.cadence.biweekly": "A cada 2 semanas",
  "create.repeats.cadence.monthly": "Mensal",

  // steps/CapacityStepperField.tsx, WhoChapter.tsx, AccessChapter.tsx e
  // EditDetailsModal.tsx: capítulos 3 e 4
  "create.step3.capLabel": "Capacidade",
  "create.step3.capPlaceholder": "Sem limite",
  "create.step3.langLabel": "Língua",
  "create.step3.notesPlaceholder":
    "Mais alguma coisa que as pessoas devam saber: degraus, estacionamento, nível de som…",
  "create.step3.communityLabel": "Organizar com uma comunidade (opcional)",
  "create.step3.communityNone": "Nenhuma comunidade",
  "create.step3.communityHint":
    "Mostra o nome da comunidade no evento. Só aparecem comunidades que geres ou moderas. Não muda quem o pode ver; isso escolhes logo abaixo.",

  // AudienceScopeField.tsx: partilhado pelo assistente de criação (capítulo 3)
  // e pelo modal de edição do convívio.
  "audienceScope.label": "Quem pode ver este evento?",
  "audienceScope.hint":
    "Escolhe até onde isto chega. Podes mudar a qualquer momento.",
  "audienceScope.members.label": "Público",
  "audienceScope.members.helper":
    "Qualquer pessoa na QueerPulse pode encontrar isto e confirmar presença.",
  "audienceScope.extendedNetwork.label": "Conexões das tuas conexões",
  "audienceScope.extendedNetwork.helper":
    "Só as tuas conexões e as pessoas que elas conhecem podem encontrar isto.",
  "audienceScope.network.label": "Só a tua rede",
  "audienceScope.network.helper": "Só pessoas com quem já tens uma conexão.",
  "audienceScope.community.label": "Pessoas da comunidade",
  "audienceScope.community.helper":
    "Só quem faz parte da comunidade com que organizas o evento.",
  "audienceScope.inviteOnly.label": "Só por convite",
  "audienceScope.inviteOnly.helper": "Só as pessoas que convidares.",

  // hostPage.data.ts — type cards (step 1)
  "host.typeCard.supperClub.body":
    "Íntimo, feito em tua casa ou numa cozinha emprestada. De 8 a 14 pessoas. O modelo que o Tomás usa, e funciona porque é pessoal.",
  "host.typeCard.studioVisit.body":
    "Abre o teu espaço de trabalho a quem realmente gostaria de o ver. Pouca logística, grande valor. Funciona particularmente bem para quem cria com as mãos.",
  "host.typeCard.skillsSession.body":
    "Ensina algo que sabes. Uma hora de conhecimento prático partilhado vale mais do que a maioria das oficinas pagas.",
  "host.typeCard.screeningTalk.body":
    "Um filme, um documentário, uma conversa com alguém interessante. Um projetor e uma sala de estar chegam.",

  // HostPage.tsx
  "host.hero.eyebrow": "Para pessoas da comunidade",
  "host.hero.title": "Organiza um evento <em>para a tua comunidade.</em>",
  "host.hero.lead":
    "Não precisas de orçamento para um espaço, de uma comissão, nem de um plano. Precisas de uma data, de algumas cadeiras e de um bom motivo para juntar pessoas. Este guia ajuda-te com o resto.",
  "host.outro.title": "Os melhores eventos são os <em>que acontecem.</em>",
  "host.outro.sub": "Começa com pouco, começa já. A comunidade está aqui.",
  "host.createGatheringCta": "Cria o teu evento",

  // HostSteps.tsx — step 1
  "host.step1.title": "Decide que tipo de <em>evento</em> queres",
  "host.step1.body":
    "O formato molda tudo o resto. Um jantar para oito pessoas é um projeto completamente diferente de uma oficina para trinta. Começa pelo que fazes bem e pelo que consegues gerir sem ajuda.",
  "host.step1.tip.head": "Começa com menos gente do que imaginas",
  "host.step1.tip.body":
    "Qualquer pessoa com experiência a organizar eventos te dirá o mesmo: o teu primeiro evento deve ter metade do tamanho que imaginas. Seis pessoas chegam perfeitamente. Acerta o formato e depois cresce.",

  // HostSteps.tsx — step 2
  "host.step2.title": "Encontra o <em>espaço certo</em>",
  "host.step2.body":
    "A tua casa costuma ser a melhor opção para eventos pequenos. É gratuita, flexível e mostra que se trata de um evento da comunidade. Para eventos maiores, a rede tem acesso a vários espaços parceiros pela cidade.",
  "host.step2.list.small":
    "<b>Até 12 pessoas:</b> casa ou atelier é ideal. Pergunta no quadro se precisas de uma cozinha ou de um projetor que não tens.",
  "host.step2.list.medium":
    "<b>De 12 a 30 pessoas:</b> espaços parceiros na Mouraria, no Príncipe Real e em Marvila. Publica no quadro a pedir sugestões.",
  "host.step2.list.large":
    "<b>Mais de 30:</b> fala primeiro connosco. Podemos ajudar-te a encontrar espaços e talvez coorganizar contigo.",
  "host.step2.tip.head": "Publica no quadro",
  "host.step2.tip.body":
    "Se procuras um espaço, publica um Pedido. Há sempre pessoas a oferecer os seus ateliers, cozinhas e terraços para eventos da comunidade.",

  // HostSteps.tsx — step 3
  "host.step3.title": "Convida pessoas <em>com intenção</em>",
  "host.step3.body":
    'Os eventos resultam quando a escolha de quem vem é cuidada, seja qual for o tamanho. Pensa em quem convidas e porquê: pergunta-te "quem ganha alguma coisa por estar aqui com estas pessoas" e deixa de lado "a quem devo um convite".',
  "host.step3.list.clear":
    "Explica claramente o que é o evento, quanto tempo dura, e o que as pessoas devem trazer ou esperar.",
  "host.step3.list.location":
    "Partilha a localização só com quem confirmou presença, mantendo-a fora do anúncio público.",
  "host.step3.list.cap":
    "Define um limite realista e respeita-o. Recusar pessoas está bem. Superlotar não está.",

  // HostSteps.tsx — step 4
  "host.step4.title": "No <em>dia</em>",
  "host.step4.body":
    "O que mais importa é o ambiente quando as pessoas chegam, mais do que a logística. Os primeiros dez minutos determinam se a pessoa sente que pertence ali ou que entrou no sítio errado.",
  "host.step4.list.greet":
    "Recebe as pessoas à porta. Apresenta-as umas às outras pelo nome e com um motivo.",
  "host.step4.list.activity":
    "Tem algo para as pessoas fazerem ou terem nas mãos nos primeiros cinco minutos.",
  "host.step4.list.dontManage":
    "Não tentes controlar demasiado a conversa. Dá o pontapé de saída e deixa as pessoas falarem.",
  "host.step4.tip.head": "Sobre segurança nos eventos",
  "host.step4.tip.body":
    "Se estás a organizar em tua casa, tens o direito de pedir a qualquer pessoa que saia, a qualquer momento, por qualquer motivo. Aplica-se o Código de Cuidado da QueerPulse.",

  // HostSteps.tsx — step 5
  "host.step5.title": "Depois de <em>terminar</em>",
  "host.step5.body1":
    "Escreve uma nota breve no anúncio do evento: o que aconteceu, como correu. Isto ajuda quem não pôde ir e dá a quem organizar no futuro uma ideia do que funciona.",
  "host.step5.body2":
    "Se queres torná-lo recorrente, publica-o no quadro de eventos da QueerPulse. Ajudamos-te a encontrar participantes e a construir o tipo de evento de confiança que se torna uma referência no calendário da comunidade.",
  "host.step5.cta": "Conta-nos como correu",

  // HostSidebar.tsx
  "host.sidebar.readyTitle": "Tudo pronto para publicar o teu evento?",
  "host.sidebar.readyBody":
    "Assim que tiveres uma data, um formato e uma ideia de quem vais convidar, podes publicá-lo na página de eventos da QueerPulse.",
  "host.sidebar.spacesTitle": "Espaços parceiros",
  "host.sidebar.spacesBody":
    "Espaços que já receberam eventos da QueerPulse e estão disponíveis para receber mais.",
  "host.sidebar.capacity": "até {max}",

  // ── Add a month of events (addMonth/) ──────────────────────────────────────
  // /create-gathering/month: vários eventos com data copiados de um evento de
  // origem. `error.*` nomeia cada EventBatchFailureReason
  // (eventBatchErrors.ts).
  "addMonth.entry.cta": "Adicionar um mês de eventos",
  "addMonth.entry.fromEventCta": "Adicionar um mês a partir deste evento",
  "addMonth.page.eyebrow": "Organizar",
  "addMonth.page.title": "Adicionar um mês de eventos",
  "addMonth.page.lede":
    "Define os detalhes partilhados uma vez e depois dá a cada data o seu título, descrição e foto.",
  "addMonth.noAccess.backToHost": "Voltar ao guia para organizar",
  "addMonth.draft.title": "Continuar o teu mês onde o deixaste?",
  "addMonth.draft.label_one": "{count} data",
  "addMonth.draft.label_other": "{count} datas",
  "addMonth.template.heading": "Começa a partir de um evento",
  "addMonth.template.lede":
    "Escolhe um dos teus eventos. Cada data copia os detalhes dele.",
  "addMonth.template.online": "Online",
  "addMonth.template.changeTemplate": "Usar outro evento",
  "addMonth.template.loadMore": "Mostrar mais eventos",
  "addMonth.template.loadingMore": "A carregar mais eventos",
  "addMonth.template.loadingList": "A carregar os teus eventos",
  "addMonth.template.loadFailed":
    "Não conseguimos carregar os teus eventos. Verifica a ligação e tenta outra vez.",
  "addMonth.template.retry": "Tentar outra vez",
  "addMonth.template.loading": "A carregar os detalhes do evento",
  "addMonth.template.empty.title": "Ainda não tens eventos de onde partir",
  "addMonth.template.empty.body":
    "Cria o teu primeiro evento e depois volta para adicionar um mês a partir dele.",
  "addMonth.template.empty.cta": "Criar um evento",
  "addMonth.template.summary.heading": "Todas as datas partilham",
  "addMonth.template.summary.edit": "Editar local e preço",
  "addMonth.template.summary.doneEditing": "Terminar edição",
  "addMonth.template.summary.row.format": "Formato",
  "addMonth.template.summary.row.place": "Local",
  "addMonth.template.summary.row.times": "Hora",
  "addMonth.template.summary.row.cost": "Preço",
  "addMonth.template.summary.row.payment": "Como se paga",
  "addMonth.template.summary.row.rsvpCutoff": "As inscrições fecham",
  "addMonth.template.summary.row.capacity": "Capacidade",
  "addMonth.template.summary.row.visibility": "Quem pode ver",
  "addMonth.template.summary.row.community": "Comunidade",
  "addMonth.template.summary.row.runBy": "Dinamizado por",
  "addMonth.template.summary.row.careNotes": "Notas de cuidado",
  "addMonth.template.summary.row.houseRules": "Regras da casa",
  "addMonth.template.summary.row.accessibility": "Acessibilidade",
  "addMonth.template.summary.noLimit": "Sem limite",
  "addMonth.template.summary.none": "Sem informação",
  "addMonth.template.summary.times": "{start} às {end}",
  "addMonth.template.summary.timesNoEnd": "A partir das {start}",
  "addMonth.template.summary.timesPointer": "Define-se nas datas abaixo",
  "addMonth.template.summary.accessibilityAnswered":
    "{answered} de {total} perguntas respondidas",
  "addMonth.template.summary.editElsewhere":
    "Para mudar mais alguma coisa, edita primeiro {title}, ou edita cada evento depois de publicar.",
  "addMonth.template.summary.editElsewhereUnnamed":
    "Para mudar mais alguma coisa, edita primeiro o evento de origem, ou edita cada evento depois de publicar.",
  "addMonth.template.summary.notCopied":
    "Pessoas coanfitriãs, comunidades convidadas, quizzes e Vamos juntes definem-se em cada evento depois de publicar.",
  "addMonth.template.notice.runBy.notManager":
    "Estes eventos não vão ser dinamizados por {name}, porque não geres esse negócio.",
  "addMonth.template.notice.runBy.notManagerUnnamed":
    "Estes eventos não vão ser dinamizados pelo negócio do evento de origem, porque não o geres.",
  "addMonth.template.notice.runBy.unavailable":
    "Estes eventos não vão ser dinamizados por {name}, porque já não está ativo no diretório.",
  "addMonth.template.notice.runBy.unavailableUnnamed":
    "Estes eventos não vão ser dinamizados pelo negócio do evento de origem, porque já não está ativo no diretório.",
  "addMonth.template.notice.community.notModerator":
    "Estes eventos não vão ser publicados em {name}, porque não fazes parte da moderação.",
  "addMonth.template.notice.community.notModeratorUnnamed":
    "Estes eventos não vão ser publicados na comunidade do evento de origem, porque não fazes parte da moderação.",
  "addMonth.template.notice.community.unavailable":
    "Estes eventos não vão ser publicados em {name}, porque essa comunidade já não está ativa.",
  "addMonth.template.notice.community.unavailableUnnamed":
    "Estes eventos não vão ser publicados na comunidade do evento de origem, porque essa comunidade já não está ativa.",
  "addMonth.template.notice.venueLink":
    "{venue} saiu do diretório, por isso estes eventos mostram o nome do local sem ligação ao diretório.",
  "addMonth.template.notice.venueLinkUnnamed":
    "O local do evento de origem saiu do diretório, por isso estes eventos mostram o nome do local sem ligação ao diretório.",
  "addMonth.edit.placeHeading": "Local",
  "addMonth.edit.costHeading": "Preço",
  "addMonth.edit.resetToTemplate": "Usar o local e o preço do evento de origem",
  "addMonth.dates.heading": "Escolhe as datas",
  "addMonth.dates.lede":
    "Toca em cada data em que queres um evento. Também podes passar para o mês seguinte.",
  "addMonth.calendar.previousMonth": "Mês anterior",
  "addMonth.calendar.nextMonth": "Mês seguinte",
  "addMonth.calendar.count_one": "{count} data escolhida",
  "addMonth.calendar.count_other": "{count} datas escolhidas",
  "addMonth.calendar.cap": "Podes adicionar até {limit} datas de cada vez.",
  "addMonth.calendar.windowHint":
    "Podes escolher datas de hoje até {lastDate}.",
  "addMonth.times.heading": "Hora para todas as datas",
  "addMonth.times.startLabel": "Começa às",
  "addMonth.times.endLabel": "Termina às",
  "addMonth.times.endsNextDay": "Termina no dia seguinte",
  "addMonth.times.zoneNote":
    "As horas estão em {timezone}, o fuso horário do evento de origem.",
  "addMonth.cover.heading": "Foto de capa para todas as datas",
  "addMonth.cover.fromTemplate": "A capa de {title}",
  "addMonth.cover.none":
    "{title} não tem capa, por isso as datas sem foto própria são publicadas sem capa.",
  "addMonth.cover.replace": "Substituir a capa partilhada",
  "addMonth.cover.useTemplate": "Usar a capa do evento de origem",
  "addMonth.cover.added": "Foto adicionada",
  "addMonth.rows.heading": "Um evento por data",
  "addMonth.rows.empty":
    "Escolhe datas no calendário e aparece aqui um cartão para cada uma.",
  "addMonth.row.cardLabel": "Evento a {date}",
  "addMonth.row.titleLabel": "Título",
  "addMonth.row.descriptionLabel": "Descrição",
  "addMonth.row.sameAsTemplate": "Igual ao evento de origem",
  "addMonth.row.titleMissing": "Adiciona um título para esta data.",
  "addMonth.row.descriptionMissing": "Adiciona uma descrição para esta data.",
  "addMonth.row.startPassed":
    "Esta hora de início já passou. Escolhe uma hora mais tarde.",
  "addMonth.row.photo.shared": "Capa partilhada",
  "addMonth.row.photo.useDifferent": "Usar outra foto",
  "addMonth.row.photo.closePicker": "Fechar o seletor de fotos",
  "addMonth.row.photo.change": "Mudar a foto",
  "addMonth.row.photo.useShared": "Usar a capa partilhada",
  "addMonth.row.photo.added": "Foto adicionada",
  "addMonth.row.time.shared": "{start} às {end}",
  "addMonth.row.time.sharedNoEnd": "A partir das {start}",
  "addMonth.row.time.nextDay": "termina no dia seguinte",
  "addMonth.row.time.change": "Mudar a hora desta data",
  "addMonth.row.time.useShared": "Usar a hora partilhada",
  "addMonth.row.time.startLabel": "Começa às",
  "addMonth.row.time.endLabel": "Termina às",
  "addMonth.row.remove": "Remover esta data",
  "addMonth.publish.heading": "Publicar",
  "addMonth.publish.button_one": "Publicar {count} evento",
  "addMonth.publish.button_other": "Publicar {count} eventos",
  "addMonth.publish.publishing_one": "A publicar {count} evento",
  "addMonth.publish.publishing_other": "A publicar {count} eventos",
  "addMonth.publish.allTogether":
    "Todas as datas são publicadas ao mesmo tempo. Se uma falhar, nenhuma é publicada.",
  "addMonth.publish.pledges.codeOfCare":
    "Estes eventos seguem o Código de Cuidado da QueerPulse.",
  "addMonth.publish.pledges.accessibility":
    "As respostas de acessibilidade destes eventos são exatas, tanto quanto sei.",
  "addMonth.publish.block.noTemplate":
    "Escolhe primeiro um evento de onde partir.",
  "addMonth.publish.block.templateLoading":
    "O evento de origem ainda está a carregar. Publica quando os detalhes aparecerem.",
  "addMonth.publish.block.noDates":
    "Escolhe pelo menos uma data no calendário.",
  "addMonth.publish.block.sharedInvalid":
    "Corrige primeiro os detalhes do local ou do preço.",
  "addMonth.publish.block.rowsInvalid_one":
    "{count} data precisa de uma alteração antes de publicar.",
  "addMonth.publish.block.rowsInvalid_other":
    "{count} datas precisam de uma alteração antes de publicar.",
  "addMonth.publish.block.pledgesOpen":
    "Marca os dois compromissos para publicar.",
  "addMonth.results.title_one": "{count} evento <em>publicado</em>",
  "addMonth.results.title_other": "{count} eventos <em>publicados</em>",
  "addMonth.results.lede":
    "Cada um é agora um evento independente. Edita, cancela ou elimina qualquer um deles na respetiva página.",
  "addMonth.results.goToEvents": "Ir para os teus eventos",
  "addMonth.results.addAnother": "Adicionar outro mês",
  "addMonth.results.titleUnlisted": "O teu mês está <em>publicado</em>",
  "addMonth.results.unlistedLede":
    "Cada data é agora um evento independente. Encontra-os todos na página dos teus eventos.",
  "addMonth.failure.title": "Nada foi publicado",
  "addMonth.failure.markedRow": "Marcámos a data que precisa de uma alteração.",
  "addMonth.failure.titleUnconfirmed": "Não conseguimos confirmar o teu mês",
  "addMonth.toast.published_one": "{count} evento publicado",
  "addMonth.toast.published_other": "{count} eventos publicados",
  "addMonth.error.noAccess":
    "Estamos a testar a opção de adicionar um mês de eventos e ativamo-la pessoa a pessoa. Pede à nossa equipa para a ativar para ti.",
  "addMonth.error.templateNotFound":
    "O evento de onde partiste já não pode ser usado. Pode ter sido cancelado ou retirado, ou já não o organizas nem coorganizas. Escolhe outro evento.",
  "addMonth.error.communityOnly":
    "O evento de onde partiste é só para quem faz parte de {communityName}, e só a moderação dessa comunidade pode publicar eventos lá. Escolhe outro evento.",
  "addMonth.error.communityOnlyUnnamed":
    "O evento de origem é só para quem faz parte de uma comunidade onde já não podes publicar, por isso estes eventos não podem ser publicados.",
  "addMonth.error.tooManyDates":
    "Podes adicionar até {limit} datas de cada vez. Remove algumas datas e publica outra vez.",
  "addMonth.error.duplicateDate":
    "{date} aparece duas vezes. Cada data tem um só evento.",
  "addMonth.error.dateInPast":
    "A hora de início de {date} já passou. Escolhe uma hora mais tarde ou remove essa data.",
  "addMonth.error.dateTooFar":
    "{date} fica a mais de 12 meses. A última data que podes adicionar é {lastDate}.",
  "addMonth.error.rowInvalid":
    "As horas de {date} não batem certo: o fim tem de ser depois do início.",
  "addMonth.error.venueNotFound":
    "O local que escolheste já não está no diretório. Escolhe outro local ou escreve o nome.",
  "addMonth.error.restricted":
    "A tua conta está restrita neste momento, por isso não podes publicar eventos. As tuas notificações explicam porquê.",
  "addMonth.error.membershipInactive":
    "A tua adesão não está ativa neste momento, por isso não podes publicar eventos.",
  "addMonth.error.coverNotYours":
    "Uma das fotos foi carregada por outra pessoa, por isso nada foi publicado. Carrega tu essa foto e publica outra vez.",
  "addMonth.error.rateLimited":
    "Publicaste vários meses em pouco tempo. Espera uns minutos e publica outra vez.",
  "addMonth.error.invalid":
    "Há algo na página que não passou nas nossas verificações, provavelmente os links do local ou do pagamento, um título ou uma descrição. Revê isso e publica outra vez.",
  "addMonth.error.signedOut":
    "A tua sessão terminou. Inicia sessão outra vez e publica. As tuas datas estão guardadas neste dispositivo.",
  "addMonth.error.offline":
    "Estás offline, por isso este mês pode não ter chegado até nós. Quando tiveres ligação, vê os teus eventos antes de publicar outra vez.",
  "addMonth.error.unreachable":
    "Não conseguimos chegar à QueerPulse, por isso este mês pode ou não estar publicado. Vê os teus eventos antes de publicar outra vez.",
  "addMonth.error.server":
    "O nosso servidor teve um problema, por isso este mês pode ou não estar publicado. Vê os teus eventos antes de publicar outra vez.",
  "addMonth.error.refused":
    "O servidor recusou este pedido (erro {status}). As tuas datas estão guardadas neste dispositivo.",
  "addMonth.error.timedOut":
    "Não tivemos resposta a tempo, por isso este mês pode já estar publicado. Vê os teus eventos antes de publicar outra vez.",
  "addMonth.error.unreadableAnswer":
    "O servidor respondeu, mas não conseguimos ler a resposta, por isso este mês pode já estar publicado. Vê os teus eventos antes de publicar outra vez.",
  "addMonth.error.read.offline":
    "Não conseguimos carregar o evento de origem porque estás sem ligação. Verifica a tua ligação e tenta outra vez.",
  "addMonth.error.read.unreachable":
    "Não conseguimos carregar o evento de origem porque não foi possível chegar à QueerPulse. Tenta outra vez.",
  "addMonth.error.read.server":
    "Não conseguimos carregar o evento de origem porque o nosso servidor teve um problema. Tenta outra vez.",
  "addMonth.error.read.signedOut":
    "A tua sessão terminou, por isso não conseguimos carregar o evento de origem. Inicia sessão outra vez para continuar.",
  "addMonth.error.read.rateLimited":
    "Não conseguimos carregar o evento de origem porque houve demasiados pedidos em pouco tempo. Espera uns minutos e tenta outra vez.",
  "addMonth.error.read.refused":
    "O servidor recusou carregar o evento de origem (erro {status}). Tenta outra vez ou escolhe outro evento.",
  "addMonth.error.read.timedOut":
    "O evento de origem demorou demasiado a carregar. Tenta outra vez.",
  "addMonth.error.plain.duplicateDate":
    "Uma das datas aparece duas vezes. Cada data tem um só evento.",
  "addMonth.error.plain.dateInPast":
    "A hora de início de uma das datas já passou. Escolhe uma hora mais tarde ou remove essa data.",
  "addMonth.error.plain.dateTooFar":
    "Uma das datas fica a mais de 12 meses. Escolhe datas dentro dos próximos 12 meses.",
  "addMonth.error.plain.rowInvalid":
    "As horas de uma das datas não batem certo: o fim tem de ser depois do início.",
  "addMonth.error.tooLarge":
    "Este mês tem texto a mais para publicar de uma vez. Encurta algumas descrições, ou publica algumas datas agora e as restantes depois.",

  // ── Host dashboard, manage, cohosts, QR, album ────────────────────────────

  // ── Manage page header (ManageGatheringPage) ────────────────────────────────
  "manage.eyebrow": "A organizar",
  "manage.status.approvedDaysToGo_one": "Aprovado · falta {count} dia",
  "manage.status.approvedDaysToGo_other": "Aprovado · faltam {count} dias",
  "manage.actions.editDetails": "Editar detalhes",
  "manage.actions.messageAttendees": "Enviar mensagem a quem vai",
  "manage.actions.openCheckin": "Abrir check-in",
  "manage.linkCopiedToast": "Link copiado!",
  "manage.linkCopyFailedToast":
    "Não conseguimos aceder à área de transferência. Copia o link a partir do cartão de partilha.",

  // ── Páginas protótipo: coming-soon em modo live (só demo, sem convívio real) ──
  "prototypeComingSoon.browseCta": "Explorar eventos",

  // ── Manage: overview tab ─────────────────────────────────────────────────────
  "manage.overview.stat.going": "Vão",
  "manage.overview.stat.waitlist": "Lista de espera",
  "manage.overview.stat.spotsLeft": "Vagas livres",
  "manage.overview.statsLoadError":
    "Não conseguimos carregar o número de convidados deste evento",
  "manage.details.date": "Data",
  "manage.details.time": "Hora",
  "manage.details.venue": "Local",
  "manage.details.runBy": "Dinamizado por",
  "manage.details.runByNone": "Nenhum negócio",
  "manage.details.capacity": "Capacidade",
  "manage.details.capacityValue_one": "{count} pessoa",
  "manage.details.capacityValue_other": "{count} pessoas",
  "manage.details.capacityUnlimited": "Sem limite",
  "manage.overview.editCta": "Editar",
  "manage.overview.descriptionLabel": "Descrição",
  "manage.overview.editAria": "Editar {label}",
  "manage.overview.savedToast": "Guardado. Já está visível na página.",
  "manage.overview.lastEdited": "Última edição {time}",

  // ── Manage: attendees tab ────────────────────────────────────────────────────
  "manage.attendees.searchPlaceholder": "Pesquisar pessoas…",
  "manage.attendees.exportCta": "Exportar lista",
  "manage.attendees.exportedToast": "CSV exportado",
  "manage.attendees.inviteCta": "Convidar pessoas",
  "manage.attendees.goingHeading_one": "Vão ({count})",
  "manage.attendees.goingHeading_other": "Vão ({count})",
  "manage.attendees.waitlistHeading_one": "Lista de espera ({count})",
  "manage.attendees.waitlistHeading_other": "Lista de espera ({count})",
  "manage.attendees.loadMoreCta": "Carregar mais",
  "manage.attendees.loadingMore": "A carregar…",
  "manage.attendees.removeAria":
    "Remover {name} da lista de pessoas convidadas",
  "manage.attendees.hostTag": "Organização",
  "manage.attendees.removeCta": "Remover",
  "manage.attendees.removedToast": "Já não está na lista de pessoas convidadas",
  "manage.attendees.promoteAria":
    "Passar {name} para a lista de pessoas convidadas",
  "manage.attendees.promoteCta": "Promover",
  "manage.attendees.promotedToast":
    "{name} entrou na lista de pessoas convidadas",
  "manage.attendees.actionErrorToast":
    "Não conseguimos fazer isso. Tenta outra vez.",
  "manage.attendees.invitedBy": "Convite de {name}",

  // ── Manage: requests (pessoas a pedir para trazer uma conexão) ──────────────
  "manage.requests.heading": "Pedidos",
  "manage.requests.sub":
    "Há pessoas que vêm a este evento e pediram para trazer uma conexão. A conexão só é avisada se aprovares.",
  "manage.requests.tabBadge_one": "{count} pedido por rever",
  "manage.requests.tabBadge_other": "{count} pedidos por rever",
  "manage.requests.row": "<b>{inviter}</b> quer trazer <b>{invitee}</b>",
  "manage.requests.approveCta": "Aprovar pedido",
  "manage.requests.declineCta": "Recusar pedido",
  "manage.requests.approvedToast": "Aprovado. Enviámos o convite a {name}.",
  "manage.requests.declinedToast": "Pedido recusado",
  "manage.requests.errorToast": "Não conseguimos guardar. Tenta outra vez.",

  // ── Manage: messages tab ─────────────────────────────────────────────────────
  "manage.messages.composerLabel_one":
    "Enviar mensagem a todas as pessoas ({count} vai)",
  "manage.messages.composerLabel_other":
    "Enviar mensagem a todas as pessoas ({count} vão)",
  "manage.writeUpdatePlaceholder":
    "Escreve uma novidade para as pessoas convidadas…",
  "manage.messages.sentHint_one": "Enviado a {count} pessoa confirmada.",
  "manage.messages.sentHint_other": "Enviado a {count} pessoas confirmadas.",
  "manage.messages.sendCta": "Enviar novidade",
  "manage.messages.previousHeading": "Mensagens anteriores",
  "manage.messages.emptyTitle": "Ainda não enviaste mensagens",
  "manage.messages.emptyDescription":
    "Quando enviares uma novidade, aparece aqui. Um olá rápido ou uma nota sobre o que esperar ajuda as pessoas convidadas a sentirem-se prontas.",
  "manage.messages.justNow": "agora mesmo",
  "manage.messages.openedOf": "{opened} / {total} abriram",
  "manage.messages.sentToast_one": "Novidade enviada a {count} pessoa",
  "manage.messages.sentToast_other": "Novidade enviada a {count} pessoas",

  // ── Manage: settings tab ─────────────────────────────────────────────────────
  "manage.settings.optionsHeading": "Opções do evento",
  "manage.settings.allowWaitlist.title": "Permitir lista de espera",
  "manage.settings.allowWaitlist.desc":
    "As pessoas podem entrar numa lista de espera se o evento estiver cheio",
  "manage.settings.showAttendeeCount.title":
    "Mostrar publicamente quantas pessoas vão",
  "manage.settings.showAttendeeCount.desc":
    "Quem visita vê quantas pessoas vão",
  "manage.settings.dangerZoneHeading": "Zona de risco",
  "manage.settings.cancelLabel": "Cancelar este evento",
  "manage.settings.cancelText":
    "Todas as pessoas inscritas recebem um aviso e as inscrições são libertadas. Não dá para desfazer. Enviamos automaticamente uma mensagem de cancelamento.",
  "manage.settings.cancelCta": "Cancelar evento",
  "manage.settings.deleteLabel": "Eliminar este evento",
  "manage.settings.deleteText":
    "Elimina de vez o evento, com as inscrições, as fotografias e os comunicados. Não enviamos nenhum aviso. Se já há pessoas inscritas, cancela-o primeiro para que fiquem a saber.",
  "manage.settings.deleteCta": "Eliminar evento",

  // ── Manage: sidebar ───────────────────────────────────────────────────────────
  "manage.sidebar.coverAlt": "Foto de capa de {title}",
  "manage.sidebar.coverPhotoLine1": "Foto de capa",
  "manage.sidebar.coverPhotoLine2": "do evento",
  "manage.sidebar.copyCta": "Copiar",
  "manage.sidebar.viewListingCta": "Ver página pública",
  "manage.sidebar.supportText":
    "Precisas de ajuda com o teu evento? <a>Envia uma mensagem à equipa da QueerPulse</a>",

  // ── Manage: tab bar ────────────────────────────────────────────────────────────
  "manage.tabs.overview": "Visão geral",
  "manage.tabs.attendees": "Pessoas",
  "manage.tabs.messages": "Mensagens",
  "manage.tabs.settings": "Definições",
  "manage.tabs.checkin": "Check-in",

  // ── Manage: shared modal chrome ───────────────────────────────────────────────
  "manage.cancelCta": "Cancelar",

  // ── Manage: edit-details modal ────────────────────────────────────────────────
  "manage.editModal.title": "Atualiza o teu evento",
  "manage.editModal.sub":
    "As alterações ficam logo visíveis na página pública. Quem vai recebe um aviso quando mudas a hora de início ou o local.",
  "manage.editModal.section.gathering": "O evento",
  "manage.editModal.section.whenWhere": "Quando e onde",
  "manage.editModal.section.audience": "Para quem é",
  "manage.editModal.section.care": "Cuidar de quem vem",
  "manage.editModal.section.rsvp": "Confirmações",
  "manage.editModal.fieldTitle": "Título",
  "manage.editModal.fieldDateTime": "Data e hora",
  "manage.editModal.fieldEndAt": "Fim (opcional)",
  "manage.editModal.endSummary": "Decorre {date} · {time}",
  "manage.editModal.endBeforeStartError":
    "O fim tem de vir depois do início. Antecipa o início, adia o fim ou apaga a hora de fim.",
  "manage.editModal.endSpanError":
    "Um evento pode durar até {days} dias. Aproxima o fim do início.",
  "manage.editModal.capacityLowerHint":
    "Quem já vai mantém o lugar. As novas confirmações param neste número.",
  "manage.editModal.capacityRangeError":
    "Escolhe um número entre {min} e {max}, ou limpa o campo para não haver limite.",
  "manage.editModal.fieldLocation": "Local",
  "manage.editModal.fieldDescription": "Descrição",
  "manage.editModal.saveCta": "Guardar alterações",
  "manage.editModal.successTitle": "Detalhes <em>atualizados.</em>",
  "manage.editModal.successSub":
    "As tuas alterações a <b>{title}</b> já estão visíveis na página. Quem já confirmou presença vai ver a atualização da próxima vez que abrir o evento.",
  "manage.editModal.successMeta_one":
    "Guardado agora mesmo · {count} pessoa avisada",
  "manage.editModal.successMeta_other":
    "Guardado agora mesmo · {count} pessoas avisadas",
  "manage.editModal.successMetaSaved": "Guardado agora mesmo",
  "manage.editModal.notifiedToast_one": "Guardado · {count} pessoa avisada",
  "manage.editModal.notifiedToast_other": "Guardado · {count} pessoas avisadas",
  "manage.editModal.navLabel": "Secções",
  "manage.editModal.sectionHint.gathering":
    "O que as pessoas veem primeiro na página do evento e no cartão.",
  "manage.editModal.sectionHint.whenWhere":
    "Quem vai recebe um aviso quando mudas a hora de início ou o local.",
  "manage.editModal.sectionHint.audience":
    "Quem o pode encontrar e quantas pessoas podem ir.",
  "manage.editModal.sectionHint.care":
    "Ajuda as pessoas a saber o que esperar antes de chegarem.",
  "manage.editModal.sectionHint.rsvp":
    "Quando fecham as confirmações e o que perguntas a quem diz que vai.",
  "manage.editModal.sectionEdited": "Alterada",
  "manage.editModal.sectionNeedsFix": "Precisa de correção",
  "manage.editModal.resetSection": "Desfazer alterações da secção",
  "manage.editModal.status.clean": "Ainda sem alterações",
  "manage.editModal.status.changed_one": "{count} secção alterada",
  "manage.editModal.status.changed_other": "{count} secções alteradas",
  "manage.editModal.status.notify": "Quem vai recebe um aviso",
  "manage.editModal.status.blocked": "Corrige um campo para guardar",
  "manage.editModal.titleRequiredError": "Dá um título ao evento",
  "manage.editModal.startRequiredError": "Escolhe quando começa",
  "manage.editModal.locationRequiredError": "Diz onde acontece",
  "manage.editModal.otherFormatRequiredError":
    "Escreve umas palavras sobre o teu formato",
  "manage.editModal.status.showField": "Mostrar o campo",
  "manage.editModal.discard.title": "Descartar as tuas alterações?",
  "manage.editModal.discard.body_one":
    "Alteraste {count} secção. Se fechares agora, perdes essas alterações.",
  "manage.editModal.discard.body_other":
    "Alteraste {count} secções. Se fechares agora, perdes essas alterações.",
  "manage.editModal.discard.keepCta": "Continuar a editar",
  "manage.editModal.discard.discardCta": "Descartar alterações",
  "manage.editModal.themesPicked": "{count} de {max} escolhidos",
  "manage.editModal.preview.label": "No teu cartão",

  // ── Manage: pedido de âmbito this-vs-future para séries (MSG-10) ───────────
  "manage.seriesScope.eyebrow": "Evento recorrente",
  "manage.seriesScope.edit.title": "Aplicar esta <em>alteração</em> a…",
  "manage.seriesScope.edit.sub":
    "Este evento repete-se. Escolhe se a alteração vale só para esta data ou para todas as que ainda faltam. Cada data futura passa a ter o título, a descrição, o público, o formato, os cuidados e as definições de confirmação desta data, que substituem o que tinha antes. O local, a capa, o preço, a capacidade e a comunidade só mudam se os alteraste aqui.",
  "manage.seriesScope.editField.sub":
    "Este evento repete-se. Escolhe se esta alteração vale só para esta data ou para todas as que ainda faltam.",
  "manage.seriesScope.edit.thisCta": "Só a esta data",
  "manage.seriesScope.edit.futureCta": "A esta e a todas as datas futuras",
  "manage.seriesScope.cancel.title": "Cancelar <em>que datas?</em>",
  "manage.seriesScope.cancel.sub":
    "Este evento repete-se. Escolhe se queres cancelar só esta data ou a série inteira.",
  "manage.seriesScope.cancel.thisCta": "Só esta data",
  "manage.seriesScope.cancel.futureCta": "Esta e todas as datas futuras",

  // ── Manage: message-attendees modal ───────────────────────────────────────────
  "manage.messageModal.eyebrow": "Enviar mensagem",
  "manage.messageModal.title": "Escreve às pessoas convidadas",
  "manage.messageModal.sub":
    "Chega a todas as pessoas que confirmaram presença neste evento. Mantém a mensagem curta: uma nota sobre o local, uma mudança de horário, ou apenas um olá caloroso.",
  "manage.messageModal.bodyLabel": "Mensagem",
  "manage.messageModal.sendCta_one": "Enviar a {count} pessoa",
  "manage.messageModal.sendCta_other": "Enviar a {count} pessoas",
  "manage.messageModal.sendCtaUncounted": "Enviar a todas as pessoas que vêm",
  "manage.messageModal.successTitle": "Mensagem <em>enviada.</em>",
  "manage.messageModal.successSub_one":
    '"{subject}" chegou a <b>{count} pessoa confirmada</b>. Vão recebê-la nas notificações da QueerPulse.',
  "manage.messageModal.successSub_other":
    '"{subject}" chegou a <b>{count} pessoas confirmadas</b>. Vão recebê-la nas notificações da QueerPulse.',
  "manage.messageModal.successMeta_one": "Enviado agora mesmo · {count} pessoa",
  "manage.messageModal.successMeta_other":
    "Enviado agora mesmo · {count} pessoas",
  "manage.messageModal.successSubUncounted":
    "Chegou a todas as pessoas que vêm. Vão recebê-la nas notificações da QueerPulse.",
  "manage.messageModal.successMetaUncounted": "Enviado agora mesmo",

  // ── Manage: invite-members modal ──────────────────────────────────────────────
  "manage.invite.eyebrow": "Convidar pessoas",
  "manage.invite.title": "Traz as <em>pessoas certas</em>",
  "manage.invite.sub":
    "Escolhe as pessoas que gostavas de ter neste evento. Vão receber um convite caloroso que podem aceitar ou não, sem pressão.",
  "manage.invite.searchLabel": "Pesquisar pessoas para convidar",
  "manage.invite.loadingPeople": "A procurar as pessoas com quem tens conexão.",
  "manage.invite.noConnections":
    "Podes convidar as pessoas com quem tens conexão. Assim que tiveres conexões, aparecem aqui.",
  "manage.invite.allListedInvited":
    "Quem corresponde à pesquisa já vai ou já tem convite.",
  "manage.invite.loadMoreError":
    "Não conseguimos carregar mais das tuas conexões.",
  "manage.invite.noneSelected": "Ainda não escolheste ninguém",
  "manage.invite.selectedCount_one": "Selecionaste <b>{count}</b>",
  "manage.invite.selectedCount_other": "Selecionaste <b>{count}</b>",
  "manage.invite.capWarning": " · esse é o máximo ({max})",
  "manage.invite.sendDefaultCta": "Enviar convites",
  "manage.invite.sendCta_one": "Convidar {count} pessoa",
  "manage.invite.sendCta_other": "Convidar {count} pessoas",
  "manage.invite.sentToast_one": "Convite enviado a {count} pessoa",
  "manage.invite.sentToast_other": "Convite enviado a {count} pessoas",
  "manage.invite.successTitle": "Convites <em>a caminho.</em>",
  "manage.invite.successSub_one":
    "<b>{count} pessoa</b> acabou de receber um convite para este evento, nas notificações da QueerPulse. Vais vê-la aparecer assim que confirmar presença.",
  "manage.invite.successSub_other":
    "<b>{count} pessoas</b> acabaram de receber um convite para este evento, nas notificações da QueerPulse. Vais vê-las aparecer à medida que confirmam presença.",
  "manage.invite.successMeta_one": "Enviado agora mesmo · {count} convite",
  "manage.invite.successMeta_other": "Enviado agora mesmo · {count} convites",

  // ── Manage: single-field editors (GatheringFieldEditor) ──────────────────────
  "manage.fieldEditor.scheduleTitle": "Data e hora",
  "manage.fieldEditor.scheduleSub":
    "Todas as pessoas que confirmaram presença ou foram convidadas são avisadas quando a data ou a hora de início mudam.",
  "manage.fieldEditor.venueSub":
    "Todas as pessoas que confirmaram presença ou foram convidadas são avisadas quando o local muda.",
  "manage.fieldEditor.runBySub": "Escolhe um dos teus negócios, ou nenhum.",
  "manage.fieldEditor.runByReadOnly":
    "{name} dinamiza este evento. Só quem gere esse negócio o pode mudar.",
  "manage.fieldEditor.capacitySub":
    "Define quantas pessoas podem dizer que vão.",
  "manage.fieldEditor.descriptionSub": "Aparece na página pública.",
  "manage.fieldEditor.descriptionLeft_one": "Falta {count} carácter",
  "manage.fieldEditor.descriptionLeft_other": "Faltam {count} caracteres",
  "manage.fieldEditor.capacityUnlimitedHint":
    "Qualquer pessoa pode confirmar presença. Não há limite.",
  "manage.fieldEditor.descriptionCount_one": "{length} carácter",
  "manage.fieldEditor.descriptionCount_other": "{length} caracteres",
  "manage.fieldEditor.saveShortcut": "<kbd>{keys}</kbd> para guardar",

  // ── Venue picker (VenuePicker) — used by the manage venue modal and the
  //    create-gathering wizard's place fields (steps/PlaceFields.tsx) ──────
  "venuePicker.searchPlaceholder": "Pesquisar no diretório local",
  "venuePicker.noResults": "Sem correspondências. Tenta outra pesquisa.",
  "venuePicker.enterManually": "Não encontras? Escreve o nome",
  "venuePicker.searchInstead": "Pesquisar no diretório",
  "venuePicker.freeTextPlaceholder": "Nome do local",
  "venuePicker.fromDirectory": "Do diretório local",
  "venuePicker.change": "Alterar",
  "venuePicker.selectedLabel": "Local escolhido",
  "venuePicker.typedByHand": "Escrito por ti",
  "venuePicker.selectedOption": "Escolhido",
  "venuePicker.useTyped": "Usar “{query}” como local",
  "venuePicker.typeAnyHint":
    "Não aparece? Escreve o nome de qualquer local para o usares tal como está.",
  "venuePicker.noDirectoryMatch":
    "Nada no diretório local corresponde a “{query}”",
  "venuePicker.resultCount_one": "{count} local encontrado",
  "venuePicker.resultCount_other": "{count} locais encontrados",
  "venuePicker.refusedError":
    "Já não dá para associar este local a um evento. Toca em Alterar para escolher outro ou escrever tu o nome.",
  "venuePicker.runByHint":
    "Vais fazer isto como visita guiada ou serviço ao domicílio? Escolhe o teu negócio em “Dinamizado por um dos teus negócios”.",

  // ── Cohosts (CohostManager / AddCohostModal) ─────────────────────
  "cohost.panelTitle": "Pessoas coanfitriãs",
  "cohost.addCta": "Adicionar pessoa coanfitriã",
  "cohost.panelDesc":
    "Uma pessoa coanfitriã pode editar este evento, enviar mensagens às pessoas convidadas e gerir as inscrições. Continuas como a pessoa anfitriã principal. Cancelar o evento e o fundo da pessoa anfitriã ficam contigo.",
  "cohost.emptyState":
    "Ainda não tens pessoas coanfitriãs. Com alguém a coorganizar, a noite não fica toda às tuas costas.",
  "cohost.roleCohost": "Pessoa coanfitriã",
  "cohost.inviteSentToast": "Convite para coorganizar enviado a {name}",
  "cohost.removedToast": "{name} deixou de ser pessoa coanfitriã",
  "cohost.confirmPrompt": "Remover?",
  "cohost.confirmYes": "Sim, remover",
  "cohost.confirmKeep": "Manter",
  "cohost.removeCta": "Remover",
  "cohost.removeAria": "Remover {name} como pessoa coanfitriã",
  "cohost.addModal.eyebrow": "Adicionar pessoa coanfitriã",
  "cohost.addModal.title": "Divide o <em>trabalho</em>",
  "cohost.addModal.sub":
    "Uma pessoa coanfitriã pode editar a página, enviar mensagens às pessoas convidadas e gerir as inscrições contigo. Escolhe alguém em quem confies. Vai receber um pedido para aceitar.",
  "cohost.addModal.searchLabel": "Pesquisar pessoas para a coorganização",
  "cohost.addModal.allListedCohosting":
    "Quem corresponde à pesquisa já está a coorganizar.",
  "cohost.addModal.step2Eyebrow": "Convite para coorganizar",
  "cohost.addModal.step2Title": "Convidar <em>{name}</em>",
  "cohost.addModal.step2Sub":
    "Diz em que gostavas de ter ajuda e quanto tempo é preciso. A pessoa pode aceitar ou recusar, e nada muda até aceitar.",
  "cohost.addModal.roleLabel": "Em que vai ajudar",
  "cohost.addModal.rolePlaceholder": "Escolhe uma função",
  "cohost.addModal.commitmentLabel": "Quanto tempo é preciso",
  "cohost.addModal.commitmentPlaceholder": "Escolhe quanto tempo",
  "cohost.addModal.messageLabel": "Um recado",
  "cohost.addModal.messageHelper":
    "Opcional. Aparece no topo do convite da pessoa.",
  "cohost.addModal.messagePlaceholder":
    "Porque estás a convidar esta pessoa e o que deve saber antes de dizer que sim.",
  "cohost.addModal.replyByLabel": "Responder até",
  "cohost.addModal.replyByHelper":
    "Opcional. A pessoa vê esta data no convite e pode responder antes.",
  "cohost.addModal.sendCta": "Enviar convite",
  "cohost.addModal.backCta": "Escolher outra pessoa",

  // ── Photo album download (DownloadAlbumModal) ──────────────────────────────────
  "album.loading.title": "A preparar o álbum…",
  "album.loading.sub_one":
    "A compactar {count} fotografia e a aplicar desfoque com base no consentimento.",
  "album.loading.sub_other":
    "A compactar {count} fotografias e a aplicar desfoque com base no consentimento.",
  "album.success.title": "Álbum <em>pronto.</em>",
  "album.success.sub_one":
    "Compactámos <b>{count} fotografia</b> no ficheiro <b>album.zip</b> e a transferência já começou. Os rostos ficam desfocados a não ser que a pessoa tenha optado por aparecer com o nome. Isso já vem aplicado na exportação.",
  "album.success.sub_other":
    "Compactámos <b>{count} fotografias</b> no ficheiro <b>album.zip</b> e a transferência já começou. Os rostos ficam desfocados a não ser que a pessoa tenha optado por aparecer com o nome. Isso já vem aplicado na exportação.",
  "album.success.meta_one": "album.zip · {count} fotografia",
  "album.success.meta_other": "album.zip · {count} fotografias",
  "album.success.doneCta": "Concluído",

  // ── Meet the table (MeetTheTable / TableSeat / AttendeeCard) ──────────────
  "table.title": "Conhece a mesa",
  "table.atTableCount_one": "{count} pessoa à mesa",
  "table.atTableCount_other": "{count} pessoas à mesa",
  "table.openCount_one": "{count} lugar livre",
  "table.openCount_other": "{count} lugares livres",
  "table.aboutSeatAria": "Sobre {name}",
  "table.emptySeatLabel": "Livre",
  "table.emptySeatAria": "Lugar livre",
  "table.legend": "Os lugares enchem à medida que mais pessoas reservam.",

  // ── Events Hub (EventsHubPage + hub/*) ────────────────────────────────────
  "hub.tabs.ariaLabel": "Vistas de descoberta",
  "hub.tabs.highlights": "Destaques",
  "hub.tabs.browse": "Explorar",
  "hub.tabs.calendar": "Calendário",
  "hub.hero.rsvp": "Espreita",
  "hub.featured.eyebrow": "A seguir",
  "hub.bucket.now": "A acontecer agora",
  "hub.bucket.tonight": "Hoje à noite",
  "hub.bucket.weekend": "Este fim de semana",
  "hub.bucket.week": "Esta semana",
  "hub.bucket.later": "Em breve",
  "hub.highlights.heading": "Vale a pena aparecer",
  "hub.browse.heading": "Tudo o que há",
  "hub.browse.loadMore": "Mostrar mais",
  "hub.browse.monthCount_one": "{count} evento",
  "hub.browse.monthCount_other": "{count} eventos",
  "hub.browse.searchLabel": "Pesquisar eventos",
  "hub.browse.searchPlaceholder": "Pesquisa por nome ou bairro",
  "hub.browse.noMatch.title": "Nada corresponde a esses filtros.",
  "hub.browse.noMatch.body":
    "Experimenta um intervalo de datas maior, outro bairro, ou qualquer tipo de evento.",
  "hub.highlights.browseAll_one": "Explorar {count} evento",
  "hub.highlights.browseAll_other": "Explorar todos os {count} eventos",
  "hub.browse.searchPlaceholderShort": "Pesquisar eventos",
  "hub.browse.noSearchMatch.title": "Nenhum evento corresponde a “{query}”",
  "hub.browse.noSearchMatch.body":
    "Confirma a ortografia, ou pesquisa por um bairro ou um tipo de evento.",
  "hub.browse.clearSearch": "Limpar pesquisa",
  "hub.browse.clearFilters": "Limpar filtros",
  "hub.browse.filtersSheetTitle": "Refinar eventos",
  "hub.browse.showResults_one": "Mostrar {count} evento",
  "hub.browse.showResults_other": "Mostrar {count} eventos",
  "hub.browse.showResultsLoading": "Mostrar eventos",
  "hub.browse.monthRange": "{from} e {to}",
  "hub.calendar.heading": "O mês de relance",
  "hub.host.title": "Estás a <em>organizar</em> algo?",
  "hub.host.body":
    "Um jantar, uma leitura, um protesto, uma festa: seja o que for que organizes, ajudamos as pessoas a encontrá-lo.",
  "hub.host.cta": "Organizar um evento",
  "hub.ways.heading": "Formas de te juntares",
  "hub.empty.title": "Ainda nada no calendário.",
  "hub.empty.body":
    "Estão sempre a aparecer eventos novos por aqui. Podias organizar o primeiro.",
  "hub.card.cta": "Ver",
  "hub.card.moreThemes": "+{count}",
  "hub.card.runBy": "Dinamizado por {name}",
  "hub.loading": "A ver o que há…",

  // ── Lineup (GatheringLineupEditor, LineupInviteComposerModal,
  // LineupInvitePage, GatheringLineupViewerPanel). O lineup funciona por
  // convite: quem organiza convida, a pessoa aceita ou recusa, e só as linhas
  // aceites aparecem em público. Mais o lembrete pós-convívio de persona
  // (GatheringPerformerNudge).
  "lineup.title": "Lineup",
  "lineup.description":
    "Convida quem vai atuar, organizar ou trabalhar neste evento. Aparecem no lineup quando aceitarem.",
  "lineup.empty": "Ainda ninguém está no lineup.",
  "lineup.inviteCta": "Convidar para o lineup",
  "lineup.roleLabel": "O papel da pessoa",
  "lineup.removeAria": "Remover {name} do lineup",
  "lineup.pickerTitle": "Convidar para o lineup",
  "lineup.pickerSub": "Convida as tuas conexões ou quem vai a este evento.",
  "lineup.pickerSearchPlaceholder": "Pesquisar pessoas",
  "lineup.pickerEmpty":
    "Ninguém com esse nome entre as tuas conexões ou quem vai.",
  "lineup.removedToast": "{name} saiu do lineup",
  "lineup.pickerAllListed":
    "Todas as pessoas que podes convidar já estão no lineup.",
  "lineup.pickerLoadError":
    "Não conseguimos carregar as tuas conexões. Quem vai continua na lista.",
  "lineup.roleStepTitle": "O que vai fazer esta pessoa?",
  "lineup.roleStepBack": "Escolher outra pessoa",
  "lineup.sendCta": "Enviar convite",
  "lineup.sentToast": "Convite enviado a {name}",
  "lineup.status.pending": "Convite enviado",
  "lineup.status.accepted": "Confirmou",
  "lineup.status.declined": "Recusou",
  "lineup.inviteAgain": "Convidar outra vez",
  "lineup.countConfirmed_one": "{count} confirmou",
  "lineup.countConfirmed_other": "{count} confirmaram",
  "lineup.countInvited_one": "{count} convite enviado",
  "lineup.countInvited_other": "{count} convites enviados",
  "lineup.atCapHint":
    "O lineup está cheio ({max}). Remove alguém para convidar mais.",
  "lineup.removeConfirmTitle": "Tirar {name} do lineup?",
  "lineup.removeConfirmBody":
    "Esta pessoa aceitou, por isso deixa de aparecer na página do evento.",
  "lineup.removeConfirmCta": "Remover",
  "lineup.errorToast": "Não conseguimos guardar isso agora. Tenta outra vez.",

  "lineupInvite.eyebrow": "Convite para o lineup",
  "lineupInvite.title": "<em>{host}</em> quer-te no lineup",
  "lineupInvite.titleNoInviter": "Tens um convite para o lineup",
  "lineupInvite.roleLine": "Ficas no lineup como {role}.",
  "lineupInvite.acceptCta": "Entrar no lineup",
  "lineupInvite.declineCta": "Recusar",
  "lineupInvite.acceptedToast": "Estás no lineup",
  "lineupInvite.declinedToast": "Convite recusado",
  "lineupInvite.closedTitle": "Este convite já não está aberto",
  "lineupInvite.acceptedTitle": "Estás neste lineup",
  "lineupInvite.acceptedDescription":
    "A página do evento mostra o lineup completo.",
  "lineupInvite.declinedTitle": "Recusaste este convite",
  "lineupInvite.declinedDescription":
    "Quem organiza pode convidar-te outra vez se os planos mudarem.",
  "lineupInvite.notFoundDescription": "Quem organiza pode tê-lo retirado.",
  "lineupInvite.loadErrorTitle": "Não conseguimos carregar este convite",
  "lineupInvite.loadErrorDescription":
    "Verifica a tua ligação e tenta outra vez daqui a pouco.",
  "lineupInvite.openGathering": "Abrir o evento",
  "lineupInvite.back": "Voltar às notificações",
  "lineupInvite.bannerText": "Tens um convite para o lineup como {role}.",
  "lineupInvite.onLineupText": "Estás no lineup como {role}.",
  "lineupInvite.leaveCta": "Sair do lineup",
  "lineupInvite.leaveConfirmTitle": "Sair do lineup?",
  "lineupInvite.leaveConfirmBody":
    "Deixas de aparecer no lineup deste evento. Quem organiza pode convidar-te outra vez.",
  "lineupInvite.leftToast": "Saíste do lineup",
  "lineupInvite.errorToast": "Não resultou. Tenta outra vez.",

  "performerNudge.body":
    "Atuaste como {name}, {craft}. Queres uma página para isso?",
  "performerNudge.startCta": "Começar",
  "performerNudge.dismissCta": "Agora não",
  // ── LOC-18: quanto custa um convívio (só apresentação, sem pagamentos) ────
  "create.step3.costLabel": "Quanto custa",
  "events.freeTag": "Gratuito",

  // ── LOC-03: a porta ───────────────────────────────────────────────────────
  "door.checkInCta": "Registar entrada",
  "door.checkInAria": "Registar a entrada de {name}",
  "door.arrivedAt": "Chegou às {time}",
  "door.undoCta": "Anular",
  "door.undoAria": "Anular a entrada de {name}",
  "door.undoneToast": "Entrada anulada",
  "door.failedToast": "Não resultou. Tenta outra vez daqui a pouco.",
  "door.checkInRefusedToast":
    "Não conseguimos registar a entrada desta pessoa.",
  "door.checkInWaitlistedToast":
    "Esta pessoa está na lista de espera. Promove-a primeiro e depois regista a entrada.",
  "door.checkInMaybeToast":
    "Esta pessoa respondeu talvez e ainda não tem lugar.",
  "door.checkInNotOnListToast":
    "Esta pessoa não está na lista de pessoas convidadas.",
  "door.undoRefusedToast": "Não conseguimos anular esta entrada.",
  "door.emptyTitle": "Ainda ninguém na lista",
  "door.emptyDescription":
    "À medida que as pessoas confirmam presença aparecem aqui, prontas para registar a entrada.",
  // Ver a nota em EN: substitui o número de chegadas quando o convívio já
  // passou o prazo de conservação das presenças.
  "door.checkInsNotKept": "Entradas já apagadas",
  "door.checkInsNotKeptNote":
    "As entradas já não são guardadas em eventos passados. Apagamo-las 30 dias depois de o evento terminar.",
  // Ver a nota em EN: a mesma ausência, dita onde estavam os filtros de
  // chegada da lista de convidados, com outras palavras.
  // Ver a nota em EN: mostrado quando o servidor recusa um check-in num
  // convívio que já passou a janela de presenças.
  "door.checkInClosedNotice":
    "Este evento já não aceita check-in. Apagámos os registos de chegada quando a janela de check-in terminou, por isso já não é possível adicionar novos.",
  "door.scan.eyebrow": "Registar entrada",
  "door.scan.title": "Ler um cartão de membro",
  "door.scan.viewfinderAria": "Vista da câmara para ler um cartão de membro",
  "door.scan.startingHint": "A ligar a câmara…",
  "door.scan.pointHint": "Coloca o código do cartão dentro do quadro",
  "door.scan.deniedHint":
    "Este navegador não recebeu acesso à câmara. Escreve antes o código do cartão.",
  "door.scan.unsupportedHint":
    "Este navegador não consegue ler códigos pela câmara. Escreve antes o código do cartão.",
  "door.scan.failedHint":
    "A câmara não arrancou. Escreve antes o código do cartão.",
  "door.scan.cardUnreadableHint":
    "Não foi possível ler esse cartão. Procura a pessoa na lista de pessoas convidadas.",
  "door.scan.checkInWaitlistedHint":
    "Esta pessoa está na lista de espera. Promove-a primeiro e depois regista a entrada.",
  "door.scan.checkInMaybeHint":
    "Esta pessoa respondeu talvez e ainda não tem lugar.",
  "door.scan.checkInNotOnListHint":
    "Esta pessoa não está na lista de pessoas convidadas.",
  "door.scan.codeLabel": "Código do cartão",
  "door.scan.codeHelper":
    "Vem em todos os cartões de membro, por baixo do código. Cola-o ou escreve-o, funciona da mesma maneira.",
  "door.scan.codePlaceholder": "Cola ou escreve o código",
  "door.scan.checkInCta": "Registar entrada",
  "door.scan.doneCta": "Pronto",

  // ── Check-in tab (2026-10-07) ─────────────────────────────────────────────
  "checkin.meter.arrived_one": "{count} de {total} chegou",
  "checkin.meter.arrived_other": "{count} de {total} chegaram",
  "checkin.meter.seats_one": "{count} lugar",
  "checkin.meter.seats_other": "{count} lugares",
  "checkin.meter.people_one": "{count} pessoa",
  "checkin.meter.people_other": "{count} pessoas",
  "checkin.meter.guests_one": "+ {count} acompanhante",
  "checkin.meter.guests_other": "+ {count} acompanhantes",
  "checkin.meter.waitlist": "Lista de espera",
  "checkin.meter.progressAria": "Chegadas até agora",
  "checkin.meter.everyoneHere": "Já chegou toda a gente",
  "checkin.state.upcoming": "Começa {date}",
  "checkin.state.startsInHours": "Começa daqui a {hours}h {minutes}m",
  "checkin.state.startsInMinutes_one": "Começa daqui a {count} minuto",
  "checkin.state.startsInMinutes_other": "Começa daqui a {count} minutos",
  "checkin.state.live": "A decorrer",
  "checkin.state.ended": "Terminou",
  "checkin.toolbar.searchLabel": "Pesquisar pessoas convidadas",
  "checkin.toolbar.searchPlaceholder": "Pesquisar pessoas convidadas…",
  "checkin.toolbar.clearSearch": "Limpar pesquisa",
  "checkin.toolbar.scanCta": "Ler cartão",
  "checkin.toolbar.focusCta": "Modo foco",
  "checkin.toolbar.exitFocusCta": "Sair do modo foco",
  "checkin.focus.regionLabel": "Check-in, modo foco",
  "checkin.groups.expected_one": "Ainda por chegar ({count})",
  "checkin.groups.expected_other": "Ainda por chegar ({count})",
  "checkin.groups.arrived_one": "Chegou ({count})",
  "checkin.groups.arrived_other": "Chegaram ({count})",
  "checkin.groups.nobodyLeft": "Já não falta ninguém.",
  "checkin.row.guests_one": "+{count} acompanhante",
  "checkin.row.guests_other": "+{count} acompanhantes",
  "checkin.row.accessNeeds": "Necessidades de acessibilidade",
  "checkin.row.checkedInToast": "{name} fez o check-in",
  "checkin.row.detailsAria": "Ver os detalhes de {name}",
  "checkin.details.eyebrow": "Pessoa convidada",
  "checkin.details.photoAlt": "Foto de perfil de {name}",
  "checkin.details.stillToArrive": "Ainda por chegar",
  "checkin.details.backCta": "Voltar",
  "checkin.details.checkInCta": "Registar entrada",
  "checkin.notOnList.title": 'Ninguém com o nome "{query}" confirmou presença',
  "checkin.notOnList.description":
    "Se a pessoa ainda não confirmou presença, pode fazê-lo agora no próprio telemóvel.",
  "checkin.notOnList.showCodeCta": "Mostrar código para confirmar",
  "checkin.notOnList.codeTitle": "Lê para confirmar",
  "checkin.notOnList.codeLabel": "Código que abre a página deste evento",
  "checkin.scan.welcome": "Boas-vindas, {name}",
  "checkin.scan.repeat": "{name} chegou às {time}",
  "checkin.scan.refusedTitle": "Não dá para fazer check-in",
  "checkin.scan.ready": "A postos para o próximo cartão",
  "checkin.scan.dismiss": "Fechar",
  "checkin.footer.retention":
    "Os dados do evento são apagados 30 dias depois do evento. Os registos de presença nunca são partilhados publicamente.",

  // ── LOC-04: onde é, e quem consegue entrar ────────────────────────────────
  "gathering.where.heading": "Como chegar",
  "gathering.where.placeLabel": "Onde",
  "gathering.where.addressLabel": "Morada",
  "gathering.where.addressMissing":
    "A morada exata ainda não foi adicionada. Quem vai ao evento procura-a aqui.",
  "gathering.where.addressWithheld":
    "A morada exata é partilhada com quem vai. Confirma presença para a veres aqui.",
  "gathering.where.arrivalLabel": "Encontrar a porta",
  "gathering.where.languageLabel": "Língua",
  "gathering.where.costLabel": "Custo",
  "gathering.where.costFree": "Gratuito",
  "gathering.where.costNote":
    "O que pagares fica entre ti e quem organiza. A QueerPulse não recebe dinheiro.",
  "gathering.where.paymentHeading": "Como pagar",
  "gathering.where.paymentLinkCta": "Abrir link de pagamento",
  "gathering.where.paymentNote":
    "Os pagamentos vão diretamente para quem organiza, fora da QueerPulse.",
  "gathering.where.paymentLinkHost": "Vai para {host}",
  "gathering.where.opensInNewTab": "(abre num novo separador)",
  "gathering.where.takeMeThere": "Leva-me lá",
  "gathering.where.mapAriaExact":
    "Mapa que mostra a localização exata de {name}",
  "gathering.where.mapAriaArea": "Mapa que mostra a área aproximada de {area}",
  "gathering.access.heading": "Acessibilidade",
  "gathering.access.lead":
    "O que quem organiza nos disse sobre entrar e estar à vontade.",

  // ── LOC-06: o que quem organiza já disse ──────────────────────────────────
  "gathering.announcements.heading": "De quem organiza",
  "gathering.announcements.lead":
    "Avisos que a organização enviou a toda a gente que vai.",
  "gathering.announcements.from": "{name}",
  "gathering.announcements.fromOrganiser": "Alguém da organização",
  "manage.announcements.composerLabel": "Avisa quem vai",
  "manage.announcements.placeholder":
    "Mudámos para a sala das traseiras. O código da porta é 4471, sobe as escadas à esquerda.",
  "manage.announcements.deliveryHint":
    "Chega como notificação e push a quem tem presença confirmada ou convite.",
  "manage.announcements.sendCta": "Enviar",
  "manage.announcements.sendingCta": "A enviar…",
  "manage.announcements.sentToast": "Enviado a toda a gente que vai",
  "manage.announcements.errorToast":
    "Não foi enviado. Tenta outra vez daqui a pouco.",
  "manage.announcements.previousHeading": "O que já enviaste",
  "manage.announcements.emptyTitle": "Ainda não enviaste nada",
  "manage.announcements.emptyDescription":
    "O que enviares fica também aqui, para as pessoas o encontrarem outra vez à porta.",
  "manage.announcements.reached_one": "Chegou a 1 pessoa",
  "manage.announcements.reached_other": "Chegou a {count} pessoas",
  "manage.messageModal.bodyHelper":
    "Quem tem presença confirmada ou convite recebe isto como notificação e push.",
  "manage.messageModal.sendingCta": "A enviar…",
  "manage.messageModal.errorToast":
    "Não foi enviado. Tenta outra vez daqui a pouco.",

  // ── LOC-07: o que as pessoas disseram, e quantos lugares isso ocupa ───────
  "manage.attendees.seatsFilled": "{seats} de {capacity} lugares ocupados",
  "manage.attendees.seatsFromGuests_one":
    "1 pessoa confirmada, incluindo acompanhantes",
  "manage.attendees.seatsFromGuests_other":
    "{count} pessoas confirmadas, incluindo acompanhantes",
  "manage.attendees.needs.privateLabel": "Privado, só para a organização",
  "manage.attendees.needs.guests_one": "Traz 1 acompanhante",
  "manage.attendees.needs.guests_other": "Traz {count} acompanhantes",
  "manage.attendees.needs.accessLabel": "Acessibilidade:",
  "manage.attendees.needs.dietaryLabel": "Comida:",
  "manage.attendees.needs.customAnswerLabel": "Resposta à tua pergunta:",
  "manage.attendees.needs.hiddenFromGuests":
    "Só a organização vê que esta pessoa vai",

  // ── LOC-08: a porta de quem organiza ──────────────────────────────────────
  "manage.bans.eyebrow": "Só neste evento",
  "manage.bans.title": "Impedir {name} de vir a este evento",
  "manage.bans.sub":
    "Esta pessoa não é avisada e deixa de poder confirmar presença.",
  "manage.bans.explainer":
    "Isto vale para este evento e mais nada. Não diz nada sobre esta pessoa no resto da QueerPulse. Se a quiseres fora do teu espaço todo, bloqueia-a a partir do perfil.",
  "manage.bans.reasonLabel": "Uma nota para ti",
  "manage.bans.reasonHelper":
    "Só a organização vê isto. Nunca é enviado a esta pessoa.",
  "manage.bans.reasonPlaceholder": "O que aconteceu, por palavras tuas",
  "manage.bans.barCta": "Impedir",
  "manage.bans.barringCta": "A impedir…",
  "manage.bans.barShortCta": "Impedir",
  "manage.bans.barAria": "Impedir {name} de vir a este evento",
  "manage.bans.barredToast": "{name} já não pode vir a este evento",
  "manage.bans.errorToast": "Não resultou. Tenta outra vez daqui a pouco.",
  "manage.bans.listHeading_one": "Pessoas impedidas (1)",
  "manage.bans.listHeading_other": "Pessoas impedidas ({count})",
  "manage.bans.emptyTitle": "Não impediste ninguém",
  "manage.bans.emptyDescription":
    "Se alguma vez precisares de manter alguém longe deste evento, podes fazê-lo na linha dessa pessoa acima.",
  "manage.bans.barredOn": "Impedimento a {date}",
  "manage.bans.liftCta": "Readmitir",
  "manage.bans.liftAria": "Levantar o impedimento de {name}",
  "manage.bans.liftedToast": "{name} pode voltar a confirmar presença",
  "rsvpControl.refusedToast": "Quem organiza retirou-te deste evento.",
  "rsvpControl.goneToast": "Este evento já não existe.",
  "rsvpControl.errorToast": "Não resultou. Tenta outra vez daqui a pouco.",
  // A causa concreta de uma ação de evento que falhou (gatheringActionErrors.ts
  // e rsvpErrors.ts); sem ligação, limite de pedidos e falhas do servidor usam
  // shared:apiError.*.
  "rsvpControl.notOpenToast":
    "Este evento não está aberto a confirmações. Pode ter sido cancelado ou retirado do ar.",
  "rsvpControl.endedToast":
    "Este evento já aconteceu, por isso já não aceita confirmações nem convites.",
  "rsvpControl.fullToast":
    "Este evento ficou cheio enquanto decidias. Atualiza para ver se há um lugar livre na lista de espera.",
  "rsvpDetails.notEnoughRoomToast":
    "Já não há lugares para esse número de acompanhantes. Diminui o número e guarda outra vez.",
  "rsvpDetails.noActiveRsvpToast":
    "Não tens presença confirmada neste evento, por isso não há nada para atualizar. Confirma primeiro a presença e depois acrescenta os teus detalhes.",
  "rsvpInvites.needRsvpToast":
    "Confirma primeiro que vais ou que talvez vás, e só depois podes convidar as tuas conexões.",
  "rsvpInvites.withdrawNotOpenToast":
    "Esse convite já foi respondido ou retirado, por isso não há nada para retirar. A tua lista vai atualizar-se.",
  "actionError.hostAlwaysGoing":
    "Organizas este evento, por isso estás sempre presente. Não há nada para mudar aqui.",
  "actionError.hostOnly":
    "Só quem organiza ou coorganiza pode fazer isto. Se o teu papel mudou, atualiza a página.",
  "actionError.notPublished":
    "Só é possível enviar convites para um evento publicado. Este ainda não está publicado, por isso nada foi enviado.",
  "actionError.announceEmpty":
    "Escreve primeiro a mensagem e depois envia. Um aviso vazio não pode ser enviado.",
  "actionError.notOnWaitlist":
    "Essa pessoa já não está na lista de espera, por isso não pode subir. Atualiza a lista para veres como está.",
  "actionError.atCapacity":
    "Todos os lugares estão ocupados, por isso ninguém pode subir da lista de espera. Aumenta a capacidade ou retira primeiro uma pessoa.",
  "actionError.memberOutsideSpace":
    "Essa pessoa já não tem um papel no espaço que organiza este evento, por isso não pode subir da lista de espera. Mantém o lugar e pode subir quando voltar a entrar no espaço.",
  "actionError.cannotBanYourself":
    "Não podes impedir-te de vir ao teu próprio evento.",
  "actionError.cannotBanHost":
    "A pessoa que organiza não pode ser impedida de vir ao próprio evento.",
  "actionError.cannotBanCohost":
    "Essa pessoa coorganiza o evento. Retira-lhe primeiro a coorganização e depois impede-a.",
  "actionError.hostSeatHeld":
    "O lugar de quem organiza fica reservado durante todo o evento, por isso não pode ser retirado nem mudado.",
  "actionError.requestNotOpen":
    "Este pedido já foi respondido ou retirado. A lista vai atualizar-se para mostrar como está.",
  "sharePlans.errorNotConnected":
    "Só podes partilhar planos com conexões aceites, e esta pessoa ainda não é uma conexão tua.",
  "sharePlans.errorCannotMessage":
    "Não podes enviar mensagem a esta pessoa neste momento, por isso os teus planos não foram enviados.",
  "photos.removeNotAllowed":
    "Só quem carregou esta foto ou quem organiza o evento a pode remover.",
  "photos.removeGone": "Essa foto já foi removida. O álbum vai atualizar-se.",
  "photos.attachHostOnly":
    "Só quem organiza ou coorganiza pode adicionar fotos a este álbum.",
  "photos.attachConflict":
    "Essa foto já está noutro evento ou já não está disponível. Escolhe-a outra vez para carregar uma cópia nova.",
  "sharePlans.openCta": "Partilhar os meus planos",
  "sharePlans.eyebrow": "Só entre vocês",
  "sharePlans.title": "Diz a alguém <em>onde vais estar</em>",
  "sharePlans.sub":
    "Escolhe uma das tuas conexões. A pessoa recebe uma mensagem normal, que podem reler mais tarde.",
  "sharePlans.searchLabel": "Pesquisar nas tuas conexões",
  "sharePlans.loadingConnections": "A procurar as tuas conexões…",
  "sharePlans.noConnections":
    "Ainda não tens conexões. Cria uma conexão com alguém e essa pessoa aparece aqui.",
  "sharePlans.recipientLabel": "Quem recebe",
  "sharePlans.messageLabel": "O que essa pessoa vai receber",
  "sharePlans.messageHint": "Muda o texto como quiseres antes de enviar.",
  "sharePlans.sendCta": "Enviar",
  "sharePlans.sendingCta": "A enviar…",
  "sharePlans.errorToast": "Não foi enviado. Tenta outra vez daqui a pouco.",
  "sharePlans.successTitle": "Já <em>sabe</em>",
  "sharePlans.successSub": "{name} já tem os teus planos para este evento.",
  "sharePlans.successMeta":
    "Está nas tuas mensagens, se quiseres acrescentar alguma coisa.",
  "sharePlans.template.opening": "Vou a {title}, {when}.",
  "sharePlans.template.place": "É em {place}.",
  "sharePlans.template.link": "Detalhes: {link}",

  // ── LOC-17: filtros da lista ──────────────────────────────────────────────
  "hub.browse.when.groupLabel": "Quando",
  "hub.browse.when.any": "Qualquer altura",
  "hub.browse.when.today": "Hoje",
  "hub.browse.when.weekend": "Este fim de semana",
  "hub.browse.when.week": "Próximos 7 dias",
  "hub.browse.when.month": "Próximos 30 dias",
  "hub.browse.hoodLabel": "Bairro",
  "hub.browse.hoodAny": "Em qualquer parte de Lisboa",
  "hub.browse.typeLabel": "Formato",
  "hub.browse.typeAny": "Qualquer formato",
  "hub.browse.cost.groupLabel": "Custo",
  "hub.browse.cost.any": "Qualquer custo",
  "hub.browse.cost.free": "Gratuito",
  "hub.browse.cost.paid": "Tem entrada paga",
  "hub.browse.withCount_one": "{label}, {count} evento",
  "hub.browse.withCount_other": "{label}, {count} eventos",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-38 — PRD-38 - taking a photo down from a gathering album (live mode). The control, its confirmation, and the two outcomes. Also two accessible names for the album tile link, which had none when a photo carried no caption.
  "photos.removeAriaLabel": "Remover esta foto do álbum",
  "photos.removeConfirmTitle": "Remover esta foto?",
  "photos.removeConfirmBody":
    "A foto sai do álbum para toda a gente que a pode ver. Não dá para anular.",
  "photos.removeConfirmCta": "Remover foto",
  "photos.removedToast": "Foto removida do álbum.",
  "photos.removeError":
    "Não foi possível remover essa foto. Continua no álbum, por isso tenta novamente.",
  "photos.openPhotoAriaLabel": "Abrir esta foto num separador novo",
  "photos.openCaptionedPhotoAriaLabel":
    "Abrir esta foto num separador novo: {caption}",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-38 — PRD-38 - taking a photo down from a gathering album (live mode). The control, its confirmation, and the two outcomes. Also two accessible names for the album tile link, which had none when a photo carried no caption.

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PHOTO-REPORT — PHOTO-REPORT - the per-photo report control on a gathering album tile (live mode only). Sits beside the existing photos.removeAriaLabel take-down control. The captioned variant gives each tile a distinct accessible name; the plain one covers a photo with no caption. reportSubjectName is what the report modal calls the subject when the photo carries no caption of its own.
  // PRD-38 — PRD-38 - taking a photo down from a gathering album (live mode). The control, its confirmation, and the two outcomes. Also two accessible names for the album tile link, which had none when a photo carried no caption.
  "photos.reportCta": "Denunciar",
  "photos.reportAriaLabel": "Denunciar esta foto",
  "photos.reportCaptionedAriaLabel": "Denunciar a foto com a legenda {caption}",
  "photos.reportSubjectName": "Foto de {gathering}",

  // ── Deep-scan section 6 (Gatherings), built 2026-09-06 ────────────────────

  // DES-130
  "common.online": "Online",

  // PRD-182
  "gathering.where.joinLinkLabel": "Link de entrada",
  "gathering.where.joinLinkMissing":
    "Ainda não adicionaste um link de entrada. Quem vai ao evento procura-o aqui.",
  "gathering.where.joinLinkWithheld":
    "O link de entrada é partilhado com quem vai.",
  "gathering.joinLinkHostNote":
    "Quem confirmar que vai recebe o link de entrada.",
  "gathering.joinLinkNote":
    "O link de entrada é partilhado com quem confirma presença.",

  // PRD-181 / PRD-183
  "gathering.cancelledBanner":
    "Este evento foi cancelado. Não acontece nada nesta data.",
  "gathering.endedBanner":
    "Este evento já aconteceu. As confirmações estão fechadas.",
  // O fecho das confirmações escolhido por quem organiza já passou
  // (GatheringRsvpPanels.tsx, GatheringHeroActions.tsx).
  "gathering.rsvpClosedBanner":
    "As confirmações para este evento já fecharam. Podes na mesma falar com quem organiza.",
  // O mesmo fecho num evento em que se confirma noutro site: só fechou
  // marcar aqui que vais, o link continua a funcionar.
  "gathering.rsvpClosedBannerExternal":
    "Já não dá para marcar aqui que vais. Ainda podes confirmar presença em {host}.",
  "gathering.reportCta": "Denunciar este evento",
  "gathering.reportAriaLabel": "Denunciar o evento {title}",

  // PRD-188
  "rsvpControl.maybeCta": "Talvez",
  "rsvpControl.maybeTitle": "Respondeste <em>talvez</em>",
  "rsvpControl.maybeNote":
    "Ainda não ocupaste um lugar. Muda para vou quando souberes.",
  "rsvpControl.maybeToast": "Respondeste talvez",
  "rsvpControl.switchToGoingCta": "Eu vou",

  // ENG-140
  "rsvpControl.goingCountHidden":
    "Quem organiza desativou a lista de pessoas convidadas deste evento, por isso ninguém vê quem mais vai.",

  // PRD-187
  "rsvpControl.yourDetailsCta": "Os teus detalhes",

  // PRD-181 / PRD-183
  "rsvpControl.cancelledTitle": "Este evento foi <em>cancelado</em>",
  "rsvpControl.cancelledNote": "Quem organiza cancelou-o.",
  "rsvpControl.cancelledAttendingNote":
    "Quem organiza cancelou-o, por isso o teu lugar deixou de existir. Não há mais nada a fazer.",
  "rsvpControl.endedTitle": "Este evento <em>terminou</em>",
  "rsvpControl.endedNote": "Já aconteceu.",
  "rsvpControl.endedAttendingNote": "Esperamos que tenha corrido bem.",

  // Fecho das confirmações (rsvpCutoff.ts, rsvpErrors.ts, GatheringRsvpPanels.tsx).
  // {relative} vem do Intl.RelativeTimeFormat, só nas últimas 24 horas. {date}
  // é dia + mês abreviado e {time} a hora, ambos no fuso do convívio.
  "rsvpControl.closesIn": "As confirmações fecham {relative}",
  "rsvpControl.closesOn": "As confirmações fecham a {date}, às {time}",
  "rsvpControl.closedForOthersOn":
    "As confirmações fecharam para as outras pessoas a {date}, às {time}",
  "rsvpControl.rsvpClosedTitle": "As confirmações <em>fecharam</em>",
  "rsvpControl.rsvpClosedNote":
    "Quem organiza deixou de aceitar confirmações a {date}, às {time}.",
  "rsvpControl.maybeClosedNote":
    "As confirmações fecharam, por isso ficas em talvez.",
  "rsvpControl.closedToast": "As confirmações para este evento já fecharam.",

  // PRD-187
  "rsvpDetails.eyebrow": "A tua presença",
  "rsvpDetails.title": "Há alguma coisa que devamos <em>saber</em>?",
  "rsvpDetails.sub": "Quem organiza lê isto. Mais ninguém tem de ler.",
  "rsvpDetails.guestsLabel": "Pessoas sem conta na QueerPulse",
  "rsvpDetails.guestOption_one": "Eu e mais {count}",
  "rsvpDetails.guestOption_other": "Eu e mais {count}",
  "rsvpDetails.guestsJustMe": "Só eu",
  "rsvpDetails.addGuest": "Adicionar acompanhante",
  "rsvpDetails.removeGuest": "Remover acompanhante",
  "rsvpDetails.guestsHint":
    "Os lugares contam por pessoa. As pessoas da QueerPulse podem receber o seu próprio convite.",
  "rsvpDetails.guestsClosedHint":
    "As confirmações já fecharam. Ainda podes levar menos pessoas do que disseste a quem organiza.",
  "rsvpDetails.guestsClosedNoneHint":
    "As confirmações já fecharam, por isso já não dá para acrescentar pessoas.",
  "rsvpDetails.accessLabel": "Necessidades de acessibilidade",
  "rsvpDetails.accessPlaceholder":
    "Entrada sem degraus, um lugar perto da porta, um canto sossegado…",
  "rsvpDetails.dietaryLabel": "Comida e bebida",
  "rsvpDetails.dietaryPlaceholder": "Vegan, sem álcool, uma alergia…",
  // As perguntas que quem organiza ligou (GatheringRsvpDetailsQuestions.tsx).
  "rsvpDetails.pronounsLabel": "Pronomes",
  "rsvpDetails.pronounsPlaceholder": "ela/dela, elu/delu…",
  "rsvpDetails.customQuestionHint": "Esta pergunta é de quem organiza.",
  "rsvpDetails.customAnswerPlaceholder": "A tua resposta",
  "rsvpDetails.whoSeesLabel": "Quem pode ver que vais?",
  "rsvpDetails.visibility.everyone": "Toda a gente",
  "rsvpDetails.visibility.connections": "As minhas conexões",
  "rsvpDetails.visibility.justMe": "Só quem organiza",
  "rsvpDetails.visibility.everyoneDesc":
    "Pessoas que podem ver a lista de quem vai",
  "rsvpDetails.visibility.connectionsDesc": "As tuas conexões veem o teu nome",
  "rsvpDetails.visibility.justMeDesc":
    "O teu nome fica fora da lista de quem vai",
  "rsvpDetails.privacyNote":
    "Quem organiza vê sempre o que escreves aqui e que vais, seja qual for a tua escolha acima.",
  "rsvpDetails.cancelCta": "Cancelar",
  "rsvpDetails.saveCta": "Guardar",
  "rsvpDetails.savedToast": "Guardado",
  "rsvpDetails.saveErrorToast":
    "Não foi possível guardar. Tenta outra vez daqui a pouco.",

  // rsvpInvites/*: levar conexões do QueerPulse dentro do modal de detalhes
  // da presença. Cada pessoa responde por si.
  "rsvpInvites.label": "Levar pessoas da QueerPulse",
  "rsvpInvites.hint_one":
    "Podes convidar mais {count} conexão. A pessoa responde por si.",
  "rsvpInvites.hint_other":
    "Podes convidar mais {count} conexões. Cada pessoa responde por si.",
  "rsvpInvites.capReachedHint":
    "Já levas {max} pessoas, o máximo numa confirmação.",
  "rsvpInvites.closedHint":
    "As confirmações já fecharam, por isso já não podes convidar ninguém.",
  "rsvpInvites.openPickerCta": "Convidar conexões",
  "rsvpInvites.closePickerCta": "Fechar a lista",
  "rsvpInvites.searchLabel": "Pesquisar nas tuas conexões",
  "rsvpInvites.picksTrimmedHint_one":
    "As pessoas que levas ocuparam um lugar, por isso tirámos {count} pessoa da seleção.",
  "rsvpInvites.picksTrimmedHint_other":
    "As pessoas que levas ocuparam lugares, por isso tirámos {count} pessoas da seleção.",
  "rsvpInvites.allInvited":
    "Já convidaste todas as pessoas que correspondem à pesquisa.",
  "rsvpInvites.listLoadError": "Os teus convites não carregaram.",
  "rsvpInvites.sentToast_one": "Convite enviado",
  "rsvpInvites.sentToast_other": "{count} convites enviados",
  "rsvpInvites.alreadyInvitedToast_one":
    "{count} pessoa já tem convite para este evento",
  "rsvpInvites.alreadyInvitedToast_other":
    "{count} pessoas já têm convite para este evento",
  "rsvpInvites.notInvitableToast_one":
    "Não dá para convidar {count} pessoa para este evento",
  "rsvpInvites.notInvitableToast_other":
    "Não dá para convidar {count} pessoas para este evento",
  "rsvpInvites.capToast":
    "Isso passa de {max} pessoas numa confirmação. Baixa o número de acompanhantes ou retira um convite.",
  "rsvpInvites.sendErrorToast":
    "Não conseguimos enviar os convites. Tenta outra vez.",
  "rsvpInvites.listLabel": "Os teus convites",
  "rsvpInvites.withdrawCta": "Retirar convite",
  "rsvpInvites.withdrawnToast": "Convite retirado",
  "rsvpInvites.withdrawErrorToast":
    "Não conseguimos retirar o convite. Tenta outra vez.",
  "rsvpInvites.status.invited": "Convite enviado",
  "rsvpInvites.status.awaiting_host": "À espera de quem organiza",
  "rsvpInvites.status.host_declined": "Quem organiza disse que não",
  "rsvpInvites.status.going": "Vai",
  "rsvpInvites.status.waitlisted": "Em lista de espera",
  "rsvpInvites.status.answered": "Respondeu",

  // PRD-182
  "create.step2.joinLinkLabel": "Link de entrada",
  "create.step2.joinLinkPlaceholder": "https://…",
  "create.step2.joinLinkHint":
    "Partilhado com quem vai, nunca na página pública. Podes adicioná-lo mais tarde.",
  "create.step2.joinLinkInvalid":
    "Isto não parece um link. Tem de começar por http:// ou https://",

  // PRD-184
  "calendar.loadMore": "Ver mais",
  "calendar.loadingMore": "A carregar…",

  // PRD-190
  "manage.overview.duplicateCta": "Duplicar evento",
  "manage.attendees.exportingCta": "A exportar…",
  "manage.attendees.exportDemoToast":
    "Na demonstração não há uma lista real para exportar.",
  "manage.attendees.exportFailedToast":
    "A exportação falhou. Tenta outra vez daqui a pouco.",

  // ── Barra de anfitriã na página pública do convívio (GatheringHostBar) ─────
  // Quem organiza ficava na página do próprio convívio sem nada para o gerir.
  // Cancelar mantém o convívio no quadro e avisa toda a gente; eliminar
  // remove-o e não avisa ninguém, por isso o texto tem de deixar isso claro.
  "hostBar.label": "O teu evento",
  "hostBar.editCta": "Editar detalhes",
  "hostBar.manageCta": "Gerir",
  "hostBar.cancelCta": "Cancelar evento",
  "hostBar.deleteCta": "Eliminar evento",
  "hostBar.cancelTitle": "Cancelar {title}?",
  "hostBar.cancelBody_one":
    "Continua visível, marcado como cancelado, e {count} pessoa com lugar recebe aviso.",
  "hostBar.cancelBody_other":
    "Continua visível, marcado como cancelado, e {count} pessoas com lugar recebem aviso.",
  "hostBar.cancelBodyUncounted":
    "Continua visível, marcado como cancelado, e todas as pessoas com lugar recebem aviso.",
  "hostBar.cancelConfirmCta": "Cancelar o evento",
  "hostBar.cancelKeepCta": "Manter o evento",
  "hostBar.deleteTitle": "Eliminar {title}?",
  "hostBar.deleteBody":
    "O evento é eliminado para sempre, com as confirmações, as fotos e os avisos. Ninguém recebe aviso e não dá para anular. Para avisares quem se inscreveu, cancela-o.",
  "hostBar.deleteConfirmCta": "Eliminar para sempre",
  "hostBar.deleteKeepCta": "Manter",
  "hostBar.deletedToast": "{title} foi eliminado.",
  "hostBar.deleteBlockedToast":
    "Já há pessoas inscritas neste evento. Cancela-o primeiro para que sejam avisadas e depois elimina-o.",
  "hostBar.deleteHostOnlyToast":
    "Só a pessoa anfitriã pode eliminar um evento. Como pessoa coanfitriã podes cancelá-lo.",
  "hostBar.deleteGoneToast": "Esse evento já não existe.",
  "hostBar.deleteFailedToast":
    "Não foi possível eliminar o evento. Tenta outra vez daqui a pouco.",
  // As ações de quem organiza ficam num botão "mais" no cabeçalho da página
  // (GatheringHostMenu); estas chaves dão nome a esse botão.
  "hostBar.menuAria": "Ferramentas para organizar {title}",
  "hostBar.menuTooltip": "Ferramentas de organização",

  // ── Barra de ícones do cabeçalho (GatheringHeaderToolbar) ─────────────────
  // Guardar, adicionar ao calendário e partilhar, junto ao tipo de convívio,
  // para que o RSVP seja o único botão em destaque.
  "headerToolbar.aria": "Ações do evento",
  // A mensagem partilhada (gatheringShareMessage.ts): o título, depois estas
  // linhas, depois o link. O local é o público, espaço e bairro; a morada
  // fica com quem vai.
  "headerToolbar.share.message.cancelled": "Este evento foi cancelado",
  "headerToolbar.share.message.when": "{date} · {time}",
  "headerToolbar.share.message.timeWithNote": "{time} {note}",
  "headerToolbar.share.message.venueAndHood": "{venue}, {neighbourhood}",
  // A imagem de story do Instagram na página do evento
  // (StoryImagePreviewModal). Partilhar e Descarregar copiam também o link
  // do evento, para um sticker de link.
  "headerToolbar.share.story.menuItem": "Story no Instagram",
  "headerToolbar.share.story.previewTitle": "A tua story do Instagram",
  "headerToolbar.share.story.previewSub":
    "Partilha na tua story do Instagram. Copiamos o link do evento para um sticker de link.",
  "headerToolbar.share.story.previewSubDownload":
    "Descarrega-a e junta-a à tua story do Instagram no telemóvel. Copiamos o link do evento para juntares um sticker de link.",
  "headerToolbar.share.story.previewAlt":
    "Imagem da story do Instagram para {title}",
  "headerToolbar.share.story.making": "A preparar a imagem da story",
  "headerToolbar.share.story.ready": "A imagem da tua story está pronta",
  "headerToolbar.share.story.linkCopiedShared":
    "Link do evento copiado. Cola-o num sticker de link na tua story",
  "headerToolbar.share.story.downloadedLinkCopied":
    "Imagem da story descarregada e link do evento copiado para um sticker de link",
  "headerToolbar.share.story.linkCopyFailed":
    "O teu navegador bloqueou a cópia do link do evento. Copia-o daqui: {url}",
  "headerToolbar.share.story.renderFailed":
    "O teu navegador não conseguiu desenhar a imagem da story. Tenta outra vez daqui a pouco",

  // ── Painel "Cuidar de quem vem" (GatheringTakingCare.tsx) ─────────────────
  // Regras da casa, avisos de conteúdo e temas, como quem organiza os definiu.
  "detail.care.title": "Cuidar de quem vem",
  "detail.care.houseRulesLabel": "Regras da casa",
  "detail.care.contentNotesLabel": "Avisos de conteúdo",
  "detail.care.themesLabel": "Temas",

  // ── Apresentação do horário (gatheringSchedule.ts) ─────────────────────────
  // Um convívio pode passar da meia-noite ou durar vários dias, por isso um
  // único formatador constrói as datas e as horas para todos os ecrãs.
  "common.dateRange": "{start} a {end}",
  "common.timeRange": "{start} a {end}",
  "common.nextDayNote": "(no dia seguinte)",

  // ── Os quatro campos de horário do assistente (steps/ScheduleFields.tsx) ──
  // "Começa" e "Acaba" dão nome a um PAR de campos, por isso cada um dos quatro
  // controlos tem a sua própria etiqueta escondida. O "(opcional)" que estava na
  // etiqueta visível passou para a hora de fim, porque a data de fim já vem
  // preenchida.
  "create.step2.startDateLabel": "Data de início",
  "create.step2.startTimeLabel": "Hora de início",
  "create.step2.endDateLabel": "Data de fim",
  "create.step2.endTimeFieldLabel": "Hora de fim",
  // Duas mensagens, porque pedem duas correções diferentes.
  "create.step2.endsBeforeStart":
    "Isto acaba antes de começar. Passa a data ou a hora de fim para depois.",
  "create.step2.spanTooLong":
    "Um evento pode durar até {days} dias. Aproxima o fim do início.",

  // ── Host guest preview (GatheringPreviewBar) ────────────────────────────────
  "preview.menuCta": "Ver como pessoa convidada",
  "preview.barLabel": "A ver como",
  "preview.role.member": "Membro",
  "preview.role.going": "Vai",
  "preview.role.waitlisted": "Em lista de espera",
  "preview.exitCta": "Sair da pré-visualização",
  "preview.caption":
    "Rostos e números aparecem como os vê uma pessoa com quem não tens conexão.",
  "preview.inertToast":
    "É só uma pré-visualização. As pessoas convidadas podem tocar aqui.",
  "preview.errorTitle": "A pré-visualização não carregou",
  "preview.errorBody":
    "O teu evento está bem. Tenta outra vez daqui a pouco, ou volta à vista de quem organiza.",

  // ── Comunidades convidadas: editor, assistente, página, convite ───────────
  "guestCommunities.label": "Comunidades convidadas",
  "guestCommunities.labelOptional": "Comunidades convidadas (opcional)",
  "guestCommunities.hint":
    "Convida outras comunidades para organizarem este evento contigo. A equipa de cada uma aceita antes de o nome aparecer no evento.",
  "guestCommunities.lockedHint":
    "Escolhe primeiro a comunidade com que organizas. As comunidades convidadas juntam-se a um evento que já tem uma.",
  "guestCommunities.lockedHintWithRows":
    "Escolhe a comunidade com que organizas para convidares mais.",
  "guestCommunities.searchPlaceholder": "Pesquisa comunidades pelo nome",
  "guestCommunities.resultsLabel": "Comunidades que podes convidar",
  "guestCommunities.listLabel": "Comunidades convidadas para este evento",
  "guestCommunities.loading": "À procura de comunidades…",
  "guestCommunities.noMatch": "Nenhuma comunidade corresponde a essa pesquisa.",
  "guestCommunities.loadError": "As comunidades não carregaram.",
  "guestCommunities.capReached":
    "Este evento já tem {max} comunidades convidadas, o máximo possível. Remove uma para convidares outra.",
  "guestCommunities.status.pending": "Convite enviado",
  "guestCommunities.status.accepted": "Juntou-se",
  "guestCommunities.status.declined": "Recusou",
  "guestCommunities.status.unsentEdit": "Segue quando guardares",
  "guestCommunities.status.unsentCreate": "Segue quando publicares",
  "guestCommunities.removeCta": "Remover comunidade",
  "guestCommunities.saveFailed_one":
    "{count} alteração às comunidades convidadas não ficou guardada. Abre Editar detalhes para tentares outra vez.",
  "guestCommunities.saveFailed_other":
    "{count} alterações às comunidades convidadas não ficaram guardadas. Abre Editar detalhes para tentares outra vez.",
  "guestCommunities.inviteFailed_one":
    "{count} convite a uma comunidade não seguiu. Volta a convidá-la em Editar detalhes.",
  "guestCommunities.inviteFailed_other":
    "{count} convites a comunidades não seguiram. Volta a convidá-las em Editar detalhes.",
  "guestCommunities.reviewValue":
    "{names}. Os convites seguem quando publicares.",

  "common.hostedWithList.one": "Com {first}",
  "common.hostedWithList.two": "Com {first} e {second}",
  "common.hostedWithList.three": "Com {first}, {second} e {third}",
  "common.hostedWithList.more_one":
    "Com {first}, {second}, {third} e mais {count}",
  "common.hostedWithList.more_other":
    "Com {first}, {second}, {third} e mais {count}",
  "gathering.guestCommunityRole": "Comunidade convidada",
  "gathering.leaveCollabCta": "Remover a nossa comunidade",
  "gathering.leaveCollabTitle": "Remover {name} deste evento?",
  "gathering.leaveCollabBody":
    "Sai da página da tua comunidade e do separador Comunidades das pessoas que a integram, e a comunidade não pode voltar a juntar-se a este evento. A organização não recebe aviso.",
  "gathering.leaveCollabKeepCta": "Manter a nossa comunidade",
  "gathering.leaveCollabToast": "{name} saiu deste evento.",

  "collabInvite.back": "Notificações",
  "collabInvite.eyebrow": "Convite para colaborar",
  "collabInvite.title":
    "{lead} quer organizar <em>em conjunto</em> com {community}.",
  "collabInvite.titleNoLead":
    "{community} tem um convite para organizar <em>em conjunto</em>.",
  "collabInvite.sub":
    "Qualquer pessoa que gere {community} pode responder por ela. Uma resposta conta para toda a equipa.",
  "collabInvite.acceptingTitle": "O que acontece se <em>aceitares</em>",
  "collabInvite.acceptingListing":
    "Aparece na página da tua comunidade. As pessoas da comunidade podem vê-lo e confirmar presença.",
  "collabInvite.acceptingName":
    "{community} aparece no evento ao lado de {lead}.",
  "collabInvite.acceptingNameNoLead":
    "{community} aparece no evento como comunidade organizadora.",
  "collabInvite.acceptingRights":
    "A organização continua a gerir o evento. A tua equipa pode retirar a comunidade a qualquer momento.",
  "collabInvite.acceptCta": "Aceitar colaboração",
  "collabInvite.declineCta": "Recusar convite",
  "collabInvite.acceptedToast": "{community} também organiza este evento.",
  "collabInvite.declinedToast":
    "Convite recusado. A organização vai ver a tua resposta.",
  "collabInvite.cannotRespond":
    "Quem gere {community} responde a este convite.",
  "collabInvite.notFoundTitle": "Este convite já não está aqui",
  "collabInvite.notFoundDescription":
    "A organização pode tê-lo retirado, ou pertence a uma comunidade que não ajudas a gerir.",
  "collabInvite.acceptedTitle": "{name} aceitou em nome de {community}",
  "collabInvite.acceptedTitleNoName": "{community} aceitou este convite",
  "collabInvite.acceptedDescription":
    "{title} aparece na página de {community}.",
  "collabInvite.declinedTitle": "{name} recusou em nome de {community}",
  "collabInvite.declinedTitleNoName": "{community} recusou este convite",
  "collabInvite.declinedDescription":
    "{title} fica fora da página de {community}.",
  "collabInvite.cancelledTitle": "Este evento foi cancelado",
  "collabInvite.cancelledDescription":
    "O convite fechou quando a organização cancelou {title}.",
  "collabInvite.pastTitle": "Este evento já aconteceu",
  "collabInvite.pastDescription": "O convite fechou quando {title} aconteceu.",
  "collabInvite.viewGatheringCta": "Ver evento",
  "manage.tabs.quizshow": "Jogo ao vivo",
  "create.success.quizshowCta": "Escreve o teu quiz",
  "create.toast.quizshowCopyNeedsAdultsEvent":
    "O teu evento está publicado. O quiz tem rondas para adultos, por isso torna o evento 18+ e copia o quiz no separador Jogo ao vivo",
  "create.toast.quizshowCopyFailed":
    "O teu evento está publicado. O quiz não veio com ele, por isso copia-o no separador Jogo ao vivo",
  // Hidden event communities
  "hub.card.hostedWith": "Com {name}",
  "hiddenCommunities.menu.trigger": "Mais opções para {title}",
  "hiddenCommunities.menu.hide": "Esconder eventos de {name}",
  "hiddenCommunities.toast.hidden": "Os eventos de {name} estão escondidos",
  "hiddenCommunities.toast.undo": "Desfazer",
  "hiddenCommunities.toast.hiddenEventStays":
    "Os eventos de {name} estão escondidos. {title} continua porque uma comunidade que ainda vês também o organiza",
  "hiddenCommunities.toast.shown": "Os eventos de {name} voltaram a aparecer",
  "hiddenCommunities.error.notFound":
    "Não encontrámos {name}. Pode ter sido apagada, ou é privada e não fazes parte dela.",
  "hiddenCommunities.error.limitReached":
    "Já escondeste 200 comunidades, o máximo possível. Volta a mostrar uma nas Definições para esconderes outra.",
  "hiddenCommunities.error.rateLimited":
    "São muitas alterações seguidas. Espera um minuto e tenta outra vez.",
  "hiddenCommunities.error.hideUnreachable":
    "Não conseguimos chegar à QueerPulse para esconder os eventos de {name}. Verifica a tua ligação e tenta outra vez.",
  "hiddenCommunities.error.unhideUnreachable":
    "Não conseguimos chegar à QueerPulse para voltar a mostrar os eventos de {name}. Verifica a tua ligação e tenta outra vez.",
  "hiddenCommunities.error.hideFailed":
    "Não foi possível esconder os eventos de {name}",
  "hiddenCommunities.error.unhideFailed":
    "Não foi possível voltar a mostrar os eventos de {name}",
  "hiddenCommunities.refine.label": "Comunidades",
  "hiddenCommunities.refine.note":
    "Os eventos das comunidades que escondes deixam de aparecer em Destaques, Explorar e no calendário, a menos que uma comunidade que ainda vês os organize também. As publicações delas no teu feed ficam como estão.",
  "hiddenCommunities.refine.searchLabel": "Pesquisar comunidades para esconder",
  "hiddenCommunities.refine.searchPlaceholder":
    "Pesquisa pelo nome da comunidade",
  "hiddenCommunities.refine.hideCta": "Esconder eventos",
  "hiddenCommunities.refine.unhideCta": "Voltar a mostrar",
  "hiddenCommunities.refine.unhideLabel": "Voltar a mostrar eventos de {name}",
  "hiddenCommunities.refine.noMatch": "Nenhuma comunidade tem esse nome.",
  "hiddenCommunities.refine.searchError":
    "Não foi possível carregar as comunidades. Verifica a tua ligação e tenta outra vez.",
  "hiddenCommunities.notice.text_one":
    "Os eventos de {count} comunidade que escondeste não aparecem aqui.",
  "hiddenCommunities.notice.text_other":
    "Os eventos de {count} comunidades que escondeste não aparecem aqui.",
  "hiddenCommunities.notice.manage": "Gerir comunidades escondidas",
  "addMonth.error.networkHostOnly":
    "Este evento é limitado à rede de quem o organiza, por isso só essa pessoa o pode copiar.",
  "addMonth.error.houseMusicHostOnly":
    "A QueerPulse Música organiza este evento, por isso só quem o organiza o pode copiar. A equipa pode adicionar as datas em Eventos de música na Administração.",
  "addMonth.times.endsDaysLater": "Termina {count} dias depois",
  "addMonth.row.time.daysLater": "termina {count} dias depois",
  "cohostInviteError.eventCancelled":
    "Este evento foi cancelado, por isso não pode receber novas pessoas coanfitriãs.",
  "cohostInviteError.eventTakenDown":
    "A moderação retirou este evento, por isso não pode receber novas pessoas coanfitriãs.",
  "cohostInviteError.eventEnded":
    "Este evento já aconteceu, por isso não pode receber novas pessoas coanfitriãs.",
  "cohostInviteError.inviteeIsHost": "Esta pessoa é quem organiza este evento.",
  "cohostInviteError.alreadyCohost":
    "Esta pessoa já é coanfitriã deste evento.",
  "cohostInviteError.alreadyPending":
    "Já enviaste um convite a esta pessoa e ainda está à espera de resposta.",
};
