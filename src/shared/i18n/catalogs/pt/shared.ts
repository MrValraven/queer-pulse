import type { Catalog } from "../../types";

/**
 * European Portuguese (pt-PT), inclusive/gender-neutral per the priority order
 * in docs/i18n/glossary-pt.md: neutral rephrasing first ("Members" → "Pessoas",
 * never "Membros"), warm second-person ("tu"), then -e/elu forms only when
 * addressing the member directly. Mirrors `en/shared.ts` key-for-key — see
 * that file's comments for which component each section belongs to.
 */
export const shared: Catalog = {
  "appLaunch.ariaLabel": "A abrir a QueerPulse",
  "appLaunch.tagline": "Uma rede queer, com raízes em Lisboa",
  "appLaunch.greeting": "{greeting}, <em>{name}</em>",
  "appLaunch.stillConnecting": "A ligar…",
  "appLaunch.offline": "Estás offline. A mostrar o teu feed guardado.",
  "brand.wordmark": "Queer<em>Pulse</em>",

  "loading.label": "A carregar…",

  // Consent banner
  "consent.banner.ariaLabel": "Escolhas de cookies e privacidade",
  "consent.banner.title": "Uma palavra breve sobre <em>cookies.</em>",
  "consent.banner.body":
    "Só guardamos o que é necessário para manteres a sessão iniciada e em segurança, por predefinição. Os relatórios de erros ficam desligados a menos que digas que sim: sem anúncios, sem análise de comportamento, sem perfilagem, nunca. Muda de ideias quando quiseres, nas definições. <a>Lê a política</a>.",

  "consent.actions.rejectNonEssential": "Rejeitar não essenciais",
  "consent.actions.choose": "Escolher",
  "consent.actions.accept": "Aceitar",
  "consent.actions.saveChoices": "Guardar escolhas",

  // Consent preference center
  "consent.preferences.eyebrow": "Privacidade",
  "consent.preferences.loadError":
    "Não conseguimos abrir as tuas escolhas de privacidade. Talvez estejas sem ligação. Verifica a tua ligação e tenta outra vez.",
  "consent.preferences.title": "As tuas <em>escolhas.</em>",
  "consent.preferences.sub":
    "Os cookies estritamente necessários mantêm a tua sessão iniciada e em segurança. Estão sempre ativos. O resto depende de ti, e podes alterá-lo quando quiseres.",
  "consent.preferences.necessary.title": "Estritamente necessários",
  "consent.preferences.necessary.desc":
    "Quatro cookies que iniciam a tua sessão e mantêm o site seguro, mais as tuas definições e rascunhos por enviar guardados neste dispositivo. Nunca usados para te seguir.",
  "consent.preferences.necessary.alwaysOnAria": "Sempre ativo",
  "consent.preferences.rows.monitoring.title": "Erros e falhas",
  "consent.preferences.rows.monitoring.desc":
    "Diagnóstico automático quando algo falha, para resolvermos mais depressa. Não inclui dados de publicidade nem de perfilagem.",

  // Divulgação do que é guardado — StorageDisclosure.tsx
  "consent.storage.disclose_one": "O que isto guarda ({count} item)",
  "consent.storage.disclose_other": "O que isto guarda ({count} itens)",
  "consent.storage.kind.cookie": "Cookie",
  "consent.storage.kind.localStorage": "No teu dispositivo",
  "consent.storage.kind.sessionStorage": "No teu dispositivo, neste separador",
  "consent.storage.kind.indexedDb": "No teu dispositivo, base de dados",
  "consent.storage.kind.cache": "No teu dispositivo, ficheiros offline",
  "consent.storage.lifetime.minutes10": "10 minutos",
  "consent.storage.lifetime.minutes15": "15 minutos",
  "consent.storage.lifetime.days30": "30 dias",
  "consent.storage.lifetime.days31": "31 dias",
  "consent.storage.lifetime.untilCleared": "Até apagares",
  "consent.storage.lifetime.untilTabClosed": "Até fechares o separador",
  "consent.storage.lifetime.untilPostedOrCleared":
    "Até publicares ou descartares",
  "consent.storage.lifetime.untilDelivered": "Até a mensagem ser entregue",
  "consent.storage.lifetime.onlyWhenOn": "Só enquanto isto estiver ativo",
  "consent.storage.accessToken.purpose":
    "Prova que cada pedido é teu. O teu navegador envia-o, mas nenhum script o consegue ler.",
  "consent.storage.refreshToken.purpose":
    "Renova a tua sessão para não seres desligado a meio de uma leitura. É enviado apenas para os endpoints de sessão, nunca para o resto do site.",
  "consent.storage.csrfToken.purpose":
    "Um valor aleatório que comparamos em cada escrita, para que outro site não possa agir em teu nome. No site em produção usa o nome com o prefixo __Host-.",
  "consent.storage.oauthState.purpose":
    "Um valor de uso único que liga o teu início de sessão com a Google ao separador que o começou. É apagado assim que voltas.",
  "consent.storage.emailCodeRequester.purpose":
    "Liga um código de entrada ao navegador que o pediu, para que só funcione onde foi pedido.",
  "consent.storage.consentChoice.purpose":
    "Esta escolha, e a versão da política em que a fizeste, para não voltarmos a perguntar até a política mudar.",
  "consent.storage.signInProgress.purpose":
    "Valores de curta duração que te acompanham ao iniciar sessão, ao confirmares outra vez que és tu e ao aceitares um convite.",
  "consent.storage.displayPreferences.purpose":
    "Tema, idioma, disposição da navegação e as tuas definições de acessibilidade: menos movimento, tamanho do texto, espaçamento, anéis de foco, link de salto.",
  "consent.storage.notificationPreferences.purpose":
    "O idioma das tuas notificações e se as pré-visualizações estão ocultas, guardados onde o processo em segundo plano os consegue ler.",
  "consent.storage.onboarding.purpose":
    "Até onde chegaste na entrada na plataforma, e o estado de um pedido de adesão que aguarda resposta.",
  "consent.storage.drafts.purpose":
    "Tudo o que começaste a escrever e ainda não publicaste: mensagens, publicações no fórum, histórias, anúncios de emprego, listagens, uma comunidade que estás a criar.",
  "consent.storage.studioEpisodes.purpose":
    "Guarda que episódios do Studio ouviste, onde paraste e a velocidade de reprodução. Fica neste dispositivo e apaga-se quando terminas sessão.",
  "consent.storage.outbox.purpose":
    "Mensagens que enviaste sem ligação, guardadas aqui até chegarem ao servidor, mais as tuas definições de cada conversa.",
  "consent.storage.yourLists.purpose":
    "Os teus itens guardados, conexões e votos de confiança, em cache para aparecerem de imediato. Associados à tua conta num dispositivo partilhado.",
  "consent.storage.dismissals.purpose":
    "Que avisos, faixas e sugestões já fechaste, para não voltarmos a mostrá-los.",
  "consent.storage.readingPlace.purpose":
    "Pesquisas recentes, onde paraste de ler um artigo e listas de verificação que percorreste.",
  "consent.storage.panelLayout.purpose":
    "Que filtros e painéis laterais deixaste abertos ou fechados, e se vês as tuas personas em cartões ou numa lista.",
  "consent.storage.calculators.purpose":
    "Os valores que escreves na tabela de tarifas, no registo de IVA e no planeador de reservas. Ficam no teu dispositivo; nunca os recebemos.",
  "consent.storage.previewMode.purpose":
    "Se estás a navegar na demonstração, e os dados de exemplo de que esse modo precisa.",
  "consent.storage.offlineFiles.purpose":
    "Cópias dos ficheiros do próprio site, para abrir depressa e continuar a funcionar com má ligação. Sem conteúdo pessoal.",
  "consent.storage.monitoring.purpose":
    "Absolutamente nada enquanto isto estiver desativado. Se o ativares, o nosso relator de erros (Sentry) carrega e pode guardar um identificador de diagnóstico. Sem gravação de sessão, sem rastreio de desempenho, sem dados de publicidade ou perfilagem.",
  "consent.storage.studioListening.purpose":
    "A tua fila do Studio e onde paraste (só com Retomar onde ficaste ligado), mais as faixas que tocaste e pesquisaste há pouco. Esta lista fica neste dispositivo e apaga-se quando terminas sessão ou usas a Saída rápida. Uma faixa que ouves durante 30 segundos também conta para o total anónimo de quem fez a música e, enquanto o teu histórico de audição estiver ligado, vai para o teu histórico privado, que podes pausar ou apagar em O que ouves.",
  "consent.storage.studioListeningSettings.purpose":
    "Os teus interruptores de audição do Studio neste dispositivo: Retomar onde ficaste e Atalhos de uma só tecla.",
  "consent.storage.studioRail.purpose":
    "Onde deslizaste as tuas playlists do Studio e como as ordenaste, só para este separador.",
  "consent.storage.studioTaste.purpose":
    "Uma cópia temporária dos géneros e ambientes que escolheste nas boas-vindas do Studio. A demonstração usa-a, e passa uma escolha antiga feita neste dispositivo para a tua conta uma só vez, depois é removida. Apaga-se também quando terminas sessão ou usas a Saída rápida.",
  "consent.storage.studioWelcomeSeen.purpose":
    "Uma nota temporária de que já viste as boas-vindas do Studio. A demonstração usa-a, e passa uma nota antiga feita neste dispositivo para a tua conta uma só vez, depois é removida. Guarda só o identificador da tua conta e apaga-se quando usas a Saída rápida.",

  // Feedback: PageLoader / RouteFallback / ErrorFallback / RoomLoader
  "feedback.errorFallback.title": "Algo correu mal do nosso <em>lado</em>",
  "feedback.errorFallback.eyebrow": "Erro na página",
  "feedback.errorFallback.lead":
    "Uma falha no nosso código impediu esta página de carregar. Acontece raramente, e cabe-nos a nós resolver.",
  "feedback.errorFallback.assure.safe.title": "Nada do que guardaste se perdeu",
  "feedback.errorFallback.assure.safe.body":
    "Publicações, mensagens e tudo o que já nos enviaste continuam intactos.",
  "feedback.errorFallback.assure.notYou.title": "Não precisas de fazer nada",
  "feedback.errorFallback.assure.notYou.body":
    "Já estamos a trabalhar numa correção.",
  "feedback.errorFallback.assure.retry.title":
    "Uma segunda tentativa costuma resolver",
  "feedback.errorFallback.assure.retry.body":
    "A maioria destas falhas desaparece ao tentar outra vez ou ao recarregar.",
  "feedback.errorFallback.tryAgain": "Tentar outra vez",
  "feedback.errorFallback.reload": "Recarregar a página",
  "feedback.errorFallback.retryHint":
    "Não resolveu. Se recarregar também não resolver, volta ao início e conta-nos o que aconteceu.",
  "feedback.errorFallback.contact": "Conta-nos o que aconteceu",
  "feedback.errorFallback.reference": "Referência: {referenceId}",

  "loadError.title": "Não conseguimos <em>carregar</em>",
  "loadError.body":
    "O pedido não voltou. A falha é nossa. Tenta outra vez daqui a um momento.",
  "loadError.retryingCta": "A tentar outra vez…",
  "loadError.retryCta": "Tentar outra vez",

  "feedback.roomLoader.ariaLabel": "A preparar o teu feed",
  "feedback.roomLoader.title": "A encontrar a tua <em>gente</em>",
  "feedback.roomLoader.caption": "A dizer olá a toda a gente…",
  "feedback.roomLoader.credit":
    "Ilustrações: Micah, de Micah Lanier, CC BY 4.0",
  "feedback.roomLoader.ready": "O teu feed está pronto",
  "feedback.roomLoader.steps.signingIn": "A iniciar sessão",
  "feedback.roomLoader.steps.catchingUp": "A ver os eventos novos",
  "feedback.roomLoader.steps.liningUpFeed": "A arrumar o teu feed",

  // Auth session-load failure
  "auth.error.server":
    "Não conseguimos carregar a tua conta. O servidor da QueerPulse teve um erro ({status}). A responsabilidade é nossa. Tenta outra vez daqui a pouco.",
  "auth.error.network":
    "Não conseguimos contactar a QueerPulse para carregar a tua conta. Verifica a tua ligação e tenta outra vez daqui a pouco.",
  "auth.error.expired":
    "A tua sessão expirou. Inicia sessão outra vez para continuares de onde ficaste.",
  // Desvio por papel ou permissão para o feed (StaffOnlyBounceToast.tsx).
  "auth.gate.noAccess": "A tua conta não tem acesso a essa página.",

  // Provider-level fallback error toasts
  "profile.saveError": "Não conseguimos guardar o teu perfil. Tenta outra vez.",
  "social.blockError":
    "Não conseguimos atualizar esse bloqueio. Tenta outra vez.",
  "social.genericError": "Não conseguimos atualizar isso. Tenta outra vez.",

  // AppNav

  // AccountMenu
  "accountMenu.items.profile": "Perfil",
  "accountMenu.items.connections": "Conexões",
  // ACQ-08 — o convite feito por quem já é membro, com a contagem de convites
  // por usar colada pelo `useInviteQuotaBadge`.
  "accountMenu.items.invite": "Convidar",
  "accountMenu.items.messages": "Mensagens",
  "accountMenu.items.work": "Trabalho",
  // Descoberta de personas, Fase 5, Momento 3 — a linha "As tuas personas"
  // (badge via usePersonaBadge). Separado de `accountMenu.items.subprofiles`
  // acima, uma entrada pré-existente com outro texto.
  "accountMenu.items.personas": "Personas",
  // O menu tem colunas estreitas, por isso usa um nome mais curto do que
  // `nav:communities` ("Comunidades e Coletivos").
  "accountMenu.items.communities": "Comunidades",
  "accountMenu.items.events": "Eventos",
  "accountMenu.items.cards": "Cartões de sócio",
  "accountMenu.items.drafts": "Rascunhos",
  "accountMenu.items.saved": "Guardados",
  "accountMenu.items.settings": "Definições",
  "accountMenu.items.darkMode": "Modo escuro",
  "accountMenu.items.lightMode": "Modo claro",
  "accountMenu.items.gettingStarted": "Primeiros passos",
  "accountMenu.items.installApp": "Instalar a app",
  "accountMenu.items.reports": "Denúncias",
  "accountMenu.items.help": "Ajuda",
  "accountMenu.hints.personas": "Perfis para o que fazes",
  "accountMenu.hints.invite": "Os teus convites deste mês",
  "accountMenu.items.pulseLive": "Pulse Live",
  "accountMenu.hints.pulseLive":
    "Entra ou organiza jogos de quiz, acesso antecipado",
  "installAppModal.title": "Instalar a app",
  "installAppModal.sub":
    "Adiciona a QueerPulse ao teu ecrã principal em poucos toques. A mesma app, sem loja de aplicações.",
  "installAppModal.inAppNote":
    "Apps como o Instagram abrem links no seu próprio navegador, e esse navegador não consegue instalar apps. Abre primeiro esta página no navegador do teu telemóvel.",
  "installAppModal.copyLink": "Copiar link",
  "installAppModal.installFailed":
    "O teu navegador não abriu a janela de instalação. Segue estes passos.",
  "installAppModal.linkCopied": "Link copiado",
  "installAppModal.copyLinkUnsupported":
    "Este navegador da app não deixa as páginas copiar links. Usa o menu dele para abrir esta página no teu navegador.",
  "installAppModal.copyLinkBlocked":
    "A app bloqueou o acesso desta página à tua área de transferência. Usa o menu dela para abrir esta página no teu navegador.",
  "accountMenu.ariaLabel": "Menu da conta",
  "accountMenu.header.subtitle": "Perfil e conta",
  "accountSheet.title": "A tua conta",
  // ProfileInviteCard — a faixa discreta de convites no fim do perfil de quem
  // é dono dele (ACQ-08). Fica em `shared:` ao lado de `accountMenu.*` porque
  // as duas entradas são um par. Nunca aparece sem convites por dar, por isso
  // não há caso de zero aqui.
  "inviteCard.ariaLabel": "Os teus convites",
  "inviteCard.title_one": "Resta-te {count} convite este mês",
  "inviteCard.title_other": "Restam-te {count} convites este mês",
  "inviteCard.body": "Traz alguém que gostavas de ver por aqui.",
  "inviteCard.resets_one": "O limite renova amanhã.",
  "inviteCard.resets_other": "O limite renova daqui a {count} dias.",
  "inviteCard.resets_zero": "O limite renova hoje.",
  "inviteCard.cta": "Convidar alguém",
  "accountSheet.viewProfile": "Ver perfil",
  "accountMenu.staff.magazineEditor": "Editor da revista",
  "accountMenu.staff.magazineWriter": "Espaço de quem escreve",
  "accountMenu.staff.admin": "Admin",
  "accountMenu.staff.vj": "VJ",
  "accountMenu.staff.culturalProduction": "Produção cultural",
  "accountMenu.mod.modTools": "Ferramentas de moderação",
  "accountMenu.controls.populatePlatform": "Preencher a plataforma",
  "accountMenu.controls.on": "Ativo",
  "accountMenu.controls.off": "Inativo",
  "accountMenu.controls.noApi": "Sem API",
  "accountMenu.controls.actingAs": "A atuar como",
  "accountMenu.controls.simulatedRoleAria": "Cargo de equipa simulado",
  "accountMenu.controls.roleStaff": "Equipa",
  "accountMenu.controls.roleMod": "Moderação",
  "accountMenu.controls.roleMember": "Pessoa",
  "accountMenu.controls.navigation": "Navegação",
  "accountMenu.controls.navigationLayoutAria": "Esquema de navegação",
  "accountMenu.controls.navTopBar": "Barra superior",
  "accountMenu.controls.navSidebar": "Barra lateral",

  // AdminRoleSwitcher
  "adminRoleSwitcher.avatarPlaceholderAria": "Avatar da conta",
  "adminRoleSwitcher.roleStaffAdmin": "Admin da equipa",
  "adminRoleSwitcher.roleCommunityMod": "Moderação de comunidade",
  "adminRoleSwitcher.scopeAll": "Todas as comunidades",
  "adminRoleSwitcher.scopeStewarded": "Espaços que moderas",
  "adminRoleSwitcher.yourRoles": "Os teus cargos",
  "adminRoleSwitcher.staffOversight": "Supervisão da plataforma",
  "adminRoleSwitcher.communitiesYouSteward": "Comunidades que moderas",
  "adminRoleSwitcher.toastNowStaff": "Agora a atuar como admin da equipa",

  // AdminShell
  "adminShell.toggleTheme": "Alternar tema",
  "adminShell.alerts": "Alertas",
  "adminShell.alertsWaiting": "Alertas, {count} à espera",
  // Paleta de comandos da administração (Cmd/Ctrl+K na consola)
  "adminShell.palette.trigger": "Saltar para uma página",
  "adminShell.palette.placeholder": "Procurar páginas de administração",
  "adminShell.palette.empty":
    "Nenhuma página de administração corresponde a {query}",
  "adminShell.palette.hintMac": "⌘K",
  "adminShell.palette.hintOther": "Ctrl K",
  // Popover de alertas por baixo do sino da barra de topo
  "adminShell.alerts.title": "À espera da equipa",
  "adminShell.alerts.empty": "Não tens nada à tua espera",
  "adminShell.alerts.unavailable": "Contagem indisponível",
  "adminShell.alerts.open": "Abrir {label}",

  // AdminSidebar
  "adminSidebar.badge": "Admin",
  "adminSidebar.navLabel": "Secções de administração",
  "adminSidebar.backToPlatform": "Voltar à plataforma",
  "adminSidebar.homeAria": "Início da administração QueerPulse",
  "adminSidebar.collapseRail": "Recolher menu",
  "adminSidebar.expandRail": "Expandir menu",
  "adminSidebar.search.results_one": "{count} página",
  "adminSidebar.search.results_other": "{count} páginas",

  // AdminAccountMenu — o controlo de conta no fundo da barra lateral.
  "adminSidebar.account.accessHeading": "O teu acesso",
  "adminSidebar.account.tierMember": "Membro",
  "adminSidebar.account.allAreas": "Todas as áreas de administração",
  "adminSidebar.account.profile": "O meu perfil",
  "adminSidebar.account.settings": "Definições da conta",
  "adminSidebar.account.sessions": "Sessões ativas",

  // adminNav.data.ts
  "adminNav.sections.trust": "Confiança e segurança",
  "adminNav.sections.people": "Pessoas e acessos",
  "adminNav.sections.communities": "Comunidades",
  "adminNav.sections.directory": "Diretório",
  "adminNav.sections.editorial": "Editorial",
  "adminNav.sections.partners": "Parcerias e reconhecimento",
  "adminNav.sections.site": "Conteúdo do site",
  "adminNav.sections.platform": "Plataforma",
  "adminNav.pendingSuffix": "pendentes",

  "adminNav.items.overview": "Visão geral",
  "adminNav.items.featureUsage": "Utilização de funcionalidades",
  "adminNav.items.landing": "Página inicial",
  "adminNav.items.pressKit": "Kit de imprensa",
  "adminNav.items.marketingVideos": "Marketing",
  "adminNav.items.logoConcepts": "Conceitos de logótipo",
  "adminNav.items.queues": "Todas as filas",
  "adminNav.items.moderation": "Moderação",
  "adminNav.items.musicEvents": "Eventos de música",
  "adminNav.items.leads": "Contactos",
  "adminNav.items.culturalProduction": "Produção cultural",
  "adminNav.items.forumReview": "Revisão do fórum",
  "adminNav.items.staff": "Equipa e papéis",
  "adminNav.items.concerns": "Preocupações",
  "adminNav.items.intakes": "Submissões e mensagens",
  "adminNav.items.safeSpaces": "Espaços seguros",
  "adminNav.items.topics": "Tópicos",
  "adminNav.items.studio": "Descoberta no Studio",
  "adminNav.items.listings": "Espaços",
  // `/admin/listings/new`: a equipa escreve sobre um espaço que ainda
  // não se juntou.
  "adminNav.items.listingNew": "Adicionar espaço",
  "adminNav.items.housingListings": "Revisão de alojamento",
  "adminNav.items.media": "Ficheiros enviados",
  "adminNav.items.invites": "Convites",
  "adminNav.items.changemakerNominations": "Nomeações",
  "adminNav.items.ambassadors": "Pessoas embaixadoras",
  "adminNav.items.commissionInterests": "Encomendas",
  "adminNav.items.readingGroupProposals": "Grupos de leitura",
  "adminNav.items.guideFeedback": "Feedback dos guias",
  "adminNav.items.magazineSubmissions": "Propostas",
  "adminNav.items.writerApplications": "Candidaturas a escritor",
  "adminNav.items.partnerships": "Parcerias",
  "adminNav.items.verifications": "Verificações",
  "adminNav.items.orgTiers": "Níveis de parceria",
  "adminNav.items.resourceGuides": "Guias de recursos",
  "adminNav.items.glossary": "Glossário",
  "adminNav.items.resourceListings": "Diretório de recursos",
  "adminNav.items.resourceSuggestions": "Sugestões de recursos",
  "adminNav.items.communityTagRequests": "Pedidos de etiquetas de comunidades",
  "adminNav.items.communitySpaceRequests": "Pedidos de espaços",
  "adminNav.items.creatorDrafts": "Rascunhos em curso",
  "adminNav.items.housingGroups": "Grupos de habitação",
  "adminNav.items.housingCoops": "Cooperativas de habitação",
  "adminNav.items.governance": "Governação",
  "adminNav.items.roadmap": "Roteiro",
  "adminNav.items.reports": "Relatórios",
  "adminNav.items.systemAccounts": "Contas de sistema",
  "adminNav.items.officialMessages": "Mensagens oficiais",
  "adminNav.items.earlyAccess": "Acesso antecipado",

  // errorHandling.ts / errorMessage.ts
  "apiError.server": "Algo correu mal do nosso lado. Tenta outra vez.",
  "apiError.forbidden": "Não tens acesso a isso.",
  "apiError.accountRestricted":
    "Não podes fazer isso enquanto estiver em vigor uma restrição de moderação. Podes recorrer em Segurança, em Contestar uma decisão.",
  "apiError.generic": "Algo correu mal.",
  "apiError.genericRetry": "Algo correu mal. Tenta outra vez.",
  "apiError.tryAgainTail": " Tenta outra vez.",
  // Avisos de erro em duas linhas: um título curto mais o motivo ou o passo seguinte.
  "apiError.toast.serverTitle": "Algo correu mal do nosso lado",
  "apiError.toast.serverDetail": "Tenta outra vez daqui a pouco.",
  "apiError.toast.failedTitle": "Não foi possível concluir",
  "apiError.toast.genericTitle": "Algo correu mal",
  "apiError.toast.retryDetail": "Tenta outra vez.",
  "apiError.toast.offlineTitle": "Estás offline",
  "apiError.toast.offlineDetail": "Verifica a tua ligação e tenta outra vez.",
  "apiError.toast.forbiddenTitle": "Não tens acesso a isso",
  "apiError.toast.restrictedTitle": "Está em vigor uma restrição de moderação",
  "apiError.toast.restrictedDetail":
    "Podes recorrer em Segurança, em Contestar uma decisão.",
  "apiError.reasonInvalid":
    "Alguns dados não foram aceites. Verifica-os e tenta outra vez.",
  "apiError.reasonConflict":
    "Isto mudou ou já existe. Atualiza e tenta outra vez.",
  "apiError.reasonGone": "Isto já não está disponível.",
  "apiError.reasonTooLarge": "Isso é demasiado grande para enviar.",
  "apiError.reasonRateLimited":
    "Demasiadas tentativas. Espera um momento e tenta outra vez.",
  // Linhas de causa de causeErrorKey.ts: cada uma diz porque falhou e o que fazer a seguir.
  "apiError.noConnection":
    "O teu pedido não chegou aos nossos servidores. Verifica a tua ligação e tenta outra vez.",
  "apiError.timedOut":
    "Os nossos servidores demoraram demasiado a responder, por isso não sabemos se isso foi concluído. Atualiza a página para confirmares antes de tentares outra vez.",
  "apiError.signedOut":
    "A tua sessão terminou. Entra outra vez e tenta de novo.",
  "apiError.notActive":
    "Só contas ativas podem fazer isto, e a tua conta não está ativa neste momento. Escreve-nos se te parecer um engano.",
  "apiError.securityCheck":
    "A verificação de segurança desta página expirou antes de o teu pedido ser enviado. Copia o que escreveste, atualiza a página e tenta outra vez.",
  "apiError.notFound":
    "Não encontrámos isso. Pode ter sido removido ou mudado de sítio. Atualiza a página para veres o que lá está agora.",
  "apiError.serverFault":
    "Os nossos servidores tiveram um erro do nosso lado. Espera um momento e tenta outra vez.",
  "apiError.refused":
    "Os nossos servidores recusaram isso com o erro {status}. Tenta outra vez daqui a pouco e escreve-nos se continuar a acontecer.",

  // PullToRefresh live region

  // deviceUserAgent.ts

  // BackToSettingsLink
  "backToSettingsLink.label": "Voltar às definições",

  // Sidebar
  "sidebar.ariaPrimary": "Principal",
  "sidebar.collapseAll": "Fechar tudo",
  "sidebar.ariaSections": "Secções",

  // SidebarFooter
  "sidebarFooter.collapse": "Recolher",
  "sidebarFooter.expandAria": "Expandir barra lateral",
  "sidebarFooter.collapseAria": "Recolher barra lateral",

  // SkipToContentLink
  "skipToContent.label": "Saltar para o conteúdo principal",

  // RouteAnnouncer
  "routeAnnouncer.pageLoaded": "Página carregada",

  // Avatar
  "avatar.verified": "Pessoa verificada",

  // HubBackLink
  "hubBackLink.backTo": "Voltar a {label}",

  // ExpandableText — o botão sob uma bio ou avaliação dobrada em poucas linhas.
  "expandableText.readMore": "Ler mais",
  "expandableText.showLess": "Mostrar menos",

  // Modal / ModalSheet
  "modal.close": "Fechar",

  // Toast — botão de dispensar (fechar) em cada toast
  "toast.dismiss": "Dispensar",

  // SearchInput
  "searchInput.placeholder": "Pesquisar…",
  "searchInput.clearAria": "Limpar pesquisa",

  // Select — unified searchable dropdown
  // The "Refine" drawer and the active-filter chips under it, shared by
  // every filter bar that keeps its controls behind one toggle.
  "refine.label": "Refinar",
  "filters.activeLabel": "Filtrado por",
  "filters.clearAll": "Limpar tudo",
  "filters.remove": "Remover filtro",
  "select.placeholder": "Selecionar…",
  "select.searchPlaceholder": "Escreve para filtrar…",
  "select.noResults": "Sem correspondências",
  "select.clear": "Limpar seleção",
  "select.loading": "A carregar…",
  "select.multiSummary": "{count} selecionados",

  // ComingSoon
  "comingSoon.label": "Brevemente",

  // SuccessPanel
  "successPanel.done": "Concluído",

  // ConfirmDialog — default footer actions (callers usually pass their own)
  "confirmDialog.cancel": "Cancelar",
  "confirmDialog.confirm": "Confirmar",

  // LeaveConfirmProvider: the unsaved-changes dialog shown before navigating away
  "leaveConfirm.title": "Sair sem guardar?",
  "leaveConfirm.leave": "Sair",
  "leaveConfirm.stay": "Continuar a editar",
  "leaveConfirm.saveAndLeave": "Guardar e sair",

  // SaveButton — visible/aria label for the bookmark toggle
  "saveButton.save": "Guardar",
  "saveButton.saved": "Guardado",

  // Stars — read-only rating accessible label
  "stars.ariaLabel": "{value} de {max} estrelas",

  // MemberSelectList: empty search result and the picked group
  "memberSelect.noResults": "Sem resultados",
  "memberSelect.searching": "A procurar...",
  "memberSelect.pickedGroup": "Pessoas escolhidas",

  // VisibilityBadge (wording matches members:visibility.* precedent)
  "visibilityBadge.open": "Aberto a novos contactos",
  "visibilityBadge.network": "Só para a rede",
  "visibilityBadge.private": "Privado",
  "visibilityBadge.titleTemplate": "Visibilidade: {label}",

  // StaffBadge
  "staffBadge.admin.long": "Equipa QueerPulse",
  "staffBadge.admin.short": "Equipa",
  "staffBadge.moderator.long": "Moderação QueerPulse",
  "staffBadge.moderator.short": "Moderação",
  // Papéis de equipa com distintivo: quem recebeu um domínio da plataforma
  // para gerir. Uma etiqueta para cada um, nos dois tamanhos, a dizer em
  // palavras simples o que a pessoa decide.
  "staffBadge.grant.magazineEditor": "Edição da revista",
  "staffBadge.grant.housingModerator": "Moderação de habitação",
  "staffBadge.grant.directoryModerator": "Moderação do diretório",
  "staffBadge.grant.resourceCurator": "Curadoria de recursos",
  "staffBadge.grant.editorial": "Equipa editorial",
  "staffBadge.grant.communities": "Equipa de comunidades",
  "staffBadge.grant.musicManagerProducer": "Gestão e produção musical",
  "ambassador.tag.short": "Pessoa embaixadora",
  "ambassador.tag.long": "Pessoa embaixadora QueerPulse",
  "ambassador.tag.meta": "Desde {since} · {focus}",
  "ambassador.focus.trans_health": "Saúde trans",
  "ambassador.focus.sexual_health": "Saúde sexual",
  "ambassador.focus.mental_health": "Saúde mental",
  "ambassador.focus.disability_and_access": "Deficiência e acessibilidade",
  "ambassador.focus.neurodivergence": "Neurodivergência",
  "ambassador.focus.harm_reduction": "Redução de riscos e recuperação",
  "ambassador.focus.violence_support": "Apoio a quem sofreu violência",
  "ambassador.focus.bi_and_pan": "Visibilidade bi e pan",
  "ambassador.focus.asexual_and_aromantic": "Pessoas ace e aro",
  "ambassador.focus.intersex": "Inclusão intersexo",
  "ambassador.focus.people_of_colour": "Pessoas queer racializadas",
  "ambassador.focus.housing": "Habitação",
  "ambassador.focus.legal_support": "Apoio jurídico e burocracia",
  "ambassador.focus.work_and_careers": "Trabalho e carreiras",
  "ambassador.focus.queer_business": "Negócios queer",
  "ambassador.focus.parents_and_families": "Parentalidade e famílias",
  "ambassador.focus.education": "Educação e escolas",
  "ambassador.focus.youth": "Juventude",
  "ambassador.focus.elders": "Pessoas mais velhas",
  "ambassador.focus.migrants_and_refugees": "Pessoas migrantes e refugiadas",
  "ambassador.focus.faith_and_spirituality": "Fé e espiritualidade",
  "ambassador.focus.newcomers": "Acolher quem chega",
  "ambassador.focus.events_and_hosting": "Eventos e organização",
  "ambassador.focus.nightlife_safety": "Segurança na noite",
  "ambassador.focus.online_safety": "Segurança e privacidade online",
  "ambassador.focus.sport": "Desporto",
  "ambassador.focus.arts_and_culture": "Artes e cultura",
  "ambassador.focus.rights_and_activism": "Direitos e ativismo",

  // ImageSlot
  "imageSlot.placeholder": "Imagem",

  // MegaNav / MegaNavDrawer / Sidebar
  "megaNav.panelAria": "Menu {menu}",
  "megaNav.footer.accessibility": "Acessibilidade",
  "megaNav.footer.emergency": "Recursos de emergência",

  // MegaNav — Community
  "megaNav.community.title": "Comunidade",
  "megaNav.community.subtitle": "Pessoas, eventos e lugares",
  "megaNav.community.feature.eyebrow": "Comunidade",
  "megaNav.community.feature.title": "Encontra a tua gente.",
  "megaNav.community.feature.body":
    "Um diretório de pessoas, fóruns e eventos: o que liga a comunidade no dia a dia.",
  "megaNav.community.feature.cta": "Explorar pessoas",
  "megaNav.community.featurePublic.eyebrow": "Comunidade",
  "megaNav.community.featurePublic.title":
    "Como verificamos os espaços locais.",
  "megaNav.community.featurePublic.body":
    "Cada espaço é revisto antes de receber o emblema de verificação. Vê como funciona e quais foram retirados da lista.",
  "megaNav.community.featurePublic.cta": "Ver como funciona a verificação",
  "megaNav.community.col.people.head": "Pessoas",
  "megaNav.community.col.people.membersDirectory": "Diretório de pessoas",
  "megaNav.community.col.people.professionalDirectory":
    "Diretório profissional",
  "megaNav.community.col.people.topics": "Tópicos",
  // Kept as "Dating" (not "Convívios") to avoid colliding with nav:gatherings
  // ("Convívios"), already the platform's term for the events feature.
  "megaNav.community.col.people.dating": "Dating",
  "megaNav.community.col.gather.events": "Eventos",
  "megaNav.community.col.organise.activismVolunteering":
    "Ativismo e voluntariado",
  "megaNav.community.col.organise.changeMakers": "Agentes de mudança",
  "megaNav.community.col.discover.head": "Descobrir",
  "megaNav.community.col.discover.businessDirectory":
    "Diretório de negócios locais",
  "megaNav.community.col.discover.housing": "Habitação",
  "megaNav.community.col.discover.partners": "Parcerias",
  "megaNav.community.col.gatheringsPlaces.head": "Eventos e lugares",

  // mobileNav.data.ts: sheet-only labels and subtitles.
  "mobileNav.label.studio": "Studio",
  "mobileNav.label.cinema": "Cinema",
  "mobileNav.subtitle.about": "Quem somos e como falar connosco",
  // mobileNav.data.ts: one-line description under each "More" sheet tile.
  "mobileNav.desc.members": "Encontra pessoas perto de ti",
  "mobileNav.desc.professionals": "Profissionais e serviços queer",
  "mobileNav.desc.forum": "Pergunta, partilha e conversa",
  "mobileNav.desc.events": "O que se passa esta semana",
  "mobileNav.desc.activism": "Causas que precisam de ajuda",
  "mobileNav.desc.businesses": "Espaços queer-friendly",
  "mobileNav.desc.housing": "Quartos e colegas de casa",
  "mobileNav.desc.resources": "Guias de saúde e direitos",
  "mobileNav.desc.magazine": "Ensaios e entrevistas",
  "mobileNav.desc.studio": "Música de artistas queer",
  "mobileNav.desc.cinema": "Cinema queer para ver",
  "mobileNav.desc.about": "A nossa missão e equipa",
  "mobileNav.desc.help": "Respostas às tuas dúvidas",
  "mobileNav.desc.contact": "Fala com a nossa equipa",

  // MegaNav — Resources
  "megaNav.resources.title": "Recursos",
  "megaNav.resources.subtitle": "Saúde, segurança, biblioteca",
  "megaNav.resources.feature.eyebrow": "Apoio",
  "megaNav.resources.feature.title": "Ajuda quando precisares.",
  "megaNav.resources.feature.body":
    "Saúde, segurança e direitos, mais uma biblioteca para aprenderes ao teu ritmo.",
  "megaNav.resources.feature.cta": "Abrir a biblioteca",
  "megaNav.resources.col.health.head": "Saúde e segurança",
  "megaNav.resources.col.health.mentalHealth": "Saúde mental",
  "megaNav.resources.col.health.sexualHealth": "Saúde sexual",
  "megaNav.resources.col.health.transHealthcare": "Cuidados de saúde trans",
  "megaNav.resources.col.health.wellbeingHub": "Centro de bem-estar",
  "megaNav.resources.col.safety.safetyGuide": "Guia de segurança",
  "megaNav.resources.col.learn.head": "Aprender e pertencer",
  "megaNav.resources.col.learn.resourceLibrary": "Biblioteca de recursos",
  "megaNav.resources.col.learn.guideIndex": "Todos os guias de A a Z",
  "megaNav.resources.col.learn.transNbHub": "Centro trans e não binário",
  "megaNav.resources.col.learn.comingOut": "Assumir-se",
  "megaNav.resources.col.learn.familyParenting": "Família e parentalidade",
  "megaNav.resources.col.learn.forCaregivers": "Para quem cuida",

  // MegaNav — Culture
  "megaNav.culture.title": "Cultura",
  "megaNav.culture.subtitle": "Ler, ver, criar",
  "megaNav.culture.feature.eyebrow": "A Revista",
  "megaNav.culture.feature.title": "Lê a nova edição.",
  "megaNav.culture.feature.body":
    "Ensaios, entrevistas, críticas e reportagens da comunidade, publicados no primeiro dia de cada mês.",
  "megaNav.culture.feature.cta": "Abrir a Edição 18",
  "megaNav.culture.col.magazine.head": "A Revista",
  "megaNav.culture.col.magazine.currentIssue": "Edição atual",
  "megaNav.culture.col.magazine.allIssues": "Todas as edições",
  "megaNav.culture.col.magazine.sections": "Explorar por secção",
  "megaNav.culture.col.magazine.writeForUs": "Escreve para nós",
  "megaNav.culture.col.screenSound.cinema": "Cinema · filmes queer",
  "megaNav.culture.col.makers.head": "Criação e cena",
  "megaNav.culture.col.makers.studio": "Studio · música queer",
  "megaNav.culture.col.makers.platforms": "Plataformas",
  "megaNav.culture.col.makers.readingGroups": "Clubes de leitura",
  "megaNav.culture.col.makers.lisbonScene": "Cena e rádio de Lisboa",

  // MegaNav — Work
  "megaNav.work.title": "Trabalho",
  "megaNav.work.subtitle": "Carreira e economia",
  "megaNav.work.feature.eyebrow": "O teu espaço de trabalho",
  "megaNav.work.feature.title": "O teu Trabalho, num só lugar.",
  "megaNav.work.feature.body":
    "Acompanha candidaturas, mentorias e apoios, e aparece no trabalho exatamente como és.",
  "megaNav.work.feature.cta": "Abrir o teu espaço de trabalho",
  "megaNav.work.col.career.head": "Carreira",
  "megaNav.work.col.career.yourWork": "O teu Trabalho",
  "megaNav.work.col.career.jobBoard": "Bolsa de emprego",
  "megaNav.work.col.career.mentorship": "Mentoria",
  "megaNav.work.col.career.employerReviews": "Avaliações de empresas",
  "megaNav.work.col.economy.head": "Economia",
  "megaNav.work.col.economy.skillsExchange": "Troca de competências",
  "megaNav.work.col.economy.solidarityPricing": "Preços solidários",
  "megaNav.work.col.economy.grants": "Financiamento e apoios",
  "megaNav.work.col.economy.howItWorks": "Como funciona a nossa economia",
  "megaNav.work.col.economy.offerSkill": "Oferecer uma competência",

  // MegaNav — About
  "megaNav.about.title": "Sobre",
  "megaNav.about.subtitle": "A plataforma e a parte legal",
  "megaNav.about.feature.eyebrow": "Sobre",
  "megaNav.about.feature.title": "O que é a QueerPulse.",
  "megaNav.about.feature.body":
    "A nossa missão, como nos governamos e as letras pequenas.",
  "megaNav.about.feature.cta": "Sobre a QueerPulse",
  "megaNav.about.col.mission.head": "Missão e governação",
  "megaNav.about.col.mission.aboutQueerPulse": "Sobre a QueerPulse",
  "megaNav.about.col.using.head": "Usar a QueerPulse",
  "megaNav.about.col.using.helpFaq": "Ajuda e perguntas frequentes",
  "megaNav.about.col.using.roadmap": "Roteiro",
  "megaNav.about.col.using.forOrganisations": "Para organizações",
  "megaNav.about.col.legal.head": "Legal e imprensa",
  "megaNav.about.col.legal.privacyPolicy": "Política de privacidade",
  "megaNav.about.col.legal.termsOfUse": "Termos de utilização",
  "megaNav.about.col.legal.dataRequest": "Pedir os teus dados",
  /** LG-01: a declaração de acessibilidade publicada em /policies/accessibility. */
  "megaNav.about.col.legal.accessibility": "Declaração de acessibilidade",
  "megaNav.about.col.legal.pressKit": "Kit de imprensa",
  "megaNav.about.col.legal.contact": "Contacto",

  // footer.data.ts
  "footerData.col.lisbonLife.head": "Vida em Lisboa",
  "footerData.col.lisbonLife.housingBoard": "Bolsa de habitação",
  "footerData.col.whoItsFor.head": "Para quem é",
  "footerData.col.whoItsFor.businesses": "Pequenos negócios",
  "footerData.col.whoItsFor.communities": "Comunidades",
  "footerData.col.whoItsFor.performers": "Artistas",
  "footerData.col.whoItsFor.practitioners": "Profissionais",
  "footerData.col.support.head": "Apoio",
  "footerData.col.support.therapistDirectory": "Diretório de terapeutas",
  "footerData.col.support.legalAid": "Apoio jurídico",
  "footerData.col.support.hateCrimeGuide": "Recursos sobre crimes de ódio",
  "footerData.col.support.reportSafety": "Denúncias e segurança",
  "footerData.col.members.guideLibrary": "Biblioteca de guias",
  "footerData.base.privacy": "Privacidade",
  "footerData.base.cookies": "Cookies",
  "footerData.base.guidelines": "Diretrizes da comunidade",
  "footerData.base.accessibility": "Acessibilidade",
  "footerData.base.security": "Segurança",
  "footerData.base.imprint": "Informação legal",

  // Shown as an error toast when a live intake-form submission
  // (grant/suggest-edit/sober-host/panel/incubator) fails to reach the backend.
  "intake.errorToast":
    "Não foi possível enviar agora. Tenta novamente daqui a instantes.",
  // A forma do intake.errorToast que diz a causa: este título, e a linha de
  // causeErrorKey(error) por baixo.
  "intake.errorTitle": "Não conseguimos enviar o teu formulário",

  // mediaRef.* — category labels for a `MediaReference.type`
  // (shared/media/mediaReferences.ts), read by both the My-uploads pane
  // and the admin media console to describe where an uploaded image is
  // in use.
  "mediaRef.profile-photo": "Foto de perfil",
  "mediaRef.showcase": "Destaque",
  "mediaRef.story-cover": "Capa de matéria",
  "mediaRef.event-photo": "Evento",
  "mediaRef.event-cover": "Evento",
  "mediaRef.group-avatar": "Grupo de conversa",
  "mediaRef.listing": "Estabelecimento",
  "mediaRef.listing-menu": "Menu do estabelecimento",
  "mediaRef.persona-avatar": "Persona",
  "mediaRef.persona-cover": "Persona",
  "mediaRef.persona-item": "Persona",
  "mediaRef.community-post": "Publicação da comunidade",
  "mediaRef.community-cover": "Comunidade",
  "mediaRef.community-avatar": "Comunidade",
  "mediaRef.card-crest": "Cartão de sócio",
  "mediaRef.card-background": "Cartão de sócio",
  "mediaRef.cinema-cover": "Título de cinema",
  "mediaRef.cinema-collection-cover": "Coleção do Cinema",
  "mediaRef.cinema-submission-poster": "Cartaz de uma submissão ao Cinema",
  "mediaRef.cinema-caption": "Ficheiro de legendas do Cinema",
  "mediaRef.studio-cover": "Capa de lançamento do Studio",
  "mediaRef.persona-post": "Novidade de persona",
  "mediaRef.quizshow-question": "Pergunta do jogo ao vivo",
  "mediaRef.quizshow-game-question": "Pergunta de um jogo do Pulse Live",
  "mediaRef.quizshow-template-question": "Pergunta de um modelo de quiz",
  "mediaRef.landlord": "Senhorio",
  "mediaRef.company-work": "Empresa",
  "mediaRef.housing": "Habitação",
  "mediaRef.magazine-author": "Pessoa autora",
  "mediaRef.changemaker": "Agente de mudança",
  "mediaRef.collection": "Coleção",
  "mediaRef.magazine-article": "Matéria da revista",
  "mediaRef.magazine-deck": "Deck da revista",
  "mediaRef.message-photo": "Conversa",
  "mediaRef.press-contact": "Contacto de imprensa",
  "mediaRef.sticker": "Sticker",
  "mediaRef.vj-clip": "Clip de VJ",
  "mediaRef.vj-thumbnail": "Pré-visualização de clip de VJ",
  "mediaRef.vj-preview": "Pré-visualização animada de clip de VJ",

  // calendar.* keys, for the shared APG-compliant Calendar/DatePicker
  // primitive (Calendar.tsx, CalendarCell.tsx, CalendarHeader.tsx,
  // DatePicker.tsx, RangeCalendar.tsx).
  "calendar.chooseDate": "Escolher data",
  "calendar.chooseTime": "Escolher hora",
  "calendar.chooseMonth": "Escolher mês",
  "calendar.chooseRange": "Escolher intervalo de datas",
  "calendar.prevMonth": "Mês anterior",
  "calendar.nextMonth": "Próximo mês",
  "calendar.prevYear": "Ano anterior",
  "calendar.nextYear": "Próximo ano",
  "calendar.today": "Hoje",
  "calendar.clear": "Limpar",
  "calendar.monthLabel": "Mês",
  "calendar.yearLabel": "Ano",
  "calendar.startDate": "Data de início",
  "calendar.endDate": "Data de fim",
  "calendar.segment.day": "Dia",
  "calendar.segment.month": "Mês",
  "calendar.segment.year": "Ano",
  "calendar.segment.hour": "Hora",
  "calendar.segment.minute": "Minuto",
  "calendar.segment.meridiem": "AM/PM",
  "calendar.state.today": "hoje",
  "calendar.state.selected": "selecionado",
  "calendar.state.unavailable": "indisponível",
  "calendar.preset.today": "Hoje",
  "calendar.preset.tomorrow": "Amanhã",
  "calendar.preset.nextWeek": "Próxima semana",
  // TimeOptionsList: a lista de horas clicável atrás do ícone de relógio.
  "calendar.timeOptions": "Horas",
  "calendar.durationHours": "{hours}h",
  "calendar.durationMinutes": "{minutes}min",
  "calendar.durationHoursMinutes": "{hours}h{minutes}",
  "calendar.durationFromStart": "+{duration}",
  // Uma duração que atravessa dias (`formatSpanDuration`), para um convívio que
  // dura um fim de semana inteiro. `{remainder}` já vem formatado pelos três
  // padrões acima.
  "calendar.durationDays_one": "{count} dia",
  "calendar.durationDays_other": "{count} dias",
  "calendar.durationDaysRemainder": "{days} e {remainder}",

  // reframe.*: controlo de pan/zoom para recorte (ImageReframer.tsx,
  // PhotoReframeModal.tsx, useImageReframerState.ts), mostrado quando alguém
  // reenquadra uma foto ao enviá-la.
  "reframe.title": "Reenquadrar foto",
  "reframe.save": "Guardar",
  "reframe.cancel": "Cancelar",
  "reframe.zoom": "Zoom",
  "reframe.reset": "Repor",
  "reframe.alt": "Foto para reenquadrar",
  "reframe.frame": "Área de reenquadramento",
  "reframe.ratio.group": "Proporção",
  "reframe.ratio.original": "Original",
  "reframe.ratio.square": "Quadrado",
  "reframe.ratio.native": "Forma da capa",
  "reframe.preview.group": "Como vai ficar",
  "reframe.hintTouch": "Arrasta para mover. Dois dedos para ampliar.",
  "reframe.hintPointer": "Arrasta para mover. Usa a roda para aproximar.",

  // upload.*: mostrado enquanto uma foto carrega (UploadWaitNote.tsx, o botão
  // Guardar do reenquadramento, os botões de origem da galeria e do seletor de
  // fotos). A preparação descodifica e reduz a foto no dispositivo antes de
  // enviar, por isso a percentagem fica em 0 durante um bocado.
  "upload.preparing": "A preparar a foto…",
  "upload.inProgress": "A carregar…",
  "upload.waitNote":
    "As fotos podem demorar até um minuto a carregar. Aguarda aqui, não precisas de as adicionar outra vez: cada uma aparece sozinha quando estiver pronta.",

  // announcement.*: faixa de aviso em todo o site, escrita por quem administra
  // (AnnouncementBanner.tsx), montada tanto no AppShell como no PageShell —
  // mostrada a todas as pessoas visitantes, com ou sem sessão iniciada (ADM-25).
  "announcement.dismiss": "Dispensar este aviso",

  // pt/shared.ts
  "adminNav.items.housingGroupListings": "Anúncios de grupo",
  "adminNav.items.landlords": "Senhorios",
  "adminNav.items.volunteerHours": "Horas de voluntariado",
  "adminNav.items.utilities": "Utilitários",
  "adminNav.items.stickerPacks": "Packs de stickers",
  "adminNav.items.vj": "VJ",
  "adminNav.items.quizTemplates": "Modelos de quiz",
  "adminNav.items.quizBadges": "Crachás de quiz",
  "adminNav.items.quizEvents": "Eventos com quiz",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-49 — PRD-49 - the quiet marker on a meganav / mobile drawer / sidebar link whose destination is not launched yet (Cinema, Studio in live mode). Rendered by NavBuildBadge INSIDE the link, so it also becomes the tail of the link's accessible name: 'Cinema Being built'. Keep it short, uppercase-safe and free of any timing promise: it says the thing is under construction, never that it arrives soon or on a date.
  "megaNav.beingBuilt": "Em construção",

  // ── Add to calendar (shared/components/calendar/AddToCalendarSheet) ──────
  // Moved out of the `myevents` namespace when the picker became shared — see
  // the EN catalog's note (PRD-189).
  "addToCalendar.title": "Adicionar ao calendário",
  "addToCalendar.google": "Google Calendar",
  "addToCalendar.outlook": "Outlook",
  "addToCalendar.yahoo": "Yahoo Calendar",
  "addToCalendar.apple": "Calendário da Apple",
  "addToCalendar.ics":
    "A usar outra aplicação de calendário? Descarrega o ficheiro (.ics)",
  "addToCalendar.toastGoogle": "Aberto no Google Calendar",
  "addToCalendar.toastOutlook": "Aberto no Outlook",
  "addToCalendar.toastYahoo": "Aberto no Yahoo Calendar",
  "addToCalendar.toastApple":
    "Descarregado. Abre-o para adicionar ao Calendário da Apple",
  "addToCalendar.toastIcs":
    "Descarregado. Abre-o na tua aplicação de calendário",

  "richText.toolbarAria": "Formatação de texto",
  "richText.emphasis": "Ênfase",
  "richText.strong": "Negrito",
  "richText.link": "Hiperligação",
  "richText.linkFieldLabel": "Endereço da hiperligação",
  "richText.linkPlaceholder": "https://exemplo.com",
  "richText.linkApply": "Adicionar hiperligação",
  "richText.linkCancel": "Cancelar hiperligação",
  "richText.linkInvalid":
    "Usa um endereço completo, como https://exemplo.com, ou um email, como mailto:ola@exemplo.com.",
  "richText.slashMenuAria": "Inserir um bloco",

  // ── Gravação automática dos rascunhos (src/features/creatorDrafts) ──
  "creatorDraft.status.saving": "A guardar",
  "creatorDraft.status.savedJustNow": "Guardado agora mesmo",
  "creatorDraft.status.savedMinutes_one": "Guardado há {count} min",
  "creatorDraft.status.savedMinutes_other": "Guardado há {count} min",
  "creatorDraft.status.savedHours_one": "Guardado há {count} h",
  "creatorDraft.status.savedHours_other": "Guardado há {count} h",
  "creatorDraft.status.savedDays_one": "Guardado há {count} dia",
  "creatorDraft.status.savedDays_other": "Guardado há {count} dias",
  "creatorDraft.status.retrying": "Por guardar, a tentar outra vez",
  "creatorDraft.status.tooLarge":
    "Este rascunho é demasiado longo para guardar. Experimenta encurtá-lo",
  "creatorDraft.status.notSaved": "Por guardar",
  "creatorDraft.status.conflict": "Em pausa até escolheres",
  "creatorDraft.conflict.title": "Este rascunho foi guardado noutro sítio",
  "creatorDraft.conflict.body":
    "Outro separador ou dispositivo guardou uma versão mais recente. Escolhe a que queres manter. O que escreveste aqui fica até escolheres",
  "creatorDraft.conflict.loadNewer": "Carregar o rascunho mais recente",
  "creatorDraft.conflict.keepThisVersion": "Manter esta versão",
  "creatorDraft.conflict.loadFailed":
    "Não conseguimos carregar o rascunho mais recente. Tenta outra vez ou mantém esta versão",
  "creatorDraft.conflict.goneTitle": "Este rascunho foi fechado noutro sítio",
  "creatorDraft.conflict.goneBody":
    "Outro separador ou dispositivo publicou-o ou descartou-o, ou expirou. O que escreveste aqui fica, e Manter esta versão guarda-o outra vez",

  // Messaging inbox and entry points (scan section 5, 2026-09-15)
  "tabs.labelWithCount": "{label}, {count}",
  "pullToRefresh.failed":
    "A atualização falhou. Tenta outra vez daqui a um momento.",
  "studioShare.track": "Faixa do Studio",
  "studioShare.release": "Lançamento do Studio",
  "studioShare.playlist": "Playlist do Studio",
  "studioShare.lyric": "Letra do Studio",
  "studioShare.milestone": "Marco do Studio",
  "studioShare.preview": "Pré-visualização do Studio",
  "studioShare.unavailable": "Indisponível",
  "apiError.quizshowAdultsRounds":
    "O jogo ao vivo deste evento tem rondas para adultos. Muda a etiqueta delas no separador Jogo ao vivo e depois desliga o 18+",
  "apiError.musicEvent.notFound":
    "Este evento não é organizado pelo QueerPulse",
  "apiError.musicEvent.familyLocked":
    "Um evento de música do QueerPulse fica em Música",
  "apiError.musicEvent.communityUnavailable":
    "Um evento de música do QueerPulse não pode ser só para uma comunidade",
  "apiError.musicEvent.performerNotStudioArtist":
    "Só podes marcar artistas do Studio",
  "apiError.musicEvent.cohostIsYou":
    "Geres este evento pelo QueerPulse, por isso não podes ser também pessoa coanfitriã",
  "apiError.musicEvent.cohostHoldsGrant":
    "A equipa não pode coorganizar um evento de música do QueerPulse. Esta pessoa tem o papel de gestão e produção de música",
  "apiError.musicEvent.cohostIsStaffTier":
    "A equipa não pode coorganizar um evento de música do QueerPulse. Moderação e administração ficam fora da lista de pessoas coanfitriãs",
  "apiError.musicEvent.cohostNotActive":
    "As pessoas coanfitriãs têm de ter conta ativa, e esta conta não está ativa",
  "apiError.musicEvent.memberNotFound":
    "Nenhuma pessoa tem este endereço de perfil",
  "apiError.musicEvent.inviteRequestNotFound":
    "Este pedido de convite não é deste evento",

  // ── CodeInput (shared/components/ui) ──
  "codeInput.digit": "Dígito {index} de {total}",

  // ── Step-up toast (features/settings/api/useReauthToken.ts) ──
  reauthUnavailable:
    "Não conseguimos confirmar que és tu neste momento: os códigos de entrada estão desligados. Escreve-nos e a nossa equipa ajuda-te.",
  reauthStatusPending:
    "Ainda estamos a ver como confirmar que és tu. Tenta outra vez daqui a pouco.",
  "filterPage.filtersCta": "Filtros",
  "filterPage.hideFiltersCta": "Ocultar filtros",
  "filterPage.clearAllCta": "Limpar todos os filtros",
  "filterPage.appliedCount_one": "{count} aplicado",
  "filterPage.appliedCount_other": "{count} aplicados",
  "filterPage.removeChipLabel": "Remover {label}",
  "apiError.uploadDailyQuotaReached":
    "Já carregaste tudo o que a tua conta permite hoje. Tenta outra vez amanhã.",
  "apiError.uploadHasLocationData":
    "Esta foto ainda guarda o local onde foi tirada. Escolhe-a outra vez e a app remove o local antes de a carregar. Se voltares a ver isto, recarrega primeiro a página.",
  "apiError.uploadContentMismatch":
    "Este ficheiro não é do tipo que diz ser. Escolhe o ficheiro outra vez.",
  "apiError.uploadNotFound":
    "O teu carregamento não terminou. Escolhe o ficheiro outra vez.",
  "apiError.uploadCheckUnavailable":
    "Não conseguimos verificar o teu carregamento agora. Tenta outra vez daqui a pouco.",
  "apiError.uploadKeyNotConfirmable":
    "Este carregamento não pode ser verificado. Escolhe o ficheiro outra vez.",
  "apiError.uploadTooManyReferences":
    "Esta gravação inclui demasiadas fotos de uma vez. Tira algumas e tenta outra vez.",
  "apiError.uploadNotPublicPhoto":
    "Esse ficheiro veio de uma conversa, de um evento ou de um menu, por isso não pode ser mostrado publicamente. Carrega a foto outra vez ou escolhe outra.",
  "apiError.uploadNotYours":
    "Essa foto foi carregada por outra pessoa. Carrega-a a partir do teu dispositivo e guarda outra vez.",
  "apiError.bodyUnsupportedEncoding":
    "A tua app enviou isto num formato comprimido que não conseguimos abrir. Atualiza a app ou experimenta outro browser",
  "apiError.bodyUnsupportedCharset":
    "A tua app enviou isto numa codificação de texto que não conseguimos ler. Atualiza a app ou experimenta outro browser",
  "apiError.bodyAborted":
    "A ligação caiu durante o envio. Verifica a tua ligação e tenta outra vez",
  "apiError.bodySizeMismatch":
    "Parte do que enviaste perdeu-se pelo caminho. Tenta outra vez",
  "apiError.bodyMalformed":
    "O que enviaste chegou baralhado e não conseguimos ler. Recarrega a página e tenta outra vez",
  "apiError.bodyNestedTooDeep":
    "Este formulário tem mais níveis de detalhe do que aceitamos. Simplifica-o e tenta outra vez",
  "apiError.bodyTooManyParameters":
    "Este formulário tem mais campos do que aceitamos. Tira alguns e tenta outra vez",
  "apiError.bodyDecompressionFailed":
    "O que enviaste chegou corrompido. Tenta outra vez",
  "apiError.bodyRejected":
    "Não conseguimos ler o que enviaste. Recarrega a página e tenta outra vez",
  "apiError.idInvalid":
    "Este link aponta para algo com um id inválido. Verifica o link ou volta atrás e abre-o outra vez",
  "apiError.inputFormatInvalid":
    "Um dos valores que enviaste não está num formato que aceitamos. Verifica o que escreveste e tenta outra vez",
  "consent.storage.sharedDeviceSafety.purpose":
    "Que membro entrou por último neste dispositivo, para que a próxima pessoa nunca herde os seus rascunhos ou pesquisas, e uma nota para apagar as mensagens guardadas no próximo arranque depois de uma saída rápida.",

  // Pré-visualização da imagem para story (src/shared/storyShare), nos
  // eventos e no Studio.
  "storyShare.close": "Fechar",
  "storyShare.share": "Partilhar",
  "storyShare.download": "Descarregar",
  "storyShare.downloaded": "Imagem para story descarregada",
  "storyShare.shareFailed":
    "Não deu para partilhar. Podes descarregar a imagem na mesma.",
  // Cinema v1: console
  "adminNav.items.cinema": "Cinema",
  // Cinema follow-ups: shared film label
  "cinemaShare.film": "Filme do Cinema",
};
