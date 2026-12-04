import type { Catalog } from "../../types";

/**
 * Comunidades — pt-PT inclusivo. Mesmas chaves que `en/communities.ts`.
 *
 * Notas de tradução:
 * - "Members" → *pessoas*, nunca *Membros* (masculino por omissão, genderiza
 *   toda a comunidade). Ver `docs/i18n/glossary-pt.md`.
 * - "Owner" → *responsável* (substantivo invariável em género); "Mod"/"Co-
 *   steward" mantêm-se como termos curtos e neutros ("Mod", "Corresponsável").
 * - "Founder" (pessoa que acaba de fundar uma comunidade) → *pessoa fundadora*
 *   (reformulação neutra, prioridade 1 da lista de inclusão).
 * - Registo `tu`, caloroso, nunca `você`.
 * - Nomes próprios (QueerPulse) e as marcas de secção ficam iguais.
 * - Nomes de comunidades, descrições, publicações e biografias fictícias em
 *   `communityDetails.data.tsx` / `livingCommunities.data.ts` NÃO são
 *   traduzidos — em modo live vêm da API como texto de quem os escreveu.
 */
export const communities: Catalog = {
  // ── Metadados por rota (PageMeta: separador do browser + partilha) ────────
  "seo.hub.title": "Comunidades · QueerPulse",
  "seo.hub.description":
    "Descobre os coletivos, grupos e círculos de apoio que se reúnem na comunidade queer de Lisboa e encontra aquele que vais sentir como teu.",
  "seo.start.title": "Criar uma comunidade · QueerPulse",
  "seo.start.description":
    "Funda uma comunidade na QueerPulse: diz para que serve, decide para quem é, define os valores partilhados e abre a porta.",
  "seo.detail.title": "{name} · QueerPulse",
  "seo.detail.imageAlt": "Imagem de capa da comunidade {name}",
  "seo.post.title": "Uma publicação em {name} · QueerPulse",

  // ── Page shell (CommunitiesHubPage + header + membership control) ──────────
  "hubShell.eyebrow": "Comunidades",
  "hubShell.title": "Comunidades e",
  "hubShell.titleEm": "coletivos",
  "hubShell.subtitle":
    "Conhece as comunidades que já estão a juntar pessoas por Lisboa fora. Encontra uma onde te apeteça entrar, ou começa a tua própria.",
  "hubShell.spotlight.label": "Comunidade em destaque",
  "yourBand.heading_one": "A tua comunidade",
  "yourBand.heading_other": "As tuas {count} comunidades",
  "yourBand.showOnly": "Mostrar só as minhas",
  "yourBand.strip.next": "Mostrar mais comunidades",
  "yourBand.strip.previous": "Mostrar comunidades anteriores",
  "membership.label": "Mostrar comunidades",
  "membership.option.all": "Todas",
  "membership.option.joined": "As minhas",
  "membership.option.notJoined": "Outras",

  // ── Categorias de comunidade partilhadas ──────────────────────────────────
  "category.all": "Todas as comunidades",
  "category.social": "Social",
  "category.arts": "Artes",
  "category.activism": "Ativismo",
  "category.support": "Apoio",
  "category.sports": "Desporto",
  "category.professional": "Profissional",
  "category.private": "Privada",
  "category.transNb": "Trans e NB",
  "category.elders": "Séniores 50+",
  "category.youth": "Jovens 18–25",
  "category.queerPoc": "Queer POC",
  "category.accessCare": "Acessibilidade e cuidado",

  // ── Diretório (CommunitiesFilterLayout + CommunitiesGrid) ─────────────────
  "discover.search.placeholder": "Pesquisa comunidades por nome ou tema",
  "discover.search.ariaLabel": "Pesquisar comunidades",
  "discover.sort.label": "Ordenar por",
  "discover.sort.newest": "Mais recentes",
  "discover.sort.name": "Nome",
  "discover.empty.none.title": "Ainda sem comunidades",
  "discover.empty.none.description":
    "O diretório ainda está a dar os primeiros passos. Sê das primeiras pessoas a juntar a tua gente. Começa uma comunidade e o resto segue-se.",
  "discover.empty.none.cta": "Começar uma comunidade",
  "discover.empty.allJoined.title": "Já fazes parte de todas as comunidades",
  "discover.empty.allJoined.description":
    "Não sobra nenhuma comunidade do diretório para entrares. Começa uma tua e junta a tua gente.",
  "discover.empty.allJoined.cta": "Mostrar todas as comunidades",
  "discover.empty.joined.description":
    "Esta lista mostra as comunidades a que te juntas. Os espaços onde estás vivem na página da comunidade a que pertencem.",
  "discover.empty.joined.title":
    "Ainda não aparece aqui nenhuma das tuas comunidades",
  "discover.directoryHeading": "Diretório de comunidades",
  "discover.empty.search.title": "Nada corresponde à tua pesquisa",
  "discover.empty.search.description":
    "Tenta outra palavra, ou limpa a pesquisa para veres todo o diretório.",
  "discover.empty.search.cta": "Limpar pesquisa",
  "discover.empty.filtered.title": "Nada corresponde aos teus filtros",
  "discover.empty.filtered.description":
    "Ainda não há comunidades nesta categoria. Volta a todas as comunidades para veres tudo por Lisboa.",
  "discover.empty.filtered.cta": "Limpar filtros",
  "discover.loadingMore": "A carregar…",
  "discover.loadMoreCta": "Carregar mais comunidades",
  // Band headings inside the "Refine" drawer, over the chips and toggles they
  // name.
  "discover.filter.categoryLabel": "Categoria",
  "discover.toggle.groupLabel": "Filtros rápidos",
  "discover.toggle.openOnly": "Abertas a todas as pessoas",
  "discover.toggle.busyOnly": "Com atividade esta semana",
  // The pills carry a live availability count. The badge is
  // aria-hidden, so this is the whole accessible name.
  "discover.toggle.withCount_one": "{label}, {count} comunidade",
  "discover.toggle.withCount_other": "{label}, {count} comunidades",
  "discover.sort.active": "Mais ativas",
  "discover.sort.chip": "Ordenado por {label}",
  "discover.resline.count_one": "{count} comunidade",
  "discover.resline.count_other": "{count} comunidades",
  "discover.filtersSheetLabel": "Filtrar comunidades",
  "discover.showResultsCta_one": "Ver {count} comunidade",
  "discover.showResultsCta_other": "Ver {count} comunidades",
  "discover.outro.title": "Não encontraste o <em>espaço</em> certo?",
  "discover.outro.body":
    "Cada comunidade daqui existe porque alguém decidiu dar o primeiro passo. Se não encontras o que procuras, se calhar está na hora de a criares tu.",
  "discover.outro.body2":
    "Não precisas de uma grande ideia nem de uma multidão atrás de ti. Começa com um punhado de pessoas e vê no que dá.",
  "discover.outro.cta": "Começar uma comunidade",
  "discover.featured.gatheringFlag": "Evento esta semana",
  "discover.featured.next": "A seguir:",
  "discover.featured.youreIn": "Já fazes parte",
  "discover.featured.openCta": "Abrir comunidade",

  // ── Faixa "Sugestões para ti" (SuggestedCommunitiesSection) ───────────────
  "discover.suggested.heading": "Sugestões para ti",
  "discover.suggested.subtitle":
    "Comunidades onde já estão pessoas com quem tens conexão.",
  "discover.browse.heading": "Mais comunidades",

  // ── Cartão de comunidade / textos do botão de entrada ─────────────────────
  "card.join.public": "Junta-te",
  "card.join.invite": "Junta-te com convite",
  "card.join.request": "Pedir para entrar",
  "card.joined": "Já fazes parte",
  "card.youreIn": "Já entraste",
  "card.enterQuietly": "Entra em silêncio",
  "card.stats.active_one": "{count} pessoa ativa esta semana",
  "card.stats.active_other": "{count} pessoas ativas esta semana",

  // ── As tuas comunidades + digest + feed + sidebar ──────────────────────────
  "hub.startCta": "Começar uma comunidade",
  "hub.digest.label": "Esta semana, sem alarido",
  "hub.digest.note":
    "Sem notificações a mais: só a semana das tuas comunidades num relance.",
  "hub.digest.posts": "novas publicações",
  "hub.digest.active": "pessoas ativas",
  "hub.digest.events": "eventos a caminho",
  "hub.digest.joined": "pessoas juntaram-se",
  // PRD-144. Ver o comentario na versao EN.
  "hub.todos.reportsIn_one": "{count} denúncia aberta em {name}",
  "hub.todos.reportsIn_other": "{count} denúncias abertas em {name}",
  "hub.todos.requestsIn_one": "{count} pedido à espera em {name}",
  "hub.todos.requestsIn_other": "{count} pedidos à espera em {name}",
  "hub.todos.label": "Precisa da tua atenção",
  "hub.todos.requests_one": "{count} pedido",
  "hub.todos.requests_other": "{count} pedidos",
  "hub.todos.reports_one": "{count} denúncia",
  "hub.todos.reports_other": "{count} denúncias",
  "hub.todos.error.offline":
    "Não deu para carregar as tuas tarefas: estás offline.",
  "hub.todos.error.network":
    "Não deu para carregar as tuas tarefas: a ligação ao QueerPulse caiu.",
  "hub.todos.error.session":
    "Não deu para carregar as tuas tarefas: a tua sessão terminou. Volta a entrar para as veres.",
  "hub.todos.error.server":
    "Não deu para carregar as tuas tarefas: o nosso servidor teve um problema.",
  "hub.todos.error.status":
    "Não deu para carregar as tuas tarefas: o servidor respondeu com o erro {status}.",
  "hub.todos.error.reason": "Não deu para carregar as tuas tarefas: {reason}.",
  "hub.pulse.label": "O teu pulso",
  "hub.pulse.empty.title": "Tudo calmo por agora",
  "hub.pulse.empty.description":
    "Quando as tuas comunidades publicarem algo, aparece aqui.",
  // PRD-144. The LIVE sidebar row. `GET /me/communities/digest` counts gatherings
  // without naming them, so the live row says how many are ahead and links in,
  // where the demo row shows a dated title.
  // PRD-140. Ver o comentario na versao EN.
  "hub.invitesLink_one": "{count} convite à espera",
  "hub.invitesLink_other": "{count} convites à espera",
  "hub.sidebar.upcomingCount_one": "{count} evento a caminho",
  "hub.sidebar.upcomingCount_other": "{count} eventos a caminho",
  "hub.sidebar.upcoming": "Em breve nas tuas comunidades",
  "hub.sidebar.ariaLabel": "Próximos eventos",
  "hub.pulseCard.announcement": "Anúncio",
  "hub.pulseCard.open": "Abrir",

  // ── Pequenos elementos partilhados (tempo relativo, "agora mesmo") ───────
  "common.timeAgo": "há {time}",
  "common.justNow": "agora mesmo",
  "common.unknownTime": "há algum tempo",
  "common.someMember": "Alguém da comunidade",
  "common.error": "Algo correu mal. Tenta de novo daqui a um instante.",
  "common.loading": "A carregar…",
  "common.attachImageAria": "Anexar uma imagem",
  "common.removeImageAria": "Remover esta imagem",
  "common.imageUploadError":
    "Não foi possível carregar essa imagem. Experimenta outra.",
  "common.pinnedToast": "Publicação fixada no topo.",
  "common.unpinnedToast": "A publicação deixou de estar fixada.",

  // ── Porque falhou uma escrita na comunidade (communityErrors.ts) ──────────
  // Sem ligação, sessão terminada, restrição, conta inativa, limite de pedidos
  // e falhas do servidor vêm de shared:apiError.*; estas são as causas que
  // precisam do contexto da comunidade.
  "error.membersOnly":
    "Esta comunidade só mostra o conteúdo a quem faz parte dela. Pede para entrar e tenta outra vez.",
  "error.frozen":
    "Esta comunidade está em pausa enquanto a moderação analisa denúncias recentes, por isso não aceita novas publicações, respostas nem pessoas. Reabre quando a análise terminar.",
  "error.banned":
    "O teu acesso a esta comunidade está bloqueado, por isso não podes fazer isso aqui.",
  "error.reapplyTooSoon":
    "Esta comunidade pediu-te que esperasses antes de voltares a candidatar-te. Tenta de novo quando a espera terminar.",
  "error.requestPending":
    "O teu pedido para entrar já está com a moderação. Vais ter resposta, por isso não precisas de enviar mais nada.",
  "error.requestResolved":
    "A moderação já respondeu a esse pedido. Atualiza a página para ver o ponto da situação.",
  "error.parentRequired":
    "Junta-te primeiro à comunidade principal e depois podes juntar-te a este espaço.",
  "error.rulesChanged":
    "As regras da casa mudaram enquanto lias. Lê a nova versão, aceita-a e tenta outra vez.",
  "error.spaceTierTooOpen":
    "Um espaço não pode ser mais aberto do que a comunidade principal. Escolhe o mesmo nível de acesso da comunidade principal ou um mais restrito.",
  "error.archived":
    "Esta comunidade está arquivada, por isso só pode ser lida e não pode ser alterada.",
  "error.parentPaused":
    "Este espaço está em pausa porque a comunidade principal está em pausa. Pode reabrir quando a principal reabrir.",
  "error.frozenByModeration":
    "A moderação congelou esta comunidade, por isso só pode reabrir quando as denúncias em aberto estiverem resolvidas.",
  "error.notOnRoster":
    "Só as pessoas da lista desta comunidade podem fazer isso. Junta-te primeiro e tenta outra vez.",
  "error.alreadyMember":
    "Já fazes parte desta comunidade. Atualiza a página para a veres.",
  "error.ownerCannotLeave":
    "A pessoa responsável não pode sair nem ser removida. Oferece primeiro a gestão a outra pessoa da comunidade.",
  "error.ownerRoleFixed":
    "O papel da pessoa responsável não pode ser alterado. Se queres que outra pessoa lidere, oferece-lhe primeiro a gestão.",
  "error.ownRoleFixed":
    "Não podes alterar o teu próprio papel aqui. Pede à pessoa responsável ou à moderação.",
  "error.houseAccountOwner":
    "A gestão não pode passar para a conta da própria QueerPulse. Escolhe uma pessoa da comunidade.",
  "error.cannotBeListed":
    "Uma comunidade só pode aparecer na lista pública quando o nível de acesso é público ou por pedido, e um espaço não pode aparecer de todo. Muda o nível de acesso ou deixa-a fora da lista.",
  "error.needsHigherRole":
    "O teu papel aqui não chega para essa alteração. A pessoa responsável ou quem é cotitular pode fazê-la por ti.",
  "error.ownerOnly":
    "Só a pessoa responsável por esta comunidade pode fazer isso. Pede-lhe que o faça ou que te ofereça a gestão.",
  "error.needsStaffRole":
    "Só a pessoa responsável, quem é cotitular e a moderação desta comunidade podem fazer isso, e o teu papel pode ter mudado desde que abriste esta página. Atualiza para confirmar.",
  "error.announcementStaffOnly":
    "Só a pessoa responsável, quem é cotitular e a moderação podem publicar um anúncio. Partilha-o como publicação normal.",
  "error.communityGone":
    "Esta comunidade já não está disponível. Pode ter sido arquivada ou removida.",
  "error.postGone":
    "Essa publicação ou resposta já não existe, por isso não há nada para alterar. Atualiza para ver o que lá está agora.",
  "error.memberGone":
    "Essa pessoa já não está na lista. Atualiza para ver a lista atual.",
  "error.inviteGone":
    "Esse convite já não existe. Pode ter sido retirado. Atualiza para ver os teus convites atuais.",
  "error.inviteAnswered":
    "Esse convite já foi respondido. Atualiza a página para ver o ponto da situação.",
  "error.offerAnswered":
    "Essa oferta já foi respondida. Atualiza a página para ver o ponto da situação.",
  "error.needsVouch":
    "Esta comunidade precisa de um voto de confiança de alguém que já faça parte dela antes de poder admitir esta pessoa.",
  "error.banGone":
    "Essa pessoa já não está barrada. Atualiza para ver a lista atual.",
  "error.banRuleStale":
    "Essa regra já não faz parte das regras desta comunidade. Escolhe uma da lista atual e tenta outra vez.",
  "error.shelfFull":
    "A estante de recursos está cheia. Remove uma entrada antes de adicionares outra.",
  "error.ownerReviewDaily":
    "Só podes enviar um pedido de verificação à equipa por dia e hoje já enviaste um. Tenta outra vez amanhã.",
  "error.ownerReviewOpen":
    "Esta comunidade já tem um pedido de verificação à equipa em aberto, por isso não precisas de enviar outro.",
  "error.setupChecklistSpaces":
    "Os espaços não têm lista de preparação, por isso não há nada para dispensar aqui.",
  "error.noProfile":
    "Não conseguimos saber qual é a tua entrada na lista porque o teu perfil ainda não carregou. Atualiza a página e tenta outra vez.",
  "error.reportsStaffOnly":
    "Só a pessoa responsável, quem é cotitular e a moderação desta comunidade podem ver as denúncias dela, e o teu papel pode ter mudado desde que abriste esta página. Atualiza para confirmar.",
  "error.pinStaffOnly":
    "Só a pessoa responsável, quem é cotitular e a moderação desta comunidade podem fixar uma publicação. Pede a uma dessas pessoas que a fixe.",
  "error.restoreStaffOnly":
    "Foi a moderação que removeu isto, por isso só a pessoa responsável, quem é cotitular e a moderação desta comunidade o podem restaurar. Pede a uma dessas pessoas.",
  "error.authorOrStaffOnly":
    "Só quem escreveu isto, a pessoa responsável, quem é cotitular e a moderação desta comunidade podem fazer isso, e o teu papel pode ter mudado desde que abriste esta página. Atualiza para confirmar.",
  "error.spaceRequestOwnerLevel":
    "Só a pessoa responsável por esta comunidade ou quem é cotitular pode pedir espaços. Pede a uma dessas pessoas que envie o pedido.",
  "error.takenDown":
    "A equipa de moderação da QueerPulse removeu esta comunidade. Enquanto estiver removida, ninguém pode agir em nome dela, nem a pessoa responsável nem a moderação.",
  "error.frozenNoApprovals":
    "Esta comunidade está em pausa, por isso ninguém novo pode entrar até reabrir. O pedido fica à espera para o aprovares nessa altura, e podes recusá-lo já.",
  "error.coOwnerAlreadyStaff":
    "Essa pessoa é cotitular e já faz parte da equipa, por isso não pode ser nomeada para a moderação aqui.",
  "error.coOwnerNotModerator":
    "Essa pessoa é cotitular e tem o seu próprio lugar na equipa, por isso não pode ser retirada da moderação aqui.",
  "error.moderatorSelfAppoint":
    "Não te podes nomear para a moderação. Tem de ser outra pessoa a fazê-lo, para que cada nomeação tenha sempre uma segunda pessoa por trás.",
  "error.ownerAlreadyModerator":
    "Quem escolheste é a pessoa responsável e já faz parte da moderação, por isso não há nada a acrescentar.",
  "error.ownerStaysModerator":
    "A pessoa responsável não pode ser retirada da moderação. Se outra pessoa deve liderar, passa-lhe primeiro a gestão.",
  "error.memberNotModerator":
    "Essa pessoa não faz parte da moderação, por isso não há papel de moderação para retirar. Atualiza para ver a lista atual.",
  "error.supportOfferWaiting":
    "Já há aqui uma oferta de apoio à espera de resposta. Espera por essa resposta antes de enviares outra.",

  // Book clubs as their own type (kind labels, reason codes, start form, nudge)
  "kind.bookClub": "Clube de leitura",
  "kind.community": "Comunidade",
  "kind.bookClubOption": "{name} · Clube de leitura",
  "error.bookClubNowReadingRequired":
    "Adiciona o livro que o teu clube está a ler",
  "error.bookClubNoSpaces": "Os clubes de leitura não podem ter espaços",
  "error.communityKindInvalid": "Esse tipo de lista não existe",
  "error.bookClubCannotBeFeatured":
    "Os clubes de leitura não podem ser destacados na página das comunidades",
  "start.bookClubNudge":
    "Vais começar um clube de leitura? <link>Usa o formulário dos clubes de leitura</link>",
  "bookClub.start.seo.title": "Começar um clube de leitura · QueerPulse",
  "bookClub.start.seo.description":
    "Dá nome ao teu clube de leitura, escolhe o primeiro livro e abre-o a quem quer ler contigo na QueerPulse.",
  "bookClub.start.back": "Todos os clubes de leitura",
  "bookClub.start.title": "Começar um clube de leitura",
  "bookClub.start.lead":
    "Abre assim que enviares isto. Podes mudar tudo mais tarde.",
  "bookClub.start.field.name": "Nome do clube de leitura",
  "bookClub.start.field.namePlaceholder": "ex.: Leitoras Sáficas de Domingo",
  "bookClub.start.field.book": "Primeiro livro",
  "bookClub.start.field.bookPlaceholder": "ex.: O Quarto de Giovanni",
  "bookClub.start.field.bookHint":
    "Quem faz parte vê isto como o livro que o clube está a ler agora.",
  "bookClub.start.field.format": "Onde se encontram",
  "bookClub.start.format.irl": "Presencial",
  "bookClub.start.format.online": "Online",
  "bookClub.start.format.either": "Ambos",
  "bookClub.start.field.city": "Cidade",
  "bookClub.start.field.access": "Quem pode entrar",
  "bookClub.start.access.public": "Qualquer pessoa, de imediato",
  "bookClub.start.access.request": "Quem pedir, depois de aceitares",
  "bookClub.start.access.invite": "Só quem convidares",
  "bookClub.start.access.private": "Só quem convidares, escondido do diretório",
  "bookClub.start.more": "Adicionar uma capa ou um endereço",
  "bookClub.start.field.cover": "Imagem de capa",
  "bookClub.start.field.handle": "Endereço",
  "bookClub.start.field.handleHint":
    "Deixa vazio e criamos um a partir do nome.",
  "bookClub.start.handleTaken":
    "Esse endereço já está ocupado. Experimenta outro.",
  "bookClub.start.missing.name": "Dá um nome ao teu clube de leitura",
  "bookClub.start.submit": "Começar o clube de leitura",
  "bookClub.start.submitting": "A começar o teu clube de leitura…",
  "bookClub.start.createdToast":
    "{name} está aberto. Diz olá a quem chegar primeiro.",
  "bookClub.start.draftRestored": "Guardámos o que escreveste da última vez.",
  "bookClub.start.clearDraft": "Limpar o formulário",
  "bookClub.start.default.startingWith":
    "Um clube de leitura, a começar por {book}.",
  "bookClub.start.default.whoFor":
    "Pessoas que querem ler em conjunto, a começar por {book}.",

  // Book club variants (communityKindCopy.ts picks these on a book club)
  "bookClub.seo.detail.imageAlt": "Imagem de capa do clube de leitura {name}",
  "bookClub.common.someMember": "Alguém do clube de leitura",
  "bookClub.error.membersOnly":
    "Este clube de leitura só mostra o conteúdo a quem faz parte dele. Pede para entrar e tenta outra vez.",
  "bookClub.error.frozen":
    "Este clube de leitura está em pausa enquanto a moderação analisa denúncias recentes, por isso não aceita novas publicações, respostas nem pessoas. Reabre quando a análise terminar.",
  "bookClub.error.banned":
    "O teu acesso a este clube de leitura está bloqueado, por isso não podes fazer isso aqui.",
  "bookClub.error.reapplyTooSoon":
    "Este clube de leitura pediu-te que esperasses antes de voltares a candidatar-te. Tenta de novo quando a espera terminar.",
  "bookClub.error.archived":
    "Este clube de leitura está arquivado, por isso só pode ser lido e não pode ser alterado.",
  "bookClub.error.frozenByModeration":
    "A moderação congelou este clube de leitura, por isso só pode reabrir quando as denúncias em aberto estiverem resolvidas.",
  "bookClub.error.notOnRoster":
    "Só as pessoas da lista deste clube de leitura podem fazer isso. Junta-te primeiro e tenta outra vez.",
  "bookClub.error.alreadyMember":
    "Já fazes parte deste clube de leitura. Atualiza a página para o veres.",
  "bookClub.error.ownerCannotLeave":
    "A pessoa responsável não pode sair nem ser removida. Oferece primeiro a gestão a outra pessoa do clube de leitura.",
  "bookClub.error.houseAccountOwner":
    "A gestão não pode passar para a conta da própria QueerPulse. Escolhe uma pessoa do clube de leitura.",
  "bookClub.error.cannotBeListed":
    "Um clube de leitura só pode aparecer na lista pública quando o nível de acesso é público ou por pedido. Muda o nível de acesso ou deixa-o fora da lista.",
  "bookClub.error.ownerOnly":
    "Só a pessoa responsável por este clube de leitura pode fazer isso. Pede-lhe que o faça ou que te ofereça a gestão.",
  "bookClub.error.needsStaffRole":
    "Só a pessoa responsável, quem é cotitular e a moderação deste clube de leitura podem fazer isso, e o teu papel pode ter mudado desde que abriste esta página. Atualiza para confirmar.",
  "bookClub.error.communityGone":
    "Este clube de leitura já não está disponível. Pode ter sido arquivado ou removido.",
  "bookClub.error.needsVouch":
    "Este clube de leitura precisa de um voto de confiança de alguém que já faça parte dele antes de poder admitir esta pessoa.",
  "bookClub.error.banRuleStale":
    "Essa regra já não faz parte das regras deste clube de leitura. Escolhe uma da lista atual e tenta outra vez.",
  "bookClub.error.ownerReviewOpen":
    "Este clube de leitura já tem um pedido de verificação à equipa em aberto, por isso não precisas de enviar outro.",
  "bookClub.error.reportsStaffOnly":
    "Só a pessoa responsável, quem é cotitular e a moderação deste clube de leitura podem ver as denúncias dele, e o teu papel pode ter mudado desde que abriste esta página. Atualiza para confirmar.",
  "bookClub.error.pinStaffOnly":
    "Só a pessoa responsável, quem é cotitular e a moderação deste clube de leitura podem fixar uma publicação. Pede a uma dessas pessoas que a fixe.",
  "bookClub.error.restoreStaffOnly":
    "Foi a moderação que removeu isto, por isso só a pessoa responsável, quem é cotitular e a moderação deste clube de leitura o podem restaurar. Pede a uma dessas pessoas.",
  "bookClub.error.authorOrStaffOnly":
    "Só quem escreveu isto, a pessoa responsável, quem é cotitular e a moderação deste clube de leitura podem fazer isso, e o teu papel pode ter mudado desde que abriste esta página. Atualiza para confirmar.",
  "bookClub.error.takenDown":
    "A equipa de moderação da QueerPulse removeu este clube de leitura. Enquanto estiver removido, ninguém pode agir em nome dele, nem a pessoa responsável nem a moderação.",
  "bookClub.error.frozenNoApprovals":
    "Este clube de leitura está em pausa, por isso ninguém novo pode entrar até reabrir. O pedido fica à espera para o aprovares nessa altura, e podes recusá-lo já.",
  "bookClub.detail.breadcrumb": "Todos os clubes de leitura",
  "bookClub.detail.join.public": "Junta-te ao clube de leitura",
  "bookClub.detail.founded": "Fundado em {date}",
  "bookClub.detail.foundedRecently": "Fundado recentemente",
  "bookClub.detail.foundedJustNow": "Fundado agora mesmo",
  "bookClub.gate.request.line":
    "Este clube de leitura analisa quem entra. Faz o teu pedido e a moderação lê-o.",
  "bookClub.gate.approved.line":
    "O teu pedido foi aprovado. Já fazes parte deste clube de leitura.",
  "bookClub.gate.approved.action": "Abrir o clube de leitura",
  "bookClub.gate.close": "Voltar aos clubes de leitura",
  "bookClub.gate.error.description":
    "Não conseguimos abrir este clube de leitura agora. Tenta outra vez daqui a um momento.",
  "bookClub.detail.frozen.title": "Este clube de leitura está em pausa",
  "bookClub.detail.frozen.body.manual":
    "A moderação colocou este clube de leitura em pausa. Novas publicações e entradas ficam suspensas até a pausa ser levantada.",
  "bookClub.detail.frozen.body.emergencyReport":
    "Chegou uma denúncia grave e a moderação colocou o clube de leitura em pausa enquanto a analisa. Novas publicações e entradas ficam suspensas até a pausa ser levantada.",
  "bookClub.detail.frozen.body.reportPileup":
    "Chegaram várias denúncias em pouco tempo, por isso o clube de leitura entrou em pausa automaticamente. A moderação está a lê-las agora. Novas publicações e entradas ficam suspensas até a pausa ser levantada.",
  "bookClub.detail.frozen.body.unknown":
    "Este clube de leitura está em pausa. Novas publicações e entradas ficam suspensas até a moderação levantar a pausa.",
  "bookClub.detail.frozen.composerNotice":
    "Este clube de leitura está em pausa, por isso novas publicações estão suspensas. O aviso no topo da página tem os detalhes.",
  "bookClub.detail.notifications.level.all.description":
    "Todas as publicações, respostas e anúncios deste clube de leitura.",
  "bookClub.detail.notifications.level.muted.description":
    "Nada deste clube de leitura. Continuas a fazer parte dele e o mural está sempre aqui quando o abrires.",
  "bookClub.detail.setupChecklist.lead":
    "Só as pessoas responsáveis por este clube de leitura veem esta lista. Cada ponto fica marcado sozinho quando estiver feito.",
  "bookClub.detail.setupChecklist.dismissedToast":
    "Lista dispensada. Tudo o que tinha continua nas definições do clube de leitura e nas ferramentas de moderação.",
  "bookClub.detail.setupChecklist.item.cover.body":
    "Uma foto larga no topo da página do clube de leitura.",
  "bookClub.detail.setupChecklist.item.avatar.title":
    "Adicionar marca do clube de leitura",
  "bookClub.detail.setupChecklist.item.avatar.body":
    "Uma pequena marca quadrada ao lado do nome do clube de leitura.",
  "bookClub.detail.setupChecklist.item.tags.body":
    "As etiquetas ajudam as pessoas a encontrar o teu clube de leitura.",
  "bookClub.detail.setupChecklist.item.coSteward.body":
    "Partilha a gestão do clube de leitura com alguém de confiança.",
  "bookClub.detail.save.savedToast": "Clube de leitura guardado no teu perfil.",
  "bookClub.detail.save.removedToast":
    "Clube de leitura removido dos guardados.",
  "bookClub.detail.invite.banner":
    "Tens um convite para este clube de leitura.",
  "bookClub.detail.invite.declineConfirm.body":
    "Ninguém fica a saber que recusaste. O clube de leitura pode voltar a convidar-te mais tarde.",
  "bookClub.detail.leave.owner.body":
    "Um clube de leitura precisa de alguém que responda por ele. Oferece primeiro a gestão de {name} a alguém que já faça parte dele e, quando aceitar, continuas a moderar, livre para saíres quando quiseres.",
  "bookClub.detail.leave.confirm.body":
    "Deixas de ver o pulso e os eventos deste clube de leitura. As tuas publicações e respostas ficam no clube de leitura exatamente onde estão, com o teu nome. Podes voltar sempre que quiseres. Só precisas de entrar de novo.",
  "bookClub.detail.leave.confirm.confirmCta": "Sair do clube de leitura",
  "bookClub.detail.sidebar.relatedCommunities":
    "Clubes de leitura relacionados",
  "bookClub.detail.similar.heading": "Clubes de leitura semelhantes",
  "bookClub.detail.volunteering.post.lead":
    "Ajudas a gerir este clube de leitura, por isso podes pedir uma mão às pessoas. Diz o que é preciso fazer, quanto tempo leva e de quantas pessoas precisas.",
  "bookClub.detail.volunteering.error.description":
    "Algo correu mal ao abrir o quadro de voluntariado deste clube de leitura. Tenta de novo daqui a pouco.",
  "bookClub.detail.hiddenFromMembers":
    "Oculto para as pessoas do clube de leitura. Só quem é responsável ou modera vê este separador.",
  "bookClub.detail.members.showingCore":
    "A mostrar o núcleo do clube de leitura",
  "bookClub.detail.forum.newPostPlaceholder":
    "Começa uma nova discussão neste clube de leitura…",
  "bookClub.detail.forum.postedToast":
    "Publicação adicionada ao fórum do clube de leitura.",
  "bookClub.detail.discussion.searchPlaceholder":
    "Pesquisa nas discussões deste clube de leitura…",
  "bookClub.detail.events.nonMemberNote":
    "Os eventos que este clube de leitura reserva a quem faz parte dele não aparecem aqui.",
  "bookClub.detail.events.host.lead":
    "Ajudas a gerir este clube de leitura, por isso podes pôr algo no calendário dele. Escolhe uma data, um sítio e um tamanho, e depois quem o pode ver.",
  "bookClub.detail.modtools.insights.label": "Estatísticas do clube de leitura",
  "bookClub.detail.modtools.guidelines.empty":
    "{name} ainda não escreveu os seus valores partilhados. A pessoa responsável pode adicioná-los a partir de Editar clube de leitura.",
  "bookClub.detail.modtools.joinRequests.banEvasion.checking":
    "A verificar a lista de pessoas barradas deste clube de leitura.",
  "bookClub.detail.modtools.joinRequests.banEvasion.matched.title":
    "Esta pessoa corresponde a alguém com entrada barrada neste clube de leitura",
  "bookClub.detail.modtools.joinRequests.banEvasion.matched.scope":
    "Isto só abrange os bloqueios aplicados pelo vosso clube de leitura. Os bloqueios noutros sítios da QueerPulse não aparecem aqui, e só a equipa da plataforma os pode ver.",
  "bookClub.detail.modtools.reports.empty.description":
    "Não há nada denunciado. As pessoas aqui cuidam umas das outras.",
  "bookClub.detail.modtools.members.coOwnerNote":
    "Quem é cotitular partilha os teus poderes aqui: rever pedidos de entrada, moderar publicações, editar o clube de leitura e gerir as pessoas. Oferecer a gestão, arquivar o clube de leitura e mudar o papel de quem é cotitular continuam a ser só teus.",
  "bookClub.detail.modtools.members.removeCta": "Remover do clube de leitura",
  "bookClub.detail.modtools.toast.coOwnerRevoked":
    "{name} deixou de ser cotitular e continua no clube de leitura.",
  "bookClub.detail.modtools.toast.removed":
    "Removeste {name} do clube de leitura.",
  "bookClub.detail.modtools.confirm.removeMember.title":
    "Remover {name} do clube de leitura?",
  "bookClub.detail.modtools.confirm.grantCoOwner.body":
    "Passa a poder fazer tudo o que tu fazes neste clube de leitura, à exceção de oferecer a gestão, arquivá-lo e mudar o papel de outra pessoa cotitular. Podes reverter quando quiseres.",
  "bookClub.detail.modtools.confirm.revokeCoOwner.body":
    "Mantém o lugar no clube de leitura e perde os poderes de cotitular. Podes voltar a dar-lhe esse papel mais tarde.",
  "bookClub.detail.dangerZone.freeze.label": "Congelar o clube de leitura",
  "bookClub.detail.dangerZone.freeze.confirm.body":
    "As pessoas não vão poder publicar nem entrar enquanto o clube de leitura estiver congelado. Podes descongelar quando quiseres.",
  "bookClub.detail.dangerZone.freeze.confirm.confirmCta":
    "Congelar clube de leitura",
  "bookClub.detail.dangerZone.archive.label": "Arquivar o clube de leitura",
  "bookClub.detail.dangerZone.archive.text":
    "Fecha o clube de leitura definitivamente. Fica visível em modo só de leitura; ninguém pode publicar, entrar ou geri-lo.",
  "bookClub.detail.dangerZone.archive.confirm.body":
    "Isto fecha o clube de leitura definitivamente. Fica só de leitura e não pode ser reaberto. Não é possível desfazer esta ação.",
  "bookClub.detail.dangerZone.archive.confirm.confirmCta":
    "Arquivar clube de leitura",
  "bookClub.detail.dangerZone.transfer.confirm.empty":
    "Ainda não há mais ninguém no clube de leitura a quem possas passar a gestão.",
  "bookClub.detail.dangerZone.transfer.confirm.searchAria":
    "Pesquisar pessoas deste clube de leitura",
  "bookClub.detail.modtools.insights.trend.note":
    "Totais semanais de todo o clube de leitura. A atividade de cada pessoa continua privada.",
  "bookClub.detail.modtools.support.intro":
    "Quando a equipa da plataforma acha que este clube de leitura pode precisar de uma ajuda, di-lo aqui. Aceitem o que vos servir e recusem o resto.",
  "bookClub.detail.modtools.support.empty.description":
    "Ninguém da equipa da plataforma ofereceu apoio a este clube de leitura. Se o fizerem, aparece aqui.",
  "bookClub.detail.modtools.bans.label":
    "Pessoas barradas deste clube de leitura",
  "bookClub.detail.modtools.bans.intro":
    "Todos os bloqueios em vigor, do mais recente para o mais antigo. Levantar um bloqueio reabre a porta deste clube de leitura.",
  "bookClub.detail.modtools.bans.empty.description":
    "Os bloqueios aplicados quando removes alguém do clube de leitura aparecem aqui.",
  "bookClub.detail.modtools.ban.edit.noSecondSignatoryToast":
    "Um bloqueio permanente precisa de uma segunda assinatura e este clube de leitura não tem mais ninguém que a possa dar. O bloqueio mantém a data de fim. Define um prazo mais longo.",
  "bookClub.detail.modtools.ratifications.intro":
    "Um bloqueio permanente precisa de duas pessoas. Quem o pediu não o pode assinar, por isso fica aqui à espera de outra pessoa responsável, cotitular ou moderadora. A pessoa já saiu do clube de leitura e já está barrada, e isso mantém-se decida-se o que se decidir aqui.",
  "bookClub.detail.modtools.ratifications.serving":
    "Neste momento: fora do clube de leitura e sem poder voltar até {date}.",
  "bookClub.detail.modtools.ratifications.servingPermanent":
    "Neste momento: fora do clube de leitura, com um bloqueio sem data de fim.",
  "bookClub.detail.modtools.ratifications.confirm.ratifyBody":
    "A tua é a segunda das duas assinaturas necessárias. O bloqueio perde a data de fim e {name} não pode voltar a este clube de leitura. Levantá-lo mais tarde é uma decisão à parte, que qualquer pessoa responsável, cotitular ou moderadora pode tomar.",
  "bookClub.detail.modtools.ratifications.confirm.declineBody":
    "{name} continua fora do clube de leitura e com o bloqueio ativo. O bloqueio mantém a data de fim que já tem, {days} dias a contar de quando foi aplicado, e termina sozinho nessa data. Escreve porquê, para quem pediu poder ler.",
  "bookClub.detail.modtools.removalOutcome.noSecond.body":
    "Um bloqueio permanente precisa de duas assinaturas e este clube de leitura não tem mais ninguém que possa dar a segunda. A remoção mantém-se e o bloqueio também, até à data abaixo. Para barrar alguém permanentemente, este clube de leitura precisa de outra pessoa responsável, cotitular ou moderadora.",
  "bookClub.detail.modtools.rule.noneWritten":
    "Este clube de leitura ainda não escreveu regras da casa, por isso não há nada para citar.",
  "bookClub.detail.modtools.invites.intro":
    "Escolhe pessoas com quem tens conexão e envia-lhes um convite para este clube de leitura, até {max} de cada vez. Um convite é uma mensagem que podem aceitar ou deixar ficar. Entrar continua a ser decisão delas.",
  "bookClub.detail.modtools.invites.skip.alreadyMember":
    "Já está neste clube de leitura.",
  "bookClub.detail.modtools.invites.skip.banned":
    "Tem um bloqueio ativo neste clube de leitura.",
  "bookClub.detail.modtools.history.intro":
    "Todas as ações de governação registadas neste clube de leitura, das mais recentes para as mais antigas. É o servidor que escreve estas entradas e ninguém as pode editar ou apagar, aqui ou noutro sítio qualquer.",
  "bookClub.detail.modtools.history.staffOnly.title":
    "Só a equipa deste clube de leitura lê isto",
  "bookClub.detail.modtools.history.staffOnly.description":
    "O histórico de governação é para quem é responsável, cotitular ou modera este clube de leitura.",
  "bookClub.detail.modtools.history.error.description":
    "Algo correu mal ao carregar o histórico. O que este clube de leitura tem registado continua desconhecido até isto carregar. Tenta novamente e avisa-nos se continuar a acontecer.",
  "bookClub.detail.modtools.history.emptyFiltered.description":
    "Este clube de leitura tem histórico de governação e nada corresponde à ação que escolheste. Limpa o filtro para ler o histórico todo.",
  "bookClub.detail.modtools.history.summary.member_left":
    "{name} saiu do clube de leitura",
  "bookClub.detail.modtools.history.summary.member_banned":
    "{name} ficou com a entrada vedada neste clube de leitura",
  "bookClub.detail.modtools.history.summary.ownership_transferred":
    "{name} passou a ser responsável pelo clube de leitura",
  "bookClub.detail.modtools.history.summary.owner_auto_promoted":
    "{name} passou a ser responsável pelo clube de leitura automaticamente",
  "bookClub.detail.modtools.history.summary.frozen":
    "O clube de leitura foi congelado",
  "bookClub.detail.modtools.history.summary.archived":
    "O clube de leitura foi arquivado",
  "bookClub.detail.modtools.history.summary.unarchived":
    "O clube de leitura foi recuperado do arquivo",
  "bookClub.detail.modtools.history.summary.settings_changed":
    "As definições do clube de leitura mudaram",
  "bookClub.detail.modtools.history.summary.support_offered":
    "A equipa da QueerPulse ofereceu apoio a este clube de leitura",
  "bookClub.detail.modtools.history.platform.note":
    "A equipa da QueerPulse fez isto do lado da plataforma, sobrepondo-se a quem é responsável e a quem modera este clube de leitura.",
  "bookClub.detail.modtools.history.field.avatarImageUrl":
    "Marca do clube de leitura",
  "bookClub.detail.dangerZone.yourRole.owner": "Este clube de leitura é teu.",
  "bookClub.detail.dangerZone.yourRole.coOwner":
    "És cotitular deste clube de leitura. Oferecer a gestão e arquivar continuam a caber à pessoa responsável.",
  "bookClub.detail.dangerZone.yourRole.mod":
    "Moderas este clube de leitura. Oferecer a gestão e arquivar continuam a caber à pessoa responsável.",
  "bookClub.detail.dangerZone.ownerReview.text":
    "Se quem é responsável deixou de responder e o clube de leitura está à espera de decisões que só essa pessoa pode tomar, pede à equipa da plataforma que veja o caso.",
  "bookClub.detail.dangerZone.ownerReview.confirm.title":
    "Pedir à equipa da plataforma para verificar quem é responsável por este clube de leitura?",
  "bookClub.detail.dangerZone.ownerReview.confirm.body":
    "A equipa da plataforma vai ler isto e tentar contactar quem é responsável. Diz quando tentaste falar com essa pessoa e o que está pendente no clube de leitura.",
  "bookClub.detail.dangerZone.ownerReview.open.ownerHeading":
    "A moderação pediu à equipa da plataforma que verificasse quem é responsável por este clube de leitura",
  "bookClub.detail.dangerZone.ownerReview.flagged.body":
    "A equipa da plataforma tem este clube de leitura sinalizado para verificação de titularidade. Não há nenhum pedido da moderação por trás disto.",
  "bookClub.detail.pulse.sharedToast": "Partilhado com o clube de leitura.",
  "bookClub.detail.pulse.announcement.toggleHint":
    "Fixa no topo do Pulso e notifica todo o clube de leitura.",
  "bookClub.detail.pulse.announcement.sharedToast":
    "Anunciado. Ficou fixado no topo e o clube de leitura foi notificado.",
  "bookClub.detail.pulse.search.emptyDescription":
    "Nada neste clube de leitura menciona “{term}”. Tenta uma palavra mais curta ou outra grafia.",
  "bookClub.detail.pulse.search.errorDescription":
    "Algo correu mal ao carregar as publicações deste clube de leitura. Tenta de novo daqui a pouco.",
  "bookClub.detail.events.error.description":
    "Algo correu mal ao carregar o calendário deste clube de leitura. Tenta de novo daqui a pouco.",
  "bookClub.detail.pulse.empty.visitorDescription":
    "Este clube de leitura ainda não publicou nada. Junta-te para fazer parte do que vem a seguir.",
  "bookClub.post.notFound.description":
    "Pode ter sido removida ou estar num clube de leitura de que não fazes parte.",
  "bookClub.post.notFound.cta": "Ir para o clube de leitura",
  "bookClub.detail.resources.editor.removeConfirmBody":
    "Sai da prateleira para toda a gente neste clube de leitura. A página para onde aponta não é afetada e podes voltar a fixar este recurso mais tarde.",
  "bookClub.detail.resources.form.subtitle":
    "Toda a gente neste clube de leitura vê a prateleira, por isso põe só aquilo de que as pessoas vão mesmo precisar.",
  "bookClub.detail.giving.empty.viewer":
    "Este clube de leitura ainda não indicou formas de apoiar.",
  "bookClub.detail.giving.editor.valuePlaceholder.link":
    "https://ko-fi.com/oteuclubedeleitura",
  "bookClub.badges.rule.tenure_days.name": "Tempo no clube de leitura",
  "bookClub.badges.rule.tenure_days.earn_one":
    "Fazer parte do clube de leitura há {count} dia",
  "bookClub.badges.rule.tenure_days.earn_other":
    "Fazer parte do clube de leitura há {count} dias",
  "bookClub.badges.rule.tenure_days.thresholdLabel": "Dias no clube de leitura",
  "bookClub.badges.sheet.empty":
    "Este clube de leitura não tem crachás ativos neste momento.",
  "bookClub.badges.shelf.empty":
    "Ainda não há presentes. Quando a equipa deste clube de leitura te enviar um, aparece aqui.",
  "bookClub.badges.manage.limitReached":
    "Este clube de leitura tem {limit} crachás, o máximo possível. Apaga um para abrires espaço.",
  "bookClub.badges.error.badge_limit_reached":
    "Este clube de leitura já tem {limit} crachás, o máximo possível. Apaga um antes de criares outro.",
  "bookClub.badges.error.badge_name_taken":
    "Este clube de leitura já tem um crachá com esse nome. Escolhe outro.",
  "bookClub.badges.error.badge_not_found":
    "Este crachá foi apagado ou pertence a outro clube de leitura. Atualiza para veres os crachás atuais.",
  "bookClub.badges.error.gift_sender_not_staff":
    "Só a pessoa responsável, quem é cotitular e a moderação deste clube de leitura podem enviar presentes.",
  "bookClub.badges.error.gift_recipient_not_member":
    "Essa pessoa já não faz parte deste clube de leitura, por isso não pode receber um presente aqui.",
  "bookClub.join.intro.invitedHint":
    "Tens um convite para este clube de leitura, por isso entras logo. Lê as regras da casa pelo caminho.",
  "bookClub.join.intro.inviteHint":
    "Este clube de leitura só aceita entradas com convite, por isso o teu pedido segue para a moderação, tal como qualquer outro pedido de entrada.",
  "bookClub.join.about.title": "Como queres que o clube de leitura te conheça?",
  "bookClub.join.involvement.joinCta": "Entrar no clube de leitura",
  "bookClub.join.rules.acknowledge.sub":
    "Podes voltar a lê-las quando quiseres, no separador Sobre do clube de leitura.",
  "bookClub.join.refusal.banned.title":
    "Este clube de leitura está fechado para ti",
  "bookClub.join.refusal.banned.body":
    "Não podes entrar neste clube de leitura. Aqui não conseguimos dizer mais do que isto. Se achas que houve um engano, a equipa da QueerPulse pode analisar a situação contigo.",
  "bookClub.join.refusal.reapply.body":
    "Este clube de leitura pediu-te que esperasses antes de te candidatares de novo. Podes enviar um novo pedido a partir de {date}.",
  "bookClub.join.refusal.reapply.bodyNoDate":
    "Este clube de leitura pediu-te que esperasses antes de te candidatares de novo. Podes enviar um novo pedido quando terminar esse prazo.",
  "bookClub.common.count.membersOnly": "Só para pessoas do clube de leitura",
  "bookClub.detail.nextEvent.openToMembers":
    "Aberto às pessoas do clube de leitura",
  "bookClub.detail.nextEvent.openToAllMembers":
    "Aberto a todas as pessoas do clube de leitura",
  "bookClub.edit.cta": "Editar clube de leitura",
  "bookClub.edit.eyebrow": "Definições do clube de leitura",
  "bookClub.edit.title": "Editar o teu clube de leitura",
  "bookClub.edit.field.avatar": "Marca do clube de leitura",
  "bookClub.edit.field.avatarHint":
    "Uma imagem pequena e quadrada mostrada ao lado do nome do teu clube de leitura. Pelo menos 200 × 200px.",
  "bookClub.edit.field.coverHint":
    "Uma foto larga mostrada no cartão do teu clube de leitura. Pelo menos 1200 × 600px.",
  "bookClub.edit.field.tagsHint":
    "Escolhe até {count}. Aparecem no cartão do teu clube de leitura e podem ser pesquisadas no diretório dos clubes de leitura.",
  "bookClub.invites.openCta": "Abrir o clube de leitura",
  "bookClub.edit.suggestTag.log.sub":
    "O que este clube de leitura já pediu e em que ponto está cada sugestão.",
  "bookClub.edit.suggestTag.notePlaceholder":
    "Porque é que esta etiqueta ajudaria o teu clube de leitura?",
  "bookClub.edit.changes.reconsent":
    "Se alterares os valores partilhados, toda a gente no clube de leitura tem de voltar a aceitá-los antes de poder publicar.",
  "bookClub.edit.preview.hint":
    "É assim que o teu clube de leitura aparece no diretório dos clubes de leitura e nos perfis das pessoas. Atualiza-se enquanto escreves.",
  "bookClub.edit.preview.namePlaceholder": "O teu clube de leitura",
  "bookClub.values.picker.sub":
    "Escolhe os que encaixam no teu clube de leitura. Podes na mesma escrever os teus.",
  "bookClub.values.picker.full":
    "São {max} valores, o máximo que um clube de leitura pode ter. Desmarca um para escolheres outro.",
  "bookClub.ownershipOffer.title":
    "Passar este clube de leitura a outra pessoa",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_OPEN":
    "Este clube de leitura já tem uma oferta em aberto. Cancela-a para o ofereceres a outra pessoa.",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_OWNER_CHANGED":
    "Este clube de leitura mudou de mãos desde que a oferta foi feita, por isso agora só a podes recusar.",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_RECIPIENT_NOT_MEMBER":
    "Saíste deste clube de leitura, por isso agora só podes recusar a oferta.",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_SELF":
    "Já és a pessoa responsável por este clube de leitura.",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_ALREADY_OWNER":
    "Essa pessoa já é responsável por este clube de leitura.",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_HOUSE_ACCOUNT":
    "Não é possível oferecer um clube de leitura à conta da casa QueerPulse.",
  "bookClub.ownershipOffer.error.OWNERSHIP_OFFER_MEMBER_NOT_FOUND":
    "Essa pessoa não está na lista de membros deste clube de leitura.",
  "bookClub.ownershipOffer.ownerError.OWNERSHIP_OFFER_OWNER_CHANGED":
    "Já não és a pessoa responsável por este clube de leitura, por isso não o podes oferecer a ninguém.",
  "bookClub.ownershipOffer.rosterLoading":
    "A carregar as pessoas do clube de leitura",
  "bookClub.ownershipOffer.rosterErrorBody":
    "A lista de pessoas do clube de leitura não carregou, por isso ainda não há ninguém para escolher. Tenta outra vez para a carregar.",

  // ── Página de detalhe da comunidade (hero + sidebar) ──────────────────────
  "detail.breadcrumb": "Comunidades e coletivos",
  // PRD-141. The `invite` tier refuses an uninvited join outright now
  // (`outcome: 'invite_required'`) rather than filing a request nobody asked
  // for. Before this the tier behaved exactly like `request`.
  "detail.join.inviteOnly": "Apenas por convite",
  "detail.join.inviteOnlyHint":
    "A moderação tem de te convidar antes de poderes entrar nesta.",
  "detail.join.invite": "Junta-te com convite",
  "detail.join.public": "Junta-te à comunidade",
  "detail.join.request": "Pedir para entrar",
  "detail.joined": "Já fazes parte",

  // ── Cartão de porta: uma comunidade fechada, vista de fora ────────────────
  "gate.eyebrow": "Só para quem faz parte",
  "gate.about": "Para que serve",
  "gate.languages": "Fala-se aqui",
  "gate.nextGathering": "Próximo evento público",
  "gate.request.line":
    "Esta comunidade analisa quem entra. Faz o teu pedido e a moderação lê-o.",
  "gate.request.action": "Pedir para entrar",
  "gate.invited.line": "Tens um convite para esta.",
  "gate.invited.action": "Aceitar convite",
  "gate.requested.line":
    "Pediste para entrar. O teu pedido está com a moderação.",
  "gate.requested.withdraw": "Retirar pedido",
  "gate.requested.withdrawAriaLabel": "Retirar pedido para entrar em {name}",
  "gate.approved.line":
    "O teu pedido foi aprovado. Já fazes parte desta comunidade.",
  "gate.approved.action": "Abrir a comunidade",
  "gate.online": "Online",
  "gate.close": "Voltar às comunidades",
  "gate.error.title": "Não foi possível carregar",
  "gate.error.description":
    "Não conseguimos abrir esta comunidade agora. Tenta outra vez daqui a um momento.",

  // PRD-148. The `Requested` chip was a disabled label with no way out. The body
  // names the wait on purpose: withdrawing costs nothing, while waiting for a
  // decline can write a 30 or 180 day reapply lock.
  "detail.withdraw.ariaLabel":
    "Pedido enviado. Retirar o teu pedido para entrar.",
  "detail.withdraw.confirm.title":
    "Retirar o teu pedido para entrar em {name}?",
  "detail.withdraw.confirm.body":
    "O teu pedido sai da fila da moderação e ninguém fica a saber que o retiraste. Podes pedir outra vez de imediato. Se esperares e o pedido for recusado, podes ter de aguardar 30 ou 180 dias antes de voltar a pedir, por isso retirá-lo agora deixa-te livre.",
  "detail.withdraw.confirm.cancel": "Deixar pendente",
  "detail.withdraw.confirm.confirmCta": "Retirar pedido",
  // PRD-148. Ver o comentario na versao EN.
  "detail.withdraw.alreadyApprovedToast":
    "O teu pedido já tinha sido aprovado. Já fazes parte.",
  "detail.withdraw.alreadyDeclinedToast":
    "A moderação já tinha respondido ao teu pedido. Podes voltar a pedir a {date}.",
  "detail.withdraw.doneToast": "Pedido retirado.",
  "detail.requested": "Pedido enviado",
  "detail.frozen.title": "Esta comunidade está em pausa",
  // Uma frase por motivo. Uma pausa manual não tem denúncia nenhuma por trás,
  // por isso nunca pode ser contada como uma revisão de denúncias.
  "detail.frozen.body.manual":
    "A moderação colocou esta comunidade em pausa. Novas publicações e entradas ficam suspensas até a pausa ser levantada.",
  "detail.frozen.body.emergencyReport":
    "Chegou uma denúncia grave e a moderação colocou a comunidade em pausa enquanto a analisa. Novas publicações e entradas ficam suspensas até a pausa ser levantada.",
  "detail.frozen.body.reportPileup":
    "Chegaram várias denúncias em pouco tempo, por isso a comunidade entrou em pausa automaticamente. A moderação está a lê-las agora. Novas publicações e entradas ficam suspensas até a pausa ser levantada.",
  "detail.frozen.body.unknown":
    "Esta comunidade está em pausa. Novas publicações e entradas ficam suspensas até a moderação levantar a pausa.",
  "detail.frozen.since": "Em pausa desde {date} às {time}.",
  "detail.frozen.noteSource": "Da moderação",
  "detail.frozen.composerNotice":
    "Esta comunidade está em pausa, por isso novas publicações estão suspensas. O aviso no topo da página tem os detalhes.",
  "detail.frozen.unfreezeCta": "Levantar a pausa",
  "detail.frozen.errorToast": "Não resultou. Tenta novamente.",

  // ── As boas-vindas únicas a quem acabou de entrar (no Pulso) ──────────────
  "detail.welcome.greeting": "Boas-vindas a {name}",
  "detail.welcome.dismissAria": "Esconder estas boas-vindas",

  // ── Nível de notificações por comunidade (de cada membro) ─────────────────
  "detail.notifications.title": "Notificações",
  "detail.notifications.subtitle":
    "Quantas notificações queres receber de {name}. Isto só muda o que te chega e mais ninguém o vê.",
  "detail.notifications.groupLabel": "Notificar-me sobre",
  "detail.notifications.groupHint":
    "As tuas definições gerais de notificações continuam a valer, além desta escolha.",
  "detail.notifications.doneCta": "Concluído",
  "detail.notifications.triggerAria": "Notificações de {name}: {level}",
  "detail.notifications.errorToast":
    "Não conseguimos guardar. Tenta daqui a pouco.",
  "detail.notifications.level.all.title": "Tudo",
  "detail.notifications.level.all.description":
    "Todas as publicações, respostas e anúncios desta comunidade.",
  "detail.notifications.level.announcements.title": "Só anúncios",
  "detail.notifications.level.announcements.description":
    "Só o que a pessoa responsável ou a moderação marcar como anúncio. As publicações normais ficam em silêncio.",
  "detail.notifications.level.mentions.title": "Só menções",
  "detail.notifications.level.mentions.description":
    "Só quando alguém te menciona numa publicação ou resposta aqui.",
  "detail.notifications.level.muted.title": "Silenciada",
  "detail.notifications.level.muted.description":
    "Nada desta comunidade. Continuas a fazer parte dela e o mural está sempre aqui quando o abrires.",
  "detail.notifications.savedToast.all":
    "Vais receber notificações de tudo em {name}.",
  "detail.notifications.savedToast.announcements":
    "Vais receber notificações dos anúncios de {name}.",
  "detail.notifications.savedToast.mentions":
    "Vais receber notificações de {name} quando alguém te mencionar.",
  "detail.notifications.savedToast.muted": "{name} ficou silenciada.",
  "detail.save.cta": "Guardar",
  "detail.save.saved": "Guardado",
  // Aviso "as regras da casa mudaram" para quem é membro e concordou com uma
  // versão anterior. Fica na página e pode ser adiado: nunca bloqueia a leitura.
  "detail.rulesUpdate.title": "As regras da casa mudaram",
  "detail.rulesUpdate.body":
    "{name} atualizou as regras da casa depois de teres concordado com elas. Reserva um momento para as leres.",
  "detail.rulesUpdate.readCta": "Ler as regras",
  "detail.rulesUpdate.hideCta": "Esconder as regras",
  "detail.rulesUpdate.acceptCta": "Já as li",
  "detail.rulesUpdate.laterCta": "Mais tarde",
  "detail.rulesUpdate.confirmedToast":
    "Agradecemos teres lido as regras atualizadas.",
  "detail.rulesUpdate.errorToast":
    "Não foi possível guardar. Tenta de novo daqui a pouco.",

  // Setup checklist (community page, staff only)
  "detail.setupChecklist.title": "Termina de preparar {name}",
  "detail.setupChecklist.lead":
    "Só as pessoas responsáveis por esta comunidade veem esta lista. Cada ponto fica marcado sozinho quando estiver feito.",
  "detail.setupChecklist.progress": "{done} de {total} feitos",
  "detail.setupChecklist.dismiss": "Dispensar a lista",
  "detail.setupChecklist.dismissedToast":
    "Lista dispensada. Tudo o que tinha continua nas definições da comunidade e nas ferramentas de moderação.",
  "detail.setupChecklist.status.done": "Feito",
  "detail.setupChecklist.status.open": "Por fazer",
  "detail.setupChecklist.item.cover.title": "Adicionar imagem de capa",
  "detail.setupChecklist.item.cover.body":
    "Uma foto larga no topo da página da comunidade.",
  "detail.setupChecklist.item.avatar.title": "Adicionar marca da comunidade",
  "detail.setupChecklist.item.avatar.body":
    "Uma pequena marca quadrada ao lado do nome da comunidade.",
  "detail.setupChecklist.item.welcome.title": "Escrever nota de boas-vindas",
  "detail.setupChecklist.item.welcome.body":
    "Quem entra lê-a uma vez, logo depois de se juntar.",
  "detail.setupChecklist.item.tags.title": "Adicionar etiquetas",
  "detail.setupChecklist.item.tags.body":
    "As etiquetas ajudam as pessoas a encontrar a tua comunidade.",
  "detail.setupChecklist.item.coSteward.title": "Adicionar corresponsável",
  "detail.setupChecklist.item.coSteward.body":
    "Partilha a gestão da comunidade com alguém de confiança.",
  "detail.setupChecklist.item.coSteward.bodyWaiting":
    "Alguém tem de entrar antes de lhe poderes dar o papel de corresponsável.",
  "detail.setupChecklist.item.invite.title": "Convidar as primeiras pessoas",
  "detail.setupChecklist.item.invite.body":
    "Nas ferramentas de moderação, envia convites a quem conheces.",
  "detail.setupChecklist.item.firstPost.title":
    "Escrever a primeira publicação",
  "detail.setupChecklist.item.firstPost.body":
    "Começa a conversa no Pulso para quem chega encontrar algo para ler.",

  "detail.save.savedToast": "Comunidade guardada no teu perfil.",
  "detail.save.removedToast": "Comunidade removida dos guardados.",
  "detail.save.saveAriaLabel": "Guardar {name}",
  "detail.save.unsaveAriaLabel": "Remover {name} dos guardados",
  "detail.share.cta": "Partilhar",
  "detail.share.ariaLabel": "Partilhar {name}",
  // The share message's tagline line when a long description is cut at a
  // whole word.
  "detail.share.message.shortened": "{text}…",
  // PRD-140. Holding an invitation: the hero offers the door instead of a
  // request, and declining is the member's own act that nobody is told about.
  "detail.invite.banner": "Tens um convite para esta comunidade.",
  "detail.invite.accept": "Aceitar convite",
  "detail.invite.decline": "Recusar",
  "detail.invite.declineConfirm.title": "Recusar o convite para {name}?",
  "detail.invite.declineConfirm.body":
    "Ninguém fica a saber que recusaste. A comunidade pode voltar a convidar-te mais tarde.",
  "detail.invite.declineConfirm.cancel": "Manter convite",
  "detail.invite.declineConfirm.confirmCta": "Recusar convite",
  "detail.invite.declinedToast": "Convite recusado.",
  "detail.leave.owner.title": "És a pessoa responsável por {name}",
  "detail.leave.owner.body":
    "Uma comunidade precisa de alguém que responda por ela. Oferece primeiro a gestão de {name} a alguém que já faça parte dela e, quando aceitar, continuas a moderar, livre para saíres quando quiseres.",
  "detail.leave.owner.cancel": "Agora não",
  "leave.doneToast": "Saíste de {name}.",
  "leave.failedToast":
    "Não foi possível sair dessa comunidade. Tenta daqui a pouco.",
  "detail.leave.confirm.title": "Sair de {name}?",
  "detail.leave.confirm.body":
    "Deixas de ver o pulso e os eventos desta comunidade. As tuas publicações e respostas ficam na comunidade exatamente onde estão, com o teu nome. Podes voltar sempre que quiseres. Só precisas de entrar de novo.",
  "detail.leave.confirm.cancel": "Ficar",
  "detail.leave.confirm.confirmCta": "Sair da comunidade",
  "detail.hero.andMore": "e mais {count}",
  "detail.sidebar.organiser": "Organização",
  "detail.sidebar.connectCta": "Conectar",
  "detail.sidebar.nextGathering": "Próximo evento",
  "detail.sidebar.rsvpCta": "Confirmar presença",
  "detail.sidebar.relatedCommunities": "Comunidades relacionadas",
  "detail.sidebar.communityThreads": "Conversas recentes",
  "detail.sidebar.communityOpportunities": "Oportunidades abertas",
  "detail.sidebar.pulseError": "Não foi possível carregar isto agora.",

  // ── Comunidades semelhantes (SimilarCommunitiesSection) ───────────────────
  "detail.similar.heading": "Comunidades semelhantes",

  // ── Separadores do hub (rótulos partilhados) ──────────────────────────────
  "detail.tabs.about": "Sobre",
  "detail.tabs.members": "Pessoas",
  "detail.tabs.forum": "Fórum",
  "detail.tabs.pulse": "Pulso",
  "detail.tabs.discussion": "Discussão",
  "detail.tabs.events": "Eventos",
  "detail.tabs.modtools": "Ferramentas de moderação",
  "detail.tabs.spaces": "Espaços",
  "detail.tabs.volunteering": "Voluntariado",
  "detail.tabs.giving": "Apoiar",

  // ── Volunteering tab (VolunteeringTab) ────────────────────────────────────
  "detail.volunteering.heading": "Oportunidades abertas",
  "detail.volunteering.empty": "Neste momento não há oportunidades abertas.",
  "detail.volunteering.post.lead":
    "Ajudas a gerir esta comunidade, por isso podes pedir uma mão às pessoas. Diz o que é preciso fazer, quanto tempo leva e de quantas pessoas precisas.",
  "detail.volunteering.post.cta": "Publicar uma oportunidade aqui",
  "detail.volunteering.showingNewest":
    "A mostrar as {shown} mais recentes de {total} oportunidades abertas.",
  "detail.volunteering.error.title":
    "Não foi possível carregar as oportunidades",
  "detail.volunteering.error.description":
    "Algo correu mal ao abrir o quadro de voluntariado desta comunidade. Tenta de novo daqui a pouco.",
  "detail.volunteering.error.retryCta": "Tentar novamente",
  // Mostrado a um dono/moderador num separador escondido dos membros.
  "detail.hiddenFromMembers":
    "Oculto para as pessoas da comunidade. Só quem é responsável ou modera vê este separador.",

  // ── Rótulos partilhados de Sobre / Sobre+Recursos ─────────────────────────
  "detail.about.whoFor": "Para quem é",
  "detail.about.upcomingGathering": "Próximo evento",

  // ── Separador Pessoas (hub simplificado) ──────────────────────────────────
  "detail.members.showingOf_one": "A mostrar {shown} de {count} pessoa",
  "detail.members.showingOf_other": "A mostrar {shown} de {count} pessoas",
  "detail.members.showingCore": "A mostrar o núcleo da comunidade",

  // ── Separador Fórum (hub simplificado) + tópico ───────────────────────────
  "detail.forum.newPostPlaceholder":
    "Começa uma nova discussão nesta comunidade…",
  "detail.forum.postCta": "Publicar",
  "detail.forum.postedToast": "Publicação adicionada ao fórum da comunidade.",
  "detail.thread.replies_one": "{count} resposta",
  "detail.thread.replies_other": "{count} respostas",
  "detail.thread.replyPlaceholder": "Responde a este tópico…",
  "detail.thread.replyAria": "Escreve uma resposta a este tópico",
  "detail.thread.replyCta": "Responder",
  "detail.thread.replyToast": "Resposta publicada.",
  "detail.thread.editedMark": "(editado)",
  "detail.thread.tombstone": "Esta mensagem foi eliminada.",
  "detail.thread.editSave": "Guardar",
  "detail.thread.editCancel": "Cancelar",
  "detail.thread.editAria": "Edita a tua mensagem",
  "detail.thread.upvoteAria": "Votar a favor deste tópico",
  "detail.thread.editSavedToast": "A tua alteração já está visível.",
  "detail.thread.deletedToast": "Mensagem eliminada.",
  "detail.thread.restoredToast": "Mensagem restaurada.",
  "detail.thread.loadMoreRepliesCta": "Carregar mais respostas",
  "detail.thread.loadingMoreReplies": "A carregar…",

  // ── Separador Discussão (hub completo) ────────────────────────────────────
  "detail.discussion.searchAria": "Pesquisar discussões",
  "detail.discussion.filterAria": "Filtrar discussões",
  "detail.discussion.searchPlaceholder":
    "Pesquisa nas discussões desta comunidade…",
  "detail.discussion.chip.all": "Todas",
  "detail.discussion.chip.pinned": "Fixadas",
  "detail.discussion.chip.newest": "Mais recentes",
  "detail.discussion.empty.title": "Ainda sem resultados",
  "detail.discussion.empty.description":
    "Tenta outra pesquisa, ou começa a discussão abaixo.",
  "detail.discussion.empty.searchMore":
    "Nenhuma das discussões carregadas corresponde. Carrega mais para pesquisar as restantes.",
  "detail.discussion.searchScopeNote":
    "A pesquisar apenas as discussões já carregadas. Carrega mais para alargar.",
  "detail.discussion.startedToast": "Discussão iniciada.",
  "detail.discussion.loadMore": "Carregar mais",

  // ── Separador Eventos (hub completo) ──────────────────────────────────────
  "detail.events.upcoming": "Próximos eventos",
  // PRD-145. The Events tab as a PROSPECTIVE member sees it. The endpoint behind
  // it deliberately omits gatherings a community keeps to its roster, so the
  // note is what stops a short list from reading as an empty calendar.
  "detail.events.nonMemberNote":
    "Os eventos que esta comunidade reserva a quem faz parte dela não aparecem aqui.",
  "detail.events.loadMore": "Ver mais eventos",
  "detail.events.noUpcoming":
    "Ainda não há eventos no calendário. Volta em breve.",
  "detail.events.past": "Eventos passados",
  "detail.events.recapCta": "Ler retrospetiva",
  "detail.events.rsvpCta": "Confirmar presença",
  "detail.events.host.lead":
    "Ajudas a gerir esta comunidade, por isso podes pôr algo no calendário dela. Escolhe uma data, um sítio e um tamanho, e depois quem o pode ver.",
  "detail.events.host.cta": "Organizar um evento aqui",

  // ── Separador de pessoas / lista (hub completo) ───────────────────────────
  "detail.roster.searchAria": "Pesquisar pessoas",
  "detail.roster.searchPlaceholder":
    "Pesquisa pessoas por nome, papel ou bairro…",
  "detail.roster.verified": "Perfil verificado",
  "detail.roster.alsoIn": "Também faz parte de {names}",
  "detail.roster.connectCta": "Conectar",
  "detail.roster.showingOf_one": "A mostrar {shown} de {count} pessoa",
  "detail.roster.showingOf_other": "A mostrar {shown} de {count} pessoas",
  "detail.roster.searchScopeNote":
    "A pesquisar apenas as pessoas já carregadas. Carrega mais para alargar.",
  "detail.roster.loadMoreCta": "Carregar mais pessoas",
  "detail.roster.loadingMore": "A carregar…",

  // ── Separador de ferramentas de moderação (hub completo) ──────────────────
  // A barra de secções da consola. Banimentos não tem entrada própria: vive
  // dentro de Pessoas, porque um banimento é o estado de um membro.
  "detail.modtools.nav.label": "Secções das ferramentas de moderação",
  "detail.modtools.nav.overview": "Resumo",
  "detail.modtools.nav.requests": "Pedidos",
  "detail.modtools.nav.reports": "Denúncias",
  "detail.modtools.nav.members": "Pessoas",
  "detail.modtools.nav.ratifications": "Segunda assinatura",
  "detail.modtools.nav.invites": "Convites",
  "detail.modtools.nav.support": "Apoio",
  "detail.modtools.nav.history": "Histórico",
  "detail.modtools.nav.card": "Cartão de membro",
  "detail.modtools.nav.danger": "Zona de risco",
  "detail.modtools.nav.spaces": "Espaços",
  "detail.modtools.nav.badges": "Crachás",
  "detail.modtools.overview.attention.label": "A precisar de ti",
  "detail.modtools.overview.attention.requests_one":
    "Uma pessoa está à espera para entrar",
  "detail.modtools.overview.attention.requests_other":
    "{count} pessoas estão à espera para entrar",
  "detail.modtools.overview.attention.reports_one":
    "Uma publicação foi denunciada",
  "detail.modtools.overview.attention.reports_other":
    "{count} publicações foram denunciadas",
  "detail.modtools.overview.attention.support_one":
    "Alguém da QueerPulse ofereceu-vos ajuda",
  "detail.modtools.overview.attention.support_other":
    "{count} ofertas de apoio estão à vossa espera",
  "detail.modtools.overview.attention.clear.title": "Nada à tua espera",
  "detail.modtools.overview.attention.clear.description":
    "Sem pedidos para entrar e sem denúncias. O que aparecer de novo fica aqui.",
  "detail.modtools.insights.label": "Estatísticas da comunidade",
  "detail.modtools.insights.error.title":
    "Não foi possível carregar as estatísticas",
  "detail.modtools.insights.error.description":
    "Algo correu mal ao carregar os números. Tenta novamente.",
  "detail.modtools.insights.error.retryCta": "Tentar novamente",
  "detail.modtools.insights.memberCount": "Pessoas",
  "detail.modtools.insights.newThisWeek": "Novas esta semana",
  "detail.modtools.insights.newThisMonth": "Novas este mês",
  "detail.modtools.insights.postCount": "Publicações",
  "detail.modtools.insights.postsThisWeek": "Publicações esta semana",
  "detail.modtools.insights.activeMembers": "Ativas esta semana",
  "detail.modtools.guidelines.requests.head":
    "O que {name} pede a quem faz parte",
  "detail.modtools.guidelines.reports.head":
    "Avaliado pelos valores partilhados de {name}",
  "detail.modtools.guidelines.empty":
    "{name} ainda não escreveu os seus valores partilhados. A pessoa responsável pode adicioná-los a partir de Editar comunidade.",
  "detail.modtools.joinRequests.label": "Pessoas a pedir para entrar",
  "detail.modtools.joinRequests.empty.title": "Sem pedidos à espera",
  "detail.modtools.joinRequests.empty.description":
    "Está tudo em dia. Os novos pedidos aparecem aqui.",
  "detail.modtools.joinRequests.requestedAgo": "Pedido enviado há {time}",
  "detail.modtools.joinRequests.approveCta": "Aprovar",
  "detail.modtools.joinRequests.declineCta": "Recusar",
  // ENG-41: a fila é paginada, para uma pessoa da moderação chegar a quem
  // pediu para entrar depois da primeira página.
  "detail.modtools.joinRequests.loadMoreCta": "Carregar mais pedidos",
  // O cartão de quem se candidata. Contexto para uma decisão humana: sem
  // totais, sem ordenação, sem recomendação.
  "detail.modtools.joinRequests.applicant.since": "Na QueerPulse desde {date}",
  "detail.modtools.joinRequests.applicant.sharedConnections_one":
    "{count} conexão em comum",
  "detail.modtools.joinRequests.applicant.sharedConnections_other":
    "{count} conexões em comum",
  "detail.modtools.joinRequests.applicant.sharedCommunities_one":
    "{count} comunidade em comum",
  "detail.modtools.joinRequests.applicant.sharedCommunities_other":
    "{count} comunidades em comum",
  "detail.modtools.joinRequests.applicant.involvementLabel":
    "Como quer participar",
  "detail.modtools.joinRequests.applicant.noteLabel": "Nas palavras da pessoa",
  // Recusar. As duas esperas vêm das constantes do backend (ver
  // `joinRequestReview.data.ts`), interpoladas em vez de escritas no texto.
  "detail.modtools.joinRequests.decline.title": "Recusar o pedido de {name}",
  "detail.modtools.joinRequests.decline.kindLabel": "Que tipo de não é este?",
  "detail.modtools.joinRequests.decline.notNow.label": "Agora não",
  "detail.modtools.joinRequests.decline.notAFit.label": "Não encaixa",
  "detail.modtools.joinRequests.decline.reapplyAfterDays":
    "Pode pedir outra vez daqui a {days} dias.",
  "detail.modtools.joinRequests.decline.reasonLabel":
    "Uma nota para quem se candidatou (opcional)",
  "detail.modtools.joinRequests.decline.reasonHint":
    "Quem se candidatou lê isto tal e qual. Deixa de fora o que for só para a restante equipa de moderação.",
  "detail.modtools.joinRequests.decline.reasonPlaceholder":
    "O que gostarias que essa pessoa soubesse.",
  "detail.modtools.joinRequests.decline.confirmCta": "Enviar a recusa",
  "detail.modtools.joinRequests.decline.cancelCta": "Cancelar",
  // PRD-31: o sinal de fuga a bloqueio numa linha da fila de pedidos, e o
  // encaminhamento por trás dele. A COPY NÃO PODE DIZER MAIS DO QUE O SINAL
  // DIZ. Diz que esta pessoa corresponde a alguém que ESTA comunidade barrou,
  // e diz isso como um convite a olhar. Não há pontuação, nível, grau de
  // certeza, conta anterior nem data por trás, um bloqueio noutro sítio do
  // QueerPulse responde não, e nada aqui pode soar a veredito. Os três
  // desfechos são: corresponde, não corresponde, e não deu para verificar. Uma
  // verificação falhada nunca é escrita como sossego.
  "detail.modtools.joinRequests.banEvasion.checking":
    "A verificar a lista de pessoas barradas desta comunidade.",
  "detail.modtools.joinRequests.banEvasion.matched.title":
    "Esta pessoa corresponde a alguém com entrada barrada nesta comunidade",
  "detail.modtools.joinRequests.banEvasion.matched.body":
    "Vê isto como um sinal para verificares e decide por ti. Uma correspondência destas pode estar errada, e és tu quem consegue reconhecer alguém que barraste. Nada mudou no pedido desta pessoa.",
  "detail.modtools.joinRequests.banEvasion.matched.scope":
    "Isto só abrange os bloqueios aplicados pela vossa comunidade. Os bloqueios noutros sítios da QueerPulse não aparecem aqui, e só a equipa da plataforma os pode ver.",
  "detail.modtools.joinRequests.banEvasion.unavailable.title":
    "Não conseguimos fazer esta verificação",
  "detail.modtools.joinRequests.banEvasion.unavailable.body":
    "A verificação não deu resposta para esta pessoa, por isso a pergunta continua em aberto. Isto não é um sinal verde. Tenta outra vez, e diz-nos se continuar a acontecer.",
  "detail.modtools.joinRequests.banEvasion.unavailable.retryCta":
    "Tentar outra vez",
  "detail.modtools.joinRequests.banEvasion.unavailable.retryAria":
    "Tentar outra vez para {name}",
  // Encaminhar. Quem modera a comunidade reconhece, a equipa da plataforma
  // investiga: o botão é a forma de pedir o quadro completo em vez de o
  // receber sem pedir.
  "detail.modtools.joinRequests.banEvasion.escalateHint":
    "A equipa da plataforma vê todas as comunidades e a lista de bloqueios da plataforma, e é isso que aqui vos falta. Perguntar não trava nada e não custa nada a quem está a pedir para entrar.",
  "detail.modtools.joinRequests.banEvasion.escalateCta":
    "Pedir à equipa da plataforma que veja",
  "detail.modtools.joinRequests.banEvasion.escalateAria":
    "Pedir à equipa da plataforma que veja o caso de {name}",
  "detail.modtools.joinRequests.banEvasion.reEscalateCta":
    "Pedir à equipa que volte a ver",
  "detail.modtools.joinRequests.banEvasion.reEscalateAria":
    "Pedir à equipa que volte a ver o caso de {name}",
  "detail.modtools.joinRequests.banEvasion.note.label":
    "Algo que a equipa deva saber (opcional)",
  "detail.modtools.joinRequests.banEvasion.note.hint":
    "Quem lê isto é a equipa da plataforma. A pessoa que pediu para entrar nunca lê. Enviar sem nota nenhuma já é um pedido completo.",
  "detail.modtools.joinRequests.banEvasion.note.placeholder":
    "O que te chamou a atenção.",
  "detail.modtools.joinRequests.banEvasion.note.sendCta":
    "Enviar à equipa da plataforma",
  "detail.modtools.joinRequests.banEvasion.note.cancelCta": "Cancelar",
  "detail.modtools.joinRequests.banEvasion.escalated.title":
    "Com a equipa da plataforma",
  "detail.modtools.joinRequests.banEvasion.escalated.open":
    "Encaminhado para a equipa da plataforma a {date}",
  // Nada avisa quem modera quando a equipa fecha um caso, por isso a copy diz
  // onde voltar a olhar em vez de prometer que vos chega.
  "detail.modtools.joinRequests.banEvasion.escalated.openNote":
    "Agora está com a equipa. Nada vos vai avisar, por isso voltem a esta fila para ver se já foi fechado.",
  "detail.modtools.joinRequests.banEvasion.escalated.resolved":
    "A equipa fechou o encaminhamento que fizeram a {date}",
  // O que a equipa encontrou é o juízo entre comunidades que o sinal de um só
  // bit existe para não revelar: "fechado" quer dizer que alguém olhou, e mais
  // nada.
  "detail.modtools.joinRequests.banEvasion.escalated.resolvedNote":
    "Alguém olhou. O que essa pessoa encontrou fica com a equipa, e a decisão sobre este pedido continua a ser vossa. Voltem a pedir se aparecer algo novo.",
  "detail.modtools.joinRequests.banEvasion.escalated.storedNoteLabel":
    "A nota que a equipa tem",
  "detail.modtools.joinRequests.banEvasion.escalation.checking":
    "A verificar se isto já foi encaminhado.",
  "detail.modtools.joinRequests.banEvasion.escalation.unavailable":
    "Não conseguimos saber se isto já tinha sido encaminhado. Enviar outra vez é seguro: a equipa só mantém um caso aberto por pessoa.",
  // Encaminhar duas vezes com um caso aberto devolve a PRIMEIRA nota, por isso
  // dizemos a quem modera que as palavras ficaram onde as escreveu.
  "detail.modtools.joinRequests.banEvasion.noteReplaced":
    "Esta pessoa já tinha sido encaminhada, por isso a nota que a equipa tem é a primeira. A vossa não foi acrescentada.",
  "detail.modtools.joinRequests.banEvasion.sendFailed":
    "Não conseguimos enviar isso à equipa da plataforma. Tenta outra vez.",
  "detail.modtools.reports.label": "Publicações denunciadas",
  "detail.modtools.reports.empty.title": "Tudo em ordem",
  "detail.modtools.queueError.title": "Não foi possível carregar esta fila",
  "detail.modtools.queueError.description":
    "A fila não carregou, por isso ainda não sabes se há algo pendente. Tenta novamente e avisa-nos se continuar a acontecer.",
  "detail.modtools.queueError.retry": "Tentar novamente",
  "detail.modtools.reports.empty.description":
    "Não há nada denunciado. As pessoas aqui cuidam umas das outras.",
  "detail.modtools.reports.meta":
    "De {author} · denúncia feita por {reporter} · há {time}",
  "detail.modtools.reports.metaAuthor":
    "De {author} · denúncia feita há {time}",
  "detail.modtools.reports.metaErasedAuthor":
    "De uma conta entretanto removida · denúncia feita há {time}",
  "detail.modtools.reports.severity.emergency": "Emergência",
  "detail.modtools.reports.severity.high": "Prioridade alta",
  "detail.modtools.reports.severity.medium": "Prioridade média",
  "detail.modtools.reports.severity.low": "Prioridade baixa",
  "detail.modtools.reports.overdue": "Fora do prazo de resposta",
  "detail.modtools.reports.state.hidden": "Escondido das pessoas neste momento",
  "detail.modtools.reports.state.removed": "Já removido",
  "detail.modtools.reports.state.deleted": "Já apagado",
  "detail.modtools.reports.excerptTruncated":
    "Só estás a ver o início. Abre o tópico para ler o resto antes de decidires.",
  "detail.modtools.reports.contentMissing":
    "A publicação ou resposta em causa já não existe. Ignorar encerra a denúncia.",
  "detail.modtools.reports.openThread": "Abrir o tópico",
  "detail.modtools.reports.openThreadLabel": "Abrir o tópico desta denúncia",
  "detail.modtools.reports.removeCta": "Remover",
  "detail.modtools.reports.dismissCta": "Ignorar",
  "detail.modtools.reports.escalateCta": "Enviar à equipa da plataforma",
  "detail.modtools.reports.staffOnlyNote":
    "Esta denúncia é sobre exposição forçada ou divulgação de dados pessoais. Estes casos são decididos pela equipa da plataforma, que tem formação para isso, por isso aqui só podes encaminhá-la.",
  // Sem uso desde a TS-08: remover uma resposta passa agora pela própria
  // denúncia, tal como remover uma publicação. Mantida para que nada que ainda
  // a resolva mostre a chave em bruto.
  "detail.modtools.members.label": "Pessoas",
  "detail.modtools.members.makeModCta": "Tornar mod",
  "detail.modtools.members.demoteCta": "Remover como mod",
  "detail.modtools.members.makeCoOwnerCta": "Tornar cotitular",
  "detail.modtools.members.removeCoOwnerCta": "Remover cotitular",
  "detail.modtools.members.coOwnerNote":
    "Quem é cotitular partilha os teus poderes aqui: rever pedidos de entrada, moderar publicações, editar a comunidade e gerir as pessoas. Oferecer a gestão, arquivar a comunidade e mudar o papel de quem é cotitular continuam a ser só teus.",
  "detail.modtools.members.removeCta": "Remover da comunidade",
  "detail.modtools.members.ownerTag": "Responsável",
  "detail.modtools.members.actionsAria": "Ações para {name}",
  "detail.modtools.toast.approved":
    "Pedido de {name} aprovado. Dá-lhe as boas-vindas.",
  "detail.modtools.toast.declined":
    "O pedido de {name} não foi aprovado desta vez.",
  "detail.modtools.toast.postRemoved":
    "Publicação removida. Já avisámos quem a escreveu.",
  "detail.modtools.toast.reportDismissed": "Denúncia ignorada.",
  "detail.modtools.toast.reportEscalated":
    "Enviada à equipa da plataforma, que trata do resto.",
  "detail.modtools.toast.promoted": "{name} é agora mod.",
  "detail.modtools.toast.demoted": "{name} deixou de ser mod.",
  "detail.modtools.toast.coOwnerGranted": "{name} é agora cotitular.",
  "detail.modtools.toast.coOwnerRevoked":
    "{name} deixou de ser cotitular e continua na comunidade.",
  "detail.modtools.toast.removed": "Removeste {name} da comunidade.",
  "detail.modtools.confirm.removeMember.title": "Remover {name} da comunidade?",
  // Uma remoção barra o regresso, e uma remoção sem prazo é um pedido de
  // bloqueio PERMANENTE, que passa a precisar de duas assinaturas (PRD-25).
  "detail.modtools.confirm.removeMember.body":
    "Deixa de ter acesso às publicações, eventos e pessoas daqui e não pode voltar durante um período definido. Para o bloqueio ser para sempre, é preciso a assinatura de outra pessoa responsável, cotitular ou moderadora. Depois vais saber em que resultou esta remoção.",
  "detail.modtools.confirm.removeMember.confirmCta": "Remover pessoa",
  "detail.modtools.confirm.grantCoOwner.title": "Tornar {name} cotitular?",
  "detail.modtools.confirm.grantCoOwner.body":
    "Passa a poder fazer tudo o que tu fazes nesta comunidade, à exceção de oferecer a gestão, arquivá-la e mudar o papel de outra pessoa cotitular. Podes reverter quando quiseres.",
  "detail.modtools.confirm.grantCoOwner.confirmCta": "Tornar cotitular",
  "detail.modtools.confirm.revokeCoOwner.title":
    "Remover {name} como cotitular?",
  "detail.modtools.confirm.revokeCoOwner.body":
    "Mantém o lugar na comunidade e perde os poderes de cotitular. Podes voltar a dar-lhe esse papel mais tarde.",
  "detail.modtools.confirm.revokeCoOwner.confirmCta": "Remover cotitular",
  "detail.modtools.confirm.removePost.title": "Remover esta publicação?",
  "detail.modtools.confirm.removePost.body":
    "Deixa de estar visível para toda a gente e a denúncia sai da tua fila. O teu motivo fica registado na denúncia, para que a decisão possa ser lida mais tarde. Não é possível anular aqui.",
  "detail.modtools.confirm.removePost.confirmCta": "Remover",
  "detail.modtools.confirm.removePost.reasonLabel": "O que isto infringe",
  "detail.modtools.confirm.removePost.noteLabel": "Motivo da remoção",
  "detail.modtools.confirm.removePost.notePlaceholder":
    "Diz o que aconteceu, pelas tuas palavras.",

  // ── Zona de risco (separador de ferramentas de moderação, hub completo) ───
  "detail.dangerZone.heading": "Zona de risco",
  "detail.dangerZone.errorToast": "Algo correu mal. Tenta novamente.",
  "detail.dangerZone.freeze.label": "Congelar a comunidade",
  "detail.dangerZone.freeze.text":
    "Pausa novas publicações e pedidos de entrada enquanto as coisas assentam. As pessoas ainda podem ler.",
  "detail.dangerZone.freeze.cta": "Congelar",
  "detail.dangerZone.freeze.successToast": "{name} foi congelada.",
  "detail.dangerZone.freeze.confirm.title": "Congelar {name}?",
  "detail.dangerZone.freeze.confirm.body":
    "As pessoas não vão poder publicar nem entrar enquanto a comunidade estiver congelada. Podes descongelar quando quiseres.",
  "detail.dangerZone.freeze.confirm.cancel": "Cancelar",
  "detail.dangerZone.freeze.confirm.confirmCta": "Congelar comunidade",
  "detail.dangerZone.archive.label": "Arquivar a comunidade",
  "detail.dangerZone.archive.text":
    "Fecha a comunidade definitivamente. Fica visível em modo só de leitura; ninguém pode publicar, entrar ou geri-la.",
  "detail.dangerZone.archive.cta": "Arquivar",
  "detail.dangerZone.archive.successToast": "{name} foi arquivada.",
  "detail.dangerZone.archive.confirm.title": "Arquivar {name}?",
  "detail.dangerZone.archive.confirm.body":
    "Isto fecha a comunidade definitivamente. Fica só de leitura e não pode ser reaberta. Não é possível desfazer esta ação.",
  "detail.dangerZone.archive.confirm.cancel": "Cancelar",
  "detail.dangerZone.archive.confirm.confirmCta": "Arquivar comunidade",
  "detail.dangerZone.transfer.confirm.cancel": "Cancelar",
  "detail.dangerZone.transfer.confirm.empty":
    "Ainda não há mais ninguém na comunidade a quem a possas passar.",
  // PRD-149. The transfer picker searches the SERVER (`roster?q=`) instead of
  // filtering the pages already loaded, so an owner of a 200-member community
  // finds their successor by typing rather than by pressing Load more nine
  // times. `searchMatches` is read by a visually hidden live region.
  "detail.dangerZone.transfer.confirm.searchAria":
    "Pesquisar pessoas desta comunidade",
  "detail.dangerZone.transfer.confirm.searchErrorTitle":
    "Não conseguimos pesquisar na lista de pessoas",
  "detail.dangerZone.transfer.confirm.searchErrorBody":
    "As pessoas abaixo são as que já estavam carregadas. Tenta a pesquisa outra vez.",
  "detail.dangerZone.transfer.confirm.searchMatches_one":
    "{count} pessoa corresponde",
  "detail.dangerZone.transfer.confirm.searchMatches_other":
    "{count} pessoas correspondem",
  "detail.dangerZone.transfer.confirm.searchPlaceholder": "Pesquisa pessoas…",

  // ── Ferramentas de moderação · tendências (12 semanas) ────────────────────
  "detail.modtools.insights.trend.membersLabel": "Novas pessoas por semana",
  "detail.modtools.insights.trend.postsLabel": "Publicações por semana",
  "detail.modtools.insights.trend.rising":
    "A subir. {recent} nas últimas {weeks} semanas, face a {previous} nas {weeks} anteriores.",
  "detail.modtools.insights.trend.steady":
    "Estável. {recent} nas últimas {weeks} semanas, face a {previous} nas {weeks} anteriores.",
  "detail.modtools.insights.trend.falling":
    "A descer. {recent} nas últimas {weeks} semanas, face a {previous} nas {weeks} anteriores.",
  "detail.modtools.insights.trend.quiet":
    "Sem movimento. Nada registado nas últimas {total} semanas.",
  "detail.modtools.insights.trend.note":
    "Totais semanais de toda a comunidade. A atividade de cada pessoa continua privada.",

  // ── Ferramentas de moderação · lista de bloqueios ─────────────────────────
  // OPS-05: o que a equipa da plataforma ofereceu a esta comunidade, e as duas
  // respostas que a moderação pode dar.
  "detail.modtools.support.label": "Apoio da QueerPulse",
  "detail.modtools.support.intro":
    "Quando a equipa da plataforma acha que esta comunidade pode precisar de uma ajuda, di-lo aqui. Aceitem o que vos servir e recusem o resto.",
  "detail.modtools.support.option.message":
    "Alguém da equipa da plataforma escreve-vos diretamente",
  "detail.modtools.support.option.buddy":
    "Uma pessoa da equipa acompanha-vos durante duas semanas",
  "detail.modtools.support.option.toolkit":
    "O guia de desanuviamento, partilhado com a vossa moderação",
  "detail.modtools.support.option.recruit":
    "Ajuda a encontrar mais uma pessoa para moderar convosco",
  "detail.modtools.support.status.new": "À vossa espera",
  "detail.modtools.support.status.acknowledged": "Aceite",
  "detail.modtools.support.status.declined": "Recusado",
  "detail.modtools.support.byOn": "Oferecido por {name} a {date}",
  "detail.modtools.support.note": "Nota: {note}",
  "detail.modtools.support.answeredOn": "Responderam a {date}.",
  "detail.modtools.support.formerStaff": "Alguém da QueerPulse",
  "detail.modtools.support.acceptCta": "Sim, por favor",
  "detail.modtools.support.declineCta": "Agora não",
  "detail.modtools.support.acceptedToast":
    "Aceite. A equipa da plataforma vê a vossa resposta.",
  "detail.modtools.support.declinedToast":
    "Recusado. A equipa da plataforma vê a vossa resposta.",
  "detail.modtools.support.errorToast":
    "A resposta não ficou guardada. Tenta de novo.",
  "detail.modtools.support.empty.title": "Ainda sem ofertas",
  "detail.modtools.support.empty.description":
    "Ninguém da equipa da plataforma ofereceu apoio a esta comunidade. Se o fizerem, aparece aqui.",
  "detail.modtools.bans.label": "Pessoas barradas desta comunidade",
  "detail.modtools.bans.intro":
    "Todos os bloqueios em vigor, do mais recente para o mais antigo. Levantar um bloqueio reabre a porta desta comunidade.",
  "detail.modtools.bans.empty.title": "Não há bloqueios em vigor",
  "detail.modtools.bans.empty.description":
    "Os bloqueios aplicados quando removes alguém da comunidade aparecem aqui.",
  "detail.modtools.bans.formerMember": "Alguém que já cá esteve",
  "detail.modtools.bans.byOn": "Bloqueio aplicado por {name} a {date}.",
  "detail.modtools.bans.byGoneOn":
    "Bloqueio aplicado a {date}. Quem o aplicou já saiu.",
  "detail.modtools.bans.reason": "Motivo registado: {reason}",
  "detail.modtools.bans.noReason": "Não ficou registado nenhum motivo.",
  "detail.modtools.bans.liftCta": "Levantar bloqueio",
  "detail.modtools.bans.erasedNote":
    "Esta conta foi eliminada, por isso já não há ninguém para readmitir.",
  "detail.modtools.bans.confirm.title": "Levantar o bloqueio de {name}?",
  "detail.modtools.bans.confirm.body":
    "Isto reabre a porta: {name} pode voltar a pedir para entrar. A lista de pessoas fica como está, por isso volta a entrar como qualquer outra pessoa.",
  "detail.modtools.bans.confirm.confirmCta": "Levantar bloqueio",
  "detail.modtools.bans.liftedToast": "O bloqueio de {name} foi levantado.",
  "detail.modtools.bans.errorToast":
    "Não foi possível levantar esse bloqueio. Tenta novamente.",
  // PRD-25. Um bloqueio com data de fim e uma proposta de permanência aberta
  // é uma decisão diferente de um bloqueio já fechado.
  "detail.modtools.bans.pendingRatificationNote":
    "Alguém pediu que este bloqueio passe a permanente, e o pedido está à espera da assinatura de outra pessoa responsável, cotitular ou moderadora. Até alguém assinar, vale o prazo acima.",
  "detail.modtools.bans.openRatificationCta": "Ver a proposta",

  // ── Ferramentas de moderação · duração de um bloqueio e revisão ───────────
  "detail.modtools.ban.term.permanent": "Permanente",
  "detail.modtools.ban.term.until": "Até {date}",
  "detail.modtools.ban.term.served": "Cumprido · terminou a {date}",
  "detail.modtools.ban.term.pendingRatification":
    "Bloqueio permanente proposto",
  "detail.modtools.ban.editCta": "Editar bloqueio",
  "detail.modtools.ban.edit.title": "O bloqueio de {name}",
  "detail.modtools.ban.edit.sub":
    "Define quanto tempo dura, indica a regra da casa em que assenta e reescreve o motivo registado.",
  "detail.modtools.ban.edit.durationLegend": "Quanto tempo dura",
  // Ver o comentario na versao EN.
  "detail.modtools.takedown.cancelCta": "Cancelar",
  "detail.modtools.takedown.confirmCta": "Remover",
  "detail.modtools.takedown.errorToast":
    "Não foi possível concluir. Tenta outra vez daqui a pouco.",
  "detail.modtools.takedown.noteHint":
    "Só quem é responsável, cotitular ou modera vê isto. Nunca é enviado a quem escreveu e fica no histórico de governação.",
  "detail.modtools.takedown.noteLabel": "Nota para a moderação",
  "detail.modtools.takedown.notePlaceholder":
    "O que o resto da equipa deve saber.",
  "detail.modtools.takedown.post.body":
    "Deixa de estar visível para toda a gente aqui. Quem escreveu recebe um aviso e lê o que escreveres abaixo, por isso escreve a pensar nessa pessoa. A moderação pode repor a publicação.",
  "detail.modtools.takedown.post.successToast":
    "A publicação foi removida e quem a escreveu recebeu um aviso.",
  "detail.modtools.takedown.post.title": "Remover esta publicação?",
  "detail.modtools.takedown.reasonHint":
    "A pessoa lê isto tal e qual, e é a única coisa que recebe. Se deixares em branco, a publicação sai na mesma e a pessoa fica a saber disso.",
  "detail.modtools.takedown.reasonLabel": "O que a pessoa vai ler",
  "detail.modtools.takedown.reasonPlaceholder":
    "Diz o que aconteceu, pelas tuas palavras.",
  "detail.modtools.takedown.reply.body":
    "Deixa de estar visível para toda a gente aqui. Quem escreveu recebe um aviso e lê o que escreveres abaixo, por isso escreve a pensar nessa pessoa. A moderação pode repor a resposta.",
  "detail.modtools.takedown.reply.successToast":
    "A resposta foi removida e quem a escreveu recebeu um aviso.",
  "detail.modtools.takedown.reply.title": "Remover esta resposta?",
  "detail.modtools.ban.edit.days_one": "{count} dia",
  "detail.modtools.ban.edit.days_other": "{count} dias",
  "detail.modtools.ban.edit.permanent": "Permanente",
  "detail.modtools.ban.edit.durationHint":
    "Um bloqueio com data de fim levanta-se sozinho quando o tempo acabar, por isso ninguém tem de se lembrar de o levantar.",
  "detail.modtools.ban.edit.reasonLegend": "Motivo registado",
  "detail.modtools.ban.edit.reasonPlaceholder":
    "O que aconteceu, pelas tuas palavras.",
  "detail.modtools.ban.edit.reasonHint":
    "Até 500 caracteres. Fica junto à decisão, para que quem a analisar mais tarde perceba em que assentou.",
  "detail.modtools.ban.edit.cancel": "Cancelar",
  "detail.modtools.ban.edit.saveCta": "Guardar alterações",
  "detail.modtools.ban.edit.savedToast": "O bloqueio de {name} foi atualizado.",
  "detail.modtools.ban.edit.errorToast":
    "Não foi possível guardar essa alteração. Tenta novamente.",
  // PRD-25. Escolher Permanente já não torna nada permanente: pede uma
  // segunda assinatura de quem é responsável, cotitular ou modera, e a data
  // de fim fica onde está até alguém assinar.
  "detail.modtools.ban.edit.permanentPropose":
    "Permanente (pede uma segunda assinatura)",
  "detail.modtools.ban.edit.permanentHint":
    "Um bloqueio permanente precisa de duas pessoas. Ao guardar, pedes a outra pessoa responsável, cotitular ou moderadora que assine, e a data de fim fica exatamente onde está até isso acontecer.",
  "detail.modtools.ban.edit.proposedToast":
    "Pediste que o bloqueio de {name} passe a permanente. Fica à espera de uma segunda assinatura e a data de fim mantém-se.",
  "detail.modtools.ban.edit.noSecondSignatoryToast":
    "Um bloqueio permanente precisa de uma segunda assinatura e esta comunidade não tem mais ninguém que a possa dar. O bloqueio mantém a data de fim. Define um prazo mais longo.",

  // ── Ferramentas de moderação · bloqueios permanentes à espera de uma
  //    segunda assinatura (PRD-25) ─────────────────────────────────────────
  // A pessoa é removida e barrada pelo prazo de recurso desde o primeiro
  // segundo. Só a PERMANÊNCIA espera, e todas as frases aqui têm de o dizer:
  // quem pensar que não fazer nada readmite a pessoa recusa por omissão.
  "detail.modtools.ratifications.label":
    "Bloqueios permanentes à espera de uma segunda assinatura",
  "detail.modtools.ratifications.intro":
    "Um bloqueio permanente precisa de duas pessoas. Quem o pediu não o pode assinar, por isso fica aqui à espera de outra pessoa responsável, cotitular ou moderadora. A pessoa já saiu da comunidade e já está barrada, e isso mantém-se decida-se o que se decidir aqui.",
  "detail.modtools.ratifications.windowNote":
    "Uma proposta tem {hours} horas. Se ninguém assinar nesse tempo, caduca e o bloqueio fica em {days} dias, terminando sozinho. Nada nesta secção readmite alguém mais cedo.",
  "detail.modtools.ratifications.error.title":
    "Não conseguimos carregar o que está à espera",
  "detail.modtools.ratifications.error.description":
    "A lista não carregou, por isso não sabes se está vazia: pode haver um bloqueio permanente à tua espera agora mesmo. Tenta novamente.",
  "detail.modtools.ratifications.error.retry": "Tentar novamente",
  "detail.modtools.ratifications.empty.title":
    "Não há nada à espera de assinatura",
  "detail.modtools.ratifications.empty.description":
    "Quando alguém aqui pedir um bloqueio permanente, fica nesta secção à espera de uma segunda pessoa responsável, cotitular ou moderadora que o assine.",
  "detail.modtools.ratifications.title": "Bloqueio permanente de {name}",
  "detail.modtools.ratifications.lapsed": "Caducou",
  "detail.modtools.ratifications.lapsesAt": "Caduca a {date}",
  "detail.modtools.ratifications.askedBy": "{name} pediu isto a {date}.",
  "detail.modtools.ratifications.askedByGone":
    "Pedido a {date}. Quem pediu já saiu.",
  "detail.modtools.ratifications.noNote": "Não ficou escrito nenhum motivo.",
  "detail.modtools.ratifications.serving":
    "Neste momento: fora da comunidade e sem poder voltar até {date}.",
  "detail.modtools.ratifications.servingPermanent":
    "Neste momento: fora da comunidade, com um bloqueio sem data de fim.",
  "detail.modtools.ratifications.ifNobodySigns":
    "Se ninguém assinar, isto caduca e o bloqueio fica em {days} dias, terminando sozinho. Deixar ficar não readmite a pessoa mais cedo.",
  "detail.modtools.ratifications.lapsedNote":
    "Ninguém assinou a tempo, por isso esta proposta caducou. O bloqueio fica em {days} dias e termina sozinho.",
  "detail.modtools.ratifications.ownProposal":
    "Foste tu que pediste este bloqueio, por isso não podes ser tu a assiná-lo. Precisa de outra pessoa responsável, cotitular ou moderadora.",
  "detail.modtools.ratifications.ratifyCta": "Confirmar o bloqueio permanente",
  "detail.modtools.ratifications.declineCta": "Recusar",
  "detail.modtools.ratifications.ratifiedToast":
    "O bloqueio de {name} é agora permanente.",
  "detail.modtools.ratifications.declinedToast":
    "Recusaste o bloqueio permanente de {name}. O bloqueio fica em {days} dias.",
  "detail.modtools.ratifications.errorToast":
    "Não foi possível registar essa decisão. Tenta novamente.",
  "detail.modtools.ratifications.refusal.ownProposal":
    "Foste tu que pediste este bloqueio, por isso não podes ser tu a assiná-lo.",
  "detail.modtools.ratifications.refusal.alreadyDecided":
    "Este pedido já foi decidido, caducou ou o bloqueio foi levantado entretanto.",
  "detail.modtools.ratifications.refusal.gone":
    "Esta proposta já não está aqui.",
  "detail.modtools.ratifications.confirm.ratifyTitle":
    "Tornar permanente o bloqueio de {name}?",
  "detail.modtools.ratifications.confirm.declineTitle":
    "Recusar o bloqueio permanente de {name}?",
  "detail.modtools.ratifications.confirm.ratifyBody":
    "A tua é a segunda das duas assinaturas necessárias. O bloqueio perde a data de fim e {name} não pode voltar a esta comunidade. Levantá-lo mais tarde é uma decisão à parte, que qualquer pessoa responsável, cotitular ou moderadora pode tomar.",
  "detail.modtools.ratifications.confirm.declineBody":
    "{name} continua fora da comunidade e com o bloqueio ativo. O bloqueio mantém a data de fim que já tem, {days} dias a contar de quando foi aplicado, e termina sozinho nessa data. Escreve porquê, para quem pediu poder ler.",
  "detail.modtools.ratifications.confirm.noteLabel": "A tua nota",
  "detail.modtools.ratifications.confirm.ratifyNotePlaceholder":
    "Opcional. O que quiseres que fique junto à decisão.",
  "detail.modtools.ratifications.confirm.declineNotePlaceholder":
    "Porque é que não assinas isto.",
  "detail.modtools.ratifications.confirm.noteHint":
    "Até 2000 caracteres. Fica registada com a tua decisão e quem pediu pode lê-la.",
  "detail.modtools.ratifications.confirm.cancel": "Cancelar",

  // ── Ferramentas de moderação · o que a remoção fez mesmo (PRD-25) ─────────
  // A rota responde com a sua própria frase e o diálogo mostra-a sem editar,
  // porque é o servidor que sabe em qual dos três resultados a remoção caiu.
  "detail.modtools.removalOutcome.pending.title":
    "À espera de uma segunda assinatura",
  "detail.modtools.removalOutcome.pending.body":
    "A remoção está feita e o bloqueio já está em vigor. A parte permanente continua em aberto: tem de assinar outra pessoa responsável, cotitular ou moderadora, e não podes assinar a tua própria proposta. Se ninguém assinar, o bloqueio mantém a data de fim e termina sozinho.",
  "detail.modtools.removalOutcome.pending.lapsesAt":
    "A proposta caduca a {date} se ninguém a tiver assinado até lá.",
  "detail.modtools.removalOutcome.noSecond.title":
    "Este bloqueio não pode ficar permanente aqui",
  "detail.modtools.removalOutcome.noSecond.body":
    "Um bloqueio permanente precisa de duas assinaturas e esta comunidade não tem mais ninguém que possa dar a segunda. A remoção mantém-se e o bloqueio também, até à data abaixo. Para barrar alguém permanentemente, esta comunidade precisa de outra pessoa responsável, cotitular ou moderadora.",
  "detail.modtools.removalOutcome.servingUntil": "Não pode voltar até {date}.",
  "detail.modtools.removalOutcome.closeCta": "Fechar",
  "detail.modtools.removalOutcome.openQueueCta": "Abrir a fila",

  // ── Ferramentas de moderação · a regra da casa citada numa ação ───────────
  "detail.modtools.rule.legend": "Regra da casa citada",
  "detail.modtools.rule.noneWritten":
    "Esta comunidade ainda não escreveu regras da casa, por isso não há nada para citar.",
  "detail.modtools.rule.noneOption": "Sem regra citada",
  "detail.modtools.rule.option": "Regra {number}: {text}",
  "detail.modtools.rule.hint":
    "Citar uma regra é opcional. Escolhe aquela em que esta decisão assenta, quando houver uma que sirva.",
  "detail.modtools.rule.citation": "Regra da casa {number}",
  "detail.modtools.rule.stale":
    "As regras mudaram desde então. Esta é a regra {number} tal como estava na versão {version}.",

  // ── Ferramentas de moderação · convidar pessoas ───────────────────────────
  "detail.modtools.invites.label": "Convidar pessoas",
  "detail.modtools.invites.intro":
    "Escolhe pessoas com quem tens conexão e envia-lhes um convite para esta comunidade, até {max} de cada vez. Um convite é uma mensagem que podem aceitar ou deixar ficar. Entrar continua a ser decisão delas.",
  "detail.modtools.invites.searchPlaceholder": "Pesquisa nas tuas conexões…",
  "detail.modtools.invites.selectedCount": "{selected} de {max} selecionadas",
  "detail.modtools.invites.sendCta": "Enviar convites",
  "detail.modtools.invites.errorToast":
    "Não foi possível enviar esses convites. Tenta novamente.",
  "detail.modtools.invites.empty.title": "Não há mais ninguém para convidar",
  "detail.modtools.invites.empty.description":
    "Todas as tuas conexões já estão cá ou têm um convite ou pedido em aberto.",
  "detail.modtools.invites.result.invited": "Convites enviados ({total})",
  "detail.modtools.invites.result.skipped": "Ignoradas ({total})",
  "detail.modtools.invites.result.skipRow": "{name}: {reason}",
  "detail.modtools.invites.result.note":
    "Quem aparece em Ignoradas ficou de fora e não recebeu nada. Cada pessoa convidada decide por si se quer entrar.",
  // PRD-140. Ver o comentario na versao EN.
  "detail.modtools.invites.pending.empty": "Não há convites à espera.",
  "detail.modtools.invites.pending.emptyDescription":
    "Os convites que enviares no formulário acima ficam aqui à espera de resposta.",
  "detail.modtools.invites.pending.errorToast":
    "Não foi possível retirar esse convite. Tenta novamente.",
  "detail.modtools.invites.pending.intro":
    "Pessoas com um convite em aberto que ainda não responderam.",
  "detail.modtools.invites.pending.label": "Convites à espera",
  "detail.modtools.invites.pending.revokeAriaLabel":
    "Retirar o convite para {name}",
  "detail.modtools.invites.pending.revokeConfirm.body":
    "O convite deixa de funcionar. Ninguém recebe aviso de que foi retirado.",
  "detail.modtools.invites.pending.revokeConfirm.title":
    "Retirar este convite?",
  "detail.modtools.invites.pending.revokeCta": "Retirar",
  "detail.modtools.invites.pending.revokedToast": "Convite retirado.",
  "detail.modtools.invites.pending.sentBy": "Convite de {name}",
  "detail.modtools.invites.pending.sentByGone":
    "Convite de alguém da moderação que já saiu",
  "detail.modtools.invites.skip.unknownMember": "Não encontrámos esta pessoa.",
  "detail.modtools.invites.skip.self": "Esta é a tua própria conta.",
  "detail.modtools.invites.skip.systemAccount":
    "Esta é uma conta da plataforma.",
  "detail.modtools.invites.skip.alreadyMember": "Já está nesta comunidade.",
  "detail.modtools.invites.skip.pendingRequest":
    "Já pediu para entrar. Responde-lhe na fila de pedidos acima.",
  // Ver o comentario na versao EN.
  "detail.modtools.invites.skip.alreadyInvited": "Já tem um convite à espera.",
  "detail.modtools.invites.skip.banned":
    "Tem um bloqueio ativo nesta comunidade.",
  "detail.modtools.invites.skip.notConnected": "Não é uma das tuas conexões.",
  "detail.modtools.invites.skip.notParentMember":
    "Não está na comunidade principal.",

  // ── Zona de perigo · o teu papel + ausência de quem é responsável ─────────

  // ── Ferramentas de moderação · histórico de governação (PRD-26) ───────────
  "detail.modtools.history.label": "Histórico de governação",
  "detail.modtools.history.intro":
    "Todas as ações de governação registadas nesta comunidade, das mais recentes para as mais antigas. É o servidor que escreve estas entradas e ninguém as pode editar ou apagar, aqui ou noutro sítio qualquer.",
  "detail.modtools.history.filterLabel": "Filtrar por ação",
  "detail.modtools.history.allActions": "Todas as ações",
  "detail.modtools.history.staffOnly.title":
    "Só a equipa desta comunidade lê isto",
  "detail.modtools.history.staffOnly.description":
    "O histórico de governação é para quem é responsável, cotitular ou modera esta comunidade.",
  "detail.modtools.history.error.title":
    "Não foi possível carregar o histórico",
  "detail.modtools.history.error.description":
    "Algo correu mal ao carregar o histórico. O que esta comunidade tem registado continua desconhecido até isto carregar. Tenta novamente e avisa-nos se continuar a acontecer.",
  "detail.modtools.history.error.retry": "Tentar novamente",
  "detail.modtools.history.empty.title": "Ainda não há nada registado",
  "detail.modtools.history.empty.description":
    "Mudanças de papel, remoções, bloqueios, transferências de titularidade, congelamentos e alterações de definições aparecem aqui no momento em que acontecem.",
  "detail.modtools.history.emptyFiltered.title": "Nada deste tipo",
  "detail.modtools.history.emptyFiltered.description":
    "Esta comunidade tem histórico de governação e nada corresponde à ação que escolheste. Limpa o filtro para ler o histórico todo.",
  "detail.modtools.history.clearFilterCta": "Limpar o filtro",
  "detail.modtools.history.pagerMeta": "{start} a {end} de {total}",
  "detail.modtools.history.pagerPage": "Página {page} de {pageCount}",
  "detail.modtools.history.prevPage": "Página anterior",
  "detail.modtools.history.nextPage": "Página seguinte",

  "detail.modtools.history.action.role_changed": "Papel alterado",
  "detail.modtools.history.action.member_removed": "Pessoa removida",
  "detail.modtools.history.action.member_banned": "Pessoa barrada",
  "detail.modtools.history.action.member_ban_proposed":
    "Bloqueio permanente proposto",
  "detail.modtools.history.action.member_ban_ratified":
    "Bloqueio permanente assinado",
  "detail.modtools.history.action.member_ban_declined":
    "Bloqueio permanente recusado",
  "detail.modtools.history.action.member_ban_hold_expired":
    "Bloqueio permanente caducou sem assinatura",
  "detail.modtools.history.action.ban_lifted": "Bloqueio levantado",
  "detail.modtools.history.action.ownership_transferred":
    "Titularidade transferida",
  "detail.modtools.history.action.owner_auto_promoted":
    "Promoção automática a responsável",
  "detail.modtools.history.action.frozen": "Congelada",
  "detail.modtools.history.action.unfrozen": "Descongelada",
  "detail.modtools.history.action.archived": "Arquivada",
  "detail.modtools.history.action.unarchived": "Desarquivada",
  "detail.modtools.history.action.settings_changed": "Definições alteradas",
  "detail.modtools.history.action.card_program_enabled":
    "Programa de cartão ativado",
  "detail.modtools.history.action.card_program_disabled":
    "Programa de cartão desativado",
  "detail.modtools.history.action.card_suspended": "Cartão suspenso",
  "detail.modtools.history.action.card_revoked": "Cartão revogado",
  "detail.modtools.history.action.card_reinstated": "Cartão reposto",
  "detail.modtools.history.action.card_replaced": "Cartão reemitido",
  "detail.modtools.history.action.support_offered": "Apoio oferecido",
  "detail.modtools.history.action.support_offer_answered":
    "Resposta a oferta de apoio",
  "detail.modtools.history.action.badge_created": "Crachá criado",
  "detail.modtools.history.action.badge_updated": "Crachá alterado",
  "detail.modtools.history.action.badge_deleted": "Crachá apagado",
  "detail.modtools.history.action.gift_sent": "Presente enviado",
  "detail.modtools.history.action.gift_removed": "Presente removido",

  "detail.modtools.history.summary.role_changed": "O papel de {name} mudou",
  "detail.modtools.history.summary.member_removed":
    "Remoção de {name} da lista de pessoas",
  "detail.modtools.history.summary.member_left": "{name} saiu da comunidade",
  "detail.modtools.history.summary.member_banned":
    "{name} ficou com a entrada vedada nesta comunidade",
  "detail.modtools.history.summary.ban_lifted":
    "O bloqueio de {name} foi levantado",
  "detail.modtools.history.summary.ownership_transferred":
    "{name} passou a ser responsável pela comunidade",
  "detail.modtools.history.summary.owner_auto_promoted":
    "{name} passou a ser responsável pela comunidade automaticamente",
  "detail.modtools.history.summary.frozen": "A comunidade foi congelada",
  "detail.modtools.history.summary.unfrozen": "O congelamento foi levantado",
  "detail.modtools.history.summary.archived": "A comunidade foi arquivada",
  "detail.modtools.history.summary.unarchived":
    "A comunidade foi recuperada do arquivo",
  "detail.modtools.history.summary.settings_changed":
    "As definições da comunidade mudaram",
  "detail.modtools.history.summary.card_program_enabled":
    "O programa de cartão de membro foi ativado",
  "detail.modtools.history.summary.card_program_disabled":
    "O programa de cartão de membro foi desativado",
  "detail.modtools.history.summary.card_suspended":
    "O cartão de membro de {name} foi suspenso",
  "detail.modtools.history.summary.card_revoked":
    "O cartão de membro de {name} foi revogado",
  "detail.modtools.history.summary.card_reinstated":
    "O cartão de membro de {name} foi reposto",
  "detail.modtools.history.summary.card_replaced":
    "O cartão de membro de {name} foi reemitido",
  "detail.modtools.history.summary.support_offered":
    "A equipa da QueerPulse ofereceu apoio a esta comunidade",
  "detail.modtools.history.summary.support_offer_answered":
    "A moderação respondeu a uma oferta de apoio",
  "detail.modtools.history.summary.badge_created":
    "O crachá {badge} foi criado",
  "detail.modtools.history.summary.badge_updated":
    "O crachá {badge} foi editado",
  "detail.modtools.history.summary.badge_deleted":
    "O crachá {badge} foi apagado",
  "detail.modtools.history.summary.gift_sent": "{name} recebeu um presente",
  "detail.modtools.history.summary.gift_removed":
    "Foi removido um presente a {name}",
  "detail.modtools.history.summary.gift_removedByTeam":
    "A nossa equipa removeu um presente",
  "detail.modtools.history.summary.unknown": "{action}",
  "detail.modtools.history.summary.unknownWithTarget": "{action}: {name}",

  "detail.modtools.history.formerMember": "Alguém que já cá esteve",
  "detail.modtools.history.byLine": "por {name}",
  "detail.modtools.history.byPlatform": "pela equipa da QueerPulse",
  "detail.modtools.history.unattributed": "Sem pessoa identificada",
  "detail.modtools.history.onDate": "a {date} às {time}",
  "detail.modtools.history.platform.label": "Ação da plataforma",
  "detail.modtools.history.platform.note":
    "A equipa da QueerPulse fez isto do lado da plataforma, sobrepondo-se a quem é responsável e a quem modera esta comunidade.",

  "detail.modtools.history.detail.role": "Papel",
  "detail.modtools.history.detail.note": "Nota",
  "detail.modtools.history.detail.reason": "Motivo",
  "detail.modtools.history.detail.bannedAt": "Bloqueio aplicado",
  "detail.modtools.history.detail.cardSerial": "Cartão",
  "detail.modtools.history.detail.badgeName": "Crachá",
  "detail.modtools.history.detail.holderCount": "Pessoas que o perderam",
  "detail.modtools.history.detail.giftKey": "Presente",
  "detail.modtools.history.badgeField.name": "Nome",
  "detail.modtools.history.badgeField.iconKey": "Ícone",
  "detail.modtools.history.badgeField.tint": "Cor",
  "detail.modtools.history.badgeField.threshold": "Número a atingir",
  "detail.modtools.history.badgeField.isEnabled": "Ativo",
  "detail.modtools.history.role.owner": "Responsável",
  "detail.modtools.history.role.coOwner": "Cotitular",
  "detail.modtools.history.role.mod": "Moderação",
  "detail.modtools.history.role.member": "Membro",
  "detail.modtools.history.value.fromTo": "{from} para {to}",
  "detail.modtools.history.value.on": "Ligado",
  "detail.modtools.history.value.off": "Desligado",
  "detail.modtools.history.value.empty": "Vazio",
  "detail.modtools.history.value.notSet": "Sem valor",
  "detail.modtools.history.value.added": "Adicionado: {values}",
  "detail.modtools.history.value.removed": "Removido: {values}",
  "detail.modtools.history.value.reordered":
    "Os mesmos valores, por outra ordem",
  "detail.modtools.history.field.name": "Nome",
  "detail.modtools.history.field.purpose": "Propósito",
  "detail.modtools.history.field.type": "Tipo",
  "detail.modtools.history.field.whoFor": "Para quem é",
  "detail.modtools.history.field.tagline": "Frase de apresentação",
  "detail.modtools.history.field.nowReading": "A ler agora",
  "detail.modtools.history.field.givingIntro": "Introdução do apoio",
  "detail.modtools.history.field.givingMethods": "Formas de apoiar",
  "detail.modtools.history.field.accessTier": "Quem pode entrar",
  "detail.modtools.history.field.rosterVisible": "Lista de pessoas visível",
  "detail.modtools.history.field.features": "Funcionalidades",
  "detail.modtools.history.field.rules": "Regras",
  "detail.modtools.history.field.tags": "Etiquetas",
  "detail.modtools.history.field.coverImageUrl": "Imagem de capa",
  "detail.modtools.history.field.avatarImageUrl": "Marca da comunidade",
  "detail.modtools.history.field.welcomeMessage": "Nota de boas-vindas",
  "detail.modtools.history.field.publiclyListed": "Listada publicamente",
  "detail.modtools.history.field.languages": "Idiomas",
  "detail.modtools.history.field.city": "Cidade",
  "detail.modtools.history.field.area": "Zona",
  "detail.modtools.history.field.isOnline": "Reúne-se online",
  "detail.modtools.history.field.rulesVersion":
    "Versão dos valores partilhados",

  "detail.dangerZone.yourRole.owner": "Esta comunidade é tua.",
  "detail.dangerZone.yourRole.coOwner":
    "És cotitular desta comunidade. Oferecer a gestão e arquivar continuam a caber à pessoa responsável.",
  "detail.dangerZone.yourRole.mod":
    "Moderas esta comunidade. Oferecer a gestão e arquivar continuam a caber à pessoa responsável.",
  "detail.dangerZone.ownerReview.label":
    "Avisar que quem é responsável não responde",
  "detail.dangerZone.ownerReview.text":
    "Se quem é responsável deixou de responder e a comunidade está à espera de decisões que só essa pessoa pode tomar, pede à equipa da plataforma que veja o caso.",
  "detail.dangerZone.ownerReview.cta": "Pedir verificação à equipa",
  "detail.dangerZone.ownerReview.confirm.title":
    "Pedir à equipa da plataforma para verificar quem é responsável por esta comunidade?",
  "detail.dangerZone.ownerReview.confirm.body":
    "A equipa da plataforma vai ler isto e tentar contactar quem é responsável. Diz quando tentaste falar com essa pessoa e o que está pendente na comunidade.",
  "detail.dangerZone.ownerReview.confirm.reasonLabel": "O que aconteceu",
  "detail.dangerZone.ownerReview.confirm.reasonPlaceholder":
    "Enviámos mensagem a 3 e a 17 de março sobre a fila de pedidos e não tivemos resposta. Há catorze pedidos à espera.",
  "detail.dangerZone.ownerReview.confirm.minHint":
    "Escreve pelo menos {min} caracteres, para a equipa ter algo concreto.",
  "detail.dangerZone.ownerReview.confirm.tooShort":
    "Acrescenta um pouco mais de detalhe. Pelo menos {min} caracteres.",
  "detail.dangerZone.ownerReview.confirm.confirmCta":
    "Enviar à equipa da plataforma",
  "detail.dangerZone.ownerReview.filedToast":
    "Enviado. A equipa da plataforma trata do resto.",
  "detail.dangerZone.ownerReview.errorToast":
    "Algo correu mal. Tenta novamente.",
  "detail.dangerZone.ownerReview.open.staffHeading":
    "Há uma verificação de titularidade em curso",
  "detail.dangerZone.ownerReview.open.ownerHeading":
    "A moderação pediu à equipa da plataforma que verificasse quem é responsável por esta comunidade",
  "detail.dangerZone.ownerReview.open.ownerBody":
    "Disseram que não conseguiram falar contigo. Como estás a ler isto, podes retirar tu o pedido.",
  "detail.dangerZone.ownerReview.open.filedBy":
    "Registado por {name} a {date}.",
  "detail.dangerZone.ownerReview.open.filedOn": "Registado a {date}.",
  "detail.dangerZone.ownerReview.open.reason": "O que escreveram: {reason}",
  "detail.dangerZone.ownerReview.open.noReason":
    "Não ficou registado nenhum detalhe.",
  "detail.dangerZone.ownerReview.withdrawCta": "Retirar o pedido",
  "detail.dangerZone.ownerReview.withdraw.title":
    "Retirar esta verificação de titularidade?",
  "detail.dangerZone.ownerReview.withdraw.body":
    "A equipa da plataforma deixa de a analisar. Quem tem permissão para pedir uma verificação pode voltar a fazê-lo mais tarde.",
  "detail.dangerZone.ownerReview.withdraw.confirmCta": "Retirar",
  "detail.dangerZone.ownerReview.withdrawnToast":
    "A verificação de titularidade foi retirada.",
  "detail.dangerZone.ownerReview.flagged.heading":
    "Sinalizada para verificação de titularidade",
  "detail.dangerZone.ownerReview.flagged.body":
    "A equipa da plataforma tem esta comunidade sinalizada para verificação de titularidade. Não há nenhum pedido da moderação por trás disto.",

  // ── Separador Pulso (hub completo) ────────────────────────────────────────
  "detail.pulse.joinHint":
    "Podes ler à vontade. Junta-te a {name} para participar.",
  "detail.pulse.composerPlaceholder": "Partilha algo com {name}…",
  "detail.pulse.shareCta": "Partilhar",
  "detail.pulse.pinnedAnnouncement": "Anúncio fixado",
  "detail.pulse.replyLabel_one": "Ver {count} resposta",
  "detail.pulse.replyLabel_other": "Ver {count} respostas",
  "detail.pulse.replyAction": "Responder",
  "detail.pulse.replyPlaceholder": "Escreve uma resposta…",
  "detail.pulse.imageAlt": "Imagem partilhada por {name}",
  "detail.pulse.sharedToast": "Partilhado com a comunidade.",
  "detail.pulse.loadingMore": "A carregar…",
  "detail.pulse.loadMoreCta": "Carregar mais publicações",
  "detail.pulse.hideReplies": "Ocultar respostas",
  "detail.pulse.loadMoreReplies": "Carregar mais respostas",
  "detail.pulse.replySending": "A enviar…",

  // ── Copiar a ligação de uma publicação (SOC-02) ───────────────────────────
  "detail.pulse.copyLink.ariaLabel": "Copiar a ligação desta publicação",
  "detail.pulse.copyLink.copiedToast": "Ligação copiada. Cola onde quiseres.",
  "detail.pulse.copyLink.failedToast":
    "Não conseguimos aceder à área de transferência. Copia o endereço na barra do navegador.",

  // ── Anúncios (organização / co-organização / moderação) ───────────────────
  "detail.pulse.announcement.toggleLabel": "Publicar como anúncio",
  "detail.pulse.announcement.toggleHint":
    "Fixa no topo do Pulso e notifica toda a comunidade.",
  "detail.pulse.announcement.toggleAria": "Publicar isto como anúncio",
  "detail.pulse.announcement.shareCta": "Anunciar",
  "detail.pulse.announcement.sharedToast":
    "Anunciado. Ficou fixado no topo e a comunidade foi notificada.",
  "detail.pulse.announcement.flag": "Anúncio",

  // ── Pesquisa no mural (no servidor, em todo o histórico) ──────────────────
  "detail.pulse.search.placeholder": "Pesquisar publicações em {name}…",
  "detail.pulse.search.ariaLabel": "Pesquisar publicações em {name}",
  "detail.pulse.search.resultCount_one": "{count} publicação encontrada",
  "detail.pulse.search.resultCount_other": "{count} publicações encontradas",
  "detail.pulse.search.loadMoreCta": "Carregar mais resultados",
  "detail.pulse.search.emptyTitle": "Nenhuma publicação corresponde à pesquisa",
  "detail.pulse.search.emptyDescription":
    "Nada nesta comunidade menciona “{term}”. Tenta uma palavra mais curta ou outra grafia.",
  "detail.pulse.search.errorTitle": "Não foi possível fazer a pesquisa",
  "detail.pulse.search.errorDescription":
    "Algo correu mal ao carregar as publicações desta comunidade. Tenta de novo daqui a pouco.",
  "detail.events.error.title": "Não foi possível carregar os eventos",
  "detail.events.error.description":
    "Algo correu mal ao carregar o calendário desta comunidade. Tenta de novo daqui a pouco.",
  "detail.events.error.retryCta": "Tentar novamente",
  "detail.pulse.empty.title": "Ainda não há nada por aqui",
  "detail.pulse.empty.description":
    "Publica o primeiro olá. Uma linha sobre a tua semana chega para pôr as pessoas a conversar.",
  "detail.pulse.empty.visitorDescription":
    "Esta comunidade ainda não publicou nada. Junta-te para fazer parte do que vem a seguir.",

  // ── Página de uma só publicação (/community/:slug/post/:postId) ───────────
  "post.heading": "Uma publicação em {name}",
  "post.backTo": "Voltar a {name}",
  "post.loadMoreReplies": "Carregar mais respostas",
  "post.notFound.title": "Esta publicação não está aqui",
  "post.notFound.description":
    "Pode ter sido removida ou estar numa comunidade de que não fazes parte.",
  "post.notFound.cta": "Ir para a comunidade",

  // ── Separador Sobre + Recursos (hub completo) ─────────────────────────────
  "detail.aboutResources.houseRules": "Regras da casa",
  "detail.aboutResources.resources": "Recursos",

  // ── A prateleira de recursos: leitura para membros, edição para a equipa ──
  "detail.resources.manageCta": "Gerir",
  "detail.resources.doneCta": "Concluído",
  "detail.resources.emptyStaffHint":
    "Ainda não há nada na prateleira. Fixa aquilo que as pessoas pedem sempre: o documento com as regras da casa, o grupo de conversa, as atas das reuniões.",
  "detail.resources.kind.link": "Ligação",
  "detail.resources.kind.doc": "Documento",
  "detail.resources.kind.guide": "Guia",
  "detail.resources.editor.addCta": "Adicionar um recurso",
  "detail.resources.editor.capReached":
    "Esta prateleira leva {max} recursos e está cheia. Remove um para adicionar outro.",
  "detail.resources.editor.dragToReorder": "Arrasta para reordenar",
  "detail.resources.editor.moveUpAria": "Mover {title} para cima",
  "detail.resources.editor.moveDownAria": "Mover {title} para baixo",
  "detail.resources.editor.editAria": "Editar {title}",
  "detail.resources.editor.removeAria": "Remover {title}",
  "detail.resources.editor.errorToast":
    "Não conseguimos guardar. Tenta de novo daqui a pouco.",
  "detail.resources.editor.addedToast": "Adicionado à prateleira.",
  "detail.resources.editor.savedToast": "Recurso atualizado.",
  "detail.resources.editor.removedToast": "Retirado da prateleira.",
  "detail.resources.editor.removeConfirmTitle": "Remover {title}?",
  "detail.resources.editor.removeConfirmBody":
    "Sai da prateleira para toda a gente nesta comunidade. A página para onde aponta não é afetada e podes voltar a fixar este recurso mais tarde.",
  "detail.resources.editor.removeConfirmCta": "Remover",
  "detail.resources.form.addTitle": "Adicionar um recurso",
  "detail.resources.form.editTitle": "Editar recurso",
  "detail.resources.form.subtitle":
    "Toda a gente nesta comunidade vê a prateleira, por isso põe só aquilo de que as pessoas vão mesmo precisar.",
  "detail.resources.form.titleLabel": "Título",
  "detail.resources.form.titlePlaceholder": "Regras da casa",
  "detail.resources.form.titleRequired": "Dá-lhe um título.",
  "detail.resources.form.urlLabel": "Ligação",
  "detail.resources.form.urlPlaceholder": "https://",
  "detail.resources.form.urlHelper":
    "Um endereço web completo, a começar por http:// ou https://",
  "detail.resources.form.urlRequired":
    "Indica a ligação para onde deve apontar.",
  "detail.resources.form.urlInvalid":
    "Não conseguimos usar este endereço web. Tem de começar por http:// ou https://",
  "detail.resources.form.kindLabel": "Tipo",
  "detail.resources.form.noteLabel": "Nota",
  "detail.resources.form.notePlaceholder": "O que as pessoas vão encontrar lá",
  "detail.resources.form.noteHelper":
    "Opcional. Uma linha por baixo do título, para ninguém ter de abrir para saber o que é.",
  "detail.resources.form.cancelCta": "Cancelar",
  "detail.resources.form.saveCta": "Guardar",
  "detail.resources.form.savingCta": "A guardar…",

  // ── Separador e cartão lateral Apoiar (giving) ────────────────────────────
  "detail.giving.heading": "Apoiar {name}",
  "detail.giving.listLabel": "Formas de apoiar {name}",
  "detail.giving.kind.link": "Link",
  "detail.giving.kind.mbway": "MB WAY",
  "detail.giving.kind.iban": "IBAN",
  "detail.giving.opensInNewTab": "(abre num novo separador)",
  "detail.giving.copy.mbwayCta": "Copiar número",
  "detail.giving.copy.ibanCta": "Copiar IBAN",
  "detail.giving.copy.mbwayAria": "Copiar número de {label}",
  "detail.giving.copy.ibanAria": "Copiar IBAN de {label}",
  "detail.giving.copy.mbwayCopiedToast": "Número MB WAY copiado",
  "detail.giving.copy.ibanCopiedToast": "IBAN copiado",
  "detail.giving.copy.errorToast":
    "Não foi possível copiar. Seleciona o texto e copia-o manualmente.",
  "detail.giving.footer.notice":
    "O dinheiro enviado aqui vai diretamente para {name}, fora da QueerPulse. Nunca passa por nós e não guardamos registo de quem contribui.",
  "detail.giving.footer.updated": "Atualizado a {date}",
  "detail.giving.empty.title": "Ainda não há formas de apoiar",
  "detail.giving.empty.body":
    "Adiciona um link, um número MB WAY ou um IBAN para as pessoas saberem como ajudar.",
  "detail.giving.empty.viewer":
    "Esta comunidade ainda não indicou formas de apoiar.",
  "detail.giving.editCta": "Editar formas de apoiar",
  "detail.giving.sidebar.cta": "Ver formas de apoiar",
  "detail.giving.sidebar.more": "mais {count}",
  "detail.giving.editor.introLabel": "Para que serve o apoio",
  "detail.giving.editor.introHelper":
    "Uma ou duas linhas, até {max} caracteres.",
  "detail.giving.editor.introPlaceholder":
    "Renda do nosso espaço e lanches em cada evento",
  "detail.giving.editor.methodsLabel": "Formas de apoiar",
  "detail.giving.editor.rowLegend": "Forma de apoiar {count}",
  "detail.giving.editor.kindLabel": "Tipo",
  "detail.giving.editor.valueLabel.link": "Link",
  "detail.giving.editor.valueLabel.mbway": "Número de telemóvel MB WAY",
  "detail.giving.editor.valueLabel.iban": "IBAN",
  "detail.giving.editor.valuePlaceholder.link":
    "https://ko-fi.com/atuacomunidade",
  "detail.giving.editor.valuePlaceholder.mbway": "912 345 678",
  "detail.giving.editor.valuePlaceholder.iban":
    "PT50 0002 0123 1234 5678 9015 4",
  "detail.giving.editor.labelLabel": "Nome (opcional)",
  "detail.giving.editor.labelHelper": "Aparece no lugar do nome da plataforma.",
  "detail.giving.editor.noteLabel": "Nota (opcional)",
  "detail.giving.editor.noteHelper":
    "Por exemplo, o nome de quem é titular da conta.",
  "detail.giving.editor.moveUpAria": "Mover {label} para cima",
  "detail.giving.editor.moveDownAria": "Mover {label} para baixo",
  "detail.giving.editor.removeAria": "Remover {label}",
  "detail.giving.editor.addCta": "Adicionar uma forma de apoiar",
  "detail.giving.editor.capReached":
    "Podes indicar até {max} formas de apoiar.",
  "detail.giving.editor.saveCta": "Guardar alterações",
  "detail.giving.editor.savingCta": "A guardar…",
  "detail.giving.editor.cancelCta": "Cancelar",
  "detail.giving.editor.savedToast": "Secção de apoio guardada",
  "detail.giving.editor.errorToast":
    "Não foi possível guardar a secção de apoio. Tenta de novo.",
  "detail.giving.editor.historyNote":
    "Cada alteração guardada fica registada em Ferramentas de moderação, no Histórico.",
  "detail.giving.editor.demoNote":
    "Na demonstração, as alterações duram até recarregares a página.",
  "detail.giving.editor.discardTitle": "Descartar as alterações?",
  "detail.giving.editor.discardBody": "O que escreveste aqui vai perder-se.",
  "detail.giving.editor.discardCta": "Descartar alterações",
  "detail.giving.editor.keepEditingCta": "Continuar a editar",
  "detail.giving.editor.editingTitle": "Editar formas de apoiar",
  "detail.giving.error.required": "Preenche este campo ou remove esta linha.",
  "detail.giving.error.link": "Usa um link completo que comece por https://.",
  "detail.giving.error.mbway":
    "Usa um número de telemóvel português, como 912 345 678.",
  "detail.giving.error.iban":
    "Este IBAN não parece estar correto. Confirma o código do país e os dígitos.",
  "detail.giving.error.tooLong": "Usa no máximo {max} caracteres.",

  // ── Distintivos: papéis, níveis de acesso, barra de reações ───────────────
  "badges.role.owner": "Responsável",
  "badges.role.coOwner": "Cotitular",
  "badges.role.mod": "Mod",
  "badges.tier.public": "Aberta a todas as pessoas",
  "badges.tier.request": "Com pedido de entrada",
  "badges.tier.invite": "Só com convite",
  "badges.tier.private": "Privada",
  "badges.spaceTier.public": "Aberto",
  "badges.spaceTier.request": "Com pedido",
  "badges.spaceTier.invite": "Só com convite",
  "badges.spaceTier.private": "Privado",
  "badges.reaction.heart": "Adoro",
  "badges.reaction.celebrate": "Celebrar",
  "badges.reaction.support": "Apoio",
  "badges.reaction.fire": "Fogo",
  "badges.reaction.ariaLabel": "{label}: {count}",

  // Crachás, presentes e o crachá em uso (badges/*)
  "badges.starter.regular": "Habitual",
  "badges.starter.old_friend": "Amizade antiga",
  "badges.starter.helping_hands": "Mãos que ajudam",
  "badges.starter.in_the_conversation": "Na conversa",
  "badges.rule.tenure_days.name": "Tempo na comunidade",
  "badges.rule.tenure_days.earn_one":
    "Fazer parte da comunidade há {count} dia",
  "badges.rule.tenure_days.earn_other":
    "Fazer parte da comunidade há {count} dias",
  "badges.rule.tenure_days.progress_one": "{progress} de {total} dia",
  "badges.rule.tenure_days.progress_other": "{progress} de {total} dias",
  "badges.rule.tenure_days.thresholdLabel": "Dias na comunidade",
  "badges.rule.tenure_days.unit": "dias",
  "badges.rule.events_checked_in.name": "Presença em eventos",
  "badges.rule.events_checked_in.earn_one": "Marcar presença em {count} evento",
  "badges.rule.events_checked_in.earn_other":
    "Marcar presença em {count} eventos",
  "badges.rule.events_checked_in.progress_one":
    "{progress} de {total} evento em que estiveste aqui",
  "badges.rule.events_checked_in.progress_other":
    "{progress} de {total} eventos em que estiveste aqui",
  "badges.rule.events_checked_in.thresholdLabel":
    "Eventos com presença marcada",
  "badges.rule.events_checked_in.unit": "eventos",
  "badges.rule.volunteer_hours.name": "Horas de voluntariado",
  "badges.rule.volunteer_hours.earn_one":
    "Fazer voluntariado durante {count} hora",
  "badges.rule.volunteer_hours.earn_other":
    "Fazer voluntariado durante {count} horas",
  "badges.rule.volunteer_hours.progress_one": "{progress} de {total} hora",
  "badges.rule.volunteer_hours.progress_other": "{progress} de {total} horas",
  "badges.rule.volunteer_hours.thresholdLabel": "Horas de voluntariado",
  "badges.rule.volunteer_hours.unit": "horas",
  "badges.rule.posts_and_replies.name": "Publicações e respostas",
  "badges.rule.posts_and_replies.earn_one":
    "Escrever {count} publicação ou resposta",
  "badges.rule.posts_and_replies.earn_other":
    "Escrever {count} publicações ou respostas",
  "badges.rule.posts_and_replies.progress_one":
    "{progress} de {total} publicação ou resposta",
  "badges.rule.posts_and_replies.progress_other":
    "{progress} de {total} publicações e respostas",
  "badges.rule.posts_and_replies.thresholdLabel": "Publicações e respostas",
  "badges.rule.posts_and_replies.unit": "publicações e respostas",
  "badges.tint.jade": "Jade",
  "badges.tint.accent": "Coral",
  "badges.tint.plum": "Ameixa",
  "badges.tint.rose": "Rosa",
  "badges.tint.amber": "Âmbar",
  "badges.tint.violet": "Violeta",
  "badges.gift.heart.name": "Coração",
  "badges.gift.star.name": "Estrela",
  "badges.gift.coffee.name": "Café",
  "badges.gift.feather.name": "Pena",
  "badges.gift.sun.name": "Sol",
  "badges.gift.life_buoy.name": "Boia",
  "badges.gift.music.name": "Canção",
  "badges.gift.smile.name": "Sorriso",
  "badges.gift.unknown.name": "Presente",
  "badges.counter": "{count} de {max} caracteres",
  "badges.flair.srPrefix": "Crachá:",
  "badges.icon.award": "Prémio",
  "badges.icon.star": "Estrela",
  "badges.icon.heart": "Coração",
  "badges.icon.sun": "Sol",
  "badges.icon.moon": "Lua",
  "badges.icon.zap": "Relâmpago",
  "badges.icon.feather": "Pena",
  "badges.icon.coffee": "Café",
  "badges.icon.music": "Música",
  "badges.icon.headphones": "Auscultadores",
  "badges.icon.mic": "Microfone",
  "badges.icon.book_open": "Livro aberto",
  "badges.icon.camera": "Câmara",
  "badges.icon.film": "Filme",
  "badges.icon.pen_tool": "Caneta",
  "badges.icon.smile": "Sorriso",
  "badges.icon.compass": "Bússola",
  "badges.icon.map_pin": "Marcador de mapa",
  "badges.icon.flag": "Bandeira",
  "badges.icon.calendar": "Calendário",
  "badges.icon.clock": "Relógio",
  "badges.icon.users": "Pessoas",
  "badges.icon.message_circle": "Balão de conversa",
  "badges.icon.life_buoy": "Boia",
  "badges.sheet.title": "Crachás em {name}",
  "badges.sheet.lead.member":
    "Os crachás chegam sozinhos à medida que participas. Só tu vês os que ganhaste, até escolheres um para usar.",
  "badges.sheet.lead.visitor":
    "Quem faz parte de {name} ganha estes crachás ao participar. Junta-te para começares a ganhá-los.",
  "badges.sheet.tabsLabel": "Crachás e presentes",
  "badges.sheet.tab.badges": "Crachás",
  "badges.sheet.tab.gifts": "Presentes",
  "badges.sheet.empty": "Esta comunidade não tem crachás ativos neste momento.",
  "badges.sheet.earnedOn": "Ganho a {date}",
  "badges.sheet.notEarned": "Ainda por ganhar",
  "badges.sheet.wearing": "Estás a usar este crachá",
  "badges.giftDialog.pickHint": "Escolhe um presente para enviar.",
  "badges.form.previewPlaceholder": "Nome do crachá",
  "badges.sheet.wear": "Usar este crachá",
  "badges.sheet.stopWearing": "Deixar de usar este crachá",
  "badges.sheet.wearHint":
    "Toda a gente em {name} vê o crachá que usas ao lado do teu nome.",
  "badges.sheet.woreToast": "Agora estás a usar {badge} em {name}.",
  "badges.sheet.stoppedToast": "Já não estás a usar nenhum crachá em {name}.",
  "badges.entry.title": "Crachás",
  "badges.entry.body.member": "Vê como vais e escolhe um crachá para usar.",
  "badges.entry.body.visitor":
    "Vê o que quem faz parte de {name} pode ganhar aqui.",
  "badges.entry.cta": "Abrir crachás",
  "badges.entry.heroAria": "Abrir os crachás de {name}",
  "badges.shelf.lead":
    "Só tu vês esta prateleira. Um presente aparece ao lado do teu nome durante 7 dias, a não ser que o escondas.",
  "badges.shelf.empty":
    "Ainda não há presentes. Quando a equipa desta comunidade te enviar um, aparece aqui.",
  "badges.shelf.from": "De {name}",
  "badges.shelf.fromDeleted": "De uma pessoa que apagou a conta",
  "badges.shelf.sentOn": "Enviado a {date}",
  "badges.shelf.showingUntil": "Visível ao lado do teu nome até {date}",
  "badges.shelf.hiddenNote": "Escondido do lado do teu nome",
  "badges.shelf.hide": "Esconder presente",
  "badges.shelf.show": "Mostrar presente",
  "badges.shelf.hiddenToast":
    "Presente escondido. Já não aparece ao lado do teu nome.",
  "badges.shelf.shownToast": "Presente visível outra vez.",
  "badges.shelf.report": "Denunciar presente",
  "badges.shelf.reportAria": "Denunciar o presente {gift} de {name}",
  "badges.shelf.reportSubject": "o presente {gift} de {name}",
  "badges.shelf.reportSubjectDeleted":
    "o presente {gift} de uma pessoa que apagou a conta",
  "badges.shelf.reportAriaDeleted":
    "Denunciar o presente {gift} de uma pessoa que apagou a conta",
  "badges.shelf.loadMore": "Mostrar mais presentes",
  "badges.giftMark.tooltip": "Presente recente",
  "badges.giftMark.aria":
    "{name} recebeu um presente há pouco. Mostrar presentes",
  "badges.giftMark.dialogTitle": "Presentes recentes para {name}",
  "badges.giftMark.empty": "Estes presentes já não estão visíveis.",
  "badges.giftMark.remove": "Remover presente",
  "badges.giftMark.removeConfirmTitle": "Remover este presente?",
  "badges.giftMark.removeConfirmBody":
    "Desaparece para toda a gente, incluindo da prateleira de {name}.",
  "badges.giftMark.removeCancel": "Manter presente",
  "badges.giftMark.removedToast": "Presente removido.",
  "badges.manage.title": "Crachás",
  "badges.manage.lead":
    "As pessoas ganham estes crachás sozinhas quando chegam ao número que definires. Cada pessoa escolhe um para usar ao lado do nome, ou nenhum.",
  "badges.manage.readOnly":
    "Só a pessoa responsável e quem é cotitular podem alterar os crachás. Aqui podes ver como estão definidos.",
  "badges.manage.count": "{count} de {limit} crachás",
  "badges.manage.create": "Criar crachá",
  "badges.manage.limitReached":
    "Esta comunidade tem {limit} crachás, o máximo possível. Apaga um para abrires espaço.",
  "badges.manage.holders_one": "{count} pessoa tem-no",
  "badges.manage.holders_other": "{count} pessoas têm-no",
  "badges.manage.enabledAria": "Atribuir e mostrar {badge}",
  "badges.manage.offNote":
    "Desativado: escondido em todo o lado e sem ser atribuído",
  "badges.manage.edit": "Editar crachá",
  "badges.manage.editAria": "Editar crachá: {badge}",
  "badges.manage.delete": "Apagar crachá",
  "badges.manage.deleteAria": "Apagar crachá: {badge}",
  "badges.manage.switchedOnToast":
    "{badge} está ativo. Quem já cumpre recebe-o em silêncio, sem notificação.",
  "badges.manage.switchedOffToast":
    "{badge} está desativado e escondido em todo o lado. As pessoas mantêm-no para quando o voltares a ativar.",
  "badges.form.createTitle": "Criar crachá",
  "badges.form.editTitle": "Editar {badge}",
  "badges.form.name": "Nome",
  "badges.form.icon": "Ícone",
  "badges.form.tint": "Cor",
  "badges.form.rule": "Como se ganha",
  "badges.form.ruleLocked":
    "A forma de ganhar um crachá fica fixa depois de o criares. Cria um crachá novo para outra regra.",
  "badges.form.thresholdRange": "Entre {min} e {max} {unit}",
  "badges.form.lowerNote":
    "Baixar o número atribui-o em silêncio a quem passa a cumprir. Subi-lo não o tira a ninguém.",
  "badges.form.enabled": "Ativar já",
  "badges.form.preview": "Pré-visualização",
  "badges.form.previewNote":
    "É assim que aparece ao lado do nome de uma pessoa.",
  "badges.form.previewName": "O teu nome",
  "badges.form.save": "Guardar crachá",
  "badges.form.cancel": "Cancelar",
  "badges.form.createdToast":
    "{badge} criado. Quem já cumpre recebe-o em silêncio, sem notificação.",
  "badges.form.savedToast": "{badge} guardado.",
  "badges.delete.title": "Apagar {badge}?",
  "badges.delete.body_one":
    "{count} pessoa tem este crachá e perde-o quando o apagares. Quem o estiver a usar fica sem crachá. Não é possível desfazer.",
  "badges.delete.body_other":
    "{count} pessoas têm este crachá e perdem-no quando o apagares. Quem o estiver a usar fica sem crachá. Não é possível desfazer.",
  "badges.delete.bodyNone":
    "Ainda ninguém tem este crachá. Não é possível desfazer.",
  "badges.delete.confirm": "Apagar crachá",
  "badges.delete.cancel": "Manter crachá",
  "badges.delete.doneToastNone": "{badge} apagado.",
  "badges.manage.empty":
    "Ainda não há crachás aqui. Cria um e as pessoas começam a ganhá-lo.",
  "badges.delete.doneToast_one": "{badge} apagado. {count} pessoa perdeu-o.",
  "badges.delete.doneToast_other":
    "{badge} apagado. {count} pessoas perderam-no.",
  "badges.sendGift": "Enviar um presente",
  "badges.sendGiftAria": "Enviar um presente a {name}",
  "badges.giftDialog.title": "Enviar um presente a {name}",
  "badges.giftDialog.lead":
    "Um pequeno obrigado da equipa. {name} recebe uma notificação, e o presente aparece ao lado do nome aqui durante 7 dias.",
  "badges.giftDialog.pick": "Escolhe um presente",
  "badges.giftDialog.note": "Nota (opcional)",
  "badges.giftDialog.notePlaceholder": "Diz porque é",
  "badges.giftDialog.allowance_one":
    "Podes enviar mais {count} presente esta semana.",
  "badges.giftDialog.allowance_other":
    "Podes enviar mais {count} presentes esta semana.",
  "badges.giftDialog.allowanceUsed":
    "Já enviaste {limit} presentes aqui esta semana. Podes enviar o próximo a {date}.",
  "badges.giftDialog.send": "Enviar presente",
  "badges.giftDialog.cancel": "Cancelar",
  "badges.giftDialog.sentToast": "Presente enviado a {name}.",
  "badges.error.badge_limit_reached":
    "Esta comunidade já tem {limit} crachás, o máximo possível. Apaga um antes de criares outro.",
  "badges.error.badge_threshold_out_of_range":
    "Escolhe um número inteiro entre {min} e {max} {unit}.",
  "badges.error.badge_name_taken":
    "Esta comunidade já tem um crachá com esse nome. Escolhe outro.",
  "badges.error.badge_name_required": "Dá um nome ao crachá.",
  "badges.error.badge_name_too_long":
    "O nome de um crachá tem no máximo {maxLength} caracteres.",
  "badges.error.badge_icon_unknown":
    "Esse ícone não está nos ícones de crachá. Escolhe um da lista.",
  "badges.error.badge_tint_unknown":
    "Essa cor não está nas cores de crachá. Escolhe uma da lista.",
  "badges.error.badge_rule_unknown":
    "Escolhe da lista como se ganha este crachá.",
  "badges.error.badge_rule_locked":
    "A forma de ganhar um crachá fica fixa depois de criado. Cria um crachá novo para outra regra.",
  "badges.error.badge_enabled_invalid":
    "A definição de ativo não chegou. Muda-a outra vez.",
  "badges.error.badge_not_found":
    "Este crachá foi apagado ou pertence a outra comunidade. Atualiza para veres os crachás atuais.",
  "badges.error.badge_manage_owner_only":
    "Só a pessoa responsável e quem é cotitular podem alterar crachás.",
  "badges.error.badge_settings_staff_only":
    "Só a pessoa responsável, quem é cotitular e a moderação podem ver as definições dos crachás.",
  "badges.error.gift_sender_not_staff":
    "Só a pessoa responsável, quem é cotitular e a moderação desta comunidade podem enviar presentes.",
  "badges.error.gift_recipient_not_member":
    "Essa pessoa já não faz parte desta comunidade, por isso não pode receber um presente aqui.",
  "badges.error.gift_recipient_unavailable":
    "Não podes enviar um presente a esta pessoa.",
  "badges.error.gift_to_self": "Não podes enviar um presente a ti.",
  "badges.error.gift_weekly_limit_reached":
    "Enviaste {limit} presentes aqui nos últimos 7 dias, o máximo por semana. Podes enviar outro a {resetsAt}.",
  "badges.error.gift_unknown":
    "Esse presente não está na lista. Escolhe um da lista.",
  "badges.error.gift_note_too_long":
    "A nota de um presente tem no máximo {maxLength} caracteres.",
  "badges.error.gift_note_invalid":
    "A nota do presente não chegou como texto. Escreve-a outra vez e envia.",
  "badges.error.gift_not_found":
    "Este presente foi removido, por isso não há nada a alterar.",
  "badges.error.gift_remove_not_allowed":
    "Só quem enviou este presente, a pessoa responsável ou quem é cotitular o podem remover.",
  "badges.error.gift_hidden_invalid":
    "A definição de esconder não chegou. Tenta esconder ou mostrar o presente outra vez.",
  "badges.error.flair_badge_id_invalid":
    "Não foi possível ler esse crachá. Atualiza e escolhe-o outra vez.",
  "badges.error.flair_badge_disabled":
    "Este crachá está desativado, por isso não o podes usar agora.",
  "badges.error.flair_badge_not_earned":
    "Ainda não ganhaste este crachá, por isso não o podes usar.",
  "badges.error.spaces":
    "Os espaços não têm crachás nem presentes. Encontras isso na comunidade principal.",

  // ── Modal de adesão ────────────────────────────────────────────────────────
  "join.progress": "Passo {step} de {total}",
  "join.ariaLabel": "Junta-te a {name}",
  "join.intro.eyebrow.request": "A pedir para entrar",
  "join.intro.eyebrow.invite": "A entrar com um convite",
  "join.intro.eyebrow.public": "A entrar",
  // PRD-141. Somebody who HOLDS an invitation is admitted at once, so the wizard
  // must not word itself to them as a request.
  "join.intro.invitedHint":
    "Tens um convite para esta comunidade, por isso entras logo. Lê as regras da casa pelo caminho.",
  "join.intro.inviteHint":
    "Esta comunidade só aceita entradas com convite, por isso o teu pedido segue para a moderação, tal como qualquer outro pedido de entrada.",
  "join.intro.continueCta": "Continuar",
  "join.about.eyebrow": "Um pouco sobre ti",
  "join.about.title": "Como queres que a comunidade te conheça?",
  "join.about.hint":
    "Opcional: um pouco de contexto ajuda as pessoas a saberem quem és.",
  "join.about.aboutPlaceholder": "Uma frase sobre ti: o que te traz até aqui?",
  "join.about.submitting": "A enviar…",
  "join.about.errorFallback":
    "Não foi possível concluir. Tenta novamente daqui a pouco.",
  "join.involvement.title": "Como gostarias de participar?",
  "join.involvement.levelLabel": "Nível de envolvimento",
  "join.involvement.sendRequestCta": "Enviar pedido",
  "join.involvement.joinCta": "Entrar na comunidade",
  "join.involvement.updates.label": "Só quero saber das novidades",
  "join.involvement.updates.desc":
    "Só notícias e eventos: sem qualquer compromisso",
  "join.involvement.active.label": "Participar ativamente",
  "join.involvement.active.desc": "Vou aos eventos e junto-me ao grupo",
  "join.involvement.organise.label": "Ajudar a organizar",
  "join.involvement.organise.desc": "Fazer voluntariado e ajudar a gerir",
  // Regras da casa, mostradas à entrada e aceites por versão
  "join.rules.eyebrow": "Regras da casa",
  "join.rules.title": "As regras da casa de {name}",
  "join.rules.hint":
    "Lê estas regras antes de entrares. Toda a gente neste espaço concorda com elas.",
  "join.rules.updatedNotice":
    "Estas regras mudaram enquanto tinhas esta página aberta. Lê-as outra vez, por favor.",
  "join.rules.acknowledge.title":
    "Li estas regras da casa e concordo em segui-las",
  "join.rules.acknowledge.sub":
    "Podes voltar a lê-las quando quiseres, no separador Sobre da comunidade.",
  "join.rules.continueCta": "Continuar",
  "join.rules.acknowledgeRequired":
    "Confirma que leste as regras da casa para continuares.",
  // As duas recusas que a entrada pode devolver. Nenhuma nomeia quem modera e
  // nenhuma dá um motivo, porque o backend não envia nenhum de propósito.
  "join.refusal.banned.title": "Esta comunidade está fechada para ti",
  "join.refusal.banned.body":
    "Não podes entrar nesta comunidade. Aqui não conseguimos dizer mais do que isto. Se achas que houve um engano, a equipa da QueerPulse pode analisar a situação contigo.",
  "join.refusal.reapply.title": "Podes pedir outra vez mais tarde",
  "join.refusal.reapply.body":
    "Esta comunidade pediu-te que esperasses antes de te candidatares de novo. Podes enviar um novo pedido a partir de {date}.",
  "join.refusal.reapply.bodyNoDate":
    "Esta comunidade pediu-te que esperasses antes de te candidatares de novo. Podes enviar um novo pedido quando terminar esse prazo.",
  "join.refusal.pending.title": "O teu pedido já foi enviado",
  "join.refusal.pending.body":
    "A moderação já tem o teu pedido e vais receber a resposta aqui.",
  "join.refusal.pending.withdrawCta": "Retirar o meu pedido",
  // No mesmo botão enquanto a retirada segue (ou espera pela ligação), para
  // que um segundo toque não tenha nada para enviar.
  "join.refusal.pending.withdrawingCta": "A retirar o teu pedido",
  "join.refusal.parent.title": "Entra primeiro na comunidade principal",
  "join.refusal.parent.body":
    "Este espaço é para quem faz parte da comunidade a que pertence. Entra nessa e depois volta.",
  "join.refusal.parent.cta": "Ir para {name}",
  // A mesma recusa, aberta no separador Espaços da própria comunidade
  // principal: a pessoa já está na página onde pode entrar.
  "join.refusal.parent.bodyOnParentPage":
    "Este espaço é para quem faz parte de {name}. Podes entrar a partir desta página e depois voltar ao espaço.",
  "join.refusal.parent.backCta": "Voltar a {name}",
  "join.refusal.closeCta": "Fechar",
  "join.done.heldTitle": "A moderação vai ver primeiro",
  "join.done.heldBody":
    "<strong>{name}</strong> revê algumas entradas à mão. A moderação vai ler a tua em breve e dizemos-te como correu.",
  "join.done.requestTitle": "O teu pedido está com a moderação",
  "join.done.welcomeTitle": "Boas-vindas a {name}",
  "join.done.requestBody":
    "Agradecemos. A moderação de <strong>{name}</strong> vai ler o teu pedido e dar-te as boas-vindas. Seja qual for a resposta, avisamos-te.",
  "join.done.joinedBody":
    "Já fazes parte de <strong>{name}</strong>. Alguém vai entrar em contacto para te ajudar a dar os primeiros passos.",
  "join.done.doneCta": "Concluído",

  // ── Assistente Começar uma Comunidade: estrutura / barra de progresso ────
  "start.hero.back": "Voltar às tuas comunidades",
  "start.hero.eyebrow": "Comunidades e Coletivos · fundar um espaço",
  "start.hero.title": "Começa uma <em>comunidade.</em>",
  "start.hero.lead":
    "Um lugar para a tua gente se juntar: social, de apoio, criativo ou algo que só tu sabes nomear. <strong>Nada fica público até tu quereres.</strong>",
  "start.next.begin": "Vamos começar",
  "start.next.people": "A seguir: as pessoas",
  "start.next.door": "A seguir: a porta",
  "start.next.who": "A seguir: quem gere",
  "start.next.tone": "A seguir: o tom",
  "start.next.feeling": "A seguir: o ambiente",
  "start.next.first": "A seguir: as primeiras pessoas",
  "start.next.review": "Rever e abrir",
  "start.next.open": "Abrir as portas",
  "start.next.fallback": "Continuar",
  "start.opening.status": "A abrir as portas…",
  "start.leaveConfirm":
    "Tens uma comunidade por terminar aqui. Queres sair sem a guardar?",
  "start.cancel": "Cancelar",
  "start.back": "Voltar",
  "start.actions.stillNeeded": "Ainda falta:",
  "start.actions.blockedTitle": "Falta preencher mais algumas coisas",

  // ── "Still needed" validation chips (useCommunityForm.ts → PanelActions) ──
  "start.missing.name": "um nome",
  "start.missing.purpose": "para que serve",
  "start.missing.category": "uma categoria",
  "start.missing.whoFor": "para quem é",
  "start.missing.access": "quem a pode encontrar",
  "start.missing.rules": "pelo menos um valor partilhado",
  "start.missing.tagline": "uma frase de assinatura",
  "start.missing.handle": "um endereço",
  "start.missing.consent": "a tua confirmação",
  "start.thread.backTo": "Voltar a {thread}",
  "start.thread.stepOf": "Passo {step} de {total} · <b>{thread}</b>",
  "start.thread.stepOfAriaLabel": "Passo {step} de {total} · {thread}",

  // Quick start (mobile, 3 steps)
  "start.quick.stepOf": "Passo {step} de {total}",
  "start.quick.name.label": "Nome da comunidade",
  "start.quick.step.name.title": "Dá um nome à tua comunidade",
  "start.quick.step.name.lead":
    "Um nome, o tipo de espaço e uma frase que as pessoas leem primeiro.",
  "start.quick.step.who.title": "Para quem é",
  "start.quick.step.who.lead":
    "Diz para que serve e quem esperas que se junte.",
  "start.quick.step.open.title": "Abre a comunidade",
  "start.quick.step.open.lead":
    "Escolhe quem a pode encontrar e o endereço, e lê o que as pessoas aceitam ao entrar.",
  "start.quick.next.who": "Seguinte: para quem é",
  "start.quick.next.open": "Seguinte: abrir",
  "start.quick.next.submit": "Abrir comunidade",
  "start.quick.accessLabel": "Quem a pode encontrar e entrar",
  "start.quick.values.heading": "Valores partilhados que as pessoas aceitam",
  "start.quick.values.editLater":
    "Podes editá-los mais tarde na página da comunidade.",

  // ── Texto dos painéis do fio condutor (PANELS) ────────────────────────────
  "start.panel.open.thread": "Abrir",
  "start.panel.open.eyebrow": "A fundar um espaço",
  "start.panel.open.title":
    "Todas as comunidades começaram com ⟪uma pessoa⟫ a abrir uma porta.",
  "start.panel.open.lead":
    "Cabe-te a ti abrir este espaço. Vai passo a passo. Nada fica público antes do fim e podes sair e voltar sempre que quiseres.",
  "start.panel.why.thread": "Porquê",
  "start.panel.why.eyebrow": "Capítulo um · o coração",
  "start.panel.why.title": "Vamos começar pelo ⟪porquê.⟫",
  "start.panel.why.lead":
    "Antes das questões práticas: para que serve este espaço e para quem é? Di-lo de forma simples. É o que as pessoas leem primeiro.",
  "start.panel.who.thread": "Quem",
  "start.panel.who.eyebrow": "Capítulo dois · as pessoas",
  "start.panel.who.title": "Quem estás a ⟪juntar?⟫",
  "start.panel.who.lead":
    "As pessoas que este espaço quer acolher. Dá detalhes e escreve de forma acolhedora. Assim, as pessoas certas percebem que é para elas.",
  "start.panel.safety.thread": "Segurança",
  "start.panel.safety.eyebrow": "Capítulo três · a porta",
  "start.panel.safety.title": "Quem pode ⟪encontrar⟫ este espaço?",
  "start.panel.safety.lead":
    "A escolha mais importante que vais fazer. Decide quem pode ver a comunidade, e como se entra. Podes mudar isto mais tarde.",
  "start.panel.running.thread": "Gestão",
  "start.panel.running.eyebrow": "Capítulo quatro · as mãos",
  "start.panel.running.title": "Quem ⟪tem as chaves?⟫",
  "start.panel.running.lead":
    "A maioria dos espaços funciona melhor com mais do que um par de mãos. Adiciona pessoas corresponsáveis e escolhe o que a comunidade pode fazer.",
  "start.panel.tone.thread": "Tom",
  "start.panel.tone.eyebrow": "Capítulo cinco · a cultura",
  "start.panel.tone.title": "Define ⟪o tom.⟫",
  "start.panel.tone.lead":
    "Cada espaço tem a sua cultura. Aqui tens um pequeno pacto para começar. Fica com o que serve e acrescenta as tuas palavras.",
  "start.panel.feeling.thread": "Ambiente",
  "start.panel.feeling.eyebrow": "Capítulo seis · o ambiente",
  "start.panel.feeling.title": "Dá-lhe ⟪alma.⟫",
  "start.panel.feeling.lead":
    "Uma cor e uma frase que captam a essência do lugar. São pormenores, mas fazem dele um lugar com vida própria.",
  "start.panel.people.thread": "Pessoas",
  "start.panel.people.eyebrow": "Capítulo sete · as primeiras pessoas",
  "start.panel.people.title": "Não abras para ⟪um espaço vazio.⟫",
  "start.panel.people.lead":
    "Um espaço parece vivo quando já há alguém lá dentro. Convida algumas pessoas que adorarias ver à porta no primeiro dia.",
  "start.panel.confirm.thread": "Confirmar",
  "start.panel.confirm.eyebrow": "O último passo",
  "start.panel.confirm.title": "Tudo a postos para ⟪abrir as portas?⟫",
  "start.panel.confirm.lead":
    "Aqui está o espaço todo, num relance. Nada aqui é definitivo. Podes mudar tudo depois de entrares.",

  // ── Capítulo 0 — Abertura ──────────────────────────────────────────────────
  "start.opening.reassure":
    "<strong>Nada do que fazes aqui fica público antes do último passo.</strong> Leva o tempo que precisares, salta o que te deixar com dúvidas e muda de ideias sempre que quiseres. Fundar uma comunidade é um gesto grande e generoso. Não há forma errada de começar.",
  "start.opening.signed":
    "Vais ser a sua primeira pessoa responsável, <strong>{name}</strong>.",

  // ── Capítulo 1 — Porquê ────────────────────────────────────────────────────
  "start.why.nameLabel": "Dá um nome à tua comunidade",
  "start.why.namePlaceholder": "ex.: Nadadoras Sáficas de Domingo",
  "start.why.collisionHead": "Já há alguns espaços parecidos com este:",
  "start.why.purposeLabel": "Para que serve?",
  "start.why.purposePlaceholder":
    "Explica de forma simples: o que acontece aqui e porque é que importa.",
  "start.why.purposeHint":
    "É a primeira coisa que as pessoas leem. Uma ou duas frases calorosas chegam.",
  "start.why.kindLabel": "Que tipo de espaço é?",
  "start.why.tagsLabel": "Etiquetas",
  "start.why.tagsHint":
    "Escolhe até {count}. Aparecem no cartão da tua comunidade e podem ser pesquisadas no Descobrir. Já pré-selecionámos algumas com base na categoria; adiciona ou remove à vontade.",

  // ── Capítulo 2 — Quem ──────────────────────────────────────────────────────
  "start.who.label": "Para quem é este espaço?",
  "start.who.placeholder":
    "ex.: Pessoas trans e não binárias que querem nadar juntas, todos os níveis, sem pressão para ir depressa.",
  "start.who.hint":
    "Dá detalhes e escreve de forma acolhedora. Dizer para <em>quem</em> é ajuda as pessoas certas a sentir que pertencem aqui.",

  // ── Capítulo 3 — Segurança ─────────────────────────────────────────────────
  "start.safety.lead":
    "Esta é a escolha que merece mais reflexão. Define quem se sente em segurança aqui. <strong>Podes mudar isto mais tarde</strong>, mas vale a pena acertares desde já.",
  "start.safety.safestFlag": "Mais seguro",
  "start.safety.findLabel": "Encontrar",
  "start.safety.joinLabel": "Entrar",
  "start.safety.privateReassure":
    "As comunidades privadas nunca aparecem no Descobrir, na pesquisa ou nas sugestões de pessoas. Só quem já está dentro consegue ver quem mais está lá.",
  "start.safety.rosterHeading": "Lista de pessoas",
  "start.safety.rosterToggleTitle":
    "<strong>Mostrar a lista de pessoas a quem faz parte</strong>",
  "start.safety.rosterToggleBody":
    "Se estiver desligado, as pessoas podem estar aqui sem que o nome delas apareça a mais ninguém.",

  // ── Opções de nível de acesso (assistente) ────────────────────────────────
  "start.access.public.name": "Aberta a todas as pessoas",
  "start.access.public.find":
    "Qualquer pessoa na QueerPulse a pode encontrar no Descobrir.",
  "start.access.public.join": "Entram de imediato e já estão dentro.",
  "start.access.public.note":
    "Ótimo para clubes sociais, desporto, e tudo o que cresce de boca em boca.",
  "start.access.request.name": "Com pedido de entrada",
  "start.access.request.find":
    "Listada no Descobrir, para que as pessoas a encontrem.",
  "start.access.request.join":
    "Enviam um pedido, e és tu ou uma pessoa corresponsável que as deixa entrar.",
  "start.access.request.note":
    "Uma porta suave. Boa opção quando queres dizer olá antes de alguém entrar.",
  "start.access.invite.name": "Só com convite",
  "start.access.invite.find":
    "Listada, mas para entrar é preciso um código ou um link de convite.",
  "start.access.invite.join": "Só quem convidaste consegue entrar.",
  "start.access.invite.note":
    "Para círculos mais fechados que ainda assim querem ser visíveis.",
  "start.access.private.name": "Privada e não listada",
  "start.access.private.find":
    "Completamente escondida do Descobrir. Quem faz parte partilha-a de pessoa para pessoa.",
  "start.access.private.join":
    "Só com convite, e ninguém de fora sabe que existe.",
  "start.access.private.note":
    "Para espaços em que a própria visibilidade é um risco: grupos de coming-out, sobreviventes, pessoas que ainda não se assumiram.",

  // ── Capítulo 4 — Gestão ────────────────────────────────────────────────────
  "start.running.stewardsHeading": "Pessoas responsáveis",
  "start.running.stewardsSub":
    "As pessoas corresponsáveis podem dar as boas-vindas a quem chega, manter as conversas vivas e substituir-te quando não puderes. Quem escolheres recebe um convite para partilhar a gestão contigo e entra assim que aceitar. Podes adicionar ou mudar estas pessoas a qualquer momento.",
  "start.running.ownerTag": "Tu · responsável",
  "start.running.coStewardTag": "Corresponsável",
  "start.running.removeAria": "Remover {name}",
  "start.running.addCta": "Adicionar corresponsável",
  "start.running.addStewardModal.eyebrow": "Adicionar corresponsável",
  "start.running.addStewardModal.title": "Escolhe alguém com quem tens conexão",
  "start.running.addStewardModal.sub":
    "Só podes escolher como corresponsáveis pessoas com quem já tens conexão. Pesquisa nas tuas conexões abaixo.",
  "start.running.addStewardModal.searchLabel": "Pesquisar nas tuas conexões",
  "start.running.addStewardModal.searchPlaceholder":
    "Pesquisa por nome ou @slug…",
  "start.running.addStewardModal.empty":
    "Podes adicionar pessoas corresponsáveis assim que tiveres conexões com outras pessoas. Vai a Conexões para alargar primeiro o teu círculo.",
  "start.running.addStewardModal.allListedStewarding":
    "Quem corresponde à pesquisa já é corresponsável.",
  "start.running.insideHeading": "O que está incluído",
  "start.running.insideSub":
    "Ativa o que fizer sentido. Podes sempre adicionar mais depois de a comunidade arrancar.",
  "start.running.alwaysOn": "Sempre ativo",
  "start.running.on": "Ativo",
  "start.running.off": "Inativo",

  // ── Opções de funcionalidades (partilhadas com a pré-visualização) ────────
  "start.feature.discussion.label": "Discussão",
  "start.feature.discussion.desc": "Um quadro partilhado para tópicos.",
  "start.feature.events.label": "Eventos",
  "start.feature.events.desc": "Eventos e um calendário.",
  "start.feature.roster.label": "Lista de pessoas",
  "start.feature.roster.desc": "Uma lista visível de quem está aqui.",

  // ── Capítulo 5 — Tom ───────────────────────────────────────────────────────
  "start.tone.covenantIntro":
    '"Aqui cuidamos de quem está connosco. O carinho vem sempre primeiro, e não há lugar para quem torne este espaço inseguro."',
  "start.tone.addPlaceholder": "Acrescenta um valor por palavras tuas",
  "start.tone.addCta": "Adicionar",
  // PRD-146, the wizard's half of the welcome note.
  "start.tone.welcomeHeading": "A primeira coisa que se lê ao entrar",
  "start.tone.welcomeSub":
    "Opcional. Quem entra vê isto uma vez, logo a seguir a entrar, por cima de tudo o resto no Pulso.",
  "start.tone.welcomeLabel": "Uma nota de boas-vindas",
  "start.tone.welcomePlaceholder":
    "Ainda bem que estás aqui. Começa pelos valores partilhados acima e depois diz olá no Pulso.",
  "start.tone.welcomeHint":
    "Diz olá por palavras tuas e indica o que devem ler primeiro.",
  "start.tone.wrongHeading": "Quando algo corre mal",
  "start.tone.wrongSub":
    "Não vais ter de improvisar. Todas as comunidades começam com os mesmos passos graduais. Podes ajustá-los depois, lá dentro.",

  // ── Sugestões de regras do pacto ──────────────────────────────────────────
  "start.rulePreset.warmth":
    "Trata toda a gente com carinho e respeito: zero tolerância ao preconceito.",
  "start.rulePreset.confidentiality":
    "O que se partilha aqui fica aqui. Sem capturas de ecrã, sem expor ninguém.",
  "start.rulePreset.consent":
    "Primeiro, o consentimento. Pergunta antes de fotos, marcações ou apresentações.",
  "start.rulePreset.welcome":
    "Quem chega pela primeira vez recebe boas-vindas calorosas.",

  // ── Escala de resolução de conflitos ──────────────────────────────────────
  "start.ladder.quietWord.title": "Uma palavra em privado",
  "start.ladder.quietWord.desc":
    "Primeiro, uma pessoa responsável entra em contacto em privado.",
  "start.ladder.reminder.title": "Um lembrete visível",
  "start.ladder.reminder.desc": "O pacto é relembrado ao grupo.",
  "start.ladder.pause.title": "Uma pausa ou um adeus",
  "start.ladder.pause.desc": "Se o mal se repetir, há uma pausa ou a saída.",

  // ── Capítulo 6 — Sentir ────────────────────────────────────────────────────
  "start.feeling.colourLabel": "Escolhe uma cor",
  "start.tint.coral": "Coral quente",
  "start.tint.jade": "Jade calmo",
  "start.tint.plum": "Ameixa escura",
  // PRD-146, the wizard's half of the community mark.
  "start.feeling.avatarLabel": "Uma marca da comunidade",
  "start.feeling.avatarHint":
    "Opcional: uma imagem pequena e quadrada mostrada ao lado do nome da tua comunidade. Pelo menos 200 × 200px.",
  "start.feeling.coverLabel": "Uma imagem de capa",
  "start.feeling.coverHint":
    "Opcional: uma foto larga que recebe as pessoas no cartão da tua comunidade. Pelo menos 1200 × 600px.",
  "start.feeling.taglineLabel": "Uma frase de assinatura",
  "start.feeling.taglinePlaceholder": "Uma frase que capta o ambiente do lugar",
  "start.feeling.taglineHint":
    "Curta e calorosa. Fica por baixo do nome da tua comunidade.",

  // ── Capítulo 7 — Pessoas ───────────────────────────────────────────────────
  "start.people.label": "Pessoas que adorarias ver aqui",
  "start.people.hint":
    "Vão receber um convite caloroso quando abrires: sem pressão, sem spam.",
  "start.people.empty":
    "Ainda não tens conexões. Quando tiveres, vais poder convidar essas pessoas para aqui.",
  "start.people.loadMore": "Mostrar mais conexões",
  "start.people.seedNote":
    "Também podes partilhar o link da tua comunidade assim que abrir. É muitas vezes assim que as primeiras dez pessoas chegam de verdade.",

  // ── Capítulo 8 — Confirmar ─────────────────────────────────────────────────
  "start.confirm.lead":
    "Aqui está o espaço todo, num relance. Nada aqui é definitivo. Podes mudar tudo depois de entrares.",
  "start.confirm.handleLabel": "O endereço da tua comunidade",
  "start.confirm.editCta": "Editar",
  "start.confirm.notSetYet": "Ainda não definido",
  "start.confirm.notChosenYet": "Ainda não escolhido",
  "start.confirm.recap.why": "Porquê",
  "start.confirm.recap.name": "Nome",
  "start.confirm.recap.for": "Para",
  "start.confirm.recap.kind": "Tipo",
  "start.confirm.recap.who": "Quem",
  "start.confirm.recap.gathering": "Evento",
  "start.confirm.recap.safety": "Segurança",
  "start.confirm.recap.access": "Acesso",
  "start.confirm.recap.roster": "Lista",
  "start.confirm.rosterVisible": "Visível para quem faz parte",
  "start.confirm.rosterHidden": "Escondida",
  "start.confirm.recap.running": "Gestão",
  "start.confirm.recap.stewards": "Pessoas responsáveis",
  "start.confirm.stewardsValue":
    "{count} pessoas convidadas (tu + {co} corresponsáveis)",
  "start.confirm.handleTaken":
    "Esse endereço já está ocupado. Experimenta outro.",
  "start.confirm.recap.inside": "Incluído",
  "start.confirm.recap.toneFeeling": "Tom e ambiente",
  "start.confirm.recap.sharedValues": "Valores partilhados",
  "start.confirm.sharedValuesCount": "{count} combinados",
  // PRD-146. The recap rows for the two new fields. An unset value reuses the
  // existing `start.confirm.notSetYet`.
  "start.confirm.recap.avatar": "Marca da comunidade",
  "start.confirm.recap.welcome": "Nota de boas-vindas",
  "start.confirm.avatarChosen": "Escolhida",
  "start.confirm.recap.tagline": "Frase de assinatura",
  "start.confirm.recap.firstPeople": "Primeiras pessoas",
  "start.confirm.recap.inviting": "A convidar",
  "start.confirm.invitingCount": "{count} logo no primeiro dia",
  "start.confirm.costNote":
    "<strong>Fundar uma comunidade é grátis e vai ser sempre.</strong> A QueerPulse nunca cobra para juntares a tua gente.",
  "start.confirm.consentText":
    "<strong>Vou cuidar deste espaço com atenção.</strong> Percebo que sou responsável por o manter seguro e acolhedor, e que as diretrizes da comunidade QueerPulse também se aplicam aqui.",

  // ── Coluna de pré-visualização ao vivo ─────────────────────────────────────
  "start.preview.liveLabel": "Pré-visualização ao vivo",
  "start.preview.emptyBody":
    "A tua comunidade toma forma aqui à medida que avanças.",
  "start.preview.purposePlaceholder": "Para que é este espaço?",
  "start.preview.insideLabel": "O que está incluído",
  "start.preview.foundingMembers": "Pessoas fundadoras",
  "start.preview.footNote": "Ainda nada é público. Só tu consegues ver isto.",
  "start.preview.handleFallback": "a-tua-comunidade",

  // ── Opções de categoria (chips + distintivos do assistente) ───────────────
  "start.category.social.label": "Social",
  "start.category.social.badge": "Clube social",
  "start.category.arts.label": "Artes e cultura",
  "start.category.arts.badge": "Coletivo de artes",
  "start.category.activism.label": "Ativismo",
  "start.category.activism.badge": "Grupo de ativismo",
  "start.category.support.label": "Apoio",
  "start.category.support.badge": "Círculo de apoio",
  "start.category.sports.label": "Desporto e movimento",
  "start.category.sports.badge": "Equipa desportiva",
  "start.category.professional.label": "Profissional",
  "start.category.professional.badge": "Rede profissional",

  // ── Painel de sucesso (StartCommunitySuccess) ─────────────────────────────
  "start.success.title": "As tuas portas estão",
  "start.success.em": "abertas.",
  "start.success.closeLabel": "Entrar",
  "start.success.liveYours":
    "<strong>{name}</strong> está no ar e fica ao teu cuidado.",
  "start.success.invitesOnWay_one": "{count} convite caloroso a caminho.",
  "start.success.invitesOnWay_other": "{count} convites calorosos a caminho.",
  "start.success.inviteWheneverReady":
    "Convida pessoas quando quiseres. Sem pressa.",
  "start.success.postFirstHello":
    "Publica um primeiro olá para que ninguém entre num espaço vazio.",
  "start.success.backToHub": "Voltar ao teu hub",
  "start.success.startAnother": "Começar outra",
  "start.success.body":
    "Abriste algo real hoje. {name} já tem uma casa na QueerPulse, uma porta para a tua gente atravessar. Vai dizer o primeiro olá.",

  // ── Notificações (StartCommunityPage) ─────────────────────────────────────
  "start.toast.createError":
    "Não foi possível abrir a tua comunidade. Tenta novamente.",
  "start.toast.created": "{name} está no ar. Boas-vindas, responsável",
  "start.toast.draftDiscardError":
    "Não conseguimos apagar o teu rascunho antigo. Continua guardado",
  // CreatorDraftNotice junto à linha de gravação do assistente
  "creatorDraftNote.body":
    "A nossa equipa pode ver este rascunho da página da tua comunidade e dar-te uma mão se precisares. Não vemos quem convidas",

  // ── Texto composto no adaptador (api/communities.adapters.ts, useAllCommunities.ts) ──
  "common.count.members_one": "{count} pessoa",
  "common.count.members_other": "{count} pessoas",
  "common.count.membersOnly": "Só para pessoas da comunidade",
  "detail.founded": "Fundada em {date}",
  "detail.foundedRecently": "Fundada recentemente",
  "detail.foundedJustNow": "Fundada agora mesmo",
  "detail.nowReading": "A ler agora: <strong>{book}</strong>",
  "detail.cadenceDefault": "A encontrar o seu ritmo",
  "detail.nextEvent.soonChip": "em breve",
  "detail.nextEvent.tbaTitle": "Próximo evento a anunciar",
  "detail.nextEvent.checkEventsTab": "Vê o separador de eventos",
  "detail.nextEvent.openToMembers": "Aberto às pessoas da comunidade",
  "detail.nextEvent.firstTitle": "Primeiro evento, a anunciar",
  "detail.nextEvent.onceFewPeople": "Assim que houver algumas pessoas",
  "detail.nextEvent.openToAllMembers":
    "Aberto a todas as pessoas da comunidade",
  "detail.topicThread.welcomeTitle": "Boas-vindas a {name}",
  "detail.topicThread.recently": "recentemente",
  "detail.topicThread.justNow": "agora mesmo",
  "detail.topicThread.welcomeSayHello": "Boas-vindas a {name}. Diz olá",
  "detail.topicThread.beginningPost":
    "{name} está mesmo a começar. Apresenta-te e conta-nos o que te trouxe até aqui.",
  "detail.organiser.founder": "Pessoa fundadora",
  "detail.organiser.justOpened": "Acabou de abrir {name}. {blurb}",
  "detail.about.whoForLine": "Para quem é: {whoFor}",

  // ── Editar comunidade (EditCommunityModal) ────────────────────────────────
  "edit.cta": "Editar comunidade",
  "edit.eyebrow": "Definições da comunidade",
  "edit.title": "Editar a tua comunidade",
  "edit.save": "Guardar alterações",
  "edit.saving": "A guardar…",
  "edit.cancel": "Cancelar",
  "edit.field.name": "Nome",
  "edit.field.tagline": "Frase de assinatura",
  "edit.field.nowReading": "A ler agora",
  "edit.field.nowReadingHint":
    "O livro que o clube está a ler agora. Muda-o quando passarem ao próximo.",
  "edit.field.nowReadingPlaceholder": "ex.: O Quarto de Giovanni",
  // PRD-146. The community mark and the welcome note. Both were accepted by
  // create and update and rendered by the welcome card, and no surface had a
  // field for either, so neither could ever be set. `mark` rather than
  // `avatar`: an avatar reads as a person here, and the roster faces sit
  // beside it on the same card.
  "edit.field.avatar": "Marca da comunidade",
  "edit.field.avatarHint":
    "Uma imagem pequena e quadrada mostrada ao lado do nome da tua comunidade. Pelo menos 200 × 200px.",
  "edit.field.welcome": "Nota de boas-vindas",
  "edit.field.welcomeHint":
    "Aparece uma vez a cada pessoa nova, logo a seguir a entrar. Deixa em branco para não haver boas-vindas.",
  "edit.field.welcomePlaceholder":
    "Ainda bem que estás aqui. Começa pelos valores partilhados e depois diz olá no Pulso.",
  "edit.field.cover": "Imagem de capa",
  "edit.field.coverHint":
    "Uma foto larga mostrada no cartão da tua comunidade. Pelo menos 1200 × 600px.",
  "edit.field.type": "Tipo de espaço",
  "edit.field.whoFor": "Para quem é",
  "edit.field.purpose": "Para que serve",
  "edit.field.access": "Quem a pode encontrar",
  "edit.field.rosterVisible": "Mostrar a lista de pessoas a quem faz parte",
  "edit.ownerOnlyHint": "Só a pessoa responsável pode mudar isto.",
  "edit.field.features": "O que está incluído",
  "edit.field.rules": "Valores partilhados",
  "edit.field.tags": "Etiquetas",
  "edit.field.tagsHint":
    "Escolhe até {count}. Aparecem no cartão da tua comunidade e podem ser pesquisadas no Descobrir.",
  "tagPicker.overlapHint":
    "Estas etiquetas costumam sobrepor-se. Escolhe a que encaixa melhor.",
  "tagPicker.choose": "Escolher etiquetas",
  "tagPicker.addMore": "Adicionar mais etiquetas",
  "tagPicker.collapse": "Mostrar menos",
  "tagPicker.count": "{count} de {max} escolhidas",
  "tagPicker.countAtLimit":
    "{max} de {max} escolhidas. Tira uma para escolheres outra.",
  "tagPicker.empty": "Ainda não escolheste etiquetas.",
  "edit.suggestTag.trigger":
    "Não encontras a etiqueta de que precisas? Sugere uma",
  // PRD-140. The invitations shelf: everything a member has been invited to, in
  // one place, because the notification alone used to lead to a page that
  // redirected them away with no explanation. `Open` rather than `Accept`:
  // accepting is the ordinary join, so the house rules are still read on the
  // way in.
  "invites.title": "Os teus convites",
  "invites.intro":
    "Comunidades que te convidaram a entrar. A decisão de entrar é sempre tua.",
  "invites.from": "Convite de {name}",
  "invites.fromUnknown": "Convite da moderação",
  "invites.openCta": "Abrir a comunidade",
  "invites.acceptAriaLabel": "Abrir {name} para aceitar o convite",
  "invites.declineAriaLabel": "Recusar o convite para {name}",
  "invites.empty.title": "Sem convites de momento",
  "invites.empty.description":
    "Quando uma comunidade te convidar, o convite fica à tua espera aqui.",
  // Ver o comentario na versao EN.
  "edit.suggestTag.closeCta": "Fechar",
  "edit.suggestTag.log.empty": "Ainda ninguém aqui sugeriu uma etiqueta.",
  "edit.suggestTag.log.emptyHint":
    "Tudo o que enviares neste formulário aparece aqui, com o ponto de situação.",
  "edit.suggestTag.log.errorTitle":
    "Não conseguimos carregar as vossas sugestões",
  "edit.suggestTag.log.resolvedOn": "Lida a {date}",
  "edit.suggestTag.log.sentBy": "Sugerida por {name}",
  "edit.suggestTag.log.sentOn": "Enviada a {date}",
  "edit.suggestTag.log.status.pending": "À espera de ser lida",
  "edit.suggestTag.log.status.resolved": "Lida pela equipa",
  "edit.suggestTag.log.statusHint":
    "Lida quer dizer que alguém da equipa da plataforma viu a tua sugestão. A lista de etiquetas é feita à mão, por isso uma etiqueta só aparece depois de ser adicionada.",
  "edit.suggestTag.log.sub":
    "O que esta comunidade já pediu e em que ponto está cada sugestão.",
  "edit.suggestTag.log.title": "Etiquetas sugeridas aqui",
  "edit.suggestTag.title": "Sugerir uma etiqueta",
  "edit.suggestTag.sub":
    "Vamos analisá-la e podemos juntá-la à lista de etiquetas.",
  "edit.suggestTag.labelField": "Nome da etiqueta",
  "edit.suggestTag.labelPlaceholder": "ex.: Família Escolhida",
  "edit.suggestTag.noteField": "Nota (opcional)",
  "edit.suggestTag.notePlaceholder":
    "Porque é que esta etiqueta ajudaria a tua comunidade?",
  "edit.suggestTag.cancel": "Cancelar",
  "edit.suggestTag.submit": "Enviar sugestão",
  "edit.suggestTag.submitting": "A enviar…",
  "edit.suggestTag.successToast": "Agradecemos. Vamos analisar essa etiqueta.",
  "edit.suggestTag.errorToast":
    "Não foi possível enviar a tua sugestão. Tenta novamente.",
  "edit.rules.add": "Adicionar",
  "edit.rules.addPlaceholder": "Adiciona um valor partilhado…",
  "edit.rules.remove": "Remover regra",
  "edit.missing.title": "Falta preencher para guardar",
  "edit.changes.title": "Ao guardar, vais alterar",
  "edit.changes.added": "A adicionar: {values}",
  "edit.changes.removed": "A remover: {values}",
  "edit.changes.reordered": "Os mesmos valores, por outra ordem",
  "edit.changes.otherField": "Outras definições",
  "edit.changes.reconsent":
    "Se alterares os valores partilhados, toda a gente na comunidade tem de voltar a aceitá-los antes de poder publicar.",
  "edit.toast.saved": "Alterações guardadas",
  "edit.toast.error": "Não foi possível guardar as alterações. Tenta de novo.",
  "edit.preview.title": "O teu cartão",
  "edit.preview.hint":
    "É assim que a tua comunidade aparece no Descobrir e nos perfis das pessoas. Atualiza-se enquanto escreves.",
  "edit.preview.namePlaceholder": "A tua comunidade",
  "edit.preview.taglinePlaceholder": "A tua frase de assinatura aparece aqui.",

  // ── Descobrir: filtro de etiquetas ────────────────────────────────────────
  "discover.filter.tagsTitle": "Etiquetas",
  "discover.filter.tagsAriaLabel": "Filtrar comunidades por etiqueta",
  "discover.filter.tagsSearchPlaceholder": "Pesquisar etiquetas",
  "discover.filter.tagsNoMatch": "Nenhuma etiqueta corresponde a “{query}”.",
  "discover.filter.tagWithCount_one": "{label}, {count} comunidade",
  "discover.filter.tagWithCount_other": "{label}, {count} comunidades",

  // ── Vocabulário de etiquetas curadas (COMMUNITY_TAGS, communityTags.data.ts) ──
  // Mostradas como pastilhas em cada cartão de comunidade e como as opções do
  // seletor no modal de edição / filtro do Descobrir. Os slugs são um
  // vocabulário fixo e partilhado com o backend — ver o comentário em
  // communityTags.data.ts antes de mexer nesta lista.
  "tag.trans-nonbinary": "Trans & Não-Binárie",
  "tag.sapphic-wlw": "Sáfica / MQM",
  "tag.gay-men": "Homens Gays",
  "tag.bisexual-pan": "Bissexual & Pan",
  "tag.asexual-aromantic": "Assexual & Aromântique",
  "tag.two-spirit": "Two-Spirit",
  "tag.intersex": "Intersexo",
  "tag.bipoc-led": "Liderança BIPOC",
  "tag.disability-chronic-illness": "Deficiência & Doença Crónica",
  "tag.neurodivergent": "Neurodivergente",
  "tag.deaf-hard-of-hearing": "Surdez & Baixa Audição",
  "tag.elders-50-plus": "Pessoas Mais Velhas (50+)",
  "tag.youth-18-24": "Jovens (18-24)",
  "tag.parents-family": "Mães, Pais & Família",
  "tag.polyamory-enm": "Poliamor & Não Monogamia",
  "tag.leather-kink": "Couro & Kink",
  "tag.bear-cub": "Ursos & Cubs",
  "tag.drag-performance": "Drag & Artes Performativas",
  "tag.beginner-friendly": "Para Quem Quer Aprender",
  "tag.in-person-meetups": "Eventos Presenciais",
  "tag.virtual-online": "Virtual/Online",
  "tag.local-city-based": "Local/Na Cidade",
  "tag.peer-support": "Apoio entre Pares",
  "tag.discussion-group": "Grupo de Discussão",
  "tag.book-club": "Clube de Leitura",
  "tag.study-group": "Grupo de Estudo",
  "tag.game-night": "Noite de Jogos",
  "tag.sober-substance-free": "Sobriedade & Sem Substâncias",
  "tag.twelve-step-recovery": "12 Passos & Recuperação",
  "tag.creative-collective": "Coletivo Criativo",
  "tag.mentorship": "Mentoria",
  "tag.mental-health": "Saúde Mental",
  "tag.coming-out-support": "Apoio para Sair do Armário",
  "tag.health-wellness": "Saúde & Bem-Estar",
  "tag.career-networking": "Carreira & Networking",
  "tag.housing-roommates": "Habitação & Colegas de Casa",
  "tag.legal-immigration": "Jurídico & Imigração",
  "tag.faith-spirituality": "Fé & Espiritualidade",
  "tag.sports-fitness": "Desporto & Fitness",
  "tag.outdoors-hiking": "Ar Livre & Caminhadas",
  "tag.music": "Música",
  "tag.film-tv": "Cinema & TV",
  "tag.tech-gaming": "Tecnologia & Jogos",
  "tag.fashion-style": "Moda & Estilo",
  "tag.food-cooking": "Comida & Culinária",
  "tag.arts-crafts": "Artes & Artesanato",
  "tag.activism-mutual-aid": "Ativismo & Ajuda Mútua",
  "tag.politics-advocacy": "Política & Defesa de Direitos",
  "tag.nightlife-events": "Vida Noturna & Eventos",
  "tag.hiv-wellness": "VIH+ & Bem-Estar",
  "tag.trans-health-medical": "Saúde Trans & Cuidados Médicos",
  "tag.sex-worker-allies": "Aliança com Profissionais do Sexo",
  "tag.accessibility-first": "Acessibilidade em Primeiro Lugar",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PHOTO-ESCALATE — PHOTO-ESCALATE (TS-14) — the mod tools report row. Sits beside the existing detail.modtools.reports.staffOnlyNote, which stays as-is for the emergency band. This one is shown when the report is about something the platform will not show a community moderator (a gathering photo today), so Take it down and Dismiss are absent and escalation is the offered action.
  "detail.modtools.reports.unviewableSubjectNote":
    "Esta denúncia é sobre uma foto que não te podemos mostrar aqui. A equipa da plataforma consegue vê-la, por isso é ela que decide. Encaminha-a e acrescenta o que souberes sobre o evento ou sobre quem lá esteve.",

  // ── Biblioteca de valores partilhados ──────────────────────────────────────
  // O catálogo por trás de "Ver valores" no capítulo Tom do assistente e no
  // EditCommunityModal. Os ids e temas vivem em
  // `startCommunity/sharedValueLibrary.data.ts`; os quatro valores com que uma
  // comunidade nova começa mantêm as chaves `start.rulePreset.*` acima.
  "values.picker.cta": "Ver {count} valores partilhados",
  "values.picker.title": "Valores partilhados",
  "values.picker.sub":
    "Escolhe os que encaixam na tua comunidade. Podes na mesma escrever os teus.",
  "values.picker.searchPlaceholder": "Pesquisa valores…",
  "values.picker.searchAria": "Pesquisar valores partilhados",
  "values.picker.empty":
    "Não há nada aqui que corresponda. Fecha isto e escreve-o por palavras tuas.",
  "values.picker.count": "{count} de {max} escolhidos",
  "values.picker.cancelCta": "Cancelar",
  "values.picker.confirmCta": "Usar estes valores",
  "values.picker.longList":
    "Cada pessoa nova lê isto tudo quando entra. Uma lista mais curta fica na memória.",
  "values.picker.full":
    "São {max} valores, o máximo que uma comunidade pode ter. Desmarca um para abrir espaço.",

  "values.theme.safety": "Segurança e respeito",
  "values.theme.privacy": "Consentimento e privacidade",
  "values.theme.access": "Acesso e acolhimento",
  "values.theme.conflict": "Conflito e reparação",
  "values.theme.money": "Dinheiro e reciprocidade",
  "values.theme.substances": "Bebida e substâncias",
  "values.theme.intimacy": "Namoriscar e intimidade",
  "values.theme.showingUp": "Estar presente",
  "values.theme.family": "Crianças e família",
  "values.theme.organising": "Política e organização",

  "values.lib.noPunchingDown":
    "Gozar com quem tem menos poder não é brincadeira. Piadas à custa de alguém acabam aqui.",
  "values.lib.transWelcome":
    "Pessoas trans e não binárias são bem-vindas aqui, sem reservas.",
  "values.lib.identityNotDebate":
    "A identidade de ninguém está aberta a debate.",
  "values.lib.racismNamed":
    "O racismo é nomeado e tratado, mesmo quando é subtil.",
  "values.lib.bodyComments":
    "Sem comentários ao corpo, ao peso ou ao aspeto de ninguém, a não ser que a pessoa os peça.",
  "values.lib.listenFirst":
    "Quando alguém diz que algo lhe doeu, ouvimos antes de explicar.",
  "values.lib.tellAnOrganiser":
    "Se te sentires em risco, fala com quem organiza. Vão levar-te a sério.",

  "values.lib.photoYes":
    "Só se fotografa alguém com o sim dessa pessoa, todas as vezes.",
  "values.lib.pronounsUsed":
    "Pergunta pelos pronomes, usa-os e corrige-te sem drama.",
  "values.lib.chosenNames":
    "Só nomes escolhidos. O nome antigo de cada pessoa fica para trás.",
  "values.lib.noForwarding":
    "Nada do que se escreve aqui é reencaminhado para fora.",
  "values.lib.contactsTheirs":
    "Os contactos de cada pessoa só são partilhados pela própria.",
  "values.lib.gatheringsOffline":
    "O que acontece num evento fica fora da internet depois.",

  "values.lib.accessDetails":
    "Os detalhes de acessibilidade vão em cada publicação de evento, antes de alguém ter de perguntar.",
  "values.lib.plainLanguage":
    "Linguagem simples. Explicamos o jargão ou deixamo-lo de fora.",
  "values.lib.scentAware":
    "Nos eventos evitamos perfumes fortes, para que quem é sensível possa vir.",
  "values.lib.quieterSpace":
    "Há sempre um sítio mais calmo para onde ir quando for demais.",
  "values.lib.noAssumedKnowledge":
    "Ninguém tem de conhecer as referências todas para pertencer aqui.",
  "values.lib.remoteOption":
    "Sempre que der, há forma de participar sem estar no local.",
  "values.lib.ownLanguage":
    "Cada pessoa pode falar a língua em que se sente mais em casa.",

  "values.lib.repairFirst": "Procuramos reparar antes de punir, e é a sério.",
  "values.lib.directFirst":
    "Fala diretamente com a pessoa sempre que for seguro fazê-lo.",
  "values.lib.noPileOn":
    "Uma pessoa trata do problema. Não caímos em grupo em cima de ninguém.",
  "values.lib.apologyIsAction":
    "Um pedido de desculpa é aquilo que mudas a seguir.",
  "values.lib.sayWhenItLanded":
    "Parte do princípio de que houve boa intenção e diz na mesma quando algo caiu mal.",
  "values.lib.stepBackStepUp":
    "Se já falaste muito, deixa espaço. Se falaste pouco, queremos ouvir-te.",
  "values.lib.mediationOffered":
    "Quem organiza senta-se com as duas pessoas quando isso ajudar.",
  "values.lib.leaveTheThread":
    "Podes sair de qualquer conversa. Ninguém deve uma discussão a ninguém.",

  "values.lib.costNoBarrier":
    "O dinheiro nunca é a razão para alguém não poder vir.",
  "values.lib.slidingScale":
    "Preço ajustado ao que podes pagar, e ninguém fica de fora por falta de dinheiro.",
  "values.lib.costsInTheOpen":
    "Dizemos quanto custam as coisas e para onde vai o dinheiro.",
  "values.lib.noSelling":
    "Aqui estamos em comunidade, por isso ninguém vende nada a ninguém.",
  "values.lib.labourNamed":
    "O trabalho de manter isto é nomeado em voz alta e repartido.",
  "values.lib.payThePerformers":
    "Quem atua, ensina ou cozinha aqui recebe por isso.",
  "values.lib.askWhatHelps":
    "Quando alguém precisa de ajuda, perguntamos o que ajudaria mesmo.",
  "values.lib.noDebts":
    "A ajuda dada aqui não é uma dívida que alguém tenha de pagar.",

  "values.lib.softDrinksGood":
    "Há sempre algo bom para beber que não seja álcool.",
  "values.lib.neverAskedTwice":
    "A ninguém se pergunta duas vezes se quer uma bebida.",
  "values.lib.soberGatherings":
    "Parte do que fazemos é totalmente sem álcool, e dizemo-lo à partida.",
  "values.lib.harmReduction":
    "Redução de riscos, sem julgamentos. Partilhamos o que sabemos.",
  "values.lib.stayWithThem":
    "Se alguém não estiver bem, fica alguém com essa pessoa.",
  "values.lib.substanceFree": "Os nossos eventos são livres de substâncias.",
  "values.lib.recoveryRespected":
    "A recuperação de cada pessoa é respeitada e fica fora das conversas.",
  "values.lib.getHomeSafe":
    "Garantimos que toda a gente tem forma de chegar a casa.",

  "values.lib.flirtingAndNo":
    "Namoriscar é bem-vindo. Um não é uma frase completa.",
  "values.lib.communityFirst":
    "Aqui, a comunidade vem primeiro. Lê a situação antes de te aproximares.",
  "values.lib.noUnsolicitedImages":
    "Sem fotos não pedidas do corpo de ninguém, nunca.",
  "values.lib.askBeforeMessages":
    "Pergunta em público antes de ires para as mensagens privadas de alguém.",
  "values.lib.takeANo": "Aceita um não com elegância e deixa que fique por aí.",
  "values.lib.relationshipsRespected":
    "Cada pessoa vive as relações à sua maneira, e isso é respeitado aqui.",
  "values.lib.enthusiasticYes":
    "Vai confirmando pelo caminho. O entusiasmo é o único sim que conta.",
  "values.lib.desiresPrivate":
    "Os desejos de cada pessoa são dela, para partilhar ou guardar.",

  "values.lib.sayIfYouCannot":
    "Se disseste que vinhas, avisa quando não puderes.",
  "values.lib.arriveOnTime":
    "Chegar mais ou menos a horas é uma gentileza para quem montou tudo.",
  "values.lib.helpPackDown":
    "Toda a gente ajuda a deixar o sítio como o encontrámos.",
  "values.lib.lurkingIsFine":
    "Ler sem publicar é uma forma legítima de estar aqui.",
  "values.lib.noObligation": "Ninguém tem de ir a tudo para pertencer.",
  "values.lib.bringAFriend":
    "Traz alguém que encaixe, e explica-lhe primeiro como isto funciona.",
  "values.lib.answerNewcomers":
    "Quando uma pessoa nova diz olá, alguém responde.",
  "values.lib.rotateTheJobs":
    "As tarefas rodam para não serem sempre as mesmas pessoas a carregar tudo.",

  "values.lib.kidsWelcome":
    "As crianças são bem-vindas em tudo o que estiver marcado como para famílias.",
  "values.lib.chosenFamily": "A família escolhida conta como família aqui.",
  "values.lib.carersSupported": "Quem cuida recebe ajuda para participar.",
  "values.lib.ageStated": "Cada evento diz claramente para que idades é.",
  "values.lib.adultsOnly":
    "Parte do que fazemos é só para maiores de idade, e isso é sempre dito claramente.",
  "values.lib.partnersWelcome":
    "Podes trazer o teu par, a não ser que o evento diga o contrário.",
  "values.lib.somewhereForKids":
    "Há um sítio para uma criança descansar ou comer.",
  "values.lib.schedulingReal":
    "Tentamos marcar as coisas à volta dos horários da escola e dos turnos.",

  "values.lib.noPolice":
    "A polícia só é chamada com o consentimento da pessoa afetada.",
  "values.lib.smallAndAccessible":
    "Preferimos continuar a ser uma comunidade pequena e acertar na acessibilidade.",
  "values.lib.decisionsInTheOpen":
    "As decisões que afetam toda a gente são tomadas onde toda a gente vê.",
  "values.lib.solidarityNamed":
    "Dizemos com quem estamos, mesmo quando isso nos custa.",
  "values.lib.noBrandUse":
    "Ninguém usa o nome desta comunidade para vender uma marca.",
  "values.lib.dataMinimal":
    "Guardamos o mínimo possível de informação sobre cada pessoa.",
  "values.lib.noSpokespeople":
    "Ninguém fala em nome de toda a comunidade sem que lho peçam.",
  "values.lib.disagreeOnTactics":
    "Podes discordar das táticas e continuar a pertencer aqui.",

  // ── Espaços (subcomunidades) ────────────────────────────────────────────────
  "spaces.tab.intro":
    "Espaços mais pequenos dentro de {name}. Entra nos que fazem sentido para ti.",
  "spaces.tab.empty.title": "Ainda não há espaços",
  "spaces.tab.empty.body":
    "A moderação pode abrir um espaço nas ferramentas de moderação.",
  "spaces.tab.error": "Não foi possível carregar os espaços.",
  "spaces.tab.retry": "Tentar de novo",
  "spaces.card.count_one": "{count} pessoa",
  "spaces.card.count_other": "{count} pessoas",
  "spaces.card.joined": "Estás dentro",
  "spaces.breadcrumb.label": "Voltar a {name}",
  "spaces.rules.fromParent": "De {name}",
  "spaces.rules.spaceAdds": "Este espaço acrescenta",
  "spaces.join.parentFirst": "Entra primeiro em {name}",
  "spaces.join.rulesNote":
    "Já aceitaste as regras de {name}. Este espaço acrescenta algumas regras próprias.",
  "spaces.paused.title": "Este espaço está em pausa",
  "spaces.paused.parent":
    "Este espaço está em pausa porque {name} está em pausa.",
  "spaces.mod.label": "Espaços",
  "spaces.mod.intro":
    "Abre um espaço mais pequeno dentro desta comunidade. Só quem já está aqui pode entrar.",
  "spaces.mod.create": "Criar um espaço",
  "spaces.mod.form.name": "Nome",
  "spaces.mod.form.handle": "Endereço",
  "spaces.mod.form.tagline": "Frase curta",
  "spaces.mod.form.purpose": "Para que serve",
  "spaces.mod.form.tier": "Quem pode entrar",
  "spaces.mod.form.rules": "Regras extra para este espaço",
  "spaces.mod.form.rulesHint": "As regras de {name} já se aplicam aqui.",
  "spaces.mod.form.addRule": "Adicionar regra",
  "spaces.mod.form.tierLocked":
    "Um espaço não pode ser mais aberto do que {name}.",
  "spaces.mod.form.submit": "Criar espaço",
  "spaces.mod.form.basics": "O essencial",
  "spaces.mod.form.handleHelper":
    "Preenchido a partir do nome até o alterares.",
  "spaces.mod.form.taglineHelper": "Uma linha, mostrada no cartão do espaço.",
  "spaces.mod.form.purposeHelper":
    "O que vão as pessoas fazer aqui? Bastam umas frases.",
  "spaces.mod.form.charCount": "{count}/{max}",
  "spaces.mod.form.tierDescription.public":
    "Qualquer pessoa em {name} pode entrar logo.",
  "spaces.mod.form.tierDescription.request":
    "Quem está em {name} pede para entrar e a moderação aprova.",
  "spaces.mod.form.tierDescription.invite":
    "Aparece com os outros espaços de {name}. Só entra quem receber convite.",
  "spaces.mod.form.tierDescription.private":
    "Não aparece na lista de espaços para quem está de fora. Só entra quem receber convite.",
  "spaces.mod.form.optional": "Opcional",
  "spaces.mod.form.rulesCount": "{count} de {max}",
  "spaces.mod.form.rulePlaceholder":
    "Por exemplo: Pede antes de partilhar fotos de um evento",
  "spaces.mod.form.requiredHint":
    "Para criar o espaço, preenche os quatro campos do essencial.",
  "spaces.mod.form.creating": "A criar…",
  "spaces.mod.form.cancel": "Cancelar",
  "spaces.mod.created": "Espaço criado",
  "spaces.mod.notAllowed":
    "Esta comunidade não pode abrir espaços neste momento.",
  "spaces.mod.list.title": "Espaços nesta comunidade",
  "spaces.mod.list.empty": "Ainda não há espaços.",
  "spaces.request.offTitle":
    "Os espaços ainda não estão ativos nesta comunidade",
  "spaces.request.intro":
    "Os espaços são grupos mais pequenos dentro desta comunidade, como um canto para mães e pais ou um clube de leitura. Só quem já está aqui pode entrar.",
  "spaces.request.note.label": "Que espaços abririas?",
  "spaces.request.note.helper":
    "Opcional. A equipa da QueerPulse lê isto com o teu pedido.",
  "spaces.request.note.placeholder":
    "Por exemplo: um espaço para mães e pais e outro para quem chegou há pouco à cidade.",
  "spaces.request.submit": "Pedir espaços",
  "spaces.request.sending": "A enviar…",
  "spaces.request.sent": "Pedido enviado à equipa da QueerPulse",
  "spaces.request.error": "Não foi possível enviar o pedido. Tenta de novo.",
  "spaces.request.alreadyOpen":
    "Já há um pedido à espera da equipa da QueerPulse.",
  "spaces.request.alreadyAllowed":
    "Os espaços já estão ativos nesta comunidade.",
  "spaces.request.approved": "Os espaços estão ativos. A atualizar…",
  "spaces.request.pending":
    "Pedido feito a {date}. À espera da equipa da QueerPulse.",
  "spaces.request.withdraw": "Retirar pedido",
  "spaces.request.withdrawn": "Pedido retirado",
  "spaces.request.withdrawError":
    "Não foi possível retirar o pedido. Tenta de novo.",
  "spaces.request.declined": "A equipa da QueerPulse recusou o último pedido.",
  "spaces.request.declinedReason": "A nota da equipa: {reason}",
  "spaces.request.askAgain": "Podes voltar a pedir quando quiseres.",
  "spaces.request.staffOnly":
    "Só a pessoa responsável ou quem é cotitular pode pedir espaços.",
  "spaces.request.loadError": "Não foi possível carregar o estado do pedido.",
  "spaces.request.retry": "Tentar de novo",

  // Separador Eventos: um convívio em que esta comunidade é convidada nomeia a comunidade principal.
  "detail.events.withLead": "Com {name}",
  "error.ratifiedBarNeedsOwnerLevel":
    "Uma segunda pessoa da moderação assinou este bloqueio para o tornar permanente, por isso só a pessoa responsável ou quem é cotitular o pode levantar ou dar-lhe uma data de fim.",
  "error.ownerPlacedBanNeedsOwnerLevel":
    "Este bloqueio foi aplicado pela pessoa responsável ou por quem é cotitular, por isso só a pessoa responsável ou quem é cotitular o pode levantar ou encurtar.",
  "ownershipOffer.title": "Passar esta comunidade a outra pessoa",
  "ownershipOffer.explainer":
    "Escolhe um membro a quem a oferecer. Pode aceitar ou recusar, a gestão só passa quando aceitar, e a oferta expira ao fim de 14 dias.",
  "ownershipOffer.send": "Enviar oferta",
  "ownershipOffer.pending": "Oferta enviada a {name}. Expira a {date}.",
  "ownershipOffer.cancel": "Cancelar oferta",
  "ownershipOffer.cancelled": "Oferta cancelada.",
  "ownershipOffer.inboxTitle": "Ofertas de gestão",
  "ownershipOffer.inboxItem": "{name} ofereceu-te a gestão.",
  "ownershipOffer.accept": "Aceitar a gestão",
  "ownershipOffer.decline": "Recusar oferta",
  "ownershipOffer.accepted":
    "Agora és a pessoa responsável por {communityName}.",
  "ownershipOffer.declined": "Oferta recusada. A gestão fica como estava.",
  "ownershipOffer.expiresOn": "Disponível até {date}",
  "ownershipOffer.error.OWNERSHIP_OFFER_OPEN":
    "Esta comunidade já tem uma oferta em aberto. Cancela-a para a ofereceres a outra pessoa.",
  "ownershipOffer.error.OWNERSHIP_OFFER_NOT_FOUND":
    "Não encontrámos essa oferta. Pode ter sido cancelada.",
  "ownershipOffer.error.OWNERSHIP_OFFER_ANSWERED":
    "Esta oferta já teve resposta.",
  "ownershipOffer.error.OWNERSHIP_OFFER_EXPIRED":
    "Esta oferta expirou. Pede à pessoa responsável que envie uma nova.",
  "ownershipOffer.error.OWNERSHIP_OFFER_OWNER_CHANGED":
    "Esta comunidade mudou de mãos desde que a oferta foi feita, por isso agora só a podes recusar.",
  "ownershipOffer.error.OWNERSHIP_OFFER_RECIPIENT_NOT_MEMBER":
    "Saíste desta comunidade, por isso agora só podes recusar a oferta.",
  "ownershipOffer.error.OWNERSHIP_OFFER_SELF":
    "Já és a pessoa responsável por esta comunidade.",
  "ownershipOffer.error.OWNERSHIP_OFFER_ALREADY_OWNER":
    "Essa pessoa já é responsável por esta comunidade.",
  "ownershipOffer.error.OWNERSHIP_OFFER_HOUSE_ACCOUNT":
    "Não é possível oferecer uma comunidade à conta da casa QueerPulse.",
  "ownershipOffer.error.OWNERSHIP_OFFER_MEMBER_NOT_FOUND":
    "Essa pessoa não está na lista de membros desta comunidade.",
  "ownershipOffer.ownerFallback": "A pessoa responsável",
  "ownershipOffer.acceptAriaLabel": "Aceitar a gestão de {communityName}",
  "ownershipOffer.declineAriaLabel": "Recusar oferta de {communityName}",
  "ownershipOffer.acceptConfirm.title": "Assumir {communityName}?",
  "ownershipOffer.acceptConfirm.body":
    "Passas a ser a pessoa responsável e {name} continua na moderação.",
  "ownershipOffer.declineConfirm.title": "Recusar a oferta de {communityName}?",
  "ownershipOffer.declineConfirm.body":
    "A gestão fica com {name}, que vai saber que recusaste.",
  "ownershipOffer.keepDeciding": "Ainda não",
  "ownershipOffer.badgeLabel_one": "{count} oferta de gestão à espera",
  "ownershipOffer.badgeLabel_other": "{count} ofertas de gestão à espera",
  "hub.ownershipOffersLink_one": "{count} oferta de gestão à espera",
  "hub.ownershipOffersLink_other": "{count} ofertas de gestão à espera",
  "ownershipOffer.offerCta": "Oferecer a gestão",
  "invites.listTitle": "Convites",
  "ownershipOffer.sendTo": "Enviar oferta a {name}",
  "invites.introWithOffers":
    "Comunidades que te convidaram a entrar ou te ofereceram a gestão. A resposta é sempre tua.",
  "ownershipOffer.error.OWNERSHIP_OFFER_CANCELLED":
    "A pessoa responsável retirou esta oferta, por isso já não há nada a que responder.",
  "ownershipOffer.ownerError.OWNERSHIP_OFFER_ANSWERED":
    "Esta oferta já teve resposta antes de a cancelares, por isso já não há nada para cancelar.",
  "ownershipOffer.ownerError.OWNERSHIP_OFFER_OWNER_CHANGED":
    "Já não és a pessoa responsável por esta comunidade, por isso não a podes oferecer a ninguém.",
  "error.staffPlacedBanNeedsOwnerLevel":
    "A equipa da plataforma aplicou este bloqueio, por isso só a pessoa responsável ou quem é cotitular o pode levantar ou encurtar.",
  "ownershipOffer.rosterLoading": "A carregar as pessoas da comunidade",
  "ownershipOffer.rosterErrorTitle": "Não conseguimos carregar as pessoas",
  "ownershipOffer.rosterErrorBody":
    "A lista de pessoas da comunidade não carregou, por isso ainda não há ninguém para escolher. Tenta outra vez para a carregar.",
};
