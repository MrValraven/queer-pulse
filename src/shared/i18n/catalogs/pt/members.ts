import type { Catalog } from "../../types";

/**
 * Pessoas — pt-PT inclusivo. Mesmas chaves que `en/members.ts`.
 *
 * Âmbito: apenas chrome da plataforma. Nomes, biografias, pronomes,
 * competências/etiquetas autodescritas e o vocabulário autodeclarado dos
 * filtros do diretório (profissões, disciplinas, identidades, bairros,
 * idiomas) ficam em inglês nos dados fictícios — em modo live tudo isso
 * chega pela API como palavras de outra pessoa ou os seus próprios dados de
 * perfil estruturados, nunca traduzidos. O domínio de reconhecimento/
 * gamificação (nomes de emblemas, nomes de níveis, texto de vantagens) é
 * igualmente conteúdo: é obtido inteiro via `useRecognition()` em modo live.
 * Ver `docs/i18n/extraction-brief.md` §1.
 */
export const members: Catalog = {
  // ── Cartão do diretório (MemberCardBody) ───────────────────────────────────
  "card.you": "Tu",
  "card.vouchCount_one": "{count} voto de confiança",
  "card.vouchCount_other": "{count} votos de confiança",
  "card.mutualsCount_one": "{count} conexão em comum",
  "card.mutualsCount_other": "{count} conexões em comum",

  // ── Faixa "ativo recentemente" (ActivityBandPill) ─────────────────────────
  "activityBand.thisMonth": "Com atividade este mês",
  "activityBand.last3Months": "Com atividade nos últimos 3 meses",
  "activityBand.dormant": "Sem atividade recente",

  // ── Mensagens de erro do carregamento de imagens (api/uploadProcessing.ts, api/useUploadImage.ts) ──
  "upload.error.unsupportedType":
    "Esse tipo de imagem não é suportado. Usa um ficheiro JPEG, PNG, WebP ou GIF.",
  "upload.error.tooLarge":
    "Mesmo depois de a reduzirmos, essa imagem continua acima de {maxLabel}. Experimenta outra foto.",
  "upload.error.sourceTooLarge":
    "Essa foto tem mais de {maxLabel}, mais do que o teu navegador consegue abrir. Experimenta exportar uma cópia mais pequena.",
  "upload.error.gifTooLarge":
    "Esse GIF tem mais de {maxLabel}. Os GIFs animados são carregados tal como estão, por isso escolhe um mais curto ou mais pequeno.",
  "upload.error.decodeFailed":
    "Não conseguimos ler essa imagem. Tenta um ficheiro diferente.",
  "upload.error.tooSmall":
    "Essa imagem é demasiado pequena (mínimo de {minWidth} × {minHeight}px). Capturas de ecrã e fotos guardadas de apps de mensagens costumam vir reduzidas. Tenta carregar a foto original da tua galeria.",
  "upload.error.stripFailed":
    "Não conseguimos processar essa imagem em segurança, por isso não a carregámos. Tenta um ficheiro diferente.",
  "upload.error.retry":
    "Não conseguimos carregar essa imagem. Tenta novamente.",
  // Porque o pedido de carregamento ou o PUT ao armazenamento foi recusado (useUploadImage.ts).
  "upload.error.storageRejectedType":
    "O nosso armazenamento não aceitou o formato desta imagem. Guarda-a como JPEG ou PNG e carrega-a outra vez.",
  "upload.error.storageTooLarge":
    "Esta imagem é maior do que o nosso armazenamento aceita. Escolhe uma mais pequena e tenta outra vez.",
  "upload.error.tooManyUploads":
    "Carregaste muitas imagens em pouco tempo. Espera um minuto e tenta outra vez.",
  "upload.error.linkExpired":
    "O link de carregamento expirou antes de a tua imagem chegar. Tenta outra vez e criamos um novo.",
  "upload.error.storageFault":
    "O nosso armazenamento de imagens teve um erro do nosso lado. Espera um momento e tenta outra vez.",

  // ── AvatarEditor ───────────────────────────────────────────────────────────
  "avatar.error.generic":
    "Não conseguimos adicionar essa foto. Tenta novamente.",
  "avatar.uploading": "A carregar… {percent}%",
  "avatar.change": "Mudar foto",
  "avatar.add": "Adicionar foto",
  "avatar.remove": "Remover foto",
  "avatar.useGoogle": "Usar foto da Google",
  "avatar.googleAdded": "Adicionámos a tua foto da Google.",

  // ── AvatarEditor · modal de escolha de fotografia (PhotoPickerModal) ───────
  "avatar.picker.title": "Escolher uma foto",
  "avatar.picker.upload": "Carregar do dispositivo",
  "avatar.picker.retry": "Tentar novamente",
  "avatar.picker.yourPhotos": "As tuas fotos",
  "avatar.picker.empty":
    "Ainda não carregaste fotos. Carrega uma do teu dispositivo ou usa a tua foto da Google.",
  "avatar.picker.loadError":
    "Não foi possível carregar as tuas fotos. Tenta novamente.",
  "avatar.picker.inUse": "Em uso",
  "avatar.picker.useThis": "Usar esta foto",
  "avatar.picker.delete": "Eliminar foto",
  "avatar.picker.deleteConfirmTitle": "Eliminar esta foto?",
  "avatar.picker.deleteConfirmBody":
    "A foto carregada é eliminada de vez. Não é possível anular.",
  "avatar.picker.deleteConfirmBodyInUse":
    "Esta foto está a ser usada como a tua {usedAs}. Ao eliminá-la, também é removida daí. Não é possível anular.",
  "avatar.picker.deleteConfirmCta": "Eliminar foto",
  "avatar.picker.deleted": "Foto eliminada.",
  "avatar.picker.deleteError":
    "Não foi possível eliminar essa foto. Tenta novamente.",
  "avatar.picker.edit": "Reposicionar foto",
  "avatar.picker.editInUse":
    "Esta foto está a ser usada como a tua {usedAs}. O novo enquadramento também aparece aí.",
  "avatar.picker.editError":
    "Não foi possível guardar o novo enquadramento. Tenta novamente.",

  // ── WorkItemEditor ─────────────────────────────────────────────────────────
  "workItem.error.generic":
    "Não conseguimos adicionar essa imagem. Tenta novamente.",
  "workItem.imagePlaceholder": "Trabalho",
  "workItem.uploading": "A carregar…",
  "workItem.change": "Mudar",
  "workItem.add": "Adicionar imagem",
  "workItem.removeImage": "Remover imagem",
  "workItem.categoryPlaceholder": "Categoria (ex.: Identidade)",
  "workItem.categoryLabel": "Categoria do trabalho",
  "workItem.titlePlaceholder": "Título",
  "workItem.titleLabel": "Título do trabalho",
  "workItem.yearPlaceholder": "Ano",
  "workItem.yearLabel": "Ano do trabalho",
  "workItem.linkPlaceholder": "Link (opcional, ex.: https://bandcamp.com/…)",
  "workItem.linkLabel": "Link do trabalho",
  "workItem.secondLinkPlaceholder":
    "Segundo link (opcional, ex.: https://bandcamp.com/…)",
  "workItem.secondLinkLabel": "Segundo link do trabalho",
  "workItem.linkedNote":
    "Leva a uma página da QueerPulse. Não podes editá-lo aqui.",
  "workItem.addSecondLink": "Adicionar um segundo link",
  "workItem.removeSecondLink": "Remover o segundo link",
  "workItem.remove": "Remover",

  // ── Estados da página de perfil (ProfilePage) ──────────────────────────────
  "profile.loading": "A carregar o perfil…",
  "profile.blocked.title": "Este perfil não está disponível",
  "profile.blocked.description":
    "Bloqueaste esta pessoa, por isso o perfil dela está escondido. Podes desbloqueá-la a partir das tuas conexões a qualquer momento.",
  "profile.blocked.manageAction": "Gerir pessoas bloqueadas",
  "profile.goBack": "Voltar atrás",
  "profile.notFound.title": "Este perfil não está aqui",
  "profile.notFound.description":
    "O perfil pode ter passado a privado, a pessoa pode ter saído ou este link pode estar desatualizado. Do teu lado está tudo bem.",
  "profile.notFound.backAction": "Voltar a Pessoas",
  "profile.loadError.title": "Não conseguimos carregar o teu perfil",
  "profile.loadError.description":
    "Algo correu mal ao obter o teu perfil. Verifica a tua ligação e tenta novamente.",
  "profile.loadError.retryAction": "Tentar novamente",
  "profile.backToRoom": "Voltar a Pessoas",
  // Rótulos do link de regresso para as outras páginas de onde um perfil pode
  // ser aberto (ver profileBackTarget.ts); "generic" cobre o que não tem mapa.
  "profile.backTo.generic": "Voltar",
  "profile.backTo.home": "Voltar à página inicial",
  "profile.backTo.communities": "Voltar às comunidades",
  "profile.backTo.community": "Voltar à comunidade",
  "profile.backTo.forum": "Voltar ao fórum",
  "profile.backTo.thread": "Voltar à conversa",
  "profile.backTo.gatherings": "Voltar aos eventos",
  "profile.backTo.gathering": "Voltar ao evento",
  "profile.backTo.events": "Voltar aos eventos",
  "profile.backTo.event": "Voltar ao evento",
  "profile.backTo.feed": "Voltar ao feed",
  "profile.backTo.messages": "Voltar às mensagens",
  "profile.backTo.search": "Voltar à pesquisa",
  "profile.backTo.directory": "Voltar ao diretório",
  "profile.backTo.connections": "Voltar às tuas conexões",
  "profile.backTo.calendar": "Voltar ao calendário",
  "profile.backTo.changemakers": "Voltar aos Changemakers",
  "profile.previewBanner":
    "Estás a pré-visualizar o teu perfil como <strong>visitante</strong>.",
  "profile.exitPreview": "Sair da pré-visualização",

  // ── Cabeçalho do perfil (ProfileSections) ──────────────────────────────────
  "profile.hero.verifiedBadge": "Pessoa verificada",
  "profile.hero.viewPhotoAria": "Ver foto de {name}",
  "profile.hero.curatorLink": "Curadoria do Cinema: ver perfil de programação",
  "profile.hero.memberSince": "Nesta comunidade desde {since}",
  "profile.hero.location": "{hood}, Lisboa",
  "profile.hero.editCta": "Editar perfil",
  "profile.hero.previewCta": "Ver como visitante",
  // Short labels for the phone profile's paired action buttons, where
  // each button gets about 11 characters; where the short label is part of the
  // full wording (Edit, Vouch), the full wording is the aria-label.
  "profile.hero.editShort": "Editar",
  "profile.hero.previewShort": "Visualizar",
  "profile.hero.vouchShort": "Dar voto",
  "profile.hero.vouchedShort": "Voto dado",
  // The profile hero's top-right toolbar (Edit, View as visitor, "...").
  "profile.hero.toolbarAria": "Ações do perfil",
  "profile.hero.connectCta": "Conectar",
  // PRD-03. Quando esta pessoa já pediu ligação, o cabeçalho responde-lhe em
  // vez de oferecer outro olá que o servidor recusaria.
  "profile.hero.acceptRequestCta": "Aceitar o pedido de {first}",
  "profile.hero.declineRequestCta": "Recusar com delicadeza",
  "profile.hero.vouchedFor": "Deste um voto de confiança a {first}",
  "profile.hero.withdrawVouchCta": "Retirar voto de confiança",
  "profile.hero.vouchForCta": "Dar um voto de confiança a {first}",
  // Nota de perfil limitado (PRD-203). Uma fronteira respeitada, nunca uma
  // repreensao a quem visita. O ramo privado NAO promete mais conteudo: um
  // perfil privado continua privado mesmo para quem tem ligacao.
  // Nota de reencaminhamento (PRD-204). Diz os DOIS nomes de utilizador, para
  // que quem seguiu uma ligacao antiga perceba que o endereco mudou.
  // "Encaminhado" descreve a ligacao, nao quem le.
  "profile.moved.body":
    "Seguiste uma ligação para @{oldSlug}. Esse nome de utilizador mudou. Agora está aqui: @{slug}.",
  "profile.moved.announcement": "Encaminhado de @{oldSlug} para @{slug}.",
  "profile.moved.ariaLabel":
    "Encaminhado a partir de um nome de utilizador antigo",
  "profile.moved.dismiss": "Fechar esta nota",
  "profile.limited.ariaLabel": "Sobre este perfil",
  "profile.limited.network.title": "{name} partilha mais com as suas conexões",
  "profile.limited.network.body":
    "O resto deste perfil fica visível quando tiverem uma conexão.",
  "profile.limited.private.title": "{name} mantém o perfil privado",
  "profile.limited.private.body":
    "É o que toda a gente vê. {name} fala com as pessoas quando estiver pronte, por isso os novos pedidos de ligação estão desligados neste perfil.",
  "profile.limited.generic.title": "Este perfil tem mais",
  "profile.limited.generic.body":
    "{name} partilha o resto com um círculo mais pequeno.",
  "profile.limited.askToConnect": "Pedir conexão",
  "profile.limited.answerRequest": "Responder ao pedido de {name}",
  "profile.limited.requestSent":
    "Já pediste conexão. {name} vai ver o pedido da próxima vez que vier.",
  "profile.hero.levelLabel": "Nível {number}",
  "profile.hero.badgesChip": "{earned} / {total} emblemas",
  "profile.hero.perksChip": "{count} vantagens",
  "profile.hero.perksTitle": "Vantagens",
  "profile.hero.hearPronunciation": "Ouvir como se diz o nome de {name}",
  "profile.hero.notHereFor.label": "Não estou aqui para",
  "profile.hero.writtenBy.en": "{name} escreveu isto em inglês",
  "profile.hero.writtenBy.pt": "{name} escreveu isto em português",

  // ── Cartão de contactos em comum (ProfileMutualsCard) ───────────────────────
  "profile.mutuals.title": "Conexões em comum",
  "profile.mutuals.one": "Têm <strong>{nameA}</strong> em comum.",
  "profile.mutuals.two":
    "Têm <strong>{nameA}</strong> e <strong>{nameB}</strong> em comum.",
  "profile.mutuals.many":
    "Têm <strong>{nameA}</strong>, <strong>{nameB}</strong> e mais {othersCount} em comum.",

  // ── Modal "Dizer olá" (ProfileHelloModal) ───────────────────────────────────
  "profile.hello.title": "Dizer olá a {first}",
  "profile.hello.intro":
    "Escolhe o que te trouxe até aqui, ou começa já a escrever.",
  "profile.hello.reasonsLabel": "O que te trouxe até aqui",
  "profile.hello.draftTemplate":
    'Olá {first}, vi que estás disponível para "{reason}" e quis dizer olá. ',
  "profile.hello.draftLabel": "A tua mensagem",
  "profile.hello.draftPlaceholder": "Escreve o que te apetecer.",
  "profile.hello.cancel": "Cancelar",
  "profile.hello.send": "Enviar",
  "profile.hello.sentToast": "Enviado. {first} costuma responder em breve.",
  "profile.hello.errorToast":
    "Não foi possível abrir a mensagem. Tenta novamente.",

  // ── Barra lateral do perfil (ProfileRail, Task 3) ───────────────────────────
  "profile.railLabel": "Resumo do perfil de {name}",
  "profile.nav.title": "Secções",
  "profile.nav.label": "Ir para uma secção",
  "profile.nav.openTo": "Disponível para",
  "profile.nav.board": "No quadro de trocas",
  "profile.nav.work": "Trabalho em destaque",
  "profile.nav.subprofiles": "Também trabalha como",
  "profile.nav.communities": "Comunidades",
  "profile.nav.places": "Lugares",
  "profile.nav.placesAwaiting_one":
    "{count} convite de equipa à espera da tua resposta",
  "profile.nav.placesAwaiting_other":
    "{count} convites de equipa à espera da tua resposta",
  "profile.nav.skills": "Competências e ofertas",
  "profile.nav.groups": "Grupos e círculos",
  "profile.nav.shapings": "O que me marcou",
  "profile.nav.activity": "Atividade recente",
  "profile.nav.related": "Pessoas por perto",
  "profile.nav.events": "Eventos",
  "profileEvents.selfTitle": "Eventos que <em>organizas</em>",
  "profileEvents.visitorTitle": "Eventos que {firstName} <em>organiza</em>",
  "profileEvents.upcomingLabel": "Próximos eventos",
  "profileEvents.cohostTag": "Coorganização",
  "profileEvents.showMore_one": "Ver mais {count}",
  "profileEvents.showMore_other": "Ver mais {count}",
  "profileEvents.showFewer": "Ver menos",
  "profileEvents.pastToggle": "Eventos passados",
  "profileEvents.noUpcoming": "{firstName} não tem nada marcado.",
  "profileEvents.selfNoUpcoming": "Não tens nada marcado.",
  "profileEvents.selfEmpty":
    "Quando organizares ou coorganizares um evento, aparece aqui.",
  "profileEvents.hostCta": "Organizar um evento",
  "profileEvents.loadError.title":
    "Não conseguimos carregar <em>estes eventos</em>",
  "profileEvents.loadError.body": "Verifica a ligação e tenta de novo.",
  "profileEvents.loadError.serverBody":
    "O nosso servidor teve um problema ao carregar estes eventos. Tenta de novo daqui a pouco.",

  // ── Sinais de confiança + explicação (ProfileTrustSignals, ProfileTrustModal — Task 4) ──
  "profile.trust.verified": "Identidade verificada",
  "profile.trust.staff": "Equipa",
  "profile.trust.vouchCount_one": "{count} voto de confiança",
  "profile.trust.vouchCount_other": "{count} votos de confiança",
  "profile.trust.modalTitle": "Sinais de confiança",
  "profile.trust.modalIntro":
    "Um guia rápido sobre o que vais ver no perfil de alguém.",
  "profile.trust.verifiedDescription":
    "A identidade desta pessoa foi confirmada pela QueerPulse.",
  "profile.trust.staffDescription":
    "Esta pessoa faz parte da equipa da QueerPulse.",
  "profile.trust.vouchesTerm": "Votos de confiança",
  "profile.trust.vouchesDescription":
    "Pessoas da comunidade que deram pessoalmente um voto de confiança para que esta pessoa entrasse.",

  // ── Menu de definições do perfil (ProfileSettingsMenu) ──────────────────────
  "profile.rail.settingsMenuAria": "Definições do perfil",
  "profile.rail.whoSeesWhat": "Quem vê o quê",
  "profile.rail.bringMeBack": "Voltar a ficar visível",
  "profile.rail.hideMe24h": "Ocultar perfil 24h",
  "profile.rail.yourData": "Os teus dados",
  "profile.rail.showQr": "Mostrar código QR",
  "profile.rail.hideToast.hidden":
    "O teu perfil fica oculto durante as próximas 24 horas.",
  "profile.rail.hideToast.visible": "O teu perfil volta a ficar visível.",
  "profile.rail.hideToast.failedHide":
    "Não conseguimos guardar. O teu perfil continua visível para as outras pessoas. Tenta outra vez daqui a pouco.",
  "profile.rail.hideToast.failedUnhide":
    "Não conseguimos guardar. O teu perfil continua escondido das outras pessoas. Tenta outra vez daqui a pouco.",

  // ── Modal do código QR do perfil (ProfileQrModal) ────────────────────────────
  "profile.qr.title": "O código QR do teu perfil",
  "profile.qr.intro": "Digitaliza para abrir o teu perfil.",
  "profile.qr.save": "Guardar nas fotos",
  "profile.qr.doneCta": "Concluído",

  // ── Linha de estatísticas + separadores de conteúdo (ProfileStatsRow, ProfileTabBar) ──
  "profile.stats.vouches": "Votos de confiança",
  "profile.stats.communities": "Comunidades",
  "profile.stats.personas": "Personas",
  "profile.tabs.about": "Sobre",
  "profile.tabs.work": "Trabalho",
  "profile.tabs.community": "Comunidade",
  "profile.tabs.activity": "Atividade",
  "profile.tabs.ariaLabel": "Secções do perfil",
  // Fallback shown inside a mobile profile tab whose sections all rendered
  // nothing (MobileProfileTabEmptyState). Deliberately tab-agnostic: it backs
  // all four tabs from one set of keys, and only the owner is offered a way
  // to act on it.
  "profile.tabs.empty.title": "Ainda não há nada aqui",
  "profile.tabs.empty.descriptionSelf":
    "Tudo o que adicionares aqui aparece no teu perfil.",
  "profile.tabs.empty.descriptionPublic":
    "{first} ainda não adicionou nada a esta secção.",
  "profile.tabs.empty.cta": "Editar perfil",

  // ── Secção de comunidades (ProfileCommunities) ──────────────────────────────
  "profile.communities.title": "Comunidades",
  "profile.communities.subtitleSelf":
    "Comunidades que estás a destacar no teu perfil.",
  "profile.communities.subtitlePublic": "Comunidades de que {first} faz parte.",
  "profile.communities.role.owner": "Responsável",
  "profile.communities.role.coOwner": "Cotitular",
  "profile.communities.role.mod": "Moderação",
  "profile.communities.role.member": "Membro",
  "profile.communities.empty.title": "Destaca as tuas comunidades",
  "profile.communities.empty.description":
    "Mostra as comunidades que tens ou de que fazes parte. Escolhe quais destacar em Editar perfil.",
  "profile.communities.empty.cta": "Escolher comunidades",

  // ── Secções de conteúdo do perfil (ProfileContentSections, WorkEditor) ────
  "content.now.title": "Agora",
  "content.now.subtitle": "O que ocupa {first} agora",
  "content.now.subtitleOpenTo": "Aquilo para que {first} está disponível",
  "content.now.openLabel": "Disponível para",
  "content.now.eyebrow": "Agora mesmo",
  "content.now.emptyPrompt": "Em que andas agora?",
  "content.now.updated": "Atualizado {relative}",
  "content.now.update": "Atualizar",
  // Tem de começar exatamente por "Atualizar", o rótulo visível do botão:
  // WCAG 2.5.3 Label in Name. Ver a nota no catálogo EN.
  "content.now.updateAction": "Atualizar o teu Agora",
  "content.now.stats.hellos_one": "olá",
  "content.now.stats.hellos_other": "olás",
  "content.now.stats.replies_one": "resposta",
  "content.now.stats.replies_other": "respostas",
  "content.now.stats.window": "{days} dias",
  "content.now.visibility.open": "Toda a gente",
  "content.now.visibility.network": "A tua rede",
  "content.now.visibility.private": "Só tu",
  "content.now.history.label": "Antes disto",
  "content.now.history.count_one": "{count} estado",
  "content.now.history.count_other": "{count} estados",
  "content.now.history.ran": "{started} a {ended}",
  "content.now.chip.helloCount_one": "{count} olá",
  "content.now.chip.helloCount_other": "{count} olás",
  "content.now.chip.staleMonths": "Sem olás há {months} meses, queres trocar?",
  "content.now.chip.staleNever": "Ainda sem olás, queres trocar?",
  "content.now.explainer":
    "São estas as portas a que as pessoas podem bater para chegar até ti, com o motivo já preenchido.",
  "content.now.respondsWithin.day": "Costuma responder num dia",
  "content.now.respondsWithin.fewDays": "Costuma responder em poucos dias",
  "content.now.respondsWithin.week":
    "Costuma responder numa semana, mais ou menos",
  "content.now.edit.title": "Atualiza o teu Agora",
  "content.now.edit.statusLabel": "O que tens entre mãos",
  "content.now.edit.statusPlaceholder":
    "Uma frase ou duas sobre o que te anda a ocupar a cabeça",
  "content.now.edit.notHereForLabel": "Não estou aqui para",
  "content.now.edit.notHereForPlaceholder":
    "Coisas que preferes que não te perguntem",
  "content.now.edit.openToLabel": "Disponível para",
  "content.now.edit.save": "Guardar",
  "content.now.edit.cancel": "Cancelar",
  "content.work.title": "Trabalho em destaque",
  "content.work.subtitle": "Só alguns trabalhos, escolhidos a dedo",
  "content.work.viewLink": "Ver",
  "content.work.visitLink": "Visitar",
  "content.board.title": "No quadro de trocas",
  "content.board.subtitle": "O que {first} anda a pedir e a oferecer agora",
  "content.board.looking": "Precisa de",
  "content.board.offering": "Oferece",
  "content.board.titleRich": "No <em>quadro de trocas</em>",
  "content.board.countPillOpen_one": "{count} aberto",
  "content.board.countPillOpen_other": "{count} abertos",
  "content.board.countPillFound_one": "{count} encontrado este mês",
  "content.board.countPillFound_other": "{count} encontrados este mês",
  "content.board.postedOn": "Publicado {date}",
  "content.board.postLength_one": "Publicação de {count} dia",
  "content.board.postLength_other": "Publicação de {count} dias",
  "content.board.daysLeft_one": "Falta {count} dia",
  "content.board.daysLeft_other": "Faltam {count} dias",
  "content.board.ofWindow": "de {count}",
  "content.board.expiredQuietly": "Expirou discretamente",
  "content.board.renewCta_one": "Renovar {count} dia",
  "content.board.renewCta_other": "Renovar {count} dias",
  "content.board.repostCta": "Publicar de novo",
  "content.board.renewLimitReached":
    "Esta já foi renovada o máximo de vezes. Escreve uma nova.",
  "content.board.error.postGone":
    "Esta publicação está fechada ou já não existe. Atualiza para ver o que há no quadro agora.",
  "content.board.error.notOpen":
    "Este quadro não está aberto para ti, por isso não podes responder.",
  "content.board.error.postClosed":
    "Esta publicação está fechada. Reabre-a no editor do quadro e depois renova-a.",
  "content.board.respondCta": "Oferecer ajuda",
  "content.board.respondedLabel": "Ofereceste ajuda",
  "content.board.helloCta": "Dizer olá",
  "content.board.helloSentLabel": "Disseste olá",
  "content.board.helloAlready": "Já disseste olá sobre isto.",
  "content.board.respondNoteLabel": "Uma linha sobre como podes ajudar",
  "content.board.respondNotePlaceholder": "Acrescenta uma linha (opcional)",
  "content.board.respondSend": "Enviar",
  "content.board.respondCancel": "Cancelar",
  "content.board.offeredToHelp_one": "{names} ofereceu ajuda",
  "content.board.offeredToHelp_other": "{names} ofereceram ajuda",
  "content.board.offeredOverflow": "{names} +{count} ofereceram ajuda",
  "content.board.matchOffers":
    "<strong>{name}</strong> oferece isto no quadro de trocas",
  "content.board.matchLooking": "<strong>{name}</strong> procura isto",
  "content.board.footerRule":
    "Os pedidos duram 30 dias e as ofertas 90. Expiram discretamente.",
  "content.board.postToBoard": "Publicar no quadro",
  // Sem etiquetas de estatísticas aqui: a faixa reutiliza `content.now.stats.*`.
  // Ver a nota em inglês.
  "content.board.respondSuccess": "Enviado. {name} vai ver no quadro.",
  "content.board.respondAlready": "Já ofereceste ajuda com isto.",
  "content.board.renewSuccess_one": "Renovada. Fica ativa mais {count} dia.",
  "content.board.renewSuccess_other": "Renovada. Fica ativa mais {count} dias.",

  // ── Linha do quadro de trocas (BoardRow) ───────────────────────────────
  "profile.board.foundIt": "Encontrado, fechado",
  "profile.board.foundItWithNote": "Encontrado. {note}",
  "profile.board.markFoundCta": "Marcar como encontrado",
  "profile.board.markFoundCancel": "Cancelar",
  "profile.board.markFoundConfirm": "Confirmar",
  "profile.board.foundNoteLabel": "Nota sobre como foi encontrado",
  "profile.board.foundNotePlaceholder": "Adiciona uma nota (opcional)",
  "content.skills.title": "Competências e ofertas",
  "content.skills.subtitle":
    "Em que {first} pode ajudar e o que pode trocar no quadro",
  "content.skills.barterCta": "Ver o quadro de trocas completo",
  "content.groups.title": "Grupos e círculos",
  "content.groups.subtitle": "Onde {first} aparece na comunidade",
  "content.shapings.title": "O que me marcou",
  "content.shapings.subtitle": "Textos, filmes e momentos que me formaram.",
  "content.activity.title": "Atividade recente",
  "content.activity.subtitle": "Momentos públicos por toda a plataforma",
  // Títulos de período na linha do tempo. "Esta semana" são os últimos 7 dias.
  "content.activity.group.thisWeek": "Esta semana",
  "content.activity.group.thisMonth": "Este mês",
  "content.activity.group.earlier": "Antes disso",
  // A linha pequena por cima do nome de cada entrada, uma por `action`.
  "content.activity.verb.persona": "Publicou uma persona",
  "content.activity.verb.join": "Entrou em",
  "content.activity.verb.rsvp": "Confirmou presença em",
  "content.activity.verb.thread": "Abriu um tópico",
  "content.activity.verb.communityPost": "Publicou em",
  "content.activity.justNow": "agora mesmo",
  "content.activity.unknownTime": "há algum tempo",
  "content.activity.showMore": "Mostrar mais {count}",
  "content.activity.showLess": "Mostrar menos",
  "content.related.title": "Pessoas por perto",
  "content.related.subtitle": "Com o mesmo ofício ou o mesmo bairro.",
  // A etiqueta única de cada cartão: porque é que essa pessoa está perto de
  // QUEM é dono deste perfil, nunca de quem está a ler. Em português as formas
  // com "também" evitam a concordância de género de "ambos/ambas", que numa
  // grelha de quatro cartões estaria errada mais vezes do que certa.
  "content.related.closeness.vouchedForOwner":
    "Deu um voto de confiança a {first}",
  "content.related.closeness.ownerVouchedFor":
    "{first} deu-lhe um voto de confiança",
  "content.related.closeness.community": "Também em {name}",
  "content.related.closeness.openTo": "Também disponível para {label}",
  "content.related.closeness.craft": "Também trabalha em {label}",
  "content.related.closeness.hood": "Também vive em {name}",

  // ── Etiquetas de "o que me formou" + visibilidade (profileSections.data) ──
  "shaping.film": "Um filme",
  "shaping.book": "Um livro ou texto",
  "shaping.song": "Uma música ou álbum",
  "shaping.moment": "Um momento",
  "visibility.open": "Disponível para conexões",
  "visibility.network": "Só para a rede",
  "visibility.private": "Privado",
  "visibility.hint.open": "Qualquer pessoa na QueerPulse pode dizer olá.",
  "visibility.hint.network": "Só pessoas com quem já tens uma conexão.",
  "visibility.hint.private": "É preciso pedir uma apresentação primeiro.",

  // ── Campos de edição de perfil (EditableProfileHero, profileEditControls) ──
  "profileEdit.field.statusVisibility": "Estado e visibilidade",
  "profileEdit.field.name": "Nome",
  "profileEdit.field.firstNameLabel": "Nome próprio",
  "profileEdit.field.firstPlaceholder": "Nome",
  "profileEdit.field.lastNameLabel": "Apelido",
  "profileEdit.field.lastPlaceholder": "Apelido",
  "profileEdit.field.pronouns": "Pronomes",
  "profileEdit.field.neighbourhood": "Bairro",
  "profileEdit.field.neighbourhoodPlaceholder": "Escolhe a tua zona",
  "profileEdit.field.neighbourhoodSearchPlaceholder": "Pesquisa zonas",
  // ── Seletor de bairro. Os nomes dos lugares são nomes próprios e nunca são
  //    traduzidos (i18n sweep §6); só os títulos dos grupos e a saída de
  //    emergência abaixo é que são chrome.
  "profileEdit.field.neighbourhoodGroup.bairro": "Bairros",
  "profileEdit.field.neighbourhoodGroup.freguesia": "Freguesias",
  "profileEdit.field.neighbourhoodGroup.other": "Fora da lista",
  "profileEdit.field.neighbourhoodOther": "Noutro sítio…",
  "profileEdit.field.neighbourhoodOtherPlaceholder": "Onde vives",
  "profileEdit.field.neighbourhoodBackToList": "Escolher da lista",
  "profileEdit.field.bio": "Biografia",
  "profileEdit.field.bioHelp":
    "A versão mais longa, na tua página de perfil. Se deixares a biografia curta em branco, o teu cartão no diretório usa o início desta. Escreve @ para mencionar uma pessoa, c/ uma comunidade, e/ um evento ou t/ um tópico do fórum, e transforma-se numa ligação.",
  "profileEdit.field.tags": "Etiquetas",
  // ── Seletor de área e função (WorkFieldPicker) ──────────────────────────────
  // Aparece em três sítios — o editor de perfil, o passo "o que fazes" do
  // onboarding e Definições → Interesses — por isso o vocabulário tem de ler
  // sempre igual.
  "profileEdit.work.label": "O que fazes",
  "profileEdit.work.help":
    "Público. Aparece no teu perfil e é assim que as pessoas te encontram em “O que fazem” e “Profiss\u00e3o” no diret\u00f3rio.",
  "workPicker.matchingFieldsHeading": "Áreas encontradas",
  "workPicker.matchingRolesHeading": "Funções encontradas",
  "workPicker.searchPlaceholder": "O teu trabalho, como enfermeira",
  "workPicker.searchAriaLabel": "Pesquisar áreas e funções",
  "workPicker.noMatch":
    "Nenhuma área ou função corresponde a “{query}”. Tenta outra palavra, ou explora por área abaixo.",
  "workPicker.showAll": "Mostrar todas as áreas e funções",
  "workPicker.showOnlyPicks": "Mostrar só as minhas escolhas",
  "workPicker.picksHeading": "As tuas escolhas",
  "workPicker.browseHeading": "Ou explora por área",
  "workPicker.groupPickCount_one": "{count} escolhida",
  "workPicker.groupPickCount_other": "{count} escolhidas",
  "workPicker.group.lifeStage": "A estudar, a cuidar ou entre empregos",
  "workPicker.removePick": "Remover {label}",
  "workPicker.unlistedNote":
    "Só tu e as tuas conexões veem isto. O trabalho sexual ainda carrega estigma, e uma lista que qualquer pessoa pudesse pesquisar poderia expor-te, por isso fica fora da pesquisa de pessoas, dos filtros, das sugestões e dos cartões do diretório.",
  "profileEdit.field.addSkillPlaceholder": "Pesquisa competências…",
  "profileEdit.field.links": "Links",
  "profileEdit.field.photo": "Foto",
  "profileEdit.field.lookingFor": "À procura de",
  "profileEdit.customPronounPlaceholder": "personalizado…",
  "profileEdit.customPronounsLabel": "Pronomes personalizados",
  "profileEdit.searchTagPlaceholder": "Pesquisa competências…",
  "profileEdit.popularTagsLabel": "Populares",

  // ── Modal de todas as etiquetas (ProfileTagBrowserModal) ──────────────────
  "profileEdit.tagBrowser.open": "Ver todas",
  "profileEdit.tagBrowser.title": "Todas as etiquetas",
  "profileEdit.tagBrowser.selectedCount_one": "{count} etiqueta no teu perfil",
  "profileEdit.tagBrowser.selectedCount_other":
    "{count} etiquetas no teu perfil",
  "profileEdit.tagBrowser.searchLabel": "Pesquisar etiquetas",
  "profileEdit.tagBrowser.searchPlaceholder": "Pesquisa etiquetas…",
  "profileEdit.tagBrowser.noMatches":
    "Nenhuma etiqueta corresponde a “{query}”.",
  "profileEdit.tagBrowser.done": "Concluído",
  "profileEdit.tagCategory.design": "Design e criação visual",
  "profileEdit.tagCategory.words": "Palavras e comunicação",
  "profileEdit.tagCategory.tech": "Tecnologia",
  "profileEdit.tagCategory.community": "Comunidade, cuidado e organização",
  "profileEdit.tagCategory.practical": "Prático e profissional",
  "profileEdit.tagCategory.performance": "Música e performance",
  "profileEdit.addTagLabel": "Adicionar uma etiqueta",
  "profileEdit.removeTagLabel": "Remover {tag}",
  "profileEdit.visibilityGroupLabel": "Visibilidade do perfil",
  "profileEdit.discardConfirm":
    "Tens alterações por guardar. Descartá-las e sair da edição?",
  "profileEdit.validation.nameRequired": "Introduz o teu nome próprio.",
  "profileEdit.validation.invalidUrl":
    "Isto não parece um link ou identificador válido.",

  // ── Pronúncia, biografia em português, nota de limites (ProfileEditDetailFields) ──
  "profileEdit.pronunciation.label": "Pronúncia do nome",
  "profileEdit.pronunciation.help":
    "Escreve como soa, para que as pessoas acertem na pronúncia. Aparece junto ao teu nome com um botão para ouvir.",
  "profileEdit.pronunciation.placeholder": "ex.: kuh-tuh-RI-nuh",
  "profileEdit.pronunciation.hear": "Ouvir",
  "profileEdit.bioPt.label": "Biografia em português",
  "profileEdit.bioPt.help":
    "Uma versão opcional da tua biografia em português. Se adicionares uma, quem visita pode alternar entre idiomas. Escreve @ para mencionar uma pessoa, c/ uma comunidade, e/ um evento ou t/ um tópico do fórum, e isso passa a ser uma ligação.",
  "profileEdit.bioPt.placeholder":
    "Escreve-a em português se quiseres que as pessoas possam alternar.",
  "profileEdit.notHereFor.label": "Não estou aqui para",
  "profileEdit.notHereFor.help":
    "Um limite que gostarias que as pessoas conhecessem antes de te contactarem.",
  "profileEdit.notHereFor.placeholder": "ex.: Networking para o meu emprego",

  // ── Campo de biografia curta (ProfileShortBioField) ────────────────────────
  "profileEdit.shortBio.label": "Biografia curta",
  "profileEdit.shortBio.help":
    "A linha que as pessoas leem no diretório de Pessoas, antes de abrirem o teu perfil.",
  "profileEdit.shortBio.placeholder":
    "Uma ou duas linhas sobre quem és e o que procuras.",
  "profileEdit.shortBio.counter": "{length} / {max}",
  // Vem a seguir ao contador "{length} / {max}", por isso abre com o seu
  // próprio separador em vez de um travessão.
  "profileEdit.shortBio.overLimit":
    "· o teu cartão mostra só as primeiras duas linhas",

  // ── Estado "Agora" + Disponível para (ProfileNowField, OpenToEditor) ───────
  "profileEdit.now.label": "Agora",
  "profileEdit.now.help":
    "O que te ocupa neste momento. Muda sempre que quiseres. Se deixares vazio, esta secção não aparece no teu perfil.",
  "profileEdit.now.placeholder":
    "A acabar um fanzine, a aprender a soldar, à procura de sala de ensaio…",
  "profileEdit.openTo.label": "Disponível para",
  "profileEdit.openTo.help":
    "O que te interessa receber agora. As pessoas podem tocar num destes para te contactar precisamente sobre isso.",
  "profileEdit.openTo.presetsLabel": "Coisas para que estás disponível",
  "profileEdit.openTo.addPlaceholder": "Ou diz à tua maneira…",
  "profileEdit.openTo.addLabel": "Adicionar algo para que estás disponível",
  "profileEdit.openTo.removeLabel": "Remover {label}",

  // ── À procura de (LookingForEditor) ─────────────────────────────────────────
  "profileEdit.lookingFor.heading": "O que procuras aqui?",
  "profileEdit.lookingFor.helper": "Seleciona as que quiseres.",
  "profileEdit.lookingFor.toggleLabel": "Mostrar no meu perfil o que procuro",

  // ── Barra de edição (ProfileEditBar) ────────────────────────────────────────
  "profileEdit.bar.unsaved":
    "Estás a editar o teu perfil, alterações por guardar",
  "profileEdit.bar.unsavedIn": "Alterações por guardar em {sections}",
  "profileEdit.bar.discard": "Descartar",
  "profileEdit.bar.goBack": "Voltar",
  "profileEdit.bar.saving": "A guardar…",
  "profileEdit.bar.tryAgain": "Tentar novamente",
  "profileEdit.bar.save": "Guardar perfil",
  "profileEdit.bar.savedBanner":
    "Guardado. <strong>O teu perfil está atualizado.</strong>",

  // ── Links sociais (SocialLinksRow, SocialLinksEditor) ──────────────────────
  "social.addLinks": "Adicionar links",
  "social.editLinksLabel": "Editar os teus links",
  "social.editLinks": "Editar",
  "social.platformLabel": "Plataforma do link",
  "social.linkFor": "Link de {platform}",
  "social.removeLinkFor": "Remover link de {platform}",
  "social.addLink": "Adicionar um link",
  "social.other": "Outro link",

  // ── Editor de trabalho (WorkEditor) ─────────────────────────────────────────
  "profileEdit.work.add": "Adicionar trabalho",

  // ── Editor do quadro de trocas (BoardEditor) ────────────────────────────────
  "profileEdit.board.subtitle": "O que estás a pedir e a oferecer agora",
  "profileEdit.board.add": "Adicionar ao quadro",
  "profileEdit.board.kindLabel": "A pedir ou a oferecer",
  "profileEdit.board.titlePlaceholder": "ex.: Um estúdio emprestado",
  "profileEdit.board.titleLabel": "O que procuras ou ofereces",
  "profileEdit.board.removeLabel": "Remover {title}",
  "profileEdit.board.tagsLabel": "Etiquetas de correspondência",
  "profileEdit.board.tagsHelp":
    "Escolhe algumas palavras. Quando a publicação de alguém combina com a tua, as duas pessoas veem a correspondência.",
  "profileEdit.board.tagsPlaceholder": "Pesquisa etiquetas…",

  // ── Editor de competências (SkillsEditor) ───────────────────────────────────
  "profileEdit.skills.subtitle":
    "Aquilo em que podes ajudar e que podes trocar no quadro de trocas",
  "profileEdit.skills.add": "Adicionar",
  "profileEdit.skills.namePlaceholder": "Uma competência ou serviço…",
  "profileEdit.skills.nameLabel": "Competência ou serviço",
  "profileEdit.skills.metaPlaceholder": "Detalhe (opcional)",
  "profileEdit.skills.metaLabel": "Detalhe da competência",
  "profileEdit.skills.removeLabel": "Remover {name}",

  // ── Editor de grupos (GroupsEditor) ─────────────────────────────────────────
  "profileEdit.groups.subtitle":
    "Grupos, círculos e coletivos de que fazes parte",
  "profileEdit.groups.add": "Adicionar um grupo",
  "profileEdit.groups.namePlaceholder": "Nome do grupo ou círculo",
  "profileEdit.groups.nameLabel": "Nome do grupo",
  "profileEdit.groups.rolePlaceholder": "O teu papel",
  "profileEdit.groups.roleLabel": "O teu papel",
  "profileEdit.groups.removeLabel": "Remover {name}",

  // ── Editor do que te formou (ShapingsEditor) ────────────────────────────────
  "profileEdit.shapings.subtitle":
    "Até um filme, um livro, uma música e um momento que te formaram",
  "profileEdit.shapings.titlePlaceholder": "Título",
  "profileEdit.shapings.titleLabel": "Título: {label}",
  "profileEdit.shapings.notePlaceholder": "Porque te ficou na memória",
  "profileEdit.shapings.noteLabel": "Nota: {label}",

  // ── Linha de votos de confiança no cabeçalho (HeroVouchRow) ────────────────
  "hero.vouch.namesPlusYou": "{names}, e também de ti",
  "hero.vouch.anonymous": "Pessoa anónima",
  "hero.vouch.by": "Com voto de confiança de <b>{names}</b>.",
  "hero.vouch.byYouOnly":
    "Para já, só <b>tu</b> deste um voto de confiança a {first}.",
  // A legenda curta: dois nomes e o resto num botão que abre a lista completa.
  // `{others}` é esse botão ("8 outras pessoas").
  "hero.vouch.byAndOthers":
    "Com voto de confiança de <b>{names}</b> e de {others}.",
  "hero.vouch.byAndOthersPlusYou":
    "Com voto de confiança de <b>{names}</b>, de <b>ti</b> e de {others}.",
  "hero.vouch.others_one": "{count} outra pessoa",
  "hero.vouch.others_other": "{count} outras pessoas",
  // A bolha redonda "+N" no fim da pilha de rostos abre a lista.
  "hero.vouch.showAll_one": "Mostrar a pessoa que deu voto de confiança",
  "hero.vouch.showAll_other":
    "Mostrar as {count} pessoas que deram voto de confiança",
  "hero.vouch.rosterLabel": "Quem deu voto de confiança",
  "hero.vouch.rosterPartial": "A mostrar {shown} de {total}",
  "hero.vouch.showLess": "Mostrar menos",
  "hero.vouch.onlyNumberMatters":
    "Um rosto conhecido deu-lhe um voto de confiança.",
  "hero.vouch.onlyNumberMattersSelf":
    "Um rosto conhecido deu-te um voto de confiança.",
  // Ramo só-com-número (PRD-201): quem esconde a lista continua a receber o
  // número verdadeiro, por isso o herói diz o número em vez de cair no ramo
  // vazio e afirmar que não há nenhum.
  "hero.vouch.countOnly_one": "<b>{count} pessoa</b> deu um voto de confiança.",
  "hero.vouch.countOnly_other":
    "<b>{count} pessoas</b> deram um voto de confiança.",
  "hero.vouch.namesHidden": "Os nomes são privados. Só o número é público.",
  "hero.vouch.namesHiddenSelf":
    "Só tu vês quem te deu voto de confiança. Quem visita vê só o número.",
  "hero.vouch.emptySelf":
    "Ainda sem votos de confiança. Vão aparecer aqui quando pessoas que te conhecem juntarem o seu nome. É o único número que importa.",
  "hero.vouch.emptyOther":
    "Ainda ninguém deu um voto de confiança a {first}. Se conheces esta pessoa, o teu pode ser o primeiro.",
  // A pista de confiança relativa a quem está a ver. Só aparece a partir de
  // um, e o backend nem sequer a envia quando esta pessoa escondeu a lista de
  // quem lhe deu voto de confiança.
  "hero.vouch.mutualVouchers_one":
    "{count} pessoa que conheces deu voto de confiança",
  "hero.vouch.mutualVouchers_other":
    "{count} pessoas que conheces deram voto de confiança",

  // ── Linha de intenção "Aqui para" (ProfileHero) ─────────────────────────────
  "hero.hereFor.label": "Aqui para",
  "hero.hereFor.hintPublic": "visível no teu perfil",
  "hero.hereFor.hintPrivate": "só tu consegues ver",

  // ── Linha de etiquetas do hero (ProfileHeroMain) ────────────────────────────
  "hero.tags.label": "Etiquetas",

  // ── Linha "trabalha em" do hero (ProfileWorkRow) ────────────────────────────
  "hero.worksIn.label": "Trabalha em",

  // ── Página de perfil público (PublicProfilePage) ────────────────────────────
  // ── /public-profile/:slug — o perfil público, visível sem sessão ──────────
  // O texto de "não encontrado" é essencial: um perfil não publicado, uma
  // pessoa desativada e um slug que nunca existiu têm de ler exatamente igual.
  // Nada aqui pode sugerir que alguém está cá mas escondido — isso tornaria
  // esta página uma forma de confirmar que uma pessoa está no QueerPulse.
  "publicBySlug.meta.title": "{name} · QueerPulse",
  "publicBySlug.aboutHeading": "Sobre",
  "publicBySlug.linksHeading": "Noutros sítios",
  "publicBySlug.workHeading": "Trabalho",
  "publicBySlug.activityHeading": "Atividade recente",
  "publicBySlug.activityEmpty": "Ainda não há nada público por aqui.",
  "publicBySlug.joinTitle": "Entra pela mão de alguém da comunidade",
  "publicBySlug.joinBody":
    "Um sítio onde a Lisboa queer se junta: sem anúncios, sem algoritmo. Precisas de alguém que te traga, ou podes pedir-nos diretamente.",
  "publicBySlug.notFound.metaTitle": "Não encontrado · QueerPulse",
  "publicBySlug.notFound.title": "Não há nada neste link",
  "publicBySlug.notFound.description":
    "Não há nada para mostrar aqui. Vale a pena confirmares o endereço que seguiste.",
  "publicBySlug.notFound.backCta": "Ir para a QueerPulse",

  "publicProfile.hereForTitle": "Para que <em>estou aqui</em>",
  "publicProfile.visiblePublicly": "Visível publicamente",
  "publicProfile.writing.heading": "Escrita <em>pública</em>",
  "publicProfile.writing.meta_one": "{count} texto · Revista QueerPulse",
  "publicProfile.writing.meta_other": "{count} textos · Revista QueerPulse",
  "publicProfile.hosting.heading": "Eventos <em>públicos</em>",
  "publicProfile.hosting.meta": "Eventos abertos a qualquer pessoa",
  "publicProfile.locked.postsHeading": "Publicações e <em>mensagens</em>",
  "publicProfile.membersOnly": "Só para pessoas da comunidade",
  "publicProfile.locked.postsTitle":
    "Publicações, respostas e mensagens diretas são <em>só para a comunidade.</em>",
  "publicProfile.locked.postsBody":
    "A QueerPulse só mostra o dia a dia da comunidade a quem tem sessão iniciada, para proteger as pessoas. Junta-te e o feed de {first} abre-se de imediato, e também passas a poder enviar mensagem a {first}.",
  "publicProfile.locked.connectionsHeading": "Conexões",
  "publicProfile.locked.connectionsTitle":
    "Quem {first} conhece, <em>em privado.</em>",
  "publicProfile.locked.connectionsBody":
    "Para proteger as redes das pessoas da comunidade, as listas de conexões ficam privadas. Entra para veres as conexões que tens em comum com {first}.",
  "publicProfile.bottomCta.title": "Queres <em>ver tudo?</em>",
  "publicProfile.bottomCta.body":
    "A QueerPulse cresce através de votos de confiança. {firstName} pode dar-te um voto de confiança se já se conheceram pessoalmente. Ou junta-te à QueerPulse diretamente através da nossa equipa.",

  // ── Secções de perfil público (PublicProfileSections) ──────────────────────
  "publicProfile.preview.ownerLabel":
    "Pré-visualização do teu perfil público · é assim que quem não é da comunidade te veria",
  "publicProfile.preview.notYet":
    "Os perfis públicos ainda não estão abertos. Esta pré-visualização só é visível para ti.",
  "publicProfile.pill.live": "Ativo",
  "publicProfile.pill.off": "Inativo",
  "publicProfile.preview.backToProfile": "Voltar ao teu perfil",
  "publicProfile.preview.guestLabel":
    "Não tens sessão iniciada · a ver a <b>versão pública</b> deste perfil",
  "publicProfile.head.eyebrow": "Perfil público · @{slug}",
  "publicProfile.head.location": "<b>{hood}</b>, Lisboa",
  "publicProfile.head.memberSince": "Nesta comunidade desde <b>{since}</b>",
  "publicProfile.head.vouchedFor":
    "<b>Com voto de confiança</b> de {count} pessoas",
  "publicProfile.head.ctaNote":
    "O perfil completo de {firstName}, as publicações e as mensagens diretas ficam disponíveis assim que fizeres parte da comunidade.",

  // ── Controlo do perfil público (PublicProfileModal) ──────────────────────
  "publicProfile.control.locked.eyebrow": "Perfil público · bloqueado",
  "publicProfile.control.locked.title":
    "Um perfil público é algo que <em>se ganha com o tempo.</em>",
  "publicProfile.control.locked.lede":
    "Os perfis públicos são para quem ajuda a dar a cara pela QueerPulse: quem escreve, organiza eventos ou dinamiza a comunidade. Este é o teu ponto de situação:",
  "publicProfile.control.unlocked.eyebrow": "Perfil público · desbloqueado",
  "publicProfile.control.unlocked.title":
    "Já podes partilhar um <em>perfil público.</em>",
  "publicProfile.control.unlocked.lede":
    "Um perfil público vai permitir que quem ainda não é da comunidade encontre a tua escrita, os teus eventos e uma forma de te contactar, sem abrir o resto da comunidade.",
  "publicProfile.control.notYet":
    "Os perfis públicos ainda não estão abertos, por isso nada aqui é publicado em lado nenhum e ninguém fora da QueerPulse te vê. Guardamos o que escolheres, e é isso que vamos ativar no dia em que abrirem.",
  "publicProfile.control.switchLabel": "Mostrar um perfil público",
  "publicProfile.control.statusOn":
    "Ativo: guardado para quando os perfis públicos abrirem.",
  "publicProfile.control.statusOff": "Inativo: nada teu se torna público.",
  "publicProfile.control.viewCta": "Pré-visualizar o teu perfil público",
  "publicProfile.control.toast.hidden":
    "Guardado: o teu perfil fica só para a comunidade",
  "publicProfile.control.toast.live":
    "Guardado: vamos ativar isto quando os perfis públicos abrirem",
  "publicProfile.control.toast.failed":
    "Não conseguimos guardar. A tua preferência ficou como estava. Tenta outra vez daqui a pouco.",
  "publicProfile.control.checking.title": "A ver <em>em que ponto estás</em>",
  "publicProfile.control.checking.body":
    "Um momento. Estamos a somar as tuas contribuições, votos de confiança e tempo por aqui.",
  "publicProfile.control.error.title": "Não conseguimos verificar agora",
  "publicProfile.control.error.body":
    "Algo impediu o carregamento do teu progresso. A culpa não é tua. Tenta outra vez daqui a pouco.",
  "publicProfile.control.error.retry": "Tentar novamente",

  // ── Public-profile hero badge (PublicProfileBadge) ──────────────────────────
  "publicProfile.badge.label": "Tornar o perfil público",

  // ── Critérios de elegibilidade pública (publicFigure.ts) ───────────────────
  "publicProfile.eligibility.verified.hint":
    "Confirma a tua identidade para que se saiba que és mesmo tu.",
  "publicProfile.eligibility.tenure.label": "Uma temporada na QueerPulse",
  "publicProfile.eligibility.tenure.hint":
    "Os perfis públicos abrem depois dos teus primeiros 90 dias aqui.",
  "publicProfile.eligibility.tenure.remaining_one": "falta {count} dia",
  "publicProfile.eligibility.tenure.remaining_other": "faltam {count} dias",
  "publicProfile.eligibility.family.contribution.label": "Contribuição pública",
  "publicProfile.eligibility.family.contribution.hint":
    "Publicar textos, organizar eventos abertos e criar personas",
  "publicProfile.eligibility.family.trust.label": "Confiança da comunidade",
  "publicProfile.eligibility.family.trust.hint":
    "Votos de confiança, recomendações e conexões de outras pessoas da comunidade",
  "publicProfile.eligibility.family.participation.label":
    "Participação constante",
  "publicProfile.eligibility.family.participation.hint":
    "Ir a eventos, publicar e manter atividade recente",
  "publicProfile.eligibility.progress.pct":
    "{pct}% do caminho para um perfil público",
  "publicProfile.eligibility.gates.heading": "Primeiro, o essencial",
  "publicProfile.eligibility.families.heading": "Depois, como tudo soma",
  "publicProfile.eligibility.actions.heading": "O que te faz avançar",
  "publicProfile.eligibility.action.verify": "Confirma a tua identidade",
  "publicProfile.eligibility.action.tenure":
    "Continua a aparecer. O tempo trata disto",
  "publicProfile.eligibility.action.host":
    "Publica algo ou organiza um evento aberto",
  "publicProfile.eligibility.action.vouch":
    "Pede um voto de confiança a alguém da comunidade que te conheça",
  "publicProfile.eligibility.action.attend": "Aparece num evento ou dois",
  "publicProfile.eligibility.action.points": "+{points}",
  "publicProfile.eligibility.family.amount": "{points} / {cap}",
  "publicProfile.eligibility.standing.blocked":
    "Por agora, isto não pode abrir. Não precisas de fazer nada: vai resolver-se por si.",

  // ── Etiquetas de estatísticas do perfil público (currentUserPublic.data) ──
  "publicProfile.stat.poemsPublished": "Poemas publicados",
  "publicProfile.stat.eventsHosted": "Eventos organizados",
  "publicProfile.stat.yearsOnPlatform": "Ano na QueerPulse",
  "publicProfile.stat.membersReached": "Pessoas alcançadas",

  // ── Pré-visualização do perfil público em modo real: ainda nada publicado ───
  //    (`GET /public/profiles/:slug` responde 404 até a pessoa ligar o perfil
  //    público, por isso este é o estado normal e nunca um erro).
  "publicProfile.previewOff.title":
    "O teu perfil público ainda não está ligado",
  "publicProfile.previewOff.description":
    "Se o ligares, qualquer pessoa na internet vê o teu nome, pronomes, frase de apresentação, biografia, os links e trabalhos que escolheste mostrar e a tua atividade pública recente. Mais nada sai da parte reservada à comunidade.",
  "publicProfile.previewOff.cta": "Abrir definições de perfil",

  // ── Pesquisa global (SearchPage) ────────────────────────────────────────────
  "search.type.member": "Pessoas",
  "search.type.community": "Comunidades",
  "search.type.event": "Eventos",
  "search.type.forum": "Fórum",
  "search.type.forumPost": "Respostas do fórum",
  "search.type.business": "Negócios",
  "search.type.magazine": "Revista",
  "search.type.job": "Vagas",
  "search.type.housing": "Habitação",
  "search.type.resource": "Recursos",
  "search.type.subprofile": "Subperfis",
  "search.type.board": "Quadro",
  "search.type.topic": "Tópicos",
  "search.type.page": "Páginas",
  "search.type.all": "Tudo",
  // ── Aviso de início de sessão (SearchResults) — para quem não tem sessão iniciada em modo real ──
  "search.signInRequired.badge": "Entrar",
  "search.signInRequired.title": "A pesquisa é para <em>a comunidade</em>",
  "search.signInRequired.body":
    "Inicia sessão para pesquisar pessoas, comunidades, eventos, o fórum e negócios locais.",
  "search.recentSearches": "Pesquisas recentes",
  "search.browseTopics": "Explorar tópicos",
  "search.upcomingEvents": "Próximos eventos",
  "search.jumpTo": "Ir para <b>{name}</b>",
  "search.seeAllIn": "Ver tudo em {category}",
  // ── Paginação de uma categoria além da primeira página (SearchLoadMore, SOC-08) ──
  "search.loadMore.action": "Carregar mais resultados",
  "search.loadMore.loading": "A carregar…",
  "search.loadMore.retry": "Tentar novamente",
  "search.loadMore.failed": "Essa página não carregou.",
  "search.loadMore.end": "Não há mais resultados para esta pesquisa.",
  "search.resultCount_one": `<b>{count}</b> resultado para "<b>{query}</b>"`,
  "search.resultCount_other": `<b>{count}</b> resultados para "<b>{query}</b>"`,
  "search.empty.title": "Nada encontrado",
  "search.empty.body":
    "Tenta outra palavra: nome de uma pessoa, bairro, competência ou tipo de evento.",
  // Linhas de páginas da pesquisa, linha dos tópicos e ações do estado vazio (search.data.ts, SearchResults.tsx).
  "search.page.members.name": "Pessoas",
  "search.page.members.sub": "Encontra pessoas da comunidade",
  "search.page.communities.name": "Comunidades",
  "search.page.communities.sub": "Grupos de que podes fazer parte",
  "search.page.events.name": "Eventos",
  "search.page.events.sub": "O que vem aí perto de ti",
  "search.page.forum.name": "Fórum",
  "search.page.forum.sub": "Conversas por toda a comunidade",
  "search.page.directory.name": "Diretório de negócios locais",
  "search.page.directory.sub": "Sítios e negócios amigos de pessoas queer",
  "search.page.safeSpaces.name": "Espaços seguros verificados",
  "search.page.safeSpaces.sub":
    "Sítios avaliados e recomendados pela comunidade",
  "search.page.messages.name": "Mensagens",
  "search.page.messages.sub": "As tuas conversas diretas",
  "search.page.notifications.name": "Notificações",
  "search.page.notifications.sub": "O que te escapou",
  "search.page.profile.name": "O meu perfil",
  "search.page.profile.sub": "Como as outras pessoas te veem",
  "search.page.settings.name": "Definições",
  "search.page.settings.sub": "Conta, privacidade e preferências",
  "search.page.saved.name": "Guardados",
  "search.page.saved.sub": "Tudo o que guardaste",
  "search.page.myEvents.name": "Os meus eventos",
  "search.page.myEvents.sub": "Os eventos a que vais",
  "search.page.connections.name": "Conexões",
  "search.page.connections.sub": "As pessoas com quem tens conexão",
  "search.page.subprofiles.name": "Explorar subperfis",
  "search.page.subprofiles.sub": "O diretório de personas",
  "search.page.mySubprofiles.name": "Os meus subperfis",
  "search.page.mySubprofiles.sub": "As tuas personas profissionais",
  "search.page.magazine.name": "Revista",
  "search.page.magazine.sub": "Histórias, cultura e vozes",
  "search.page.resources.name": "Recursos",
  "search.page.resources.sub": "Guias, apoio e cuidado",
  "search.page.cinema.name": "Cinema",
  "search.page.cinema.sub": "Cinema queer, visto em conjunto",
  "search.page.studio.name": "Studio",
  "search.page.studio.sub": "Música da comunidade",
  "search.page.housing.name": "Habitação",
  "search.page.housing.sub": "Casas, colegas de casa e cooperativas",
  "search.page.about.name": "Sobre",
  "search.page.about.sub": "O que é a QueerPulse e quem está por trás",
  "search.page.roadmap.name": "Roteiro",
  "search.page.roadmap.sub": "O que vamos construir a seguir",
  "search.page.changelog.name": "Novidades",
  "search.page.changelog.sub": "O que há de novo",
  "search.page.governance.name": "Governação",
  "search.page.governance.sub": "Como se tomam as decisões",
  "search.topicPosts_one": "{posts} publicação · com curadoria",
  "search.topicPosts_other": "{posts} publicações · com curadoria",
  "search.empty.clear": "Limpar pesquisa",
  "search.empty.browseMembers": "Explorar pessoas",
  // Sem resultados num separador filtrado alarga a pesquisa a tudo.
  "search.empty.searchEverything": "Pesquisar em tudo",
  "search.loadError.title": "Não conseguimos <em>fazer essa pesquisa</em>",
  "search.loadError.body":
    "O pedido ficou sem resposta. O problema é do nosso lado e a tua pesquisa estava bem. Tenta outra vez daqui a pouco.",
  "search.hero.label": "Pesquisar",
  "search.hero.title":
    "Encontra quem ou o que quiseres <em>na comunidade.</em>",
  "search.hero.placeholder":
    "Pessoas, eventos, comunidades, publicações no quadro…",

  // ── Filtro avançado do diretório (MemberDirectoryFilterPage) ───────────────
  "directory.eyebrow": "Pessoas · filtro avançado",
  "directory.findPrefix": "Encontra",
  "directory.memberCountSuffix_one": "pessoa,",
  "directory.memberCountSuffix_other": "pessoas,",
  "directory.findSuffix": "exatamente.",
  "directory.filters.ambassadors.title": "Pessoas embaixadoras",
  "directory.filters.ambassadors.switchLabel":
    "Mostrar só pessoas embaixadoras",
  "directory.filters.ambassadors.chipLabel": "Pessoas embaixadoras",
  "directory.filters.ambassadors.focusCaption": "Área de foco",
  "directory.lead":
    "Filtra pelo que oferecem, por onde vivem e por aquilo para que estão <b>disponíveis</b>. Os dados funcionam nos dois sentidos. As pessoas aparecem aqui porque escolheram ser encontradas por estes motivos.",
  "directory.showingPrefix": "A mostrar",
  "directory.showingOf": "de",
  "directory.memberCountLabel_one": "pessoa",
  "directory.memberCountLabel_other": "pessoas",
  "directory.sortLabel": "Ordenar",
  "directory.sort.recentlyJoined": "Juntaram-se recentemente",
  "directory.sort.recentlyActive": "Com atividade recente",
  "directory.sort.closestMutuals": "Mais conexões em comum",
  "directory.sort.aToZ": "De A a Z",
  "directory.sort.mostVouched": "Com mais votos de confiança",
  "directory.removeChipLabel": "Remover {label}",
  // Nome acessivel do campo (PRD-205). Infinitivo "Procurar", a par de
  // subprofiles:directory.searchAria, para que os dois diretorios combinem.
  "directory.searchLabel": "Pesquisar pessoas por nome, profissão ou área",
  "directory.searchPlaceholder": "Nome, profissão ou área",
  "directory.emptyFiltered.title": "Ainda não há nada que corresponda",
  "directory.emptyFiltered.description":
    "Ninguém corresponde a esse nome e a esses filtros neste momento. Experimenta escrever menos letras ou tirar um filtro, e vão aparecer mais pessoas.",
  "directory.clearFiltersCta": "Limpar filtros",
  "directory.emptyAll.title": "Ainda não há pessoas aqui",
  "directory.emptyAll.description":
    "Este diretório ainda está a crescer. À medida que as pessoas se juntam à QueerPulse e escolhem ser encontradas, vão aparecer aqui. Volta cá em breve.",
  "directory.error.title": "Não conseguimos carregar o diretório",
  "directory.error.description":
    "Algo correu mal ao carregar as pessoas. O diretório não está vazio. Tenta novamente daqui a pouco.",
  "directory.error.retry": "Tentar novamente",
  "directory.loadingMore": "A carregar…",
  "directory.loadMoreCta": "Carregar mais pessoas",
  "directory.filtersCta": "Filtros",
  "directory.hideFiltersCta": "Ocultar filtros",
  "directory.filtersSheetLabel": "Filtrar pessoas",
  "directory.showResultsCta_one": "Ver {count} pessoa",
  "directory.showResultsCta_other": "Ver {count} pessoas",

  // ── Barra lateral de filtros (MemberFilterCards) ────────────────────────────
  "directory.filter.openToTitle": "Para que estão disponíveis",
  "directory.filter.hoodTitle": "Onde vivem",
  "directory.filter.identityTitle": "Identidade · autodeclarada",
  "directory.filter.languagesTitle": "Idiomas",
  // Nome acessível de uma opção de filtro com contagem. O emblema visível é
  // aria-hidden para que isto possa ser uma frase: um leitor de ecrã a ler a
  // marcação em bruto ouviria "Mentoria 7".
  "directory.filter.optionWithCount_one": "{label}, {count} pessoa",
  "directory.filter.optionWithCount_other": "{label}, {count} pessoas",
  "directory.clearAllFiltersCta": "Limpar todos os filtros",
  "directory.appliedCount_one": "{count} aplicado",
  "directory.appliedCount_other": "{count} aplicados",

  // ── Filtro de profissão (FilterProfessions) ─────────────────────────────────
  "directory.filter.whatTheyDoTitle": "O que fazem",
  "directory.filter.searchPlaceholder": "Pesquisa uma área ou profissão…",
  "directory.filter.searchAriaLabel": "Pesquisar áreas e profissões",
  "directory.filter.noFieldMatch": 'Nenhuma área corresponde a "{query}".',
  "directory.filter.professionTitle": "Profissão",
  "directory.filter.noProfessionMatch":
    'Nenhuma profissão corresponde a "{query}".',
  "directory.filter.matchingSearch":
    "Resultados da tua pesquisa em todas as áreas.",
  "directory.filter.showingWithinField_one":
    "A mostrar profissões dentro da área selecionada.",
  "directory.filter.showingWithinField_other":
    "A mostrar profissões dentro das áreas selecionadas.",
  "directory.filter.pickField":
    "Escolhe uma área acima, ou pesquisa para encontrar qualquer profissão.",

  // ── Chips de área "O que fazem" (memberDirectoryFilter.data → DISCIPLINES).
  //    O valor GUARDADO é o id estável (`design`, `tech`, …); isto é só o
  //    rótulo, resolvido ao renderizar (i18n §5.1).
  "directory.discipline.design": "Design",
  "directory.discipline.fashion": "Moda",
  "directory.discipline.editorial": "Escrita e edição",
  "directory.discipline.languages": "Línguas e tradução",
  "directory.discipline.marketing": "Marketing e comunicação",
  "directory.discipline.tech": "Tecnologia",
  "directory.discipline.engineering": "Engenharia",
  "directory.discipline.science": "Ciência e investigação",
  "directory.discipline.architecture": "Arquitetura e urbanismo",
  "directory.discipline.healthcare": "Saúde",
  "directory.discipline.care": "Cuidados",
  "directory.discipline.education": "Educação",
  "directory.discipline.legal": "Direito",
  "directory.discipline.finance": "Finanças, banca e seguros",
  "directory.discipline.people": "Pessoas e RH",
  "directory.discipline.operations": "Operações e administração",
  "directory.discipline.management": "Gestão e consultoria",
  "directory.discipline.sales": "Vendas e desenvolvimento de negócio",
  "directory.discipline.customerService": "Apoio ao cliente",
  "directory.discipline.realEstate": "Imobiliário",
  "directory.discipline.retail": "Comércio e lojas",
  "directory.discipline.food": "Restauração e gastronomia",
  "directory.discipline.hospitality": "Hotelaria e turismo",
  "directory.discipline.nightlife": "Eventos e vida noturna",
  "directory.discipline.photo": "Fotografia",
  "directory.discipline.film": "Cinema, televisão e rádio",
  "directory.discipline.performance": "Performance",
  "directory.discipline.music": "Música",
  "directory.discipline.curation": "Museus, bibliotecas e património",
  "directory.discipline.craft": "Arte e artesanato",
  "directory.discipline.beauty": "Cabelo e beleza",
  "directory.discipline.wellness": "Fitness e bem-estar",
  "directory.discipline.sport": "Desporto",
  "directory.discipline.animals": "Cuidado de animais",
  "directory.discipline.trades": "Construção e ofícios",
  "directory.discipline.manufacturing": "Indústria e produção",
  "directory.discipline.transport": "Transportes e logística",
  "directory.discipline.farming": "Agricultura, florestas e pescas",
  "directory.discipline.facilities": "Limpeza e gestão de espaços",
  "directory.discipline.security": "Segurança e emergência",
  "directory.discipline.community": "Ação social e comunidade",
  "directory.discipline.publicSector": "Administração pública",
  "directory.discipline.faith": "Religião e assistência espiritual",
  "directory.discipline.ownBusiness": "Negócio próprio",
  "directory.discipline.games": "Jogos e fandom",
  "directory.discipline.adultWork": "Trabalho sexual e conteúdo adulto",
  "directory.discipline.lifeStage": "Neste momento",

  // ── Chips de "Profissão" (memberDirectoryFilter.data → PROFESSIONS_BY_FIELD).
  //    Traduzidas como a área/atividade (não o substantivo de agente com
  //    género), seguindo o precedente já usado em economy.ts
  //    ("rateBoard.roleOption.softwareEngineer" → "Engenharia de software").
  "directory.profession.graphicDesigner": "Design gráfico",
  "directory.profession.uxDesigner": "Design de UX",
  "directory.profession.illustrator": "Ilustração",
  "directory.profession.artDirector": "Direção de arte",
  "directory.profession.editor": "Edição",
  "directory.profession.journalist": "Jornalismo",
  "directory.profession.copywriter": "Copywriting",
  "directory.profession.translator": "Tradução",
  "directory.profession.poet": "Poesia",
  "directory.profession.therapist": "Terapia",
  "directory.profession.psychologist": "Psicologia",
  "directory.profession.nurse": "Enfermagem",
  "directory.profession.gp": "Clínica geral",
  "directory.profession.physiotherapist": "Fisioterapia",
  "directory.profession.peerCounsellor": "Aconselhamento entre pares",
  "directory.profession.communityHealthWorker": "Saúde comunitária",
  "directory.profession.immigrationLawyer": "Direito de imigração",
  "directory.profession.familyLawyer": "Direito da família",
  "directory.profession.paralegal": "Apoio jurídico",
  "directory.profession.legalAdvocate": "Defesa de direitos",
  "directory.profession.teacher": "Ensino",
  "directory.profession.workshopFacilitator": "Dinamização de oficinas",
  "directory.profession.researcher": "Investigação",
  "directory.profession.tutor": "Explicações",
  "directory.profession.softwareEngineer": "Engenharia de software",
  "directory.profession.backendEngineer": "Engenharia backend",
  "directory.profession.dataScientist": "Ciência de dados",
  "directory.profession.productManager": "Gestão de produto",
  "directory.profession.marketingManager": "Gestão de marketing",
  "directory.profession.brandStrategist": "Estratégia de marca",
  "directory.profession.socialMediaManager": "Gestão de redes sociais",
  "directory.profession.contentStrategist": "Estratégia de conteúdo",
  "directory.profession.prCommunications": "Comunicação e relações públicas",
  "directory.profession.growthMarketer": "Marketing de crescimento",
  "directory.profession.communityManager": "Gestão de comunidades online",
  "directory.profession.mediaPlanner": "Planeamento de meios",
  "directory.profession.marketResearcher": "Estudos de mercado",
  "directory.profession.operationsManager": "Gestão de operações",
  "directory.profession.projectManager": "Gestão de projetos",
  "directory.profession.programmeCoordinator": "Coordenação de programas",
  "directory.profession.officeManager": "Gestão de escritório",
  "directory.profession.executiveAssistant": "Assistência executiva",
  "directory.profession.eventOperations": "Operações de eventos",
  "directory.profession.hrGeneralist": "Recursos humanos",
  "directory.profession.recruiter": "Recrutamento",
  "directory.profession.hrBusinessPartner": "Consultoria de RH",
  "directory.profession.learningDevelopment": "Formação e desenvolvimento",
  "directory.profession.deiLead": "Diversidade e inclusão",
  "directory.profession.payrollBenefits": "Salários e benefícios",
  "directory.profession.hrAdministrator": "Administração de pessoal",
  "directory.profession.accountant": "Contabilidade",
  "directory.profession.bookkeeper": "Escrituração contabilística",
  "directory.profession.financialAnalyst": "Análise financeira",
  "directory.profession.fundraiser": "Angariação de fundos e candidaturas",
  "directory.profession.accountExecutive": "Gestão de contas",
  "directory.profession.businessDevelopment": "Desenvolvimento de negócio",
  "directory.profession.customerSuccessManager": "Customer success",
  "directory.profession.portraitPhotographer": "Fotografia de retrato",
  "directory.profession.photojournalist": "Fotojornalismo",
  "directory.profession.retoucher": "Retoque fotográfico",
  "directory.profession.documentaryFilmmaker": "Realização de documentários",
  "directory.profession.filmmaker": "Realização",
  "directory.profession.cinematographer": "Direção de fotografia",
  "directory.profession.filmEditor": "Montagem de filmes",
  "directory.profession.choreographer": "Coreografia",
  "directory.profession.dancer": "Dança",
  "directory.profession.theatreMaker": "Criação teatral",
  "directory.profession.performanceArtist": "Arte da performance",
  "directory.profession.musicProducer": "Produção musical",
  "directory.profession.dj": "DJ",
  "directory.profession.sessionMusician": "Música de estúdio",
  "directory.profession.soundDesigner": "Design de som",
  "directory.profession.musicIndustryAR": "A&R",
  "directory.profession.architect": "Arquitetura",
  "directory.profession.urbanDesigner": "Design urbano",
  "directory.profession.interiorArchitect": "Arquitetura de interiores",
  "directory.profession.communityOrganiser": "Organização comunitária",
  "directory.profession.housingOrganiser": "Organização pela habitação",
  "directory.profession.housingAdvocate": "Direito à habitação",
  "directory.profession.supportCoordinator": "Coordenação de apoio",
  "directory.profession.accessibilityAdvocate": "Defesa da acessibilidade",
  "directory.profession.activist": "Ativismo",
  "directory.profession.curator": "Curadoria",
  "directory.profession.archivist": "Arquivística",
  "directory.profession.galleryDirector": "Direção de galeria",
  "directory.profession.chef": "Chefia de cozinha",
  "directory.profession.barista": "Barista",
  "directory.profession.baker": "Panificação",
  "directory.profession.supperClubHost": "Organização de jantares",
  "directory.profession.bartender": "Serviço de bar",
  "directory.profession.waiter": "Serviço de mesa",
  "directory.profession.ceramicist": "Cerâmica",
  "directory.profession.woodworker": "Marcenaria",
  "directory.profession.textileArtist": "Arte têxtil",
  "directory.profession.barber": "Barbearia",
  "directory.profession.hairdresser": "Corte e coloração de cabelo",
  "directory.profession.makeupArtist": "Maquilhagem",
  "directory.profession.nailTechnician": "Manicure e unhas",
  "directory.profession.beautician": "Estética",
  "directory.profession.tattooArtist": "Tatuagem",
  "directory.profession.piercer": "Piercing",
  "directory.profession.electrician": "Eletricidade",
  "directory.profession.plumber": "Canalização",
  "directory.profession.carpenter": "Carpintaria",
  "directory.profession.mechanic": "Mecânica",
  "directory.profession.painterDecorator": "Pintura e decoração",
  "directory.profession.constructionWorker": "Construção civil",
  "directory.profession.gardener": "Jardinagem",
  "directory.profession.homeCareWorker": "Apoio domiciliário",
  "directory.profession.childcareWorker": "Cuidados infantis",
  "directory.profession.disabilitySupportWorker": "Assistência pessoal",
  "directory.profession.personalTrainer": "Treino pessoal",
  "directory.profession.yogaTeacher": "Ensino de ioga",
  "directory.profession.massageTherapist": "Massagem",
  "directory.profession.shopAssistant": "Atendimento em loja",
  "directory.profession.receptionist": "Receção",
  "directory.profession.cleaner": "Limpeza",
  "directory.profession.securityGuard": "Segurança",
  "directory.profession.customerSupport": "Apoio ao cliente",
  "directory.profession.driver": "Condução",
  "directory.profession.deliveryRider": "Estafeta",
  "directory.profession.warehouseWorker": "Logística de armazém",
  "directory.profession.biologist": "Biologia",
  "directory.profession.ecologist": "Ecologia",
  "directory.profession.labResearcher": "Investigação laboratorial",
  "directory.profession.gameMaster": "Narração de RPG (DM/GM)",
  "directory.profession.ttrpgWriter": "Escrita de RPG",
  "directory.profession.gameDesigner": "Design de jogos",
  "directory.profession.boardGameReviewer": "Crítica de jogos de tabuleiro",
  "directory.profession.gameNightHost": "Organização de noites de jogos",
  "directory.profession.larpOrganiser": "Organização de LARP",
  "directory.profession.miniaturePainter": "Pintura de miniaturas",
  "directory.profession.cosplayer": "Cosplay",
  "directory.profession.streamer": "Streaming",
  "directory.profession.tournamentOrganiser": "Organização de torneios",
  "directory.profession.podcaster": "Podcasts",
  "directory.profession.voiceActor": "Dobragem e locução",
  "directory.profession.productDesigner": "Design de produto digital",
  "directory.profession.webDesigner": "Web design",
  "directory.profession.motionDesigner": "Motion design",
  "directory.profession.animator": "Animação",
  "directory.profession.comicArtist": "Banda desenhada",
  "directory.profession.uxResearcher": "Investigação UX",
  "directory.profession.industrialDesigner": "Design industrial",
  "directory.profession.author": "Escrita literária",
  "directory.profession.contentCreator": "Criação de conteúdo",
  "directory.profession.zinester": "Edição de fanzines",
  "directory.profession.publisher": "Edição e publicação de livros",
  "directory.profession.interpreter": "Interpretação",
  "directory.profession.signLanguageInterpreter":
    "Interpretação de Língua Gestual Portuguesa",
  "directory.profession.subtitler": "Legendagem",
  "directory.profession.localisationSpecialist": "Localização",
  "directory.profession.psychiatrist": "Psiquiatria",
  "directory.profession.hospitalDoctor": "Medicina hospitalar",
  "directory.profession.pharmacist": "Farmácia",
  "directory.profession.midwife": "Enfermagem obstétrica",
  "directory.profession.doula": "Doula e acompanhamento ao parto",
  "directory.profession.dentist": "Medicina dentária",
  "directory.profession.occupationalTherapist": "Terapia ocupacional",
  "directory.profession.speechTherapist": "Terapia da fala",
  "directory.profession.nutritionist": "Nutrição",
  "directory.profession.sexTherapist": "Terapia sexual",
  "directory.profession.sexualHealthWorker": "Saúde sexual e prevenção do VIH",
  "directory.profession.harmReductionWorker":
    "Redução de riscos e minimização de danos",
  "directory.profession.paramedic": "Emergência pré-hospitalar",
  "directory.profession.healthcareAssistant": "Auxiliar de ação médica",
  "directory.profession.radiographer": "Radiologia",
  "directory.profession.clinicalLabTechnician": "Análises clínicas",
  "directory.profession.pharmacyTechnician": "Apoio técnico de farmácia",
  "directory.profession.dentalHygienist": "Higiene oral",
  "directory.profession.optometrist": "Optometria e ótica",
  "directory.profession.audiologist": "Audiologia",
  "directory.profession.osteopath": "Osteopatia",
  "directory.profession.acupuncturist":
    "Acupuntura e medicina tradicional chinesa",
  "directory.profession.humanRightsLawyer": "Direitos humanos",
  "directory.profession.employmentLawyer": "Direito do trabalho",
  "directory.profession.criminalLawyer": "Direito penal",
  "directory.profession.notary": "Notariado",
  "directory.profession.mediator": "Mediação",
  "directory.profession.solicitor": "Solicitadoria",
  "directory.profession.judge": "Magistratura",
  "directory.profession.corporateLawyer": "Direito empresarial",
  "directory.profession.complianceOfficer": "Compliance",
  "directory.profession.legalSecretary": "Secretariado jurídico",
  "directory.profession.lecturer": "Ensino superior",
  "directory.profession.sexEducator": "Educação sexual",
  "directory.profession.languageTeacher": "Ensino de línguas",
  "directory.profession.earlyYearsEducator": "Educação de infância",
  "directory.profession.specialNeedsTeacher": "Educação especial",
  "directory.profession.vocationalTrainer": "Formação profissional",
  "directory.profession.teachingAssistant": "Auxiliar de ação educativa",
  "directory.profession.schoolLeader": "Direção escolar",
  "directory.profession.careersAdviser": "Orientação escolar e profissional",
  "directory.profession.frontendEngineer": "Engenharia frontend",
  "directory.profession.fullStackEngineer": "Engenharia full-stack",
  "directory.profession.mobileEngineer": "Desenvolvimento mobile",
  "directory.profession.devOpsEngineer": "DevOps",
  "directory.profession.qaEngineer": "Qualidade de software",
  "directory.profession.securityEngineer": "Cibersegurança",
  "directory.profession.dataAnalyst": "Análise de dados",
  "directory.profession.machineLearningEngineer": "Machine learning",
  "directory.profession.itSupport": "Apoio informático",
  "directory.profession.technicalWriter": "Escrita técnica",
  "directory.profession.engineeringManager": "Direção de tecnologia",
  "directory.profession.dataEngineer": "Engenharia de dados",
  "directory.profession.sysAdmin": "Administração de sistemas e redes",
  "directory.profession.databaseAdministrator":
    "Administração de bases de dados",
  "directory.profession.erpConsultant": "Consultoria ERP e SAP",
  "directory.profession.gameDeveloper": "Programação de jogos",
  "directory.profession.hardwareTechnician": "Reparação de computadores",
  "directory.profession.logisticsCoordinator": "Coordenação logística",
  "directory.profession.adminAssistant": "Assistência administrativa",
  "directory.profession.dataEntryClerk": "Introdução de dados",
  "directory.profession.procurementSpecialist": "Compras e aprovisionamento",
  "directory.profession.qualityManager": "Gestão da qualidade",
  "directory.profession.healthSafetyOfficer": "Segurança e saúde no trabalho",
  "directory.profession.managingDirector": "Direção-geral",
  "directory.profession.businessAnalyst": "Análise de negócio",
  "directory.profession.strategyLead": "Estratégia e transformação",
  "directory.profession.financialAdviser": "Consultoria financeira",
  "directory.profession.taxAdviser": "Consultoria fiscal",
  "directory.profession.auditor": "Auditoria",
  "directory.profession.bankClerk": "Atendimento bancário",
  "directory.profession.bankRelationshipManager":
    "Gestão de clientes bancários",
  "directory.profession.creditAnalyst": "Análise de crédito",
  "directory.profession.insuranceAgent": "Mediação de seguros",
  "directory.profession.claimsHandler": "Sinistros e subscrição de seguros",
  "directory.profession.actuary": "Ciências atuariais",
  "directory.profession.financialController": "Controlo financeiro",
  "directory.profession.salesRepresentative": "Representação comercial",
  "directory.profession.estateAgent": "Mediação imobiliária",
  "directory.profession.salesManager": "Direção comercial",
  "directory.profession.keyAccountManager": "Gestão de grandes contas",
  "directory.profession.medicalRep": "Informação médica",
  "directory.profession.callCentreAgent": "Operação de call center",
  "directory.profession.contactCentreTeamLead": "Coordenação de call center",
  "directory.profession.technicalSupportAgent": "Apoio técnico ao cliente",
  "directory.profession.propertyManager": "Gestão de imóveis",
  "directory.profession.propertyValuer": "Avaliação imobiliária",
  "directory.profession.condominiumManager": "Administração de condomínios",
  "directory.profession.eventPhotographer":
    "Fotografia de eventos e casamentos",
  "directory.profession.fashionPhotographer": "Fotografia de moda",
  "directory.profession.screenwriter": "Argumento",
  "directory.profession.filmProducer": "Produção audiovisual",
  "directory.profession.videographer": "Videografia",
  "directory.profession.radioPresenter": "Apresentação de rádio e televisão",
  "directory.profession.cameraOperator": "Operação de câmara",
  "directory.profession.actor": "Representação",
  "directory.profession.dragPerformer": "Drag",
  "directory.profession.comedian": "Comédia",
  "directory.profession.burlesquePerformer": "Burlesco",
  "directory.profession.circusArtist": "Circo e acrobacia aérea",
  "directory.profession.hostEmcee": "Apresentação de eventos",
  "directory.profession.voguer": "Ballroom e vogue",
  "directory.profession.poleDancer": "Pole dance",
  "directory.profession.spokenWordArtist": "Spoken word",
  "directory.profession.danceTeacher": "Ensino de dança",
  "directory.profession.stageManager": "Direção de cena",
  "directory.profession.singer": "Canto",
  "directory.profession.songwriter": "Composição de canções",
  "directory.profession.composer": "Composição musical",
  "directory.profession.musicTeacher": "Ensino de música",
  "directory.profession.soundEngineer": "Engenharia de som",
  "directory.profession.landscapeArchitect": "Arquitetura paisagista",
  "directory.profession.landSurveyor": "Topografia",
  "directory.profession.draughtsperson": "Desenho técnico e BIM",
  "directory.profession.quantitySurveyor": "Orçamentação de obras",
  "directory.profession.interiorDesigner": "Design de interiores",
  "directory.profession.communityCentreCoordinator":
    "Coordenação de centro comunitário",
  "directory.profession.socioculturalAnimator": "Animação sociocultural",
  "directory.profession.interculturalMediator": "Mediação intercultural",
  "directory.profession.socialCareTechnician": "Ação social",
  "directory.profession.librarian": "Biblioteconomia",
  "directory.profession.historian": "História",
  "directory.profession.conservator": "Conservação e restauro",
  "directory.profession.artCritic": "Crítica de arte",
  "directory.profession.exhibitionDesigner": "Design de exposições",
  "directory.profession.museumEducator": "Mediação cultural",
  "directory.profession.archaeologist": "Arqueologia",
  "directory.profession.culturalProgrammer": "Programação cultural",
  "directory.profession.cook": "Cozinha",
  "directory.profession.sommelier": "Escanção",
  "directory.profession.brewer": "Produção de cerveja e destilados",
  "directory.profession.caterer": "Catering",
  "directory.profession.restaurantManager": "Gestão de restaurantes",
  "directory.profession.kitchenAssistant": "Ajudante de cozinha e copa",
  "directory.profession.pastryChef": "Pastelaria",
  "directory.profession.butcher": "Talho",
  "directory.profession.counterAssistant": "Atendimento ao balcão",
  "directory.profession.jeweller": "Joalharia",
  "directory.profession.printmaker": "Gravura",
  "directory.profession.leatherworker": "Marroquinaria",
  "directory.profession.visualArtist": "Artes plásticas",
  "directory.profession.tilePainter": "Pintura de azulejo",
  "directory.profession.furnitureRestorer": "Restauro de mobiliário",
  "directory.profession.bookbinder": "Encadernação",
  "directory.profession.luthier": "Construção de instrumentos musicais",
  "directory.profession.wigMaker": "Perucaria",
  "directory.profession.lashBrowTechnician": "Pestanas e sobrancelhas",
  "directory.profession.welder": "Soldadura",
  "directory.profession.tiler": "Assentamento de azulejos",
  "directory.profession.handyperson": "Pequenas reparações",
  "directory.profession.mason": "Alvenaria",
  "directory.profession.metalworker": "Serralharia",
  "directory.profession.hvacTechnician": "Climatização e refrigeração",
  "directory.profession.maintenanceTechnician": "Manutenção e eletromecânica",
  "directory.profession.siteManager": "Direção de obra",
  "directory.profession.telecomsInstaller": "Instalação de telecomunicações",
  "directory.profession.solarInstaller": "Instalação de energias renováveis",
  "directory.profession.productionOperator": "Operação de produção",
  "directory.profession.cncOperator": "Operação de máquinas CNC",
  "directory.profession.assembler": "Montagem industrial",
  "directory.profession.productionSupervisor": "Chefia de produção",
  "directory.profession.productionManager": "Direção de produção",
  "directory.profession.qualityInspector": "Controlo de qualidade",
  "directory.profession.sewingMachinist": "Costura industrial",
  "directory.profession.foodProductionOperator": "Produção alimentar",
  "directory.profession.plantOperator": "Operação de instalações industriais",
  "directory.profession.mouldMaker": "Moldes e ferramentas",
  "directory.profession.funeralDirector":
    "Serviços fúnebres e acompanhamento no fim de vida",
  "directory.profession.careHomeAssistant": "Ajudante de lar",
  "directory.profession.nanny": "Babysitting e acompanhamento infantil",
  "directory.profession.lifeCoach": "Coaching",
  "directory.profession.pilatesInstructor": "Pilates",
  "directory.profession.meditationTeacher": "Meditação",
  "directory.profession.astrologer": "Astrologia e tarot",
  "directory.profession.florist": "Floristaria",
  "directory.profession.bookseller": "Livraria",
  "directory.profession.storeManager": "Gestão de loja",
  "directory.profession.visualMerchandiser": "Visual merchandising",
  "directory.profession.cashier": "Operação de caixa",
  "directory.profession.marketTrader": "Venda em feiras e mercados",
  "directory.profession.ecommerceManager": "Gestão de comércio eletrónico",
  "directory.profession.pilot": "Pilotagem",
  "directory.profession.flightAttendant": "Assistência de bordo",
  "directory.profession.truckDriver": "Motorista de pesados",
  "directory.profession.busDriver": "Motorista de autocarro e elétrico",
  "directory.profession.trainDriver": "Maquinista",
  "directory.profession.forkliftOperator": "Operação de empilhadores",
  "directory.profession.postalWorker": "Distribuição postal",
  "directory.profession.stockController": "Gestão de stocks",
  "directory.profession.supplyChainManager":
    "Gestão da cadeia de abastecimento",
  "directory.profession.freightForwarder":
    "Trânsito de mercadorias e despacho aduaneiro",
  "directory.profession.seafarer": "Marinha mercante",
  "directory.profession.drivingInstructor": "Instrução de condução",
  "directory.profession.chemist": "Química",
  "directory.profession.physicist": "Física",
  "directory.profession.environmentalScientist": "Ciências do ambiente",
  "directory.profession.mathematician": "Matemática",
  "directory.profession.statistician": "Estatística",
  "directory.profession.geologist": "Geologia",
  "directory.profession.marineScientist": "Ciências do mar",
  "directory.profession.socialScientist": "Sociologia e antropologia",
  "directory.profession.economist": "Economia",
  "directory.profession.labTechnician": "Técnicas laboratoriais",
  "directory.profession.clinicalResearchAssociate": "Investigação clínica",
  "directory.profession.actualPlayPerformer": "Actual play",
  "directory.profession.fantasyCartographer": "Cartografia de fantasia",
  "directory.profession.diceMaker": "Fabrico de dados de jogo",
  "directory.profession.propMaker": "Adereços e armaduras",
  "directory.profession.puzzleDesigner": "Design de puzzles e escape rooms",
  "directory.profession.speedrunner": "Speedrunning",
  "directory.profession.modder": "Modding",
  "directory.profession.fanficWriter": "Escrita de fanfic",
  "directory.profession.gameCritic": "Crítica de videojogos",
  "directory.profession.fashionDesigner": "Design de moda",
  "directory.profession.stylist": "Styling",
  "directory.profession.model": "Modelo",
  "directory.profession.costumeDesigner": "Figurinismo",
  "directory.profession.tailor": "Alfaiataria e costura",
  "directory.profession.patternCutter": "Modelagem",
  "directory.profession.fashionBuyer": "Compras de moda",
  "directory.profession.vintageReseller": "Revenda vintage e em segunda mão",
  "directory.profession.shoemaker": "Calçado e sapataria",
  "directory.profession.civilEngineer": "Engenharia civil",
  "directory.profession.mechanicalEngineer": "Engenharia mecânica",
  "directory.profession.electricalEngineer": "Engenharia eletrotécnica",
  "directory.profession.environmentalEngineer": "Engenharia do ambiente",
  "directory.profession.aerospaceEngineer": "Engenharia aeroespacial",
  "directory.profession.biomedicalEngineer": "Engenharia biomédica",
  "directory.profession.industrialEngineer": "Engenharia industrial",
  "directory.profession.chemicalEngineer": "Engenharia química",
  "directory.profession.telecomsEngineer": "Engenharia de telecomunicações",
  "directory.profession.energyEngineer": "Engenharia de energia",
  "directory.profession.qualityEngineer": "Engenharia da qualidade",
  "directory.profession.engineeringTechnician": "Apoio técnico de engenharia",
  "directory.profession.founder": "Empreendedorismo",
  "directory.profession.smallBusinessOwner": "Negócio próprio",
  "directory.profession.freelancer": "Trabalho independente",
  "directory.profession.consultant": "Consultoria",
  "directory.profession.coopMember": "Trabalho em cooperativa",
  "directory.profession.promoter": "Promoção de eventos",
  "directory.profession.eventProducer": "Produção de eventos",
  "directory.profession.eventPlanner": "Planeamento de eventos e casamentos",
  "directory.profession.venueManager": "Gestão de espaços",
  "directory.profession.doorHost": "Receção de porta",
  "directory.profession.stageTechnician": "Luz e palco",
  "directory.profession.celebrant": "Celebração de casamentos e cerimónias",
  "directory.profession.eventStaff": "Staff e acolhimento de eventos",
  "directory.profession.socialWorker": "Serviço social",
  "directory.profession.youthWorker": "Animação juvenil",
  "directory.profession.policyAdvisor": "Assessoria de políticas públicas",
  "directory.profession.civilServant": "Função pública",
  "directory.profession.nonprofitDirector": "Direção de associação",
  "directory.profession.ngoProgrammeLead": "Coordenação de projetos em ONG",
  "directory.profession.volunteerCoordinator": "Coordenação de voluntariado",
  "directory.profession.electedOfficial": "Cargo eletivo",
  "directory.profession.diplomat": "Diplomacia",
  "directory.profession.firefighter": "Bombeiros",
  "directory.profession.policeOfficer": "Polícia",
  "directory.profession.taxCustomsOfficer": "Finanças e alfândega",
  "directory.profession.publicInspector": "Inspeção",
  "directory.profession.clergy": "Ministério religioso",
  "directory.profession.chaplain": "Capelania e assistência espiritual",
  "directory.profession.pastoralWorker": "Pastoral e animação religiosa",
  "directory.profession.hotelManager": "Gestão hoteleira",
  "directory.profession.frontDeskAgent": "Receção de hotel",
  "directory.profession.housekeeper": "Limpeza e arrumação de quartos",
  "directory.profession.tourGuide": "Visitas guiadas",
  "directory.profession.travelAgent": "Agência de viagens",
  "directory.profession.guesthouseHost": "Alojamento local",
  "directory.profession.concierge": "Concierge",
  "directory.profession.reservationsAgent": "Reservas",
  "directory.profession.tourismAnimator": "Animação turística",
  "directory.profession.farmer": "Agricultura",
  "directory.profession.winemaker": "Enologia",
  "directory.profession.permacultureDesigner": "Permacultura",
  "directory.profession.beekeeper": "Apicultura",
  "directory.profession.fisher": "Pesca e aquacultura",
  "directory.profession.forestryWorker": "Silvicultura e defesa da floresta",
  "directory.profession.agronomist": "Agronomia",
  "directory.profession.farmWorker": "Trabalho agrícola",
  "directory.profession.domesticWorker": "Trabalho doméstico",
  "directory.profession.laundryWorker": "Lavandaria",
  "directory.profession.buildingCaretaker": "Portaria",
  "directory.profession.facilitiesManager": "Gestão de instalações",
  "directory.profession.wasteWorker": "Recolha de resíduos e reciclagem",
  "directory.profession.militaryPersonnel": "Forças Armadas",
  "directory.profession.prisonOfficer": "Guarda prisional",
  "directory.profession.lifeguard": "Salvamento aquático",
  "directory.profession.emergencyDispatcher":
    "Proteção civil e despacho de emergência",
  "directory.profession.vet": "Medicina veterinária",
  "directory.profession.vetNurse": "Enfermagem veterinária",
  "directory.profession.dogWalker": "Passeio e cuidado de animais",
  "directory.profession.petGroomer": "Tosquia e estética animal",
  "directory.profession.dogTrainer": "Treino canino",
  "directory.profession.animalShelterWorker": "Abrigo de animais",
  "directory.profession.athlete": "Atletismo e desporto de competição",
  "directory.profession.sportsCoach": "Treino desportivo",
  "directory.profession.referee": "Arbitragem",
  "directory.profession.surfInstructor": "Ensino de surf",
  "directory.profession.climbingInstructor": "Ensino de escalada",
  "directory.profession.swimmingInstructor": "Ensino de natação",
  "directory.profession.sexWorker": "Trabalho sexual",
  "directory.profession.adultContentCreator": "Criação de conteúdo adulto",
  "directory.profession.camPerformer": "Performance por webcam",
  "directory.profession.exoticDancer": "Striptease e dança exótica",
  "directory.profession.professionalDominant": "Dominação profissional",
  "directory.profession.adultFilmPerformer": "Cinema para adultos",
  "directory.profession.student": "Estudante",
  "directory.profession.apprentice": "Estágio ou aprendizagem",
  "directory.profession.betweenJobs": "Entre empregos",
  "directory.profession.fullTimeCarer": "Cuidar da família a tempo inteiro",
  "directory.profession.retired": "Reforma",

  // ── Vocabulário partilhado "disponível para" (openTo.data → OPEN_TO_PRESETS).
  //    Um id → um rótulo, reutilizado pelos chips do perfil
  //    (content.now.openLabel), pelas checkboxes do filtro do diretório
  //    (directory.filter.openToTitle) e pelo grupo de motivos do formulário
  //    de contacto (connect:form.reasonOpenToGroup). Redigido como a própria
  //    pessoa o diria, não como categoria de mercado.
  "openTo.collaborating": "Colaborações",
  "openTo.mentoring": "Mentoria",
  "openTo.casualMeetups": "Café e jantares demorados",
  "openTo.commissions": "Encomendas",
  "openTo.clientWork": "Novos clientes",
  "openTo.referrals": "Encaminhamentos",
  "openTo.swaps": "Trocas de competências",
  "openTo.studioVisits": "Visitas ao estúdio",
  "openTo.interviewees": "Dar entrevistas",

  // ── Filtro "Onde vivem" (memberDirectoryFilter.data → NEIGHBOURHOODS). Os
  //    nomes de bairros de Lisboa são nomes próprios e mantêm-se idênticos em
  //    qualquer idioma; só esta opção de "ver tudo" precisa de tradução.
  "directory.hood.all": "Toda a Lisboa",

  // ── Chips do filtro "Identidade · autodeclarada" (memberDirectoryFilter.data
  //    → IDENTITY_OPTIONS). Mesma separação id-guardado / rótulo-traduzido.
  //    NOTA: "qpoc" fica deliberadamente por traduzir, à espera de revisão
  //    nativa pt-PT da terminologia racial/POC (i18n sweep §6) — ver o
  //    relatório da sweep.
  "directory.identity.transNonBinary": "Trans e não-binárie",
  "directory.identity.lesbian": "Lésbica",
  "directory.identity.gay": "Gay",
  "directory.identity.biPan": "Bi / Pan",
  "directory.identity.aroAce": "Espectro aro/ace",
  "directory.identity.qpoc": "QPOC / queer of colour",
  "directory.identity.disabledChronicIllness": "Deficiência / doença crónica",

  // ── Pré-visualização do cartão (DirectoryCardPreview) ──────────────────────
  "directory.preview.caption": "Como o teu cartão aparece no diretório",
  "directory.preview.borrowedNote":
    "Ainda não há nada aqui, por isso o teu cartão usa o início da tua biografia. Escreve uma biografia curta e o cartão passa a usá-la.",
  "directory.preview.reposition.open": "Reposicionar foto",
  "directory.preview.reposition.toolbarAria": "Posição da foto",
  "directory.preview.reposition.hint":
    "Arrasta a foto para a mover e usa o controlo para aproximar. Os cartões do diretório e do feed mostram-na assim em ecrãs maiores.",
  "directory.preview.reposition.save": "Guardar posição",
  "directory.preview.reposition.saving": "A guardar posição",
  "directory.preview.reposition.cancel": "Cancelar",
  "directory.preview.reposition.saved": "Posição da foto guardada",
  "directory.preview.reposition.frameAria": "A tua foto no cartão do diretório",
  "directory.preview.reposition.frameHint":
    "Arrasta para mover a foto. As setas também a movem, as teclas + e - aproximam ou afastam, e Escape cancela.",
  "directory.preview.reposition.zoomAria": "Aproximar a tua foto",
  "directory.preview.reposition.zoomValue": "{zoom}x",
  "directory.preview.reposition.unsavedPhotoNote":
    "Guarda primeiro a nova foto e depois podes reposicioná-la.",
  "directory.preview.reposition.error.noPhoto":
    "O teu perfil não tem foto neste momento, por isso não há nada para reposicionar.",
  "directory.preview.reposition.error.photoChanged":
    "A tua foto mudou noutro separador. Guarda ou fecha a edição do perfil, recarrega e volta a posicioná-la.",
  "directory.preview.reposition.error.notFound":
    "Não encontrámos o teu perfil, por isso a posição não foi guardada. Recarrega a página e tenta outra vez.",
  "directory.preview.reposition.error.invalid":
    "Essa posição estava fora dos limites. Recarrega a página e tenta outra vez.",
  "directory.preview.reposition.error.signedOut":
    "A tua sessão terminou. Inicia sessão outra vez e depois guarda a posição.",
  "directory.preview.reposition.error.rateLimited":
    "Demasiadas gravações em pouco tempo. Espera um minuto e guarda outra vez.",
  "directory.preview.reposition.error.offline":
    "Estás sem ligação. A tua alteração continua aqui, por isso guarda outra vez quando a ligação voltar.",
  "directory.preview.reposition.error.unreachable":
    "Não foi possível chegar ao QueerPulse. A tua alteração continua aqui, tenta guardar outra vez.",
  "directory.preview.reposition.error.server":
    "O nosso servidor teve um problema ao guardar a posição. A tua alteração continua aqui, tenta outra vez.",
  "directory.preview.reposition.error.notYours":
    "Esta foto pertence a outra conta, por isso não dá para guardar a posição aqui.",
  "directory.preview.reposition.error.refused":
    "O servidor recusou esta gravação (erro {status}). A tua alteração continua aqui.",

  // ── Paleta de comandos (CommandPalette) ─────────────────────────────────────
  "commandPalette.ariaLabel": "Pesquisar na QueerPulse",
  "commandPalette.escKey": "esc",
  "commandPalette.placeholder": "Pesquisa pessoas, eventos, comunidades…",
  "commandPalette.signInBody":
    "Inicia sessão para pesquisar em toda a QueerPulse.",
  "commandPalette.noMatches": "Sem resultados. Tenta outra palavra.",
  "commandPalette.searching": "A pesquisar…",
  "commandPalette.seeAllResults":
    "Ver todos os resultados para “<b>{query}</b>”",
  "commandPalette.openFullSearch": "Abrir pesquisa completa",

  // ── Opções de relação para dar um voto de confiança (vouchMember.data.ts) ──
  "vouch.relationship.collaborated": "Já colaborámos",
  "vouch.relationship.friends": "Temos uma amizade",
  "vouch.relationship.group": "Mesmo coletivo ou grupo",
  "vouch.relationship.metThroughQueerPulse": "Conhecemo-nos na QueerPulse",
  "vouch.relationship.neighbours": "Vivemos perto",

  // ── Etiquetas de "textura" da relação, só de leitura (HeroVouchRow) —
  // frases nominais curtas na terceira pessoa, não a cópia na primeira
  // pessoa acima; descrevem a relação de quem deu o voto com este perfil. ──
  "vouch.relationshipChip.collaborated": "Colaboração",
  "vouch.relationshipChip.friends": "Amizade",
  "vouch.relationshipChip.group": "Mesmo coletivo",
  "vouch.relationshipChip.met_through": "Através da QueerPulse",
  "vouch.relationshipChip.neighbours": "Vizinhança",

  // ── Modal de dar um voto de confiança (VouchMemberModal, VouchMemberModalParts) ──
  "vouch.modal.ariaLabel": "Dar um voto de confiança a {first}",
  "vouch.modal.close": "Fechar",
  "vouch.modal.success.title": "<em>{first}</em> tem o teu voto de confiança.",
  "vouch.modal.success.body":
    "A tua cara acabou de entrar no círculo de votos de confiança de <b>{first}</b>. É assim que a confiança circula aqui. Pessoa a pessoa, nome a nome.",
  "vouch.modal.success.doneCta": "Concluído",
  "vouch.modal.form.eyebrow": "Adicionar o teu voto de confiança",
  "vouch.modal.form.title": "Dá um voto de confiança a <em>{first}</em>",
  "vouch.modal.form.sub":
    "Dar um voto de confiança é dizeres publicamente que conheces {first} e que confias nesta pessoa nos espaços da comunidade. Tem peso aqui. A QueerPulse cresce com votos de confiança, e o teu nome fica no perfil desta pessoa ao lado de quem já a apoiou.",
  "vouch.modal.form.relationshipLabel": "Como conheces {first}?",
  "vouch.modal.form.relationshipHint": "seleciona todas as que se aplicam",
  // A linha de chips de competências foi removida (nada guardava as escolhas),
  // e com ela as chaves `endorseLabel` / `optional`.
  "vouch.modal.form.noteLabel": "A tua nota",
  "vouch.modal.form.notePlaceholder":
    "Como conheces {first}, e o que deve saber o resto da comunidade?",
  "vouch.modal.form.noteOptional": "Opcional, mas uma nota diz mais",
  "vouch.modal.form.charsCount_one": "{count} carácter",
  "vouch.modal.form.charsCount_other": "{count} carateres",
  "vouch.modal.form.cancel": "Cancelar",
  "vouch.modal.form.sending": "A enviar o teu voto de confiança…",
  "vouch.modal.form.anonymousLabel":
    "Dar um voto de confiança anónimo. As outras pessoas não veem o teu nome",
  "vouch.modal.error":
    "Não conseguimos guardar o teu voto de confiança. Tenta novamente.",
  "vouch.modal.error.alreadyVouched":
    "Já deste um voto de confiança a esta pessoa.",
  "vouch.modal.error.unavailable":
    "Esta pessoa não pode receber votos de confiança neste momento.",
  "vouch.modal.error.blocked":
    "Não podes dar um voto de confiança a esta pessoa neste momento.",
  "vouch.modal.error.dailyCap":
    "Atingiste o limite de votos de confiança de hoje. Tenta novamente amanhã.",

  // ── Vocabulário de separadores/ordenação/estado dos rascunhos (drafts.data.tsx) ──
  "drafts.tabs.all": "Tudo",
  "drafts.tabs.posts": "Publicações e respostas",
  "drafts.tabs.articles": "Artigos e propostas",
  "drafts.tabs.applications": "Candidaturas",
  "drafts.tabs.grants": "Candidaturas a bolsas",
  "drafts.sort.edited": "Editado recentemente",
  "drafts.sort.deadline": "Prazo mais próximo",
  "drafts.sort.progress": "Menos completo",
  "drafts.sort.title": "Ordem alfabética",
  "drafts.status.draft": "Rascunho",
  "drafts.status.ready": "Pronto",
  "drafts.status.stale": "Parado",
  "drafts.status.atrisk": "Em risco",

  // ── Botões de ação da linha de rascunho (drafts.data.tsx / DraftRow) ────────
  "drafts.action.resume": "Continuar",
  "drafts.action.delete": "Eliminar",
  "drafts.action.send": "Enviar",
  "drafts.action.review": "Rever",
  "drafts.action.keep30": "Manter mais 30 dias",
  "drafts.action.deleteNow": "Eliminar agora",
  "drafts.action.sendReply": "Enviar resposta",
  "drafts.action.edit": "Editar",

  // ── Menu "Começar algo" (drafts.data.tsx CREATE_ITEMS) ──────────────────────
  "drafts.create.newPost.label": "Nova publicação",
  "drafts.create.newPost.sub": "Partilhar numa comunidade",
  "drafts.create.pitchStory.label": "Propor um artigo",
  "drafts.create.pitchStory.sub": "Para a Revista QueerPulse",
  "drafts.create.startApplication.label": "Começar uma candidatura",
  "drafts.create.startApplication.sub": "A partir de uma vaga guardada",

  // ── Meta de substituição "mantido" (drafts.data.tsx KEPT_META) ─────────────
  "drafts.keptMeta.resetNote": "Mantido · reinicia o temporizador de 90 dias",

  // ── Cabeçalho dos rascunhos (DraftsHeader) ──────────────────────────────────
  "drafts.header.eyebrow": "Rascunhos · só tu vês",
  "drafts.header.title": "Coisas que <em>começaste.</em>",
  "drafts.header.lead":
    "Publicações, artigos, candidaturas e propostas que ainda não enviaste. <em>Guardado automaticamente a cada 8 segundos.</em> Rascunhos com mais de 90 dias recebem um lembrete simpático, depois outro, e depois desaparecem em silêncio.",
  "drafts.header.startCta": "Começar algo",

  // ── Controlos de pesquisa + ordenação (DraftsControls) ──────────────────────
  "drafts.controls.searchPlaceholder": "Pesquisa nos teus rascunhos…",
  "drafts.controls.searchAriaLabel": "Pesquisar rascunhos",
  "drafts.controls.clearSearchLabel": "Limpar pesquisa",
  "drafts.controls.sortLabel": "Ordenar",

  // ── Chrome da página de rascunhos (DraftsPage) ──────────────────────────────
  "drafts.tabsAriaLabel": "Tipos de rascunho",
  "drafts.selectAllAriaLabel": "Selecionar todos os rascunhos visíveis",
  "drafts.selectAll": "Selecionar tudo",
  "drafts.visibleCount_one": "{visible} de {count} rascunho",
  "drafts.visibleCount_other": "{visible} de {count} rascunhos",
  "drafts.empty.defaultTitle": "Ainda não há nada aqui.",
  "drafts.empty.defaultText":
    "Sem rascunhos nesta categoria. Muda de separador, ou começa algo novo.",
  "drafts.empty.noMatchTitle": "Sem resultados.",
  "drafts.empty.noMatchText":
    'Nada nos teus rascunhos corresponde a "{query}". Tenta outra palavra, ou limpa a pesquisa.',
  "drafts.empty.allCaughtUpTitle": "Tudo em dia.",
  "drafts.empty.allCaughtUpText":
    "Já não há rascunhos. Nada escrito a meio à tua espera. Se começares algo e saíres, fica guardado aqui.",
  "drafts.empty.startCta": "Começar algo novo",
  "drafts.toast.deleted_one": "Rascunho eliminado",
  "drafts.toast.deleted_other": "{count} rascunhos eliminados",
  "drafts.toast.undo": "Desfazer",
  "drafts.toast.kept": "Rascunho mantido: mais 30 dias",
  "drafts.dangerNote":
    "<b>Sobre a regra dos 90 dias:</b> os rascunhos em que não mexes há 87 dias ou mais recebem um lembrete por email e são eliminados automaticamente no dia 90. Podes prolongar qualquer rascunho 30 dias de cada vez. <em>Assim a tua lista de rascunhos mostra o que está mesmo em curso, e o teu trabalho fica protegido.</em>",

  // ── Linha de rascunho (DraftRow) ────────────────────────────────────────────
  "drafts.row.selectAriaLabel": "Selecionar rascunho",
  "drafts.meta.startedAgo": "Começado {time}",
  "drafts.meta.lastEditedAgo": "Editado pela última vez {time}",
  "drafts.meta.savedAgo": "Guardado {time}",
  "drafts.meta.daysLeft_one": "{count} dia",
  "drafts.meta.daysLeft_other": "{count} dias",
  "drafts.meta.closesOn": "Fecha a {date} · {daysPhrase}",
  "drafts.meta.deletesIn": "Eliminado daqui a {daysPhrase} · regra dos 90 dias",

  // ── Barra de seleção em massa (DraftsBulkBar) ───────────────────────────────
  "drafts.bulkBar.ariaLabel": "Ações em massa",
  "drafts.bulkBar.selectedCount_one": "<b>{count}</b> selecionado",
  "drafts.bulkBar.selectedCount_other": "<b>{count}</b> selecionados",
  "drafts.bulkBar.deleteCta": "Eliminar selecionados",
  "drafts.bulkBar.cancel": "Cancelar",
  "savedItem.unavailable.label": "Já não está disponível",
  "savedItem.unavailable.hint": "Podes retirá-lo quando quiseres.",

  // ── Espaços (PlacesSection) ──────────────────────────────────────────────────
  // Mesmo vocabulário de estado do registo que "Os teus espaços" acima,
  // reutilizado na secção do perfil que mostra tanto à pessoa dona do perfil
  // como a quem a visita o que este membro gere no diretório.
  "places.status.review": "Em análise",
  "places.status.question": "Pergunta rápida",
  "places.status.live": "Ativo",
  "places.selfTitle": "Espaços que <em>geres</em>",
  "places.visitorTitle": "Espaços que {firstName} <em>gere</em>",
  "places.selfSubtitle":
    "Anúncios que adicionaste ao diretório. Cada um é revisto pela equipa da comunidade antes de ficar ativo.",
  "places.refLabel": "Ref. · {ref}",
  "places.quickEditCta": "Edição rápida",
  "places.editCta": "Editor completo",
  "places.deleteCta": "Eliminar",
  "places.deletedNamed": "Anúncio eliminado: {name}.",
  "places.viewListingCta": "Ver anúncio",
  "places.awaitingReview": "Aguarda revisão",
  "places.coManaging": "Ajudas a gerir",

  // ── Convites para ajudar a gerir um espaço de outra pessoa, respondidos
  //    aqui porque é aqui que um convite aceite vai parar.
  "places.coManagerInvites.title_one": "1 convite à espera de resposta",
  "places.coManagerInvites.title_other":
    "{count} convites à espera de resposta",
  "places.coManagerInvites.sub":
    "Alguém te pediu ajuda para gerir um espaço. Sem pressa: nada muda até responderes.",
  "places.coManagerInvites.fromNamed": "Convite de <b>{name}</b>.",
  "places.coManagerInvites.from": "Um convite para ajudar a gerir este espaço.",
  "places.coManagerInvites.acceptCta": "Aceitar",
  "places.coManagerInvites.declineCta": "Recusar",
  "places.coManagerInvites.acceptedToast":
    "Passaste a ajudar a gerir {listing}.",
  "places.coManagerInvites.declinedToast": "Convite recusado.",
  "places.coManagerInvites.error":
    "Não conseguimos enviar a tua resposta. Tenta outra vez.",
  // Convites de equipa de negócios que querem apresentar este membro na página.
  "places.teamInvites.invites.heading": "Convites de equipa",
  "places.teamInvites.invites.intro":
    "Uma empresa quer apresentar-te na equipa dela. Só apareces na página dela depois de aceitares.",
  "places.teamInvites.invites.countSpoken_one":
    "{count} convite à espera da tua resposta",
  "places.teamInvites.invites.countSpoken_other":
    "{count} convites à espera da tua resposta",
  "places.teamInvites.accepted.heading": "Equipas em que estás",
  "places.teamInvites.roleLine": "Função: {role}",
  "places.teamInvites.listingHidden": "Escondido do diretório neste momento",
  "places.teamInvites.acceptCta": "Aceitar convite",
  "places.teamInvites.acceptAria": "Aceitar convite: {listing}",
  "places.teamInvites.declineCta": "Recusar convite",
  "places.teamInvites.declineAria": "Recusar convite: {listing}",
  "places.teamInvites.leaveCta": "Sair da equipa",
  "places.teamInvites.leaveAria": "Sair da equipa: {listing}",
  "places.teamInvites.leaveConfirm.title": "Sair da equipa de {listing}?",
  "places.teamInvites.leaveConfirm.body":
    "A empresa não é avisada. Podem voltar a convidar-te mais tarde.",
  "places.teamInvites.toast.accepted": "Convite aceite",
  "places.teamInvites.toast.declined": "Convite recusado",
  "places.teamInvites.toast.left": "Saíste da equipa",
  // Ofertas de propriedade. A equipa pode escrever sobre um espaço no
  // diretório e pô-lo em nome de um membro; é aqui que esse membro responde.
  // Aceitar é também onde a pessoa concorda com o compromisso afirmativo,
  // por isso a linha abre um segundo passo e espera por uma resposta a ele.
  "places.ownerOffers.title_one": "1 espaço em teu nome",
  "places.ownerOffers.title_other": "{count} espaços em teu nome",
  "places.ownerOffers.sub":
    "Alguém da equipa acrescentou um espaço ao diretório e pô-lo em teu nome. Nada muda até responderes.",
  "places.ownerOffers.fromNamed": "Oferecido por <b>{name}</b>.",
  "places.ownerOffers.from": "Oferecido pela equipa da QueerPulse.",
  "places.ownerOffers.note": "Escreveram: {note}",
  "places.ownerOffers.acceptCta": "Aceitar",
  "places.ownerOffers.declineCta": "Recusar",
  "places.ownerOffers.acceptCloseCta": "Deixa estar",
  "places.ownerOffers.pledgeLead":
    "Se disseres que sim, passas a gerir <b>{listing}</b>, com uma promessa associada. Todos os espaços do diretório fizeram esta mesma promessa.",
  "places.ownerOffers.agreeTitle": "Concordo com isto, em nome deste espaço",
  "places.ownerOffers.agreeSub":
    "O teu acordo fica registado com o teu nome e a data em que aceitas.",
  "places.ownerOffers.pledgeBackCta": "Ainda não",
  "places.ownerOffers.pledgeAcceptCta": "Concordar e aceitar",
  "places.ownerOffers.acceptedToast":
    "A partir de agora, és tu quem gere {listing}.",
  "places.ownerOffers.declinedToast": "Oferta recusada.",
  "places.ownerOffers.error":
    "Não conseguimos enviar a tua resposta. Tenta outra vez.",
  "places.empty.title": "Ainda sem espaços",
  "places.empty.description":
    "Geres um estúdio, loja, clínica ou espaço em Lisboa? Regista-o no diretório. Assim que ficar ativo, aparece aqui também.",
  "places.empty.action": "Registar o meu espaço",
  "places.empty.titleWithSuggestions": "Ainda não geres nenhum espaço",
  "places.loadError.title": "Não conseguimos carregar <em>estes espaços</em>",
  "places.loadError.body":
    "A lista não carregou. O problema é do nosso lado. Tenta outra vez daqui a pouco.",

  "places.quickEdit.title": "Edição rápida",
  "places.quickEdit.sub": "Atualiza os dados principais de {name}.",
  "places.quickEdit.blurbLabel": "Descrição curta",
  "places.quickEdit.blurbHelper": "Mostrada por baixo do nome do teu anúncio.",
  "places.quickEdit.hoursNoteLabel": "Nota sobre o horário",
  "places.quickEdit.hoursNoteHelper":
    'Uma linha curta mostrada por baixo do teu horário, por exemplo "Fechado em feriados."',
  "places.quickEdit.websiteLabel": "Site",
  "places.quickEdit.phoneLabel": "Telefone",
  "places.quickEdit.cancel": "Cancelar",
  "places.quickEdit.save": "Guardar alterações",
  "places.quickEdit.saving": "A guardar…",
  "places.quickEdit.savedToast": "Anúncio atualizado.",
  "places.quickEdit.errorToast":
    "Não foi possível guardar as alterações. Tenta novamente.",
  "places.quickEdit.error.invalid":
    "O site ou o número de telefone não foram aceites. Verifica-os e guarda outra vez.",
  "places.quickEdit.error.notFound":
    "Este espaço já não está associado à tua conta, por isso não conseguimos guardar. Atualiza os teus espaços para ver o que há agora.",
  "places.quickEdit.moreLink":
    "Precisas de alterar categorias, morada ou fotos? <a>Abrir o editor completo.</a>",
  "places.suggestions.title": "Espaços que <em>sugeriste</em>",
  "places.suggestions.subtitle":
    "Espaços que sugeriste para o diretório. A QueerPulse cuida de cada um até o negócio o reivindicar, e a equipa revê-o antes de ficar ativo.",
  "places.suggestions.state.in_review": "Em análise",
  "places.suggestions.state.needs_info": "Pergunta para ti",
  "places.suggestions.state.published": "Publicado",
  "places.suggestions.state.with_business": "Com o negócio",
  "places.suggestions.state.closed": "Fechado",
  "places.suggestions.meta":
    "{city} · Ref. {ref} · <when>Sugerido a {date}</when>",
  "places.suggestions.note.in_review":
    "A equipa lê cada sugestão antes de ficar ativa no diretório.",
  "places.suggestions.note.needs_info":
    "A equipa perguntou-te algo sobre este espaço. A pergunta está nas tuas notificações, e podes responder enviando uma correção.",
  "places.suggestions.note.published":
    "Está ativo no diretório. A QueerPulse cuida dele até o negócio o reivindicar.",
  "places.suggestions.note.claimed":
    "O negócio reivindicou-o e agora é quem cuida do anúncio.",
  "places.suggestions.note.claimedByYou":
    "Reivindicaste-o, por isso agora és tu quem gere o anúncio.",
  "places.suggestions.note.closed":
    "O negócio avisou-nos que fechou de vez. A página continua disponível para quem quiser saber o que aconteceu.",
  "places.suggestions.correctionCta": "Enviar uma correção",
  "places.suggestions.loadError":
    "As tuas sugestões não carregaram. Tenta outra vez daqui a pouco.",
  "places.suggestions.loadMoreError":
    "Não conseguimos carregar mais sugestões. Tenta outra vez.",
  "places.suggestions.loadMore": "Mostrar mais sugestões",
  "places.suggestions.loadingMore": "A carregar mais…",

  // ── Chrome da página de emblemas (BadgesPage, BadgesSections) ──────────────
  "badges.backToProfile": "Voltar ao perfil",
  "badges.pageTitle": "Emblemas e <em>nível</em>",
  "badges.howToEarnXp": "Como ganhar XP",
  "badges.loading": "A carregar os teus emblemas…",
  "badges.errorTitle": "Não conseguimos carregar os teus emblemas",
  "badges.errorDescription":
    "Algo correu mal ao carregar os teus emblemas. Tenta novamente daqui a pouco.",
  "badges.emptyTitle": "Ainda sem emblemas",
  "badges.emptyDescription":
    "Aparece, organiza e participa. Os teus primeiros emblemas surgem aqui à medida que avanças.",

  // ── Detalhe de XP ("o que rendeu XP") ───────────────────────────────────────
  "badges.xpBreakdown.heading": "O que <em>rendeu</em> XP",
  "badges.xpBreakdown.sub":
    "Todas as fontes de XP, ganhas ou ainda por ganhar.",
  "badges.xpBreakdown.progress": "{units} de {cap}",
  "badges.xpBreakdown.perUnitAmount": "+{xp} XP cada",
  "badges.xpBreakdown.sources.profile": "Perfil completo",
  "badges.xpBreakdown.sources.profileDesc": "Uma foto e uma bio no teu perfil.",
  "badges.xpBreakdown.sources.communities": "Comunidades a que te juntaste",
  "badges.xpBreakdown.sources.communitiesDesc":
    "Entrares numa comunidade onde há outras pessoas.",
  "badges.xpBreakdown.sources.personas": "Personas publicadas",
  "badges.xpBreakdown.sources.personasDesc": "Publicares uma persona.",
  "badges.xpBreakdown.sources.vouches": "Votos de confiança que deste",
  "badges.xpBreakdown.sources.vouchesDesc":
    "Dares um voto de confiança a outra pessoa.",
  "badges.xpBreakdown.sources.connections": "Conexões feitas",
  "badges.xpBreakdown.sources.connectionsDesc":
    "Criares uma conexão com outra pessoa.",
  "badges.xpBreakdown.sources.events": "Eventos em que participaste",
  "badges.xpBreakdown.sources.eventsDesc":
    "Participares num evento organizado por outra pessoa.",
  "badges.xpBreakdown.sources.posts": "Publicações na comunidade",
  "badges.xpBreakdown.sources.postsDesc":
    "Publicares onde há outras pessoas, ou responderes a alguém.",
  "badges.xpBreakdown.sources.endorsements": "Recomendações recebidas",
  "badges.xpBreakdown.sources.endorsementsDesc":
    "Receberes uma recomendação de outra pessoa.",
  "badges.xpBreakdown.sources.tenure": "Dias na QueerPulse",
  "badges.xpBreakdown.sources.tenureDesc":
    "Fazeres parte da QueerPulse, dia a dia.",
  "badges.xpBreakdown.sources.verified": "Conta verificada",
  "badges.xpBreakdown.sources.verifiedDesc": "Verificares a tua conta.",
  "badges.xpBreakdown.sources.gettingStarted": "Passos dos primeiros dias",
  "badges.xpBreakdown.sources.gettingStartedDesc":
    "Concluíres um passo dos primeiros dias.",
  // ── O lado da contribuição (SUS-05): ver a nota no catálogo EN. ──
  "badges.xpBreakdown.sources.volunteering": "Sessões de voluntariado",
  "badges.xpBreakdown.sources.volunteeringDesc":
    "Uma sessão de voluntariado confirmada por quem publicou a oportunidade.",
  "badges.xpBreakdown.sources.hosting": "Eventos que organizaste",
  "badges.xpBreakdown.sources.hostingDesc":
    "Organizares um evento que aconteceu e juntou pessoas.",
  "badges.xpBreakdown.sources.magazine": "Peças publicadas na revista",
  "badges.xpBreakdown.sources.magazineDesc":
    "Uma peça tua publicada na revista.",
  "badges.xpBreakdown.sources.resources": "Recursos aprovados",
  "badges.xpBreakdown.sources.resourcesDesc":
    "Um recurso que sugeriste e que foi aprovado.",
  "badges.xpBreakdown.sources.badges": "Bónus de emblemas",
  "badges.xpBreakdown.sources.badgesDesc": "Os emblemas que já ganhaste.",
  "badges.xpBreakdown.sources.other": "Outro",
  "badges.xpBreakdown.sources.otherDesc": "Outra atividade na QueerPulse.",

  // ── Emblemas v2: hero + mostrador de nível ───────────────────────────────
  "badges.hero.levelWord": "Nível",
  "badges.hero.statEarnedLabel": "Na vitrina",
  "badges.hero.statRareLabel": "Mais raro",
  "badges.hero.statNearLabel": "Emblema mais próximo",
  "badges.hero.statNearAllEarned": "Todos eles",
  "badges.hero.statRareNone": "Ainda nenhum",
  // Era "Imprimir o teu espólio", mas o diálogo que abre não tem impressão,
  // exportação nem partilha: só um botão Fechar. Voltar ao nome antigo no dia
  // em que existir mesmo um ficheiro para levar.
  "badges.hero.viewCase": "Ver a tua vitrina",
  "badges.hero.xpProgress": "{xp} / {xpMax} XP",
  "badges.hero.xpToNextName": "{xp} XP para <b>{nextName}</b>",
  "badges.hero.maxLevel": "Chegaste ao topo da escada.",
  "badges.hero.youAreHere": "Estás aqui",
  "badges.hero.seeAllLevels": "Ver os sete níveis",
  "badges.hero.toGo": "faltam {count}",

  // ── Emblemas v2: momento ("mais perto de ganhar") ────────────────────────
  "badges.momentum.eyebrow": "Impulso",
  "badges.momentum.heading": "Mais perto de <em>ganhar</em>",
  "badges.momentum.previewEarn": "Pré-visualizar o momento de ganhar",
  "badges.momentum.progress": "{units} de {target}",
  "badges.momentum.cannotBeChased": "Vem de outra pessoa",
  "badges.momentum.xpReward": "+{xp} XP",
  "badges.momentum.allEarnedDesc":
    "Já ganhaste tudo nas categorias que não silenciaste.",
  "badges.momentum.unmuteCategory": "Reativar uma categoria",
  "badges.momentum.fastestXp": "XP mais rápido",

  // ── Emblemas v2: o espólio (grelha + controlos) ──────────────────────────
  "badges.case.eyebrow": "A vitrina",
  "badges.case.heading": "Os teus <em>emblemas</em>",
  "badges.case.sub": "{earned} ganhos · {remaining} ainda por aí",
  "badges.case.showLocked": "Mostrar bloqueados",
  "badges.case.notForMe": "Não é para mim",
  "badges.case.muteTitle": "Silenciar uma categoria",
  "badges.case.muteDesc":
    "As categorias silenciadas nunca te são sugeridas. Sem lembretes, sem contarem contra ti.",
  "badges.case.sortLabel": "Ordenar emblemas",
  "badges.case.sortClosest": "Mais próximos primeiro",
  "badges.case.sortRarest": "Mais raros primeiro",
  "badges.case.sortXp": "Mais XP",
  "badges.case.sortCategory": "Por categoria",
  "badges.case.filterAll": "Tudo",
  "badges.case.mutedNoteSingle":
    "{category} está silenciada. Nada dela te será sugerido.",
  "badges.case.mutedNotePlural":
    "{categories} estão silenciadas. Nada delas te será sugerido.",
  "badges.case.hiddenFlag": "Escondido",
  "badges.case.rarestFlag": "O mais raro da tua vitrina",
  "badges.case.rarityCommon": "Comum",
  "badges.case.rarityRare": "Raro",
  "badges.case.rarityLegendary": "Lendário",
  "badges.case.emptyTitle": "<em>Ainda</em> nada na vitrina.",
  "badges.case.emptyDesc":
    "É exatamente assim que deve ser na primeira semana. Alguns destes estão ao alcance sem saíres de casa. Os restantes chegam com o tempo.",

  // ── Emblemas v2: painel de detalhe ────────────────────────────────────────
  "badges.drawer.whatItTakes": "O que é preciso",
  "badges.drawer.rarity": "Raridade",
  "badges.drawer.worth": "Vale",
  "badges.drawer.checkedBy": "Verificado por",
  "badges.drawer.checkedBySystem": "Sistema",
  "badges.drawer.checkedByHost": "Organização",
  "badges.drawer.checkedByPerson": "Uma pessoa",
  "badges.drawer.checkedByMember": "Alguém da comunidade",
  "badges.drawer.howCheckedHeading": "Como é verificado",
  "badges.drawer.verifyAutoTitle": "Contado automaticamente",
  "badges.drawer.verifyAutoBody":
    "Contado automaticamente a partir da tua própria atividade. Só se regista o que já é teu.",
  "badges.drawer.verifyHostTitle": "Confirmado à porta",
  "badges.drawer.verifyHostBody":
    "Confirmado à porta por quem organiza o evento.",
  "badges.drawer.verifyReviewTitle": "Lido por uma pessoa",
  "badges.drawer.verifyReviewBody":
    "Alguém da equipa da comunidade lê primeiro, e só depois conta. Essa demora é propositada.",
  "badges.drawer.verifyPeerTitle": "Dado nas palavras de outra pessoa",
  "badges.drawer.verifyPeerBody":
    "Dado por outra pessoa da comunidade, nas palavras dela. Não pode ser pedido, comprado nem forçado.",
  "badges.drawer.noteHeading": "A tua nota sobre este",
  "badges.drawer.notePlaceholder":
    "Uma linha só para ti. De que se tratou, afinal?",
  "badges.drawer.noteHelp": "Só tu vês isto.",
  "badges.drawer.visibleOnProfile": "Visível no teu perfil",
  "badges.drawer.privateToYou": "Privado, só para ti",
  "badges.drawer.visibilityNote":
    "Se o esconderes, as outras pessoas deixam de o ver no teu perfil. Fica sempre aqui para ti.",
  "badges.drawer.visibilityErrorToast":
    "Não conseguimos mudar a visibilidade desse emblema. Tenta novamente daqui a pouco.",
  "badges.drawer.visibilityError.notEarned":
    "Ainda não ganhaste esse emblema, por isso não há visibilidade para mudar. Atualiza para ver os teus emblemas atuais.",
  "badges.drawer.earnedThisWeek": "esta semana",
  "badges.drawer.progressCount": "{units} de {target} feitos",
  "badges.drawer.previous": "Emblema anterior",
  "badges.drawer.next": "Próximo emblema",
  "badges.drawer.count": "{index} de {total}",
  "badges.drawer.seasonalTag": "Sazonal",
  "badges.drawer.close": "Fechar",

  // ── Emblemas v2: faixa sazonal ────────────────────────────────────────────
  "badges.seasonal.eyebrow": "Sazonal",
  "badges.seasonal.heading": "Só <em>este ano</em>",
  "badges.seasonal.sub":
    "Emblemas que deixam de se poder ganhar quando o período fecha. Expiram, mas a memória fica.",

  // ── Emblemas v2: escada ────────────────────────────────────────────────────
  "badges.ladderV2.eyebrow": "A escada",
  "badges.ladderV2.heading": "O que cada nível <em>desbloqueia</em>",
  "badges.ladderV2.sub":
    "Quase tudo o que a QueerPulse oferece está aberto desde o Nível 1. Estes degraus mostram o que cada nível acrescenta, e só incluem o que já existe.",
  "badges.ladderV2.passed": "Alcançado",
  "badges.ladderV2.ahead": "Por vir",
  "badges.ladderV2.beyondTitle": "Depois de {name}",
  "badges.ladderV2.beyondBody": "A escada acaba aqui. A comunidade continua.",

  // ── Emblemas v2: extrato de XP ────────────────────────────────────────────
  "badges.ledger.eyebrow": "Extrato",
  "badges.ledger.heading": "De onde vieram os <em>pontos</em>",
  "badges.ledger.subWithCount":
    "{count} registos. O teu nível é calculado a partir desta lista e não fica guardado à parte.",
  "badges.ledger.subEmpty":
    "O teu nível é calculado a partir desta lista e não fica guardado à parte.",
  "badges.ledger.sparkXp": "{xp} XP",
  "badges.ledger.sparkAriaLabel": "XP ao longo do tempo, a terminar em {xp} XP",
  "badges.ledger.colDate": "Data",
  "badges.ledger.colWhat": "O que aconteceu",
  "badges.ledger.colXp": "XP",
  "badges.ledger.colTotal": "Total",
  "badges.ledger.showAll": "Mostrar todos os {count} eventos",
  "badges.ledger.showLess": "Mostrar menos",
  "badges.ledger.emptyTitle": "Ainda sem histórico.",
  "badges.ledger.emptyBody":
    "Cada ponto fica aqui com uma data e uma descrição, para veres sempre de onde veio o teu nível.",

  // Distintivos e razoes do registo de XP (DES-141, DES-143). O backend
  // guarda IDs de maquina estaveis, persistidos em
  // recognition_awards.badge_key, por isso as palavras vivem aqui.
  "badges.ledger.reason.moderationRemoval":
    "Nova contagem depois de uma remoção pela moderação",
  "badges.ledger.reason.moderationRemovalWhy":
    "A moderação removeu conteúdo teu e essa decisão continua ativa na tua conta, por isso o conteúdo removido deixou de contar. Volta a contar na contagem seguinte depois de a decisão ser levantada.",
  "badges.ledger.reason.rebase": "Pontos reequilibrados",
  "badges.ledger.reason.rebaseWhy":
    "Os pontos passaram a vir só de atividade em que outra pessoa participou. Esta linha é a correção única que acertou o teu total.",
  "badges.ledger.reason.adjustment": "Correção ao teu total",
  "badges.ledger.reason.adjustmentWhy":
    "Esta linha foi registada pela plataforma. Fala com a equipa da comunidade se quiseres saber os detalhes.",
  "perks.sidebar.explainBody":
    "As vantagens são a forma de quem continua a aparecer receber um pouco mais de volta. Cada nível representa algo real: tempo por cá, eventos a que foste, conexões que fizeste. O que desbloqueias é uma fatia maior do que a plataforma já consegue fazer.",
  "perks.sidebar.suggestLabel":
    "O que tornaria mais valioso fazeres parte da comunidade a longo prazo?",
  "badges.case.categoryToggleLabel": "Mostrar emblemas de {category}",
  "badges.category.attendance": "Presença",
  "badges.category.community": "Comunidade",
  "badges.category.culture": "Cultura",
  "badges.category.exploration": "Exploração",
  "badges.category.hosting": "Organização",
  "badges.category.milestones": "Marcos",
  "badges.category.platform": "Plataforma",
  "badges.category.quizNights": "Noites de quiz",
  "badges.quiz.count": "×{count}",
  "badges.quiz.countLabel_one": "Ganho uma vez",
  "badges.quiz.countLabel_other": "Ganho {count} vezes",
  "badges.quiz.winsHeading": "Vitórias",
  "badges.quiz.maskedEvent": "Noite de quiz QueerPulse",
  "badges.quiz.winLine": "{event}, jogo {number}",
  "badges.quiz.howChecked":
    "Dado a quem vence um jogo numa noite de quiz oficial da QueerPulse",
  "badges.quiz.adultsDefaultHidden":
    "As vitórias em eventos 18+ começam escondidas do teu perfil",
  "badges.catalog.localScout.name": "Radar do Bairro",
  "badges.catalog.localScout.locked": "Guarda 3 sítios no diretório Local",
  "badges.catalog.localScout.earned": "Guardaste 3 sítios no diretório Local",
  "badges.catalog.wellRead.name": "Boa Leitura",
  "badges.catalog.wellRead.locked": "Guarda 5 artigos ou recursos",
  "badges.catalog.wellRead.earned": "Guardaste 5 artigos ou recursos",
  "badges.catalog.firstGathering.name": "Primeiro Evento",
  "badges.catalog.firstGathering.locked": "Vai ao teu primeiro evento",
  "badges.catalog.firstGathering.earned": "Foste a um evento QueerPulse",
  "badges.catalog.threeCompany.name": "Três é Companhia",
  "badges.catalog.threeCompany.locked": "Vai a 3 eventos",
  "badges.catalog.threeCompany.earned": "3 eventos a que foste",
  "badges.catalog.regularAttendee.name": "Presença Habitual",
  "badges.catalog.regularAttendee.locked": "Vai a 5 eventos num ano",
  "badges.catalog.regularAttendee.earned": "5 eventos num ano",
  "badges.catalog.decade.name": "Aniversário",
  "badges.catalog.decade.locked": "Faz 1 ano na comunidade",
  "badges.catalog.decade.earned": "Na comunidade há 1 ano",
  "badges.catalog.connector.name": "Elo de Conexão",
  "badges.catalog.connector.locked": "Faz 10 conexões",
  "badges.catalog.connector.earned": "10 conexões feitas",
  "badges.catalog.vouch.name": "Voto de confiança",
  "badges.catalog.vouch.locked":
    "Dá um voto de confiança a uma pessoa nova na comunidade",
  "badges.catalog.vouch.earned":
    "Deste um voto de confiança a uma pessoa nova na comunidade",
  "badges.catalog.threadStarter.name": "Início de Conversa",
  "badges.catalog.threadStarter.locked": "Começa uma conversa na comunidade",
  "badges.catalog.threadStarter.earned": "Começaste uma conversa na comunidade",
  "badges.catalog.networker.name": "Rede Alargada",
  "badges.catalog.networker.locked": "Cria conexões com 50 pessoas",
  "badges.catalog.networker.earned": "Criaste conexões com 50 pessoas",
  "badges.catalog.contributor.name": "Quem Contribui",
  "badges.catalog.contributor.locked": "Envia a tua história",
  "badges.catalog.contributor.earned": "Enviaste a tua história",
  "badges.catalog.twoHomes.name": "Duas Casas",
  "badges.catalog.twoHomes.locked": "Entra numa segunda comunidade",
  "badges.catalog.twoHomes.earned": "Entraste numa segunda comunidade",
  "badges.catalog.foundingMember.name": "Da Primeira Hora",
  "badges.catalog.foundingMember.locked":
    "Entra entre as primeiras 500 pessoas",
  "badges.catalog.foundingMember.earned":
    "Entraste entre as primeiras 500 pessoas",
  "badges.catalog.sustainer.name": "Com Raízes",
  "badges.catalog.sustainer.locked": "Faz 6 meses na comunidade",
  "badges.catalog.sustainer.earned": "Na comunidade há 6 meses",
  "badges.catalog.workReady.name": "Perfil de Trabalho Pronto",
  "badges.catalog.workReady.locked":
    "Preenche o teu Perfil de Trabalho (competências e áreas de foco)",
  "badges.catalog.workReady.earned": "Completaste o Perfil de Trabalho",
  "badges.catalog.eventHost.name": "Quem Organiza",
  "badges.catalog.eventHost.locked": "Organiza um evento QueerPulse",
  "badges.catalog.eventHost.earned": "Organizaste um evento QueerPulse",
  "badges.catalog.serialHost.name": "Organização em Série",
  "badges.catalog.serialHost.locked": "Organiza 3 eventos aprovados",
  "badges.catalog.serialHost.earned": "Organizaste 3 eventos aprovados",
  "badges.catalog.firstSteps.name": "Primeiros Passos",
  "badges.catalog.firstSteps.locked": "Termina a tua lista de primeiros passos",
  "badges.catalog.firstSteps.earned": "Terminaste a lista de primeiros passos",
  "badges.catalog.pride2026.name": "Pride 2026",
  "badges.catalog.pride2026.locked": "Desfila com o bloco QueerPulse",
  "badges.catalog.pride2026.earned": "Desfilaste com o bloco QueerPulse",
  "badges.catalog.firstTable2026.name": "Ano Novo, Primeira Mesa",
  "badges.catalog.firstTable2026.locked": "Vai ao primeiro evento do ano",
  "badges.catalog.firstTable2026.earned": "Foste ao primeiro evento do ano",
  "badges.catalog.winterWarmth2026.name": "Calor de Inverno",
  "badges.catalog.winterWarmth2026.locked":
    "Leva uma pessoa nova a um evento de dezembro",
  "badges.catalog.winterWarmth2026.earned":
    "Levaste uma pessoa nova a um evento de dezembro",

  "badges.catalog.pride2026.window": "Aberto até {date}",
  "badges.catalog.firstTable2026.window": "Só em janeiro",
  "badges.catalog.winterWarmth2026.window": "Abre a {date}",

  // Os sete degraus da escada de XP. Nada persiste o NOME de um nivel, so o
  // xp, por isso o numero e o id estavel e as palavras vivem aqui.
  //
  // Escritos como um arco por onde se anda, no mesmo registo neutro "Quem .."
  // e "Com .." dos distintivos, e nenhum flexiona em genero. O nivel 3 e
  // "Sempre Por Ca" e NAO "Presenca Habitual", que e o distintivo
  // `regular-attendee`: sao coisas diferentes e tem de se ler como tal.
  "levels.newcomer": "Quem Chega",
  "levels.explorer": "À Descoberta",
  "levels.regular": "Sempre Por Cá",
  "levels.familiar": "Cara Conhecida",
  "levels.trusted": "De Confiança",
  "levels.anchor": "Âncora",
  "levels.pillar": "Pilar",

  // Escada de vantagens. A lista chegava ao cliente como frases em INGLES, por
  // isso quem le portugues lia a escada toda em ingles. Passa a levar ids
  // estaveis, com o ingles como reserva. As chaves de PERK_CATALOG sao
  // PERSISTIDAS e nunca podem ser renomeadas.
  "perks.group.available": "Disponíveis para resgatar",
  "perks.group.coming": "A partir do Nível {level} · {name}",
  "perks.group.claimed": "Já resgatadas",
  "perks.ladder.statusDone": "Concluído",
  "perks.ladder.statusCurrent": "Atual",
  "perks.ladder.statusXpAway_one": "falta {count} XP",
  "perks.ladder.statusXpAway_other": "faltam {count} XP",
  "perks.ladder.statusLocked": "Bloqueado",
  "perks.claim.unlocksAt": "Abre no Nível {level} · {name}",
  "perks.claim.claimedOn": "Resgatado a {date}",
  "perks.claim.higherAllowanceCta": "Resgatar o limite maior",
  "perks.claim.higherAllowanceToast":
    "Resgatado. O teu limite mensal de convites é maior a partir de agora",
  "perks.category.community": "Comunidade",
  "perks.category.membership": "Adesão",
  "perks.catalog.vouchAccess.title": "Poder dar votos de confiança",
  "perks.catalog.vouchAccess.desc":
    "A possibilidade de dares votos de confiança a outras pessoas da comunidade, um sinal que as ajuda a destacar-se. Toda a gente com conta ativa tem isto desde o primeiro dia.",
  "perks.catalog.vouchAccess.autoLabel":
    "Disponível para toda a gente com conta ativa",
  "perks.catalog.inviteQuotaLevel4.title": "Mais convites por mês",
  "perks.catalog.inviteQuotaLevel4.desc":
    "Resgata e o teu limite mensal de convites passa de {base} para {total}. Os convites renovam-se no primeiro dia de cada mês.",
  "perks.catalog.inviteQuotaLevel5.title": "O limite mais alto de convites",
  "perks.catalog.inviteQuotaLevel5.desc":
    "Resgata e o teu limite mensal de convites passa de {base} para {total}. A comunidade cresce graças a pessoas como tu.",
  "perks.catalog.inviteQuotaAtLimit.desc":
    "O teu limite mensal de convites é de {total}.",
  "perks.catalog.invitePaused.desc":
    "Os teus convites estão em pausa. Podes resgatar isto na mesma, e o limite maior começa quando a nossa equipa voltar a ativar os teus convites.",
  "perks.base.browseDirectory": "Ver o diretório de membros",
  "perks.base.joinGatherings": "Ir a eventos e confirmar presença",
  "perks.base.directMessages": "Enviar mensagens diretas a outras pessoas",
  "perks.base.saveArticles": "Guardar artigos e recursos",
  "perks.base.joinCommunities": "Entrar em comunidades",
  "perks.base.hostGathering": "Organizar um evento",

  "badges.ledger.integrityHeading": "Porque podes confiar nisto",
  "badges.ledger.integrity1Title": "Contado a partir do que já fizeste.",
  "badges.ledger.integrity1Body":
    "As presenças vêm da tua própria confirmação num evento que já começou. Não precisas de registar mais nada.",
  "badges.ledger.integrity2Title": "Cada ponto tem uma linha.",
  "badges.ledger.integrity2Body":
    "Cada aumento entra nesta lista com data e descrição, para o total poder ser conferido com ela.",
  // Era "Os pontos nunca sao retirados.", uma promessa absoluta mesmo por
  // cima de uma linha negativa real. DES-141.
  "badges.ledger.integrity3Title": "Os pontos só são retirados num caso.",
  "badges.ledger.integrity3Body":
    "As tuas edições e o que apagas nunca baixam o total: um voto de confiança retirado ou uma publicação que arrumaste deixam-no onde estava. Enquanto uma remoção decidida pela moderação estiver ativa na tua conta, o conteúdo removido deixa de contar, e os convites mensais extra que o teu nível dá vão com ele. Quando a decisão é levantada, a contagem seguinte repõe o que a tua atividade ainda sustenta.",
  "badges.ledger.integrity4Title": "Escolhes o que se vê.",
  "badges.ledger.integrity4Body":
    "Qualquer emblema que ganhes pode ser escondido do teu perfil, um a um. Um emblema escondido fica nesta página para ti.",
  "badges.ledger.integrity5Title": "Sem tabela de classificação.",
  "badges.ledger.integrity5Body":
    "Nunca comparamos as pessoas entre si. A raridade descreve o próprio emblema.",
  "badges.ledger.footnoteCount":
    "{badges} emblemas · {levels} níveis · um extrato que podes auditar.",
  "badges.ledger.footnoteContact":
    "Alguma coisa não bate certo? Fala com a equipa da comunidade.",

  // ── Emblemas v2: momento de ganhar + cartão do espólio ────────────────────
  "badges.earn.kickerBadge": "Emblema ganho",
  "badges.earn.kickerGiven": "Recebeste isto",
  "badges.earn.body": "São +{xp} XP, e o emblema é teu, quer o mostres ou não.",
  "badges.earn.putInCase": "Guardar na vitrina",
  "badges.earn.footnote":
    "Nível {level} · {name} · privado até dizeres o contrário",
  "badges.caseCard.title": "A tua vitrina",
  "badges.caseCard.subtitle": "QueerPulse · Lisboa",
  "badges.caseCard.emptyDesc": "Uma vitrina vazia. Volta daqui a um mês.",
  "badges.caseCard.footStats": "{count} emblemas · {xp} XP",
  "badges.caseCard.close": "Fechar",

  // ── Chrome da página de vantagens (PerksPage, PerksSections) ───────────────
  "perks.page.backToBadges": "Emblemas e nível",
  "perks.page.title": "As tuas <em>vantagens</em>",
  "perks.page.availableToRedeem_one":
    "{count} vantagem disponível para resgatar",
  "perks.page.availableToRedeem_other":
    "{count} vantagens disponíveis para resgatar",
  "perks.page.loading": "A carregar as tuas vantagens…",
  "perks.page.errorTitle": "Não conseguimos carregar as tuas vantagens",
  "perks.page.errorDescription":
    "Não conseguimos aceder aos teus emblemas e ao teu nível. Tenta novamente daqui a pouco.",
  "perks.page.emptyTitle": "Ainda sem vantagens",
  "perks.page.emptyDescription":
    "Sobe de nível e as tuas vantagens aparecem aqui para resgatar.",
  "perks.sidebar.yourLevelTitle": "O teu nível",
  "perks.sidebar.xpSummary":
    "{xp} / {xpMax} XP · {xpToNext} para o Nível {nextLevel}",
  "perks.sidebar.nextUnlockNote":
    "O teu próximo degrau é o <strong>Nível {nextLevel} · {nextName}</strong>. O que desbloqueia está na escada.",
  "perks.sidebar.seeAllBadgesCta": "Ver todos os emblemas e níveis",
  "perks.sidebar.explainedTitle": "Como funcionam as vantagens",
  "perks.sidebar.suggestTitle": "Sugerir uma vantagem",
  "perks.sidebar.suggestPlaceholder": "Partilha uma ideia…",
  "perks.sidebar.sendSuggestionCta": "Enviar sugestão",
  "perks.sidebar.suggestUnavailableNote":
    "As sugestões de vantagens ainda não estão abertas. Volta aqui mais tarde.",
  "perks.claim.alreadyActive": "Já ativo",
  "perks.claim.active": "Ativo",
  "perks.claim.claimed": "Resgatado",
  "perks.claim.claiming": "A resgatar…",
  "perks.claim.errorToast":
    "Não conseguimos resgatar essa vantagem. Tenta novamente daqui a pouco.",
  "perks.claim.error.levelNotReached":
    "Ainda não chegaste ao nível em que esta vantagem se desbloqueia. Continua e ela fica disponível para ti.",

  // ── A tua rede (ProfileNetworkStats + NetworkListModal) — só do dono ─────────
  "network.title": "A tua rede",
  "network.group.connected": "Conexões",
  "network.group.vouchedGiven": "Votos de confiança que deste",
  "network.group.vouchedReceived": "Votos de confiança que recebeste",
  "network.row.connected": "conexão feita {time}",
  "network.row.connectedNoTime": "conexão feita",
  "network.row.vouchedGiven": "deste um voto de confiança {time}",
  "network.row.vouchedGivenNoTime": "deste um voto de confiança",
  "network.row.vouchedReceived": "deu-te um voto de confiança {time}",
  "network.row.vouchedReceivedNoTime": "deu-te um voto de confiança",
  "network.viewAllAria": "Ver todas as {count} em {group}",
  "network.modalSub_one": "{count} pessoa",
  "network.modalSub_other": "{count} pessoas",
  "network.searchPlaceholder": "Pesquisa por nome",
  "network.searchAria": "Pesquisar nesta lista por nome",
  "network.noMatches": "Ninguém aqui corresponde a “{query}”.",

  // ── Painel "Quem vê o quê" (WhoSeesWhatSheet + Presets/FieldToggles/Identities/HiddenFrom/Reports/NameChange) ──
  "profile.whoSeesWhat.title": "Quem vê o quê",

  "profile.whoSeesWhat.presets.heading": "Predefinições rápidas",
  "profile.whoSeesWhat.presets.sub":
    "Um toque define a tua foto, bairro, votos de confiança e o que procuras, tudo junto.",
  "profile.whoSeesWhat.presets.findable.label": "À vista",
  "profile.whoSeesWhat.presets.findable.desc":
    "Foto, bairro, votos de confiança e o que procuras ficam todos visíveis.",
  "profile.whoSeesWhat.presets.careful.label": "Reservado",
  "profile.whoSeesWhat.presets.careful.desc":
    "A foto e o bairro ficam privados. Os votos de confiança e o que procuras continuam visíveis.",
  "profile.whoSeesWhat.presets.closed.label": "Fechado",
  "profile.whoSeesWhat.presets.closed.desc":
    "Foto, bairro, votos de confiança e o que procuras ficam todos privados.",

  "profile.whoSeesWhat.activity.heading": "Há quanto tempo estiveste por cá",
  "profile.whoSeesWhat.activity.sub":
    "As outras pessoas conseguem ver mais ou menos há quanto tempo estiveste por cá. Guardamos só o mês e nada mais preciso: sem datas, sem horas, sem um ponto a dizer que estás online agora.",
  "profile.whoSeesWhat.activity.hideLabel": "Esconder isto das outras pessoas",
  "profile.whoSeesWhat.activity.hideDesc":
    "Desliga a linha para toda a gente e tira-te da ordenação Com atividade recente. Continuas a vê-la aqui.",
  "profile.whoSeesWhat.activity.current":
    "Neste momento apareces como: {band}.",
  "profile.whoSeesWhat.activity.none":
    "Ainda não há nada registado, por isso o teu perfil não mostra linha nenhuma.",
  "profile.whoSeesWhat.activity.error":
    "Não foi possível guardar. Tenta outra vez.",
  "profile.whoSeesWhat.activity.demo":
    "Estás na demonstração. Inicia sessão para mudares a definição a sério.",
  "profile.whoSeesWhat.fields.heading": "Controlos de visibilidade",
  "profile.whoSeesWhat.fields.sub": "Cada um tem efeito imediato.",
  "profile.whoSeesWhat.fields.photo.label": "Foto",
  "profile.whoSeesWhat.fields.photo.desc":
    "Mostra a tua foto no perfil, no cartão do diretório e nos teus cartões de membro.",
  "profile.whoSeesWhat.fields.hood.label": "Bairro",
  "profile.whoSeesWhat.fields.hood.desc":
    "Mostra em que bairro de Lisboa estás.",
  "profile.whoSeesWhat.fields.vouchers.label": "Votos de confiança",
  "profile.whoSeesWhat.fields.vouchers.desc":
    "Mostra quem te deu um voto de confiança.",
  "profile.whoSeesWhat.fields.intent.label": "O que procuras",
  "profile.whoSeesWhat.fields.intent.desc":
    "Mostra o que procuras no teu perfil.",
  "profile.whoSeesWhat.fields.ambassador.label":
    "Etiqueta de pessoa embaixadora",
  "profile.whoSeesWhat.fields.ambassador.desc":
    "Mostra a tua etiqueta junto ao teu nome, no filtro de pessoas embaixadoras e a quem convidas. As tuas vantagens mantêm-se na mesma.",

  "profile.whoSeesWhat.identities.heading": "Identidades",
  "profile.whoSeesWhat.identities.sub":
    "Escolhe que identidades tuas aparecem na pesquisa e no diretório.",
  "profile.whoSeesWhat.identities.empty":
    "Ainda não adicionaste nenhuma identidade.",
  "profile.whoSeesWhat.identities.emptyLink": "Adicionar identidades",

  "profile.whoSeesWhat.hiddenFrom.heading": "Escondido de",
  "profile.whoSeesWhat.hiddenFrom.sub":
    "O teu perfil fica invisível para quem estiver nesta lista, mesmo que haja uma conexão entre vocês.",
  "profile.whoSeesWhat.hiddenFrom.demoNote":
    "Estás numa conta de demonstração, por isso aqui não dá para simular esconder o teu perfil de alguém.",
  "profile.whoSeesWhat.hiddenFrom.empty":
    "Ainda não escondeste o teu perfil de ninguém.",
  "profile.whoSeesWhat.hiddenFrom.addButton": "Esconder de alguém",
  "profile.whoSeesWhat.hiddenFrom.remove": "Remover",
  "profile.whoSeesWhat.hiddenFrom.removeAria": "Remover {name}",
  "profile.whoSeesWhat.hiddenFrom.pickerTitle": "Esconder o teu perfil de",
  "profile.whoSeesWhat.hiddenFrom.pickerSearchPlaceholder": "Pesquisa por nome",
  "profile.whoSeesWhat.hiddenFrom.pickerNoResults":
    "Ninguém com esse nome. Experimenta escrever de outra forma.",
  "profile.whoSeesWhat.hiddenFrom.pickerLoadMore": "Mostrar mais pessoas",
  "profile.whoSeesWhat.hiddenFrom.pickerLoadingMore": "A carregar…",
  "profile.whoSeesWhat.hiddenFrom.toast.hidden":
    "Escondido. Essa pessoa deixa de ver o teu perfil.",
  "profile.whoSeesWhat.hiddenFrom.toast.unhidden":
    "Já não está escondido. Essa pessoa volta a ver o teu perfil.",
  "profile.whoSeesWhat.hiddenFrom.toast.error":
    "Algo correu mal. Tenta novamente.",
  "profile.whoSeesWhat.hiddenFrom.error.self":
    "Não podes esconder o teu perfil de ti. Escolhe outra pessoa.",
  "profile.whoSeesWhat.hiddenFrom.error.notFound":
    "Não encontrámos essa pessoa, por isso nada mudou. Pode ter saído ou mudado o endereço do perfil.",
  "profile.whoSeesWhat.hiddenFrom.error.notHidden":
    "O teu perfil já não está escondido dessa pessoa. Atualiza para ver a tua lista atual.",

  "profile.whoSeesWhat.reports.heading": "Denúncias que fizeste",
  "profile.whoSeesWhat.reports.sub":
    "Um registo do que denunciaste e em que ponto está.",
  "profile.whoSeesWhat.reports.empty": "Ainda não fizeste nenhuma denúncia.",
  "profile.whoSeesWhat.reports.error":
    "Não conseguimos carregar as tuas denúncias.",
  "profile.whoSeesWhat.reports.viewAll": "Ver todas as tuas denúncias",

  "profile.whoSeesWhat.nameChange.heading": "O teu nome de utilizador",
  "profile.whoSeesWhat.nameChange.sub":
    "O teu nome de utilizador é @{handle}. Muda-o quando quiseres.",
  "profile.whoSeesWhat.nameChange.button": "Mudar o nome de utilizador",

  "profile.whoSeesWhat.toast.saved": "Guardado.",
  "profile.whoSeesWhat.toast.error":
    "Não foi possível guardar. Tenta novamente.",

  // ── Painel "Os teus dados" (AccountDataSheet + Export/StepAway/Dsar) ────────
  "profile.accountData.title": "Os teus dados",

  "profile.accountData.export.title": "Descarregar os teus dados",
  "profile.accountData.export.intro":
    "Pede uma cópia de tudo o que a QueerPulse guarda sobre ti. Vamos preparar o ficheiro em segundo plano, e isto pode demorar alguns minutos.",
  "profile.accountData.export.cta": "Pedir exportação",
  "profile.accountData.export.requesting": "A pedir…",
  "profile.accountData.export.status.queued": "Em fila",
  "profile.accountData.export.status.processing": "A preparar",
  "profile.accountData.export.status.ready": "Pronto",
  "profile.accountData.export.status.failed": "Falhou",
  "profile.accountData.export.status.expired": "Expirado",
  "profile.accountData.export.statusNote":
    "Estamos a preparar o teu ficheiro. Esta página atualiza-se sozinha, sem precisares de recarregar.",
  "profile.accountData.export.downloadCta": "Descarregar ficheiro",
  "profile.accountData.export.expiresNote": "Este link expira a {date}.",
  "profile.accountData.export.retryCta": "Tentar novamente",
  "profile.accountData.export.toast.startError":
    "Não conseguimos iniciar a tua exportação. Tenta novamente.",

  "profile.accountData.stepAway.title": "Fazer uma pausa ou sair",
  "profile.accountData.stepAway.hide.title": "Ocultar-me",
  "profile.accountData.stepAway.hide.body":
    "O teu perfil torna-se invisível e deixas de receber notificações. Podes reverter tudo: volta a iniciar sessão quando quiseres para reativar a conta. Enquanto o perfil estiver oculto, as outras pessoas veem a tua conta como desativada.",
  "profile.accountData.stepAway.hide.cta": "Ocultar-me",
  "profile.accountData.stepAway.hide.confirm.title": "Ocultar o teu perfil?",
  "profile.accountData.stepAway.hide.confirm.body":
    "Vamos terminar a tua sessão e ocultar o teu perfil de imediato. Volta a iniciar sessão quando quiseres. Nada é eliminado.",
  "profile.accountData.stepAway.hide.confirm.cta": "Sim, oculta-me",
  "profile.accountData.stepAway.erase.title": "Apagar-me",
  "profile.accountData.stepAway.erase.body":
    "Elimina permanentemente a tua conta. Há um período de carência de 30 dias para mudares de ideias antes de a eliminação se tornar irreversível.",
  "profile.accountData.stepAway.erase.cta": "Apagar-me",
  "profile.accountData.stepAway.erase.disabledHint":
    "O botão Apagar-me fica disponível assim que verificarmos o que a tua conta passa a outras pessoas.",
  "profile.accountData.stepAway.erase.confirm.title":
    "Pedir a eliminação da conta?",
  "profile.accountData.stepAway.erase.confirm.body":
    "Isto inicia um período de carência de 30 dias. O teu perfil em {profile} desaparece já, a tua sessão termina agora, e tudo é eliminado de forma permanente ao fim dos 30 dias, a não ser que canceles antes.",
  "profile.accountData.stepAway.erase.confirm.cta": "Pedir eliminação",
  "profile.accountData.stepAway.erase.confirm.reasonLabel":
    "Diz-nos porquê, se quiseres (opcional)",
  "profile.accountData.stepAway.erase.confirm.reasonPlaceholder":
    "Opcional, e ajuda-nos a melhorar",
  "profile.accountData.stepAway.dependency.deleteCta": "Eliminar anúncio",
  "profile.accountData.stepAway.dependency.checkFailed":
    "Não conseguimos verificar se alguma das tuas comunidades ou anúncios ainda depende de ti. Podes pedir a eliminação na mesma, e tratamos de tudo o que é teu quando a tua conta for eliminada.",
  "profile.accountData.stepAway.dependency.informationalIntro":
    "Enquanto a tua conta não estiver ativa, não podes passar estas coisas a outra pessoa nem fechá-las por ti, e podes pedir a eliminação na mesma. Quando a tua conta for eliminada, cada comunidade de que és responsável passa para quem é cotitular há mais tempo ou, se não houver, para quem modera há mais tempo. Um espaço sem nenhuma destas pessoas passa para quem é responsável pela comunidade-mãe, e uma comunidade que ninguém possa assumir fica sinalizada para a nossa equipa rever. Os teus anúncios continuam publicados sem pessoa proprietária, e quem gere o espaço pode reivindicá-los.",
  "profile.accountData.stepAway.pending.banner":
    "<strong>A tua conta está agendada para eliminação.</strong> Está tudo oculto agora e será permanentemente apagado a <strong>{date}</strong>. Mudaste de ideias? Ainda podes cancelar.",
  "profile.accountData.stepAway.pending.cancelling": "A cancelar…",
  "profile.accountData.stepAway.pending.cancelCta": "Cancelar eliminação",
  "profile.accountData.stepAway.pending.cancelledToast":
    "Eliminação cancelada. Que bom ter-te de volta.",
  "profile.accountData.stepAway.pending.cancelErrorToast":
    "Não conseguimos cancelar isso. Tenta novamente.",
  "profile.accountData.stepAway.toast.actionError":
    "Algo correu mal. Tenta novamente.",

  "profile.accountData.dsar.article.access": "Acesso (Art. 15.º)",
  "profile.accountData.dsar.article.rectification": "Retificação (Art. 16.º)",
  "profile.accountData.dsar.article.erasure": "Apagamento (Art. 17.º)",
  "profile.accountData.dsar.article.objection": "Oposição (Art. 21.º)",
  "profile.accountData.dsar.title": "Pedir outra coisa",
  "profile.accountData.dsar.intro":
    "Acede, corrige ou opõe-te ao uso dos teus dados: tudo o que fica para além do que Descarregar e Apagar já cobrem.",
  "profile.accountData.dsar.articleGroupLabel": "Que direito?",
  "profile.accountData.dsar.detailsLabel": "De que precisas?",
  "profile.accountData.dsar.detailsPlaceholder":
    "Descreve o que gostarias que fizéssemos",
  "profile.accountData.dsar.submitting": "A enviar…",
  "profile.accountData.dsar.submitCta": "Enviar pedido",
  "profile.accountData.dsar.pastTitle": "Pedidos anteriores",
  "profile.accountData.dsar.pastHint":
    "Respondemos a cada pedido com uma notificação na QueerPulse, e o estado aqui atualiza-se quando o fizermos.",
  "profile.accountData.dsar.pastLoading": "A carregar os teus pedidos…",
  "profile.accountData.dsar.pastError":
    "Não conseguimos carregar os teus pedidos anteriores.",
  "profile.accountData.dsar.pastEmpty": "Ainda não fizeste nenhum pedido.",
  "profile.accountData.dsar.pastRowDueBy": "Resposta até {date}",
  "profile.accountData.dsar.toast.submitted":
    "Pedido recebido, referência {ref}. Respondemos com uma notificação na QueerPulse até {date}.",
  "profile.accountData.dsar.toast.submitError":
    "Não conseguimos enviar esse pedido. Tenta novamente.",

  // --- Listas de guardados (SOC-12) ----------------------------------------
  // Mesmo conjunto de chaves do catálogo EN. A frase que avisa que o link é
  // público aparece antes de o link existir, tal como no EN.
  "savedLists.header.eyebrow": "Os teus guardados",
  "savedLists.header.title": "Listas que vale a pena <em>passar adiante</em>",
  "savedLists.header.lead":
    "Tudo o que guardas fica numa lista. Cria outras para cada motivo: um primeiro encontro, um sítio aberto até tarde, as clínicas que recomendarias a uma pessoa amiga.",
  "savedLists.header.newCta": "Nova lista",

  "savedLists.empty.title": "Ainda não guardaste nada",
  "savedLists.empty.description":
    "Guarda um artigo, um sítio ou um evento e aparece aqui. Podes agrupar os teus guardados em listas quando quiseres.",

  "savedLists.newCard.title": "Nova lista",
  "savedLists.newCard.subtitle": "Agrupa o que guardas por motivo",

  "savedLists.card.meta_one": "1 coisa · atualizada {time}",
  "savedLists.card.meta_other": "{count} coisas · atualizada {time}",

  "savedLists.state.private": "Privada",
  "savedLists.state.shared": "Link ativo",

  "savedLists.recent.heading": "Guardados recentemente",
  "savedLists.recent.count_one": "1 guardado",
  "savedLists.recent.count_other": "{count} guardados",
  "savedLists.recent.fileCta": "Adicionar a uma lista",

  "savedLists.new.eyebrow": "Nova lista",
  "savedLists.new.title": "Dá um nome à tua lista",
  "savedLists.new.nameLabel": "Nome da lista",
  "savedLists.new.namePlaceholder": "Saúde trans-friendly",
  "savedLists.new.privateNote":
    "As listas novas são privadas. Podes criar um link de partilha mais tarde, dentro da lista.",
  "savedLists.new.cancel": "Cancelar",
  "savedLists.new.submit": "Criar lista",

  "savedLists.file.eyebrow": "Adicionar a uma lista",
  "savedLists.file.title": "Que lista?",
  "savedLists.file.cancel": "Cancelar",
  "savedLists.file.filing": "A adicionar…",
  "savedLists.file.empty":
    "Ainda não tens listas. Cria uma e este guardado vai direto para lá.",
  "savedLists.file.success.title": "Adicionado",
  "savedLists.file.success.body":
    "Já está em {name}, e continua nos teus guardados.",
  "savedLists.file.success.done": "Concluído",

  "savedLists.detail.rename": "Mudar o nome",
  "savedLists.detail.renameLabel": "Nome da lista",
  "savedLists.detail.renameSave": "Guardar",
  "savedLists.detail.renameCancel": "Cancelar",
  "savedLists.detail.removeItem": "Tirar {title} desta lista",
  "savedLists.detail.delete": "Apagar lista",
  "savedLists.detail.close": "Fechar",
  "savedLists.detail.empty": "Ainda não há nada nesta lista.",
  "savedLists.detail.defaultNote":
    "Esta lista tem tudo o que guardaste. Para tirar alguma coisa daqui, deixa de a guardar.",
  "savedLists.detail.deleteConfirm.title": "Apagar {name}?",
  "savedLists.detail.deleteConfirm.body":
    "A lista desaparece. Tudo o que está nela continua guardado, e continua em qualquer outra lista onde o tenhas posto. Qualquer link de partilha desta lista deixa de funcionar.",
  "savedLists.detail.deleteConfirm.cta": "Apagar lista",

  "savedLists.share.private.heading": "Esta lista é privada",
  "savedLists.share.private.body":
    "Só tu a vês. Se quiseres passá-la a alguém, podes criar um link.",
  "savedLists.share.private.warning":
    "Qualquer pessoa com o link e uma conta na QueerPulse consegue abrir esta lista. Envia-o só a pessoas em quem confias.",
  "savedLists.share.private.cta": "Criar link de partilha",
  "savedLists.share.points.accountRequired":
    "Precisam de uma conta na QueerPulse e de ter sessão iniciada para a abrir.",
  "savedLists.share.points.anonymous":
    "Veem o nome da lista e o que está nela. Não veem o teu nome, o teu perfil nem a tua foto.",
  "savedLists.share.points.revocable":
    "Podes desligar o link a qualquer momento. Todas as cópias dele deixam de funcionar de imediato.",

  "savedLists.share.live.heading":
    "Quem tiver este link consegue abrir a lista",
  "savedLists.share.live.body":
    "O link só funciona para quem tem conta e sessão iniciada. Mostra o nome da lista e o que está nela, e nada sobre ti.",
  "savedLists.share.live.fieldLabel": "Link de partilha desta lista",
  "savedLists.share.live.copy": "Copiar",
  "savedLists.share.live.copied": "Copiado",
  "savedLists.share.live.copiedToast": "Link copiado",
  "savedLists.share.live.copyErrorToast": "Não foi possível copiar o link",
  "savedLists.share.live.revoke": "Desligar o link",
  "savedLists.share.live.since": "Ativo desde {time}",

  "savedLists.shared.metaTitle": "Uma lista partilhada",
  "savedLists.shared.loading": "A abrir a lista…",
  "savedLists.shared.eyebrow": "Partilhada contigo",
  "savedLists.shared.count_one": "1 coisa",
  "savedLists.shared.count_other": "{count} coisas",
  "savedLists.shared.note":
    "Alguém fez esta lista na QueerPulse e enviou-te o link. Pode desligá-lo quando quiser, e esta página deixa de funcionar quando o fizer.",
  "savedLists.shared.allUnavailable":
    "Já não é possível abrir nenhuma destas coisas. Quem te enviou a lista pode ter uma mais recente.",
  "savedLists.shared.gone.title": "Esta lista não está disponível",
  "savedLists.shared.gone.body":
    "O link pode ter sido desligado, ou nunca ter sido válido. Pede um link novo a quem to enviou.",

  "savedLists.toast.created": "Lista criada",
  "savedLists.toast.createError": "Não foi possível criar a lista",
  "savedLists.toast.renamed": "Nome da lista alterado",
  "savedLists.toast.renameError": "Não foi possível mudar o nome da lista",
  "savedLists.toast.deleted": "Lista apagada",
  "savedLists.toast.deleteError": "Não foi possível apagar a lista",
  "savedLists.toast.shared": "Link de partilha criado",
  "savedLists.toast.shareError": "Não foi possível criar o link",
  "savedLists.toast.revoked": "Link desligado",
  "savedLists.toast.revokeError": "Não foi possível desligar o link",
  "savedLists.toast.fileError": "Não foi possível adicionar a essa lista",
  "savedLists.toast.unfiled": "Tirado da lista",
  "savedLists.toast.unfileError": "Não foi possível tirar da lista",
  "savedLists.error.nameInvalid":
    "O nome de uma lista precisa de 1 a 60 caracteres. Escolhe um nome que caiba e tenta outra vez.",
  "savedLists.error.nameTaken":
    "Já tens uma lista com esse nome. Escolhe outro.",
  "savedLists.error.listLimit":
    "Chegaste ao limite de 30 listas. Apaga uma de que já não precises e cria a nova.",
  "savedLists.error.listGone":
    "Essa lista já não existe. Atualiza as tuas listas guardadas para ver o que há agora.",
  "savedLists.error.defaultNotDeletable":
    "A tua lista principal reúne tudo o que guardaste, por isso não pode ser apagada.",
  "savedLists.error.unfileDefault":
    "Para tirar algo da tua lista principal, deixa de o guardar.",
  "drafts.error.idExists":
    "Já existe um rascunho com este id, por isso mantivemos o que tens. Atualiza para o ver.",
  "drafts.error.gone":
    "Esse rascunho já foi apagado noutro sítio. Atualiza para ver os teus rascunhos atuais.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-34c — PRD-34c - /search category tabs. The tab strip now asks the backend (GET /search/types) which result types are actually live, so a closed surface no longer gets a tab that can only show the empty state. These two keys cover the case where that lookup itself fails: the strip falls back to the categories that need no feature flag (All, Pages) and this compact panel says why, with a retry. Search itself still works, so the copy must not read as a search failure. Rendered through the shared LoadErrorState in SearchPage.tsx.
  "search.tabsError.title": "Não conseguimos carregar <em>as categorias</em>",
  "search.tabsError.body":
    "A pesquisa continua a funcionar e os resultados abaixo estão completos. Só não conseguimos verificar que categorias estão abertas, por isso os filtros acima estão incompletos. Tenta novamente daqui a pouco.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-34c — PRD-34c - /search category tabs. The tab strip now asks the backend (GET /search/types) which result types are actually live, so a closed surface no longer gets a tab that can only show the empty state. These two keys cover the case where that lookup itself fails: the strip falls back to the categories that need no feature flag (All, Pages) and this compact panel says why, with a retry. Search itself still works, so the copy must not read as a search failure. Rendered through the shared LoadErrorState in SearchPage.tsx.

  // Messaging inbox and entry points (scan section 5, 2026-09-15)
  "profile.hello.sendErrorToast":
    "Não foi possível enviar a tua mensagem. Verifica a ligação e tenta outra vez.",
  "profile.hello.openThreadCta": "Abrir a conversa",
  "profile.hello.sending": "A enviar…",
  // ── Studio v2 (2026-10-13): o bloco de playlists do Studio no perfil ──────
  "studioPlaylists.title": "Playlists de {firstName}",
  "studioPlaylists.titleSelf": "As tuas playlists",
  "studioPlaylists.listLabel": "Playlists no Studio",
  "studioPlaylists.trackCount_one": "{count} faixa",
  "studioPlaylists.trackCount_other": "{count} faixas",
  "studioPlaylists.libraryCta": "Abrir a tua biblioteca do Studio",
  "profile.accountData.stepAway.dependency.listingsStayLive":
    "Os teus anúncios continuam publicados sem pessoa proprietária quando a tua conta for eliminada, e quem gere o espaço pode reivindicá-los. Podes eliminar um antes, se o quiseres fora do ar.",
  "profile.hero.recognitionLimited":
    "O nível e os emblemas fazem parte do perfil completo",
  "profile.limited.private.incomingBody":
    "É o que toda a gente vê. {name} pediu para se ligar a ti, por isso podes responder ao pedido aqui em baixo.",
  "profile.accountData.stepAway.dependency.communitiesPassOn":
    "A eliminação da tua conta não fica à espera destas comunidades. Quando a tua conta for eliminada, cada comunidade de que és responsável passa para quem é cotitular há mais tempo ou, se não houver, para quem modera há mais tempo. Um espaço sem nenhuma destas pessoas passa para quem é responsável pela comunidade-mãe, e uma comunidade que ninguém possa assumir fica sinalizada para a nossa equipa rever. Para escolheres quem fica com uma delas, oferece-lhe a gestão antes.",
  // Cinema follow-ups: film search results
  "search.type.film": "Filmes",
};
