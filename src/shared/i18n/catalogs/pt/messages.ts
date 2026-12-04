import type { Catalog } from "../../types";

/** Mensagens — pt-PT inclusivo. Mesmas chaves que `en/messages.ts`. Nomes,
 *  pronomes, textos de mensagens e datas antigas mantêm-se em inglês (dados
 *  de pessoas/conversas); só o texto à volta é traduzido. */
export const messages: Catalog = {
  // Lista de conversas (MessagesThreadList)
  "thread.composeTooltip": "Nova mensagem",
  "thread.searchPlaceholder": "Pesquisar mensagens e pessoas…",
  "thread.searchAria": "Pesquisar mensagens e conversas",
  "thread.clearSearch": "Limpar pesquisa",
  // DES-194: anunciado enquanto o primeiro carregamento da caixa de entrada
  // está em curso, já que as linhas do esqueleto por baixo são todas
  // `aria-hidden`.
  "thread.loadingInbox": "A carregar as tuas conversas…",
  "thread.emptyTitle": "Ainda sem conversas",
  "thread.emptyDescription":
    "Quando começares uma conversa, ela fica aqui: um espaço tranquilo e privado só para ti e para quem contactares.",
  "thread.newMessage": "Nova mensagem",
  "thread.presenceOnline": "Online agora",
  "thread.menuAria": "Opções da conversa",
  "thread.pinChat": "Fixar conversa",
  "thread.unpinChat": "Desafixar conversa",
  "thread.pinnedIndicator": "Conversa fixada",
  "thread.pinCapReached": "Podes fixar até 3 conversas",
  "thread.favoriteChat": "Adicionar aos favoritos",
  "thread.unfavoriteChat": "Remover dos favoritos",
  "thread.favoriteIndicator": "Conversa favorita",
  "thread.muteChat": "Silenciar notificações",
  "thread.unmuteChat": "Reativar notificações",
  "thread.mutedIndicator": "Notificações silenciadas",
  "thread.archiveChat": "Arquivar conversa",
  "thread.unarchiveChat": "Desarquivar conversa",
  "thread.archivedIndicator": "Conversa arquivada",
  // PRD-225. Uma entrada do menu que alterna consoante o estado da conversa,
  // como todos os pares acima. "Marcar como lida" reutiliza a mutação normal
  // de leitura, por isso avança a marca real e limpa a marcação manual no
  // mesmo pedido.
  "thread.markUnread": "Marcar como não lida",
  "thread.markRead": "Marcar como lida",
  "thread.deleteChat": "Apagar conversa",
  // Separadores de filtro da caixa de entrada
  "thread.tabAll": "Todas",
  "thread.tabUnread": "Não lidas",
  "thread.tabFavorites": "Favoritas",
  "thread.tabGroups": "Grupos",
  "thread.tabArchived": "Arquivadas",
  "thread.tabEmptyUnread": "Sem conversas por ler",
  "thread.tabEmptyFavorites": "Ainda sem conversas favoritas",
  "thread.tabEmptyGroups": "Ainda sem conversas de grupo",
  "thread.tabEmptyArchived": "Sem conversas arquivadas",
  "thread.tabEmptyAllArchived":
    "Todas as conversas estão arquivadas. Vê o separador Arquivadas para as encontrar.",
  "deleteChat.confirmTitle": "Apagar esta conversa?",
  "deleteChat.confirmBody":
    "Desaparece da tua caixa de entrada e limpa a tua cópia. {name} mantém a dele(a), e se te enviar mensagem outra vez, a conversa volta só com as mensagens novas.",
  "deleteChat.confirmBodyGeneric":
    "Desaparece da tua caixa de entrada e limpa a tua cópia. A outra pessoa mantém a dela, e se te enviar mensagem outra vez, a conversa volta só com as mensagens novas.",
  "deleteChat.confirmCta": "Apagar conversa",
  "deleteChat.cancelCta": "Cancelar",
  // PRD-357: "apagar conversa" num GRUPO só limpa a tua própria cópia (não há
  // "apagar para todos" num grupo), por isso o texto é próprio de grupo em vez
  // de reutilizar o de cima, que promete que a conversa "volta", uma promessa
  // que um grupo não pode fazer.
  "deleteChat.confirmTitleGroup": "Limpar esta conversa de grupo?",
  "deleteChat.confirmBodyGroup":
    "Isto limpa a conversa de grupo só para ti. Os outros membros mantêm a deles, e continuas a poder enviar mensagens se fores um membro ativo.",
  "deleteChat.confirmCtaGroup": "Limpar conversa",

  // GIF picker (Composer + GifPicker)
  "gif.open": "Enviar um GIF",
  "gif.panelLabel": "Seletor de GIF",
  "gif.searchPlaceholder": "Procurar GIFs",
  "gif.loading": "A carregar GIFs…",
  "gif.empty": "Nenhum GIF encontrado",
  "gif.error": "Não foi possível carregar os GIFs. Tenta de novo",
  "gif.loadMore": "Ver mais",
  "gif.poweredBy": "Com tecnologia KLIPY",
  "gif.comingSoonTitle": "Os GIFs estão a chegar",
  "gif.comingSoonHint":
    "Estamos a preparar a pesquisa de GIFs. Volta em breve para dar movimento às tuas mensagens.",

  // Seletor de emoji (EmojiComposerButton + EmojiPicker) — só no ambiente de
  // computador, o botão de sorriso dentro da barra de escrita. Os nomes das
  // categorias servem também de nome acessível para cada separador da lista
  // (botões só com ícone).
  "emoji.trigger": "Emoji",
  "emoji.panelLabel": "Seletor de emoji",
  "emoji.searchPlaceholder": "Procurar emoji",
  "emoji.loading": "A carregar emoji…",
  "emoji.loadError": "Não foi possível carregar os emoji. Tenta de novo",
  "emoji.empty": "Nenhum emoji encontrado",
  "emoji.searchResultsCount_one": "{count} emoji encontrado",
  "emoji.searchResultsCount_other": "{count} emojis encontrados",
  "emoji.railLabel": "Categorias de emoji",
  "emoji.recentsLabel": "Usados recentemente",
  "emoji.categorySmileys": "Smileys e emoções",
  "emoji.categoryPeople": "Pessoas e corpo",
  "emoji.categoryAnimals": "Animais e natureza",
  "emoji.categoryFood": "Comida e bebida",
  "emoji.categoryActivities": "Atividades",
  "emoji.categoryTravel": "Viagens e lugares",
  "emoji.categoryObjects": "Objetos",
  "emoji.categorySymbols": "Símbolos",
  "emoji.categoryFlags": "Bandeiras",

  // Seletor de stickers (StickerPicker + separador do EmojiPicker, ComposerAttachButton)
  "sticker.open": "Enviar um sticker",
  "sticker.panelLabel": "Seletor de stickers",
  "sticker.packsLabel": "Packs de stickers",
  "sticker.recentsLabel": "Usados recentemente",
  "sticker.loading": "A carregar stickers…",
  "sticker.loadError": "Não foi possível carregar os stickers. Tenta de novo",
  "sticker.empty": "Ainda sem stickers",
  "sticker.imageAlt": "Sticker de {label}",
  "sticker.attachmentLabel": "Sticker",
  "sticker.searchLabel": "Pesquisar stickers",
  "sticker.searchResultsLabel": "Resultados da pesquisa",
  "sticker.searchResultsCount_one": "{count} sticker encontrado",
  "sticker.searchResultsCount_other": "{count} stickers encontrados",
  "sticker.searchEmpty": "Nenhum sticker corresponde a “{query}”.",
  "sticker.searchNoResults": "Nenhum sticker encontrado",
  "sticker.clearSearch": "Limpar pesquisa",
  // Separador dentro do seletor de emoji; mantém-se na família emoji.*, já
  // que rotula esse separador em vez do seletor de stickers autónomo.
  "emoji.tabsLabel": "Emoji e stickers",
  "emoji.tabEmoji": "Emoji",
  "emoji.tabStickers": "Stickers",

  // Menu de anexos (ComposerAttachButton) — o clipe dentro da barra de
  // escrita e o menu Foto / Ficheiro / GIF que abre. As linhas reutilizam
  // attachments.open, attachments.openDocument e gif.open como rótulos
  // VISÍVEIS, para nunca dizerem uma coisa e anunciarem outra.
  "attachments.menuOpen": "Anexar",
  "attachments.menuLabel": "Anexar a esta mensagem",

  // Anexos de imagem (ImageComposerButton do Composer, MessageBubbleBody)
  "attachments.open": "Enviar uma foto",
  "attachments.imageAlt": "Mensagem com foto",
  "attachments.fallbackText": "Foto",
  "attachments.previewUnavailable": "Pré-visualização indisponível",

  // Ecrã de legenda em ecrã inteiro (AttachmentCaptionScreen), estilo
  // WhatsApp Web, aberto depois de escolheres uma foto ou GIF, antes de
  // seguir como mensagem.
  "attachments.captionScreenLabel": "Adiciona uma legenda antes de enviar",
  "attachments.captionPlaceholder": "Adiciona uma legenda",
  "attachments.captionSend": "Enviar",
  "attachments.captionDiscard": "Descartar",

  // Visualizador de fotos em ecrã inteiro (ChatImageViewer e a sua barra),
  // aberto ao tocar numa bolha de foto ou GIF. Responder/Reencaminhar/Guardar
  // reutilizam as chaves actions.* acima.
  "viewer.open": "Abrir a foto de {sender}",
  "viewer.dialogLabel": "Foto de {sender}, {time}",
  "viewer.close": "Fechar a foto",
  "viewer.counter": "{index} / {total}",
  "viewer.counterAnnouncement": "Foto {index} de {total}, de {sender}",
  "viewer.you": "Tu",
  "viewer.save": "Descarregar",
  "viewer.saved": "Foto descarregada",
  "viewer.saveFallback":
    "Não conseguimos guardar essa foto, por isso enviámo-la para um novo separador. Se não abriu, permite pop-ups para a QueerPulse e tenta outra vez.",
  "viewer.prev": "Foto anterior",
  "viewer.next": "Foto seguinte",

  // Tira de miniaturas na parte inferior do visualizador de fotos em ecrã inteiro
  "viewer.filmstripLabel": "Fotos nesta conversa",
  "viewer.filmstripItem": "Foto {index} de {total}, de {sender}",
  "viewer.gifBadge": "GIF",

  // Anexos de documento (DocumentComposerButton, MessageDocumentAttachment,
  // MessageBubbleBody, documentUploadProcessing)
  "attachments.openDocument": "Enviar um ficheiro",
  "attachments.documentFallbackText": "Ficheiro",
  "attachments.documentPreviewUnavailable":
    "Pré-visualização do ficheiro indisponível",
  "attachments.documentMeta": "{format} · {size}",
  "attachments.download": "Descarregar {fileName}",
  "attachments.documentError.unsupportedType":
    "Esse tipo de ficheiro não é suportado. Usa um ficheiro PDF, TXT, CSV ou XLSX.",
  "attachments.documentError.tooLarge":
    "Esse ficheiro é demasiado grande. Mantém-no abaixo de {maxLabel}.",
  "attachments.documentError.retry":
    "Não conseguimos enviar esse ficheiro. Tenta de novo.",
  // Porque o pedido de carregamento ou o PUT ao armazenamento foi recusado (useUploadDocument.ts).
  "attachments.documentError.storageRejectedType":
    "O nosso armazenamento não aceitou o tipo deste ficheiro. Confirma que é um PDF, TXT, CSV ou XLSX e envia-o outra vez.",
  "attachments.documentError.storageTooLarge":
    "Este ficheiro é maior do que o nosso armazenamento aceita. Escolhe um mais pequeno e envia-o outra vez.",
  "attachments.documentError.tooManyUploads":
    "Enviaste muitos ficheiros em pouco tempo. Espera um minuto e tenta outra vez.",
  "attachments.documentError.linkExpired":
    "O link de carregamento expirou antes de o teu ficheiro chegar. Tenta outra vez e criamos um novo.",
  "attachments.documentError.storageFault":
    "O nosso armazenamento de ficheiros teve um erro do nosso lado. Espera um momento e tenta outra vez.",
  // Ver o comentário na versão EN: o passo de confirmação antes de abrir um
  // ficheiro recebido.
  "attachments.confirmOpenTitle": "Abrir este ficheiro?",
  "attachments.confirmOpenBody":
    "Abre só ficheiros de pessoas em quem confias. PDFs e folhas de cálculo podem conter conteúdo prejudicial.",
  "attachments.confirmOpenFileLabel": "{fileName} ({format}, {size})",

  // Links dentro de uma mensagem (linkify.tsx). Texto só para leitores de ecrã
  // que explica o ícone de link externo.
  "link.opensExternally": "abre um site externo",
  // Ver o comentário na versão EN: o passo de confirmação de um link com ar
  // pouco seguro. `{host}` é o domínio para onde o link leva mesmo.
  "link.confirmTitle": "Confere este link antes de o abrires",
  "link.confirmDestination": "Na verdade leva-te a {host}.",
  "link.suspiciousReason.shortener":
    "Este é um link encurtado, por isso esconde para onde leva de verdade.",
  "link.suspiciousReason.punycode":
    "Este endereço usa caracteres parecidos para disfarçar para onde leva.",
  "link.suspiciousReason.ipAddress":
    "Este link aponta diretamente para um endereço numérico, em vez de um site normal.",
  "link.suspiciousReason.credentialsInUrl":
    "Este link esconde o destino real atrás de outro endereço.",
  "link.suspiciousReason.lookalike":
    "Este endereço imita o domínio de uma marca conhecida.",

  // Connection status strip (ConnectionStatusBanner) at the top of the open
  // thread — surfaces when the member is offline or the socket is reconnecting.
  "connection.offline":
    "Estás offline. As mensagens serão enviadas quando voltares a ligar-te.",
  "connection.reconnecting": "A reconectar…",

  // Atalhos — o "?" no compositor que lista os símbolos de menção. Tocar numa
  // linha insere o símbolo na mensagem para abrir a sugestão automática.
  "shortcuts.open": "Atalhos",
  "shortcuts.panelLabel": "Atalhos de menção",
  "shortcuts.title": "Atalhos",
  "shortcuts.hint": "Escreve um símbolo e depois um nome para o ligar.",
  "shortcuts.member": "Mencionar um membro",
  "shortcuts.community": "Ligar uma comunidade",
  "shortcuts.topic": "Etiquetar um tópico",
  "shortcuts.business": "Ligar um negócio",
  "shortcuts.event": "Ligar um evento",
  "shortcuts.thread": "Ligar um tópico do fórum",

  // Pesquisa na caixa de entrada (MessagesSearchResults) — uma caixa, dois tipos
  // de correspondência: conversas por nome e mensagens pelo texto. `{query}` é o
  // termo escrito.
  "search.conversationsLabel": "Conversas",
  "search.messagesLabel": "Mensagens",
  "search.searching": "A procurar nas tuas mensagens…",
  "search.keepTyping": "Continua a escrever para pesquisar as tuas mensagens…",
  "search.noMessages": "Nenhuma mensagem corresponde a “{query}”.",
  "search.emptyTitle": "Ainda não há correspondências",
  "search.emptyDescription":
    "Nada na tua caixa de entrada corresponde a “{query}”. Tenta outra palavra, ou o nome de alguém.",
  // Mostrado para uma pesquisa demasiado curta para ter corrido de facto —
  // distinto de `emptyTitle`, que assume uma pesquisa real sem resultados.
  "search.tooShortTitle": "Continua a escrever",
  "search.tooShortDescription":
    "Escreve pelo menos duas letras e procuramos na tua caixa de entrada.",

  // "Pesquisar nesta conversa" (ThreadSearchModal), aberto a partir do
  // cabeçalho da conversa — limitado à conversa aberta, não a toda a caixa de
  // entrada.
  "search.inChatOpen": "Pesquisar nesta conversa",
  "search.inChatTitle": "Pesquisar em {name}",
  "search.inChatPlaceholder": "Pesquisar nesta conversa…",
  "search.inChatAria": "Pesquisar mensagens nesta conversa",

  // Painel da conversa (ConversationPanel)
  "conversation.activeNow": "Ativo/a agora",
  "conversation.officialMeta":
    "Oficial · Não é possível responder nesta conversa",
  // A mesma linha quando o servidor abre a conversa oficial a respostas
  // (`isOfficialReplyOpen`): a equipa da caixa QueerPulse lê-as.
  "conversation.officialMetaReplyOpen":
    "Oficial · As respostas chegam à nossa equipa",
  // Nome de apresentação para uma conversa oficial/de sistema sem perfil
  // associado (messages.adapters.ts's conversationToView).
  "conversation.officialName": "Equipa QueerPulse",
  "conversation.connectedSinceSuffix": " · Conexão desde {date}",
  "conversation.viewProfile": "Ver perfil",
  "conversation.you": "Tu",
  // Pílula "saltar para o fim" com contagem (plural CLDR: _one / _other).
  "conversation.newMessagesCount_one": "{count} mensagem nova",
  "conversation.newMessagesCount_other": "{count} mensagens novas",
  "conversation.unreadDivider": "Novas mensagens",
  // Rótulo só para leitores de ecrã do separador de não lidas.
  "conversation.unreadDividerAria": "As mensagens novas começam aqui",
  // Anúncio só para leitores de ecrã de uma mensagem recém-chegada (região
  // "polite"). `snippet` é o texto da mensagem, sem espaços à volta.
  "conversation.newMessageAnnouncement": "Nova mensagem de {name}: {snippet}",
  "conversation.loadingOlder": "A carregar mensagens anteriores…",
  "conversation.typing": "{name} está a escrever…",
  "conversation.officialNotice":
    "Esta é uma conversa automática. As respostas não são monitorizadas.",
  "conversation.blockedNotice":
    "Bloqueaste {name}. Desbloqueia esta pessoa a partir do perfil dela para enviares uma mensagem.",
  "conversation.composerPlaceholder": "Mensagem para {name}…",
  "conversation.composerGroupPlaceholder": "Mensagem para o grupo…",
  "conversation.composerOfficialPlaceholder": "Escreve à equipa QueerPulse…",
  "conversation.leftGroupNotice":
    "Saíste deste grupo. O histórico fica aqui, mas já não podes enviar mensagens novas.",
  // DES-227: as versões "removida/o" e "terminado" do aviso de saída acima,
  // para os três estados se lerem como uma só família de texto.
  "conversation.removedGroupNotice":
    "Removeram-te deste grupo. O histórico fica aqui, mas já não podes enviar mensagens novas.",
  "conversation.dissolvedGroupNotice":
    "Este grupo terminou. O histórico fica aqui, mas já não podes enviar mensagens novas.",
  // PRD-220: um contacto inicial (casa, colegas de casa) abre uma conversa a
  // dois entre pessoas que ainda não estão ligadas, e as respostas de ambos os
  // lados são recusadas até isso mudar. Aparece no lugar da caixa de escrita,
  // com a ação que resolve. O estado depende do pedido de ligação até agora.
  "conversation.connectionRequiredNotice":
    "Para responderes aqui, precisas primeiro de uma conexão com {name}.",
  "conversation.connectionRequiredSendCta": "Enviar pedido de conexão",
  "conversation.connectionRequiredPendingNotice":
    "O teu pedido de conexão a {name} continua à espera de resposta.",
  "conversation.connectionRequiredIncomingNotice":
    "{name} quer conectar-se a ti. Aceita para continuarem esta conversa.",
  "conversation.connectionRequiredAcceptCta": "Aceitar e responder",
  "conversation.connectionRequiredDeclineCta": "Agora não",
  "conversation.send": "Enviar",
  "conversation.composeAria": "Escreve uma mensagem",
  "conversation.backToList": "Voltar às conversas",
  "conversation.emptyPanelTitle": "As tuas mensagens ficam aqui",
  "conversation.emptyPanelBody":
    "Escolhe uma conversa à esquerda, ou começa uma nova: um espaço tranquilo e privado só para ti e para quem contactares.",
  "conversation.openingTitle": "A abrir esta conversa…",
  "conversation.unavailableTitle": "Esta conversa não está disponível",
  "conversation.unavailableBody":
    "Pode ter sido eliminada, ou talvez já não faças parte dela. As tuas outras conversas continuam todas aqui.",
  "conversation.notStaffBody":
    "Já não fazes parte da equipa desta caixa de mensagens, por isso já não podes abrir as conversas dela. Atualiza a caixa de entrada para ver onde ainda ajudas.",
  "conversation.loadFailedTitle": "Não conseguimos abrir esta conversa",
  "conversation.loadFailedBody":
    "Algo correu mal pelo caminho. Verifica a tua ligação e tenta outra vez.",
  "conversation.jumpToLatest": "Voltar às mais recentes",
  "day.today": "Hoje",
  "day.yesterday": "Ontem",
  // Rótulo só para leitores de ecrã do separador de dia; `day` é o cabeçalho
  // visível ("Hoje"/"Ontem" localizado ou uma data).
  "day.separatorLabel": "Mensagens de {day}",
  "time.justNow": "Agora mesmo",
  "status.sending": "A enviar…",
  "status.sent": "Enviada",
  "status.delivered": "Entregue",
  "status.retry": "Não entregue · Tentar de novo",
  "status.seen": "Visto",
  // Ver o comentário na versão EN: envio recusado por uma restrição de
  // moderação; `status.retryAction` é só o verbo.
  "status.restricted":
    "Não entregue · Bloqueada por uma restrição de moderação",
  "status.retryAction": "Tentar de novo",

  // Barra de ações por mensagem (MessageActions/ReactionPicker)
  "actions.react": "Reagir",
  "actions.more": "Mais",
  "actions.report": "Denunciar",
  "actions.delete": "Eliminar",
  // PRD-227. Aparece a todos os participantes em todas as mensagens, ao
  // contrário do `actions.delete` acima, que só a autoria ou a equipa alcança:
  // esconder uma mensagem do teu lado é sempre teu.
  "actions.deleteForMe": "Eliminar só para mim",

  // Overlay de pressão longa/clique direito (MessageActionOverlay) — reutiliza
  // actions.report/actions.delete acima para os seus próprios itens de menu.
  "actions.menuLabel": "Ações da mensagem",
  "actions.overlayLabel": "Opções da mensagem",
  "actions.reactionsLabel": "Reagir à mensagem",
  "actions.reply": "Responder",
  "actions.forward": "Reencaminhar",
  // Mostrado acima de uma bolha cujo conteúdo foi reencaminhado de outra conversa.
  "actions.forwardedLabel": "Reencaminhada",
  "actions.pin": "Fixar",
  "actions.unpin": "Desafixar",
  "actions.star": "Guardar",
  "actions.unstar": "Remover",
  "actions.edit": "Editar",
  "actions.copy": "Copiar",
  "actions.edited": "editada",
  "actions.editing": "A editar mensagem",
  "actions.editingCaption": "A editar a legenda",
  "actions.editCaptionClearHint": "Guarda para removeres a legenda.",
  "actions.editSave": "Guardar",
  "actions.editCancel": "Cancelar",
  replyDeleted: "Mensagem eliminada",
  tombstone: "Esta mensagem foi eliminada",
  "delete.confirmTitle": "Eliminar esta mensagem?",
  "delete.confirmBody": "Será removida para todos nesta conversa.",
  "delete.confirmCta": "Eliminar",
  // PRD-227 "eliminar só para mim": uma SEGUNDA coisa, por pessoa, ao lado da
  // lápide acima, nunca em vez dela. O texto tem de ser claro sobre quem
  // continua a ver a mensagem, porque as duas opções ficam lado a lado e
  // escolher a errada não se desfaz.
  "delete.confirmForMeTitle": "Eliminar esta mensagem só para ti?",
  "delete.confirmForMeBody":
    "A mensagem sai apenas do teu lado da conversa. A outra pessoa continua a vê-la.",
  "delete.confirmForMeCta": "Eliminar só para mim",
  "delete.cancelCta": "Cancelar",
  "report.title": "Denunciar esta mensagem",

  // Pré-visualização de link (LinkPreview) — o corpo do cartão é conteúdo da
  // página remota e mantém-se como obtido; só o rótulo para leitor de ecrã é
  // traduzido aqui.
  "linkPreview.aria": "Pré-visualização do link: {title}",
  "linkPreview.ariaGeneric": "Pré-visualização do link de {site}",
  "linkPreview.placeAria": "Abrir {name} no QueerPulse",
  "linkPreview.eventAria": "Abrir {title} no QueerPulse, {when}, {place}",
  "linkPreview.eventAriaNoPlace": "Abrir {title} no QueerPulse, {when}",
  "linkPreview.eventCancelled": "Cancelado",
  "linkPreview.eventUnavailableTitle": "Um evento no QueerPulse",
  "linkPreview.eventUnavailableBody":
    "Não consegues abrir este evento. Pode ser privado ou pode ter sido removido.",

  // Faixa de mensagens fixadas (ConversationPinnedBanner) + indicadores na bolha
  "pinned.bannerLabel": "Mensagem fixada",
  // Várias fixadas: mostra a posição na pilha, ex. "Fixada · 1/3".
  "pinned.bannerCounted": "Fixada · {index}/{total}",
  "pinned.jumpAria": "Ir para a mensagem fixada: {snippet}",
  // Estado de salto para uma mensagem sobre o registo (MessageJumpStatus):
  // carrega histórico mais antigo até encontrar a mensagem citada, fixada ou pesquisada.
  "jump.finding": "A procurar essa mensagem…",
  "jump.notFound":
    "Não conseguimos encontrar essa mensagem. Pode ter sido eliminada ou já não estar disponível.",
  "jump.tooFar":
    "Essa mensagem está mais atrás do que conseguimos alcançar agora. Desliza para cima para continuares à procura.",
  "jump.loadFailed":
    "Não conseguimos carregar as mensagens anteriores para a encontrar. Verifica a tua ligação e tenta outra vez.",
  "pinned.indicator": "Fixada",
  "starred.indicator": "Guardada",
  // PRD-332: aviso na app para uma mensagem nova numa conversa que não está
  // aberta (useIncomingMessageBanner). Ver a nota EN.
  "incomingBanner.message": "{name}: {preview}",
  "incomingBanner.groupMessage": "{name} em {group}: {preview}",
  "incomingBanner.open": "Abrir",

  // Escolha de destinatário para reencaminhar (NewMessageModal, modo reencaminhar)
  "forward.title": "Reencaminhar para…",
  "forward.sectionPeople": "Pessoas",
  "forward.sectionGroups": "Grupos",
  "forward.groupSearchError":
    "Não conseguimos pesquisar todos os teus grupos agora, por isso podem faltar alguns.",

  // Vista de mensagens guardadas (StarredMessagesModal)
  "starred.title": "Mensagens guardadas",
  "starred.open": "Mensagens guardadas",
  "starred.sub": "Mensagens que guardaste. Só tu as vês.",
  "starred.loading": "A carregar as tuas mensagens guardadas…",
  "starred.empty":
    "Ainda não guardaste nada. Guarda uma mensagem para a manteres aqui.",
  "starred.searchPlaceholder": "Pesquisar mensagens guardadas",
  "starred.searchAria":
    "Pesquisar mensagens guardadas por texto, remetente ou conversa",
  "starred.filter.all": "Todas",
  "starred.filter.photos": "Fotos",
  "starred.filter.documents": "Documentos",
  "starred.filter.links": "Links",
  "starred.filter.groupLabel": "Filtrar mensagens guardadas por tipo",
  "starred.resultsCount_one": "{count} resultado",
  "starred.resultsCount_other": "{count} resultados",
  "starred.resultsCountAtLeast_one": "{count}+ resultado",
  "starred.resultsCountAtLeast_other": "{count}+ resultados",
  "starred.noMatchesTitle": "Nenhuma mensagem guardada corresponde",
  "starred.noMatchesDescription": "Tenta outra pesquisa ou filtro.",
  "starred.clearFilters": "Limpar filtros",
  "starred.loadMore": "Carregar mais",
  "starred.loadingMore": "A carregar mais…",
  "starred.loadError": "Não foi possível carregar as tuas mensagens guardadas.",
  "starred.moreLoaded_one": "Mais {count} mensagem carregada",
  "starred.moreLoaded_other": "Mais {count} mensagens carregadas",

  // Escolha de destinatário para nova mensagem (NewMessageModal)
  "newMessage.title": "Nova mensagem",
  "newMessage.sub":
    "Escolhe uma conexão, ou procura alguém novo para contactar.",
  "newMessage.searchPlaceholder": "Pesquisar conexões ou pessoas…",
  "newMessage.searchAria": "Pesquisar conexões e membros",
  "newMessage.loading": "A carregar as tuas conexões…",
  "newMessage.none": "Ainda não tens conexões.",
  "newMessage.empty": "Nenhuma conexão corresponde a “{query}”.",
  "newMessage.back": "Voltar",
  // Alternativa: membros encontrados que ainda NÃO são uma ligação aceite —
  // escolher um abre o compositor de pedido de mensagem em vez de uma conversa.
  "newMessage.sectionStrangers": "Contactar alguém novo",
  "newMessage.strangerSub": "Ainda sem conexão",

  // Compositor de pedido de mensagem (MessageRequestComposer), o passo que o
  // NewMessageModal mostra para um membro escolhido que ainda não é uma
  // ligação — POST /messages/request, que entrega diretamente se afinal já
  // estiverem ligados, ou cria um pedido de ligação caso contrário.
  "request.notConnectedYet": "Ainda não estão conectados",
  "request.composeIntro":
    "Apresenta-te. Se aceitar, ficam conectados e esta torna-se a vossa primeira conversa.",
  "request.composePlaceholder": "Diz olá a {name}…",
  "request.composeAria": "A tua mensagem",
  "request.sendCta": "Enviar pedido",
  "request.sendingLabel": "A enviar…",
  "request.sentToast": "Pedido de mensagem enviado a {name}.",
  "request.sentDirectToast": "Mensagem enviada a {name}.",
  "request.errorToast":
    "Não foi possível enviar a tua mensagem. Tenta de novo.",

  // Compositor de primeiro contacto partilhado (FirstContactComposer,
  // PRD-340): a ÚNICA superfície de composição que cada porta de "contactar
  // alguém novo" mostra: ConnectForm (Ligações > Diz olá), MessageRequestComposer
  // (Mensagens > Nova mensagem) e o Responder do MessagesInboundRequestCard
  // (responder a um pedido de um estranho, em que enviar É aceitar).
  // "notConnectedYet"/"composeIntro" são partilhadas pelas duas portas de
  // ENVIO; "replyAccepts", etc. são a moldura honesta da porta de resposta.
  "firstContact.notConnectedYet": "Ainda não estão conectados",
  "firstContact.composeIntro":
    "Apresenta-te. Se {name} aceitar, ficam conectados e esta torna-se a vossa primeira conversa.",
  "firstContact.composePlaceholder": "Diz olá a {name}…",
  "firstContact.composeAria": "A tua mensagem",
  "firstContact.sendCta": "Enviar pedido",
  "firstContact.sendingLabel": "A enviar…",
  "firstContact.charactersLeft": "Caracteres restantes: {remaining}",
  "firstContact.replyAccepts":
    "Enviar uma resposta aceita o pedido de conexão de {name}.",
  "firstContact.replyPlaceholder": "Escreve a tua resposta a {name}…",
  "firstContact.replyAria": "A tua resposta",
  "firstContact.replySendCta": "Enviar e aceitar",
  "firstContact.cancelReply": "Cancelar",
  // Cold enquiry door (door="enquiry": DirectoryEnquiryModal, HousingEnquiryModal)
  // and the shared minimum-length countdown.
  "firstContact.enquiryStatus":
    "Mensagem privada. Só quem a recebe a pode ler.",
  "firstContact.enquiryAwaitsReply":
    "{name} pode responder-te já a isto. Podes escrever mais assim que o fizer.",
  "firstContact.enquiryPlaceholder": "O que gostarias de lhes perguntar?",
  "firstContact.enquirySendCta": "Enviar mensagem",
  "firstContact.moreToSend_one": "Falta mais {count} caráter para enviar",
  "firstContact.moreToSend_other": "Faltam mais {count} carateres para enviar",

  // Separador "Pedidos" da caixa de entrada (pedidos de mensagem recebidos,
  // com aceitar/recusar)
  "requests.tabLabel": "Pedidos",
  "requests.emptyTitle": "Sem pedidos de mensagem",
  "requests.loadErrorBody":
    "Não conseguimos carregar os teus pedidos de mensagem. Os que estiverem à tua espera continuam lá. Tenta outra vez daqui a pouco.",
  "requests.emptyDescription":
    "Quando alguém sem conexão contigo te envia uma primeira mensagem, ela aparece aqui para aceitares ou recusares.",

  // Conversas em grupo (#17) — escolha de criação (NewGroupModal), cabeçalho +
  // info do grupo (ConversationHeader / GroupInfoModal), aviso de saída.
  // Título de apresentação para um grupo sem título (messages.adapters.ts).
  "group.untitled": "Grupo",
  "group.newTooltip": "Novo grupo",
  "group.newTitle": "Novo grupo",
  "group.newSub": "Dá um nome ao grupo e escolhe quem entra.",
  "group.namePlaceholder": "Nome do grupo",
  "group.connectionsLoadError": "As tuas conexões não carregaram.",
  "group.allListedInGroup": "Quem corresponde à pesquisa já está neste grupo.",
  "group.nameAria": "Nome do grupo",
  "group.searchPlaceholder": "Pesquisar conexões para adicionar…",
  "group.createCta": "Criar grupo ({count})",
  "group.info": "Informações do grupo",
  "group.infoTitle": "Informações do grupo",
  // Subtítulo com contagem de membros (plural CLDR: _one / _other).
  "group.memberCount_one": "{count} membro",
  "group.memberCount_other": "{count} membros",
  "group.roleOwner": "Dono/a",
  "group.roleAdmin": "Admin",
  "group.leave": "Sair do grupo",
  "group.leaving": "A sair…",
  // PRD-357: termina o grupo para todos (rodapé do GroupInfoModal, só dono/a).
  "group.dissolveAction": "Terminar grupo",
  // Gestão do grupo (#17 Fase 2) — ações da lista, editar, adicionar membros.
  "group.edit": "Editar grupo",
  "group.add": "Adicionar membros",
  "group.addTitle": "Adicionar membros",
  "group.addCta": "Adicionar ({count})",
  // DES-229: limite MAX_GROUP_MEMBERS, mostrado nos seletores de criação e de
  // adicionar membros, e mapeado a partir da recusa codificada GROUP_FULL do servidor.
  "group.selectedOfCap": "{selected} de {max} selecionados",
  "group.capReachedExtra": "Esse é o máximo que podes adicionar de uma vez.",
  "group.full": "Este grupo está cheio",
  "group.fullBody":
    "Este grupo atingiu o limite de {max} membros. Não podes adicionar mais ninguém por agora.",
  "group.fullToast": "Este grupo pode ter até {max} membros",
  // DES-228: aparece na própria linha de um dono na lista.
  "group.makeOwner": "Tornar dono",
  "group.promote": "Tornar admin",
  "group.demote": "Remover admin",
  "group.remove": "Remover",
  // PRD-354: menu de Bloquear/Denunciar por linha da lista (GroupMemberRowSafetyMenu).
  "group.memberSafetyMenuAriaLabel": "Mais opções para {name}",
  // Passo de confirmação antes de remover um membro (sem ação destrutiva sem
  // confirmar). Caloroso, sem culpar; o cancelar mantém-no no grupo.
  "group.removeConfirm.title": "Remover {name}?",
  "group.removeConfirm.body":
    "{name} vai perder o acesso a este grupo e às suas mensagens. Podes voltar a adicionar quando quiseres.",
  "group.removeConfirm.cancel": "Manter no grupo",
  "group.removeConfirm.confirm": "Remover membro",
  // DES-228: sair, com uma variante própria de dono (sucessor/termina) e uma
  // saída para "Transferir a titularidade em vez disso".
  "group.leaveConfirm.title": "Sair do grupo?",
  "group.leaveConfirm.body":
    'Deixas de receber mensagens de "{name}" a não ser que alguém te volte a adicionar.',
  "group.leaveConfirm.ownerBodySuccessor":
    'Se saíres de "{name}", {successor} passa a ser o novo dono.',
  "group.leaveConfirm.ownerBodyEnds":
    'Não fica mais ninguém em "{name}". Sair vai terminar o grupo para todos.',
  "group.leaveConfirm.cancel": "Cancelar",
  "group.leaveConfirm.confirm": "Sair",
  "group.leaveConfirm.transferInstead":
    "Transferir a titularidade em vez disso",
  // DES-228: entrega a titularidade a outro membro.
  "group.transferConfirm.title": "Tornar {name} no dono?",
  "group.transferConfirm.body":
    "{name} passa a ser o dono e tu passas a admin. Só o novo dono pode transferir a titularidade ou terminar o grupo depois disto.",
  "group.transferConfirm.cancel": "Cancelar",
  "group.transferConfirm.confirm": "Tornar dono",
  // PRD-357: termina o grupo para todos (GroupDissolveConfirm).
  "group.dissolveConfirm.title": 'Terminar "{name}" para todos?',
  "group.dissolveConfirm.body":
    "Todos os membros saem, o histórico da conversa continua legível para quem esteve nela, e ninguém pode voltar a publicar. Isto não pode ser desfeito.",
  "group.dissolveConfirm.cancel": "Cancelar",
  "group.dissolveConfirm.confirm": "Terminar grupo",
  "group.avatarLabel": "Foto do grupo",
  // PRD-358: a descrição do grupo (GroupInfoEditPanel / GroupInfoIdentityView).
  "group.descriptionLabel": "Descrição",
  "group.descriptionPlaceholder": "Adiciona uma descrição",
  // Recibo de grupo "Visto por N" (plural CLDR: _one / _other) — a linha sob a
  // própria mensagem e o título da folha.
  "group.seenByCount_one": "Visto por {count}",
  "group.seenByCount_other": "Visto por {count}",
  "group.seenByTitle_one": "Visto por {count} pessoa",
  "group.seenByTitle_other": "Visto por {count} pessoas",
  // Rótulos de "está a escrever" em grupo (um só reutiliza conversation.typing).
  "group.typingTwo": "{first} e {second} estão a escrever…",
  "group.typingMany": "Várias pessoas estão a escrever…",
  "group.typingSomeone": "Alguém está a escrever…",

  // ENG-238: assim que a pessoa sair/for removida/o grupo terminar, a lista
  // fica escondida (o servidor envia `members: []`) e este aviso substitui-a
  // (GroupInfoLeftNotice), consoante `leftReason`.
  "group.leftNotice.left":
    "Saíste deste grupo. Ainda podes ler as mensagens antigas aqui.",
  "group.leftNotice.removed":
    "Foste removido deste grupo. Ainda podes ler as mensagens antigas aqui.",
  "group.leftNotice.dissolved":
    "Este grupo terminou. Ainda podes ler as mensagens antigas aqui.",

  // PRD-358: o link de convite revogável do grupo (GroupInviteLinkSection) e
  // os convites que ele, ou uma adição direta, deixaram pendentes (GroupPendingInvitesList).
  "group.inviteLink.title": "Link de convite",
  "group.inviteLink.copiedToast": "Link de convite copiado",
  "group.inviteLink.copy": "Copiar",
  "group.inviteLink.reset": "Repor link",
  "group.inviteLink.turnOff": "Desativar",
  "group.inviteLink.create": "Criar link de convite",
  "group.inviteLink.resetConfirmTitle": "Repor o link de convite?",
  "group.inviteLink.resetConfirmBody":
    "O link antigo deixa de funcionar de imediato. Quem ainda o tiver não vai conseguir entrar com ele.",
  "group.inviteLink.historyNote":
    "Quem se junta ao grupo vê as mensagens a partir do momento em que entra.",
  "group.inviteLink.expiresInDays_one": "Expira daqui a {count} dia",
  "group.inviteLink.expiresInDays_other": "Expira daqui a {count} dias",
  "group.inviteLink.expiresInHours_one": "Expira daqui a {count} hora",
  "group.inviteLink.expiresInHours_other": "Expira daqui a {count} horas",
  "group.inviteLink.expiresSoon": "Expira em menos de uma hora",
  "group.inviteLink.expired":
    "Este link expirou. Repõe-no para partilhares um novo.",
  "group.inviteLink.maxUses": "Máximo de utilizações",
  "group.inviteLink.maxUsesUnlimited": "Ilimitado",
  "group.inviteLink.unlimitedUses": "Utilizações ilimitadas",
  "group.inviteLink.usesLeft_one": "Resta {count} utilização",
  "group.inviteLink.usesLeft_other": "Restam {count} utilizações",
  "group.inviteLink.usedUp":
    "Este link já chegou ao limite de utilizações. Repõe-no para partilhares um novo.",
  // Título com contagem de convites pendentes (plural CLDR: _one / _other).
  "group.pendingInvites.title_one": "{count} convite pendente",
  "group.pendingInvites.title_other": "{count} convites pendentes",
  "group.pendingInvites.revoke": "Revogar",
  "group.pendingInvites.revokeAriaLabel": "Revogar convite a {name}",

  // Avisos codificados de erro de grupo (api/groupErrorMessages.ts): uma
  // frase bilingue por código de recusa do servidor, partilhada por todas as
  // chamadas de adicionar/convidar/entrar/fixar, para a mesma recusa se ler
  // sempre da mesma forma.
  "group.error.groupDissolved": "Este grupo terminou.",
  "group.error.addRefused": "Esta pessoa não pode ser adicionada agora.",
  "group.error.inviteNotFound": "Esse convite já não está disponível.",
  "group.error.inviteLinkInvalid": "Este link de convite já não é válido.",
  "group.error.inviteLinkExpired":
    "Este link de convite expirou. Pede um novo a alguém do grupo.",
  "group.error.removedFromGroup":
    "Foste removido/a deste grupo e não podes voltar a entrar assim.",
  "group.error.pinLimitReached":
    "Esta conversa já tem o número máximo de mensagens fixadas.",
  "group.error.generic":
    "Algo correu mal com essa ação de grupo. Tenta outra vez.",
  "group.error.inviteLinkUsedUp":
    "Este link de convite já chegou ao limite de utilizações. Pede um novo a alguém do grupo.",
  "group.error.removeSelf": "Para saíres do grupo, usa a opção sair.",
  "group.error.memberNotFound": "Esta pessoa já não está no grupo.",
  "group.error.ownerNotRemovable": "Não podes remover a pessoa dona do grupo.",
  "group.error.adminRemovalNeedsOwner":
    "Só a pessoa dona do grupo pode remover um admin.",
  "group.error.roleSelf": "Não podes mudar o teu próprio papel.",
  "group.error.ownerRoleLocked":
    "O papel da pessoa dona só muda quando ela passa o grupo a outra pessoa.",
  "group.error.matchedGroupLocked":
    "O Vamos juntes formou este grupo e gere os membros e as definições. Podes sair quando quiseres.",
  "group.error.transferSelf": "Já és a pessoa dona deste grupo.",
  "group.error.membershipEnded": "Já não estás neste grupo.",
  "group.error.ownerRequired": "Só a pessoa dona do grupo pode fazer isso.",
  "group.error.roleRequired":
    "Só a pessoa dona ou admins do grupo podem fazer isso.",
  "group.error.notGroupConversation": "Esta conversa não é um grupo.",
  "group.error.notMatchedGroup":
    "Este grupo não foi formado pelo Vamos juntes.",
  "group.error.nameRequired": "Dá um nome ao grupo.",
  "group.error.membersRequired":
    "Escolhe pelo menos mais uma pessoa para o grupo.",
  "group.error.candidateNotFound":
    "Não encontrámos uma das pessoas que escolheste.",
  "group.error.noNewMembers":
    "Todas as pessoas que escolheste já estão neste grupo.",
  "group.error.roleInvalid":
    "Num grupo, cada pessoa só pode ser admin ou membro.",
  "group.error.addNotConnected":
    "Só podes adicionar ao grupo as tuas conexões.",
  "group.matchedMemberSafetyAriaLabel": "Bloquear ou denunciar {name}",
  "mention.member": "@membro",

  // Mensagens de sistema (pílulas de evento centradas — SystemMessagePill).
  // Os nomes de autor/alvo chegam já resolvidos do servidor (ou do mock demo).
  "system.groupCreatedYou": "Criaste o grupo",
  "system.groupCreated": "{actor} criou o grupo",
  "system.memberAddedYou": "Adicionaste {target}",
  "system.memberAdded": "{actor} adicionou {target}",
  // Variante "o alvo sou eu" (`targetIsMe` do DES-227) dos eventos já
  // existentes member_added/member_removed, que só tinham a variante
  // "o autor sou eu".
  "system.memberAddedTarget": "{actor} adicionou-te",
  "system.memberRemovedYou": "Removeste {target}",
  "system.memberRemoved": "{actor} removeu {target}",
  "system.memberRemovedTarget": "{actor} removeu-te",
  "system.memberLeftYou": "Saíste",
  "system.memberLeft": "{actor} saiu",
  "system.groupRenamedYou": "Mudaste o nome do grupo para “{value}”",
  "system.groupRenamed": "{actor} mudou o nome do grupo para “{value}”",
  // PRD-355/DES-227: pílulas de cargo, titularidade, foto, descrição, entrada
  // e término. "Admin" mantém-se sem tradução em PT (como `group.roleAdmin`)
  // para evitar a concordância de género.
  "system.memberPromotedYou": "Tornaste {target} admin",
  "system.memberPromotedTarget": "{actor} tornou-te admin",
  "system.memberPromoted": "{actor} tornou {target} admin",
  "system.memberDemotedYou": "Removeste {target} como admin",
  "system.memberDemotedTarget": "{actor} removeu-te como admin",
  "system.memberDemoted": "{actor} removeu {target} como admin",
  // O dono anterior (o autor do evento) nunca é nomeado neste texto, só o
  // novo dono (o alvo), por isso não há variante "o autor sou eu".
  "system.ownerChangedYou": "Agora és dono/a do grupo",
  "system.ownerChanged": "{target} é agora dono/a do grupo",
  "system.groupPhotoChangedYou": "Mudaste a foto do grupo",
  "system.groupPhotoChanged": "{actor} mudou a foto do grupo",
  "system.groupDescriptionChangedYou": "Mudaste a descrição do grupo",
  "system.groupDescriptionChanged": "{actor} mudou a descrição do grupo",
  "system.memberJoinedYou": "Entraste",
  "system.memberJoined": "{actor} entrou",
  "system.groupDissolvedYou": "Encerraste o grupo",
  "system.groupDissolved": "{actor} encerrou o grupo",
  // Caixas de negócio: a nota da migração que uma conversa de contacto movida
  // recebe. Neutra e sem autor por natureza: a migração escreve esta linha
  // sem remetente e sem nomear ninguém, por isso lê-se igual para qualquer
  // pessoa que a veja, incluindo a dona da caixa.
  "system.movedToBusinessMailbox":
    "Esta conversa passou para a caixa de mensagens do negócio",
  // A mesma nota, quando o servidor resolve o nome do negócio. A chave sem
  // nome acima continua a ser a alternativa quando isso não é possível.
  "system.movedToNamedBusinessMailbox":
    "Esta conversa passou para a caixa de mensagens de {business}",
  // Alternativa neutra para um tipo de evento de sistema que este cliente
  // ainda não conhece (por exemplo, uma migração que começa a escrever um
  // evento novo antes de o cliente que o mostra ser lançado). Nunca uma frase de saída.
  "system.unknownEvent": "Esta conversa foi atualizada",

  // PRD-376: Caixas de mensagens de negócios (spec 2026-09-20, secção 10): o
  // seletor de caixas, a atribuição de caixas partilhadas, a autoria da
  // equipa, caixas só de resposta, blocos de identidade e denúncias, e o
  // contacto de personas e empresas. PT usa tu. Uma caixa de mensagens é
  // uma caixa de mensagens, uma ficha é uma ficha, o negócio é o negócio.
  "mailbox.switcher.buttonAria": "Caixa de mensagens: {name}. Mudar de caixa",
  "mailbox.switcher.buttonAriaWithUnread":
    "Caixa de mensagens: {name}. Mudar de caixa. Há mensagens novas nas tuas outras caixas",
  "mailbox.switcher.title": "As tuas caixas de mensagens",
  "mailbox.switcher.unreadCount": "{count} por ler",
  "mailbox.switcher.current": "Caixa atual",
  "mailbox.switcher.settings": "Definições da caixa",
  "mailbox.switcher.back": "Voltar às tuas caixas de mensagens",
  "mailbox.kind.profile": "Pessoal",
  "mailbox.kind.listing": "Ficha do diretório",
  "mailbox.kind.subprofile": "Persona",
  "mailbox.kind.company": "Empresa",
  "mailbox.kind.official": "Oficial",
  "mailbox.role.owner": "Titular",
  "mailbox.role.team": "Equipa",
  "mailbox.readOnly.tag": "Só leitura",
  "mailbox.untitled": "Caixa sem nome",
  "mailbox.lostAccess":
    "Já não respondes por essa caixa de mensagens, por isso estás a ver as tuas mensagens.",
  "mailbox.replyOnly.emptyTitle": "Ainda não há nada para responder",
  "mailbox.replyOnly.emptyBody":
    "Os membros escrevem a {name} a partir da página. Cada resposta que envias daqui sai como {name}.",
  "mailbox.replyOnly.composeHint":
    "{name} responde a conversas que os membros começam. Muda para a tua caixa de mensagens para escreveres a alguém.",
  "mailbox.composer.replyingAs": "A responder como {name}",
  "mailbox.composer.customersSee": "Os clientes veem “{firstName}”",
  // A caixa da Equipa QueerPulse responde a membros, nunca a clientes.
  "mailbox.composer.membersSee": "Os membros veem “{firstName}”",
  "mailbox.composer.readOnly":
    "A moderação removeu {name}. As conversas ficam aqui para leres, e as respostas estão desligadas.",
  "mailbox.claim.unclaimed": "Por atribuir",
  "mailbox.claim.mine": "Estás a tratar disto",
  "mailbox.claim.theirs": "{name} está a tratar disto",
  "mailbox.claim.tookOverFrom": "{name} assumiu no lugar de {previous}",
  "mailbox.claim.rowMine": "Tua",
  "mailbox.claim.rowTheirs": "Com {name}",
  "mailbox.claim.claim": "Assumir",
  "mailbox.claim.release": "Libertar",
  "mailbox.claim.takeOver": "Assumir",
  "mailbox.claim.takeOverTitle": "Assumir no lugar de {name}?",
  "mailbox.claim.takeOverBody":
    "{name} está a tratar desta conversa. Se a assumires, passa para ti, e a tua equipa vai vê-la contigo.",
  "mailbox.claim.takeOverConfirm": "Assumir",
  "mailbox.claim.claimedToast": "Estás a tratar desta conversa",
  "mailbox.claim.releasedToast": "Libertada para a tua equipa",
  "mailbox.claim.lostRaceToast": "Alguém da tua equipa chegou primeiro",
  "mailbox.claim.tookOverToast": "Assumiste no lugar de {name}",
  "mailbox.claim.error": "Não resultou. Tenta outra vez.",
  "mailbox.claim.error.notStaff":
    "Já não fazes parte da equipa desta caixa de mensagens, por isso não podes assumir as conversas dela. Atualiza a caixa de entrada para ver onde ainda ajudas.",
  "mailbox.claim.error.removed":
    "A moderação removeu esta persona, por isso as conversas dela ficam só para leitura.",
  "mailbox.actionError.notStaff":
    "Já não fazes parte da equipa desta caixa de mensagens, por isso não resultou. Atualiza a caixa de entrada para ver onde ainda ajudas.",
  "mailbox.claim.error.notMailbox":
    "Só se podem assumir conversas de uma caixa de mensagens partilhada, e esta não é uma.",
  "mailbox.claim.error.gone":
    "Esta conversa já não existe, por isso não pode ser assumida. Atualiza a caixa de entrada para ver o que há de novo.",
  "mailbox.claim.error.releasedAgain":
    "A conversa foi libertada outra vez antes de o teu pedido chegar. Tenta de novo.",
  "mailbox.claim.error.nothingToTakeOver":
    "Neste momento ninguém está a tratar desta conversa, por isso não há nada para assumir. Assume-a diretamente.",
  "mailbox.tab.unclaimed": "Por atribuir",
  "mailbox.tab.mine": "Minhas",
  "mailbox.tab.unclaimedEmpty": "Todas as conversas têm alguém a tratar delas",
  "mailbox.tab.mineEmpty": "Ainda não estás a tratar de nenhuma conversa",
  "mailbox.attribution.customerLine": "{name}, de {business}",
  "mailbox.attribution.staffLine": "Enviada por {name}",
  "mailbox.formerBusiness": "Antigo negócio",
  "mailbox.failure.notStaff":
    "Não enviada. Já não respondes por esta caixa de mensagens.",
  "mailbox.failure.removed": "Não enviada. A moderação removeu esta persona.",
  "mailbox.failure.wrongMailbox":
    "Não enviada. Esta mensagem pertence a outra caixa de mensagens.",
  "mailbox.failure.cannotStart":
    "A caixa de mensagens de um negócio, persona ou empresa só pode responder.",
  "mailbox.settings.title": "Definições da caixa de mensagens de {name}",
  "mailbox.settings.showStaffNames": "Mostrar quem respondeu",
  "mailbox.settings.showStaffNamesHelp":
    "Os clientes veem um primeiro nome junto a cada resposta, como “{firstName}, de {name}”. Apelidos e perfis ficam escondidos.",
  "mailbox.settings.exampleFirstName": "Ana",
  "mailbox.settings.ownerOnly": "Só quem é titular pode mudar isto.",
  "mailbox.settings.unlinkedPersona":
    "Esta persona mantém em privado quem a gere, por isso as respostas nunca mostram um primeiro nome.",
  "mailbox.settings.readOnly":
    "A moderação removeu {name}, por isso estas definições não podem mudar.",
  "mailbox.settings.allowMyName": "Incluir o meu primeiro nome",
  "mailbox.settings.allowMyNameHelp":
    "Aplica-se enquanto “Mostrar quem respondeu” estiver ligado.",
  "mailbox.settings.saved": "Guardado",
  "mailbox.settings.error": "Não ficou guardado. Tenta outra vez.",
  "mailbox.settings.error.notOwner":
    "Só quem é titular da caixa de mensagens pode mudar esta definição, por isso ficou como estava.",
  "mailbox.settings.error.notStaff":
    "Já não fazes parte da equipa desta caixa de mensagens, por isso a definição ficou como estava. Atualiza a caixa de entrada para ver onde ainda ajudas.",
  "mailbox.settings.error.removed":
    "A moderação removeu esta persona, por isso as definições dela já não podem mudar.",
  "mailbox.settings.unlinkedPersonaError":
    "Não ficou guardado. Esta persona agora mantém em privado quem a gere.",
  "mailbox.settings.loadError":
    "Estas definições não carregaram. Tenta outra vez.",
  "mailbox.block.action": "Bloquear {name}",
  "mailbox.block.unblockAction": "Desbloquear {name}",
  "mailbox.block.confirmTitle": "Bloquear {name}?",
  "mailbox.block.confirmBody":
    "As tuas conversas com {name} fecham-se para ti. Quem responde por {name} continua contactável no próprio perfil.",
  "mailbox.block.confirm": "Bloquear",
  "mailbox.block.done": "Bloqueaste {name}",
  "mailbox.block.undo": "Anular",
  "mailbox.block.error": "O bloqueio não resultou. Tenta outra vez.",
  "mailbox.block.error.own":
    "Respondes por esta caixa de mensagens, por isso não a podes bloquear. Sai primeiro da equipa dela se quiseres cortar ligações.",
  "mailbox.block.error.person":
    "Isto é uma pessoa, e as pessoas bloqueiam-se a partir do perfil. Abre o perfil e bloqueia por lá.",
  "mailbox.block.error.gone":
    "Não encontrámos esse negócio, persona ou empresa. Pode ter sido removido. Atualiza a caixa de entrada para ver o que há de novo.",
  "mailbox.report.action": "Denunciar {name}",
  "mailbox.blocked.title": "Negócios, personas e empresas",
  "mailbox.blocked.description":
    "Bloquear um fecha as tuas conversas com ele. Quem responde por ele continua contactável no próprio perfil.",
  "mailbox.blocked.empty": "Não bloqueaste nenhum negócio, persona ou empresa.",
  "mailbox.blocked.since": "Bloqueado a {date}",
  "mailbox.blocked.unblocked": "Desbloqueaste {name}",
  "mailbox.blocked.loadErrorTitle": "Esta lista não carregou",
  "mailbox.blocked.loadErrorBody": "Verifica a ligação e tenta outra vez.",
  "mailbox.contact.cta": "Enviar mensagem",
  "mailbox.contact.replyNote":
    "Podem responder-te já. Podes escrever mais assim que o fizerem.",
  "mailbox.contact.existingThreadCta": "Abrir a tua conversa",
  "mailbox.contact.signInPrompt":
    "Inicia sessão para escreveres a {name} sem dares um número de telefone nem um email.",
  "mailbox.contact.signInCta": "Iniciar sessão",
  "mailbox.contact.loadErrorTitle": "As opções de mensagem não carregaram",
  "mailbox.contact.loadErrorBody": "Tenta outra vez daqui a pouco.",
  "mailbox.contact.unavailable.ownMailbox":
    "Respondes por {name}. As mensagens chegam-te pelo seletor de caixas de mensagens.",
  "mailbox.contact.unavailable.unstaffed": "Ainda ninguém responde por {name}.",
  "mailbox.contact.unavailable.removed":
    "{name} foi removida e não pode receber mensagens.",
  "mailbox.contact.unavailable.unavailable":
    "Não podes enviar mensagens a {name} a partir da tua conta.",
  "mailbox.contact.limit.thisMailbox":
    "Já escreveste a {name} hoje. Dá-lhes tempo para responder.",
  "mailbox.contact.limit.acrossMailboxes":
    "Escreveste a muitos negócios e personas hoje, por isso isto está em pausa por agora.",
  "mailbox.contact.limit.clearsIn": "Podes voltar a escrever {when}.",
  "mailbox.contact.eyebrow": "Mensagem privada",
  "mailbox.contact.title": "Escreve a <em>{name}</em>",
  "mailbox.contact.sub":
    "Isto vai para a caixa de mensagens de {name}, e quem responde fá-lo como {name}. Nada fica publicado.",
  "mailbox.contact.bodyLabel": "A tua mensagem",
  "mailbox.contact.bodyPlaceholder": "O que queres perguntar?",
  "mailbox.contact.bodyHint": "Pelo menos {min} caracteres.",
  "mailbox.contact.charactersLeft": "Caracteres restantes: {remaining}",
  "mailbox.contact.cancel": "Cancelar",
  "mailbox.contact.submit": "Enviar mensagem",
  "mailbox.contact.submitting": "A enviar",
  "mailbox.contact.error.generic":
    "A tua mensagem não foi enviada. Tenta outra vez daqui a pouco.",
  "mailbox.contact.error.rateLimited":
    "Já escreveste aqui hoje. Dá-lhes tempo para responder.",
  "mailbox.contact.error.unavailable":
    "{name} não pode receber mensagens neste momento.",
  "mailbox.contact.error.notFound":
    "Já não encontramos {name}. Esta página pode ter sido removida. Volta atrás e procura outra vez.",
  "mailbox.contact.successAria": "Tudo certo",
  "mailbox.contact.successTitle": "Mensagem",
  "mailbox.contact.successEm": "enviada",
  "mailbox.contact.successBody": "Está na caixa de mensagens de {name}.",
  "mailbox.contact.openThreadCta": "Abrir a conversa",
  "mailbox.contact.doneCta": "Feito",

  // ── Segurança — bloquear/denunciar um membro + aviso de partilha (Wave A) ──
  "conversation.reportMemberAction": "Denunciar {name}",
  // PRD-354: item próprio "Denunciar grupo" no menu da conversa de grupo.
  "conversation.reportGroupAction": "Denunciar grupo",
  "report.memberTitle": "Denunciar {name}?",
  // PRD-356: denuncia o grupo inteiro, não uma pessoa dentro dele.
  "report.groupTitle": "Denunciar {name}?",
  "report.anonymousLabel": "Denunciar anonimamente",
  "report.alsoBlockLabel": "Também bloquear {name}",
  // Ver o comentário na versão EN: substitui {name} quando já não há nome.
  "report.genericPersonLabel": "esta pessoa",
  "report.success.combinedTitle":
    "A tua denúncia está <em>com um moderador</em> e bloqueaste {name}.",
  "report.success.combinedBody":
    "Alguém da equipa de moderação lê todas as denúncias, e {name} já não pode ver o teu perfil, enviar-te mensagens nem encontrar-te na pesquisa.",
  "report.success.blockFailedNote":
    "A denúncia foi enviada, mas o bloqueio a {name} não resultou. Podes tentar bloquear novamente a partir do perfil.",
  "conversation.contactSafetyNotice":
    "Mantém a conversa aqui até confiares em alguém. Nunca envies dinheiro, nem partilhes dados bancários. Anúncios verdadeiros não pedem isso.",

  // ── Chrome do painel (MessagesRailChrome) ──
  // Só no computador. Esta página esconde a navegação do site (AppShell
  // `chromeless`), por isso a caixa de entrada leva a sua própria saída.
  "rail.backToPlatform": "Voltar ao QueerPulse",
  // ── Papel de parede da conversa (ConversationMenu → WallpaperModal) ──
  // Os nomes dos padrões são a legenda sob cada amostra em miniatura, servindo
  // também de nome acessível do botão. Nomes simples de propósito: quem
  // compara as legendas precisa de saber o que está a escolher.
  "conversation.menuAriaLabel": "Mais opções para esta conversa",
  "wallpaper.menuAction": "Papel de parede",
  "wallpaper.title": "Papel de parede",
  "wallpaper.sub": "Escolhe o fundo para {name}.",
  "wallpaper.patternLegend": "Padrão",
  "wallpaper.pattern.plain": "Liso",
  "wallpaper.pattern.doodles": "Rabiscos",
  "wallpaper.pattern.botanical": "Botânico",
  "wallpaper.pattern.sky": "Céu noturno",
  "wallpaper.pattern.confetti": "Confetti",
  "wallpaper.pattern.waves": "Ondas",
  "wallpaper.pattern.terrazzo": "Terrazzo",
  "wallpaper.everyChatTitle": "Usar em todas as conversas",
  "wallpaper.everyChatSub":
    "Aplica-se às conversas que não têm papel de parede próprio.",
  "wallpaper.previewReceived": "Adoro este.",
  "wallpaper.previewSent": "Também eu. Fica assim.",
  "wallpaper.reset": "Repor",
  "wallpaper.cancel": "Cancelar",
  "wallpaper.save": "Guardar",

  // Messaging inbox and entry points (scan section 5, 2026-09-15)
  "share.cta": "Enviar numa mensagem",
  "share.ariaLabel": 'Enviar "{title}" numa mensagem',
  "share.modalTitle": "Enviar numa mensagem",
  "share.modalSub": "Escolhe até {cap} conversas para enviar isto.",
  "share.searchPlaceholder": "Pesquisar conversas",
  "share.searchAriaLabel": "Filtrar conversas",
  "share.capReached": "Podes enviar para até {cap} conversas de cada vez.",
  "share.noteLabel": "Adiciona uma nota (opcional)",
  "share.notePlaceholder": "Escreve uma nota sobre isto",
  "share.noteCounter": "{count}/{max}",
  "share.sendCta": "Enviar",
  "share.sendingCta": "A enviar…",
  "share.cancelCta": "Cancelar",
  "share.emptyTitle": "Ainda não tens conversas",
  "share.emptyDescription":
    "Começa por abrir uma conversa; depois já podes enviar coisas diretamente para lá.",
  "share.emptyCta": "Ir para Mensagens",
  "share.successToast_one": "Enviado para {count} conversa",
  "share.successToast_other": "Enviado para {count} conversas",
  "share.partialToast":
    "Enviado para {sentCount} de {totalCount}. Não chegou a {failedNames}.",
  "share.errorToast": "Isso não foi enviado. Tenta outra vez daqui a pouco.",
  "share.errorToastWithCause": "Isso não foi enviado. {cause}",
  "share.partialToastWithCause":
    "Enviado para {sentCount} de {totalCount}. Não chegou a {failedNames}. {cause}",
  "share.openThreadCta": "Abrir",
  "share.selectedCount_one": "{count} conversa selecionada",
  "share.selectedCount_other": "{count} conversas selecionadas",
  "share.kind.article": "artigo",
  "share.kind.listing": "anúncio",
  "share.kind.community": "comunidade",
  "share.kind.directory": "espaço",
  "share.kind.gathering": "evento",
  "share.kind.generic": "isto",
  "share.kind.studio": "achado",
  "share.previewLabel": "Pré-visualização",
  "share.previewTo": "Para",
  "share.previewEmptyRecipients": "Escolhe alguém para enviar isto",
  "share.previewTime": "agora",
  "share.identityNote":
    "Ao enviares isto da tua conta, quem recebe fica a saber que geres {persona}",
  // O menu Partilhar (messages/share/ShareMenu) nos convívios e noutras
  // páginas: todas as formas de passar algo. "Enviar numa mensagem" usa share.cta.
  "shareMenu.triggerLabel": "Partilhar",
  "shareMenu.menuAria": "Partilhar {title}",
  "shareMenu.whatsApp": "WhatsApp",
  "shareMenu.nativeShare": "Partilhar numa app",
  "shareMenu.copyMessage": "Copiar mensagem",
  "shareMenu.copyLink": "Copiar link",
  "shareMenu.opensInNewTab": "(abre num novo separador)",
  "shareMenu.messageCopiedToast": "Mensagem copiada",
  "shareMenu.linkCopiedToast": "Link copiado",
  "shareMenu.shareToCommunity": "Partilhar numa comunidade",
  "shareToCommunity.studioDefaultNote":
    "Tenho andado a ouvir isto no Studio e acho que alguns de vocês vão adorar",
  "shareToCommunity.cinemaDefaultNote":
    "Acabei de ver isto no Cinema e acho que alguns de vocês vão adorar",
  "shareToCommunity.ownPersonaNote":
    "Publicar isto a partir da tua conta mostra a toda a gente nessa comunidade que és tu quem gere {persona}",
  "shareMenu.copyFallbackToast":
    "O teu navegador não nos deixou copiar a mensagem. Aqui fica o link: {url}",
  "shareMenu.linkCopyFallbackToast":
    "O teu navegador não nos deixou copiar. Aqui fica o link: {url}",
  "search.loadErrorBody":
    "A pesquisa não voltou. A falha é nossa. Tenta outra vez daqui a um momento.",
  "newMessage.strangersSearching": "A procurar essa pessoa…",
  "newMessage.strangersError":
    "Não conseguimos pesquisar outros membros agora.",
  "thread.previewYou": "Tu:",
  "thread.draftLabel": "Rascunho:",
  "thread.mentionIndicator": "Mencionaram-te",
  "thread.mutedUntilIndicator": "Silenciado até {time}",
  "thread.unreadCountAria_one": "{count} mensagem por ler",
  "thread.unreadCountAria_other": "{count} mensagens por ler",
  "thread.unreadAria": "Por ler",
  "thread.loadErrorBody":
    "Não conseguimos carregar as tuas conversas. Continuam lá, tenta outra vez daqui a pouco.",
  "thread.loadErrorInline": "Não foi possível atualizar as tuas conversas.",
  "thread.muteFor8Hours": "Silenciar por 8 horas",
  "thread.muteFor1Week": "Silenciar por 1 semana",
  "thread.muteAlways": "Silenciar sempre",
  "thread.muteMentionsOnly": "Só menções",
  "thread.mutedUntil": "Silenciado até {time}",
  "thread.mutedAlways": "Silenciado",
  "thread.mutedMentionsOnly": "Só menções",
  "thread.archivedToast": "Arquivaste esta conversa.",
  "thread.archiveUndoCta": "Desfazer",
  "thread.offlineUnsaved":
    "Esta conversa ainda não está guardada neste dispositivo. Liga-te à internet para a carregar.",
  "deleteChat.deletedToast": "Eliminaste esta conversa.",
  "deleteChat.undoCta": "Desfazer",
  "conversation.awaitingReplyNotice":
    "Contactaste {name}. Assim que te responder, podem os dois continuar esta conversa.",
  "conversation.formerMemberNotice":
    "Esta pessoa fechou a conta na QueerPulse, por isso as respostas aqui já não lhe chegam. Continuas a poder ler a conversa.",
  "request.charactersLeft": "Carateres restantes: {remaining}",
  "request.error.dailyLimit":
    "Hoje já contactaste muitas pessoas novas. Podes enviar mais pedidos amanhã.",
  "request.error.pendingLimit":
    "Tens muitos pedidos ainda à espera de resposta. Quando alguns forem respondidos ou retirares alguns, podes enviar mais.",
  "request.error.paused":
    "Os novos pedidos de mensagem estão em pausa na tua conta enquanto a equipa de moderação analisa uma situação. As conversas com as tuas conexões continuam como sempre.",
  "request.error.recipientConnectionsOnly":
    "{name} só está a aceitar mensagens das suas conexões neste momento.",
  "request.error.rateLimited":
    "Estás a enviar pedidos de mensagem depressa demais. Espera um minuto e tenta outra vez.",
  "request.error.notFound":
    "{name} não está disponível para pedidos de mensagem de momento",
  "requests.replyCta": "Responder",
  "requests.inboundHeading": "Novos pedidos",
  "requests.outboundHeading": "Os teus pedidos enviados",
  // PRD-344: se o destinatário leu um pedido enviado, mostrado no cartão de
  // saída. Não aparece de todo quando o sinal é retido pela preferência de
  // confirmações de leitura de qualquer uma das partes.
  "requests.readStatusRead": "Lido",
  "requests.readStatusUnread": "Ainda não lido",

  // PRD-353: convites de grupo pendentes no separador Pedidos
  // (GroupInviteRequestRow, MessagesRequestsPanel), um quase-gémeo dos
  // cartões de pedido de mensagem acima, mas para um GRUPO em vez de uma pessoa.
  "requests.groupInvite.sectionHeading": "Convites de grupo",
  "requests.groupInvite.invitedBy": "{inviter} convidou-te",
  "requests.groupInvite.accept": "Aceitar",
  "requests.groupInvite.decline": "Recusar",
  "requests.groupInvite.acceptedDemo":
    "Entrar em grupos é simulado no modo de demonstração.",
  "requests.groupInvite.declined": "Convite recusado.",
  "requests.groupInvite.untitledGroup": "Este grupo",

  // Scan section 6: composer, attachments and actions (DES-198..214, PRD-350).
  "attachments.openCamera": "Câmara",
  "attachments.cameraSheetLabel": "Tira uma foto",
  "attachments.cameraClose": "Fechar a câmara",
  "attachments.cameraFlip": "Trocar de câmara",
  "attachments.cameraShutter": "Tirar foto",
  "attachments.cameraDenied": "O acesso à câmara foi negado.",
  "attachments.cameraFailed": "Não foi possível iniciar a câmara.",
  "attachments.cameraUseSystem": "Usar a câmara do sistema",
  "attachments.removePhoto": "Remover foto",
  "attachments.removeGif": "Remover GIF",
  "attachments.removeDocument": "Remover {fileName}",
  "attachments.cancelPhotoUpload": "Cancelar envio da foto",
  "attachments.cancelDocumentUpload": "Cancelar envio de {fileName}",
  "attachments.uploadingProgress": "A enviar, {percent} por cento",
  "attachments.pendingStripLabel_one": "A enviar {count} anexo",
  "attachments.pendingStripLabel_other": "A enviar {count} anexos",
  "attachments.pendingPhotoLabel": "Foto",
  "attachments.thumbnailsLabel": "Anexos a enviar",
  "attachments.thumbnailPhoto": "Foto, {index} de {count}",
  "attachments.thumbnailGif": "GIF, {index} de {count}",
  "attachments.thumbnailDocument": "{fileName}, {index} de {count}",
  "attachments.notSentPhoto": "A tua foto não foi enviada.",
  "attachments.notSentGif": "O teu GIF não foi enviado.",
  "attachments.notSentDocument": "{fileName} não foi enviado.",
  "actions.replyCancel": "Cancelar resposta",
  "actions.editCounter": "{count}/{max} caracteres",
  "actions.editOverLimitAnnouncement":
    "A mensagem ultrapassa o limite de {max} caracteres.",
  "actions.editWithinLimitAnnouncement":
    "A mensagem está novamente dentro do limite de caracteres.",
  "actions.editEmptyHint": "Escreve algo para guardares a edição.",
  "reactions.name.love": "Amor",
  "reactions.name.laugh": "Risos",
  "reactions.name.like": "Gosto",
  "reactions.name.wow": "Uau",
  "reactions.name.sad": "Triste",
  "reactions.name.thanks": "Gratidão",
  "reactions.chipLabel_one": "{name}, {count} reação",
  "reactions.chipLabel_other": "{name}, {count} reações",
  "reactions.chipLabelMine_one": "{name}, {count} reação, incluindo a tua",
  "reactions.chipLabelMine_other": "{name}, {count} reações, incluindo a tua",
  "pinned.toastPinned": "Mensagem fixada",
  "pinned.toastUnpinned": "Mensagem desafixada",
  "starred.toastStarred": "Mensagem guardada",
  "starred.toastUnstarred": "Mensagem removida das guardadas",
  "forward.pickerSub":
    "Escolhe até {max} conversas para reencaminhar esta mensagem.",
  "forward.sendCtaEmpty": "Enviar",
  "forward.sendCta_one": "Enviar para {count} conversa",
  "forward.sendCta_other": "Enviar para {count} conversas",
  "forward.selectedAria_one": "{count} conversa selecionada",
  "forward.selectedAria_other": "{count} conversas selecionadas",
  "forward.removeRecipient": "Remover {name}",
  "forward.capReached":
    "Podes reencaminhar para até {max} conversas de cada vez.",
  "forward.sentToast_one": "Reencaminhada para {count} conversa",
  "forward.sentToast_other": "Reencaminhada para {count} conversas",
  "forward.failedToast":
    "Não foi possível reencaminhar para {names}. Continuam selecionadas, por isso podes tentar novamente.",
  "forward.failedToastWithCause":
    "Não foi possível reencaminhar para {names}. {cause} Continuam selecionadas, por isso podes tentar novamente.",
  "gif.gridLabel": "Resultados de GIFs",
  "conversation.contactSafetyNoticeDismiss": "Fechar aviso de segurança",
  "conversation.dropFilesHint": "Larga os ficheiros aqui para os enviar",
  "composer.lengthCounter": "{count}/{max} caracteres",
  "composer.overLimitAnnouncement":
    "A mensagem ultrapassa o limite de {max} caracteres.",
  "composer.withinLimitAnnouncement":
    "A mensagem está novamente dentro do limite de caracteres.",
  "status.tooLongToSend": "Não entregue · Demasiado longa para enviar",
  // Scan section 7: conversation pane and accessibility
  "conversation.announcementSenderFallback": "Alguém",
  "conversation.announcementMediaWithCaption": "{kind}, {caption}",
  "attachments.photoLoadFailed": "Foto indisponível",
  "attachments.photoRetry": "Tentar de novo",
  "bubble.roleDescription": "Mensagem",
  "album.label_one": "Álbum, {count} foto",
  "album.label_other": "Álbum, {count} fotos",
  "actions.info": "Info",
  "actions.reactions": "Reações",
  "info.title": "Informação da mensagem",
  "info.read": "Lida",
  "info.notYet": "Ainda não",
  "reactors.title": "Reações",
  "reactors.tablistLabel": "Filtrar reações",
  "reactors.tabAll": "Todas {total}",
  "reactors.tapToRemove": "Toca para remover",
  "reactors.removeLabel": "Toca para remover a tua reação {name}",
  "reactors.loading": "A carregar reações…",
  "reactors.error": "Não conseguimos carregar as reações.",
  "reactors.empty": "Ainda não há reações.",
  // Scan section 12: galeria de multimédia, links e documentos (ConversationMediaGallery)
  "mediaGallery.title": "Multimédia, links e documentos",
  "mediaGallery.tabsLabel": "Partilhado nesta conversa",
  "mediaGallery.tabMedia": "Multimédia",
  "mediaGallery.tabLinks": "Links",
  "mediaGallery.tabDocuments": "Documentos",
  "mediaGallery.loading": "A carregar o que foi partilhado…",
  "mediaGallery.error": "Não conseguimos carregar isto agora.",
  "mediaGallery.loadMore": "Carregar mais",
  "mediaGallery.loadingMore": "A carregar mais…",
  "mediaGallery.loadMoreError": "Não conseguimos carregar mais agora.",
  "mediaGallery.emptyMediaTitle": "Ainda não há fotos",
  "mediaGallery.emptyMediaBody":
    "As fotos e os GIFs partilhados nesta conversa vão aparecer aqui.",
  "mediaGallery.emptyLinksTitle": "Ainda não há links",
  "mediaGallery.emptyLinksBody":
    "Os links partilhados nesta conversa vão aparecer aqui.",
  "mediaGallery.emptyDocumentsTitle": "Ainda não há documentos",
  "mediaGallery.emptyDocumentsBody":
    "Os ficheiros partilhados nesta conversa, como um contrato ou um cartaz, vão aparecer aqui para os encontrares facilmente.",
  "mediaGallery.photoLabel": "Foto de {name}, {date}",
  "mediaGallery.photoLabelUndated": "Foto de {name}",
  "mediaGallery.photoLabelOwn": "A tua foto, {date}",
  "mediaGallery.photoLabelOwnUndated": "A tua foto",
  "mediaGallery.undatedHeading": "Anteriores",
  "mediaGallery.entryMeta": "{name} · {date}",
  "mediaGallery.documentMeta": "{size} · {date}",
  "mediaGallery.showInChat": "Ver na conversa",
  // Scan section 9: safety, moderation and privacy
  formerMember: "Antigo membro",
  "blockThenReport.title": "Denunciar mensagens antes de bloquear?",
  "blockThenReport.lead":
    "Estas são as mensagens mais recentes de {name} nesta conversa. Escolhe as que queres que a equipa de moderação veja antes de bloqueares.",
  "blockThenReport.missingHint":
    "Escolhe pelo menos uma mensagem e um motivo para as denunciar.",
  "blockThenReport.skipCta": "Saltar",
  "blockThenReport.continueCta": "Denunciar e continuar",
  "blockThenReport.continuingCta": "A denunciar…",
  "blockThenReport.partialFailureToast":
    "{failed} de {total} denúncias não puderam ser enviadas. Ainda podes continuar.",
  "blockThenReport.partialFailureToastWithCause":
    "{failed} de {total} denúncias não puderam ser enviadas. {cause} Ainda podes avançar para o passo do bloqueio.",
  // Ver o comentário na versão EN: o limite de denúncias parou o envio a meio.
  "blockThenReport.throttledToast":
    "{succeeded} de {total} denúncias foram enviadas. Podes voltar a enviar as restantes daqui a um ou dois minutos.",
  // Ver o comentário na versão EN: o aviso sobre uma mensagem recebida com ar
  // de burla e os dois botões partilhados pelos diálogos de confirmação.
  "safety.inboundCaution":
    "Mudar para outra aplicação ou pagar fora da QueerPulse é como começa a maioria das burlas. Leva o teu tempo, e podes denunciar esta mensagem a partir do menu dela.",
  "safety.confirmGoBack": "Voltar",
  "safety.confirmOpenAnyway": "Abrir mesmo assim",

  // PRD-358: a página de destino do link de convite (JoinGroupPage, /messages/join/:token).
  "join.loading": "A carregar o convite…",
  "join.title": "Entrar em {group}?",
  "join.joinCta": "Entrar no grupo",
  "join.openChatCta": "Abrir conversa",
  "join.alreadyMember": "Já estás neste grupo.",
  "join.joinedDemo": "Entrar em grupos é simulado no modo de demonstração.",
  "join.invalidLinkTitle": "Este link de convite não é válido",
  "join.invalidLinkBody":
    "Pode ter sido substituído, desativado, ou o grupo pode já não existir.",
  "join.expiredLinkTitle": "Este link de convite expirou",
  "join.expiredLinkBody":
    "Os links de convite duram 7 dias. Pede a alguém do grupo que te envie um novo.",
  "join.errorTitle": "Algo correu mal",
  "join.errorBody": "Não foi possível carregar este convite. Tenta outra vez.",
  "join.backToMessages": "Voltar às mensagens",
  "join.usedUpLinkTitle": "Este link de convite já chegou ao limite",
  "join.usedUpLinkBody":
    "Já deixou entrar o número máximo de pessoas. Pede a alguém do grupo que te envie um novo.",
  "status.failure.accountInactive":
    "Não entregue · A tua conta não pode enviar mensagens agora",
  "status.failure.groupLeft": "Não entregue · Já não estás neste grupo",
  "status.failure.notConnected":
    "Não entregue · Vais poder enviar mensagem depois de uma resposta ou de um pedido de ligação aceite",
  "status.failure.recipientUnavailable":
    "Não entregue · Não podes enviar mensagem a este membro",
  "status.failure.officialReadOnly":
    "Não entregue · As respostas a esta conversa estão fechadas",
  "status.failure.gifSource":
    "Não entregue · Escolhe este GIF no seletor de GIFs",
  "attachments.gifSourceRefused": "GIF indisponível",
  "request.error.unblockFirst":
    "Desbloqueia este membro antes de enviar um pedido",
  "message.edit.error.notAuthor":
    "Só podes editar as mensagens que escreveste.",
  "message.edit.error.windowClosed":
    "O tempo para editar terminou, por isso já não podes alterar esta mensagem.",
  "message.edit.error.unavailable":
    "Esta mensagem já não está disponível, por isso não a podes editar.",
  "message.edit.error.kindNotEditable":
    "Este tipo de mensagem não pode ser editado.",
  "message.edit.error.mailboxNotInConversation":
    "Esta mensagem foi enviada a partir de uma caixa de mensagens que já não faz parte desta conversa, por isso não a podes editar.",
};
