import type { Catalog } from "../../types";

/**
 * Painel de administração/moderação (`/admin/*`, `/mod/:slug`). Apenas
 * interface — cabeçalhos de tabela, filtros, botões, etiquetas de
 * estado/enumeração, estados vazios, brindes de confirmação, aria-labels. O
 * *conteúdo* das filas que este painel modera (títulos de denúncias, pré-
 * visualizações, conversas, argumentos de recursos, narrativas do registo de
 * auditoria, nomes de pessoas/moderação, descrições de comunidades) simula
 * texto vindo da API em modo live e fica deliberadamente em inglês nos
 * ficheiros `*.data.ts` colocalizados — ver docs/i18n/extraction-brief.md §1.
 *
 * "Members"/"moderator" seguem o glossário: *pessoas* (nunca *Membros*) e
 * *pessoa(s) moderadora(s)* (padrão já usado em pt/members.ts e
 * pt/economy.ts) — o substantivo "pessoa" carrega a concordância feminina
 * gramatical sem genderizar quem de facto ocupa o papel.
 */
export const admin: Catalog = {
  // ── Atribuição de fila + relógio de espera (OPS-04) ───────────────────────
  // Partilhado por todas as filas da equipa: pedidos de convite, pedidos de
  // verificação, formulários e candidaturas de parceria. A fila de moderação
  // mantém a redação própria em `moderation.*`, anterior a estas chaves.
  "queueClock.overdue": "Fora do prazo",
  "queueClock.overdueBy": "Prazo terminou {age}",
  "queueAssignment.unassigned": "Ainda ninguém ficou com isto",
  "queueAssignment.assignedToYou": "Ficaste com isto",
  "queueAssignment.assignedTo": "{name} ficou com isto",
  "queueAssignment.someone": "Outra pessoa da equipa",
  "queueAssignment.claimCta": "Ficar com isto",
  "queueAssignment.releaseCta": "Largar",
  "queueAssignment.claimAria": "Ficar com {row}",
  "queueAssignment.releaseAria": "Largar {row}",
  "queueAssignment.errorToast": "Não foi possível guardar. Tenta outra vez.",
  "queueAssignment.demoYou": "Tu",
  "queueAssignment.filterLabel": "Mostrar",
  "queueAssignment.filter.all": "Tudo",
  "queueAssignment.filter.mine": "Atribuído a mim",
  "queueAssignment.filter.unassigned": "Sem responsável",

  // ── Consola de verificação de identidade ──────────────────────────────────
  "verifications.title": "Verificação de <em>identidade</em>",
  "verifications.sub":
    "Rever e ajustar o nível de verificação das pessoas após uma revisão manual.",
  "verifications.honesty":
    "Nunca guardamos documentos de identidade nem dados biométricos: um parceiro externo faz a verificação e só devolve um passou ou não passou. Estes registos guardam um nível e a sua origem, nada mais.",
  "verifications.via": "via {method} · {provider}",
  "verifications.meta.unknown": "sem registo",
  "verifications.setLevelLabel": "Definir nível de verificação",
  "verifications.applyCta": "Aplicar",
  "verifications.unknownMember": "Pessoa desconhecida",
  "verifications.level.none": "Nenhum",
  "verifications.level.email": "Email",
  "verifications.level.phone": "Telefone",
  "verifications.level.id_verified": "Identidade verificada",
  "verifications.toast.updated": "Nível de verificação atualizado.",
  "verifications.toast.error": "Não foi possível atualizar essa verificação",
  "verifications.empty": "Ainda não há registos de verificação.",
  "verifications.tabs.all": "Todos",
  "verifications.reviewCta": "Rever",
  "verifications.loadMore": "Carregar mais",
  "verifications.loadingMore": "A carregar mais…",
  "verifications.search.placeholder": "Procurar por nome",
  "verifications.search.ariaLabel": "Procurar pessoas por nome",
  "verifications.sort.label": "Ordenar",
  "verifications.sort.recent": "Atualizado recentemente",
  "verifications.sort.oldest": "Atualizado há mais tempo",
  "verifications.sort.level": "Nível mais alto",

  // ── Gaveta de detalhe da verificação (Tarefa 9) ────────────────────────
  "verifications.drawer.label": "Detalhe de verificação de {name}",
  "verifications.drawer.provenanceLoading": "A verificar histórico…",
  "verifications.drawer.provenanceLabel": "Proveniência",
  "verifications.drawer.provenanceNone": "Ainda não verificado",
  "verifications.drawer.provenanceEarned": "Obtido pela própria pessoa",
  "verifications.drawer.provenanceGranted": "Concedido por {actor}",
  "verifications.drawer.historyHeading": "Histórico de auditoria",
  "verifications.drawer.historyEmpty": "Ainda não há histórico.",
  "verifications.drawer.historySystemActor": "Sistema",
  "verifications.drawer.historyAction.submitted": "Submetido",
  "verifications.drawer.historyAction.approved": "Aprovado",
  "verifications.drawer.historyAction.rejected": "Rejeitado",
  "verifications.drawer.historyAction.overridden": "Substituído manualmente",
  "verifications.drawer.historyAction.downgraded": "Nível reduzido",
  "verifications.drawer.historyAction.appealed": "Recurso apresentado",
  "verifications.drawer.historyAction.withdrawn": "Retirado",
  "verifications.drawer.signalsHeading": "Sinais",
  "verifications.drawer.signalsNote":
    "Os sinais chegam numa atualização futura.",
  "verifications.drawer.reasonLabel": "Motivo",
  "verifications.drawer.reasonPlaceholder": "Porque está o nível a mudar?",
  "verifications.drawer.reasonRequiredHint":
    "É necessário um motivo para reduzir o nível.",
  "verifications.drawer.liveOnlyTitle":
    "Aplicar uma substituição precisa da API em direto. Experimenta fora do modo demonstração.",
  "verifications.drawer.applying": "A aplicar…",

  // ── Segmento de fila de revisão + gaveta de pedido (Tarefa 9) ──────────
  "verifications.segment.ariaLabel": "Vista do fluxo de verificação",
  "verifications.segment.reviewQueue": "Fila de revisão",
  "verifications.segment.directOverride": "Substituição direta",

  "verifications.requests.tabs.pending": "Pendentes",
  "verifications.requests.tabs.in_review": "Em revisão",
  "verifications.requests.tabs.approved": "Aprovados",
  "verifications.requests.tabs.rejected": "Rejeitados",
  "verifications.requests.tabs.appealing": "Recursos",
  "verifications.requests.tabs.all": "Todos",

  "verifications.requests.status.pending": "Pendente",
  "verifications.requests.status.in_review": "Em revisão",
  "verifications.requests.status.approved": "Aprovado",
  "verifications.requests.status.rejected": "Rejeitado",
  "verifications.requests.status.appealing": "Em recurso",
  "verifications.requests.status.withdrawn": "Retirado",

  "verifications.requests.appealChip": "Recurso",
  "verifications.requests.duplicateChip": "Duplicado",
  "verifications.requests.duplicateChipTitle":
    "Este pedido partilha uma impressão digital de verificação com outra conta.",
  "verifications.requests.submittedAt": "Submetido {when}",
  "verifications.requests.empty": "Ainda não há pedidos nesta vista.",
  "verifications.requests.search.placeholder": "Procurar por nome",
  "verifications.requests.search.ariaLabel":
    "Procurar pedidos pelo nome da pessoa",
  "verifications.requests.sort.recent": "Submetidos mais recentemente",
  "verifications.requests.sort.oldest": "Submetidos há mais tempo",

  "verifications.requests.drawer.label": "Revisão do pedido de {name}",
  "verifications.requests.drawer.contextHeading": "O pedido da pessoa",
  "verifications.requests.drawer.contextEmpty":
    "Não partilhou contexto com este pedido.",
  "verifications.requests.drawer.evidenceLabel": "Referência",
  "verifications.requests.drawer.decisionHeading": "Decisão anterior",
  "verifications.requests.drawer.reviewedBy": "revisto por {actor}",
  "verifications.requests.drawer.appealBanner":
    "Esta pessoa apresentou recurso de um pedido rejeitado. Revê com olhos novos antes de decidires de novo.",
  "verifications.requests.drawer.duplicateBanner":
    "Esta pessoa partilha uma impressão digital de verificação com {count} outra(s) conta(s).",
  "verifications.requests.drawer.signalsHeading": "Sinais",
  "verifications.requests.drawer.signalsEmpty": "Ainda sem sinais.",
  "verifications.requests.drawer.signals.accountAge": "Conta com {days} dias",
  "verifications.requests.drawer.signals.priorRejections":
    "{count} rejeição(ões) anterior(es)",
  "verifications.requests.drawer.signals.noPriorRejections":
    "Sem rejeições anteriores",
  "verifications.requests.drawer.signals.duplicate":
    "Impressão digital partilhada com {count} outra(s) conta(s)",
  "verifications.requests.drawer.signals.duplicateTitle":
    "A referência de sessão do fornecedor de identidade desta pessoa é partilhada com pelo menos outra conta.",
  "verifications.requests.drawer.reasonLabel": "Motivo",
  "verifications.requests.drawer.reasonPlaceholder":
    "Partilha o porquê, sobretudo se estiveres a rejeitar.",
  "verifications.requests.drawer.reasonRequiredHint":
    "É necessário um motivo para rejeitar. Aprovar ou marcar em revisão não precisa de um.",
  "verifications.requests.drawer.notDecidableHint":
    "Este pedido não está aberto a uma nova decisão neste momento.",
  "verifications.requests.drawer.markInReviewCta": "Marcar em revisão",
  "verifications.requests.drawer.approveCta": "Aprovar",
  "verifications.requests.drawer.rejectCta": "Rejeitar",
  "verifications.requests.drawer.deciding": "A guardar…",

  "verifications.requests.toast.approve":
    "Pedido aprovado. A pessoa foi notificada.",
  "verifications.requests.toast.reject":
    "Pedido rejeitado. A pessoa foi notificada.",
  "verifications.requests.toast.in_review": "Pedido marcado como em revisão.",

  // ── Seleção de linhas + ações em massa + fluxo de teclado (Tarefa 4) ────
  "verifications.requests.selectAll.ariaLabel":
    "Selecionar todos os pedidos visíveis",
  "verifications.requests.selectAll.label": "Selecionar todos os visíveis",
  "verifications.requests.selectRow.ariaLabel": "Selecionar {name}",

  "verifications.requests.bulk.ariaLabel": "Ações em massa",
  "verifications.requests.bulk.selectedCount_one": "{count} selecionado",
  "verifications.requests.bulk.selectedCount_other": "{count} selecionados",
  "verifications.requests.bulk.approveCta": "Aprovar",
  "verifications.requests.bulk.inReviewCta": "Marcar em revisão",
  "verifications.requests.bulk.rejectCta": "Rejeitar",
  "verifications.requests.bulk.clearCta": "Limpar",
  "verifications.requests.bulk.capNote": "Seleção limitada a {cap} pedidos",
  "verifications.requests.bulk.toast.success_one": "{count} pedido atualizado.",
  "verifications.requests.bulk.toast.success_other":
    "{count} pedidos atualizados.",
  "verifications.requests.bulk.toast.partial":
    "{succeeded} atualizados, {failed} não foram.",
  "verifications.requests.bulk.action.approve":
    "Não foi possível aprovar os pedidos selecionados",
  "verifications.requests.bulk.action.inReview":
    "Não foi possível marcar os pedidos selecionados como em revisão",
  "verifications.requests.bulk.action.reject":
    "Não foi possível rejeitar os pedidos selecionados",

  "verifications.requests.bulk.confirmReject.title_one":
    "Rejeitar {count} pedido?",
  "verifications.requests.bulk.confirmReject.title_other":
    "Rejeitar {count} pedidos?",
  "verifications.requests.bulk.confirmReject.body_one":
    "Isto rejeita o pedido selecionado e notifica a pessoa. Não pode ser desfeito a partir daqui.",
  "verifications.requests.bulk.confirmReject.body_other":
    "Isto rejeita os {count} pedidos selecionados e notifica cada pessoa. Não pode ser desfeito a partir daqui.",
  "verifications.requests.bulk.confirmReject.reasonLabel": "Motivo",
  "verifications.requests.bulk.confirmReject.reasonPlaceholder":
    "Partilha o porquê, sobretudo porque todas as pessoas selecionadas vão ver isto.",
  "verifications.requests.bulk.confirmReject.confirmCta": "Rejeitar pedidos",

  "verifications.requests.keyboard.hint":
    "Teclado: J e K movem o foco entre pedidos, A aprova o pedido em foco, R rejeita-o, e / salta para a pesquisa.",
  "verifications.refusal.selfReview":
    "Não podes decidir a tua própria verificação. Pede a outra pessoa moderadora ou admin que a reveja.",
  "verifications.refusal.targetOutranksActor":
    "Só um admin pode alterar a verificação de um admin.",

  // ── Verbos partilhados, reutilizados em vários modais/gavetas ─────────────
  "common.cancel": "Cancelar",
  "common.close": "Fechar",
  "common.undo": "Desfazer",
  "common.edit": "Editar",
  "common.delete": "Eliminar",
  "common.featured": "Em destaque",
  "common.saveChanges": "Guardar alterações",
  // Texto de 403 partilhado pelos painéis de edição (escalões, cooperativas).
  "common.panelForbidden": "Este painel é apenas para administração.",
  // aria-labels dos interruptores partilhados pelas listas de linhas.
  "common.featuredToggleLabel": "Em destaque: {name}",
  "common.publishedToggleLabel": "Publicado: {name}",
  // Raiz do breadcrumb do painel de administração (usado por páginas um nível
  // abaixo de /admin, p. ex. a fila de candidaturas a parceiro).
  "common.adminBreadcrumb": "Administração",

  // ── Painel principal ──────────────────────────────────────────────────────
  "dashboard.title": "Resumo · <em>bom dia, {name}</em>",
  // A mesma saudação enquanto o perfil ainda está a carregar, para a página
  // nunca abrir a nomear a pessoa errada nem com um buraco no lugar do nome.
  "dashboard.titleNameless": "Resumo · <em>bom dia</em>",
  // Contagem e subtítulo derivados da fila de triagem real
  // (`GET /admin/overview` → contagens de triagem); `{count}` ativa o plural.
  "dashboard.header.title_one": "{count} decisão à tua <em>espera</em>.",
  "dashboard.header.title_other": "{count} decisões à tua <em>espera</em>.",
  "dashboard.header.titleClear": "Estás totalmente <em>em dia</em>.",
  "dashboard.header.subEmergencies_one":
    "Uma delas é uma emergência de segurança, por isso começa por aí. O resto pode esperar a sua vez.",
  "dashboard.header.subEmergencies_other":
    "{count} delas são emergências de segurança, por isso começa por aí. O resto pode esperar a sua vez.",
  "dashboard.header.subCalm":
    "Não há emergências na fila. Vai uma decisão de cada vez. Cada escolha ponderada mantém esta rede segura.",
  "dashboard.header.subClear":
    "Cada denúncia já teve uma pessoa a olhar por ela. Faz uma pausa. A rede está em boas mãos.",
  "dashboard.header.titleError": "Não conseguimos <em>ver a fila</em>.",
  "dashboard.header.subError":
    "A fila pode ter denúncias à tua espera. Verifica a tua ligação ou o teu acesso de equipa e tenta outra vez.",
  "dashboard.header.moderationCta": "Abrir moderação",

  "dashboard.metrics.activeMembers.label": "Membros em situação regular",
  "dashboard.metrics.openReports.label": "Denúncias em aberto",
  "dashboard.metrics.medianResponse.label": "Resposta mediana",
  "dashboard.metrics.communityHealth.label": "Saúde das comunidades",
  "dashboard.metrics.trendPercent": "{value}%",
  "dashboard.metrics.trendOldest": "mais antiga: {hours}",
  "dashboard.metrics.trendWellUnder": "bem abaixo",
  "dashboard.metrics.trendOverSla": "acima do alvo",
  "dashboard.metrics.trendNoData": "ainda sem dados suficientes",
  "dashboard.metrics.trendHealthy": "saudável",
  "dashboard.metrics.trendNeedsHand": "precisa de ajuda",
  "dashboard.metrics.footGrowth":
    "+{count} este mês · com base no estado da conta",
  "dashboard.metrics.footEmergencies_one": "{count} é uma emergência",
  "dashboard.metrics.footEmergencies_other": "{count} são emergências",
  "dashboard.metrics.footSlaTarget": "meta de SLA: {hours}",
  "dashboard.metrics.footNeedsHand_one": "{count} comunidade precisa de ajuda",
  "dashboard.metrics.footNeedsHand_other":
    "{count} comunidades precisam de ajuda",
  "dashboard.metrics.footNeedsHandWithBookClubs_one":
    "{count} comunidade precisa de ajuda. Clubes de leitura: {bookClubs}",
  "dashboard.metrics.footNeedsHandWithBookClubs_other":
    "{count} comunidades precisam de ajuda. Clubes de leitura: {bookClubs}",

  "dashboard.triage.title": "Precisa de <em>uma pessoa</em>",
  "dashboard.triage.safetyEmergencies.title": "Emergências de segurança",
  "dashboard.triage.safetyEmergencies.sub": "Outing e doxxing",
  "dashboard.triage.safetyEmergencies.subEm": "trata destas primeiro",
  "dashboard.triage.openReports.title": "Denúncias em aberto",
  "dashboard.triage.openReports.sub":
    "Assédio, spam, abuso de votos de confiança",
  "dashboard.triage.identityVerifications.title": "Verificações de identidade",
  "dashboard.triage.identityVerifications.sub":
    "Pessoas à espera de serem acolhidas",
  "dashboard.triage.appeals.title": "Recursos à espera de decisão",
  "dashboard.triage.appeals.sub": "Pessoas a pedir-te para veres de novo",

  "dashboard.charts.reportsByType.title": "Denúncias por tipo",
  "dashboard.charts.reportsByType.sub": "Últimas 8 semanas · volume semanal",
  "dashboard.charts.reportsByType.ariaLabel":
    "Denúncias semanais por tipo, em barras empilhadas",
  "dashboard.charts.series.outing": "Outing/doxxing",
  "dashboard.charts.series.harassment": "Assédio",
  "dashboard.charts.series.spam": "Spam",
  "dashboard.charts.series.other": "Outras",
  "dashboard.charts.memberGrowth.title": "Crescimento de pessoas",
  "dashboard.charts.memberGrowth.sub": "Total de pessoas · últimas 10 semanas",
  "dashboard.charts.memberGrowth.ariaLabel":
    "Gráfico de linhas do crescimento de pessoas",
  "dashboard.charts.memberGrowth.totalMembers": "Total de pessoas",
  "dashboard.charts.memberGrowth.joinedThatWeek": "Entraram nessa semana",
  "dashboard.charts.memberGrowth.subRange":
    "Total de pessoas · últimas {count} semanas",
  "dashboard.charts.memberGrowth.rangeLabel": "Período",
  "dashboard.charts.memberGrowth.loadError":
    "Não foi possível carregar o crescimento de pessoas",
  "dashboard.charts.memberGrowth.retry": "Tentar de novo",
  "dashboard.charts.legend.churned": "Saídas",
  "dashboard.charts.responseTime.title": "Tempo de resposta",
  "dashboard.charts.responseTime.sub": "Distribuição · este mês",
  "dashboard.charts.responseTime.ariaLabel":
    "Distribuição do tempo de resposta da moderação",
  "dashboard.charts.responseTime.slaLabel": "SLA de {hours}",
  "dashboard.charts.legend.withinSla": "Dentro do SLA",
  "dashboard.charts.legend.overSla": "Acima de {hours}",
  "dashboard.charts.week.last": "passada",
  "dashboard.charts.week.this": "esta",
  "dashboard.charts.week.shortAgo": "-{count}sem",
  "dashboard.charts.week.longThis": "Esta semana",
  "dashboard.charts.week.longLast": "Semana passada",
  "dashboard.charts.week.longAgo": "Há {count} semanas",
  "dashboard.charts.reportsByType.legendLabel": "Tipos de denúncia exibidos",
  "dashboard.charts.reportsByType.keepOne": "Pelo menos um tipo fica visível",
  "dashboard.charts.reportsByType.total": "Total",
  "dashboard.charts.reportsByType.columnAria":
    "{week}: {breakdown}. Total {total}",
  "dashboard.charts.responseTime.summary":
    "{within} de {total} respostas dentro do SLA de {hours}",
  "dashboard.charts.responseTime.noResponses":
    "Nenhuma resposta registrada este mês",
  "dashboard.charts.responseTime.tipCount":
    "{count} respostas · {percent}% do total",

  "dashboard.notMeasuredYet": "Ainda não medido",
  "dashboard.statsLabel": "A plataforma num relance",

  "dashboard.feed.title": "Atividade em direto",
  "dashboard.feed.live": "Direto",
  "dashboard.feed.transparency":
    "Cada ação aqui é <strong>registada e mostrada</strong> à pessoa afetada. Nunca há remoções silenciosas.",
  "dashboard.feed.auditLinkCta": "Ver o registo de auditoria",
  "dashboard.feed.seeAllCta": "Ver toda a atividade",
  "platformLog.navLabel": "Registo da plataforma",
  "platformLog.title": "Registo da <em>plataforma</em>",
  "platformLog.header.title": "Registo da <em>plataforma</em>",
  "platformLog.filters.label": "Filtrar o registo",
  "platformLog.filters.categories": "Categorias",
  "platformLog.filters.range": "Período",
  "platformLog.filters.memberPrefix": "Envolvendo",
  "platformLog.filters.memberUnknown": "o membro selecionado",
  "platformLog.filters.clearMember": "Limpar o filtro de membro",
  "platformLog.category.moderation": "Moderação",
  "platformLog.category.staff": "Equipa e acessos",
  "platformLog.category.governance": "Governação e definições",
  "platformLog.category.reviews": "Revisões",
  "platformLog.category.members": "Membros",
  "platformLog.range.today": "Hoje",
  "platformLog.range.week": "Esta semana",
  "platformLog.range.month": "Este mês",
  "platformLog.range.quarter": "Este trimestre",
  "platformLog.range.all": "Sempre",
  "platformLog.day.today": "Hoje",
  "platformLog.day.yesterday": "Ontem",
  "platformLog.party.anonymous": "Membro anónimo",
  "platformLog.party.erased": "Conta apagada",
  "platformLog.party.system": "Sistema",
  "platformLog.party.filterHint": "Mostrar tudo o que envolve {name}",
  "platformLog.subject.view": "Ver",
  "platformLog.note.show": "Mostrar a nota",
  "platformLog.note.hide": "Ocultar a nota",
  "platformLog.empty.title": "Nada registado neste período",
  "platformLog.empty.body": "Experimenta um período maior ou limpa um filtro.",
  "platformLog.empty.clearFilters": "Limpar filtros",
  "platformLog.error.title": "O registo não carregou",
  "platformLog.error.body": "Verifica a tua ligação e tenta novamente.",
  "platformLog.loadMore": "Carregar mais",
  "platformLog.loadingMore": "A carregar mais entradas",
  "platformLog.loadMoreError":
    "Não foi possível carregar mais entradas. Tenta novamente.",
  "platformLog.governanceSection.health": "Saúde",
  "platformLog.governanceSection.moderationSteps": "Etapas de moderação",
  "platformLog.governanceSection.council": "Conselho",
  "platformLog.governanceSection.principles": "Princípios",
  "platformLog.governanceSection.decisions": "Decisões",
  "platformLog.kind.generic.moderation": "tomou uma ação de moderação",
  "platformLog.kind.generic.staff": "tomou uma ação de equipa",
  "platformLog.kind.generic.governance": "alterou uma definição da plataforma",
  "platformLog.kind.generic.reviews": "tomou uma decisão de revisão",
  "platformLog.kind.generic.members": "fez uma atualização",
  "platformLog.kind.generic.moderation.target":
    "tomou uma ação de moderação que envolve",
  "platformLog.kind.generic.staff.target":
    "tomou uma ação de equipa que envolve",
  "platformLog.kind.generic.governance.target":
    "alterou uma definição da plataforma que envolve",
  "platformLog.kind.generic.reviews.target":
    "tomou uma decisão de revisão sobre",
  "platformLog.kind.generic.members.target": "fez uma atualização que envolve",
  "platformLog.kind.mod.dismiss": "dispensou uma denúncia",
  "platformLog.kind.mod.dismiss.target": "dispensou uma denúncia sobre",
  "platformLog.kind.mod.warn": "emitiu um aviso",
  "platformLog.kind.mod.warn.target": "avisou",
  "platformLog.kind.mod.hide_content": "ocultou conteúdo denunciado",
  "platformLog.kind.mod.hide_content.target": "ocultou conteúdo publicado por",
  "platformLog.kind.mod.remove_content": "removeu conteúdo denunciado",
  "platformLog.kind.mod.remove_content.target":
    "removeu conteúdo publicado por",
  "platformLog.kind.mod.restrict": "restringiu uma conta",
  "platformLog.kind.mod.restrict.target": "restringiu",
  "platformLog.kind.mod.suspend": "suspendeu uma conta",
  "platformLog.kind.mod.suspend.target": "suspendeu",
  "platformLog.kind.mod.ban": "baniu uma conta",
  "platformLog.kind.mod.ban.target": "baniu",
  "platformLog.kind.mod.escalate": "encaminhou uma denúncia",
  "platformLog.kind.mod.escalate.target": "encaminhou uma denúncia sobre",
  "platformLog.kind.mod.ban_pending_ratification": "propôs um banimento",
  "platformLog.kind.mod.ban_pending_ratification.target": "propôs banir",
  "platformLog.kind.mod.ban_declined": "recusou um banimento proposto",
  "platformLog.kind.mod.ban_declined.target":
    "recusou o banimento proposto para",
  "platformLog.kind.mod.ban_hold_expired":
    "deixou expirar a retenção de um banimento",
  "platformLog.kind.mod.ban_hold_expired.target":
    "deixou expirar a retenção do banimento de",
  "platformLog.kind.mod.appeal_upheld": "deferiu um recurso",
  "platformLog.kind.mod.appeal_upheld.target": "deferiu o recurso de",
  "platformLog.kind.mod.appeal_overturned": "reverteu uma decisão em recurso",
  "platformLog.kind.mod.appeal_overturned.target":
    "reverteu a decisão em recurso de",
  "platformLog.kind.mod.content_restored": "restaurou conteúdo",
  "platformLog.kind.mod.content_restored.target":
    "restaurou conteúdo publicado por",
  "platformLog.kind.mod.restriction_lifted": "levantou uma restrição",
  "platformLog.kind.mod.restriction_lifted.target": "levantou a restrição a",
  "platformLog.kind.mod.suspension_lifted": "levantou uma suspensão",
  "platformLog.kind.mod.suspension_lifted.target": "levantou a suspensão a",
  "platformLog.kind.mod.member_verified": "verificou um membro",
  "platformLog.kind.mod.member_verified.target": "verificou",
  "platformLog.kind.mod.evidence_cited": "citou uma prova",
  "platformLog.kind.mod.evidence_cited.target": "citou uma prova sobre",
  "platformLog.kind.mod.conversation_context_viewed":
    "viu uma conversa denunciada",
  "platformLog.kind.mod.conversation_context_viewed.target":
    "viu uma conversa denunciada envolvendo",
  "platformLog.kind.mod.report_message_attachment_viewed":
    "abriu um anexo denunciado",
  "platformLog.kind.mod.report_message_attachment_viewed.target":
    "abriu um anexo denunciado sobre",
  "platformLog.kind.mod.creator_draft_viewed": "abriu um rascunho em curso",
  "platformLog.kind.mod.creator_draft_viewed.target":
    "abriu um rascunho em curso de",
  "platformLog.kind.mod.thread_locked": "trancou um tópico",
  "platformLog.kind.mod.thread_locked.target": "trancou um tópico de",
  "platformLog.kind.mod.thread_unlocked": "destrancou um tópico",
  "platformLog.kind.mod.thread_unlocked.target": "destrancou um tópico de",
  "platformLog.kind.mod.thread_pinned": "fixou um tópico",
  "platformLog.kind.mod.thread_pinned.target": "fixou um tópico de",
  "platformLog.kind.mod.thread_unpinned": "desafixou um tópico",
  "platformLog.kind.mod.thread_unpinned.target": "desafixou um tópico de",
  "platformLog.kind.mod.thread_official_set": "marcou um tópico como oficial",
  "platformLog.kind.mod.thread_official_set.target":
    "marcou como oficial um tópico de",
  "platformLog.kind.mod.thread_official_cleared":
    "retirou a marca de oficial de um tópico",
  "platformLog.kind.mod.thread_official_cleared.target":
    "retirou a marca de oficial de um tópico de",
  "platformLog.kind.mod.thread_deleted": "eliminou um tópico",
  "platformLog.kind.mod.thread_deleted.target": "eliminou um tópico de",
  "platformLog.kind.mod.thread_review_approved": "aprovou um tópico retido",
  "platformLog.kind.mod.thread_review_approved.target":
    "aprovou um tópico retido de",
  "platformLog.kind.mod.thread_review_rejected": "rejeitou um tópico retido",
  "platformLog.kind.mod.thread_review_rejected.target":
    "rejeitou um tópico retido de",
  "platformLog.kind.mod.topic_hard_delete": "eliminou um tema de vez",
  "platformLog.kind.mod.topic_hard_delete.target": "eliminou de vez um tema de",
  "platformLog.kind.mod.media_force_delete": "eliminou um ficheiro à força",
  "platformLog.kind.mod.media_force_delete.target":
    "eliminou à força um ficheiro de",
  "platformLog.kind.mod.housing_coop_delete":
    "eliminou uma cooperativa de habitação",
  "platformLog.kind.mod.housing_coop_delete.target":
    "eliminou uma cooperativa de habitação gerida por",
  "platformLog.kind.mod.housing_coop_join_request_triage":
    "triou um pedido de entrada na cooperativa",
  "platformLog.kind.mod.housing_coop_join_request_triage.target":
    "triou um pedido de entrada na cooperativa enviado por",
  "platformLog.kind.mod.housing_group_delete": "eliminou um grupo de habitação",
  "platformLog.kind.mod.housing_group_delete.target":
    "eliminou um grupo de habitação gerido por",
  "platformLog.kind.mod.housing_group_join_request_triage":
    "triou um pedido de entrada num grupo de habitação",
  "platformLog.kind.mod.housing_group_join_request_triage.target":
    "triou um pedido de entrada num grupo de habitação enviado por",
  "platformLog.kind.mod.housing_group_listing_hide":
    "ocultou um anúncio de grupo de habitação",
  "platformLog.kind.mod.housing_group_listing_hide.target":
    "ocultou um anúncio de grupo de habitação de",
  "platformLog.kind.mod.housing_group_listing_unhide":
    "restaurou um anúncio de grupo de habitação",
  "platformLog.kind.mod.housing_group_listing_unhide.target":
    "restaurou um anúncio de grupo de habitação de",
  "platformLog.kind.mod.housing_listing_approved":
    "aprovou um anúncio de habitação",
  "platformLog.kind.mod.housing_listing_approved.target":
    "aprovou um anúncio de habitação de",
  "platformLog.kind.mod.housing_listing_changes_requested":
    "pediu alterações a um anúncio de habitação",
  "platformLog.kind.mod.housing_listing_changes_requested.target":
    "pediu alterações a um anúncio de habitação de",
  "platformLog.kind.mod.housing_listing_rejected":
    "rejeitou um anúncio de habitação",
  "platformLog.kind.mod.housing_listing_rejected.target":
    "rejeitou um anúncio de habitação de",
  "platformLog.kind.mod.housing_listing_taken_down":
    "retirou um anúncio de habitação",
  "platformLog.kind.mod.housing_listing_taken_down.target":
    "retirou um anúncio de habitação de",
  "platformLog.kind.mod.music_event_created":
    "criou um evento de música do QueerPulse",
  "platformLog.kind.mod.music_event_created.target": "criou o evento de música",
  "platformLog.kind.mod.music_event_updated":
    "editou um evento de música do QueerPulse",
  "platformLog.kind.mod.music_event_updated.target":
    "editou o evento de música",
  "platformLog.kind.mod.music_event_cancelled":
    "cancelou um evento de música do QueerPulse",
  "platformLog.kind.mod.music_event_cancelled.target":
    "cancelou o evento de música",
  "platformLog.kind.mod.music_event_lineup_changed":
    "alterou o lineup de um evento de música",
  "platformLog.kind.mod.music_event_lineup_changed.target":
    "alterou uma marcação no lineup de",
  "platformLog.kind.mod.music_event_announcement_posted":
    "publicou um aviso num evento de música",
  "platformLog.kind.mod.music_event_announcement_posted.target":
    "publicou um aviso em",
  "platformLog.kind.mod.music_event_guest_removed":
    "retirou uma pessoa de um evento de música",
  "platformLog.kind.mod.music_event_guest_removed.target":
    "retirou de um evento de música",
  "platformLog.kind.mod.music_event_guest_barred":
    "impediu uma pessoa de ir a um evento de música",
  "platformLog.kind.mod.music_event_guest_barred.target":
    "impediu de ir a um evento de música",
  "platformLog.kind.mod.music_event_guest_bar_lifted":
    "levantou um impedimento num evento de música",
  "platformLog.kind.mod.music_event_guest_bar_lifted.target":
    "levantou o impedimento de",
  "platformLog.kind.mod.music_event_waitlist_promoted":
    "tirou uma pessoa da lista de espera de um evento de música",
  "platformLog.kind.mod.music_event_waitlist_promoted.target":
    "tirou da lista de espera de um evento de música",
  "platformLog.kind.mod.music_event_invites_sent":
    "enviou convites para um evento de música",
  "platformLog.kind.mod.music_event_invites_sent.target":
    "enviou convites para",
  "platformLog.kind.mod.music_event_invite_decided":
    "respondeu a um pedido de convite de um evento de música",
  "platformLog.kind.mod.music_event_invite_decided.target":
    "respondeu a um pedido de convite de",
  "platformLog.kind.mod.music_event_cohost_added":
    "adicionou uma pessoa coanfitriã a um evento de música",
  "platformLog.kind.mod.music_event_cohost_added.target":
    "adicionou como pessoa coanfitriã",
  "platformLog.kind.mod.music_event_cohost_removed":
    "retirou uma pessoa coanfitriã de um evento de música",
  "platformLog.kind.mod.music_event_cohost_removed.target":
    "retirou como pessoa coanfitriã",
  "platformLog.kind.mod.music_event_go_together_changed":
    "alterou o Go Together num evento de música",
  "platformLog.kind.mod.music_event_go_together_changed.target":
    "alterou o Go Together em",
  "platformLog.kind.mod.music_event_guests_exported":
    "exportou a lista de pessoas de um evento de música",
  "platformLog.kind.mod.music_event_guests_exported.target":
    "exportou a lista de pessoas de",
  "platformLog.kind.mod.role_changed": "alterou o papel de um membro",
  "platformLog.kind.mod.role_changed.target": "alterou o papel de",
  "platformLog.kind.mod.staff_role_granted": "concedeu um papel de equipa",
  "platformLog.kind.mod.staff_role_granted.target":
    "concedeu um papel de equipa a",
  "platformLog.kind.mod.staff_role_revoked": "revogou um papel de equipa",
  "platformLog.kind.mod.staff_role_revoked.target":
    "revogou um papel de equipa a",
  "platformLog.kind.mod.invite_quota_changed": "alterou uma quota de convites",
  "platformLog.kind.mod.invite_quota_changed.target":
    "alterou a quota de convites de",
  "platformLog.kind.mod.invite_access_changed":
    "alterou o acesso a convites de alguém",
  "platformLog.kind.mod.invite_access_changed.target":
    "alterou o acesso a convites de",
  "platformLog.kind.mod.invite_revoked": "revogou um convite",
  "platformLog.kind.mod.invite_revoked.target": "revogou um convite de",
  "platformLog.kind.mod.invite_refreshed": "renovou um convite",
  "platformLog.kind.mod.invite_refreshed.target": "renovou um convite de",
  "platformLog.kind.mod.sign_in_identity_relinked":
    "reassociou uma identidade de acesso",
  "platformLog.kind.mod.sign_in_identity_relinked.target":
    "reassociou a identidade de acesso de",
  "platformLog.kind.mod.sign_in_identity_candidate_dismissed":
    "recusou uma correspondência de identidade de acesso",
  "platformLog.kind.mod.sign_in_identity_candidate_dismissed.target":
    "recusou uma correspondência de identidade de acesso de",
  "platformLog.kind.mod.account_reactivated_by_admin": "reativou uma conta",
  "platformLog.kind.mod.account_reactivated_by_admin.target":
    "reativou a conta de",
  "platformLog.kind.mod.email_suppression_lifted":
    "levantou um bloqueio de e-mail",
  "platformLog.kind.mod.email_suppression_lifted.target":
    "levantou o bloqueio de e-mail de",
  "platformLog.kind.mod.member_sign_in_email_viewed":
    "viu o e-mail de acesso de um membro",
  "platformLog.kind.mod.member_sign_in_email_viewed.target":
    "viu o e-mail de acesso de",
  "platformLog.kind.mod.message_deleted_by_staff": "eliminou uma mensagem",
  "platformLog.kind.mod.message_deleted_by_staff.target":
    "eliminou uma mensagem de",
  "platformLog.kind.mod.official_message_sent": "enviou uma mensagem oficial",
  "platformLog.kind.mod.official_message_sent.target":
    "enviou uma mensagem oficial a",
  "platformLog.kind.mod.official_broadcast_sent": "enviou uma difusão oficial",
  "platformLog.kind.mod.official_broadcast_sent.target":
    "enviou uma difusão oficial a",
  "platformLog.kind.mod.community_ban_applied":
    "aplicou um banimento da comunidade",
  "platformLog.kind.mod.community_ban_applied.target":
    "aplicou um banimento da comunidade a",
  "platformLog.kind.mod.community_ban_lifted":
    "levantou um banimento da comunidade",
  "platformLog.kind.mod.community_ban_lifted.target":
    "levantou o banimento da comunidade a",
  "platformLog.kind.mod.community_member_removed":
    "removeu um membro da comunidade",
  "platformLog.kind.mod.community_member_removed.target":
    "removeu um membro da comunidade:",
  "platformLog.kind.mod.lead_persona_linked": "ligou um contacto a uma persona",
  "platformLog.kind.mod.lead_persona_unlinked":
    "desligou uma persona de um contacto",
  "platformLog.kind.mod.lead_deleted": "apagou um contacto",
  "platformLog.kind.governance.section_changed":
    "atualizou a secção {section} da governação",
  "platformLog.kind.governance.finance_changed":
    "atualizou as finanças ({field})",
  "platformLog.kind.settings.changed": "alterou uma definição da plataforma",
  "platformLog.kind.roadmap.changed": "atualizou o roteiro: {action}",
  "platformLog.kind.verification.submitted": "pediu verificação",
  "platformLog.kind.verification.approved": "aprovou uma verificação",
  "platformLog.kind.verification.approved.target": "aprovou a verificação de",
  "platformLog.kind.verification.rejected": "rejeitou uma verificação",
  "platformLog.kind.verification.rejected.target": "rejeitou a verificação de",
  "platformLog.kind.verification.overridden":
    "substituiu um nível de verificação",
  "platformLog.kind.verification.overridden.target":
    "substituiu o nível de verificação de",
  "platformLog.kind.verification.downgraded":
    "reduziu o nível de uma verificação",
  "platformLog.kind.verification.downgraded.target":
    "reduziu o nível de verificação de",
  "platformLog.kind.verification.appealed":
    "recorreu de uma decisão de verificação",
  "platformLog.kind.verification.withdrawn": "retirou um pedido de verificação",
  "platformLog.kind.safe_space.nomination_acknowledged":
    "reconheceu uma nomeação de espaço seguro",
  "platformLog.kind.safe_space.nomination_assigned":
    "atribuiu uma nomeação de espaço seguro",
  "platformLog.kind.safe_space.nomination_awarded":
    "atribuiu um selo de espaço seguro",
  "platformLog.kind.safe_space.nomination_declined":
    "recusou uma nomeação de espaço seguro",
  "platformLog.kind.safe_space.nomination_reopened":
    "reabriu uma nomeação de espaço seguro",
  "platformLog.kind.safe_space.flag_raised":
    "levantou uma sinalização sobre um espaço seguro",
  "platformLog.kind.safe_space.flag_withdrawn":
    "retirou uma sinalização sobre um espaço seguro",
  "platformLog.kind.safe_space.flag_resolved":
    "resolveu uma sinalização sobre um espaço seguro",
  "platformLog.kind.safe_space.badge_suspended":
    "suspendeu um selo de espaço seguro",
  "platformLog.kind.safe_space.badge_restored":
    "restaurou um selo de espaço seguro",
  "platformLog.kind.listing.status_changed": "mudou o estado de uma listagem",
  "platformLog.kind.listing.removed": "removeu uma listagem",
  "platformLog.kind.listing.question_asked":
    "fez uma pergunta à pessoa responsável por uma listagem",
  "platformLog.kind.listing.answered":
    "respondeu a uma pergunta da equipa sobre a sua listagem",
  "platformLog.kind.listing.bulk_status":
    "alterou estados de listagens em massa",
  "platformLog.kind.listing.ownership_transferred":
    "transferiu a propriedade de uma listagem",
  "platformLog.kind.listing.owner_edited": "editou a sua listagem",
  "platformLog.kind.listing.co_manager_added":
    "juntou-se à equipa de uma listagem",
  "platformLog.kind.listing.co_manager_removed":
    "terminou um lugar na equipa de uma listagem",
  "platformLog.kind.listing.staff_created": "criou uma listagem",
  "platformLog.kind.listing.suggestion_applied":
    "aplicou uma correção sugerida a uma listagem",
  "platformLog.kind.listing.directory_paused":
    "pausou a sua listagem no diretório",
  "platformLog.kind.listing.directory_resumed":
    "repôs a sua listagem no diretório",
  "platformLog.kind.listing.staff_edited": "editou uma listagem",
  "platformLog.kind.member.joined": "entrou na plataforma",
  "platformLog.kind.member.vouch_given": "deu um voto de confiança a",
  "platformLog.kind.member.vouch_given.target": "deu um voto de confiança a",
  "platformLog.kind.member.community_joined": "entrou numa comunidade",
  "platformLog.kind.member.report_filed": "apresentou uma denúncia",
  "platformLog.kind.member.report_filed_emergency":
    "apresentou uma denúncia de emergência",
  "platformLog.kind.member.join_requested": "pediu para entrar na plataforma",
  "platformLog.kind.member.thread_started": "iniciou um tópico",

  "dashboard.feed.type.reportFiled.body": "apresentou uma denúncia",
  "dashboard.feed.type.reportFiled.anonymousLead": "Uma denúncia",
  "dashboard.feed.type.reportFiled.anonymousBody":
    "foi apresentada de forma anónima",
  "dashboard.feed.type.reportResolved.body": "resolveu uma denúncia",
  "dashboard.feed.type.reportResolved.anonymousLead": "Uma pessoa moderadora",
  "dashboard.feed.type.memberJoined.body": "entrou na plataforma",
  "dashboard.feed.type.memberJoined.leadCount_one": "{count} pessoa nova",
  "dashboard.feed.type.memberJoined.leadCount_other": "{count} pessoas novas",
  "dashboard.feed.type.memberJoined.genericLead": "Pessoas novas",
  "dashboard.feed.type.vouchReceived.body": "recebeu um voto de confiança de",
  "dashboard.feed.type.vouchReceived.bodyNoActor":
    "recebeu um novo voto de confiança",
  "dashboard.feed.type.vouchReceived.genericLead": "Uma pessoa",
  "dashboard.feed.type.communityJoined.body": "entrou em",
  "dashboard.feed.type.communityJoined.genericLead": "Uma pessoa",
  "dashboard.feed.type.joinRequestSubmitted.body": "pediu para entrar",
  "dashboard.feed.type.joinRequestSubmitted.genericLead": "Alguém",
  "dashboard.feed.type.generic.body": "fez uma atualização",

  // ── Pessoas ────────────────────────────────────────────────────────────────
  "members.title": "Pessoas · <em>a comunidade</em>",
  "members.header.titleLine1": "{total} pessoas,",
  "members.header.titleLine2":
    "cada uma <em>com voto de confiança de alguém</em>.",
  "members.header.sub":
    "São pessoas em quem alguém confiou o suficiente para as trazer. Pronomes e nomes escolhidos são os únicos nomes mostrados aqui. {count} pessoas estão à espera de serem acolhidas.",
  "members.header.titleLine1NoCount": "As pessoas daqui,",
  "members.header.subNoCount":
    "Cada linha é uma pessoa em quem alguém confiou o suficiente para a trazer. Pronomes e nomes escolhidos são os únicos nomes mostrados aqui.",
  "members.header.exportCta": "Exportar",
  "members.header.trustNetworkCta": "Abrir rede de confiança",
  "members.header.trustNetworkBadgeAria_one":
    "{count} caso de confiança para rever",
  "members.header.trustNetworkBadgeAria_other":
    "{count} casos de confiança para rever",
  "members.filterAriaLabel": "Filtrar pessoas",
  "members.sort.label": "Ordenar",
  "members.sort.name": "Nome de A a Z",
  "members.sort.name_desc": "Nome de Z a A",
  "members.sort.newest": "Entrada mais recente",
  "members.sort.oldest": "Entrada mais antiga",
  "members.toolbarAriaLabel": "Procurar e filtrar pessoas",
  "members.searchPlaceholder": "Pesquisar por nome…",
  "members.searchAriaLabel": "Pesquisar pessoas por nome ou pronome",
  "members.tabs.all": "Todas as pessoas",
  "members.tabs.pending": "Verificação pendente",
  "members.tabs.flagged": "Sinalizadas",
  "members.tabs.sample": "Amostra de qualidade",
  "members.filters.all": "Todos os estados",
  "members.filters.verified": "Verificadas",
  "members.filters.new": "Novas esta semana",
  "members.empty": "Nenhuma pessoa corresponde a estes filtros.",
  "members.loadMore": "Mostrar mais pessoas",
  "members.verify.partialLoadError.title":
    "Não conseguimos carregar <em>parte da fila</em>",
  "members.verify.partialLoadError.body":
    "Podem faltar alguns pedidos aqui em baixo. Verifica a tua ligação ou o teu acesso de equipa e tenta outra vez.",
  "members.flagged.loadError.title":
    "Não conseguimos carregar <em>as pessoas sinalizadas</em>",
  "members.flagged.loadError.body":
    "Pode haver sinalizações em aberto. Verifica a tua ligação ou o teu acesso de equipa e tenta outra vez.",
  "members.flagged.empty": "Ninguém está sinalizado de momento.",
  "tabs.countUnavailable": "contagem indisponível",
  "housingGroups.listings.hideDialog.bodyUnpublished":
    "Este anúncio não está no quadro do grupo, por isso quem o publicou não recebe notificação. O teu motivo fica guardado no anúncio, e podes voltar a mostrá-lo a partir desta lista.",
  "members.loadError.title":
    "Não conseguimos carregar <em>a lista de pessoas</em>",
  "members.loadError.body":
    "A lista não chegou. Verifica a tua ligação ou o teu acesso de equipa e tenta outra vez.",
  "members.verify.loadError.title": "Não conseguimos carregar <em>a fila</em>",
  "members.verify.loadError.body":
    "Pode haver pessoas à espera. Verifica a tua ligação ou o teu acesso de equipa e tenta outra vez.",
  "members.row.ariaLabel": "Abrir {name}: {status}, {role}, {reports}",
  "members.row.notVerified": "Por verificar",
  "members.loadMoreError.title":
    "Não conseguimos carregar <em>mais pessoas</em>",
  "members.loadMoreError.body":
    "As pessoas acima continuam aqui. Verifica a tua ligação ou o teu acesso de equipa e tenta outra vez.",
  "members.vouchedLabel": "com voto de confiança",

  "members.verify.intro":
    "Estas pessoas pediram para entrar na QueerPulse. Lê o que escreveram e depois acolhe-as ou deixa o pedido de lado.",
  "members.verify.introEm":
    "Não tens pressa; um gesto de bondade não se apressa.",
  "members.verify.empty":
    "A fila está limpa. Toda a gente à espera já foi acolhida.",
  "members.verify.declineCta": "Agora não",
  "members.verify.approveCta": "Acolher",
  "members.verify.approvedToast": "Demos as boas-vindas a {name}",
  "members.verify.declinedToast":
    "O pedido de {name} não foi aprovado desta vez",
  "members.verify.errorToast":
    "Não foi possível guardar essa decisão. Tenta novamente",
  "members.verify.appliedToday": "Pedido feito hoje",
  "members.verify.appliedRecently": "Pedido feito há pouco",
  "members.verify.appliedDaysAgo_one": "Pedido feito há {count} dia",
  "members.verify.appliedDaysAgo_other": "Pedido feito há {count} dias",
  "members.verify.unnamedApplicant": "Nova candidatura",
  "members.verify.emailLabel": "Email",
  "members.verify.cityLabel": "Cidade",
  "members.verify.noCity": "Não indicada",
  // Por que página a pessoa passou até ao formulário de pedido.
  "members.verify.sourceLabel": "Veio de",
  "members.verify.studioArtistChip": "Artista do Studio",
  "members.verify.heardFromLabel": "Ouviu falar de nós",
  "members.verify.socialProfileLabel": "Rede social",
  "members.verify.opensInNewTab": "(abre num novo separador)",
  "members.verify.socialProfileGoesTo": "Vai para {host}",
  "members.verify.source.homepage_hero": "Destaque da página inicial",
  "members.verify.source.homepage_outro": "Convite final da página inicial",
  "members.verify.source.homepage_built":
    "Explica\u00e7\u00e3o do que constru\u00edmos na p\u00e1gina inicial",
  "members.verify.source.members_explainer": "Explicação dos membros",
  "members.verify.source.homepage_faces":
    "Caras da Lisboa queer na página inicial",
  "members.verify.source.personas_explainer":
    "Explicação dos perfis alternativos",
  "members.verify.source.housing_explainer": "Explicação da habitação",
  "members.verify.source.sign_in": "Página de entrada",
  "members.verify.source.barter": "Mural de trocas",
  "members.verify.source.employer_reviews": "Avaliações de empregadores",
  "members.verify.source.skills": "Diretório de competências",
  "members.verify.source.solidarity_directory": "Diretório de solidariedade",
  "members.verify.source.solidarity": "Página de solidariedade",
  "members.verify.source.public_profile": "Perfil público de um membro",
  "members.verify.source.about": "Página Sobre",
  "members.verify.source.directory": "Diretório",
  "members.verify.source.partners": "Página de parceiros",
  "members.verify.source.arriving": "Guia de chegada",
  "members.verify.source.communities_about": "Explicação das comunidades",
  "members.verify.source.accessibility": "Página de acessibilidade",
  "members.verify.source.wellbeing": "Recursos de bem-estar",
  "members.verify.source.trans_hub": "Centro trans",
  "members.verify.source.legal": "Guia jurídico",
  "members.verify.source.micro_grants": "Micro-subsídios",
  "members.verify.source.queer_101": "Queer 101",
  "members.verify.source.magazine": "Revista",
  "members.verify.source.status": "Página de estado",
  "members.verify.source.gathering_vouch":
    "Apelo a votos de confiança num evento",
  "members.verify.source.family": "Página Família",
  "members.verify.source.reading_groups": "Grupos de leitura",
  "members.verify.source.direct": "Abriu a página de pedido diretamente",
  "members.verify.source.other": "Outra página",
  "members.verify.source.volunteer_explainer": "Explicação do voluntariado",
  "members.verify.source.gathering_explainer": "Explicação dos eventos",
  "members.verify.source.roadmap_explainer": "Explicação do roteiro",
  "members.verify.source.rating_explainer": "Explicação da avaliação de guias",
  "members.verify.source.for_businesses": "Página para negócios",
  "members.verify.source.for_communities": "Página para comunidades",
  "members.verify.source.for_performers": "Página para artistas",
  "members.verify.source.for_practitioners": "Página para profissionais",
  "members.verify.source.studio_landing": "Página do Studio",
  "members.verify.source.studio_artist": "Página do Studio, como artista",
  "members.verify.ageAttested": "18+ confirmado a {date} · Termos v{version}",
  "members.verify.ageAttestedUnknown": "18+ confirmado · Termos v{version}",
  // Aprovado: aprovar não põe nada na caixa de entrada de quem se candidatou.
  // Quem revê envia depois o email de boas-vindas a partir do cartão com um
  // clique, ou copia a ligação e envia-a à mão. Dizer as duas coisas com
  // clareza aqui.
  "members.verify.approvedLabel": "Recebide na comunidade",
  "members.verify.sendYourself":
    "Aprovar não envia nada por si. Envia o email de boas-vindas a {email} a partir daqui, ou copia a ligação abaixo e envia-a à mão.",
  "members.verify.linkFieldLabel": "Ligação de convite",
  "members.verify.copyLink": "Copiar ligação",
  "members.verify.copiedLink": "Copiada",
  "members.verify.copiedToast": "Ligação de convite copiada. Agora envia-lha",
  "members.verify.copyFailed":
    "Não foi possível copiar a ligação. Seleciona-a e copia",
  "members.verify.noInviteCode":
    "Não veio nenhum código de convite. Atualiza a fila ou pede a um admin para o reemitir.",
  "members.verify.flags.disposableEmail": "Email descartável",
  "members.verify.flags.duplicateMessage":
    "Mesma mensagem de outro pedido pendente",
  "members.verify.flags.sourceBurst": "Parte de um pico incomum desta origem",
  "members.verify.priorDeclineCount_one": "Já recusado uma vez",
  "members.verify.priorDeclineCount_other": "Já recusado {count} vezes",
  "members.verify.referenceLabel": "Referência",
  "members.verify.referenceResolved": "Corroborado por {name}",
  "members.verify.referenceUnresolved":
    "Indicou {email}; sem correspondência entre membros",
  "members.verify.waitingDays_one": "À espera há {count} dia",
  "members.verify.waitingDays_other": "À espera há {count} dias",
  "members.verify.declineReason.spam_pattern": "Parece spam",
  "members.verify.declineReason.underage": "Menor de 18 anos",
  "members.verify.declineReason.implausible": "Os detalhes não batem certo",
  "members.verify.declineReason.safety_concern": "Preocupação de segurança",
  "members.verify.declineReason.other": "Outro",
  "members.verify.declineReasonDetail.spam_pattern":
    "O registo parece automatizado ou claramente falso.",
  "members.verify.declineReasonDetail.underage":
    "A pessoa candidata parece ter menos de 18 anos.",
  "members.verify.declineReasonDetail.implausible":
    "As respostas não batem certo ou parecem inventadas.",
  "members.verify.declineReasonDetail.safety_concern":
    "Há algo neste pedido que levanta uma preocupação de segurança.",
  "members.verify.declineReasonDetail.other":
    "Uma recusa por um motivo que as outras opções não cobrem.",
  "members.verify.declineModal.eyebrow": "Pedido de adesão",
  "members.verify.declineModal.title": "Recusar o pedido de {name}?",
  "members.verify.declineModal.body":
    "Escolhe o motivo mais próximo. Não é enviado nada à pessoa candidata. Se ela própria for ver o estado do pedido, encontra uma nota curta e genérica em vez disto.",
  "members.verify.declineModal.reasonLabel": "Motivo",
  "members.verify.declineModal.confirmCta": "Recusar pedido",
  "members.verify.approvalReason.member_vouched": "Recomendação de um membro",
  "members.verify.approvalReason.clear_request": "Pedido claro e genuíno",
  "members.verify.approvalReason.known_to_team": "Alguém da equipa conhece",
  "members.verify.approvalReason.partner_or_event":
    "Chegou por um parceiro ou evento",
  "members.verify.approvalReason.social_profile_checked":
    "Perfil na rede social verificado",
  "members.verify.approvalReason.other": "Outro",
  "members.verify.approvalReasonDetail.member_vouched":
    "Um membro indicado no pedido confirma quem é.",
  "members.verify.approvalReasonDetail.clear_request":
    "O que escreveu soa a uma pessoa real que quer estar cá.",
  "members.verify.approvalReasonDetail.known_to_team":
    "Alguém da equipa conhece esta pessoa ou já esteve com ela.",
  "members.verify.approvalReasonDetail.partner_or_event":
    "Chegou até nós por um grupo parceiro ou um evento.",
  "members.verify.approvalReasonDetail.social_profile_checked":
    "O perfil mostrava uma pessoa real e nada de hostil.",
  "members.verify.approvalReasonDetail.other":
    "Uma aprovação por um motivo que as outras opções não cobrem.",
  "members.verify.approveModal.eyebrow": "Pedido de adesão",
  "members.verify.approveModal.title": "Acolher {name}?",
  "members.verify.approveModal.body":
    "Escolhe o motivo mais próximo. Só a equipa o vê. Aprovar cria uma ligação de convite. Depois envias o email de boas-vindas a partir do pedido, ou copias a ligação e envias tu.",
  "members.verify.approveModal.reasonLabel": "Motivo",
  "members.verify.approveModal.confirmCta": "Acolher",
  "members.verify.approveModal.noteLabel": "Diz qual foi o motivo",
  "members.verify.approveModal.noteHelper":
    "Uma ou duas linhas para o resto da equipa perceber a tua decisão.",
  "members.verify.waitlistCta": "Lista de espera",
  "members.verify.waitlistedToast": "{name} passou para a lista de espera",
  "members.verify.waitlistedSectionTitle": "Lista de espera",
  "members.verify.identityReminder":
    "Um nome, foto ou pronomes não são, por si só, motivo para recusar.",
  "members.verify.unvouched.withSocial":
    "Ninguém aqui dá um voto de confiança a {name}. Vê o perfil e a mensagem antes de decidir.",
  "members.verify.unvouched.withoutSocial":
    "Ninguém aqui dá um voto de confiança a {name} e não partilhou nenhum perfil. Lê a mensagem e, se tiveres dúvidas, envia um email a pedir mais detalhes.",
  "members.verify.unvouched.withSocialNoName":
    "Ninguém aqui dá um voto de confiança a quem fez este pedido. Vê o perfil e a mensagem antes de decidir.",
  "members.verify.unvouched.withoutSocialNoName":
    "Ninguém aqui dá um voto de confiança a quem fez este pedido, e não partilhou nenhum perfil. Lê a mensagem e, se tiveres dúvidas, envia um email a pedir mais detalhes.",
  "members.verify.guide.summary": "Como rever alguém que ninguém aqui conhece",
  "members.verify.guide.step1Title":
    "Vê o perfil na rede social, se o partilhou.",
  "members.verify.guide.step1Body":
    "Confirma que há uma pessoa real por trás e que não mostra hostilidade contra pessoas queer ou trans. Uma conta privada não tem problema.",
  "members.verify.guide.step2Title": "Lê a mensagem e onde ouviu falar de nós.",
  "members.verify.guide.step2Body":
    "Respostas específicas e pessoais são bom sinal. Texto genérico, copiado ou uma história que não bate certo merecem um olhar mais atento.",
  "members.verify.guide.step3Title": "Vê os alertas no cartão.",
  "members.verify.guide.step3Body":
    "Email descartável, mensagem duplicada, pico de pedidos, recusa anterior e evasão de banimento dizem-te onde olhar, e nenhum deles é um veredicto.",
  "members.verify.guide.step4Title": "Ainda com dúvidas? Pergunta.",
  "members.verify.guide.step4Body":
    'Usa "Pedir mais detalhes" no cartão para enviar uma nota simpática a pedir um perfil ou umas linhas sobre a pessoa, e põe-na na lista de espera enquanto aguardas.',
  "members.verify.guide.step5Title": "Recusa por um motivo concreto.",
  "members.verify.guide.step5Body":
    "Conteúdo hostil ou de ódio, um perfil falso ou de outra pessoa, uma conta de spam ou comercial, ter menos de 18 anos, ou uma correspondência de evasão de banimento.",
  "members.verify.guide.neverTitle": "Nunca é motivo para recusar",
  "members.verify.guide.neverBody":
    'Não ter link de rede social, ter uma conta privada, ou não "parecer" ou "publicar" de forma queer o suficiente. Muitas pessoas aqui ainda não saíram do armário, e um perfil discreto pode ser a forma de se manterem seguras.',
  "members.verify.guide.rubricVersion": "Rubrica completa: versão 1.1",
  "members.verify.followUp.action": "Pedir mais detalhes a {name}",
  "members.verify.followUp.actionNoName": "Pedir mais detalhes",
  "members.verify.followUp.eyebrow": "Pedir mais",
  "members.verify.followUp.title": "Email para {name}",
  "members.verify.followUp.titleNoName": "Email para quem fez o pedido",
  "members.verify.followUp.languageLabel": "Idioma do email",
  "members.verify.followUp.languageEn": "English",
  "members.verify.followUp.languagePt": "Português",
  "members.verify.followUp.toLabel": "Para",
  "members.verify.followUp.subjectLabel": "Assunto",
  "members.verify.followUp.bodyLabel": "Mensagem",
  "members.verify.followUp.open": "Abrir na app de email",
  "members.verify.followUp.copy": "Copiar email",
  "members.verify.followUp.copied": "Email copiado",
  "members.verify.followUp.copyFailed":
    "Não foi possível copiar. Seleciona o texto e copia-o tu.",
  "members.verify.followUp.waitlistHint": "À espera de resposta?",
  "members.verify.followUp.waitlistAction": "Pôr {name} na lista de espera",
  "members.verify.followUp.waitlistActionNoName":
    "Pôr o pedido na lista de espera",
  "members.verify.followUp.subject":
    "O teu pedido de convite para a QueerPulse",
  "members.verify.followUp.greeting": "Olá {name},",
  "members.verify.followUp.greetingNoName": "Olá,",
  "members.verify.followUp.body":
    "Obrigado por quereres juntar-te à QueerPulse. A nossa equipa lê cada pedido, e gostávamos de te conhecer um pouco antes de enviar um convite.\n\nA QueerPulse é um espaço para pessoas LGBTQIA+ e aliadas, e mantê-lo seguro é muito importante para toda a gente que cá está. Como acabaste de chegar à nossa comunidade, adorávamos saber um pouco mais sobre ti. Isto ajuda-nos a garantir que quem entra é quem diz ser e vem por bem. Pedimos isto a todas as pessoas que ainda não conhecem ninguém cá.\n\nPodes responder com uma destas coisas?\n\n- Um link para um perfil numa rede social (Instagram, TikTok, Bluesky ou parecido). Se for privado, uma captura de ecrã da página do teu perfil também serve.\n- O nome ou email de alguém que já está na QueerPulse e te conhece.\n- Umas linhas sobre ti e sobre como gostavas de usar a QueerPulse.\n\nSó a equipa de revisão vê o que enviares, e usamos isso apenas para este pedido. Se ainda não saíste do armário, ou preferes guardar as tuas redes para ti, não há problema nenhum. Conta-nos um pouco mais por palavras tuas e nós tratamos do resto.\n\nO teu pedido fica em aberto enquanto esperamos por notícias tuas.\n\nUm abraço,\nA equipa QueerPulse",
  "members.verify.selectAria": "Selecionar o pedido de {name}",
  "members.verify.bulk.ariaLabel": "Ações em lote",
  "members.verify.bulk.selectedCount_one": "{count} selecionado",
  "members.verify.bulk.selectedCount_other": "{count} selecionados",
  "members.verify.bulk.capNote": "Até {cap} de cada vez",
  "members.verify.bulk.approveCta": "Aprovar",
  "members.verify.bulk.waitlistCta": "Lista de espera",
  "members.verify.bulk.declineCta": "Recusar",
  "members.verify.bulk.clearCta": "Limpar",
  // Enquadramentos para `describeError`: leem-se como uma falha com o motivo do
  // servidor a seguir, não como uma instrução.
  "members.verify.bulk.action.approve":
    "Não foi possível aprovar esses pedidos",
  "members.verify.bulk.action.waitlist":
    "Não foi possível colocar esses pedidos em lista de espera",
  "members.verify.bulk.action.decline":
    "Não foi possível recusar esses pedidos",

  // Selecionar tudo diz o conjunto exato que leva: os pedidos que estão a
  // aguardar nesta página, nunca a fila inteira nem a secção de lista de espera.
  "members.verify.bulk.selectAll.label_one":
    "Selecionar o {count} pedido que aguarda aqui",
  "members.verify.bulk.selectAll.label_other":
    "Selecionar os {count} pedidos que aguardam aqui",
  "members.verify.bulk.capReached":
    "São {cap} de cada vez, o máximo que uma ação leva. Limpa alguns para escolher outros.",

  // Confirmação. Nada chega ao servidor antes de uma destas ser confirmada.
  "members.verify.bulk.confirmApprove.title": "Aprovar {count} pedidos?",
  "members.verify.bulk.confirmApprove.body":
    "Cada aprovação cria uma ligação de convite. Aprovar não envia nada por si: no separador Decididos envias cada email de boas-vindas, ou copias a ligação e entregas tu.",
  "members.verify.bulk.confirmApprove.confirmCta": "Aprovar todos",
  "members.verify.bulk.confirmApprove.reasonBody":
    "Escolhe o motivo mais próximo. Aplica-se a todos os {count} pedidos selecionados, e só a equipa o vê.",
  "members.verify.bulk.confirmApprove.reasonLine_one":
    "Isto regista “{reason}” no {count} pedido selecionado.",
  "members.verify.bulk.confirmApprove.reasonLine_other":
    "Isto regista “{reason}” em todos os {count} pedidos selecionados.",
  "members.verify.bulk.confirmWaitlist.title":
    "Colocar {count} pedidos em lista de espera?",
  "members.verify.bulk.confirmWaitlist.body":
    "Continuam em aberto e passam para a lista de espera, para lhes voltares mais tarde.",
  "members.verify.bulk.confirmWaitlist.confirmCta": "Colocar todos em espera",
  "members.verify.bulk.confirmDecline.title": "Recusar {count} pedidos?",
  "members.verify.bulk.confirmDecline.body":
    "Escolhe o motivo mais próximo. Aplica-se aos {count} pedidos selecionados.",
  "members.verify.bulk.confirmDecline.reasonLine_one":
    "Isto regista “{reason}” no {count} pedido selecionado.",
  "members.verify.bulk.confirmDecline.reasonLine_other":
    "Isto regista “{reason}” em todos os {count} pedidos selecionados.",
  "members.verify.bulk.confirmDecline.confirmCta": "Recusar todos",

  // Anunciado só quando o lote inteiro passou. Um lote que ficou a meio é
  // relatado pelo painel de resultado abaixo, nunca como sucesso.
  "members.verify.bulk.approvedToast_one":
    "{count} pedido aprovado. A ligação de convite está em Decididos, para lha enviares.",
  "members.verify.bulk.approvedToast_other":
    "{count} pedidos aprovados. As ligações de convite estão em Decididos, para lhas enviares.",
  "members.verify.bulk.waitlistedToast_one":
    "{count} pedido passou para a lista de espera.",
  "members.verify.bulk.waitlistedToast_other":
    "{count} pedidos passaram para a lista de espera.",
  "members.verify.bulk.declinedToast_one": "{count} pedido recusado.",
  "members.verify.bulk.declinedToast_other": "{count} pedidos recusados.",

  // O resultado item a item. No servidor uma revisão em lote é aplicada um
  // pedido de cada vez, por isso é normal um lote ficar a meio: outra pessoa
  // pode ter resolvido um pedido enquanto este estava aberto.
  "members.verify.bulk.result.title": "O que passou",
  "members.verify.bulk.result.succeeded_one": "{count} pedido passou.",
  "members.verify.bulk.result.succeeded_other": "{count} pedidos passaram.",
  "members.verify.bulk.result.noneSucceeded": "Nenhum deles passou.",
  "members.verify.bulk.result.failedTitle_one": "{count} ficou como estava",
  "members.verify.bulk.result.failedTitle_other":
    "{count} ficaram como estavam",
  "members.verify.bulk.result.unknownApplicant": "Pedido {id}",
  "members.verify.bulk.result.retryNote":
    "Estes continuam selecionados. Tenta outra vez, ou abre-os um a um.",
  "members.verify.bulk.result.dismissCta": "Fechar",
  "members.verify.status.approved": "Aprovado",
  "members.verify.status.declined": "Recusado",

  // A fila tem duas metades: o que ainda espera por quem revê e o que já ficou
  // resolvido.
  "members.verify.tabs.waiting": "A aguardar",
  "members.verify.tabs.decided": "Decididos",

  // Separador Decididos. Lê do servidor, por isso a decisão e a ligação de
  // convite que ela criou continuam aqui depois de atualizar a página, de sair
  // ou de uma aprovação em lote. Aprovar não envia email por si, por isso
  // quem revê envia o email de boas-vindas a partir da linha ou leva a ligação
  // à mão, e um convite de aprovação caduca ao fim de sete dias.
  "members.verify.decided.intro":
    "Pedidos que já ficaram resolvidos. Uma aprovação guarda aqui a sua ligação de convite, para que a possas entregar.",
  "members.verify.decided.searchLabel": "Procurar pedidos decididos",
  "members.verify.decided.searchPlaceholder": "Procura por nome ou email",
  "members.verify.decided.searchScopeNote_one":
    "Isto procura no {count} pedido decidido carregado aqui.",
  "members.verify.decided.searchScopeNote_other":
    "Isto procura nos {count} pedidos decididos carregados aqui.",
  "members.verify.decided.empty":
    "Ainda não há nada decidido. As aprovações e as recusas juntam-se aqui.",
  "members.verify.decided.noMatches":
    "Nenhum pedido decidido carregado aqui corresponde a “{query}”.",
  "members.verify.decided.appliedOn": "Candidatou-se a {date}",
  "members.verify.decided.decidedOn": "Decidido a {date}",
  "members.verify.decided.decidedUnknown": "Data da decisão não registada",
  "members.verify.decided.note.label": "Nota da equipa",
  "members.verify.decided.note.hint":
    "Só a equipa vê isto. A pessoa que fez o pedido nunca vê.",
  "members.verify.decided.note.editedBy": "Editada por {name} · {date}",
  "members.verify.decided.note.editedByUndated": "Editada por {name}",
  "members.verify.decided.note.editorYou": "ti",
  "members.verify.decided.note.editorUnknown": "alguém da equipa",
  "members.verify.decided.note.add": "Adicionar nota",
  "members.verify.decided.note.edit": "Editar nota",
  "members.verify.decided.note.save": "Guardar",
  "members.verify.decided.note.saving": "A guardar",
  "members.verify.decided.note.cancel": "Cancelar",
  "members.verify.decided.note.savedToast": "Nota guardada",
  "members.verify.decided.note.removedToast": "Nota removida",
  "members.verify.decided.note.error.tooLong":
    "Essa nota passa dos 2000 caracteres. Encurta-a e guarda outra vez.",
  "members.verify.decided.note.error.forbidden":
    "As notas nos pedidos são para moderadores e admins. Pede a alguém dessa equipa.",
  "members.verify.decided.note.error.notFound":
    "Este pedido já não está aqui. Atualiza o separador e vê outra vez.",
  "members.verify.decided.note.error.notDeclined":
    "Só os pedidos recusados levam nota, e este mudou. Atualiza o separador para veres em que ponto está.",
  "members.verify.decided.note.error.generic":
    "A nota não foi guardada. O teu texto continua aqui, tenta outra vez.",
  "members.verify.decided.declineReasonLine": "Motivo: {reason}",
  "members.verify.decided.decidedOnBy": "Decidido a {date} por {name}",
  "members.verify.decided.decidedUnknownBy":
    "Decidido por {name}, data não registada",
  "members.verify.decided.reviewerYou": "ti",
  "members.verify.decided.approvalReasonLine": "Motivo: {reason}",
  "members.verify.decided.approvalNoteLine": "Porquê: {note}",
  "members.verify.decided.approvalReasonMissing":
    "Sem motivo registado. Foi aprovado antes de se pedirem motivos.",
  "members.verify.decided.showDetails": "Mostrar detalhes de {name}",
  "members.verify.decided.hideDetails": "Esconder detalhes de {name}",
  "members.verify.decided.applicationHeading": "O que enviaram",
  "members.verify.decided.copyEmail": "Copiar o email de {name}",
  "members.verify.decided.emailCopied": "Email copiado",
  "members.verify.decided.emailCopyFailed": "Não deu para copiar o email",
  "members.verify.decided.filter.groupLabel": "Filtrar pedidos decididos",
  "members.verify.decided.filter.all": "Todos",
  "members.verify.decided.filter.unclaimed": "Por usar",
  "members.verify.decided.filter.claimed": "Já usados",
  "members.verify.decided.filter.declined": "Recusados",
  "members.verify.decided.filter.optionSr_one": "{label}, {count} pedido",
  "members.verify.decided.filter.optionSr_other": "{label}, {count} pedidos",
  "members.verify.decided.filterEmpty":
    "Nenhum pedido decidido carregado aqui cabe em “{filter}”.",

  // O estado da ligação de convite criada por uma aprovação. Caduca sete dias
  // depois de ser criada, e só uma ligação caducada pode ser reemitida.
  "members.verify.invite.chip.valid": "Ligação ativa",
  "members.verify.invite.chip.used": "Ligação usada",
  "members.verify.invite.chip.expired": "Ligação caducada",
  "members.verify.invite.chip.revoked": "Ligação revogada",
  "members.verify.invite.validDaysLeft_one":
    "Esta ligação funciona por mais {count} dia. Envia-lha.",
  "members.verify.invite.validDaysLeft_other":
    "Esta ligação funciona por mais {count} dias. Envia-lha.",
  "members.verify.invite.validToday":
    "Esta ligação deixa de funcionar hoje. Envia-lha agora.",
  "members.verify.invite.validNoExpiry": "Esta ligação não tem data de fim.",
  "members.verify.invite.expired":
    "Esta ligação caducou antes de alguém a usar. Reemite-a e a mesma ligação volta a funcionar.",
  "members.verify.invite.used":
    "Usaram esta ligação, por isso já estão connosco.",
  "members.verify.invite.revoked":
    "Esta ligação foi revogada, por isso já não abre.",
  "members.verify.invite.noneMinted":
    "Não há nenhum código de convite registado nesta aprovação. Pede a um admin para verificar.",
  "members.verify.invite.reissueCta": "Reemitir ligação",
  "members.verify.invite.reissuing": "A reemitir",
  "members.verify.invite.reissuedToast":
    "Essa ligação volta a funcionar. Envia-a para {email}.",
  "members.verify.invite.reissueError.forbidden":
    "Reemitir um convite é para moderadores e admins. Pede a alguém dessa equipa.",
  "members.verify.invite.reissueError.notFound":
    "Não há nenhum convite neste pedido para reemitir. Atualiza o separador e vê outra vez.",
  "members.verify.invite.reissueError.notReissuable":
    "Esta ligação foi usada ou revogada, ou ainda funciona. Não há nada para reemitir.",
  "members.verify.invite.reissueError.generic":
    "Não foi possível reemitir essa ligação. Tenta outra vez.",
  "members.verify.invite.revoke.cta": "Revogar ligação",
  "members.verify.invite.revoke.confirmTitle":
    "Revogar a ligação de convite de {name}?",
  "members.verify.invite.revoke.confirmBody":
    "A ligação de convite para {email} deixa de funcionar de imediato. Uma ligação revogada não pode ser reemitida.",
  "members.verify.invite.revoke.confirmCta": "Revogar ligação",
  "members.verify.invite.revoke.doneToast":
    "A ligação para {email} já não funciona.",
  "members.verify.invite.revoke.movedOnToast":
    "Esta ligação já mudou de estado, por isso não há nada para revogar. Atualiza para veres como está.",
  "members.verify.invite.revoke.failedToast":
    "Não foi possível revogar essa ligação. Tenta outra vez.",

  // Separador de amostra de qualidade: uma verificação periódica e só de
  // leitura de decisões passadas, para outro admin comparar notas. Não é um
  // fluxo de aprovação — dizê-lo com clareza.
  "members.sample.intro":
    "Um punhado aleatório de decisões que esta fila já tomou, para quem a trabalha ler as decisões umas das outras e manter um critério comum.",
  "members.sample.explainer":
    "Lê algumas ao lado das orientações de revisão e falem sobre elas em conjunto. O assunto é o critério que esta fila mantém, e toda a gente aqui o mantém.",
  "members.sample.readOnlyNote":
    "Só de leitura. Nada aqui pode ser alterado a partir desta vista, e não fica registada nenhuma segunda aprovação.",
  "members.sample.resampleCta": "Mostrar outra amostra",
  "members.sample.sizeLabel": "Quantas mostrar",
  "members.sample.sizeOption_one": "{count} decisão",
  "members.sample.sizeOption_other": "{count} decisões",
  "members.sample.decidedOnLabel": "Decidido",
  "members.sample.appliedLabel": "Candidatou-se",
  "members.sample.reasonLabel": "Motivo",
  "members.sample.noReason": "Sem motivo registado",
  "members.sample.reviewerLabel": "Decidido por",
  "members.sample.reviewerYou": "Tu",
  // Só alternativa. A fila já resolve o nome de quem decidiu, por isso esta
  // referência curta e estável é o que a linha mostra quando o servidor enviou
  // um id sem nome: chega para agrupar as decisões de quem revê, nunca é uma
  // identidade.
  "members.sample.reviewerOther": "Quem revê {reference}",
  // Sem ninguém registado na linha. É também onde fica quem revia e entretanto
  // apagou a conta: o apagamento leva o id, por isso não sobra nome nenhum e
  // nada aqui pode inventar um.
  "members.sample.reviewerUnknown": "Não registado",
  // O filtro por quem revê. Lê decisões, nunca pessoas: sem contagens, sem
  // classificações, sem produtividade. A única pergunta que responde é "deixa-me
  // ler as decisões desta pessoa seguidas e ver se batem certo com as minhas".
  "members.sample.reviewerFilterLabel": "Mostrar decisões de",
  "members.sample.reviewerFilterAll": "Toda a gente",
  "members.sample.reviewerFilterHint":
    "Ler as decisões de uma pessoa seguidas torna mais fácil notar uma leitura diferente das orientações.",
  "members.sample.reviewerFilterEmpty":
    "Nada dessa pessoa nesta amostra. Tira outra amostra ou volta a toda a gente.",
  "members.sample.empty": "Ainda não há pedidos revistos para amostrar.",
  "members.sample.loadError":
    "Não foi possível tirar uma amostra agora. Tenta daqui a pouco.",

  "members.drawer.verifiedChip": "Pessoa verificada",
  "members.drawer.seeProfileCta": "Ver perfil",
  "members.drawer.verifyCta": "Verificar",
  "members.drawer.verifiedToast": "Verificámos {name}.",
  "members.drawer.messageCta": "Mensagem",
  "members.drawer.restrictCta": "Restringir…",
  "members.drawer.banCta": "Banir para sempre…",
  "members.drawer.glanceTitle": "Resumo rápido",
  "members.drawer.graphTitle":
    "Rede de votos de confiança: confiança nos dois sentidos",
  "members.drawer.graphAriaLabel": "Abrir a rede de confiança completa",
  "members.drawer.exploreCta": "Explorar rede",
  "members.drawer.communitiesTitle": "Comunidades",
  "members.drawer.contributionsTitle": "Histórico de contribuições",
  "members.drawer.messageSentToast": "Mensagem enviada",
  "members.drawer.missingReasonToast":
    "É necessário um motivo. {name} vai vê-lo",
  "members.drawer.restrictedToast":
    "Restrição aplicada a {name} · {duration} · {scope} · aviso enviado",
  "members.drawer.restrictionUndoneToast": "Restrição anulada.",
  "members.drawer.comingSoonToast":
    "Esta ação de moderação ainda não está disponível.",

  // ── Membros: gestão de papéis (conceder/remover moderador e admin) ────────
  "members.suspension.sectionTitle": "Suspensão",
  "members.suspension.description":
    "Este membro está atualmente suspenso. Levantar a suspensão reativa a conta e restaura o acesso de imediato.",
  "members.suspension.liftCta": "Levantar suspensão",
  "members.suspension.liftedToast": "{name} foi reintegrade.",
  "members.suspension.confirm.title": "Reintegrar {name}?",
  "members.suspension.confirm.body":
    "Isto levanta a suspensão de {name} e restaura o acesso total de imediato. Fica registado na trilha de auditoria em teu nome. Podes voltar a suspender se necessário.",
  "members.suspension.confirm.confirmCta": "Levantar suspensão",
  "members.role.currentLabel": "Papel atual",
  "members.role.description":
    "Moderadores podem agir sobre denúncias e moderar conteúdo em toda a plataforma. Admins podem fazer tudo, incluindo gerir quem tem estes papéis.",
  "members.role.value.member": "Membro",
  "members.role.value.moderator": "Moderador",
  "members.role.value.admin": "Admin",
  "members.role.setAs.member": "Tornar membro",
  "members.role.setAs.moderator": "Tornar moderador",
  "members.role.setAs.admin": "Tornar admin",
  "members.role.selfNote":
    "Não podes mudar o teu próprio papel. Pede a outro admin para o fazer.",
  "members.role.systemNote":
    "Esta é a conta oficial da QueerPulse. O papel dela é fixo e não pode ser alterado aqui.",
  "members.role.updatedToast": "{name} é agora {role}.",
  "members.role.demoteConfirm.title": "Remover admin de {name}?",
  "members.role.demoteConfirm.body":
    "{name} vai perder acesso a todas as ferramentas de admin de imediato. Podes restaurar mais tarde. Isto fica registado no histórico de auditoria em teu nome.",
  "members.role.demoteConfirm.confirmCta": "Remover admin",
  "members.role.grantConfirm.title": "Tornar {name} admin?",
  "members.role.grantConfirm.body":
    "{name} vai ter acesso total de admin à plataforma de imediato: gestão de equipa e de papéis, ações de moderação sobre qualquer denúncia e todas as outras ferramentas de admin. Este é o nível de acesso mais alto que a QueerPulse tem. Fica registado no histórico de auditoria em teu nome.",
  "members.role.grantConfirm.confirmCta": "Conceder acesso de admin",
  "members.role.failedToast": "Não foi possível mudar o papel",

  // ── Equipa (/admin/staff): admins, moderadores e titulares de atribuições
  "staff.title": "Equipa e <em>papéis</em>",
  "staff.header.sub":
    "Todos os admins, moderadores e titulares de atribuições da plataforma, e que atribuições têm hoje alguém que possa agir. Gerir abre o registo da pessoa aqui mesmo, para mudares o nível ou as atribuições nesta página.",
  "staff.grantsLabel": "Atribuições",
  "staff.empty": "Ninguém tem um papel de equipa neste momento.",
  "staff.loadError": "Não foi possível carregar a lista de equipa.",
  "staff.summary.heading": "Num relance",
  "staff.summary.admins": "Admins",
  "staff.summary.adminsHint": "Acesso total à plataforma",
  "staff.summary.moderators": "Moderadores",
  "staff.summary.moderatorsHint": "Denúncias e segurança",
  "staff.summary.grantHolders": "Titulares de atribuições",
  "staff.summary.grantHoldersHint": "Uma área cada",
  "staff.summary.uncovered": "Atribuições sem titular",
  "staff.summary.uncoveredHint": "Vê quais precisam de titular",
  "staff.summary.uncoveredHintNone": "Todas as atribuições têm titular",
  "staff.coverage.heading": "Cobertura das atribuições",
  "staff.coverage.holders_one": "{count} titular",
  "staff.coverage.holders_other": "{count} titulares",
  "staff.coverage.nobody": "Ninguém tem esta atribuição",
  "staff.coverage.inactive_one": "{count} titular suspenso ou desativado",
  "staff.coverage.inactive_other": "{count} titulares suspensos ou desativados",
  "staff.coverage.more": "+{count}",
  "staff.coverage.summary_one":
    "{covered} de {total} atribuições têm titular, {count} precisa de um",
  "staff.coverage.summary_other":
    "{covered} de {total} atribuições têm titular, {count} precisam de um",
  "staff.coverage.show": "Mostrar as {total} atribuições",
  "staff.coverage.hide": "Ocultar atribuições",
  "staff.roster.heading": "Toda a equipa",
  "staff.toolbar.searchLabel": "Pesquisar na equipa",
  "staff.toolbar.searchPlaceholder": "Nome ou @utilizador",
  "staff.toolbar.ariaLabel": "Filtrar equipa",
  "staff.toolbar.tierLabel": "Mostrar",
  "staff.toolbar.tier.all": "Todos",
  "staff.toolbar.tier.admin": "Admins",
  "staff.toolbar.tier.moderator": "Moderadores",
  "staff.toolbar.tier.member": "Titulares",
  "staff.toolbar.grantChipRemove": "Remover o filtro {grant}",
  "staff.toolbar.clear": "Limpar filtros",
  "staff.toolbar.showing": "A mostrar {shown} de {total}",
  "staff.group.admin": "Admins",
  "staff.group.moderator": "Moderadores",
  "staff.group.member": "Titulares de atribuições",
  "staff.row.status.suspended": "Conta suspensa",
  "staff.row.status.deactivated": "Conta desativada",
  "staff.row.joined": "Na QueerPulse desde {date}",
  "staff.row.grantedOn": "Atribuído a {date}",
  "staff.row.grantedOnSpoken": ", atribuído a {date}",
  "staff.row.allAccess": "Todas as capacidades de equipa",
  "staff.row.tierOnly": "Só o acesso do nível",
  "staff.row.manage": "Gerir",
  "staff.row.manageAria": "Gerir {name}",
  "staff.row.viewProfile": "Ver o perfil de {name}",
  "staff.filteredEmpty.title": "Ninguém corresponde a estes filtros",
  "staff.filteredEmpty.body":
    "Experimenta outro nome ou @utilizador, ou alarga os filtros de nível e de atribuição.",
  "staff.filteredEmpty.unheldTitle": "Ainda ninguém tem a atribuição {grant}",
  "staff.filteredEmpty.unheldBody":
    "Abre o registo de alguém com Gerir para a atribuíres.",

  // ── Membros: papéis de equipa (concessões funcionais adicionais, ex. desk da revista)
  "staffRoles.title": "Papéis e acesso",
  "staffRoles.subtitle":
    "Concede papéis funcionais para além do nível de conta desta pessoa.",
  "staffRoles.accountLevelLabel": "Nível de conta",
  "staffRoles.grantsLabel": "Papéis de equipa",
  "staffRoles.grantsSummary_one": "{count} de {total} atribuído",
  "staffRoles.grantsSummary_other": "{count} de {total} atribuídos",
  "staffRoles.grantsSummaryNone": "Nenhum atribuído",
  "staffRoles.magazineEditor.label": "Editor da revista",
  "staffRoles.magazineEditor.desc":
    "Gere o desk editorial: publica peças, gere decks, revê propostas.",
  "staffRoles.magazineWriter.label": "Redator da revista",
  "staffRoles.magazineWriter.desc":
    "Escreve rascunhos e submete peças para revisão editorial.",
  "staffRoles.housingModerator.label": "Moderador de Habitação",
  "staffRoles.housingModerator.desc":
    "Pode moderar anúncios e grupos de Habitação.",
  "staffRoles.directoryModerator.label": "Moderação do diretório",
  "staffRoles.directoryModerator.desc":
    "Analisa a fila do diretório local e as nomeações de espaços seguros, e gere os selos desses espaços. As sinalizações continuam com a moderação.",
  "staffRoles.resourceCurator.label": "Curadoria de recursos",
  "staffRoles.resourceCurator.desc":
    "Escreve e revê os guias de recursos, os contactos de serviços, as sugestões e o glossário. Publicar um guia continua reservado à administração.",
  "staffRoles.editorial.label": "Editorial",
  "staffRoles.editorial.desc":
    "Tria as histórias submetidas e as candidaturas a redator, e mantém o clube de cinema, o kit de imprensa e a página inicial atualizados.",
  "staffRoles.communities.label": "Comunidades",
  "staffRoles.communities.desc":
    "Trata dos pedidos de etiquetas, dos tópicos e das propostas de clubes de leitura, e define as opções de segurança de cada comunidade. Congelar ou transferir uma comunidade continua reservado à administração.",
  "staffRoles.partnerships.label": "Parcerias",
  "staffRoles.partnerships.desc":
    "Analisa candidaturas de parceiros e mantém o diretório de parceiros, os níveis de organização e os changemakers atualizados.",
  "staffRoles.productManager.label": "Gestão de produto",
  "staffRoles.productManager.desc":
    "Gere o roteiro, incluindo as ideias enviadas por membros, e lê a utilização de funcionalidades. Os relatórios da plataforma e a moderação continuam com a administração e a moderação.",
  "staffRoles.culturalProducer.label": "Produção cultural",
  "staffRoles.culturalProducer.desc":
    "Mantém a página inicial, o kit de imprensa e os vídeos de marketing atualizados. As histórias submetidas e as candidaturas a redator continuam com a equipa Editorial. Também planeia os eventos do QueerPulse na produção cultural: ideias, tarefas e guias de eventos.",
  "staffRoles.musicManagerProducer.label": "Gestão e produção musical",
  "staffRoles.musicManagerProducer.desc":
    "Cria e gere os eventos de música que o QueerPulse organiza, do lineup à entrada, e faz a curadoria da página inicial do Studio: o destaque, as prateleiras, as cenas e as secções Artista do mês e Novas estrelas. Também mantém o diretório de contactos: adiciona, edita e apaga contactos, os links, as notas e os seguimentos, liga um contacto a uma persona e põe pessoas da equipa como responsáveis por um contacto. Também planeia os eventos do QueerPulse na produção cultural: ideias, tarefas e guias de eventos.",
  "staffRoles.vjOperator.label": "Operação VJ",
  "staffRoles.vjOperator.desc":
    "Gere o VJ: a biblioteca de clips, o ecrã do projetor e o comando no telemóvel. O resto da consola de administração fica fechado a esta função.",
  "staffRoles.adminSuperset":
    "A administração já tem todas as capacidades de equipa.",
  "staffRoles.systemLocked":
    "Contas do sistema não podem ter papéis de equipa.",

  // PRD-288: mexer no interruptor de um papel não submete nada. Abre um
  // diálogo de confirmação que diz que filas são abertas ou fechadas e pede
  // um motivo que o resto da administração vai ler no registo de auditoria.
  "staffRoles.confirm.grantTitle": "Dar {role}?",
  "staffRoles.confirm.revokeTitle": "Retirar {role}?",
  "staffRoles.confirm.grantBody":
    "As filas que este papel abre ficam acessíveis assim que confirmares. O teu nome e o teu motivo ficam no registo de auditoria.",
  "staffRoles.confirm.revokeBody":
    "O acesso a essas filas termina assim que confirmares. Tudo o que já foi decidido fica registado. O teu nome e o teu motivo ficam no registo de auditoria.",
  "staffRoles.confirm.grantCta": "Dar papel",
  "staffRoles.confirm.revokeCta": "Retirar papel",
  "staffRoles.confirm.reasonLabel": "Porquê (o resto da administração lê isto)",
  "staffRoles.confirm.reasonPlaceholder":
    "Pelo menos {min} caracteres. Diz o que mudou.",
  "staffRoles.confirm.grantedToast": "Papel {role} atribuído.",
  "staffRoles.confirm.revokedToast": "Papel {role} retirado.",
  "staffRoles.grantFailedToast": "Não foi possível atribuir o papel",

  // ── Eventos de música: os eventos de música organizados pelo QueerPulse que
  // a gestão e produção musical cria e gere (`features/admin/musicEvents`) ───
  "musicEvents.eyebrow": "Programação",
  "musicEvents.title": "Eventos de música",
  "musicEvents.sub":
    "Os eventos de música que o QueerPulse organiza. Cria um, marca o lineup e gere a entrada.",
  "musicEvents.createCta": "Criar evento de música",
  "musicEvents.tabs.upcoming": "Próximos",
  "musicEvents.tabs.past": "Passados",
  "musicEvents.tabs.cancelled": "Cancelados",
  "musicEvents.attention.requests_one": "{count} pedido de convite por rever",
  "musicEvents.attention.requests_other":
    "{count} pedidos de convite por rever",
  "musicEvents.attention.lineup_one":
    "{count} convite para o lineup à espera de resposta",
  "musicEvents.attention.lineup_other":
    "{count} convites para o lineup à espera de resposta",
  "musicEvents.row.manageCta": "Gerir evento",
  "musicEvents.row.manageAria": "Gerir {title}",
  "musicEvents.row.lineupLabel": "Lineup",
  "musicEvents.row.lineupConfirmed_one": "{count} confirmou",
  "musicEvents.row.lineupConfirmed_other": "{count} confirmaram",
  "musicEvents.row.lineupInvited_one": "{count} por responder",
  "musicEvents.row.lineupInvited_other": "{count} por responder",
  "musicEvents.row.lineupDeclined_one": "{count} recusou",
  "musicEvents.row.lineupDeclined_other": "{count} recusaram",
  "musicEvents.row.requests_one": "{count} pedido",
  "musicEvents.row.requests_other": "{count} pedidos",
  "musicEvents.row.cancelled": "Cancelado",
  "musicEvents.empty.upcoming.title": "Sem eventos de música marcados",
  "musicEvents.empty.upcoming.body": "Cria um e aparece aqui.",
  "musicEvents.empty.past.title": "Sem eventos de música passados",
  "musicEvents.empty.past.body": "Os eventos passam para aqui quando terminam.",
  "musicEvents.empty.cancelled.title": "Sem eventos de música cancelados",
  "musicEvents.empty.cancelled.body":
    "Um evento cancelado passa para aqui e mantém a lista de pessoas.",
  "musicEvents.loadError": "Não foi possível carregar os eventos de música",
  "musicEvents.loadMore": "Mostrar mais eventos",
  "musicEvents.new.title": "Criar um evento de música",
  "musicEvents.new.lead":
    "O QueerPulse organiza e tu geres: lineup, pessoas e entrada.",
  "musicEvents.backCta": "Voltar aos eventos de música",
  "musicEvents.notFound.title": "Este evento não é organizado pelo QueerPulse",
  "musicEvents.notFound.body":
    "Aqui só abrem eventos de música organizados pelo QueerPulse. Confirma a ligação ou escolhe um da lista.",
  "musicEvents.manageLoadError":
    "Não foi possível carregar este evento de música",
  "musicEvents.lineupPicker.title": "Marcar artista do Studio",
  "musicEvents.lineupPicker.sub":
    "Só podes marcar artistas do Studio. Pesquisa pelo nome ou pelo @ artístico.",
  "musicEvents.lineupPicker.searchPlaceholder": "Pesquisar artistas do Studio",
  "musicEvents.lineupPicker.empty":
    "Nenhum artista do Studio corresponde a {query}",
  "musicEvents.lineupPicker.emptyAll":
    "Ainda não há artistas do Studio para marcar",
  "musicEvents.lineupPicker.allListed":
    "Todas as correspondências já estão no lineup",
  "musicEvents.lineupPicker.loadError":
    "Não foi possível carregar artistas do Studio",
  "musicEvents.lineupPicker.personas": "Como {names}",
  "musicEvents.cohostAdd.confirmTitle":
    "Adicionar {name} como pessoa coanfitriã?",
  "musicEvents.cohostAdd.confirmBody":
    "Passa a poder editar este evento e gerir as pessoas de imediato. Não é enviado convite.",
  "musicEvents.cohostAdd.confirmCta": "Adicionar pessoa coanfitriã",
  "musicEvents.cohostAdd.pickOther": "Escolher outra pessoa",
  "musicEvents.cohostAdd.addedToast": "{name} é agora pessoa coanfitriã",
  "musicEvents.cohostAdd.errorFrame":
    "Não foi possível adicionar {name} como pessoa coanfitriã",
  "musicEvents.cohostAdd.pickTitle": "Escolhe uma pessoa",
  "musicEvents.cohostAdd.pickSub":
    "Escolhe uma pessoa para organizar este evento com o QueerPulse. Entra logo na lista de pessoas coanfitriãs.",
  "musicEvents.house.successLead":
    "O evento de música já está publicado. Gere o lineup, a lista de pessoas e a entrada na página do evento.",
  "musicEvents.house.cohostsNote":
    "O QueerPulse é quem organiza. As pessoas coanfitriãs ajudam a gerir o evento, e o cancelamento fica com a equipa de música.",
  "musicEvents.house.formatSearchPlaceholder":
    "Noite de clube, karaoke, jam session",
  "musicEvents.house.capacityHint": "Quantas pessoas podem vir",
  "musicEvents.house.titleExample": "Noite de clube de sexta em Marvila",
  "musicEvents.header.title": "Eventos de <em>música</em>",

  "members.timeline.title": "Histórico de moderação: a favor e contra",
  "members.timeline.auditLinkCta": "Todas as entradas no registo de auditoria",

  // ── Verificação de conta que regressa (gaveta de membro) — PRD-27 ─────────
  "members.banEvasion.title": "Verificação de conta que regressa",
  "members.banEvasion.hint":
    "Pergunta se esta conta tem correspondência com uma conta que foi removida. Só corre quando pedes, e não altera nada por si.",
  "members.banEvasion.checkCta": "Verificar sinais de fuga a banimento",
  "members.banEvasion.recheckCta": "Verificar outra vez",
  "members.banEvasion.retryCta": "Tentar a verificação outra vez",
  "members.banEvasion.checking": "A verificar…",
  "members.banEvasion.clear":
    "Verificado. Nada nesta conta corresponde a uma conta que tenha sido removida.",
  "members.banEvasion.errorBody":
    "A verificação não chegou a correr, por isso nada foi verificado. Isto não é um resultado limpo. Tenta outra vez antes de tirares qualquer conclusão.",
  "members.banEvasion.note":
    "Isto é um sinal para verificar. Lê primeiro a conta removida e depois avalia este membro pelo que fez de facto aqui.",

  // ── Endereço de acesso (gaveta de membro) ────────────────────────────────
  "members.signInEmail.title": "Endereço de acesso",
  "members.signInEmail.hint":
    "O endereço com que este membro entra na conta, mostrado em parte. Revelá-lo por inteiro fica registado na auditoria com o teu nome.",
  "members.signInEmail.noneHeld":
    "A QueerPulse não guarda nenhum endereço de acesso para este membro.",
  "members.signInEmail.revealCta": "Revelar",
  "members.signInEmail.revealing": "A revelar…",
  "members.signInEmail.retryCta": "Tentar outra vez",
  "members.signInEmail.recordedNote": "Registado na auditoria com o teu nome.",
  "members.signInEmail.copyCta": "Copiar",
  "members.signInEmail.copied": "Endereço copiado.",
  "members.signInEmail.copyFailed": "Não foi possível copiar o endereço.",
  "members.signInEmail.errorBody":
    "O endereço não carregou, por isso nada foi revelado. Isto não quer dizer que não exista endereço guardado. Tenta outra vez.",

  "members.sealed.sectionTitle": "Identidade e privacidade",
  "members.sealed.title": "Nenhum nome anterior é guardado",
  "members.sealed.body":
    "A QueerPulse não guarda registo do nome anterior de ninguém. É por isso que nada aparece aqui. Nunca surge numa denúncia, nesta vista, nem para a administração. A própria pessoa decide como é conhecida.",

  "members.message.eyebrow": "A entrar em contacto",
  "members.message.title": "Mensagem para <em>{name}</em>",
  "members.message.sendAsLabel": "Enviar como",
  "members.message.sendAsSelf": "{name} (tu)",
  "members.message.sendAsSelfNameless": "Tu",
  "members.message.sendAsTeam": "Equipa de Confiança e Segurança",
  "members.message.bodyLabel": "Mensagem",
  "members.message.placeholder":
    "Escreve a {name}… um contacto de proximidade, um aviso, uma oferta de apoio.",
  "members.message.transparency":
    "As mensagens da administração são sempre identificadas como oficiais e nunca disfarçadas de mensagem entre pares. {name} pode sempre responder.",
  "members.message.sendCta": "Enviar mensagem",

  "members.restrict.eyebrow": "A limitar o acesso, com cuidado",
  "members.restrict.title": "Restringir <em>{name}</em>",
  "members.restrict.durationLabel": "Duração",
  "members.restrict.scopeLabel": "Âmbito",
  "members.restrict.reasonLabel": "Motivo",
  "members.restrict.applyCta": "Aplicar restrição",
  "members.restrict.notePlaceholder": "Uma nota para {name} (vai vê-la)…",
  "members.restrict.transparency":
    "{name} mantém acesso total ao apoio e aos recursos. Uma restrição limita as publicações. Nunca corta o acesso à ajuda.",
  "members.restrict.duration.24h": "24h",
  "members.restrict.duration.7d": "7 dias",
  "members.restrict.duration.30d": "30 dias",
  "members.restrict.duration.permanent": "Permanente",
  "members.restrict.permanentNote":
    "Permanente significa um banimento sem data de fim: {name} perde o acesso à conta até que a administração o levante. Recebe o motivo e pode recorrer.",
  "members.restrict.scope.community": "Esta comunidade",
  "members.restrict.scope.platform": "Em toda a plataforma",
  "members.restrict.reason.harassment": "Assédio repetido depois de um aviso",
  "members.restrict.reason.misgendering":
    "Ignorar o género ou usar o nome anterior",
  "members.restrict.reason.hostile": "Comportamento hostil ou abusivo",
  "members.restrict.reason.other": "Outro: explica abaixo",

  "members.status.verified": "Verificada",
  "members.status.openReports_one": "{count} denúncia em aberto",
  "members.status.openReports_other": "{count} denúncias em aberto",
  "members.flagged.status.underReview": "Em revisão",
  "members.flagged.status.frozen": "Congelada",
  "members.flagged.status.limited": "Limitada",
  "members.flagged.reportsCount_one": "{count} denúncia",
  "members.flagged.reportsCount_other": "{count} denúncias",
  "members.flagged.category.doxxing": "Denúncia de doxxing",
  "members.flagged.category.spam": "Spam",
  "members.glance.vouches": "Votos de confiança",
  "members.glance.memberFor": "Aqui há",
  "members.glance.reportsAgainst": "Denúncias recebidas",

  // ── Pessoas: strings compostas pelo adaptador DTO → view-model (D2) ───────
  // `adminMembers.adapters.ts` compõe estas strings no momento da adaptação
  // (datas sensíveis ao idioma via `Formatters`, plurais via `{count}`) em
  // vez de fixar inglês no view-model, tal como `adminCommunities.adapters.ts`.
  "members.meta.joined": "Membro desde {date}",
  "members.glance.memberFor.new": "Recente",
  "members.glance.memberFor.years_one": "{count} ano",
  "members.glance.memberFor.years_other": "{count} anos",
  "members.glance.memberFor.months_one": "{count} mês",
  "members.glance.memberFor.months_other": "{count} meses",
  "members.detail.graphNote_one":
    "{count} pessoa deu um voto de confiança a {name}. Uma rede mútua é sinal de confiança. Não a trates como uma métrica para otimizar.",
  "members.detail.graphNote_other":
    "{count} pessoas deram um voto de confiança a {name}. Uma rede mútua é sinal de confiança. Não a trates como uma métrica para otimizar.",
  "members.detail.graphNoteMutual_one":
    "{count} pessoa deu um voto de confiança a {name}, que deu um voto de confiança a {given} em troca. Uma rede mútua é sinal de confiança. Não a trates como uma métrica para otimizar.",
  "members.detail.graphNoteMutual_other":
    "{count} pessoas deram um voto de confiança a {name}, que deu um voto de confiança a {given} em troca. Uma rede mútua é sinal de confiança. Não a trates como uma métrica para otimizar.",
  "members.detail.removeBody":
    "Isto encerra a participação de {name} na comunidade, oculta o conteúdo dessa pessoa e essa pessoa é notificada com o teu motivo e o direito a recurso. Os votos de confiança que deu a outras pessoas continuam válidos. Fica registado no registo de auditoria em teu nome.",
  "members.communities.role.owner": "responsável",
  "members.communities.role.mod": "pessoa moderadora",
  "members.communities.role.coOwner": "cotitular",
  "members.contributions.kind.vouch": "Deu um voto de confiança a alguém",
  "members.contributions.kind.other": "Contribuiu para a comunidade",
  "members.timeline.action.dismiss": "Denúncia arquivada",
  "members.timeline.action.warn": "Pessoa avisada",
  "members.timeline.action.hideContent": "Conteúdo ocultado",
  "members.timeline.action.removeContent": "Conteúdo removido",
  "members.timeline.action.restrict": "Acesso restringido",
  "members.timeline.action.suspend": "Conta suspensa",
  "members.timeline.action.ban": "Conta banida",
  "members.timeline.action.shield": "Protegida de contacto indesejado",
  "members.timeline.action.escalate": "Encaminhado à equipa de segurança",
  "members.timeline.action.appealUpheld": "Recurso aceite",
  "members.timeline.action.suspensionLifted": "Suspensão levantada",
  "members.timeline.action.verified": "Identidade verificada",
  "members.timeline.action.noReports": "Sem denúncias contra esta pessoa",
  "members.timeline.action.evidenceCited": "Prova citada",
  "members.timeline.action.roleChanged": "Papel alterado",
  "members.timeline.action.staffRoleGranted": "Papel de equipa concedido",
  "members.timeline.action.staffRoleRevoked": "Papel de equipa revogado",
  "members.timeline.action.inviteAccessChanged": "Acesso a convites alterado",
  "members.timeline.note.invitesPaused": "Convites em pausa",
  "members.timeline.note.invitesResumed": "Convites reativados",
  "members.timeline.action.other": "Ação de moderação tomada",
  "members.timeline.noReportsMeta": "Um histórico limpo, até agora",
  "members.timeline.verifiedMeta": "{date} · votos de confiança confirmados",
  "members.timeline.actedByMeta": "{date} · decisão de {name}",
  "members.timeline.viewCta": "ver",

  // ── Espaços seguros (/admin/safe-spaces) ────────────────────────────────────
  "adminSafeSpaces.title": "Espaços seguros · <em>a lista verificada</em>",
  "adminSafeSpaces.header.title": "Verificar <em>espaços seguros</em>",
  "adminSafeSpaces.header.sub":
    "Marca um espaço como seguro e verificado, edita o perfil público, ou remove um que já não merece essa confiança.",
  "adminSafeSpaces.empty": "Ainda não há espaços para rever.",
  "adminSafeSpaces.loadError.title": "Os locais não carregaram",
  "adminSafeSpaces.loadError.body":
    "A falha é do nosso lado, por isso nada aparece porque nada chegou. Tenta de novo.",
  "adminSafeSpaces.status.none": "Por rever",
  "adminSafeSpaces.status.verified": "Verificado",
  "adminSafeSpaces.status.removed": "Removido",
  "adminSafeSpaces.markCta": "Marcar como espaço seguro",
  "adminSafeSpaces.unmarkCta": "Desmarcar",
  "adminSafeSpaces.viewCta": "Ver página",
  "adminSafeSpaces.editCta": "Editar espaço seguro",
  "adminSafeSpaces.toast.marked": "{name} foi marcado como espaço seguro",
  "adminSafeSpaces.toast.unmarked": "{name} foi desmarcado como espaço seguro",

  "adminSafeSpaces.modal.loadingProfile":
    "A carregar o perfil de espaço seguro atual deste espaço…",
  "adminSafeSpaces.modal.loadFailed":
    "Não foi possível carregar o perfil de espaço seguro atual deste espaço. Fecha e reabre para tentar de novo.",
  "adminSafeSpaces.modal.eyebrow": "Perfil de espaço seguro",
  "adminSafeSpaces.modal.title": "Editar {name}",
  "adminSafeSpaces.modal.statusLabel": "Estado",
  "adminSafeSpaces.modal.tierLabel": "Nível",
  "adminSafeSpaces.modal.verifierLabel": "Verificado por",
  "adminSafeSpaces.modal.reVerifiedAtLabel": "Reverificado em",
  "adminSafeSpaces.modal.subLabel": "Subtítulo",
  "adminSafeSpaces.modal.promisesLabel": "Promessas",
  "adminSafeSpaces.modal.promiseTitlePlaceholder": "Título da promessa",
  "adminSafeSpaces.modal.promiseDescPlaceholder": "Descrição da promessa",
  "adminSafeSpaces.modal.addPromiseCta": "Adicionar promessa",
  "adminSafeSpaces.modal.vouchesLabel": "Votos de confiança",
  "adminSafeSpaces.modal.vouchNamePlaceholder": "Nome",
  "adminSafeSpaces.modal.vouchBylinePlaceholder": "Assinatura",
  "adminSafeSpaces.modal.vouchTextPlaceholder": "Texto do voto de confiança",
  "adminSafeSpaces.modal.vouchWhenPlaceholder": "Quando (ex.: há 2 semanas)",
  "adminSafeSpaces.modal.addVouchCta": "Adicionar voto de confiança",
  "adminSafeSpaces.modal.removeRowAriaLabel": "Remover",
  "adminSafeSpaces.modal.reasonLabel": "Motivo da remoção",
  "adminSafeSpaces.modal.reasonHint":
    "Mostrado às pessoas que visitarem a página do espaço removido.",
  "adminSafeSpaces.modal.cancelCta": "Cancelar",
  "adminSafeSpaces.modal.saveCta": "Guardar",
  "adminSafeSpaces.modal.savingCta": "A guardar…",
  "adminSafeSpaces.modal.savedToast":
    "O perfil de espaço seguro de {name} foi guardado",

  // PRD-247 follow-up. The independent-visit bar on the DIRECT badge path
  // (`PATCH /admin/listings/:ref/safe-space`). The reviewed nomination queue
  // states the same rule in the `safety:governance.action.belowBar*` strings,
  // and the direct editor renders those rather than a second wording, so one
  // rule reads the same whichever door the moderator came through.
  //
  // `underBar.summaryNote` must keep both halves. A badge under the bar predates
  // enforcement AND a low count can mean the visits were never written up, so
  // the panel must never read as an accusation about the venue.
  "adminSafeSpaces.underBar.title": "Abaixo da barreira de visitas",
  "adminSafeSpaces.underBar.verifierIgnored":
    "A linha “Verificado por” acima é ignorada enquanto a contagem estiver curta. O emblema vai indicar publicamente a contagem real de visitas.",
  "adminSafeSpaces.underBar.queueHint":
    "Este espaço tem uma nomeação aberta na fila de revisão. Decidir por lá avisa quem o nomeou.",
  "adminSafeSpaces.underBar.reasonCount": "{count} de {min} caracteres",
  "adminSafeSpaces.underBar.reasonShort":
    "Escreve pelo menos {min} caracteres para atribuir o emblema abaixo da barreira.",
  "adminSafeSpaces.underBar.refusedTitle": "O emblema foi recusado",
  "adminSafeSpaces.underBar.refusedBody":
    "Há {count} de {required} visitas independentes registadas. Escreve o motivo acima e guarda outra vez.",
  "adminSafeSpaces.underBar.chip": "{count}/{required} visitas",
  "adminSafeSpaces.underBar.chipTitle":
    "Visitas independentes registadas, face a uma barreira de {required}.",
  "adminSafeSpaces.underBar.summary_one":
    "1 ficha verificada está abaixo da barreira de visitas.",
  "adminSafeSpaces.underBar.summary_other":
    "{count} fichas verificadas estão abaixo da barreira de visitas.",
  "adminSafeSpaces.underBar.summaryNote":
    "Estes emblemas foram atribuídos antes de a barreira passar a ser exigida, e uma contagem baixa também pode significar que as visitas nunca foram registadas. Lê isto como papelada a confirmar.",
  "adminSafeSpaces.underBar.forbiddenTitle": "Esta não é tua para dispensar",
  "adminSafeSpaces.underBar.forbiddenBody":
    "Atribuir um emblema abaixo da barreira de visitas está limitado a moderadores e administradores da plataforma. Podes na mesma atribuí-lo assim que houver {required} visitas independentes registadas, ou pedir a um moderador da plataforma que trate desta.",
  "adminSafeSpaces.markWithReasonCta": "Marcar com um motivo",
  "adminSafeSpaces.toast.visitBarRefused":
    "{name} está abaixo da barreira de visitas. Escreve o motivo no editor.",
  "adminSafeSpaces.modal.saveFailed":
    "Não foi possível guardar. Verifica a ligação e tenta outra vez.",

  // ── Fila de espaços do diretório ──────────────────────────────────────────
  // ── Supervisão de convites (/admin/invites) ──────────────────────────
  "adminInvites.title": "Supervisão de <em>convites</em>",
  "adminInvites.header.title": "Todos os <em>convites</em>",
  "adminInvites.header.sub":
    "Todo o grafo de convites com voto de confiança: quem enviou o quê, quem aceitou, e o que ainda está aberto. Filtra por estado para auditar as ligações da rede.",
  "adminInvites.empty": "Nenhum convite corresponde a este filtro ainda.",
  "adminInvites.loadError.title": "Os convites não carregaram",
  "adminInvites.loadError.body":
    "A falha é do nosso lado, por isso a lista está vazia porque nada chegou. Tenta de novo.",
  "adminInvites.emptyForInviter": "Ainda não há convites deste membro.",
  "adminInvites.filterByInviter": "Enviado por",
  "adminInvites.allInviters": "Qualquer pessoa",
  "adminInvites.filter.all": "Todos",
  "adminInvites.filter.valid": "Pendentes",
  "adminInvites.filter.used": "Aceites",
  "adminInvites.filter.expired": "Expirados",
  "adminInvites.filter.revoked": "Revogados",
  "adminInvites.status.valid": "Pendente",
  "adminInvites.status.used": "Aceite",
  "adminInvites.status.expired": "Expirado",
  "adminInvites.status.revoked": "Revogado",
  "adminInvites.row.from": "De {name}",
  "adminInvites.row.toMember": "aceite por {name}",
  "adminInvites.row.toEmail": "enviado para {email}",
  "adminInvites.row.toAnyone": "link aberto, ainda sem destinatário",
  "adminInvites.row.sent": "Enviado {date}",
  "adminInvites.row.expires": "expira {date}",
  "adminInvites.row.open": "Ver convite {code}",
  "adminInvites.loadMore": "Carregar mais",
  "adminInvites.loadingMore": "A carregar…",
  "adminInvites.drawer.label": "Convite {code}",
  "adminInvites.drawer.copyCode": "Copiar código",
  "adminInvites.drawer.copied": "Código do convite copiado",
  "adminInvites.drawer.copyFailed": "Não foi possível copiar o código",
  "adminInvites.drawer.fromLabel": "Convidado por",
  "adminInvites.drawer.recipientLabel": "Destinatário",
  "adminInvites.drawer.acceptedByLabel": "Aceite por",
  "adminInvites.drawer.recipientAnyone":
    "Link aberto, qualquer pessoa pode aceitar",
  "adminInvites.drawer.createdLabel": "Criado",
  "adminInvites.drawer.expiresLabel": "Expira",
  "adminInvites.drawer.dateTime": "{date} às {time}",
  "adminInvites.drawer.inviteMessageLabel": "Mensagem do convite",
  "adminInvites.drawer.vouchMessageLabel": "Mensagem do voto de confiança",
  "adminInvites.drawer.privateNoteLabel": "Nota privada de quem convidou",
  "adminInvites.drawer.privateNoteCaption":
    "Só quem convidou e os admins veem isto.",
  "adminInvites.quota.manageCta": "Gerir quotas de convites",
  "adminInvites.quota.modalEyebrow": "Limites de recursos",
  "adminInvites.quota.modalTitle": "Quotas de convites",
  "adminInvites.quota.searchPlaceholder": "Pesquisa pelo nome ou @utilizador",
  "adminInvites.quota.searchAria": "Pesquisar membros pelo nome ou @utilizador",
  "adminInvites.quota.summary_one":
    "Cada membro recebe {count} convite por mês, mais qualquer bónus de vantagem ou de embaixador. Um limite personalizado substitui tudo isso.",
  "adminInvites.quota.summary_other":
    "Cada membro recebe {count} convites por mês, mais qualquer bónus de vantagem ou de embaixador. Um limite personalizado substitui tudo isso.",
  "adminInvites.quota.resultsStatus_one": "{count} membro encontrado",
  "adminInvites.quota.resultsStatus_other": "{count} membros encontrados",
  "adminInvites.quota.listLabel": "Membros e os seus limites de convites",
  "adminInvites.quota.column.member": "Membro",
  "adminInvites.quota.column.thisMonth": "Este mês",
  "adminInvites.quota.column.monthlyLimit": "Limite mensal",
  "adminInvites.quota.sentTotal_one": "{count} enviado no total",
  "adminInvites.quota.sentTotal_other": "{count} enviados no total",
  "adminInvites.quota.usage": "{sent} de {limit}",
  "adminInvites.quota.limitReached": "Limite atingido",
  "adminInvites.quota.invitesPaused": "Convites pausados",
  "adminInvites.quota.limitDefault": "Predefinido · {limit}",
  "adminInvites.quota.customChip": "Personalizado",
  "adminInvites.quota.setLimitCta": "Definir limite",
  "adminInvites.quota.setLimitAria": "Definir limite de {name}",
  "adminInvites.quota.editLimitCta": "Editar limite",
  "adminInvites.quota.editLimitAria": "Editar limite de {name}",
  "adminInvites.quota.editor.label": "Limite mensal de convites de {name}",
  "adminInvites.quota.editor.unit": "convites por mês",
  "adminInvites.quota.editor.saveCta": "Guardar limite",
  "adminInvites.quota.editor.saving": "A guardar…",
  "adminInvites.quota.editor.cancelCta": "Cancelar",
  "adminInvites.quota.editor.useDefaultCta": "Usar predefinição",
  "adminInvites.quota.editor.useDefaultAria":
    "Usar predefinição no limite de {name}",
  "adminInvites.quota.editor.problem.empty":
    "Indica quantos convites {name} pode enviar por mês.",
  "adminInvites.quota.editor.problem.notWhole":
    "Usa um número inteiro, como 5.",
  "adminInvites.quota.editor.problem.negative":
    "O limite não pode ser inferior a 0. Usa 0 para impedir {name} de enviar convites.",
  "adminInvites.quota.toast.saved_one":
    "{name} pode agora enviar {count} convite por mês.",
  "adminInvites.quota.toast.saved_other":
    "{name} pode agora enviar {count} convites por mês.",
  "adminInvites.quota.toast.savedZero": "{name} já não pode enviar convites.",
  "adminInvites.quota.toast.usingDefault":
    "{name} voltou ao limite predefinido.",
  "adminInvites.quota.countAll_one": "{count} membro",
  "adminInvites.quota.countAll_other": "{count} membros",
  "adminInvites.quota.countPartial_one": "A mostrar {shown} de {count} membro",
  "adminInvites.quota.countPartial_other":
    "A mostrar {shown} de {count} membros",
  "adminInvites.quota.loadMoreCta": "Carregar mais membros",
  "adminInvites.quota.loadingMore": "A carregar mais membros…",
  "adminInvites.quota.empty.searchTitle":
    "Nenhum membro corresponde a “{query}”",
  "adminInvites.quota.empty.searchBody":
    "Confirma a ortografia ou experimenta o @utilizador.",
  "adminInvites.quota.empty.idleTitle": "Ainda ninguém enviou convites",
  "adminInvites.quota.empty.idleBody":
    "Os membros aparecem aqui quando enviam um convite ou recebem um limite personalizado. Pesquisa pelo nome para definir o limite de qualquer membro.",
  "adminInvites.quota.error.loadTitle":
    "Não foi possível carregar os limites de convites",
  "adminInvites.quota.error.loadConnection":
    "O pedido não chegou ao servidor. Verifica a tua ligação e tenta outra vez.",
  "adminInvites.quota.error.loadServer":
    "O servidor teve um erro ao carregar esta lista. Tenta outra vez daqui a pouco.",
  "adminInvites.quota.error.loadMissing":
    "Este servidor ainda não tem a lista de limites de convites. Precisa de uma atualização do backend.",
  "adminInvites.quota.error.loadMore":
    "Não foi possível carregar mais membros. {reason}",
  "adminInvites.quota.error.adminOnly":
    "Só os administradores podem gerir limites de convites. A tua conta não tem acesso de administrador.",
  "adminInvites.quota.error.memberGone":
    "A conta de {name} já não existe, por isso não há limite para alterar.",
  "adminInvites.quota.error.saveConnection":
    "O limite de {name} não foi guardado: o pedido não chegou ao servidor. Verifica a tua ligação e tenta outra vez.",
  "adminInvites.quota.error.saveServer":
    "O limite de {name} não foi guardado: o servidor teve um erro. Tenta outra vez daqui a pouco.",
  "adminInvites.quota.error.saveWithReason":
    "O limite de {name} não foi guardado: {reason}.",
  "adminInvites.revoke.cta": "Revogar este convite",
  "adminInvites.revoke.confirmTitle": "Revogar o convite {code}?",
  "adminInvites.revoke.confirmBody":
    "A ligação deixa de funcionar de imediato e {name} continua sem a vaga que gastou da quota deste mês. Quem tiver a ligação vai vê-la como revogada. Não dá para anular, mas {name} pode enviar um convite novo.",
  "adminInvites.revoke.confirmCta": "Revogar convite",
  "adminInvites.revoke.doneToast": "O convite {code} está revogado.",
  "adminInvites.revoke.movedOnToast":
    "Esse convite já foi aceite, revogado ou expirou. Reabre a lista para veres o estado atual.",
  "adminInvites.revoke.failedToast":
    "Não foi possível revogar esse convite. Tenta de novo.",
  "adminInvites.refresh.cta": "Renovar convite",
  "adminInvites.refresh.confirmTitle": "Renovar {code}?",
  "adminInvites.refresh.confirmBody":
    "A mesma ligação de {name} volta a funcionar durante 7 dias. Quem já a tiver pode usá-la para entrar.",
  "adminInvites.refresh.confirmCta": "Renovar convite",
  "adminInvites.refresh.doneToast": "{code} volta a funcionar durante 7 dias",
  "adminInvites.refresh.movedOnToast":
    "Este convite mudou enquanto o tinhas aberto. Recarrega para veres em que ponto está.",
  "adminInvites.refresh.failedToast":
    "Não foi possível renovar este convite. Tenta de novo.",
  "adminInvites.select.startCta": "Selecionar",
  "adminInvites.select.doneCta": "Concluído",
  "adminInvites.select.rowAriaLabel": "Selecionar o convite {code}",
  "adminInvites.select.selectAllCta": "Selecionar tudo",
  "adminInvites.select.clearCta": "Limpar",
  "adminInvites.select.capToast":
    "Selecionaste os primeiros {cap} convites. Cada ação abrange até {cap} de cada vez.",
  "adminInvites.bulk.ariaLabel": "Ações para os convites selecionados",
  "adminInvites.bulk.selectedCount_one": "{count} selecionado",
  "adminInvites.bulk.selectedCount_other": "{count} selecionados",
  "adminInvites.bulk.capNote": "Até {cap} convites de cada vez",
  "adminInvites.bulk.refreshCta_one": "Renovar {count} expirado",
  "adminInvites.bulk.refreshCta_other": "Renovar {count} expirados",
  "adminInvites.bulk.revokeCta_one": "Revogar {count} pendente",
  "adminInvites.bulk.revokeCta_other": "Revogar {count} pendentes",
  "adminInvites.bulk.refreshCtaNone": "Renovar expirados",
  "adminInvites.bulk.revokeCtaNone": "Revogar pendentes",
  "adminInvites.bulk.refreshConfirmTitle_one":
    "Renovar {count} convite expirado?",
  "adminInvites.bulk.refreshConfirmTitle_other":
    "Renovar {count} convites expirados?",
  "adminInvites.bulk.refreshConfirmBody_one":
    "A ligação volta a funcionar durante 7 dias com o mesmo código. Quem já a tiver pode usá-la para entrar.",
  "adminInvites.bulk.refreshConfirmBody_other":
    "Cada ligação volta a funcionar durante 7 dias com o mesmo código. Quem já tiver uma pode usá-la para entrar.",
  "adminInvites.bulk.refreshConfirmCta_one": "Renovar convite",
  "adminInvites.bulk.refreshConfirmCta_other": "Renovar {count} convites",
  "adminInvites.bulk.refreshLeftAsTheyAre_one":
    "{count} convite selecionado não expirou, por isso fica como está.",
  "adminInvites.bulk.refreshLeftAsTheyAre_other":
    "{count} convites selecionados não expiraram, por isso ficam como estão.",
  "adminInvites.bulk.revokeConfirmTitle_one":
    "Revogar {count} convite pendente?",
  "adminInvites.bulk.revokeConfirmTitle_other":
    "Revogar {count} convites pendentes?",
  "adminInvites.bulk.revokeConfirmBody_one":
    "A ligação deixa de funcionar de imediato. Não dá para anular, mas quem a enviou pode mandar um convite novo.",
  "adminInvites.bulk.revokeConfirmBody_other":
    "Cada ligação deixa de funcionar de imediato. Não dá para anular, mas cada pessoa que enviou pode mandar um convite novo.",
  "adminInvites.bulk.revokeConfirmCta_one": "Revogar convite",
  "adminInvites.bulk.revokeConfirmCta_other": "Revogar {count} convites",
  "adminInvites.bulk.revokeLeftAsTheyAre_one":
    "{count} convite selecionado não está pendente, por isso fica como está.",
  "adminInvites.bulk.revokeLeftAsTheyAre_other":
    "{count} convites selecionados não estão pendentes, por isso ficam como estão.",
  "adminInvites.bulk.refreshDoneToast_one": "{count} convite renovado",
  "adminInvites.bulk.refreshDoneToast_other": "{count} convites renovados",
  "adminInvites.bulk.revokeDoneToast_one": "{count} convite revogado",
  "adminInvites.bulk.revokeDoneToast_other": "{count} convites revogados",
  "adminInvites.bulk.refreshFailedAction":
    "Não foi possível renovar os convites selecionados",
  "adminInvites.bulk.revokeFailedAction":
    "Não foi possível revogar os convites selecionados",
  "adminInvites.bulk.skippedToast": "Ficaram como estavam: {reasons}.",
  "adminInvites.bulk.skipReason.not_found_one": "{count} já não existe",
  "adminInvites.bulk.skipReason.not_found_other": "{count} já não existem",
  "adminInvites.bulk.skipReason.accepted_one": "{count} já tinha sido aceite",
  "adminInvites.bulk.skipReason.accepted_other":
    "{count} já tinham sido aceites",
  "adminInvites.bulk.skipReason.revoked_one": "{count} já tinha sido revogado",
  "adminInvites.bulk.skipReason.revoked_other":
    "{count} já tinham sido revogados",
  "adminInvites.bulk.skipReason.expired_one": "{count} já tinha expirado",
  "adminInvites.bulk.skipReason.expired_other": "{count} já tinham expirado",
  "adminInvites.bulk.skipReason.still_valid_one": "{count} ainda estava ativo",
  "adminInvites.bulk.skipReason.still_valid_other":
    "{count} ainda estavam ativos",
  "adminInvites.refreshAll.cta_one": "Renovar {count} expirado",
  "adminInvites.refreshAll.cta_other": "Renovar os {count} expirados",
  "adminInvites.refreshAll.confirmTitle_one":
    "Renovar {count} convite expirado?",
  "adminInvites.refreshAll.confirmTitle_other":
    "Renovar {count} convites expirados?",
  "adminInvites.refreshAll.confirmBody_one":
    "A ligação volta a funcionar durante 7 dias com o mesmo código. Quem já a tiver pode usá-la para entrar.",
  "adminInvites.refreshAll.confirmBody_other":
    "Cada ligação volta a funcionar durante 7 dias com o mesmo código. Quem já tiver uma pode usá-la para entrar.",
  "adminInvites.refreshAll.confirmBodyForInviter_one":
    "O convite expirado de {name} volta a funcionar durante 7 dias com o mesmo código. Quem já tiver a ligação pode usá-la para entrar.",
  "adminInvites.refreshAll.confirmBodyForInviter_other":
    "Todos os convites expirados de {name} voltam a funcionar durante 7 dias, cada um com o mesmo código. Quem já tiver uma das ligações pode usá-la para entrar.",
  "adminInvites.refreshAll.confirmCta_one": "Renovar convite",
  "adminInvites.refreshAll.confirmCta_other": "Renovar {count} convites",
  "adminInvites.refreshAll.doneToast_one": "{count} convite renovado",
  "adminInvites.refreshAll.doneToast_other": "{count} convites renovados",
  "adminInvites.refreshAll.noneLeftToast":
    "Já não havia convites expirados para renovar.",
  "adminInvites.refreshAll.failedAction":
    "Não foi possível renovar os convites expirados",

  "adminCommissionInterests.title": "Interesse em <em>encomendas</em>",
  "adminCommissionInterests.header.title":
    "Interesse no <em>quadro de encomendas</em>",
  "adminCommissionInterests.header.sub":
    "Todos os membros que manifestaram interesse num projeto do Quadro de Encomendas: que briefing, com quem querem trabalhar e a sua nota. Filtra por categoria.",
  "adminCommissionInterests.empty":
    "Nenhum interesse corresponde a este filtro ainda.",
  "adminCommissionInterests.error":
    "Não foi possível carregar o interesse em encomendas. Tenta novamente.",
  "adminCommissionInterests.unknownMember": "Um antigo membro",
  "adminCommissionInterests.filter.all": "Todos",
  "adminCommissionInterests.row.from": "De {name}",
  "adminCommissionInterests.row.to": "a contactar {name}",
  "adminCommissionInterests.row.sent": "Enviado {date}",
  "adminCommissionInterests.loadMore": "Carregar mais",
  "adminCommissionInterests.loadingMore": "A carregar…",

  "adminChangemakerNominations.title":
    "Nomeações de <em>agentes de mudança</em>",
  "adminChangemakerNominations.header.title":
    "Quem os membros <em>propõem</em>",
  "adminChangemakerNominations.header.sub":
    "Todos os nomes que os membros nomearam para o diretório de Agentes de Mudança, dos mais recentes primeiro. Uma lista para rever.",
  "adminChangemakerNominations.empty": "Ainda não há nomeações.",
  "adminChangemakerNominations.error":
    "Não foi possível carregar as nomeações. Tenta novamente.",
  "adminChangemakerNominations.unknownMember": "Um antigo membro",
  "adminChangemakerNominations.withheldMember": "Não visível aqui",
  "adminChangemakerNominations.row.by": "Nomeado por {name}",
  "adminChangemakerNominations.row.memberLabel": "Perfil na QueerPulse",
  "adminChangemakerNominations.row.contactLabel": "Onde encontrar",
  "adminChangemakerNominations.row.sent": "Enviado {date}",
  "adminChangemakerNominations.row.reviewedBy": "Revisto por {name}",
  "adminChangemakerNominations.status.pending": "Pendente",
  "adminChangemakerNominations.status.approved": "Aprovada",
  "adminChangemakerNominations.status.dismissed": "Recusada",
  "adminChangemakerNominations.row.approveCta": "Aprovar",
  "adminChangemakerNominations.row.dismissCta": "Recusar",
  "adminChangemakerNominations.row.reviewNotePlaceholder":
    "Nota opcional para quem nomeou",
  "adminChangemakerNominations.loadMore": "Carregar mais",
  "adminChangemakerNominations.loadingMore": "A carregar…",

  "adminReadingGroupProposals.title": "Propostas de <em>grupos de leitura</em>",
  "adminReadingGroupProposals.header.title":
    "Grupos que os membros <em>querem criar</em>",
  "adminReadingGroupProposals.header.sub":
    "Todos os “Cria o teu grupo” que um membro submeteu: o livro, o porquê, o formato e o tamanho. Filtra por formato.",
  "adminReadingGroupProposals.empty":
    "Nenhuma proposta corresponde a este filtro ainda.",
  "adminReadingGroupProposals.error":
    "Não foi possível carregar as propostas. Tenta novamente.",
  "adminReadingGroupProposals.unknownMember": "Um antigo membro",
  "adminReadingGroupProposals.filter.all": "Todos",
  "adminReadingGroupProposals.format.In-person": "Presencial",
  "adminReadingGroupProposals.format.Online": "Online",
  "adminReadingGroupProposals.format.Either": "Qualquer",
  "adminReadingGroupProposals.row.by": "Proposto por {name}",
  "adminReadingGroupProposals.row.firstBook": "Primeiro livro: {book}",
  "adminReadingGroupProposals.row.maxPeople": "até {count} pessoas",
  "adminReadingGroupProposals.row.sent": "Enviado {date}",
  "adminReadingGroupProposals.status.pending": "Pendente",
  "adminReadingGroupProposals.status.approved": "Aprovada",
  "adminReadingGroupProposals.status.declined": "Recusada",
  "adminReadingGroupProposals.status.archived": "Arquivada",
  "adminReadingGroupProposals.action.approve": "Aprovar",
  "adminReadingGroupProposals.action.decline": "Recusar",
  "adminReadingGroupProposals.action.archive": "Arquivar",
  "adminReadingGroupProposals.toast.approved": "Proposta aprovada.",
  "adminReadingGroupProposals.toast.declined": "Proposta recusada.",
  "adminReadingGroupProposals.toast.archived": "Proposta arquivada.",
  "adminReadingGroupProposals.toast.error":
    "Não foi possível concluir. Tenta novamente.",
  "adminReadingGroupProposals.loadMore": "Carregar mais",
  "adminReadingGroupProposals.loadingMore": "A carregar…",

  "adminGuideFeedback.title": "Feedback dos <em>guias</em>",
  "adminGuideFeedback.header.title": "O que está realmente a <em>ajudar</em>",
  "adminGuideFeedback.header.sub":
    "Todos os guias de recursos que os membros avaliaram como úteis ou não, dos piores para os melhores.",
  "adminGuideFeedback.empty": "Ainda não há avaliações de guias.",
  "adminGuideFeedback.error":
    "Não foi possível carregar o feedback dos guias. Tenta novamente.",
  "adminGuideFeedback.loadError.title":
    "As avaliações dos guias não carregaram",
  "adminGuideFeedback.loadError.body":
    "A falha é do nosso lado. Podem existir avaliações que esta página não conseguiu ler. Tenta de novo.",
  "adminGuideFeedback.row.counts": "{helpful} úteis · {notHelpful} não úteis",

  "adminConcerns.title": "Preocupações <em>levantadas</em>",
  "adminConcerns.header.title": "O que os membros <em>estão a sinalizar</em>",
  "adminConcerns.header.sub":
    "Todas as preocupações enviadas pelo formulário de governação. Filtra por estado de triagem e marca cada uma como em análise, resolvida ou descartada.",
  "adminConcerns.empty": "Nenhuma preocupação corresponde a este filtro ainda.",
  "adminConcerns.error":
    "Não foi possível carregar as preocupações. Tenta novamente.",
  "adminConcerns.filter.all": "Todas",
  "adminConcerns.category.member": "Pessoa ou comportamento",
  "adminConcerns.category.gathering": "Evento",
  "adminConcerns.category.content": "Conteúdo ou plataforma",
  "adminConcerns.category.appeal": "Contestação de moderação",
  "adminConcerns.category.other": "Outra coisa",
  "adminConcerns.status.new": "Nova",
  "adminConcerns.status.reviewing": "Em análise",
  "adminConcerns.status.resolved": "Resolvida",
  "adminConcerns.status.dismissed": "Descartada",
  "adminConcerns.row.contact": "Contacto: {contact}",
  "adminConcerns.row.sent": "Enviada {date}",
  "adminConcerns.contact.anon": "Sem contacto deixado",
  "adminConcerns.action.reviewing": "Marcar em análise",
  "adminConcerns.action.resolved": "Resolver",
  "adminConcerns.action.dismissed": "Descartar",
  "adminConcerns.toast.reviewing": "Marcada como em análise.",
  "adminConcerns.toast.resolved": "Preocupação resolvida.",
  "adminConcerns.toast.dismissed": "Preocupação descartada.",
  "adminConcerns.toast.error": "Não foi possível concluir. Tenta novamente.",
  "adminConcerns.loadMore": "Carregar mais",
  "adminConcerns.loadingMore": "A carregar…",

  // ── ACQ-03: consola de submissões em /admin/intakes ────────────────
  "adminIntakes.title": "Tudo o que <em>nos enviaram</em>",
  "adminIntakes.header.title": "O que as pessoas <em>nos enviaram</em>",
  "adminIntakes.header.sub":
    "Cada formulário da plataforma cai numa de duas caixas: os formulários de submissão e as mensagens da página de contacto. É aqui que uma pessoa os lê.",
  "adminIntakes.header.noEmailNote":
    "A QueerPulse não envia email a partir daqui. Marcar como tratada regista que alguém da nossa equipa leu. Qualquer resposta sai da tua própria caixa de correio, para o endereço que vem na mensagem.",

  "adminIntakes.tab.waiting": "À espera",
  "adminIntakes.tab.intakes": "Formulários",
  "adminIntakes.tab.inquiries": "Mensagens",

  "adminIntakes.waiting.allClear":
    "Nada está à espera. Todas as mensagens e todas as submissões já foram vistas.",
  "adminIntakes.waiting.inquiriesHeading_one": "{count} mensagem à espera",
  "adminIntakes.waiting.inquiriesHeading_other": "{count} mensagens à espera",
  "adminIntakes.waiting.inquiriesNote":
    "Enviadas pela página de contacto. Algumas são de pessoas que não conseguiram entrar na conta ou obter um convite, por isso não tinham outro sítio para onde ir.",
  "adminIntakes.waiting.inquiriesEmpty": "Nenhuma mensagem está à espera.",
  "adminIntakes.waiting.intakesHeading_one": "{count} submissão à espera",
  "adminIntakes.waiting.intakesHeading_other": "{count} submissões à espera",
  "adminIntakes.waiting.intakesNote":
    "Candidaturas a bolsas, sugestões de correção, inscrições e tudo o que os formulários da incubadora e da cultura recolhem.",
  "adminIntakes.waiting.intakesEmpty": "Nenhuma submissão está à espera.",
  "adminIntakes.waiting.today": "Chegou hoje",
  "adminIntakes.waiting.days_one": "À espera há {count} dia",
  "adminIntakes.waiting.days_other": "À espera há {count} dias",

  "adminIntakes.filter.allKinds": "Todos os tipos",
  "adminIntakes.filter.allStatuses": "Todos os estados",
  "adminIntakes.filter.kindLabel": "Filtrar por tipo",
  "adminIntakes.filter.statusLabel": "Filtrar por estado",
  "adminIntakes.inquiryWaitingNote_one": "{count} mensagem ainda à espera.",
  "adminIntakes.inquiryWaitingNote_other": "{count} mensagens ainda à espera.",

  "adminIntakes.empty": "Nenhuma submissão corresponde a estes filtros.",
  "adminIntakes.error":
    "Não foi possível carregar as submissões. Tenta novamente.",
  "adminIntakes.inquiryEmpty": "Nenhuma mensagem corresponde a estes filtros.",
  "adminIntakes.inquiryError":
    "Não foi possível carregar as mensagens. Tenta novamente.",
  "adminIntakes.loadMore": "Carregar mais",
  "adminIntakes.loadingMore": "A carregar…",

  "adminIntakes.kind.grant": "Candidatura a microbolsa",
  "adminIntakes.kind.suggest_edit": "Sugestão de correção",
  "adminIntakes.kind.sober_host": "Oferta para evento sem álcool",
  "adminIntakes.kind.panel_signup": "Inscrição no painel de bolsas",
  "adminIntakes.kind.incubator_cohort": "Candidatura à incubadora",
  "adminIntakes.kind.incubator_mentor": "Oferta para mentoria",
  // PRD-249. Quem é nomeado numa recomendação a pedir para responder.
  "adminIntakes.kind.landlord_reply_request": "Direito de resposta do senhorio",
  "adminIntakes.kind.incubator_session": "Pedido de sessão de mentoria",
  "adminIntakes.kind.culture_suggest_pick": "Sugestão para o clube de leitura",
  "adminIntakes.kind.culture_post_project": "Projeto no mural de encomendas",
  "adminIntakes.kind.culture_submit_work": "Submissão para a montra",
  "adminIntakes.kind.culture_submit_playlist": "Submissão de playlist",
  "adminIntakes.kind.governance_concern": "Preocupação de governação",

  "adminIntakes.status.new": "À espera",
  "adminIntakes.status.reviewed": "Lida",
  "adminIntakes.status.reviewing": "Em análise",
  "adminIntakes.status.resolved": "Resolvida",
  "adminIntakes.status.dismissed": "Descartada",

  "adminIntakes.inquiryKind.contact": "Contacto",
  "adminIntakes.inquiryKind.partner": "Parceria",
  "adminIntakes.inquiryKind.listing_correction": "Correção de anúncio",
  "adminIntakes.inquiryStatus.new": "À espera",
  "adminIntakes.inquiryStatus.handled": "Tratada",

  "adminIntakes.row.fromMember": "De",
  "adminIntakes.row.contactEmail": "Contacta em {email}",
  "adminIntakes.row.contactName": "Deixou o nome: {name}",
  "adminIntakes.row.noContact": "Não ficou nenhuma forma de contacto.",
  "adminIntakes.row.org": "Organização: {org}",
  "adminIntakes.row.arrived": "Chegou a {date}",
  "adminIntakes.row.reviewedBy": "Lida a {date} por {name}",
  "adminIntakes.row.reviewedNoOne":
    "Lida a {date}. Não ficou registado quem a leu.",
  "adminIntakes.row.handledBy": "Tratada a {date} por {name}",
  "adminIntakes.row.handledNoOne":
    "Tratada a {date}. Não ficou registado quem a tratou.",
  "adminIntakes.row.priority": "Segurança: ler primeiro",
  "adminIntakes.row.listingLabel": "Anúncio:",
  "adminIntakes.row.listingLink": "{name} ({ref})",
  "adminIntakes.row.listingGone": "Anúncio {ref}, que já não está no diretório",

  "adminIntakes.confidential.body":
    "Chegou uma preocupação de governação. O conteúdo fica na página de preocupações, onde pode ser tratado por inteiro.",
  "adminIntakes.confidential.openCta": "Abrir em Preocupações",

  "adminIntakes.action.reviewed": "Marcar como lida",
  "adminIntakes.action.markHandled": "Marcar como tratada",
  "adminIntakes.action.reopen": "Reabrir",

  "adminIntakes.toast.reviewed": "Marcada como lida.",
  "adminIntakes.toast.handled": "Marcada como tratada.",
  "adminIntakes.toast.reopened": "Voltou para à espera.",
  "adminIntakes.toast.error": "Não foi possível concluir. Tenta novamente.",

  "adminIntakes.payload.empty":
    "Esta submissão chegou sem nenhum campo preenchido.",
  "adminIntakes.field.about": "Sobre o trabalho",
  // PRD-249, o conteúdo do pedido de direito de resposta.
  "adminIntakes.field.contact": "Como contactar",
  "adminIntakes.field.landlordSlug": "Entrada do senhorio",
  "adminIntakes.field.recommendationId": "Recomendação",
  "adminIntakes.field.reply": "O que quer publicado",
  "adminIntakes.field.applicantName": "Quem se candidata",
  "adminIntakes.field.author": "Autoria",
  "adminIntakes.field.budgetItems": "Linhas do orçamento",
  "adminIntakes.field.budgetTotal": "Total do orçamento",
  "adminIntakes.field.change": "Alteração sugerida",
  "adminIntakes.field.context": "Página",
  "adminIntakes.field.description": "Descrição",
  "adminIntakes.field.detail": "Detalhes",
  "adminIntakes.field.email": "Email",
  "adminIntakes.field.expertise": "Área",
  "adminIntakes.field.format": "Formato",
  "adminIntakes.field.link": "Ligação",
  "adminIntakes.field.lookingFor": "Procura",
  "adminIntakes.field.medium": "Meio",
  "adminIntakes.field.mentorName": "Quem dá mentoria",
  "adminIntakes.field.mentorRole": "Área da mentoria",
  "adminIntakes.field.message": "Mensagem",
  "adminIntakes.field.mode": "Oferece",
  "adminIntakes.field.name": "Nome",
  "adminIntakes.field.note": "Nota",
  "adminIntakes.field.pitch": "Proposta",
  "adminIntakes.field.projectName": "Projeto",
  "adminIntakes.field.projectSummary": "O que é",
  "adminIntakes.field.term": "Entrada",
  "adminIntakes.field.title": "Título",
  "adminIntakes.field.vibes": "Ambiente",
  "adminIntakes.field.when": "Disponibilidade",
  "adminIntakes.field.why": "Porquê",

  "adminMagazineSubmissions.title": "Propostas de <em>histórias</em>",
  "adminMagazineSubmissions.header.title": "Propostas dos <em>leitores</em>",
  "adminMagazineSubmissions.header.sub":
    "Todas as propostas de histórias que os leitores enviaram à revista: o título provisório, o formato, a proposta e o estado. Filtra por estado.",
  "adminMagazineSubmissions.empty":
    "Nenhuma proposta corresponde a este filtro ainda.",
  "adminMagazineSubmissions.error":
    "Não foi possível carregar as propostas. Tenta novamente.",
  "adminMagazineSubmissions.unknownMember": "Um antigo membro",
  "adminMagazineSubmissions.filter.all": "Todas",
  "adminMagazineSubmissions.filter.submitted": "Submetidas",
  "adminMagazineSubmissions.filter.in_review": "Em análise",
  "adminMagazineSubmissions.filter.accepted": "Aceites",
  "adminMagazineSubmissions.filter.rejected": "Recusadas",
  "adminMagazineSubmissions.filter.published": "Publicadas",
  "adminMagazineSubmissions.filter.draft": "Rascunho",
  "adminMagazineSubmissions.status.submitted": "Submetida",
  "adminMagazineSubmissions.status.in_review": "Em análise",
  "adminMagazineSubmissions.status.accepted": "Aceite",
  "adminMagazineSubmissions.status.rejected": "Recusada",
  "adminMagazineSubmissions.status.published": "Publicada",
  "adminMagazineSubmissions.status.draft": "Rascunho",
  "adminMagazineSubmissions.status.commissioned": "Encomendada",
  "adminMagazineSubmissions.row.by": "De {name}",
  "adminMagazineSubmissions.row.sent": "Enviado {date}",
  "adminMagazineSubmissions.row.decided": "Decidido {date}",
  "adminMagazineSubmissions.row.readPiece": "Ler o texto completo",
  "adminMagazineSubmissions.row.coverAlt": "Capa enviada com {title}",
  "adminMagazineSubmissions.row.reply": "Resposta enviada: {note}",
  "adminMagazineSubmissions.row.replyLabel": "Resposta a quem escreveu",
  "adminMagazineSubmissions.row.replyPlaceholder":
    "Resposta opcional a quem escreveu",
  // PRD-124: aceitar uma história de quem lê cria agora a peça na redação e
  // arquiva o texto da pessoa como rascunho do artigo, por isso uma linha
  // aceite liga diretamente ao registo onde a edição acontece. O par abaixo só
  // aparece numa linha já decidida como aceite cujo `acceptedPieceId` continua
  // nulo (decidida antes desta build): reenviar a mesma decisão termina o
  // trabalho sem mexer na nota de resposta, em quem decidiu, na data da
  // decisão, nem voltar a notificar a pessoa.
  "adminMagazineSubmissions.row.openDeskPiece": "Abrir a peça na redação",
  "adminMagazineSubmissions.row.acceptNotOnDesk":
    "Esta história foi aceite antes de uma aceitação criar uma peça na redação, por isso ainda não há nada que um editor possa abrir.",
  "adminMagazineSubmissions.row.createDeskPieceCta": "Criar a peça na redação",
  "adminMagazineSubmissions.row.declineCta": "Recusar",
  "adminMagazineSubmissions.row.acceptCta": "Aceitar",
  "adminMagazineSubmissions.row.commissionCta": "Encomendar",
  // O único caminho de volta depois de uma recusa. Só aparece numa linha
  // recusada, em último e sem destaque, porque é uma correção e não parte da
  // passagem diária pela fila.
  "adminMagazineSubmissions.reopen.cta": "Reabrir",
  "adminMagazineSubmissions.reopen.confirmTitle": "Reabrir “{title}”?",
  "adminMagazineSubmissions.reopen.confirmBody":
    "A recusa e a resposta que {name} recebeu são apagadas, e o texto volta para a fila. Avisamos {name} de que foi reaberto.",
  "adminMagazineSubmissions.reopen.confirmCta": "Reabrir submissão",
  "adminMagazineSubmissions.reopen.doneToast": "“{title}” voltou para a fila.",
  "adminMagazineSubmissions.reopen.failedToast":
    "Não foi possível reabrir esta submissão. Recarrega a fila e tenta outra vez.",
  // Fica na linha depois disso: reabrir limpa a decisão que desfaz, por isso
  // sem esta frase o texto voltaria à fila como se ninguém tivesse decidido
  // nada.
  "adminMagazineSubmissions.row.reopened": "Reaberto {date}",
  "adminMagazineSubmissions.row.reopenedBy": "Reaberto {date} por {name}",
  "adminMagazineSubmissions.row.reopenedTimes_one": "(1 vez no total)",
  "adminMagazineSubmissions.row.reopenedTimes_other":
    "({count} vezes no total)",
  "adminMagazineSubmissions.loadMore": "Carregar mais",
  "adminMagazineSubmissions.loadingMore": "A carregar…",

  "adminWriterApplications.title": "Candidaturas a <em>escritor</em>",
  "adminWriterApplications.header.title": "Candidaturas a <em>escritor</em>",
  "adminWriterApplications.header.sub":
    "Membros a candidatarem-se a escrever para a revista, com a sua proposta e amostra de escrita.",
  "adminWriterApplications.filter.all": "Todas",
  "adminWriterApplications.filter.pending": "Pendentes",
  "adminWriterApplications.filter.approved": "Aprovadas",
  "adminWriterApplications.filter.declined": "Recusadas",
  "adminWriterApplications.status.pending": "Pendente",
  "adminWriterApplications.status.approved": "Aprovada",
  "adminWriterApplications.status.declined": "Recusada",
  "adminWriterApplications.row.sampleLink": "Amostra ligada",
  "adminWriterApplications.row.approveCta": "Aprovar",
  "adminWriterApplications.row.declineCta": "Recusar",
  // Dá um nome acessível real ao campo da nota de avaliação, tal como o
  // `adminMagazineSubmissions.row.replyLabel` acompanha o seu placeholder.
  "adminWriterApplications.row.reviewNoteLabel": "Nota para o candidato",
  "adminWriterApplications.row.reviewNotePlaceholder":
    "Nota opcional para o candidato",
  "adminWriterApplications.unknownMember": "Um membro",
  "adminWriterApplications.error": "Não foi possível carregar as candidaturas.",
  "adminWriterApplications.empty": "Ainda não há candidaturas.",
  "adminWriterApplications.loadMore": "Carregar mais",
  "adminWriterApplications.loadingMore": "A carregar…",

  "adminListings.title": "Espaços do <em>diretório</em>",
  "adminListings.header.title": "Rever <em>submissões</em>",
  "adminListings.header.sub":
    "Todos os espaços que alguém adicionou ao diretório. Avança um espaço quando estiver pronto, ou devolve-o com uma pergunta rápida.",
  "adminListings.emptyQueue.title": "Já estás em <em>dia</em>",
  "adminListings.emptyQueue.body":
    "Todas as submissões já têm o seu lugar. Não há nada à tua espera agora. Novas listagens aparecem aqui assim que alguém as adicionar.",
  "adminListings.unknownSubmitter": "Membro desconhecido",
  "adminListings.row.submittedAgo": "Enviado {time}",
  "adminListings.row.addedAgo": "Adicionado {time}",
  "adminListings.suggestedBy": "Sugerido por {name}",
  "adminListings.provenance.ownedBy": "Pertence a {name}",
  "adminListings.provenance.addedByStaff": "Adicionado por {name} (equipa)",
  "adminListings.provenance.noOwnerYet": "Ainda sem proprietário",
  "adminListings.filter.all": "Todos",
  "adminListings.filter.review": "Em revisão",
  "adminListings.filter.question": "Pergunta rápida",
  "adminListings.filter.live": "Publicado",
  "adminListings.filter.ariaLabel": "Filtrar por estado",
  "adminListings.toolbar.ariaLabel": "Filtros de listagens",
  "adminListings.search.placeholder": "Pesquisar por nome, autor ou ref…",
  "adminListings.search.ariaLabel": "Pesquisar listagens",
  "adminListings.sort.label": "Ordenar",
  "adminListings.sort.newest": "Mais recentes",
  "adminListings.sort.oldest": "Mais antigas",
  "adminListings.sort.name": "Nome",
  "adminListings.view.ariaLabel": "Mudar de vista",
  "adminListings.status.review": "Em revisão",
  "adminListings.status.question": "Pergunta rápida",
  "adminListings.status.live": "Publicado",
  "adminListings.advance.question": "Fazer uma pergunta",
  "adminListings.advance.live": "Publicar",
  "adminListings.sendBackCta": "Voltar a revisão",
  "adminListings.toast.moved": "{name} movido para {status}.",
  "adminListings.toast.moveFailed": "Não foi possível mover {name}",
  "adminListings.viewCta": "Ver e pré-visualizar",
  "adminListings.viewLiveCta": "Ver página",
  "adminListings.preview.sub":
    "Exatamente como esta página ficará quando estiver publicada no diretório.",
  "adminListings.preview.editCta": "Editar espaço",
  "adminListings.ask.eyebrow": "Fazer uma pergunta",
  "adminListings.ask.title": "Perguntar sobre {name}",
  "adminListings.ask.sub": "Vamos enviar isto a {name} como mensagem.",
  "adminListings.ask.label": "A tua pergunta",
  "adminListings.ask.helper":
    "Sê caloroso/a e específico/a. A pessoa recebe como mensagem direta e pode responder ali mesmo.",
  "adminListings.ask.subSuggestion":
    "Vamos enviar isto a {name} como notificação.",
  "adminListings.ask.helperSuggestion":
    "Sê caloroso/a e específico/a. A pessoa recebe como notificação e pode responder pelo formulário de contacto.",
  "adminListings.ask.placeholder":
    "Olá! Antes de publicarmos, podias confirmar…",
  "adminListings.ask.send": "Enviar pergunta",
  "adminListings.ask.cancel": "Cancelar",
  "adminListings.ask.sent": "A tua pergunta está a caminho de {name}.",
  "adminListings.ask.action": "enviar a tua pergunta",
  "adminListings.ask.noSubmitter":
    "Esta página não tem nenhum membro associado. Não há a quem enviar a pergunta.",
  "adminListings.view.queue": "Submissões",
  "adminListings.view.editSuggestions": "Sugestões de edição",
  "adminListings.view.claims": "Reivindicações",
  "adminListings.view.drafts": "Rascunhos por acabar",
  "adminListings.view.partners": "Parceiros",
  "adminListings.remove.cta": "Eliminar",
  "adminListings.actions.moreAriaLabel": "Mais ações para {name}",
  "adminListings.remove.toast.removed": "Anúncio eliminado: {name}.",
  "adminListings.loadMoreCta": "Carregar mais",
  "adminListings.selectAll.ariaLabel": "Selecionar todas as listagens visíveis",
  "adminListings.selectAll.label": "Selecionar todos os visíveis",
  "adminListings.columns.listing": "Espaço",
  "adminListings.columns.submitter": "Submetido por",
  "adminListings.columns.status": "Estado",
  "adminListings.columns.actions": "Ações",
  "adminListings.row.openAriaLabel": "Abrir {name}",
  "adminListings.row.editCta": "Editar",
  "adminListings.row.editAriaLabel": "Editar {name}",
  "adminListings.noMatch.title": "Nenhum espaço corresponde a “{query}”",
  "adminListings.noMatch.body":
    "Experimenta o nome do espaço, o autor, ou uma referência como QPL-2026-0008.",
  "adminListings.emptyTab.title": "Nada em “{status}” de momento",
  "adminListings.emptyTab.body":
    "Os espaços aparecem aqui à medida que os avanças na revisão.",
  "adminListings.selectRow.ariaLabel": "Selecionar {name}",
  "adminListings.bulk.ariaLabel": "Ações em massa",
  "adminListings.bulk.selectedCount_one": "{count} selecionada",
  "adminListings.bulk.selectedCount_other": "{count} selecionadas",
  "adminListings.bulk.publishCta": "Publicar",
  "adminListings.bulk.sendBackCta": "Voltar a revisão",
  "adminListings.bulk.publishCountCta_one": "Publicar {count}",
  "adminListings.bulk.publishCountCta_other": "Publicar {count}",
  "adminListings.bulk.sendBackCountCta_one": "Devolver {count} a revisão",
  "adminListings.bulk.sendBackCountCta_other": "Devolver {count} a revisão",
  "adminListings.bulk.publishDisabledReason":
    "Todas as listagens selecionadas já estão publicadas",
  "adminListings.bulk.sendBackDisabledReason":
    "Todas as listagens selecionadas já estão em revisão",
  "adminListings.bulk.removeCta": "Eliminar",
  "adminListings.bulk.clearCta": "Limpar",
  "adminListings.bulk.capNote": "Seleção limitada a {cap} listagens",
  "adminListings.bulk.toast.success_one": "{count} listagem atualizada.",
  "adminListings.bulk.toast.success_other": "{count} listagens atualizadas.",
  "adminListings.bulk.toast.partial":
    "{updated} atualizadas, {failed} não foram.",
  "adminListings.bulk.action.publish":
    "Não foi possível publicar as listagens selecionadas",
  "adminListings.bulk.action.sendBack":
    "Não foi possível devolver as listagens selecionadas a revisão",
  "adminListings.bulk.action.remove":
    "Não foi possível remover as listagens selecionadas",
  "adminListings.bulk.confirmRemove.title_one": "Remover {count} listagem?",
  "adminListings.bulk.confirmRemove.title_other": "Remover {count} listagens?",
  "adminListings.bulk.confirmRemove.body_one":
    "Isto elimina permanentemente a listagem selecionada e não pode ser desfeito. Quem submeteu não será notificado.",
  "adminListings.bulk.confirmRemove.body_other":
    "Isto elimina permanentemente as {count} listagens selecionadas e não pode ser desfeito. Quem submeteu não será notificado.",
  "adminListings.bulk.confirmRemove.reasonLabel": "Motivo (opcional)",
  "adminListings.bulk.confirmRemove.reasonPlaceholder":
    "Adiciona uma nota para o registo…",
  "adminListings.bulk.confirmRemove.confirmCta": "Remover listagens",
  "adminListings.bulk.confirmPublish.title_one": "Publicar {count} listagem?",
  "adminListings.bulk.confirmPublish.title_other":
    "Publicar {count} listagens?",
  "adminListings.bulk.confirmPublish.body_one":
    "A listagem selecionada aparece de imediato no diretório, à vista dos membros. Podes devolvê-la a revisão mais tarde.",
  "adminListings.bulk.confirmPublish.body_other":
    "Estas {count} listagens aparecem de imediato no diretório, à vista dos membros. Podes devolvê-las a revisão mais tarde.",
  "adminListings.bulk.confirmPublish.confirmCta": "Publicar",
  "adminListings.sendBack.confirm.title": "Devolver {name} a revisão?",
  "adminListings.sendBack.confirm.body":
    "{name} volta para a fila de revisão. Adiciona uma nota rápida se ajudar na próxima passagem.",
  "adminListings.sendBack.confirm.reasonLabel": "Motivo (opcional)",
  "adminListings.sendBack.confirm.reasonPlaceholder":
    "O que precisa de outro olhar…",
  "adminListings.sendBack.confirm.confirmCta": "Devolver a revisão",
  "adminListings.publish.confirm.title": "Publicar {name}?",
  "adminListings.publish.confirm.body":
    "{name} aparece de imediato no diretório, à vista dos membros. Podes devolver a listagem a revisão mais tarde, no menu dela.",
  "adminListings.publish.confirm.confirmCta": "Publicar",
  // ── Histórico da gaveta + fio de perguntas e respostas ────────────────────────
  "adminListings.history.eventsHeading": "Histórico de moderação",
  "adminListings.history.questionsHeading": "Perguntas",
  "adminListings.history.error":
    "Não foi possível carregar o histórico desta listagem.",
  "adminListings.history.emptyEvents": "Ainda sem ações de moderação.",
  "adminListings.history.emptyQuestions": "Ainda sem perguntas.",
  "adminListings.history.unknownActor": "Um moderador",
  "adminListings.history.event.statusChanged":
    "{actor} moveu isto de {from} para {to}.",
  "adminListings.history.event.bulkStatus":
    "{actor} moveu isto de {from} para {to} (ação em massa).",
  "adminListings.history.event.removed": "{actor} removeu esta listagem.",
  "adminListings.history.event.questionAsked": "{actor} fez uma pergunta.",
  "adminListings.history.event.answered": "{actor} respondeu a uma pergunta.",
  "adminListings.history.event.ownershipTransferred":
    "{actor} aprovou uma transferência de propriedade.",
  "adminListings.history.event.ownerEdited":
    "{actor} editou a listagem publicada.",
  "adminListings.history.event.staffEdited":
    "{actor} editou a listagem em nome da QueerPulse.",
  "adminListings.history.event.coManagerAdded":
    "{actor} juntou-se à equipa de cogestão.",
  "adminListings.history.event.coManagerRemoved":
    "{actor} terminou um lugar na equipa de cogestão.",
  "adminListings.history.event.staffCreated":
    "{actor} criou esta listagem em nome do negócio.",
  "adminListings.history.event.suggestionApplied":
    "{actor} aplicou uma correção sugerida.",
  "adminListings.history.event.directoryPaused":
    "{actor} pausou a listagem no diretório.",
  "adminListings.history.event.directoryResumed":
    "{actor} voltou a mostrar a listagem no diretório.",
  "adminListings.history.askedBy": "Perguntado por {actor}",
  "adminListings.history.awaitingReply": "A aguardar resposta",

  // ── Ficheiros enviados (consola de media do admin) ───────────────────────
  "media.title": "Ficheiros <em>enviados</em>",
  "media.header.title": "Ficheiros <em>enviados</em>",
  "media.header.sub":
    "Todos os objetos guardados no bucket de uploads da plataforma, com dono e detalhes de armazenamento por ficheiro para revisão de segurança.",
  "media.kindFilterLabel": "Tipo de upload",
  "media.kinds.all": "Tudo",
  "media.kinds.avatars": "Avatares",
  "media.kinds.member-avatars": "Avatares de pessoas",
  "media.kinds.work": "Imagens de trabalho",
  "media.kinds.story-covers": "Capas de história",
  "media.kinds.persona-covers": "Banners de persona",
  "media.kinds.gathering-photos": "Fotos de eventos",
  "media.kinds.group-avatars": "Avatares de grupo",
  "media.kinds.listing-photos": "Fotos de estabelecimentos",
  "media.kinds.listing-covers": "Capas de estabelecimentos",
  "media.kinds.listing-menus": "Menus de estabelecimentos",
  "media.kinds.community-covers": "Banners de comunidades",
  "media.kinds.community-avatars": "Logótipos de comunidades",
  "media.kinds.event-covers": "Capas de eventos",
  "media.kinds.forum-photos": "Fotos do fórum",
  "media.kinds.persona": "Imagens de persona",
  "media.kinds.stickers": "Stickers",
  "media.usage.filterAriaLabel": "Filtrar por ficheiros ainda em uso",
  "media.usage.all": "Tudo",
  "media.usage.inUse": "Em uso",
  "media.usage.unused": "Sem uso",
  "media.usage.scanning_one":
    "Nada corresponde no primeiro ficheiro. A carregar mais do bucket…",
  "media.usage.scanning_other":
    "Nada corresponde nos primeiros {count} ficheiros. A carregar mais do bucket…",
  "media.usage.scannedNote_one":
    "Verificado um ficheiro até agora. Vê mais para continuar a procurar.",
  "media.usage.scannedNote_other":
    "Verificados {count} ficheiros até agora. Vê mais para continuar a procurar.",
  "media.usage.noMatchYet": "Sem correspondência por agora",
  "media.usage.empty.unused.title": "Nada sem uso aqui",
  "media.usage.empty.unused.body":
    "Todos os ficheiros desta vista continuam referenciados algures.",
  "media.usage.empty.in-use.title": "Nada em uso aqui",
  "media.usage.empty.in-use.body":
    "Nenhum ficheiro desta vista está referenciado em lado nenhum.",
  "media.unowned": "Sem dono",
  "media.openAriaLabel": "Inspecionar {key}",
  "media.uploaderFilterAriaLabel":
    "{name}. Mostrar apenas os ficheiros desta pessoa.",
  "media.unknown": "Desconhecido",
  "media.loadMore": "Ver mais",
  "media.openFile": "Abrir URL do ficheiro",
  "media.copyPresigned": "Copiar URL assinado",
  "media.copyKey": "Copiar chave",
  "media.copiedPresigned": "URL assinado copiado",
  "media.copiedKey": "Chave copiada",
  "media.inspectRealType": "Inspecionar tipo real",
  "media.spoofWarning": "não corresponde à extensão",
  "media.deleteFile": "Eliminar ficheiro",
  "media.delete.eyebrow": "Eliminar ficheiro",
  "media.delete.confirmTitle": "Eliminar este ficheiro definitivamente?",
  "media.delete.confirmBody":
    "Isto remove o ficheiro do armazenamento de forma permanente. Se um perfil, anúncio ou publicação ainda apontar para ele, deixa de carregar aí. Não é possível anular.",
  "media.delete.confirmBodyInUse_one":
    "Este ficheiro ainda está referenciado num local, listado abaixo. Se o eliminares agora, deixa de carregar nesse local. Não é possível anular.",
  "media.delete.confirmBodyInUse_other":
    "Este ficheiro ainda está referenciado em {count} locais, listados abaixo. Se o eliminares agora, deixa de carregar em todos eles. Não é possível anular.",
  "media.delete.confirm": "Eliminar ficheiro",
  "media.delete.pending": "A eliminar…",
  "media.delete.success": "Ficheiro eliminado",
  "media.field.key": "Chave de armazenamento",
  "media.field.uploader": "Quem enviou",
  "media.field.declaredType": "Tipo declarado (pela extensão)",
  "media.field.realType": "Tipo real guardado",
  "media.drawer.ariaLabel": "Detalhes do objeto",
  "media.empty.title": "Sem objetos",
  "media.empty.body": "Ainda não há nada guardado neste tipo.",
  "media.demo.title": "Disponível apenas no modo ao vivo",
  "media.demo.body":
    "Os ficheiros enviados vêm do bucket de armazenamento ao vivo, por isso não há nada para mostrar no modo de demonstração.",
  "media.filterByUploader.searchPlaceholder": "Filtrar por quem enviou…",
  "media.filterByUploader.searchAriaLabel":
    "Procurar membros para filtrar os envios",
  "media.filterByUploader.noResults": "Nenhum membro corresponde a “{search}”.",
  "media.filterByUploader.activePill": "A filtrar por <strong>{name}</strong>",
  "media.filterByUploader.clearAria": "Limpar filtro de quem enviou",
  "media.filterByUploader.showAll": "Tudo deste membro",
  "media.filterByUploader.emptyForUser":
    "{name} não enviou nada para o bucket.",
  "media.references.inUseBadge": "Em uso ({count})",
  "media.references.orphanBadge": "Sem referências",
  "media.references.heading": "Referenciado em",
  "media.references.empty": "Nenhuma referência encontrada. Seguro eliminar.",
  "media.references.unverified":
    "Por verificar. Algumas verificações de referência não correram, por isso isto pode ainda estar em uso. Recarrega antes de eliminar.",
  "media.references.degradedBanner":
    "Algumas verificações de referência não correram, por isso um “Sem referências” vazio fica por verificar nesta página. Recarrega antes de tratar qualquer ficheiro como órfão.",

  // ── Sugestões de edição ──────────────────────────────────────────────────────
  "editSuggestions.empty": "Sem correções neste filtro, por agora.",
  "editSuggestions.pendingCount_one": "{count} sugestão à espera",
  "editSuggestions.pendingCount_other": "{count} sugestões à espera",
  "editSuggestions.pendingCountAtLeast":
    "Pelo menos {count} sugestões à espera",
  "editSuggestions.loadError.title": "As correções não carregaram",
  "editSuggestions.loadError.body":
    "A falha é do nosso lado, por isso nada aparece porque nada chegou. Pode haver pessoas à espera de uma correção. Tenta de novo.",
  "editSuggestions.field.hours": "Horário",
  "editSuggestions.field.address": "Morada",
  "editSuggestions.field.phone": "Número de telefone",
  "editSuggestions.field.website": "Site",
  "editSuggestions.field.description": "Descrição",
  "editSuggestions.field.attributes": "Detalhes e comodidades",
  "editSuggestions.field.other": "Outra coisa",
  "editSuggestions.filter.pending": "Pendentes",
  "editSuggestions.filter.accepted": "Aceites",
  "editSuggestions.filter.dismissed": "Descartadas",
  "editSuggestions.filter.all": "Todas",
  "editSuggestions.status.pending": "Pendente",
  "editSuggestions.status.accepted": "Aceite",
  "editSuggestions.status.dismissed": "Descartada",
  "editSuggestions.acceptCta": "Aceitar",
  "editSuggestions.dismissCta": "Descartar",
  "editSuggestions.submittedBy": "Sugerido por {name}",
  "editSuggestions.unknownSubmitter": "um membro desconhecido",
  "editSuggestions.toast.accepted": "Correção de {name} aceite.",
  "editSuggestions.toast.dismissed": "Correção de {name} descartada.",
  "editSuggestions.toast.failed": "Essa decisão não ficou guardada",
  "editSuggestions.refusal.selfReview":
    "Foste tu que sugeriste esta correção, por isso tem de ser outra pessoa da equipa a decidi-la.",
  "editSuggestions.refusal.ownListing":
    "Geres esta listagem, por isso tem de ser outra pessoa da equipa a decidir as correções.",
  "editSuggestions.refusal.alreadyDecided":
    "Esta sugestão já foi decidida. Atualiza a fila.",
  "editSuggestions.refusal.overrideNeedsAdmin":
    "Só um admin pode escrever um valor de substituição. Aceita a sugestão tal como está ou pede a um admin.",
  "editSuggestions.override.label": "O teu valor de substituição (opcional)",
  "editSuggestions.override.helper":
    "Deixa vazio para guardar a sugestão tal como foi enviada.",

  // ── Moderação ──────────────────────────────────────────────────────────────
  "moderation.title": "Moderação · <em>triagem</em>",
  "moderation.header.eyebrow": "Fila de moderação",
  // Título derivado do número real de denúncias em aberto (`q.counts.open`),
  // como o cabeçalho do painel — nunca um número fixo.
  "moderation.header.title_one": "Uma precisa de ti <em>primeiro</em>.",
  "moderation.header.title_other": "{count} precisam de ti <em>primeiro</em>.",
  "moderation.header.titleClear": "Ninguém à <em>espera</em>.",
  "moderation.header.sub":
    "Ordenadas por quem está mais em risco, seja qual for a hora de chegada. Outing e doxxing sobem ao topo com prazo de 1 hora. Cada ação regista um motivo que a pessoa vai ler.",
  "moderation.tabs.open": "Em aberto",
  "moderation.tabs.appeals": "Recursos",
  "moderation.tabs.resolved": "Resolvidas",
  "moderation.filters.all": "Todas as gravidades",
  "moderation.filters.emergencies": "Emergências",
  "moderation.filters.mine": "Atribuídas a mim",
  "moderation.filterAriaLabel": "Filtrar denúncias",
  "moderation.subjectFilter.label": "Filtrado para @{subjectId}",
  "moderation.subjectFilter.clearAriaLabel": "Limpar filtro",

  "moderation.selectReportAriaLabel": "Selecionar denúncia: {title}",
  "moderation.reportedByLabel": "Denunciado por",
  "moderation.aboutLabel": "Sobre",
  "moderation.bulk.ariaLabel": "Ações em lote",
  "moderation.bulk.selectedCount_one": "{count} selecionada",
  "moderation.bulk.selectedCount_other": "{count} selecionadas",
  "moderation.bulk.dismissCta": "Rejeitar",
  "moderation.bulk.spamCta": "Remover como spam",
  "moderation.bulk.escalateCta": "Escalar",
  "moderation.bulk.warnCta": "Advertir",
  "moderation.bulk.suspendCta": "Suspender…",
  "moderation.bulk.banCta": "Banir",
  "moderation.bulk.cancelCta": "Cancelar",
  "moderation.bulk.confirm.title.removeContent_one":
    "Remover o conteúdo de {count} denúncia",
  "moderation.bulk.confirm.title.removeContent_other":
    "Remover o conteúdo de {count} denúncias",
  "moderation.bulk.confirm.title.warn_one": "Advertir {count} membro",
  "moderation.bulk.confirm.title.warn_other": "Advertir {count} membros",
  "moderation.bulk.confirm.title.suspend_one": "Suspender {count} membro",
  "moderation.bulk.confirm.title.suspend_other": "Suspender {count} membros",
  "moderation.bulk.confirm.title.ban_one": "Banir {count} membro",
  "moderation.bulk.confirm.title.ban_other": "Banir {count} membros",
  "moderation.bulk.confirm.body_one":
    "Isto aplica-se à denúncia que selecionaste. Indica um motivo e escreve a nota que a pessoa vai ler.",
  "moderation.bulk.confirm.body_other":
    "Isto aplica-se às {count} denúncias que selecionaste. Indica um motivo e escreve a nota que todas essas pessoas vão ler.",
  "moderation.bulk.confirm.durationLabel": "Durante quanto tempo",
  "moderation.bulk.confirm.notePlaceholder":
    "O que aconteceu e o que se segue. Toda a gente deste lote lê isto.",
  "moderation.bulk.confirm.applyCta_one": "Aplicar a 1 denúncia",
  "moderation.bulk.confirm.applyCta_other": "Aplicar a {count} denúncias",
  "moderation.bulk.confirm.transparency_one":
    "A pessoa é notificada com este motivo e esta nota, e pode recorrer.",
  "moderation.bulk.confirm.transparency_other":
    "As {count} pessoas são notificadas com este motivo e esta nota, e podem recorrer.",
  // Porque é que Aplicar está indisponível, ao lado do campo que está a pedir.
  // Um botão cinzento que não diz nada é o caminho mais curto para acreditar
  // que o lote está avariado.
  "moderation.bulk.confirm.pickReasonNotice":
    "Escolhe um motivo acima antes de aplicar.",
  "moderation.bulk.confirm.noteRequiredNotice":
    "Toda a gente deste lote lê a nota, por isso não pode ficar vazia. {current}/{min} caracteres.",

  "moderation.emergency.ariaLabel": "Emergências de segurança",
  "moderation.emergency.count_one": "{count} emergência de segurança",
  "moderation.emergency.count_other": "{count} emergências de segurança",
  "moderation.emergency.sub":
    "· outing e doxxing são tratados como dano urgente, com um prazo de 1 hora. Trata destas antes de tudo o resto.",

  "moderation.everythingElse": "Tudo o resto",
  "moderation.filterEmpty":
    "Nenhuma denúncia em aberto corresponde a este filtro. Tenta “Todas as gravidades”.",
  "moderation.loadMore": "Ver mais denúncias",
  "moderation.loadingMore": "A carregar mais denúncias…",

  "moderation.caughtUp.titleLine1": "Está tudo <em>em dia</em>.",
  "moderation.caughtUp.titleLine2": "Não precisas de fazer nada agora.",
  "moderation.caughtUp.sub":
    "Toda a denúncia em aberto tem uma decisão humana associada, e toda a pessoa afetada foi informada do que aconteceu e porquê. Descansa. A rede está segura nas tuas mãos.",
  "moderation.caughtUp.backCta": "Voltar ao resumo",
  "moderation.caughtUp.replayCta": "Rever a fila",
  "moderation.backToast": "A voltar ao resumo.",

  "moderation.appealsIntro":
    "Um recurso é uma pessoa a pedir-te para veres de novo. Lê a decisão original, ouve o que tem a dizer, e depois <em>mantém ou revoga</em>, com um motivo teu. Revogar a decisão de uma colega é normal e saudável.",
  "moderation.appeal.by": "Recurso de",
  "moderation.appeal.decidedBy": "Decidido por",
  "moderation.appeal.supportersFlag_one": "{count} pessoa a apoiar",
  "moderation.appeal.supportersFlag_other": "{count} pessoas a apoiar",
  "moderation.appeal.fallbackName": "pessoa",
  "moderation.resolvedSection": "Resolvidas recentemente",
  "moderation.resolvedEmpty":
    "Ainda nada resolvido. As denúncias fechadas aparecem aqui.",

  "moderation.reportDrawer.label": "Denúncia: {title}",
  "moderation.reportDrawer.title": "Um estado trans privado foi exposto",
  "moderation.reportDrawer.cancelCta": "Cancelar",
  "moderation.reportDrawer.escalateCta": "Escalar para a equipa de segurança",
  "moderation.reportDrawer.confirmCta": "Confirmar e notificar a pessoa",
  "moderation.reportDrawer.contentTitle": "Conteúdo denunciado",
  "moderation.reportDrawer.threadTitle": "Conversa em redor",
  "moderation.reportDrawer.flaggedTag": "Sinalizado",
  "moderation.reportDrawer.peopleTitle": "Pessoas envolvidas",
  "moderation.reportDrawer.disputeReasonTitle": "Motivo da contestação",
  "moderation.reportDrawer.listingEvidenceTitle": "Prova de propriedade",
  "moderation.reportDrawer.contactEmailTitle": "Contacto de quem contesta",
  // Business mailboxes, design section 9 (I2): a identidade com que uma
  // mensagem foi enviada, ao lado de quem a enviou. `kind` resolve através de
  // `messages:mailbox.kind.*`; `name` recorre a
  // `sentAsIdentity.deletedName` quando a identidade já não existe.
  "moderation.reportDrawer.sentAsIdentity.labelWithKind":
    "Enviado como {name} ({kind})",
  "moderation.reportDrawer.sentAsIdentity.label": "Enviado como {name}",
  "moderation.reportDrawer.sentAsIdentity.deletedName": "Identidade eliminada",
  "moderation.reportDrawer.contextLoading": "A carregar o contexto da denúncia",
  "moderation.reportDrawer.limitedContext":
    "Esta denúncia chegou sem a conversa completa anexada. Podes na mesma agir a partir do resumo abaixo.",
  "moderation.reportDrawer.reporterRole": "Quem denunciou",
  "moderation.reportDrawer.reportedRole": "Denunciado",
  "moderation.reportDrawer.auditTitle": "Histórico de ações",
  "moderation.reportDrawer.auditEmpty":
    "Ainda não há ações registadas. Cada decisão tua fica registada aqui.",
  "moderation.reportDrawer.decisionTitle":
    "Tomar uma decisão: proteção primeiro",
  "moderation.reportDrawer.reasonTitle":
    "Motivo: obrigatório, mostrado à pessoa",
  "moderation.reportDrawer.reasonAriaLabel": "Motivo",
  "moderation.reportDrawer.notePlaceholder":
    "Acrescenta uma nota humana. A pessoa vai lê-la. Escreve como gostarias que te falassem.",
  "moderation.reportDrawer.noteAriaLabel": "Nota para a pessoa",
  "moderation.reportDrawer.transparency":
    "Vamos dizer a {name} exatamente o que foi feito e porquê, com uma ligação para recorrer. Nada acontece em silêncio.",
  "moderation.reportDrawer.ambiguousAuthorsNote":
    "Isto abrange o que foi publicado e a resposta por baixo, e podem ter sido duas pessoas diferentes a escrever cada metade. A denúncia não regista qual das metades a pessoa queria denunciar, por isso restringir e banir podem não avançar aqui.",
  "moderation.reportDrawer.accountActionsTarget":
    "Restringir e banir atuam sobre quem publicou isto. Ocultar e remover atuam sobre o próprio conteúdo. Sem uma conta por trás, um anúncio sem dono ou uma conta apagada, restringir e banir não vão avançar.",
  "moderation.reportDrawer.accountActionsTargetNoContent":
    "Aqui não há conteúdo próprio para ocultar ou remover. Restringir e banir aplicam-se a quem está por trás, e não avançam quando não há uma conta.",
  "moderation.reportDrawer.restrictDurationLabel": "Duração da restrição",
  "moderation.reportDrawer.restrictDuration.24h": "24 horas",
  "moderation.reportDrawer.restrictDuration.7d": "7 dias",
  "moderation.reportDrawer.restrictDuration.30d": "30 dias",
  "moderation.reportDrawer.unassigned": "Não atribuído",
  "moderation.reportDrawer.assignedToYou": "Atribuído a ti",
  "moderation.reportDrawer.assignedTo": "Atribuído a {name}",
  "moderation.reportDrawer.anotherModerator": "outra pessoa moderadora",
  "moderation.reportDrawer.assignToMeCta": "Atribuir a mim",
  "moderation.reportDrawer.unassignCta": "Remover atribuição",
  // Porque é que Confirmar está indisponível, lido debaixo do campo da nota e
  // não só no botão desativado, que o teclado não alcança enquanto o está.
  "moderation.reportDrawer.pickActionNotice":
    "Escolhe uma ação acima antes de confirmar.",
  "moderation.reportDrawer.noteRequiredNotice":
    "A pessoa lê esta nota, por isso tem de dizer alguma coisa. Pelo menos {min} caracteres, {current} até agora.",
  "moderation.reportDrawer.noteRequiredToast":
    "Escreve primeiro uma nota de pelo menos {min} caracteres.",
  "moderation.reportDrawer.pickActionToast":
    "Escolhe uma ação antes de confirmar.",
  "moderation.reportDrawer.escalatedToast":
    "Escalado para a equipa de segurança. A partir daqui fica com ela.",
  "moderation.reportDrawer.confirmedToast":
    "{name}: {verb}. A pessoa foi notificada.",

  "moderation.appealDrawer.label": "Recurso: {name}",
  "moderation.appealDrawer.chooseToast": "Escolhe manter ou revogar",
  "moderation.appealDrawer.reasonRequiredToast":
    "É necessário um motivo. A pessoa vai lê-lo",
  "moderation.appealDrawer.cancelCta": "Cancelar",
  "moderation.appealDrawer.recordCta": "Registar decisão",
  "moderation.appealDrawer.originalTitle": "A decisão original",
  "moderation.appealDrawer.decidedByLine": "Decidido por {name} · {when}",
  "moderation.appealDrawer.originalContentTitle":
    "O que foi originalmente denunciado",
  "moderation.appealDrawer.originalContentUnavailable":
    "O conteúdo da denúncia original não está disponível. Pode ter sido apagado, ou este recurso não tem uma denúncia associada.",
  "moderation.appealDrawer.argumentTitle": "O argumento apresentado",
  "moderation.appealDrawer.supportersTitle": "Quem está a apoiar",
  "moderation.appealDrawer.noSupport":
    "Mais ninguém se pronunciou. Isso não conta nem a favor nem contra. Muitos recursos ficam sozinhos.",
  "moderation.appealDrawer.decisionTitle": "A tua decisão",
  "moderation.appealDrawer.decisionAriaLabel": "Decisão",
  "moderation.appealDrawer.uphold": "Manter",
  "moderation.appealDrawer.upholdSub": "A decisão original mantém-se",
  "moderation.appealDrawer.overturn": "Revogar",
  "moderation.appealDrawer.overturnSub": "Anula a decisão e restaura a pessoa",
  "moderation.appealDrawer.reasonAriaLabel": "Motivo da tua decisão",
  "moderation.appealDrawer.reasonPlaceholder":
    "Explica a tua decisão por palavras tuas. A pessoa vai lê-la.",
  "moderation.appealDrawer.transparency":
    "Os recursos ficam registados como qualquer decisão. Se revogares, informamos {name} em privado e com delicadeza, e ninguém é culpabilizado.",

  "moderation.severity.emergency": "Emergência",
  "moderation.severity.high": "Alta",
  "moderation.severity.medium": "Média",
  "moderation.severity.low": "Baixa",

  "moderation.actions.dismiss.label": "Dispensar",
  "moderation.actions.dismiss.desc":
    "Nenhuma ação necessária, encerra a denúncia",
  "moderation.actions.dismiss.done": "dispensa",
  "moderation.actions.hide.label": "Ocultar conteúdo",
  "moderation.actions.hide.desc": "Remove da vista, mantém para registo",
  "moderation.actions.hide.done": "ocultação",
  "moderation.actions.warn.label": "Avisar",
  "moderation.actions.warn.desc": "Enviar um aviso formal",
  "moderation.actions.warn.done": "aviso",
  "moderation.actions.restrict.label": "Restringir",
  "moderation.actions.restrict.desc": "Limitar publicações por um período",
  "moderation.actions.restrict.done": "restrição",
  "moderation.actions.remove.label": "Remover",
  "moderation.actions.remove.desc": "Eliminar o conteúdo permanentemente",
  "moderation.actions.remove.done": "remoção",
  "moderation.actions.ban.label": "Banir",
  "moderation.actions.ban.desc": "Remover a pessoa da rede",
  "moderation.actions.ban.done": "banimento",
  "moderation.actions.actionedFallback": "ação",

  "moderation.reasons.outing":
    "Outing / partilha de identidade privada sem consentimento",
  "moderation.reasons.doxxing":
    "Partilha de dados pessoais ou de localização (doxxing)",
  "moderation.reasons.harassment": "Assédio dirigido a uma pessoa",
  "moderation.reasons.other": "Outro: explica abaixo",

  "moderation.priorReports.count_one": "{count} denúncia anterior",
  "moderation.priorReports.count_other": "{count} denúncias anteriores",
  "moderation.priorReports.newAccount":
    "Conta nova · {vouches} votos de confiança",
  "moderation.priorReports.viewAriaLabel":
    "{flag}, sobre {name}. Ver as denúncias anteriores.",
  "moderation.reporterCredibility.new": "Nova pessoa denunciante",
  "moderation.reporterCredibility.history":
    "{filed} denúncias apresentadas · {dismissed} arquivadas",
  "moderation.assignedToFlag": "Atribuído a {name}",
  "moderation.slaOverdue": "Atrasado",
  "moderation.risk.atRisk": "Em risco",
  "moderation.risk.high": "Alto",
  "moderation.risk.medium": "Médio",
  "moderation.risk.low": "Baixo",
  "moderation.status.awaiting": "A aguardar",
  "moderation.status.logged": "Registada",

  "moderation.chip.outingDoxxing": "Outing / doxxing",
  "moderation.chip.harassment": "Assédio",
  "moderation.chip.vouchAbuse": "Abuso de votos de confiança",
  "moderation.chip.spam": "Spam",
  "moderation.chip.offTopic": "Fora do tópico",
  "moderation.chip.listingDispute": "Contestação de listagem",
  "moderation.chip.appeal": "Recurso",
  "moderation.chip.identityShielded": "Identidade protegida",
  "moderation.chip.appealRestriction": "Recurso · restrição",
  "moderation.chip.appealRemoval": "Recurso · remoção",
  "moderation.chip.appealWarning": "Recurso · aviso",
  "moderation.chip.resolved": "Resolvida",

  "moderation.category.emergency": "Emergência",
  "moderation.category.harassment": "Assédio",
  "moderation.category.hateSpeech": "Discurso de ódio",
  "moderation.category.impersonation": "Personificação",
  "moderation.category.discrimination": "Discriminação",
  "moderation.category.spam": "Spam",
  "moderation.category.offTopic": "Fora do tópico",
  "moderation.category.venue": "Espaço",
  "moderation.category.other": "Outro",
  "moderation.category.report": "Denúncia",

  "moderation.queue.actionToast": "{verb} · pessoa notificada",
  "moderation.queue.verb.resolved": "Resolvida",
  "moderation.queue.verb.escalated": "Escalada",
  "moderation.queue.verb.actioned": "Processada",
  "moderation.queue.restoredToast": "Denúncia restaurada.",
  "moderation.queue.serviceErrorToast":
    "Não foi possível contactar o serviço de segurança. Restaurado.",

  "moderation.refusal.noAccount":
    "Isto não avançou: não há nenhuma conta por trás do que foi denunciado, por isso não há ninguém para restringir ou banir. Remove o conteúdo, arquiva a denúncia ou encaminha-a.",
  "moderation.refusal.ambiguousAuthors":
    "Isto não avançou: esta denúncia abrange o que foi publicado e a resposta por baixo, e foram duas pessoas diferentes a escrevê-las. O painel mostra quem publicou primeiro, por isso abre a página onde isto foi publicado, vê quem escreveu a metade que queres e age a partir do perfil dessa pessoa, ou age sobre o conteúdo.",
  "moderation.refusal.houseAccount":
    "Isto não avançou: o que foi denunciado remete para a conta da casa, que nunca é alvo de moderação. Age sobre o conteúdo ou arquiva a denúncia.",
  "moderation.refusal.staffAccount":
    "Isto não avançou: o que foi denunciado remete para uma conta de equipa, que esta fila não pode moderar. Fala com um administrador.",
  "moderation.queue.bulkPartialToast":
    "{succeededCount} com sucesso, {failedCount} falharam: {reasons}",
  "moderation.queue.bulkToast_one": "{verb} de {count} denúncia",
  "moderation.queue.bulkToast_other": "{verb} de {count} denúncias",
  "moderation.queue.bulkVerb.dismissed": "Rejeição",
  "moderation.queue.bulkVerb.removedAsSpam": "Remoção como spam",
  "moderation.queue.bulkVerb.escalated": "Escalamento",
  "moderation.queue.bulkVerb.warned": "Advertência",
  "moderation.queue.bulkVerb.suspended": "Suspensão",
  "moderation.queue.bulkVerb.banned": "Banimento",
  "moderation.queue.bulkRestoredToast": "Denúncias restauradas.",
  "moderation.queue.appealToast": "{verb} · aviso enviado a {name}",
  "moderation.queue.appealVerb.upheld": "Mantido",
  "moderation.queue.appealVerb.overturned": "Revogado",
  "moderation.queue.appealRestoredToast": "Recurso restaurado.",

  // ── Comunidades ────────────────────────────────────────────────────────────
  "communities.title": "Comunidades · <em>todos os espaços</em>",
  "communities.grid.eyebrow": "Comunidades",
  "communities.grid.titleLine1_one": "{spelled} espaço,",
  "communities.grid.titleLine1_other": "{spelled} espaços,",
  "communities.grid.titleLine1Unknown": "Espaços,",
  "communities.grid.titleLine2": "cada um <em>bem cuidado</em>.",
  "communities.grid.sub":
    "Cada comunidade tem uma pessoa moderadora que a conhece pelo nome. A saúde é o quão estável cada uma se sente: denúncias respondidas, pessoas acompanhadas, ninguém a passar despercebido.",
  "communities.grid.loadError": "Não foi possível carregar as comunidades.",
  "communities.grid.healthAriaLabel": "Saúde {score} de {name}, ver detalhe",
  "communities.grid.openAriaLabel": "Abrir {name}",
  "communities.grid.needsHand": "· precisa de uma ajuda",
  "communities.grid.stat.members": "Pessoas",
  "communities.grid.stat.activity": "Atividade",
  "communities.grid.stat.openReports": "Denúncias em aberto",
  "communities.grid.sparklineAriaLabel":
    "Atividade semanal, mais recente {value}",
  "communities.grid.emptyTitle": "<em>Ainda</em> não há espaços.",
  "communities.grid.emptyText":
    "Os espaços aqui nascem das pessoas. Quando o primeiro tomar forma, a sua saúde, as suas pessoas moderadoras e a sua fila vão aparecer aqui mesmo.",
  "communities.grid.emptyFiltered": "Ainda não há nada deste tipo.",
  "communities.kindFilter.label": "Mostrar",
  "communities.kindFilter.all": "Tudo",
  "communities.kindFilter.community": "Comunidades",
  "communities.kindFilter.bookClub": "Clubes de leitura",
  // Classificação de atividade calculada pelo cálculo de saúde no servidor
  // (interface, não texto obtido pela API) — ver adminCommunities.adapters.ts.
  "communities.activityLabel.quiet": "Tranquila",
  "communities.activityLabel.growing": "Em crescimento",
  "communities.activityLabel.steady": "Estável",
  "communities.activityLabel.active": "Ativa",
  "communities.activityLabel.high": "Muito ativa",
  "communities.activityLabel.busy": "Agitada",

  "communities.detail.backCta": "Todas as comunidades",
  "communities.detail.stewardedBy_one":
    "Cuidada por {count} pessoa moderadora · fundada em {founded}.",
  "communities.detail.stewardedBy_other":
    "Cuidada por {count} pessoas moderadoras · fundada em {founded}.",
  "communities.detail.foundedOnly": "Fundada em {founded}.",
  "communities.detail.healthChip": "Saúde {score} · {label}",
  "communities.detail.settingsCta": "Abrir painel de moderação",
  "communities.detail.supportBanner.title":
    "Esta comunidade podia usar <em>uma ajuda</em>.",
  "communities.detail.supportBanner.textAlone":
    "Uma pontuação de saúde tão baixa é um pedido de apoio para quem modera. {name} está a cuidar de {members} pessoas praticamente sozinha.",
  "communities.detail.supportBanner.textThin":
    "Uma pontuação de saúde tão baixa é um pedido de apoio para quem modera. {name} está a cuidar de {members} pessoas com uma equipa reduzida.",
  "communities.detail.supportBanner.textNone":
    "Uma pontuação de saúde tão baixa é um pedido de apoio para quem modera. Esta comunidade não tem, neste momento, qualquer pessoa a moderar, e {members} pessoas dependem dela.",
  "communities.detail.supportBanner.offerCta": "Oferecer apoio",
  "communities.detail.stat.members": "Pessoas",
  "communities.detail.stat.activeThisWeek": "Ativas esta semana",
  "communities.detail.stat.openReports": "Denúncias em aberto",
  "communities.detail.stat.handled": "Tratadas",
  "communities.detail.tabs.queue": "Fila da comunidade",
  "communities.detail.tabs.members": "Pessoas",
  "communities.detail.tabs.settings": "Definições",
  "communities.detail.spaces.title": "Espaços",
  "communities.detail.spaces.empty": "Sem espaços",
  "communities.detail.parent": "Espaço dentro de {name}",
  "communities.detail.notFound":
    "Não encontrámos essa comunidade. Pode ter sido arquivada, ou o link tem um erro.",
  "communities.detail.health.thriving": "próspera",
  "communities.detail.health.steady": "estável",
  "communities.detail.health.needsHand": "precisa de uma ajuda",

  "communities.queue.emptyTitle": "Nada em aberto, <em>nada por pagar</em>.",
  "communities.queue.emptyText":
    "Esta comunidade trata de tudo por si própria: uma taxa de {pct}% tratadas. As pessoas que a moderam raramente precisam de ti.",
  "communities.queue.moreHandled":
    "+ {count} a serem tratadas pelas próprias pessoas moderadoras da comunidade",
  "communities.queue.reviewCta": "Rever",
  "communities.members.moderatorChip": "Pessoa moderadora",
  "communities.members.seeAllCta": "Ver as {total} pessoas",
  // Subtítulo de uma pessoa moderadora, composto a partir do papel
  // owner/mod e da data de entrada da API (interface, não texto obtido pela
  // API) — ver adminCommunities.adapters.ts.
  "communities.moderators.roleLine.owner": "Fundou a comunidade",
  "communities.moderators.roleLine.mod": "Modera desde {date}",
  "communities.moderators.roleLine.coOwner": "Cotitular desde {date}",

  "communities.settings.whoCanJoin": "Quem pode entrar",
  "communities.settings.moderators": "Pessoas moderadoras",
  "communities.settings.removeModAriaLabel": "Remover {name}",
  "communities.settings.addModCta": "+ Adicionar",
  "communities.settings.modRemovedToast": "Removemos {name} da moderação",
  // Gestão de moderação em modo live (adicionar/remover). O modo demo mantém o
  // comportamento simulado; o modo live liga ambos os controlos aos endpoints
  // reais de `/admin/communities/:slug/moderators`.
  "communities.settings.mod.addPickerTitle": "Adicionar moderação",
  "communities.settings.mod.pickerLoading": "A carregar pessoas…",
  "communities.settings.mod.pickerEmpty":
    "Todas as pessoas aqui já fazem parte da moderação.",
  "communities.settings.mod.addedToast": "{name} passou a fazer moderação",
  "communities.settings.mod.addFailedToast":
    "Não foi possível adicionar {name} à moderação",
  "communities.settings.mod.removeFailedToast":
    "Não foi possível remover {name} da moderação",
  "communities.settings.memberError.notOnRoster":
    "{name} já não está na lista de membros desta comunidade. Atualiza para ver a lista atual.",
  "communities.settings.memberError.accountInactive":
    "A conta de {name} já não está ativa (fechada, suspensa ou à espera de ser apagada), por isso esta alteração não pode avançar.",
  "communities.settings.memberError.coOwnerNotModerator":
    "{name} é cotitular desta comunidade e não está na lista de moderação, por isso não há nada a retirar aqui.",
  "communities.settings.memberError.coOwnerAlreadyStaff":
    "{name} é cotitular e já tem um lugar na equipa desta comunidade, por isso não pode passar a moderar aqui.",
  "communities.settings.mod.searchLabel": "Pesquisar pessoas",
  "communities.settings.mod.searchPlaceholder": "Nome ou identificador",
  "communities.settings.mod.pickerNoMatches": "Ninguém corresponde a “{query}”",
  "communities.settings.mod.pickerCapped":
    "A mostrar as primeiras {count}. Pesquisa por nome ou identificador para encontrares outra pessoa.",
  "communities.settings.mod.pickerLoadFailed":
    "Não conseguimos carregar as pessoas.",
  "communities.settings.mod.cancelCta": "Cancelar",
  "communities.settings.secondVouch.title":
    "Exigir um segundo voto de confiança para entrar",
  "communities.settings.secondVouch.sub":
    "Torna o crescimento mais lento, aumenta a confiança. Recomendado para espaços de apoio.",
  "communities.settings.secondVouch.onToast":
    "Segundo voto de confiança agora obrigatório para entrar",
  "communities.settings.secondVouch.offToast":
    "Segundo voto de confiança deixou de ser obrigatório",
  "communities.settings.autoFreeze.title":
    "Congelar automaticamente contas novas numa denúncia de doxxing",
  "communities.settings.autoFreeze.sub":
    "Ganha tempo para uma pessoa rever antes de o dano se espalhar.",
  "communities.settings.autoFreeze.onToast":
    "Congelamento automático em denúncias de doxxing ativado",
  "communities.settings.autoFreeze.offToast":
    "Congelamento automático desativado",
  "communities.settings.featured.title": "Em destaque no Descobrir",
  "communities.settings.featured.sub":
    "Aparece como o card principal no topo da página Descobrir Comunidades. Só uma comunidade pode estar em destaque de cada vez. Ativar isto para uma comunidade substitui a que estava em destaque até agora.",
  "communities.settings.featured.onToast":
    "Esta comunidade está agora em destaque no Descobrir",
  "communities.settings.featured.offToast":
    "Esta comunidade deixou de estar em destaque",
  "communities.settings.spaces.title": "Permitir espaços",
  "communities.settings.spaces.sub":
    "Deixa a equipa desta comunidade abrir espaços mais pequenos dentro dela.",
  "communities.settings.spaces.onToast": "Espaços ativados",
  "communities.settings.spaces.offToast": "Espaços desativados",
  "communities.settings.spaces.isSpace":
    "Isto é um espaço dentro de {name}, por isso não pode ter espaços próprios.",
  "communities.settings.featured.isSpace":
    "Isto é um espaço dentro de {name}, por isso não pode ficar em destaque no Descobrir.",
  "communities.settings.featured.isBookClub":
    "Os clubes de leitura não podem ser destacados na página das comunidades.",
  "communities.settings.saveErrorToast":
    "Não foi possível guardar. Tenta novamente.",
  "communities.settings.codeOfCare": "Código de cuidado",
  "communities.settings.viewCta": "Ver",
  "communities.settings.codeToast": "O código de cuidado abriria aqui",
  "communities.settings.visibility": "Visibilidade",
  "communities.settings.visibility.private": "Privada",
  "communities.settings.visibility.public": "Pública",
  "communities.settings.visibility.network": "Só na rede",
  "communities.settings.status": "Estado",
  "communities.settings.frozenChip": "Congelada · em revisão",

  // ── Sobreposições de administração (congelar/descongelar, arquivar/desarquivar, reatribuir dono) ──
  "communities.settings.overrides.title": "Sobreposições de moderação",
  "communities.settings.overrides.sub":
    "Contorna os controlos próprios de dono/moderador desta comunidade, para quando a sua liderança não pode ser contactada ou não é de confiança.",
  "communities.settings.overrides.freezeCta": "Congelar",
  "communities.settings.overrides.unfreezeCta": "Descongelar",
  "communities.settings.overrides.freezeToast": "{name} está agora congelada",
  "communities.settings.overrides.freezeFailedToast":
    "Não foi possível congelar essa comunidade. Tenta novamente.",
  "communities.settings.overrides.unfreezeToast":
    "{name} já não está congelada",
  "communities.settings.overrides.unfreezeFailedToast":
    "Não foi possível descongelar essa comunidade. Tenta novamente.",
  "communities.settings.overrides.reassignCta": "Reatribuir dono",
  "communities.settings.overrides.archiveCta": "Arquivar",
  "communities.settings.overrides.unarchiveCta": "Desarquivar",
  "communities.settings.overrides.unarchiveToast":
    "{name} já não está arquivada",
  "communities.settings.overrides.unarchiveFailedToast":
    "Não foi possível desarquivar essa comunidade. Tenta novamente.",
  "communities.settings.overrides.archiveToast": "{name} foi arquivada",
  "communities.settings.overrides.archiveFailedToast":
    "Não foi possível arquivar {name}. Tenta novamente.",
  "communities.settings.overrides.archiveConfirmTitle": "Arquivar {name}?",
  "communities.settings.overrides.archiveConfirmBody":
    "A comunidade é retirada de imediato para os membros. Um admin pode reverter isto no mesmo painel.",
  "communities.settings.overrides.archiveConfirmCta": "Arquivar comunidade",
  "communities.settings.overrides.reassignToast": "{name} é agora a dona",
  "communities.settings.overrides.reassignFailedToast":
    "Não foi possível reatribuir a propriedade. Tenta novamente.",
  "communities.settings.overrides.reassignTitle":
    "Reatribuir a propriedade de {name}",
  "communities.settings.overrides.reassignBody":
    "O membro escolhido torna-se dono de imediato. Se a comunidade já tiver uma pessoa dona, esta passa a moderadora.",
  "communities.settings.overrides.reassignEmptyTitle":
    "Ninguém a quem reatribuir",
  "communities.settings.overrides.reassignEmptyDesc":
    "Esta comunidade ainda não tem outros membros no quadro.",
  "communities.settings.overrides.reassignConfirmCta": "Reatribuir propriedade",
  "communities.settings.overrides.reassignPickLabel":
    "Escolhe a nova pessoa dona",

  // ── Registo de governação (o histórico da própria comunidade) ─────────────
  "communities.detail.tabs.governanceLog": "Registo de governação",
  "communities.governanceLog.intro":
    "Todas as ações de governação registadas nesta comunidade, das mais recentes para as mais antigas. As entradas são escritas pelo servidor e nunca podem ser editadas.",
  "communities.governanceLog.filterLabel": "Filtrar por ação",
  "communities.governanceLog.allActions": "Todas as ações",
  "communities.governanceLog.loadError":
    "O registo de governação não carregou.",
  "communities.governanceLog.retryCta": "Tentar de novo",
  "communities.governanceLog.emptyTitle": "Ainda <em>sem registos</em>.",
  "communities.governanceLog.emptyText":
    "Mudanças de papel, remoções, passagens de propriedade, congelamentos e alterações de definições aparecem aqui no momento em que acontecem.",
  "communities.governanceLog.emptyFilteredTitle": "Nada <em>deste tipo</em>.",
  "communities.governanceLog.emptyFilteredText":
    "Esta comunidade tem histórico de governação e nenhuma entrada corresponde à ação escolhida. Limpa o filtro para leres o registo completo.",
  "communities.governanceLog.clearFilterCta": "Limpar o filtro",
  "communities.governanceLog.pagerMeta": "{start} a {end} de {total}",
  "communities.governanceLog.pagerPage": "Página {page} de {pageCount}",
  "communities.governanceLog.prevPage": "Página anterior",
  "communities.governanceLog.nextPage": "Página seguinte",

  "communities.governanceLog.action.role_changed": "Papel alterado",
  "communities.governanceLog.action.member_removed": "Membro removido",
  "communities.governanceLog.action.ownership_transferred":
    "Propriedade transferida",
  "communities.governanceLog.action.owner_auto_promoted":
    "Promoção automática a pessoa dona",
  "communities.governanceLog.action.frozen": "Congelada",
  "communities.governanceLog.action.unfrozen": "Descongelada",
  "communities.governanceLog.action.archived": "Arquivada",
  "communities.governanceLog.action.unarchived": "Desarquivada",
  "communities.governanceLog.action.settings_changed": "Definições alteradas",
  "communities.governanceLog.action.support_offered": "Apoio oferecido",
  "communities.governanceLog.action.support_offer_answered": "Apoio respondido",

  "communities.governanceLog.summary.role_changed": "O papel de {name} mudou",
  "communities.governanceLog.summary.member_removed":
    "Remoção de {name} do quadro",
  "communities.governanceLog.summary.ownership_transferred":
    "A propriedade passou para {name}",
  "communities.governanceLog.summary.owner_auto_promoted":
    "A propriedade passou automaticamente para {name}",
  "communities.governanceLog.summary.frozen": "A comunidade foi congelada",
  "communities.governanceLog.summary.unfrozen": "O congelamento foi levantado",
  "communities.governanceLog.summary.archived": "A comunidade foi arquivada",
  "communities.governanceLog.summary.unarchived":
    "A comunidade foi restaurada do arquivo",
  "communities.governanceLog.summary.settings_changed":
    "As definições da comunidade mudaram",
  "communities.governanceLog.summary.support_offered":
    "A equipa da plataforma ofereceu apoio a esta comunidade",
  "communities.governanceLog.summary.support_offer_answered":
    "A moderação respondeu a uma oferta de apoio",

  "communities.governanceLog.unknownMember": "um membro anterior",
  "communities.governanceLog.byLine": "por {name}",
  "communities.governanceLog.unattributed": "Sem autoria identificada",
  "communities.governanceLog.unattributedHint":
    "Ou a plataforma agiu automaticamente, ou quem agiu apagou entretanto a sua conta.",
  "communities.governanceLog.override.label": "Intervenção da plataforma",
  "communities.governanceLog.override.hint":
    "A equipa da plataforma agiu por cima da pessoa dona e da moderação da própria comunidade.",

  "communities.governanceLog.meta.roleLabel": "Papel",
  "communities.governanceLog.meta.role.owner": "Pessoa dona",
  "communities.governanceLog.meta.role.mod": "Pessoa moderadora",
  "communities.governanceLog.meta.role.member": "Membro",
  "communities.governanceLog.meta.reasonLabel": "Motivo",
  "communities.governanceLog.meta.fromTo": "{from} para {to}",
  "communities.governanceLog.meta.on": "Ligado",
  "communities.governanceLog.meta.off": "Desligado",
  "communities.governanceLog.meta.empty": "Vazio",
  "communities.governanceLog.meta.notSet": "Sem valor",
  "communities.governanceLog.meta.added": "Adicionado: {values}",
  "communities.governanceLog.meta.removed": "Removido: {values}",
  "communities.governanceLog.meta.reordered":
    "Os mesmos valores, por outra ordem",
  "communities.governanceLog.meta.field.requiresSecondVouch":
    "Segundo voto de confiança obrigatório",
  "communities.governanceLog.meta.field.autoFreezeOnReports":
    "Congelamento automático em denúncias",
  "communities.governanceLog.meta.field.isFeatured": "Destaque no Descobrir",
  "communities.governanceLog.meta.field.name": "Nome",
  "communities.governanceLog.meta.field.purpose": "Propósito",
  "communities.governanceLog.meta.field.type": "Tipo",
  "communities.governanceLog.meta.field.whoFor": "Para quem é",
  "communities.governanceLog.meta.field.tagline": "Frase de apresentação",
  "communities.governanceLog.meta.field.nowReading": "A ler agora",
  "communities.governanceLog.meta.field.accessTier": "Quem pode entrar",
  "communities.governanceLog.meta.field.rosterVisible": "Quadro visível",
  "communities.governanceLog.meta.field.features": "Funcionalidades",
  "communities.governanceLog.meta.field.rules": "Regras",
  "communities.governanceLog.meta.field.tags": "Etiquetas",
  "communities.governanceLog.meta.field.coverImageUrl": "Imagem de capa",
  "communities.governanceLog.meta.field.avatarImageUrl": "Marca da comunidade",
  "communities.governanceLog.meta.field.welcomeMessage": "Nota de boas-vindas",
  "communities.governanceLog.meta.field.publiclyListed": "Listada publicamente",
  "communities.governanceLog.meta.field.languages": "Idiomas",
  "communities.governanceLog.meta.field.city": "Cidade",
  "communities.governanceLog.meta.field.area": "Zona",
  "communities.governanceLog.meta.field.isOnline": "Encontra-se online",
  "communities.governanceLog.meta.field.rulesVersion":
    "Versão dos valores partilhados",

  "communities.health.modalTitle": "Porquê <em>{score}</em>?",
  "communities.health.howCalculatedCta": "Como é calculada",
  "communities.health.offerSupportCta": "Oferecer apoio",
  "communities.health.closeCta": "Fechar",
  "communities.health.notMeasured": "Ainda por medir",
  "communities.health.intro":
    "A saúde é uma combinação de quatro sinais, ponderada pelo tamanho da comunidade. É um termómetro, uma leitura de como o espaço está.",
  "communities.health.breakdown.memberActivity.name": "Atividade das pessoas",
  "communities.health.breakdown.memberActivity.desc":
    "O quão viva a comunidade parece: publicações, respostas, presença",
  "communities.health.breakdown.reportResolution.name":
    "Tratamento de denúncias",
  "communities.health.breakdown.reportResolution.desc":
    "Percentagem de denúncias que deixaram de estar em aberto: resolvidas ou escaladas",
  "communities.health.breakdown.memberSentiment.name": "Sentimento das pessoas",
  "communities.health.breakdown.memberSentiment.desc":
    "Sondagens discretas e sinais de reação",
  "communities.health.breakdown.safetyLoad.name": "Carga de segurança",
  "communities.health.breakdown.safetyLoad.desc":
    "Inverso das denúncias de dano em relação à dimensão",
  "communities.health.narrative.strong":
    "Uma pontuação forte e equilibrada. Nada aqui precisa da tua atenção. Continua a fazer o que resulta.",
  "communities.health.narrative.healthy":
    "Saudável no geral, com uma ou duas áreas a merecer um olhar atento.",
  "communities.health.narrative.dragging":
    "O sentimento e a carga de segurança estão a puxar a pontuação para baixo. É exatamente aqui que um pouco de apoio da equipa faz toda a diferença.",

  "communities.health.method.title": "Como a saúde é calculada",
  "communities.health.method.formula":
    "A saúde combina quatro sinais numa única pontuação e depois ajusta ao tamanho da tua comunidade. É atualizada todas as noites.",
  "communities.health.method.signalsHeading": "O que entra na conta",
  "communities.health.method.weightNotCounted": "Ainda não conta",
  "communities.health.method.exampleTitle": "Como esta pontuação se soma",
  "communities.health.method.exampleSubtotal": "Sinais combinados",
  "communities.health.method.exampleSizeAdjust":
    "Ajuste ao tamanho da comunidade",
  "communities.health.method.examplePublished": "Saúde publicada",
  "communities.health.method.exampleNote":
    "Os pesos apresentados são ilustrativos. A combinação exata e o ajuste ao tamanho são calculados todas as noites nos nossos servidores, por isso lê isto como a forma das contas, uma ideia aproximada de como funciona.",
  "communities.health.method.sizeNote":
    "O tamanho da comunidade importa. Uma comunidade pequena é avaliada com brandura, por isso uma semana calma ou uma única denúncia em aberto não afunda a pontuação como afundaria numa comunidade muitas vezes maior.",
  "communities.health.method.bandsHeading": "Onde a pontuação se situa",
  "communities.health.method.band.strong": "Forte, 90 ou mais",
  "communities.health.method.band.healthy": "Saudável, 78 a 89",
  "communities.health.method.band.needsHand": "Precisa de ajuda, abaixo de 78",
  "communities.health.method.bandCurrent": "Estás aqui",
  "communities.health.method.backCta": "Voltar",
  "communities.health.method.doneCta": "Percebido",

  "communities.support.modalTitle": "Dar uma ajuda a <em>{name}</em>",
  "communities.support.intro":
    "Escolhe como ajudar. Podes escolher mais do que uma opção. Quem modera vai ver exatamente o que ofereceste.",
  "communities.support.noteLabel": "Uma nota para quem modera (opcional)",
  "communities.support.notePlaceholder":
    "Vimos a pontuação a descer. O que ajudaria mesmo agora?",
  "communities.support.cancelCta": "Cancelar",
  "communities.support.sendCta": "Enviar apoio",
  "communities.support.sentToast": "Apoio enviado à equipa de {name}",
  "communities.support.option.message.title": "Enviar mensagem à moderação",
  "communities.support.option.message.sub":
    "Um contacto próximo com {names}. Como podemos ajudar?",
  "communities.support.option.message.subNoMods":
    "Um contacto próximo com as pessoas moderadoras. Como podemos ajudar?",
  "communities.support.option.buddy.title":
    "Atribuir uma pessoa da equipa por 2 semanas",
  "communities.support.option.buddy.sub":
    "Uma pessoa da equipa de Confiança e Segurança comodera para aliviar a carga.",
  "communities.support.option.toolkit.title": "Partilhar o kit de desescalada",
  "communities.support.option.toolkit.sub":
    "Modelos e guias para lidar com conversas públicas aquecidas.",
  "communities.support.option.recruit.title":
    "Recrutar mais uma pessoa moderadora",
  "communities.support.option.recruit.sub":
    "Abrir uma chamada para uma pessoa de confiança se juntar à moderação.",

  // ── Governança ─────────────────────────────────────────────────────────────
  "governance.title": "Governança · <em>responsabilização</em>",
  "governance.header.title": "Nada aqui está <em>escondido</em>",
  "governance.header.sub":
    "De onde vem o dinheiro, para onde vai, cada mudança de regras e cada ação que uma pessoa moderadora já tomou, tudo aberto às pessoas que nos financiam.",
  "governance.header.publishCta": "Publicar relatório",
  "governance.header.publishToast":
    "Relatório de transparência em fila. As pessoas serão notificadas quando for publicado.",
  "governance.header.publishedToast": "Relatório de transparência publicado.",
  "governance.header.publishError":
    "Não foi possível publicar o relatório. Tenta novamente.",
  "governance.tabs.finances": "Finanças",
  "governance.tabs.policy": "Política e versões",
  "governance.tabs.proposals": "Propostas",
  "governance.tabs.motions": "Moções",
  "governance.tabs.audit": "Registo de auditoria",

  // NOTA: o resto de `governance.overview.*` (os editores de
  // saúde/moderação/conselho/princípios/decisões do separador Política) é uma
  // lacuna pré-existente neste catálogo — já faltava antes desta mudança, em
  // EN e PT. Fora do âmbito de COM-1/COM-4; só é adicionada a chave de que
  // este `AdminGovernanceHealthEditor` precisa, para que traduza
  // corretamente quando essa lacuna for preenchida.
  "governance.overview.health.field.valueComputedHint":
    "Calculado em tempo real a partir das contas ativas. Não é editável aqui.",

  // ── Separador Propostas (COM-1) ─────────────────────────────────────────────
  "governance.proposals.header.title": "Pôr a <em>votos</em>",
  "governance.proposals.header.sub":
    "Encerrar um lugar no conselho e mudanças de política de financiamento são decididas por voto das pessoas da comunidade. Abre a proposta aqui; a votação acontece na página pública de Governação.",
  "governance.proposals.createCta": "Nova proposta",
  "governance.proposals.empty": "Ainda não foi aberta nenhuma proposta.",
  "governance.proposals.loadError.title": "As propostas não carregaram",
  "governance.proposals.loadError.body":
    "A falha é do nosso lado. Pode haver propostas abertas que esta lista não conseguiu ler. Tenta de novo.",
  "governance.proposals.list.status.passed": "Aprovada",
  "governance.proposals.list.status.failed": "Não aprovada",
  "governance.proposals.list.status.gathering": "A recolher assinaturas",
  "governance.proposals.list.status.screening": "Em análise",
  "governance.proposals.list.status.open": "Votação aberta",
  "governance.proposals.list.status.rejected": "Não foi a votos",
  "governance.proposals.list.status.lapsed": "Sem assinaturas suficientes",
  "governance.proposals.list.type.council_removal":
    "Encerramento de lugar no conselho",
  "governance.proposals.list.type.funding_change": "Mudança de financiamento",
  "governance.proposals.list.type.member_motion": "Moção da comunidade",
  "governance.proposals.list.tally":
    "{forCount} a favor · {againstCount} contra · {forPercent}% a favor",
  "governance.proposals.list.closes": "Votação encerra {date}",
  "governance.proposals.list.closedOn": "Votação encerrada a {date}",
  "governance.proposals.list.cosignaturesClose":
    "As assinaturas fecham a {date}",
  "governance.proposals.list.screeningNote": "Nota da análise: {note}",
  "governance.proposals.form.eyebrow": "Nova proposta",
  "governance.proposals.form.title": "Abrir uma <em>proposta</em>",
  "governance.proposals.form.sub":
    "Isto fica visível de imediato na página pública de Governação, e as pessoas podem votar assim que a votação abrir.",
  "governance.proposals.form.field.type": "Tipo",
  "governance.proposals.form.field.type.council_removal":
    "Encerramento de lugar no conselho",
  "governance.proposals.form.field.type.funding_change":
    "Mudança de financiamento",
  "governance.proposals.form.field.title": "Título",
  "governance.proposals.form.field.description": "Descrição",
  "governance.proposals.form.field.targetMemberId":
    "Id da pessoa (lugar em avaliação)",
  "governance.proposals.form.field.targetMemberIdHint":
    "O id da conta da pessoa do conselho a que esta proposta diz respeito. Obrigatório para uma proposta de lugar no conselho.",
  "governance.proposals.form.field.opensAt": "Votação abre",
  "governance.proposals.form.field.closesAt": "Votação encerra",
  "governance.proposals.form.save": "Abrir proposta",
  "governance.proposals.form.cancel": "Cancelar",
  "governance.proposals.form.saved": "Proposta aberta.",
  "governance.proposals.form.error":
    "Não foi possível abrir a proposta. Tenta novamente.",
  "governance.proposals.form.validation":
    "Preenche todos os campos antes de abrir a proposta.",

  // ── Separador Moções (GOV-01) ─────────────────────────────────────────────
  // A fila de análise. São moções levantadas por membros que já atingiram
  // o limiar de assinaturas e esperam por quem as analisa. Aprovar uma
  // agenda a votação; rejeitar uma publica o motivo escrito na página
  // pública de Governação, por isso a cópia diz isso antes de a decisão
  // ser tomada, e não depois.
  "governance.motions.header.title": "Moções <em>a aguardar análise</em>",
  "governance.motions.header.sub":
    "Moções levantadas por membros que atingiram o limiar de assinaturas. Aprova uma para agendar a votação, ou rejeita-a com um motivo que toda a comunidade vai ler.",
  "governance.motions.loading": "A carregar moções…",
  "governance.motions.empty": "Não há moções a aguardar análise.",
  "governance.motions.error": "Não foi possível carregar a fila de moções.",
  "governance.motions.retry": "Tentar novamente",
  "governance.motions.approveCta": "Aprovar",
  "governance.motions.rejectCta": "Rejeitar",
  "governance.motions.list.cosignatures": "Assinaturas: {count}",
  "governance.motions.list.raisedBy": "Levantada por {name}",
  "governance.motions.list.filedOn": "Apresentada a {date}",
  "governance.motions.approve.eyebrow": "Análise de moção",
  "governance.motions.approve.title": "Abrir esta moção a votação",
  "governance.motions.approve.sub":
    "Define quando a votação abre e quando encerra. As pessoas podem votar em qualquer momento dentro dessa janela.",
  "governance.motions.approve.opensAt": "Votação abre",
  "governance.motions.approve.closesAt": "Votação encerra",
  "governance.motions.approve.cancel": "Cancelar",
  "governance.motions.approve.save": "Abrir a votação",
  "governance.motions.approve.saving": "A abrir…",
  "governance.motions.approve.saved":
    "Moção aprovada. A votação está agendada.",
  "governance.motions.approve.error":
    "Não foi possível aprovar a moção. Tenta novamente.",
  "governance.motions.approve.validation":
    "Define uma data de abertura e uma data de encerramento.",
  "governance.motions.approve.orderError":
    "A votação tem de encerrar depois de abrir.",
  "governance.motions.reject.title": "Rejeitar esta moção?",
  "governance.motions.reject.body":
    "A moção não vai a votos. O teu motivo é publicado na página pública de Governação, onde toda a gente o pode ler.",
  "governance.motions.reject.confirmCta": "Rejeitar moção",
  "governance.motions.reject.reasonLabel": "Motivo",
  "governance.motions.reject.reasonPlaceholder":
    "Explica porque é que esta moção não vai a votos.",
  "governance.motions.reject.saved":
    "Moção rejeitada. O motivo está publicado.",
  "governance.motions.reject.error":
    "Não foi possível rejeitar a moção. Tenta novamente.",

  "governance.finances.stat.sustainerMrr": "MRR de apoiantes",
  "governance.finances.stat.totalIncome": "Receita mensal total",
  "governance.finances.stat.surplus": "Excedente mensal",
  "governance.finances.stat.solidarity": "Em acesso solidário",
  "governance.finances.foot.sustainersCount":
    "{count} pessoas contribuem por mês",
  "governance.finances.foot.sources":
    "Apoiantes, subsídios e receitas pontuais",
  "governance.finances.foot.reserve": "Guardado na reserva da comunidade",
  "governance.finances.foot.solidarityRate":
    "Pessoas com tarifa gratuita ou reduzida",
  "governance.finances.empty":
    "Ainda sem relatório financeiro. Abre um trimestre para começares a introduzir os números reais.",

  "governance.finances.provenance.seeded": "Por verificar",
  "governance.finances.provenance.manual": "Editado",
  "governance.finances.provenance.computed": "Calculado",
  "governance.finances.provenance.seeded.hint":
    "Valor de exemplo. Ainda não confirmado com os números reais.",
  "governance.finances.provenance.manual.hintPlain":
    "Introduzido por um administrador.",
  "governance.finances.provenance.computed.hint":
    "Calculado a partir de outros valores. Não é editado diretamente.",
  "governance.finances.provenance.notVerifiedCta": "Por verificar · Editar",
  "governance.finances.edit.cta": "Editar valores",
  "governance.finances.edit.lastEdited": "Última correção por {name} em {date}",
  "governance.finances.edit.neverEdited":
    "Ainda nenhum valor foi corrigido. Todos são valores de exemplo.",
  "governance.finances.edit.eyebrow": "Finanças",
  "governance.finances.edit.title": "Corrigir os <em>valores</em>",
  "governance.finances.edit.sub":
    "Estes valores são reportados pela QueerPulse a cada trimestre, revistos pela equipa financeira e introduzidos à mão. A despesa total e o excedente são calculados automaticamente. Corrige qualquer número errado; cada alteração é registada e marcada como introduzida por um administrador.",
  "governance.finances.edit.section.headline": "Valores principais",
  "governance.finances.edit.section.income": "Linhas de receita",
  "governance.finances.edit.section.spend": "Linhas de despesa",
  "governance.finances.edit.section.note": "Motivo (opcional)",
  "governance.finances.edit.field.mrr": "MRR de apoiantes (€)",
  "governance.finances.edit.field.sustainerCount": "Número de apoiantes",
  "governance.finances.edit.field.solidarityRate": "Acesso solidário (%)",
  "governance.finances.edit.field.incomeTotal": "Receita mensal total (€)",
  "governance.finances.edit.field.expenseTotal": "Despesa mensal total (€)",
  "governance.finances.edit.field.expenseTotalHint":
    "Calculado automaticamente: a soma das linhas de despesa visíveis.",
  "governance.finances.edit.field.surplus": "Excedente mensal (€)",
  "governance.finances.edit.field.surplusHint":
    "Calculado automaticamente: receita menos despesa.",
  "governance.finances.edit.field.lineAmount": "Valor",
  "governance.finances.edit.field.lineNote": "Nota",
  "governance.finances.edit.field.lineEnabled": "Mostrar {label} no painel",
  "governance.finances.edit.field.lineDisabledHint":
    "Oculto do painel até voltar a ser ativado.",
  "governance.finances.edit.notePlaceholder":
    "Porque está a alterar estes valores? Guardado no registo de auditoria.",
  "governance.finances.edit.save": "Guardar correções",
  "governance.finances.edit.cancel": "Cancelar",
  "governance.finances.edit.saved": "Valores atualizados.",
  "governance.finances.edit.error":
    "Não foi possível guardar. Tenta novamente.",
  "governance.finances.edit.noChanges": "Nada foi alterado.",
  "governance.finances.edit.noChangesYet": "Ainda sem alterações.",
  "governance.finances.edit.changes_one": "{count} alteração por guardar",
  "governance.finances.edit.changes_other": "{count} alterações por guardar",
  "governance.finances.edit.col.figure": "Valor",
  "governance.finances.edit.col.source": "Origem",
  "governance.finances.edit.col.current": "Atual",
  "governance.finances.edit.col.newValue": "Novo valor",
  "governance.finances.edit.col.shown": "Visível",
  "governance.finances.edit.col.line": "Linha",
  "governance.finances.edit.col.newAmount": "Novo montante",
  "governance.finances.edit.col.note": "Nota",
  "governance.finances.edit.foot.shownCount": "{shown} de {total} visíveis",
  "governance.finances.edit.foot.sumShown": "Soma das linhas visíveis",
  "governance.finances.edit.aria.newValue": "{label}: novo valor",
  "governance.finances.edit.aria.newAmount": "{label}: novo montante",
  "governance.finances.edit.aria.note": "{label}: nota",
  "governance.finances.edit.aria.lineName": "Linha {position}: nome",

  "governance.ledger.moderatorHonoraria": "Honorários de moderação",
  "governance.ledger.platformTools": "Plataforma e ferramentas",
  "governance.ledger.mutualAid": "Entreajuda e microapoios",
  "governance.ledger.mentalHealth": "Fundo de saúde mental",
  "governance.ledger.magazine": "Produção da revista",
  "governance.ledger.memberSustainers": "Pessoas apoiantes",
  "governance.ledger.partnerGrants": "Subsídios de parceiros",
  "governance.ledger.gatheringTickets": "Bilhetes de eventos",

  "governance.income.title": "De onde <em>vem</em>",
  "governance.income.sub": "{amount} / mês, vindos de três fontes honestas.",
  "governance.income.note":
    "Sem publicidade. Sem venda de dados. Sem capital de risco. <strong>Dois terços vêm diretamente das pessoas.</strong>",
  "governance.spend.title": "Para onde <em>vai</em>",
  "governance.spend.sub":
    "{amount} / mês: cada euro justificado, linha a linha.",
  "governance.ledgerCard.empty.income": "Ainda não há linhas de receita",
  "governance.ledgerCard.empty.expense": "Ainda não há linhas de despesa",
  "governance.ledgerCard.empty.addIncome": "Adicionar linhas de receita",
  "governance.ledgerCard.empty.addExpense": "Adicionar linhas de despesa",
  "governance.ledgerCard.remainder.label": "Ainda por detalhar",
  "governance.ledgerCard.remainder.cta": "Adicionar linhas",

  "governance.chart.title": "Receita vs. despesa <em>por trimestre</em>",
  "governance.chart.sub":
    "A diferença é o excedente. Vai diretamente para a reserva.",
  "governance.chart.ariaLabel":
    "Gráfico de barras agrupadas de receita versus despesa por trimestre, em milhares de euros",
  "governance.chart.legend.income": "Receita",
  "governance.chart.legend.spending": "Despesa",
  "governance.chart.legend.surplus": "Excedente para a reserva",
  "governance.chart.range.4q": "4T",
  "governance.chart.range.6q": "6T",
  "governance.chart.range.all": "Tudo",

  // Já não "em direto" (COM-4): este valor é reportado pela administração a
  // cada período e revisto pela equipa financeira, não calculado
  // automaticamente — o texto e o ponto do painel (deixou de pulsar, ver
  // AdminGovernancePage.module.css) foram alterados em conjunto.
  "governance.mrrPanel.live": "MRR de apoiantes · reportado",
  "governance.mrrPanel.lead":
    "Cada euro vem apenas das pessoas. <em>Nunca vamos vender dados de ninguém</em>. Está escrito na nossa constituição, por isso obriga-nos a cumpri-lo.",
  "governance.mrrPanel.readCta": "Ler a constituição",

  "governance.audit.title": "Cada ação, <em>registada</em>",
  "governance.audit.metaZero": "Nenhuma entrada corresponde a estes filtros.",
  "governance.audit.metaMatch": "{count} entradas",
  "governance.audit.exportToast": "Exportadas {total} entradas em CSV",
  "governance.audit.exportError":
    "Não foi possível exportar o registo de auditoria. Tenta novamente.",
  "governance.audit.exportCta": "Exportar CSV",
  "governance.audit.columns.moderator": "Pessoa moderadora",
  "governance.audit.columns.action": "Ação",
  "governance.audit.columns.subject": "Assunto",
  "governance.audit.columns.reason": "Motivo",
  "governance.audit.columns.when": "Quando",
  "governance.audit.searchPlaceholder": "Procurar motivo ou assunto…",
  "governance.audit.searchAriaLabel": "Procurar no registo de auditoria",
  "governance.audit.filterModerator": "Filtrar por pessoa moderadora",
  "governance.audit.filterAction": "Filtrar por ação",
  "governance.audit.filterRange": "Filtrar por período",
  "governance.audit.allModerators": "Todas as pessoas moderadoras",
  "governance.audit.allActions": "Todas as ações",
  "governance.audit.allTime": "Todo o período",
  "governance.audit.actionType.dismiss": "Rejeição",
  "governance.audit.actionType.warn": "Aviso",
  "governance.audit.actionType.hide_content": "Conteúdo ocultado",
  "governance.audit.actionType.remove_content": "Conteúdo removido",
  "governance.audit.actionType.media_force_delete":
    "Ficheiro eliminado à força",
  "governance.audit.actionType.topic_hard_delete": "Tema eliminado de vez",
  "governance.audit.actionType.housing_group_delete":
    "Grupo de habitação eliminado",
  "governance.audit.actionType.housing_group_listing_hide":
    "Anúncio de grupo escondido",
  "governance.audit.actionType.housing_group_listing_unhide":
    "Anúncio de grupo reposto",
  "governance.audit.actionType.housing_group_join_request_triage":
    "Pedido de entrada no grupo decidido",
  "governance.audit.actionType.housing_coop_delete":
    "Cooperativa de habitação eliminada",
  "governance.audit.actionType.housing_coop_join_request_triage":
    "Pedido de entrada na cooperativa decidido",
  "governance.audit.actionType.restrict": "Restrição",
  "governance.audit.actionType.suspend": "Suspensão",
  "governance.audit.actionType.ban": "Banimento",
  "governance.audit.actionType.shield": "Proteção",
  "governance.audit.actionType.escalate": "Encaminhado",
  "governance.audit.actionType.appeal_upheld": "Recurso deferido",
  "governance.audit.actionType.appeal_overturned": "Recurso revertido",
  "governance.audit.actionType.suspension_lifted": "Suspensão levantada",
  "governance.audit.actionType.role_changed": "Papel alterado",
  "governance.audit.actionType.staff_role_granted": "Papel de equipa concedido",
  "governance.audit.actionType.staff_role_revoked": "Papel de equipa revogado",
  "governance.audit.actionType.evidence_cited": "Prova citada",
  "governance.audit.actionType.member_sign_in_email_viewed":
    "Endereço de acesso revelado",

  // ── Ações de auditoria escritas fora da fila de denúncias ─────────────────
  "governance.audit.actionType.sign_in_identity_relinked":
    "Identidade de acesso reassociada",
  "governance.audit.actionType.sign_in_identity_candidate_dismissed":
    "Identidade de acesso recusada",
  "governance.audit.actionType.account_reactivated_by_admin": "Conta reativada",
  "governance.audit.actionType.email_suppression_lifted":
    "Bloqueio de endereço levantado",
  "governance.audit.actionType.member_verified": "Membro verificado",
  "governance.audit.actionType.invite_quota_changed":
    "Quota de convites alterada",
  "governance.audit.actionType.invite_access_changed":
    "Acesso a convites alterado",
  "governance.audit.actionType.invite_revoked": "Convite revogado",
  "governance.audit.actionType.invite_refreshed": "Convite renovado",
  "governance.audit.actionType.content_restored": "Conteúdo restaurado",
  "governance.audit.actionType.restriction_lifted": "Restrição levantada",
  "governance.audit.actionType.ban_pending_ratification":
    "Banimento retido para ratificação",
  "governance.audit.actionType.ban_declined": "Banimento recusado",
  "governance.audit.actionType.ban_hold_expired":
    "Retenção do banimento expirou",
  "governance.audit.actionType.housing_listing_approved":
    "Anúncio de habitação aprovado",
  "governance.audit.actionType.housing_listing_changes_requested":
    "Alterações pedidas ao anúncio de habitação",
  "governance.audit.actionType.housing_listing_rejected":
    "Anúncio de habitação rejeitado",
  "governance.audit.actionType.housing_listing_taken_down":
    "Anúncio de habitação retirado",
  "governance.audit.actionType.music_event_created": "Evento de música criado",
  "governance.audit.actionType.music_event_updated": "Evento de música editado",
  "governance.audit.actionType.music_event_cancelled":
    "Evento de música cancelado",
  "governance.audit.actionType.music_event_lineup_changed":
    "Lineup de evento de música alterado",
  "governance.audit.actionType.music_event_announcement_posted":
    "Aviso de evento de música publicado",
  "governance.audit.actionType.music_event_guest_removed":
    "Pessoa retirada de evento de música",
  "governance.audit.actionType.music_event_guest_barred":
    "Pessoa impedida num evento de música",
  "governance.audit.actionType.music_event_guest_bar_lifted":
    "Impedimento levantado num evento de música",
  "governance.audit.actionType.music_event_waitlist_promoted":
    "Saída da lista de espera de evento de música",
  "governance.audit.actionType.music_event_invites_sent":
    "Convites de evento de música enviados",
  "governance.audit.actionType.music_event_invite_decided":
    "Pedido de convite de evento de música respondido",
  "governance.audit.actionType.music_event_cohost_added":
    "Pessoa coanfitriã adicionada",
  "governance.audit.actionType.music_event_cohost_removed":
    "Pessoa coanfitriã retirada",
  "governance.audit.actionType.music_event_go_together_changed":
    "Go Together de evento de música alterado",
  "governance.audit.actionType.music_event_guests_exported":
    "Lista de evento de música exportada",
  "governance.audit.actionType.community_ban_applied":
    "Banimento da comunidade aplicado",
  "governance.audit.actionType.community_ban_lifted":
    "Banimento da comunidade levantado",
  "governance.audit.actionType.community_member_removed":
    "Membro removido da comunidade",
  "governance.audit.actionType.thread_locked":
    "Tópico fechado a novas respostas",
  "governance.audit.actionType.thread_unlocked": "Tópico reaberto",
  "governance.audit.actionType.thread_pinned": "Tópico fixado",
  "governance.audit.actionType.thread_unpinned": "Tópico desafixado",
  "governance.audit.actionType.thread_official_set":
    "Tópico marcado como oficial",
  "governance.audit.actionType.thread_official_cleared":
    "Tópico já não é oficial",
  "governance.audit.actionType.thread_deleted": "Tópico eliminado",
  // Ações da equipa nas mensagens e mensagens oficiais.
  "governance.audit.actionType.conversation_context_viewed":
    "Contexto da conversa consultado",
  "governance.audit.actionType.creator_draft_viewed":
    "Rascunho em curso aberto",
  "governance.audit.actionType.message_deleted_by_staff":
    "Mensagem apagada para toda a gente",
  "governance.audit.actionType.official_message_sent":
    "Mensagem oficial enviada",
  "governance.audit.actionType.official_broadcast_sent":
    "Mensagem oficial enviada a todos",
  // Decisões da equipa no Studio.
  "governance.audit.actionType.studio_access_granted": "Acesso ao Studio dado",
  "governance.audit.actionType.studio_access_revoked":
    "Acesso ao Studio retirado",
  "governance.audit.actionType.studio_access_request_dismissed":
    "Pedido de acesso ao Studio dispensado",
  "governance.audit.actionType.studio_release_taken_down":
    "Lançamento do Studio retirado",
  "governance.audit.actionType.studio_release_restored":
    "Lançamento do Studio reposto",
  "governance.audit.actionType.studio_release_dispute_upheld":
    "Contestação do Studio aceite",
  "governance.audit.actionType.studio_release_dispute_rejected":
    "Contestação do Studio recusada",
  "governance.audit.actionType.studio_track_marked_explicit":
    "Faixa do Studio marcada como explícita",
  "governance.audit.actionType.studio_track_warning_added":
    "Aviso de conteúdo do Studio adicionado",
  "governance.audit.actionType.studio_copyright_claim_accepted":
    "Reivindicação de direitos de autor aceite",
  "governance.audit.actionType.studio_copyright_claim_declined":
    "Reivindicação de direitos de autor recusada",
  "governance.audit.actionType.studio_copyright_claim_upheld":
    "Reivindicação de direitos de autor mantida",
  "governance.audit.actionType.studio_copyright_claim_rejected":
    "Reivindicação de direitos de autor rejeitada",
  // Acesso antecipado (`early_access_*` no módulo early-access do backend).
  "governance.audit.actionType.early_access_granted":
    "Acesso antecipado ativado",
  "governance.audit.actionType.early_access_revoked":
    "Acesso antecipado retirado",
  "governance.audit.range.today": "Hoje",
  "governance.audit.range.week": "Esta semana",
  "governance.audit.range.quarter": "Este trimestre",
  "governance.audit.emptyTitle": "Nenhuma entrada corresponde",
  "governance.audit.emptyText":
    "Nenhuma ação de moderação corresponde a estes filtros. Tenta alargá-los.",
  "governance.audit.pagerMeta": "A mostrar {start} a {end} de {total} entradas",
  "governance.audit.prevPage": "Página anterior",
  "governance.audit.nextPage": "Página seguinte",
  "governance.audit.entryModal.eyebrow": "Entrada de auditoria",
  "governance.audit.entryModal.actedWhen": "agiu {when}",
  "governance.audit.entryModal.subject": "Assunto",
  "governance.audit.entryModal.reasonGiven": "Motivo dado à pessoa",
  "governance.audit.entryModal.note":
    "A pessoa afetada viu este motivo e teve direito a recorrer. Esta entrada nunca pode ser editada ou eliminada.",

  // ── Candidaturas a parceiro ────────────────────────────────────────────────
  // PRD-266 / PRD-263: ver as notas no catálogo EN.
  "partners.legacyInquiries":
    "As mensagens de parceria enviadas pelo antigo formulário Para Organizações estão na <a>consola de entradas</a>, em Inquéritos, filtradas pelo tipo parceiro.",
  "partnerProfile.name": "Nome da organização",
  "partnerProfile.tier": "Nível de parceria",
  "partnerProfile.since": "Parceiros desde",
  "partnerProfile.eyebrow": "Etiqueta do cartão",
  "partnerProfile.tagline": "Frase de apresentação",
  "partnerProfile.desc": "Descrição curta",
  "partnerProfile.city": "Cidade",
  "partnerProfile.regionLabel": "Etiqueta de região",
  "partnerProfile.phone": "Telefone",
  "partnerProfile.phoneNote": "Quando ligar",
  "partnerProfile.email": "Email de contacto",
  "partnerProfile.website": "Site",
  "partnerProfile.address": "Morada",
  "partners.title": "Candidaturas a parceiro · <em>revisão</em>",
  "partners.header.title": "Quem quer ser <em>parceiro</em>",
  "partners.header.sub":
    "Organizações que se candidataram a parceria com a QueerPulse. Lê o que fazem e depois aprova-as para a página pública de parceiros ou deixa a candidatura de lado, com uma nota que vão ler.",
  "partners.forbidden": "Esta fila é apenas para administração.",
  "partners.loadError": "A fila não carregou desta vez. Tenta novamente.",
  "partners.errorToast":
    "Não foi possível guardar essa decisão. Tenta novamente",
  "partners.approvedToast": "{name} é agora parceira da QueerPulse",
  "partners.rejectedToast": "A candidatura de {name} foi arquivada",
  "partners.emptyText": "Nada à espera. Todas as candidaturas já têm decisão.",
  "partners.card.noteLabel": "Uma nota para {name} (opcional)",
  "partners.card.notePlaceholder":
    "O que ajudaria a candidatarem-se de novo, ou porque não é boa altura.",
  "partners.card.backCta": "Voltar",
  "partners.card.setAsideCta": "Deixar de lado",
  "partners.card.approveCta": "Aprovar como parceira",

  // ── Painel de moderação (/mod/:slug) ───────────────────────────────────────
  "modPanel.pageTitle": "Ferramentas de moderação",
  "modPanel.adminPageTitle": "Painel de moderação",
  "modPanel.tabs.requests": "Pedidos",
  "modPanel.tabs.reports": "Denúncias",
  "modPanel.tabs.members": "Pessoas",
  "modPanel.tabs.settings": "Definições",
  "modPanel.notFound.title": "Comunidade não encontrada",
  "modPanel.notFound.description":
    "Não encontrámos essa comunidade. Pode ter sido arquivada.",

  "modPanel.requests.searchPlaceholder": "Procurar por nome…",
  "modPanel.requests.approveAllCta": "Aprovar todos ({count})",
  "modPanel.requests.sectionLabel": "Pedidos",
  // ENG-41: chegar a um pedido para além da primeira página da fila.
  "modPanel.requests.loadMore": "Carregar mais pedidos",
  "modPanel.requests.loadingMore": "A carregar…",
  "modPanel.requests.emptyTitle": "Sem pedidos à espera",
  "modPanel.requests.emptyDesc":
    "Está tudo em dia. Os novos pedidos vão aparecer aqui.",
  "modPanel.requests.requestedAgo": "Pedido feito há {time}",
  "modPanel.requests.approveCta": "Aprovar",
  "modPanel.requests.declineCta": "Recusar",
  "modPanel.requests.approveAriaLabel": "Aprovar {name}",
  "modPanel.requests.declineAriaLabel": "Recusar {name}",
  "modPanel.requests.approvedToast": "Aprovámos {name}. Dá-lhe as boas-vindas.",
  "modPanel.requests.declinedToast":
    "O pedido de {name} não foi aprovado desta vez.",
  "modPanel.requests.approvedAllToast":
    "Todos os {count} pedidos foram aprovados. A comunidade cresce.",

  "modPanel.reports.sectionLabel": "Publicações denunciadas",
  "modPanel.reports.emptyTitle": "Tudo limpo",
  "modPanel.reports.emptyDesc":
    "Nada foi sinalizado. A comunidade cuida de si própria.",
  "modPanel.reports.metaLine":
    "De {author} · sinalizado por {reporter} · {time}",
  "modPanel.reports.metaLiveLine": "Sinalizado · {time}",
  "modPanel.requests.toolbarLabel": "Pesquisar e aprovar pedidos",
  "modPanel.members.toolbarLabel": "Pesquisar e filtrar pessoas",
  "modPanel.reports.removeCta": "Remover publicação",
  "modPanel.reports.dismissCta": "Rejeitar",
  "modPanel.reports.escalationNote":
    "Aqui podes remover uma publicação ou rejeitar uma denúncia. Avisos, suspensões e escalonamentos são decididos pela equipa de moderação da QueerPulse, e todas as denúncias abertas já estão na fila dela.",
  "modPanel.reports.replyNote":
    "Esta denúncia é sobre uma resposta. Podes rejeitá-la aqui, e a remoção da resposta faz-se na conversa.",
  "modPanel.reports.openInQueueCta": "Abrir na fila de moderação",
  "modPanel.reports.removedToast": "Publicação removida e denúncia encerrada.",
  "modPanel.reports.removeErrorToast":
    "Não foi possível remover essa publicação",
  "modPanel.reports.dismissedToast":
    "Denúncia rejeitada. A publicação continua no lugar.",

  "modPanel.members.searchPlaceholder": "Procurar pessoas…",
  "modPanel.members.roleFilter.all": "Todas",
  "modPanel.members.roleFilter.mod": "Moderação",
  "modPanel.members.roleFilter.member": "Pessoas",
  "modPanel.members.sectionLabel": "Pessoas",
  "modPanel.members.makeModCta": "Tornar moderadora",
  "modPanel.members.removeModCta": "Retirar da moderação",
  "modPanel.members.removeCta": "Remover",
  "modPanel.members.makeModAriaLabel": "Tornar moderadora: {name}",
  "modPanel.members.removeModAriaLabel": "Retirar da moderação: {name}",
  "modPanel.members.removeAriaLabel": "Remover {name}",
  "modPanel.members.ownerTag": "Fundadora",
  "modPanel.members.promotedToast": "Agora {name} é pessoa moderadora.",
  "modPanel.members.demotedToast": "{name} deixou de fazer parte da moderação.",
  "modPanel.members.removedToast": "Removemos {name} da comunidade.",

  "modPanel.settings.nameLabel": "Nome da comunidade",
  "modPanel.settings.descLabel": "Descrição",
  "modPanel.settings.descPlaceholder":
    "Descreve brevemente do que se trata esta comunidade…",
  "modPanel.settings.modeLabel": "Modo de adesão",
  "modPanel.settings.mode.open": "Aberta",
  "modPanel.settings.mode.request": "Pedido para entrar",
  "modPanel.settings.mode.invite": "Só por convite",
  "modPanel.settings.rulesLabel": "Regras da comunidade",
  "modPanel.settings.rulesPlaceholder": "Escreve as regras, uma por linha…",
  "modPanel.settings.saveCta": "Guardar definições",
  "modPanel.settings.savedToast": "Definições da comunidade guardadas.",
  "modPanel.settings.errorToast":
    "Não foi possível concluir. Tenta novamente dentro de momentos.",
  "modPanel.settings.cancel": "Cancelar",
  "modPanel.settings.dangerZone": "Zona de risco",
  "modPanel.settings.irreversible": "Ações irreversíveis",
  "modPanel.settings.archive.title": "Arquivar comunidade",
  "modPanel.settings.archive.desc":
    "Encerra a comunidade. As pessoas mantêm o histórico, mas ela sai da descoberta e ninguém pode publicar.",
  "modPanel.settings.archive.cta": "Arquivar",
  "modPanel.settings.archive.toast": "Comunidade arquivada.",
  "modPanel.settings.archive.confirm.title": "Arquivar esta comunidade?",
  "modPanel.settings.archive.confirm.body":
    "Isto encerra a comunidade para todas as pessoas. Mantêm o histórico, mas ela desaparece da descoberta e ninguém pode publicar. Só tu, como fundadora, podes fazer isto.",
  "modPanel.settings.archive.confirm.cta": "Sim, arquivar",
  "modPanel.settings.transfer.modal.pickLabel":
    "Escolhe a quem oferecer a gestão",
  "modPanel.settings.transfer.modal.emptyTitle": "Ainda não há a quem entregar",
  "modPanel.settings.transfer.modal.emptyDesc":
    "Precisas de pelo menos mais uma pessoa na comunidade antes de poderes oferecer a gestão.",

  // ── Rede de votos de confiança (visualização da rede de confiança) ─────────
  "vouchGraph.modes.network": "Rede",
  "vouchGraph.loadError.title": "A rede de confiança não carregou",
  "vouchGraph.loadError.body":
    "A falha é do nosso lado, por isso o grafo está vazio porque nada chegou. Tenta de novo.",
  "vouchGraph.modes.scenes": "Cenas",
  "vouchGraph.modes.safety": "Segurança",
  "vouchGraph.pathbar.stepPath_one": "Caminho de confiança de {count} passo:",
  "vouchGraph.pathbar.stepPath_other":
    "Caminho de confiança de {count} passos:",
  "vouchGraph.pathbar.noPath":
    "Sem caminho de confiança ativo entre {a} e {b} neste ponto da cronologia",
  "vouchGraph.pathbar.fromHint":
    "Caminho a partir de {name}. Shift-clique numa segunda pessoa",
  "vouchGraph.pathbar.clearCta": "Limpar caminho",

  "vouchGraph.legend.safety.ring": "Anel suspeito",
  "vouchGraph.legend.safety.isolated": "Isolada em confiança",
  "vouchGraph.legend.safety.reported": "Tem denúncias",
  "vouchGraph.legend.safety.withdrawn": "Voto de confiança retirado",
  "vouchGraph.legend.plain.trusted": "De confiança",
  "vouchGraph.legend.plain.verified": "Verificada",
  "vouchGraph.legend.plain.mutual": "Voto de confiança mútuo",
  "vouchGraph.legend.plain.invited": "Convidou",
  "vouchGraph.legend.plain.vouched": "Deu um voto de confiança depois",
  "vouchGraph.legend.plain.withdrawn": "Voto de confiança retirado",
  "vouchGraph.legend.plain.anonymous": "Anónima",
  "vouchGraph.legend.plain.private": "Rede privada",

  "vouchGraph.relationship.collaborated": "Colaborámos",
  "vouchGraph.relationship.friends": "Amizade",
  "vouchGraph.relationship.group": "Mesmo grupo",
  "vouchGraph.relationship.met_through": "Conhecemo-nos na QueerPulse",
  "vouchGraph.relationship.neighbours": "Vizinhança",

  "vouchGraph.edgeKind.invite": "Convidou",
  "vouchGraph.edgeKind.vouch": "Deu um voto de confiança depois",

  "vouchGraph.modal.ariaLabel": "Rede de confiança",
  "vouchGraph.modal.eyebrow": "Rede de confiança",
  "vouchGraph.modal.legendToggle": "Legenda",
  "vouchGraph.modal.replayCta": "Rever",
  "vouchGraph.modal.replayStart": "Antes de qualquer voto de confiança",
  "vouchGraph.modal.timeCutAriaLabel": "Linha do tempo dos votos de confiança",
  "vouchGraph.modal.verifyToast": "Verificámos {name}.",
  "vouchGraph.modal.verifyFailedToast":
    "Não foi possível guardar. Verifica a ligação e tenta de novo.",
  "vouchGraph.modal.privateToast": "Esta pessoa mantém a rede privada",
  "vouchGraph.modal.loadingTitle": "A carregar rede de confiança…",
  "vouchGraph.modal.emptyTitle": "Ainda sem rede de confiança",
  "vouchGraph.modal.emptyBody":
    "Esta pessoa ainda não tem votos de confiança registados.",
  "vouchGraph.modal.truncatedNotice":
    "A mostrar os 500 membros mais próximos de {name}. Procura para chegares a mais alguém.",

  "vouchGraph.inspector.emptyTitle": "Escolhe alguém",
  "vouchGraph.inspector.emptyBody":
    "Clica num nó para ver quem confia nessa pessoa e em que se baseia essa confiança. Faz duplo clique para percorrer a rede a partir daí.",
  "vouchGraph.inspector.sealed":
    "Identidade anterior selada, só o nome escolhido",
  "vouchGraph.inspector.ringBanner.title":
    "Parte de um anel de votos de confiança suspeito",
  "vouchGraph.inspector.isolationBanner.title": "Isolamento de confiança",
  "vouchGraph.inspector.isolationBanner.body":
    "Todos os votos de confiança desta pessoa vêm de contas novas na nossa comunidade ou sinalizadas. Verifica com cuidado redobrado.",
  "vouchGraph.inspector.reportsBanner.title_one": "{count} denúncia registada",
  "vouchGraph.inspector.reportsBanner.title_other":
    "{count} denúncias registadas",
  "vouchGraph.inspector.reportsBanner.body":
    "Consulta o histórico de moderação desta pessoa antes de agires.",
  "vouchGraph.inspector.privateBanner.title": "Rede mantida privada",
  "vouchGraph.inspector.privateBanner.body":
    "Esta pessoa escolheu esconder a sua rede de votos de confiança. Respeita isso. Não tentes contornar.",
  "vouchGraph.inspector.none": "Ainda nenhum.",
  "vouchGraph.inspector.mutualTag": "mútuo",
  "vouchGraph.inspector.affectedTitle": "Se removesses {name}",
  "vouchGraph.inspector.affectedCount_one":
    "{count} pessoa perderia um voto de confiança desta pessoa.",
  "vouchGraph.inspector.affectedCount_other":
    "{count} pessoas perderiam um voto de confiança desta pessoa.",
  "vouchGraph.inspector.useAsVerificationCta": "Usar como base de verificação",
  "vouchGraph.inspector.verifiedCta": "Verificado",
  "vouchGraph.inspector.citeCta": "Citar",
  "vouchGraph.inspector.expandCta": "Expandir rede",
  "vouchGraph.inspector.collapseCta": "Colapsar rede",

  "vouchGraph.citeDialog.title": "Citar prova: {name}",
  "vouchGraph.citeDialog.description":
    "Anexa uma nota ao registo de auditoria desta pessoa. Pessoas moderadoras e administradoras que consultem o seu histórico vão vê-la.",
  "vouchGraph.citeDialog.noteLabel": "Nota de prova",
  "vouchGraph.citeDialog.confirmCta": "Citar",
  "vouchGraph.citeDialog.defaultNoteWithEdge":
    "Voto de confiança entre {focusName} e {personName}, {relation}, confirmado em {when}.",
  "vouchGraph.citeDialog.defaultNoteNoEdge":
    "Rede de confiança de {personName} revista no inspetor do grafo, confirmado em {when}.",
  "vouchGraph.citeDialog.relationMutual": "mútuo",
  "vouchGraph.citeDialog.relationVouched": "voto de confiança unilateral",
  "vouchGraph.citeDialog.successToast":
    "{name} foi citada(o) no registo de auditoria.",
  "vouchGraph.citeDialog.failedToast":
    "Não foi possível guardar. Verifica a ligação e tenta de novo.",

  "vouchGraph.tooltip.vouchesIn_one": "{count} voto de confiança recebido",
  "vouchGraph.tooltip.vouchesIn_other": "{count} votos de confiança recebidos",
  "vouchGraph.tooltip.vouchesOut_one": "{count} dado",
  "vouchGraph.tooltip.vouchesOut_other": "{count} dados",
  "vouchGraph.tooltip.joinedPrefix": "entrou em {when}",
  "vouchGraph.tooltip.hint":
    "clica para inspecionar · duplo clique para recentrar",
  "vouchGraph.tooltip.withdrawn": "retirado em {date}",

  "vouchGraph.canvas.hint.plain":
    "Arrasta para mover · roda para ampliar · duplo clique para percorrer · shift-clique em duas pessoas para um caminho",
  "vouchGraph.canvas.hint.clusters":
    "Vista de cenas: os nós são coloridos pela comunidade de cada pessoa.",
  "vouchGraph.canvas.hint.safety":
    "Vista de segurança: anéis, isolamento e denúncias ficam à vista. Os grupos vermelhos são ciclos fechados de votos de confiança.",
  "vouchGraph.canvas.zoomIn": "Ampliar",
  "vouchGraph.canvas.zoomOut": "Reduzir",
  "vouchGraph.canvas.fitToView": "Ajustar à vista",
  "vouchGraph.canvas.resetLayout": "Repor disposição",

  "vouchGraph.preview.ariaLabel_one":
    "Rede de confiança de {name}: {count} voto de confiança direto",
  "vouchGraph.preview.ariaLabel_other":
    "Rede de confiança de {name}: {count} votos de confiança diretos",
  "vouchGraph.preview.legend.inbound": "Confiam nesta pessoa",
  "vouchGraph.preview.legend.outbound": "Esta pessoa dá votos de confiança",
  "vouchGraph.preview.legend.mutual": "Mútuo",
  "vouchGraph.modes.invites": "Convites",
  "vouchGraph.modes.safetyBadgeAria_one": "{count} caso para rever",
  "vouchGraph.modes.safetyBadgeAria_other": "{count} casos para rever",
  "vouchGraph.modes.ariaLabel": "Vista da rede",
  "vouchGraph.search.placeholder": "Procurar membro…",
  "vouchGraph.search.ariaLabel":
    "Encontra uma pessoa neste grafo ou em toda a QueerPulse",
  "vouchGraph.search.groupInGraph": "Neste grafo",
  "vouchGraph.search.groupAllMembers": "Todos os membros",
  "vouchGraph.search.noMatches": "Nenhum membro corresponde a esse nome.",
  "vouchGraph.search.searching": "A procurar em todos os membros…",
  "vouchGraph.search.typeMore":
    "Escreve duas letras para procurar em todos os membros.",
  "vouchGraph.search.matchCount_one": "{count} correspondência neste grafo",
  "vouchGraph.search.matchCount_other": "{count} correspondências neste grafo",
  "vouchGraph.search.clearCta": "Limpar pesquisa",
  "vouchGraph.filters.openCta": "Filtrar rede",
  "vouchGraph.filters.activeCount_one": "{count} filtro ativo",
  "vouchGraph.filters.activeCount_other": "{count} filtros ativos",
  "vouchGraph.filters.title": "Filtrar a rede",
  "vouchGraph.filters.standing": "Estado",
  "vouchGraph.filters.standing.trusted": "De confiança",
  "vouchGraph.filters.standing.warned": "Com aviso",
  "vouchGraph.filters.standing.new": "Nova",
  "vouchGraph.filters.standing.flagged": "Sinalizada",
  "vouchGraph.filters.scene": "Cena",
  "vouchGraph.filters.sceneAll": "Todas as cenas",
  "vouchGraph.filters.verifiedOnly": "Só membros verificados",
  "vouchGraph.filters.dateRange": "Data da conexão",
  "vouchGraph.filters.dateFrom": "De",
  "vouchGraph.filters.dateTo": "Até",
  "vouchGraph.filters.dateAnyTime": "Qualquer altura",
  "vouchGraph.filters.dateLast3Months": "Últimos 3 meses",
  "vouchGraph.filters.dateLast12Months": "Últimos 12 meses",
  "vouchGraph.filters.dateCustom": "Personalizado",
  "vouchGraph.filters.edgeKinds": "Tipo de conexão",
  "vouchGraph.filters.edgeKind.invite": "Convites",
  "vouchGraph.filters.edgeKind.vouch": "Votos de confiança",
  "vouchGraph.filters.edgeKind.mutual": "Votos de confiança mútuos",
  "vouchGraph.filters.hideWithdrawn": "Esconder votos de confiança retirados",
  "vouchGraph.filters.clearCta": "Limpar filtros",
  "vouchGraph.filters.closeCta": "Fechar filtros",
  "vouchGraph.filters.emptyResult":
    "Ninguém corresponde a estes filtros. Limpa um filtro para veres mais da rede.",
  "vouchGraph.actions.listViewCta": "Ver como lista",
  "vouchGraph.actions.graphViewCta": "Ver como grafo",
  "vouchGraph.actions.copyLinkCta": "Copiar link da vista",
  "vouchGraph.actions.copyLinkToast":
    "Link copiado. Qualquer pessoa da equipa de administração pode abrir esta vista.",
  "vouchGraph.actions.copyLinkFailedToast":
    "Não deu para copiar o link. Copia-o da barra de endereço.",
  "vouchGraph.actions.downloadPngCta": "Descarregar PNG",
  "vouchGraph.actions.downloadSvgCta": "Descarregar SVG",
  "vouchGraph.actions.exportFailedToast":
    "A imagem não foi descarregada. Tenta de novo.",
  "vouchGraph.actions.menuAriaLabel": "Opções da vista",
  "vouchGraph.actions.shareMenuCta": "Partilhar ou descarregar esta vista",
  "vouchGraph.modal.replayFull_one": "Rede completa · {count} conexão",
  "vouchGraph.modal.replayFull_other": "Rede completa · {count} conexões",
  "vouchGraph.canvas.hint.keyboard":
    "Teclas: Enter seleciona · Shift+Enter escolhe um extremo do caminho · W percorre a rede a partir daí",
  "vouchGraph.canvas.hint.plainNoPath":
    "Arrasta para mover · roda para ampliar · duplo clique para percorrer",
  "vouchGraph.canvas.hint.touch":
    "Arrasta para mover · toca para selecionar · toca duas vezes para percorrer a rede a partir daí · amplia com os botões",
  "vouchGraph.canvas.hint.toggle": "Mostrar dicas do grafo",
  "vouchGraph.canvas.bubbleLabel_one": "{count} convite",
  "vouchGraph.canvas.bubbleLabel_other": "{count} convites",
  "vouchGraph.canvas.bubbleAria_one":
    "Mostrar {count} pessoa que entrou com um convite de {name}",
  "vouchGraph.canvas.bubbleAria_other":
    "Mostrar {count} pessoas que entraram com um convite de {name}",
  "vouchGraph.canvas.bubbleCollapseLabel": "Esconder convites",
  "vouchGraph.canvas.bubbleCollapseAria_one":
    "Esconder a {count} pessoa que entrou com um convite de {name}",
  "vouchGraph.canvas.bubbleCollapseAria_other":
    "Esconder as {count} pessoas que entraram com um convite de {name}",
  "vouchGraph.canvas.svgLabel": "Grafo da rede de confiança de {name}",
  "vouchGraph.tooltip.hintKeyboard":
    "Enter para inspecionar · W para percorrer a partir daqui",
  "vouchGraph.summary.people_one": "A rede de {name} mostra {count} pessoa.",
  "vouchGraph.summary.people_other": "A rede de {name} mostra {count} pessoas.",
  "vouchGraph.summary.relations":
    "Mútuos: {mutual}. Deram um voto de confiança a {name}: {vouchedBy}. Receberam um voto de confiança de {name}: {vouchedFor}. Entraram com um convite de {name}: {invited}.",
  "vouchGraph.summary.cases_one": "{count} alerta de segurança à vista.",
  "vouchGraph.summary.cases_other": "{count} alertas de segurança à vista.",
  "vouchGraph.summary.path": "Caminho de confiança: {sentence}",
  "vouchGraph.path.first.vouch": "{from} deu um voto de confiança a {to}",
  "vouchGraph.path.first.invite": "{from} convidou {to}",
  "vouchGraph.path.first.vouchBackward":
    "{from} recebeu um voto de confiança de {to}",
  "vouchGraph.path.first.inviteBackward":
    "{from} entrou com um convite de {to}",
  "vouchGraph.path.next.vouch": "que deu um voto de confiança a {to}",
  "vouchGraph.path.next.invite": "que convidou {to}",
  "vouchGraph.path.next.vouchBackward":
    "que recebeu um voto de confiança de {to}",
  "vouchGraph.path.next.inviteBackward": "que entrou com um convite de {to}",
  "vouchGraph.path.undirected": "Caminho sem direção: {sentence}",
  "vouchGraph.window.underHour": "uma hora",
  "vouchGraph.window.hours_one": "{count} hora",
  "vouchGraph.window.hours_other": "{count} horas",
  "vouchGraph.window.days_one": "{count} dia",
  "vouchGraph.window.days_other": "{count} dias",
  "vouchGraph.inspector.accountKind.founder": "Membro fundador",
  "vouchGraph.inspector.accountKind.staff": "Equipa",
  "vouchGraph.inspector.accountKind.system": "Conta da plataforma",
  "vouchGraph.inspector.ringBanner.bodyWindow_one":
    "{count} conta criada em {window}, a dar votos de confiança só dentro do ciclo: um ciclo fechado sem confiança externa.",
  "vouchGraph.inspector.ringBanner.bodyWindow_other":
    "{count} contas criadas em {window}, a darem votos de confiança apenas entre si: um ciclo fechado sem confiança externa.",
  "vouchGraph.inspector.ringBanner.sharedVouchers":
    "Também receberam votos de confiança de {names}.",
  "vouchGraph.inspector.ringBanner.noSharedVouchers":
    "Ninguém fora do ciclo lhes dá um voto de confiança.",
  "vouchGraph.inspector.ringBanner.showLoopCta": "Mostrar o ciclo",
  "vouchGraph.inspector.isolationBanner.causesTitle":
    "Os votos de confiança vêm de",
  "vouchGraph.inspector.isolationBanner.reason.new_one": "entrou no último dia",
  "vouchGraph.inspector.isolationBanner.reason.new_other":
    "entrou nos últimos {count} dias",
  "vouchGraph.inspector.isolationBanner.reason.flagged": "sinalizada",
  "vouchGraph.inspector.isolationBanner.reason.ring": "num anel suspeito",
  "vouchGraph.inspector.isolationBanner.causeLine": "{name} ({reason})",
  "vouchGraph.inspector.trackRecord.title": "Historial",
  "vouchGraph.inspector.trackRecord.given_one":
    "Deu um voto de confiança a {count} pessoa",
  "vouchGraph.inspector.trackRecord.given_other":
    "Deu votos de confiança a {count} pessoas",
  "vouchGraph.inspector.trackRecord.flagged_one":
    "{count} sinalizada ou suspensa depois",
  "vouchGraph.inspector.trackRecord.flagged_other":
    "{count} sinalizadas ou suspensas depois",
  "vouchGraph.inspector.trackRecord.clean":
    "Nenhuma sinalizada ou suspensa depois",
  "vouchGraph.inspector.trackRecord.compact":
    "{flagged} de {given} sinalizadas ou suspensas depois",
  "vouchGraph.inspector.affected.soleTitle_one":
    "{count} pessoa perderia o único voto de confiança:",
  "vouchGraph.inspector.affected.soleTitle_other":
    "{count} pessoas perderiam o único voto de confiança:",
  "vouchGraph.inspector.affected.more_one": "e mais {count}",
  "vouchGraph.inspector.affected.more_other": "e mais {count}",
  "vouchGraph.inspector.affected.pendingNote_one":
    "{count} delas é uma pessoa pendente que depende deste voto de confiança.",
  "vouchGraph.inspector.affected.pendingNote_other":
    "{count} delas são pessoas pendentes que dependem deste voto de confiança.",
  "vouchGraph.inspector.affected.receivedStay_one":
    "O voto de confiança que recebeu fica registado.",
  "vouchGraph.inspector.affected.receivedStay_other":
    "Os {count} votos de confiança que recebeu ficam registados.",
  "vouchGraph.inspector.affected.weighCost":
    "Pesa o custo humano antes de agires.",
  "vouchGraph.inspector.story.title": "Como se conecta à rede",
  "vouchGraph.inspector.story.vouchedByList":
    "Recebeu um voto de confiança de {names}",
  "vouchGraph.inspector.story.voucher.plain": "{name} ({when})",
  "vouchGraph.inspector.story.voucher.verified":
    "{name} (identidade verificada, {when})",
  "vouchGraph.inspector.story.lead.invitedBy":
    "Entrou com um convite de {name} em {when}",
  "vouchGraph.inspector.story.more.invitedBy":
    "entrou com um convite de {name}",
  "vouchGraph.inspector.joinPath.title": "Como {name} entrou",
  "vouchGraph.inspector.joinPath.founder": "Membro fundador, cá desde o início",
  "vouchGraph.inspector.joinPath.invite": "Entrou com um convite de {name}",
  "vouchGraph.inspector.joinPath.application":
    "Candidatura aprovada por {name}",
  "vouchGraph.inspector.joinPath.applicationNoReviewer": "Candidatura aprovada",
  "vouchGraph.inspector.joinPath.unknown": "Não temos registo de como entrou",
  "vouchGraph.inspector.joinPath.joinedOn": "Entrou em {when}",
  "vouchGraph.inspector.joinPath.noVouches":
    "Ainda sem votos de confiança, dados ou recebidos.",
  "vouchGraph.inspector.joinPath.showInviterCta": "Mostrar {name} na rede",
  "vouchGraph.inspector.sheet.expandAria": "Mostrar mais sobre esta pessoa",
  "vouchGraph.inspector.sheet.collapseAria": "Mostrar menos",
  "vouchGraph.inspector.tabs.ariaLabel": "Conexões",
  "vouchGraph.inspector.tabs.vouchedByLabel": "Votos recebidos",
  "vouchGraph.inspector.tabs.vouchedForLabel": "Votos dados",
  "vouchGraph.inspector.tabs.invitedLabel": "Convites",
  "vouchGraph.inspector.chip.mutual": "Mútuo",
  "vouchGraph.inspector.chip.invitedThem": "Convidou esta pessoa",
  "vouchGraph.inspector.list.searchPlaceholder": "Filtrar por nome…",
  "vouchGraph.inspector.list.searchAriaLabel":
    "Filtrar estas conexões por nome",
  "vouchGraph.inspector.list.sortLabel": "Ordenar",
  "vouchGraph.inspector.list.sort.name": "Nome de A a Z",
  "vouchGraph.inspector.list.sort.newest": "Mais recentes primeiro",
  "vouchGraph.inspector.list.sort.oldest": "Mais antigos primeiro",
  "vouchGraph.inspector.list.noMatches": "Ninguém com esse nome aqui.",
  "vouchGraph.inspector.list.withdrawnTag": "Retirado",
  "vouchGraph.inspector.list.outsideView_one": "Mais {count} fora desta vista",
  "vouchGraph.inspector.list.outsideView_other":
    "Mais {count} fora desta vista",
  "vouchGraph.triage.title": "Casos para rever",
  "vouchGraph.triage.count_one": "{count} caso aberto",
  "vouchGraph.triage.count_other": "{count} casos abertos",
  "vouchGraph.triage.empty":
    "Nada para rever neste momento. Anéis, pessoas isoladas e contas sinalizadas aparecem aqui.",
  "vouchGraph.triage.listAriaLabel": "Casos por ordem de urgência",
  "vouchGraph.triage.kind.ring": "Anel suspeito",
  "vouchGraph.triage.kind.isolated": "Isolamento de confiança",
  "vouchGraph.triage.kind.flagged": "Conta sinalizada",
  "vouchGraph.triage.reason.ring_one": "{count} conta criada em {window}",
  "vouchGraph.triage.reason.ring_other": "{count} contas criadas em {window}",
  "vouchGraph.triage.reason.ringNoWindow_one": "{count} conta criada",
  "vouchGraph.triage.reason.ringNoWindow_other": "{count} contas criadas",
  "vouchGraph.triage.reason.isolated_one":
    "O único voto de confiança vem de uma conta nova ou sinalizada",
  "vouchGraph.triage.reason.isolated_other":
    "Os {count} votos de confiança vêm de contas novas ou sinalizadas",
  "vouchGraph.triage.reason.flagged_one": "{count} denúncia aberta",
  "vouchGraph.triage.reason.flagged_other": "{count} denúncias abertas",
  "vouchGraph.triage.rowAria": "Centrar a rede em {name}: {reason}",
  "vouchGraph.triage.outsideView": "Fora desta vista",
  "vouchGraph.compare.title": "A comparar {a} e {b}",
  "vouchGraph.compare.pathTitle": "Caminho de confiança",
  "vouchGraph.compare.sharedVouchers": "Votos de confiança em comum",
  "vouchGraph.compare.noSharedVouchers":
    "Ninguém dá um voto de confiança às duas pessoas.",
  "vouchGraph.compare.joinGap_one": "Entraram com {count} dia de diferença",
  "vouchGraph.compare.joinGap_other": "Entraram com {count} dias de diferença",
  "vouchGraph.compare.joinGapSameDay": "Entraram no mesmo dia",
  "vouchGraph.compare.sharedScenes": "Cenas em comum",
  "vouchGraph.compare.noSharedScenes": "Nenhuma cena em comum.",
  "vouchGraph.compare.clearCta": "Limpar comparação",
  "vouchGraph.inviteTree.title": "Quem convidou quem",
  "vouchGraph.inviteTree.groupFounders": "Membros fundadores",
  "vouchGraph.inviteTree.groupOutside":
    "Com convite de alguém fora desta vista",
  "vouchGraph.inviteTree.groupApplications": "Entraram por candidatura",
  "vouchGraph.inviteTree.groupUnknown": "Sem registo de entrada",
  "vouchGraph.inviteTree.invitedCount_one": "convidou {count}",
  "vouchGraph.inviteTree.invitedCount_other": "convidou {count}",
  "vouchGraph.inviteTree.expandAria_one":
    "Mostrar {count} pessoa que entrou com um convite de {name}",
  "vouchGraph.inviteTree.expandAria_other":
    "Mostrar {count} pessoas que entraram com um convite de {name}",
  "vouchGraph.inviteTree.collapseAria":
    "Esconder as pessoas que entraram com um convite de {name}",
  "vouchGraph.inviteTree.showInNetworkCta": "Mostrar na rede",
  "vouchGraph.inviteTree.empty": "Ainda não há convites nesta vista.",
  "vouchGraph.listView.caption": "Todas as pessoas na vista da rede de {name}",
  "vouchGraph.listView.col.name": "Membro",
  "vouchGraph.listView.col.relation": "Conexão",
  "vouchGraph.listView.col.standing": "Estado",
  "vouchGraph.listView.col.joined": "Entrou",
  "vouchGraph.listView.col.flags": "Alertas",
  "vouchGraph.listView.relation.focus": "Em foco",
  "vouchGraph.listView.relation.mutual": "Voto de confiança mútuo",
  "vouchGraph.listView.relation.vouchedBy": "Dá um voto de confiança a {name}",
  "vouchGraph.listView.relation.vouchedFor":
    "Recebe um voto de confiança de {name}",
  "vouchGraph.listView.relation.invited": "Entrou com um convite de {name}",
  "vouchGraph.listView.relation.withdrawnOnly": "Voto de confiança retirado",
  "vouchGraph.listView.relation.secondHop": "Conexão de segundo grau",
  "vouchGraph.listView.selectAria": "Selecionar {name}",
  "vouchGraph.listView.sortByNameCta": "Ordenar por nome",
  "vouchGraph.citeDialog.viewLinkLine": "Vista da rede de confiança: {url}",

  // ── Definições da plataforma (/admin/settings) ────────────────────────────
  "settings.breadcrumb": "Definições",
  "settings.title": "Definições da plataforma",
  "settings.sub":
    "Controlos de emergência para o registo e o acesso. As alterações fazem efeito em cerca de 10 segundos.",
  "settings.tab.access": "Acesso",
  "settings.tab.history": "Histórico",

  "settings.registration.title": "Registo de novas contas",
  "settings.registration.sub":
    "Quando desligado, ninguém consegue criar uma conta nova. Quem já tem conta continua a entrar normalmente.",
  "settings.joinRequests.title": "Pedidos de convite",
  "settings.joinRequests.sub":
    "Quando desligado, o formulário público de “pedir um convite” deixa de aceitar novos pedidos.",
  "settings.closedMessage.label":
    "Mensagem mostrada quando os registos estão fechados",
  "settings.closedMessage.placeholder":
    "Explica em poucas palavras porque é que os registos estão em pausa.",

  "settings.lockdown.title": "Bloqueio da plataforma",
  "settings.lockdown.sub":
    "Bloqueia a plataforma para toda a gente, exceto tu e outras pessoas da administração. As pessoas da comunidade continuam com sessão iniciada e veem um ecrã de manutenção.",
  "settings.lockdown.allowMods": "Também deixar passar a moderação",
  "settings.lockdown.allowModsSub":
    "Útil durante um incidente. Quem modera costuma ser quem está a resolvê-lo.",
  "settings.lockdown.message.label": "Mensagem de manutenção",
  "settings.lockdown.message.placeholder":
    "O que as pessoas vão ver enquanto a plataforma estiver bloqueada.",
  "settings.lockdown.youKeepAccess":
    "És administração, por isso vais manter acesso total.",

  "settings.presets.label": "Começar a partir de um modelo",
  "settings.presets.hint":
    "Os modelos preenchem a caixa. Edita à vontade antes de guardar.",

  // Modelos de mensagem para o bloqueio. Escolher um PREENCHE a caixa de texto;
  // o valor guardado é sempre texto livre, por isso o backend nunca precisa de
  // saber que os modelos existem.
  "settings.presets.lockdown.scheduled.label": "Manutenção agendada",
  "settings.presets.lockdown.scheduled.body":
    "A QueerPulse está em baixo para uma manutenção planeada. Voltamos em breve. Obrigade pela paciência.",
  "settings.presets.lockdown.emergency.label": "Manutenção de emergência",
  "settings.presets.lockdown.emergency.body":
    "Tirámos a QueerPulse do ar por breves instantes para resolver um problema inesperado. Estamos a tratar disso.",
  "settings.presets.lockdown.security.label": "Incidente de segurança",
  "settings.presets.lockdown.security.body":
    "A QueerPulse está temporariamente bloqueada enquanto investigamos uma questão de segurança. A tua conta está segura; partilhamos mais informação assim que pudermos.",
  "settings.presets.lockdown.spam.label": "Onda de spam / abuso",
  "settings.presets.lockdown.spam.body":
    "Pausámos a plataforma enquanto limpamos uma onda de contas de spam. Voltamos muito em breve.",
  "settings.presets.lockdown.deploy.label": "A publicar uma atualização",
  "settings.presets.lockdown.deploy.body":
    "Estamos a lançar uma atualização. A QueerPulse volta dentro de alguns minutos.",
  "settings.presets.lockdown.safety.label": "Pausa por segurança da comunidade",
  "settings.presets.lockdown.safety.body":
    "A QueerPulse está em pausa enquanto a equipa trata de uma questão de segurança da comunidade. Vamos atualizar todas as pessoas diretamente.",

  "settings.presets.closed.spam.label": "Resposta a spam",
  "settings.presets.closed.spam.body":
    "Os novos registos estão em pausa enquanto lidamos com uma onda de contas de spam. Volta a passar por aqui em breve.",
  "settings.presets.closed.capacity.label": "Na capacidade máxima",
  "settings.presets.closed.capacity.body":
    "Pausámos temporariamente os novos registos enquanto damos atenção à comunidade que já cá está. Obrigade pela paciência.",
  "settings.presets.closed.review.label": "Revisão do processo",
  "settings.presets.closed.review.body":
    "Os novos registos estão em pausa enquanto revemos a forma como acolhemos pessoas novas. Reabrimos em breve.",

  // Modal de confirmação — ativar o bloqueio derruba a plataforma inteira.
  "settings.confirm.enable.eyebrow": "Confirmar",
  "settings.confirm.enable.title": "Bloquear a plataforma?",
  "settings.confirm.enable.body":
    "Todas as pessoas ficam bloqueadas de imediato e veem a tua mensagem de manutenção. Continuam com sessão iniciada, por isso levantar o bloqueio restaura o acesso a todas sem ninguém ter de voltar a autenticar-se.",
  "settings.confirm.enable.messagePreview": "Vão ver:",
  "settings.confirm.enable.cta": "Bloquear a plataforma",
  "settings.confirm.disable.eyebrow": "Confirmar",
  "settings.confirm.disable.title": "Levantar o bloqueio?",
  "settings.confirm.disable.body":
    "A plataforma reabre para toda a gente em cerca de 10 segundos.",
  "settings.confirm.disable.cta": "Levantar o bloqueio",

  "settings.banner.title": "A plataforma está bloqueada.",
  "settings.banner.sub": "Só a administração consegue aceder agora.",
  "settings.banner.cta": "Terminar o bloqueio",

  "settings.note.label": "Nota (opcional)",
  "settings.note.placeholder": "Porque estás a fazer esta alteração?",
  "settings.note.hint": "Aplica-se à próxima alteração que guardares acima.",
  "settings.saveError": "Não foi possível guardar. Nada foi alterado.",

  "settings.history.title": "Alterações recentes",
  "settings.history.empty": "Ainda não há alterações.",
  "settings.history.error": "Não foi possível carregar as alterações recentes.",
  "settings.history.by": "por {actor}",
  "settings.history.unknownActor":
    "uma pessoa administradora entretanto eliminada",
  "settings.history.on": "ligado",
  "settings.history.off": "desligado",
  "settings.history.cleared": "vazio",
  "settings.history.changed": "{setting}: de {from} para {to}",
  "settings.history.truncatedNotice":
    "A mostrar {shown} de {total} alterações, das mais recentes para as mais antigas. As entradas mais antigas não estão nesta página.",

  "settings.key.registrationEnabled": "Registo",
  "settings.key.joinRequestsEnabled": "Pedidos de convite",
  "settings.key.lockdownEnabled": "Bloqueio",
  "settings.key.lockdownAllowsModerators": "Moderação durante o bloqueio",
  "settings.key.lockdownMessage": "Mensagem de manutenção",
  "settings.key.registrationClosedMessage": "Mensagem de registos fechados",
  "settings.key.announcementEnabled": "Faixa de aviso",
  "settings.key.announcementMessage": "Mensagem da faixa de aviso",
  "settings.key.announcementExpiresAt": "Validade da faixa de aviso",

  // ── Faixa de aviso em todo o site (ADM-25) ────────────────────────────────
  "settings.announcement.title": "Faixa de aviso",
  "settings.announcement.sub":
    "Mostrada a todas as pessoas visitantes no topo do site, com ou sem sessão iniciada.",
  "settings.announcement.message.label": "Mensagem da faixa",
  "settings.announcement.message.placeholder":
    "ex.: Manutenção agendada esta noite, das 22h à meia-noite (UTC).",
  "settings.announcement.message.hint":
    "Editar isto volta a mostrar a faixa a quem já a tinha dispensado.",
  "settings.announcement.expiresAt.label":
    "Ocultar automaticamente após (opcional)",
  "settings.announcement.expiresAt.hint":
    "Depois desta hora, a faixa deixa de aparecer mesmo que o interruptor acima continue ligado.",
  "settings.header.title": "Definições da <em>plataforma</em>",

  // ── Contas de sistema (bots) ──────────────────────────────────────────────
  "bots.title": "Contas de sistema",
  "bots.subtitle": "As vozes que não são uma pessoa. Mantém-nas atualizadas.",
  "bots.empty": "Ainda não há contas de sistema.",
  "bots.edit": "Editar",
  "bots.editTitle": "Editar {name}",
  "bots.field.firstName": "Nome a mostrar",
  "bots.field.lastName": "Apelido (opcional)",
  "bots.field.username": "Identificador",
  "bots.field.pronouns": "Pronomes",
  "bots.field.tagline": "Frase de apresentação",
  "bots.field.location": "Localização",
  "bots.field.bio": "Biografia",
  "bots.field.avatar": "Avatar",
  "bots.field.socials": "Ligações",
  "bots.socials.platform": "Plataforma",
  "bots.socials.handle": "URL ou identificador",
  "bots.socials.add": "Adicionar ligação",
  "bots.socials.remove": "Remover ligação",
  "bots.avatar.change": "Mudar foto",
  "bots.avatar.uploading": "A carregar…",
  "bots.save": "Guardar alterações",
  "bots.cancel": "Cancelar",
  "bots.saved": "Guardado. {name} está atualizada.",
  "bots.saveFailed":
    "Não foi possível guardar. Verifica a ligação e tenta de novo.",
  "bots.usernameTaken": "Esse identificador já está a ser usado.",
  "bots.header.title": "Contas de <em>sistema</em>",

  // ── Escalões de parceria (/admin/org-tiers) — página, formulário, linhas ───
  // NOMES de escalões/parceiros ficam em inglês — conteúdo DTO da API. O
  // eyebrow "Parcerias" reutiliza partners.header.eyebrow.
  "orgTier.title": "Escalões de <em>parceria</em>",
  "orgTier.header.sub":
    "Todos os escalões da página Para Organizações, publicados ou ainda em rascunho: cria um, mantém os preços e o texto atualizados, e controla o que está publicado.",
  "orgTier.newCta": "Novo escalão",
  "orgTier.form.editEyebrow": "Editar escalão",
  "orgTier.form.editTitle": "Editar escalão",
  "orgTier.form.createTitle": "Criar um escalão de parceria",
  "orgTier.form.createCta": "Criar escalão",
  "orgTier.loadError":
    "A lista de escalões não carregou de momento. Tenta novamente.",
  "orgTier.empty":
    "Ainda não há escalões. Usa Novo escalão para criar o primeiro.",
  "orgTier.delete.title": "Remover {name}?",
  "orgTier.delete.confirmCta": "Remover escalão",
  "orgTier.delete.body":
    "Isto remove-o da lista pública de escalões de parceria e do painel de administração. Não pode ser desfeito.",
  "orgTier.toast.updated": "{name} foi atualizado",
  "orgTier.toast.created": "{name} foi criado",
  "orgTier.toast.removed": "{name} foi removido",
  "orgTier.field.name": "Nome",
  "orgTier.field.price": "Preço",
  "orgTier.field.pricePeriod": "Período do preço",
  // "Dek" é a linha descritiva por baixo do nome do escalão — sem termo pt
  // comum, fica "Subtítulo".
  "orgTier.field.dek": "Subtítulo",
  "orgTier.field.bullets": "Tópicos",
  "orgTier.field.bulletsHint": "Um tópico por linha.",
  "orgTier.field.footnote": "Nota de rodapé",
  "orgTier.field.cta": "Botão de ação",
  "orgTier.field.ctaLabel": "Texto do botão de ação",
  "orgTier.field.ctaTarget": "Destino do botão de ação",
  "orgTier.field.sortOrder": "Ordem",
  // Etiquetas de opção do comportamento do botão; o valor guardado é um id
  // canónico (toast/link/propose), nunca esta etiqueta.
  "orgTier.ctaOption.link": "Ligação: navega para um destino",
  "orgTier.ctaOption.propose": "Propor: abre o fluxo de contacto",
  "orgTier.toggle.featured.sub": "Destacado como o escalão recomendado.",
  "orgTier.toggle.published.sub": "Visível na página Para Organizações.",

  // ── AdminOrgTierFormFields.tsx — editor de escalões para organizações ──────
  "orgTier.field.priceDisplay.placeholder": "ex.: 2,4 mil € ou Personalizado",
  "orgTier.field.pricePeriod.placeholder": "ex.: por ano",
  "orgTier.field.ctaTarget.placeholder":
    "Usado apenas quando o botão de ação é uma ligação",
  "orgTier.toggle.featured.title": "Em destaque",
  "orgTier.toggle.published.title": "Publicado",

  // ── Parceiros aprovados (editor de destaque + testemunho) ──────────────────
  // Nomes de parceiros, citações/autoria dos testemunhos ficam em inglês (DTO).
  "approvedPartners.title": "Parceiros em destaque e testemunhos",
  "approvedPartners.loadError":
    "A lista de parceiros não carregou de momento. Tenta novamente.",
  "approvedPartners.empty": "Ainda não há parceiros aprovados.",
  "approvedPartners.noTestimonial": "Ainda sem testemunho",
  "approvedPartners.unattributed": "Sem atribuição",
  "approvedPartners.editCta": "Editar testemunho",

  // ── AdminPartnerTestimonialModal.tsx ──────────────────────────────────────
  "partnerTestimonial.eyebrow": "Testemunho",
  "partnerTestimonial.quote": "Citação",
  "partnerTestimonial.author": "Autoria",
  "partnerTestimonial.role": "Cargo",
  "partnerTestimonial.authorRequiredHint":
    "Adiciona uma autoria antes de guardar uma citação.",
  "partnerTestimonial.quoteNeedsAuthor":
    "Uma citação precisa de autoria. Adiciona uma antes de guardar",
  "partnerTestimonial.updatedToast": "O testemunho de {name} foi atualizado",

  // ── Cooperativas de habitação (/admin/housing) — página, formulário, linhas ─
  // NOMES / cidades das cooperativas ficam em inglês — conteúdo DTO da API.
  "housingCoop.title": "Cooperativas de <em>habitação</em>",
  "housingCoop.header.sub":
    "Todas as cooperativas na plataforma, publicadas ou ainda em formação: cria uma, mantém os detalhes atualizados, e trata da fila de pedidos de adesão abaixo.",
  "housingCoop.newCta": "Nova cooperativa",
  "housingCoop.form.editEyebrow": "Editar cooperativa",
  "housingCoop.form.editTitle": "Editar cooperativa",
  "housingCoop.form.createTitle": "Criar uma cooperativa de habitação",
  "housingCoop.form.createCta": "Criar cooperativa",
  "housingCoop.loadError":
    "A lista de cooperativas não carregou de momento. Tenta novamente.",
  "housingCoop.delete.title": "Remover {name}?",
  "housingCoop.delete.confirmCta": "Remover cooperativa",
  "housingCoop.delete.body":
    "Isto remove-a do diretório público e da lista de administração. Os pedidos de adesão já submetidos ficam registados.",
  "housingCoop.toast.updated": "{name} foi atualizada",
  "housingCoop.toast.created": "{name} foi criada",
  "housingCoop.toast.removed": "{name} foi removida",
  "housingCoop.field.slug": "Slug",
  "housingCoop.field.name": "Nome",
  "housingCoop.field.nameEm": "Nome: palavra a destacar",
  "housingCoop.field.nameEmHint":
    "A única palavra a coral no cartão público. Deixa em branco para nenhuma.",
  "housingCoop.field.city": "Cidade",
  "housingCoop.field.area": "Zona",
  "housingCoop.field.households": "Agregados",
  "housingCoop.field.phase": "Fase",
  "housingCoop.field.description": "Descrição",
  "housingCoop.field.progress": "Progresso (%)",
  "housingCoop.field.formingSince": "Em formação desde",
  "housingCoop.field.formingSincePlaceholder": "ex.: 2025-03-01",
  "housingCoop.field.operationalSince": "Operacional desde",
  "housingCoop.field.operationalSincePlaceholder": "ex.: 2026-01-01",
  "housingCoop.field.shareAmount": "Valor da quota (EUR)",
  "housingCoop.field.monthly": "Mensalidade (EUR)",
  "housingCoop.field.cta": "Botão de ação",
  // Etiquetas de opção da fase (forma longa). O valor guardado é um id canónico.
  "housingCoop.phaseOption.forming": "Em formação: a reunir pessoas",
  "housingCoop.phaseOption.legal": "Constituição legal",
  "housingCoop.phaseOption.finance": "Finanças e estrutura",
  "housingCoop.phaseOption.property": "À procura do imóvel",
  "housingCoop.phaseOption.daily": "Vida diária: operacional",
  // Etiquetas da fase (forma curta, na linha de administração). Mesmos ids.
  "housingCoop.phaseBadge.forming": "Em formação",
  "housingCoop.phaseBadge.legal": "Legal",
  "housingCoop.phaseBadge.finance": "Finanças",
  "housingCoop.phaseBadge.property": "Imóvel",
  "housingCoop.phaseBadge.daily": "Vida diária",
  // Etiquetas de opção do botão de ação. O valor guardado é um id canónico.
  "housingCoop.ctaOption.join": "Juntar-te à cooperativa",
  "housingCoop.ctaOption.updates": "Receber novidades",
  "housingCoop.ctaOption.mentor": "Falar com uma pessoa mentora",
  "housingCoop.toggle.operational.sub":
    "A cooperativa já se mudou e funciona no dia a dia.",
  "housingCoop.toggle.sharesAreTarget.sub":
    "Mostra o valor da quota como uma meta a alcançar, em vez de um preço fixo.",
  "housingCoop.toggle.published.sub":
    "Visível no diretório público de habitação.",
  "housingCoop.row.households_one": "{count} agregado",
  "housingCoop.row.households_other": "{count} agregados",

  // ── AdminHousingCoopFormFields.tsx — editor de cooperativa de habitação ────
  "housingCoop.toggle.operational.title": "Operacional",
  "housingCoop.toggle.sharesAreTarget.title": "O valor da quota é uma meta",
  "housingCoop.toggle.published.title": "Publicado",
  "housingCoop.emptyTitle": "Ainda não há cooperativas",
  "housingCoop.emptyBody": "Usa Nova cooperativa para criar a primeira.",

  // ── AdminHousingJoinRequests.tsx — triagem de pedidos de adesão ────────────
  // Nomes de candidatos, nomes de cooperativas, notas ficam em inglês (DTO).
  "housingRequests.title": "Pedidos de adesão",
  "housingRequests.loadError":
    "A fila de pedidos de adesão não carregou de momento. Tenta novamente.",
  "housingRequests.empty":
    "Nada à tua espera. Todos os pedidos foram tratados.",
  "housingRequests.unknownCoop": "Cooperativa desconhecida",
  "housingRequests.householdSize": "{size} no agregado",
  "housingRequests.declineCta": "Recusar",
  "housingRequests.acceptCta": "Aceitar",
  // ENG-41: a fila é paginada, por isso o número de pessoas à espera e o
  // número de linhas no ecrã são coisas diferentes.
  "housingRequests.pendingCount_one": "{count} pessoa à espera",
  "housingRequests.pendingCount_other": "{count} pessoas à espera",
  "housingRequests.loadMore": "Carregar mais pedidos",
  "housingRequests.loadingMore": "A carregar…",

  // ── Grupos de habitação (/admin/housing-groups) — triagem + normas ─────────
  "housingGroups.title": "Grupos de <em>habitação</em>",
  "housingGroups.header.sub":
    "Analisa quem pede para entrar nos grupos restritos e mantém os anúncios honestos, escondendo os que quebram as regras.",
  "housingGroups.requests.title": "Pedidos de adesão",
  "housingGroups.requests.loadError":
    "A fila de pedidos de adesão não carregou de momento. Tenta novamente.",
  "housingGroups.requests.empty":
    "Nada à tua espera. Todos os pedidos foram analisados.",
  "housingGroups.requests.unknownGroup": "Grupo desconhecido",
  "housingGroups.requests.mutuals_one": "{count} conexão em comum",
  "housingGroups.requests.mutuals_other": "{count} conexões em comum",
  "housingGroups.requests.declineCta": "Recusar",
  "housingGroups.requests.approveCta": "Aprovar",
  "housingGroups.requests.error": "Não foi possível guardar essa decisão",
  // ENG-41: a fila é paginada, por isso o número de pessoas à espera e o
  // número de linhas no ecrã são coisas diferentes.
  "housingGroups.requests.pendingCount_one": "{count} pessoa à espera",
  "housingGroups.requests.pendingCount_other": "{count} pessoas à espera",
  "housingGroups.requests.loadMore": "Carregar mais pedidos",
  "housingGroups.requests.loadingMore": "A carregar…",
  "housingGroups.listings.title": "Anúncios",
  "housingGroups.listings.loadError":
    "Os anúncios não carregaram de momento. Tenta novamente.",
  "housingGroups.listings.empty":
    "Sem anúncios para analisar. Ainda nada foi publicado num grupo.",
  "housingGroups.listings.perMonth": "€{price} / mês",
  "housingGroups.listings.noGroup": "Sem grupo",
  "housingGroups.listings.hiddenChip": "Escondido",
  "housingGroups.listings.hideCta": "Esconder",
  "housingGroups.listings.unhideCta": "Mostrar",
  "housingGroups.listings.hideDialog.title": "Esconder “{title}”?",
  "housingGroups.listings.hideDialog.body":
    "O anúncio sai do grupo de imediato. Quem o publicou recebe uma notificação com o teu motivo. Podes voltar a mostrá-lo a partir desta lista.",
  "housingGroups.listings.hideDialog.reasonLabel":
    "Motivo para quem o publicou",
  "housingGroups.listings.hideDialog.reasonPlaceholder":
    "Diz que norma é que quebra, por exemplo um preço escondido.",
  "housingGroups.listings.hideDialog.confirm": "Esconder anúncio",
  "housingGroups.listings.error": "Não foi possível atualizar esse anúncio",

  // ── Roteiro (/admin/roadmap) — quadro, fila de ideias, estatísticas ────────
  "roadmap.title": "Roteiro · <em>o que vem a seguir</em>",
  "roadmap.loading": "A carregar o roteiro…",
  "roadmap.toolbar.ariaLabel": "Filtros do roadmap",
  "roadmap.guidesView.languageCovered": "{lang} escrito",
  "roadmap.guidesView.languageMissing": "{lang} em falta",
  "roadmap.tabs.board": "Quadro",

  // AdminRoadmapBoard.tsx, AdminRoadmapItemRow.tsx, AdminRoadmapItemModal.tsx,
  // AdminRoadmapItemModalFields.tsx — o quadro lançado/em construção/planeado.
  "roadmap.board.column.shipped": "Lançado",
  "roadmap.board.column.building": "Em construção",
  "roadmap.board.column.planned": "Planeado",
  "roadmap.board.field.category": "Categoria",

  // AdminRoadmapIdeasQueue.tsx, AdminRoadmapIdeaRows.tsx — triagem de ideias
  // submetidas por membros + a lista publicada que a página pública lê.
  "roadmap.ideas.promoteCta": "Promover",
  // Diálogo de confirmação partilhado (IdeaQueueConfirmModal) — `kind` é
  // "dismiss" ou "delete", interpolado na chave (`roadmap.ideas.${kind}.*`).

  // ═══════════════════════════════════════════════════════════════════════
  // Reformulação do roteiro (quadro de 9 vistas, painel lateral, vistas
  // guardadas, modais). Aditivo: as chaves planas roadmap.board.*/
  // roadmap.ideas.* acima mantêm-se para a interface
  // atual de 3 separadores até ser migrada; tudo abaixo está isolado sob
  // novos sub-caminhos para não colidir com nem ler silenciosamente do
  // conjunto antigo.
  // ═══════════════════════════════════════════════════════════════════════

  // ── Categorias — partilhadas entre quadro/barra de ferramentas/painel/capacidade
  "roadmap.categories.resources": "Recursos",
  "roadmap.categories.gatherings": "Eventos",
  "roadmap.categories.members": "Pessoas",
  "roadmap.categories.safety": "Segurança",
  "roadmap.categories.content": "Conteúdo",
  "roadmap.categories.messaging": "Mensagens",
  "roadmap.categories.community": "Comunidade",
  "roadmap.categories.economy": "Economia",
  "roadmap.categories.platform": "Plataforma",

  // ── Estrutura da página — eyebrow/título/subtítulo + ações do cabeçalho ──
  "roadmap.page.title": "Molda o <em>roteiro</em>",
  "roadmap.page.sub":
    "Arrasta itens entre colunas, tria o que os membros pediram e escolhe o que a página pública mostra. Mudar uma data pede-te sempre um motivo.",
  "roadmap.page.newItemCta": "Novo item",
  "roadmap.page.draftDigestCta": "Rascunhar resumo",
  "roadmap.page.previewPublicCta": "Pré-visualizar página pública",
  "roadmap.page.auditLogCta": "Registo de auditoria",

  // ── Separadores — 8 vistas. tabs.board acima já tem o texto certo e é
  // reutilizada; o resto é novo.
  "roadmap.tabs.timeline": "Cronologia",
  "roadmap.tabs.guides": "Guias",
  "roadmap.tabs.capacity": "Capacidade",
  "roadmap.tabs.memberIdeas": "Ideias de membros",
  "roadmap.tabs.notBuilding": "Não vamos construir",
  "roadmap.tabs.publicPreview": "Pré-visualização pública",
  "roadmap.tabs.archive": "Arquivo",

  // ── Fiada de vistas guardadas ────────────────────────────────────────────
  "roadmap.savedViews.label": "Vistas guardadas",
  "roadmap.savedViews.late": "O que está atrasado",
  "roadmap.savedViews.unassigned": "Sem responsável, P0/P1",
  "roadmap.savedViews.blocked": "Bloqueados",
  "roadmap.savedViews.stale": "Parados",
  "roadmap.savedViews.guidesOnly": "Só guias",
  "roadmap.savedViews.needsSafety": "Precisa de revisão de segurança",
  "roadmap.savedViews.needsFunding": "Precisa de financiamento",

  // ── Barra de ferramentas — pesquisa, filtros, ordenação, densidade ──────
  "roadmap.toolbar.searchPlaceholder": "Filtrar itens…",
  "roadmap.toolbar.searchAriaLabel": "Filtrar itens do roteiro",
  "roadmap.toolbar.categoryAll": "Todas as categorias",
  "roadmap.toolbar.ownerAll": "Qualquer responsável",
  "roadmap.toolbar.ownerUnassigned": "Sem responsável",
  "roadmap.toolbar.sortManual": "Ordem manual",
  "roadmap.toolbar.sortVotes": "Mais votados",
  "roadmap.toolbar.sortPriority": "Prioridade",
  "roadmap.toolbar.sortStale": "Há mais tempo sem atualização",
  "roadmap.toolbar.denseToggle": "Compacto",
  "roadmap.toolbar.dragHint":
    "Arrasta para mover ou reordenar · ? para atalhos",

  // ── Quadro — colunas (backlog é nova; lançado/em construção/planeado
  // reutilizam as chaves roadmap.board.column.* acima, mesmo texto),
  // subtítulos, estados vazios/WIP, dicas das etiquetas, avisos, menu.
  "roadmap.board.column.backlog": "Backlog",
  "roadmap.board.column.subtitle.backlog": "Estacionado, mas com intenção",
  "roadmap.board.column.subtitle.planned": "Assumido, na fila",
  "roadmap.board.column.subtitle.building": "A mexer nisso",
  "roadmap.board.column.subtitle.shipped": "Ativo para os membros",
  "roadmap.board.addToColumnAriaLabel": "Adicionar a {column}",
  "roadmap.board.emptyColumn": "Nada por aqui",
  "roadmap.board.wipOverMessage":
    "Acima do limite de {limit} em curso. Algo aqui não está mesmo a ser construído.",
  "roadmap.board.gripAriaLabel": "Arrasta para mover ou reordenar",
  "roadmap.board.openCardAriaLabel": "Abrir {name}",
  "roadmap.board.selectCardAriaLabel": "Selecionar {name}",
  "roadmap.board.flag.requested": "Os membros pediram isto",
  "roadmap.board.flag.committed": "Assumido: é uma promessa",
  "roadmap.board.flag.hidden": "Oculto do roteiro público",
  "roadmap.board.flag.safetyGated":
    "Precisa de revisão de segurança antes de ficar público",
  "roadmap.board.flag.spike": "Pico de votos invulgar: possível manipulação",
  "roadmap.board.flag.slips": "Meta adiada {count}×",
  "roadmap.board.alert.blocked": "Bloqueado · {reason}",
  "roadmap.board.alert.waitingOn": "À espera de {name}",
  "roadmap.board.alert.waitingOnMore": "À espera de {name} +{count}",
  "roadmap.board.alert.staleUntouched": "Sem tocar há {days} dias",
  "roadmap.board.reorder.movedAnnouncement":
    "{name} passou para a posição {position} de {total}",
  "roadmap.board.menu.moveUp": "Mover para cima",
  "roadmap.board.menu.moveDown": "Mover para baixo",
  "roadmap.board.menu.moveUpAriaLabel": "Mover para cima: {name}",
  "roadmap.board.menu.moveDownAriaLabel": "Mover para baixo: {name}",
  "roadmap.board.menu.moveTo": "Mover para {column}",
  "roadmap.board.menu.editDetails": "Editar detalhes",
  "roadmap.board.menu.showPublic": "Mostrar publicamente",
  "roadmap.board.menu.hidePublic": "Ocultar do público",
  "roadmap.board.menu.duplicate": "Duplicar",
  "roadmap.board.menu.notifyVoters_one": "Notificar {count} pessoa que votou…",
  "roadmap.board.menu.notifyVoters_other":
    "Notificar {count} pessoas que votaram…",
  "roadmap.board.menu.archive": "Arquivar",

  // ── Barra de seleção em massa ────────────────────────────────────────────
  "roadmap.bulkBar.selectedLabel_one": "{count} selecionado",
  "roadmap.bulkBar.selectedLabel_other": "{count} selecionados",
  "roadmap.bulkBar.moveToPlaceholder": "Mover para…",
  "roadmap.bulkBar.showPublicly": "Mostrar publicamente",
  "roadmap.bulkBar.hide": "Ocultar",
  "roadmap.bulkBar.archive": "Arquivar",
  "roadmap.bulkBar.clear": "Limpar",
  "roadmap.bulkBar.delete": "Eliminar",
  "roadmap.bulkBar.confirmDelete.title_one": "Eliminar {count} item?",
  "roadmap.bulkBar.confirmDelete.title_other": "Eliminar {count} itens?",
  "roadmap.bulkBar.confirmDelete.body_one":
    "Isto remove permanentemente o item selecionado do roteiro e não pode ser desfeito.",
  "roadmap.bulkBar.confirmDelete.body_other":
    "Isto remove permanentemente os {count} itens selecionados do roteiro e não pode ser desfeito.",
  "roadmap.bulkBar.confirmDelete.confirmCta": "Eliminar itens",

  // ── Painel lateral do item — cabeçalho + rótulos partilhados pela grelha ─
  "roadmap.drawer.eyebrow": "Item do roteiro",
  "roadmap.drawer.touchedLabel": "Atualizado há {days}d",
  "roadmap.drawer.field.title": "Título",
  "roadmap.drawer.field.status": "Estado",
  "roadmap.drawer.field.target": "Meta",
  "roadmap.drawer.field.owner": "Responsável",
  "roadmap.drawer.field.priority": "Prioridade",
  "roadmap.drawer.saveCta": "Guardar e publicar",
  "roadmap.drawer.saveEditCta": "Guardar",
  "roadmap.drawer.archiveCta": "Arquivar",
  "roadmap.drawer.auditNote":
    "Cada edição fica registada. Os membros conseguem ver quando uma data mudou e porquê. Um roteiro que desliza em silêncio é só uma lista de desejos.",
  "roadmap.drawer.openAuditCta": "Abrir o registo de auditoria",
  "roadmap.drawer.deleteConfirm.title": 'Eliminar "{name}"?',
  "roadmap.drawer.deleteConfirm.body":
    "Isto remove-o permanentemente do roteiro e não pode ser desfeito.",

  // Painel · secção Compromisso
  "roadmap.drawer.commitment.title": "Compromisso",
  "roadmap.drawer.commitment.note":
    "porque é que os membros deviam acreditar na data",
  "roadmap.drawer.commitment.confidence.likely.label": "Provável",
  "roadmap.drawer.commitment.confidence.likely.desc": "Vemos o caminho todo",
  "roadmap.drawer.commitment.confidence.maybe.label": "Talvez",
  "roadmap.drawer.commitment.confidence.maybe.desc":
    "Depende de capacidade ou de dinheiro",
  "roadmap.drawer.commitment.confidence.hoping.label": "Esperamos",
  "roadmap.drawer.commitment.confidence.hoping.desc":
    "Queremos isto, ainda sem caminho definido",
  "roadmap.drawer.commitment.promiseToggle.title": "É uma promessa firme",
  "roadmap.drawer.commitment.promiseToggle.sub":
    'Os itens assumidos são identificados como promessas publicamente. Todo o resto lê-se como "queremos fazer isto".',
  "roadmap.drawer.commitment.slipHistoryTitle":
    "Histórico de datas: adiada {count}×",
  "roadmap.drawer.commitment.slipHistoryEmpty":
    "Nunca mudou. Alterar a meta pede-te sempre um motivo público.",

  // Painel · secção Lista de verificação do guia (guias de saúde/legais)
  "roadmap.drawer.guide.title": "Lista de verificação do guia",
  "roadmap.drawer.guide.note": "conteúdo de saúde e legal precisa de revisão",
  "roadmap.drawer.guide.step.research": "Investigação",
  "roadmap.drawer.guide.step.draft": "Rascunho",
  "roadmap.drawer.guide.step.lived": "Revisão por experiência vivida",
  "roadmap.drawer.guide.step.expert": "Revisão especializada / legal",
  "roadmap.drawer.guide.step.translate": "Traduzir (PT)",
  "roadmap.drawer.guide.step.publish": "Publicar",
  "roadmap.drawer.guide.reviewerLabel": "Revisor",
  "roadmap.drawer.guide.reviewerPlaceholder": "Quem verificou isto",
  "roadmap.drawer.guide.credentialLabel": "Credencial",
  "roadmap.drawer.guide.credentialPlaceholder":
    "Porque é que tem competência para isto",
  "roadmap.drawer.guide.reVerifyByLabel": "Reverificar até",
  "roadmap.drawer.guide.languagesLabel": "Idiomas",
  "roadmap.drawer.guide.reVerifyWarning":
    "A reverificação vence em {days} dias. Informação de saúde e legal desatualiza-se. Orientação desatualizada é pior do que nenhuma.",
  "roadmap.drawer.guide.reVerifyOverdue_one":
    "A reverificação está atrasada há {count} dia.",
  "roadmap.drawer.guide.reVerifyOverdue_other":
    "A reverificação está atrasada há {count} dias.",
  "roadmap.drawer.guide.notAGuideCta": "Isto não é um guia",
  // Itens sem guia mostram um simples cursor de progresso em vez da lista.
  "roadmap.drawer.progress.title": "Progresso",
  "roadmap.drawer.progress.percentDoneLabel": "Percentagem concluída",
  "roadmap.drawer.progress.trackAsGuideCta":
    "Acompanhar isto como guia de recursos",

  // Painel · secção Bloqueado
  "roadmap.drawer.blocked.title": "Bloqueado",
  "roadmap.drawer.blocked.note":
    "mostrado publicamente. Estar bloqueado não é vergonha nenhuma",
  "roadmap.drawer.blocked.byLabel": "Bloqueado por",
  "roadmap.drawer.blocked.byPlaceholder": "Pessoa ou equipa",
  "roadmap.drawer.blocked.unblockCta": "Desbloquear",
  "roadmap.drawer.blocked.whyPlaceholder":
    "O que é que está mesmo a impedir isto?",
  "roadmap.drawer.blocked.none": "Não está bloqueado.",
  "roadmap.drawer.blocked.markCta": "Marcar como bloqueado",

  // Painel · secção Dependências
  "roadmap.drawer.deps.title": "Dependências",
  "roadmap.drawer.deps.none": "Nada a impedir isto.",
  "roadmap.drawer.deps.addPlaceholder": "Adicionar uma dependência…",
  "roadmap.drawer.deps.cannotShip": "Não pode ser lançado antes de {items}.",

  // Painel · secção Capacidade e dinheiro
  "roadmap.drawer.capacity.title": "Capacidade e dinheiro",
  "roadmap.drawer.capacity.note":
    "os itens de voluntariado atrasam-se primeiro, o que é simples aritmética",
  "roadmap.drawer.capacity.whoLabel": "Quem está a fazer isto",
  "roadmap.drawer.capacity.paidOption": "Trabalho pago",
  "roadmap.drawer.capacity.volunteerOption": "Voluntariado",
  "roadmap.drawer.capacity.hoursLabel": "Horas / semana",
  "roadmap.drawer.capacity.costLabel": "Custo",
  "roadmap.drawer.capacity.cost.none": "Sem custo",
  "roadmap.drawer.capacity.cost.small": "Pequeno (<500 €)",
  "roadmap.drawer.capacity.cost.funded": "Financiado",
  "roadmap.drawer.capacity.cost.needs": "Precisa de financiamento",
  "roadmap.drawer.capacity.ownerLoadLabel": "Carga do responsável",
  "roadmap.drawer.capacity.noOwner": "Ninguém é responsável por isto",
  "roadmap.drawer.capacity.ownerLoadValue": "{hours}h de {cap}h",

  // Painel · secção Visibilidade e segurança
  "roadmap.drawer.visibility.title": "Visibilidade e segurança",
  "roadmap.drawer.visibility.publicToggle.title": "Visível no roteiro público",
  "roadmap.drawer.visibility.publicToggle.sub":
    "Os membros veem, votam e comentam.",
  "roadmap.drawer.visibility.requestedToggle.title": "Pedido por membros",
  "roadmap.drawer.visibility.requestedToggle.sub":
    "Veio de uma ideia ou de um pedido repetido.",
  "roadmap.drawer.visibility.safetyLabel": "Revisão de segurança",
  "roadmap.drawer.visibility.safety.none": "Sem revisão necessária",
  "roadmap.drawer.visibility.safety.required":
    "Revisão de segurança necessária",
  "roadmap.drawer.visibility.safety.cleared": "Segurança confirmada",
  "roadmap.drawer.visibility.gatedWarning":
    "Bloqueado. Isto não pode ser publicado até a equipa de Confiança e Segurança dar luz verde.",

  // Painel · secção Votos de membros
  "roadmap.drawer.votes.title": "Votos de membros",
  "roadmap.drawer.votes.otherCommunitiesLabel": "Todas as outras pessoas",
  "roadmap.drawer.votes.totalLabel": "Total de votos",
  "roadmap.drawer.votes.notifiedLabel": "Notificado",
  "roadmap.drawer.votes.notifiedYes": "Sim",
  "roadmap.drawer.votes.notifiedNo": "Ainda não",
  "roadmap.drawer.votes.spikeLabel": "Pico",
  "roadmap.drawer.votes.spikeFlagged": "Assinalado",
  "roadmap.drawer.votes.spikeNormal": "Normal",
  "roadmap.drawer.votes.notifyCta_one":
    "Notificar a {count} pessoa que pediu isto…",
  "roadmap.drawer.votes.notifyCta_other":
    "Notificar as {count} pessoas que pediram isto…",

  // Painel · secção Comentários
  "roadmap.drawer.comments.title": "Comentários",
  "roadmap.drawer.comments.empty": "Ainda sem comentários.",
  "roadmap.drawer.comments.hiddenStatus": "Oculto",

  // Painel · Notas internas / Frase pública
  "roadmap.drawer.internalNotes.title": "Notas internas",
  "roadmap.drawer.internalNotes.note": "nunca é público",
  "roadmap.drawer.internalNotes.placeholder":
    "Âmbito, dependências, o que faria abandonarmos isto.",
  "roadmap.drawer.publicOneLiner.title": "Frase pública",
  "roadmap.drawer.publicOneLiner.note": "mostrada em /roadmap",
  "roadmap.drawer.publicOneLiner.placeholder":
    "Simples, caloroso, sem jargão de roteiro.",

  // ── Modais ──────────────────────────────────────────────────────────────
  // Motivo do adiamento
  "roadmap.modals.slipReason.eyebrow": "Mudança de data",
  "roadmap.modals.slipReason.title": "Porque é que isto está a <em>mudar</em>?",
  "roadmap.modals.slipReason.targetLabel": "Meta",
  "roadmap.modals.slipReason.body":
    "Este motivo é publicado no roteiro público, junto ao item. Os membros perdoam datas adiadas; não perdoam datas adiadas em silêncio.",
  "roadmap.modals.slipReason.placeholder":
    "ex.: disponibilidade do revisor clínico. Preferimos atrasar do que errar.",
  "roadmap.modals.slipReason.confirmCta": "Mudar a data",
  "roadmap.modals.slipReason.cancelCta": "Manter como está",
  "roadmap.modals.slipReason.missingReasonToast":
    "Uma data adiada precisa de um motivo. É disso mesmo que se trata",

  // Bloqueio de segurança
  "roadmap.modals.safetyGate.eyebrow": "Bloqueio de segurança",
  "roadmap.modals.safetyGate.title":
    "Isto precisa primeiro de uma <em>revisão de segurança</em>",
  "roadmap.modals.safetyGate.body":
    "Assinalado como sensível. Conteúdo sobre habitação, asilo e empregadores pode expor membros. Publicá-lo cedo demais é um risco real, por isso trata-o como tal.",
  "roadmap.modals.safetyGate.note":
    "Dar luz verde fica registado em teu nome. Só a equipa de Confiança e Segurança devia fazer isto.",
  "roadmap.modals.safetyGate.confirmCta": "Aprovar revisão e publicar",
  "roadmap.modals.safetyGate.cancelCta": "Deixar bloqueado",

  // Juntar ideia
  "roadmap.modals.mergeIdea.eyebrow": "Juntar ideia",
  "roadmap.modals.mergeIdea.title":
    "Juntar isto a um <em>item já existente</em>",
  "roadmap.modals.mergeIdea.body":
    "Juntar move os votos e diz ao membro para onde foi a ideia dele.",
  "roadmap.modals.mergeIdea.ideaLabel": "Ideia de um membro",
  "roadmap.modals.mergeIdea.mergeIntoLabel": "Juntar a",
  "roadmap.modals.mergeIdea.suggestedTag": "sugerido",
  "roadmap.modals.mergeIdea.confirmCta": "Juntar e notificar",
  "roadmap.modals.mergeIdea.missingPickToast":
    "Escolhe um item do quadro para juntar",
  "roadmap.modals.mergeIdea.emptyTargets":
    "Ainda não há nada no quadro para juntar a isto.",

  // Recusar
  "roadmap.modals.decline.eyebrow": "Recusar",
  "roadmap.modals.decline.title": "Diz que não, com um <em>motivo</em>",
  "roadmap.modals.decline.ideaLabel": "Ideia de um membro",
  "roadmap.modals.decline.reasonLabel": "Motivo",
  "roadmap.modals.decline.publishedWordingLabel": "Texto publicado",
  "roadmap.modals.decline.publishedWordingHint":
    'aparece em "Não vamos construir isto, e porquê"',
  "roadmap.modals.decline.confirmCta": "Recusar publicamente",
  "roadmap.modals.decline.missingReasonToast":
    "Escreve o motivo. Recusar sem um motivo é silêncio",
  "roadmap.modals.decline.reason.scope.label": "Fora do que somos",
  "roadmap.modals.decline.reason.scope.wording":
    "Isto não é para o que a QueerPulse existe. Puxar-nos-ia na direção de sermos uma plataforma qualquer.",
  "roadmap.modals.decline.reason.unsafe.label":
    "Não conseguimos construir isto com segurança",
  "roadmap.modals.decline.reason.unsafe.wording":
    "Não conseguíamos lançar isto sem pôr membros em risco. Se isso mudar, voltamos a olhar para o assunto.",
  "roadmap.modals.decline.reason.capacity.label":
    "Sem capacidade, sinceramente",
  "roadmap.modals.decline.reason.capacity.wording":
    "Somos cinco pessoas. É uma ideia real que não conseguimos assumir agora.",
  "roadmap.modals.decline.reason.exists.label": "Já existe noutro lugar",
  "roadmap.modals.decline.reason.exists.wording":
    "Já há alguém na comunidade a fazer isto bem, e preferimos apontar para essa pessoa.",
  "roadmap.modals.decline.reason.harm.label": "O risco de dano supera o valor",
  "roadmap.modals.decline.reason.harm.wording":
    "A versão disto que funciona para alguns membros exporia outros.",

  // Notificar quem votou
  "roadmap.modals.notifyVoters.eyebrow": "Avisar quem pediu",
  "roadmap.modals.notifyVoters.title_one": "Notificar <em>{count}</em> membro",
  "roadmap.modals.notifyVoters.title_other":
    "Notificar <em>{count}</em> membros",
  "roadmap.modals.notifyVoters.itemLabel": "Item",
  "roadmap.modals.notifyVoters.messageLabel": "Mensagem",
  "roadmap.modals.notifyVoters.onceOnlyTitle":
    "Um único email, sem seguimentos",
  "roadmap.modals.notifyVoters.onceOnlySub":
    "Nunca voltamos a contactar quem já votou. Isto envia-se uma vez e para.",
  "roadmap.modals.notifyVoters.confirmCta": "Enviar uma vez",
  "roadmap.modals.notifyVoters.cancelCta": "Agora não",
  "roadmap.modals.notifyVoters.shippedMessage":
    '"{name}" já está ativo. Foste tu que pediste isto. Obrigade por teres falado.',
  "roadmap.modals.notifyVoters.movedMessage":
    '"{name}" acabou de passar para {column}.',

  // Resumo mensal
  "roadmap.modals.digest.eyebrow": "Resumo mensal",
  "roadmap.modals.digest.title": '"Pediram, nós <em>construímos</em>"',
  "roadmap.modals.digest.body":
    "Rascunhado a partir do quadro: o que foi lançado, que datas mudaram e porquê, e o que recusámos. Edita à vontade.",
  "roadmap.modals.digest.confirmCta": "Copiar para o email",
  "roadmap.modals.digest.heading": "O que aconteceu em {month}",
  "roadmap.modals.digest.shippedHeading": "Lançado",
  "roadmap.modals.digest.movedHeading": "Datas que mudaram, e porquê",
  "roadmap.modals.digest.movedEmpty": "Nada mudou este mês.",
  "roadmap.modals.digest.declinedHeading": "Ao que dissemos não",
  "roadmap.modals.digest.footer":
    "{count} coisas estão em curso. O quadro completo está em /roadmap.",

  // Registo de auditoria
  "roadmap.modals.auditLog.eyebrow": "Trilha de auditoria",
  "roadmap.modals.auditLog.title": "Cada mudança, <em>registada</em>",
  "roadmap.modals.auditLog.exportCta": "Exportar CSV para a governança",
  "roadmap.modals.auditLog.resetBoardCta": "Repor o quadro",
  "roadmap.modals.auditLog.resetBoardHint":
    "Repõe o quadro de demonstração deste navegador para o roteiro semeado. Todas as edições feitas em modo de demonstração são desfeitas. Isto não pode ser desfeito.",

  // Atalhos
  "roadmap.modals.shortcuts.eyebrow": "Teclado",
  "roadmap.modals.shortcuts.title": "Move-te sem o <em>rato</em>",
  "roadmap.modals.shortcuts.filter": "Filtrar",
  "roadmap.modals.shortcuts.newItem": "Novo item",
  "roadmap.modals.shortcuts.moveThroughCards": "Percorrer os cartões",
  "roadmap.modals.shortcuts.editFocused": "Editar o cartão em foco",
  "roadmap.modals.shortcuts.saveClose": "Guardar e fechar",
  "roadmap.modals.shortcuts.close": "Fechar",
  "roadmap.modals.shortcuts.thisList": "Esta lista",
  "roadmap.modals.shortcuts.dragMove": "Mover ou reordenar",
  "roadmap.modals.shortcuts.gotItCta": "Percebido",

  // ── Vista de Cronologia ─────────────────────────────────────────────────
  "roadmap.timelineView.unscheduledLabel": "Por agendar",
  "roadmap.timelineView.laneCount": "{items} itens · {shipped} lançados",

  // ── Vista de Capacidade ─────────────────────────────────────────────────
  "roadmap.capacityView.title": "Quem está a <em>carregar</em> o quê",
  "roadmap.capacityView.subtitle": "Carga em construção vs. horas indicadas",
  "roadmap.capacityView.loadSummary":
    "{building} em construção, {planned} planeados",
  "roadmap.capacityView.paidTag": "Pago",
  "roadmap.capacityView.volunteerTag": "Voluntariado",
  "roadmap.capacityView.unassignedActiveLabel": "Sem responsável, ativos",
  "roadmap.capacityView.unassignedActiveWarn": "{count} são P0/P1",
  "roadmap.capacityView.unassignedActiveOk": "Nenhum urgente",
  "roadmap.capacityView.paidVsVolunteerLabel": "Trabalho pago vs. voluntariado",
  "roadmap.capacityView.paidVsVolunteerFoot":
    "Os itens de voluntariado atrasam-se primeiro. É simplesmente assim que a aritmética funciona.",
  "roadmap.capacityView.needsFundingLabel": "Precisa de financiamento",
  "roadmap.capacityView.needsFundingEmpty": "Nada está à espera de dinheiro.",
  "roadmap.capacityView.sustainerNote":
    "Liga isto ao escalão de apoiante. Quem paga mais devia conseguir ver exatamente que item o seu dinheiro desbloqueia.",
  "roadmap.capacityView.emptyRosterTitle": "Ainda sem membros na equipa",
  "roadmap.capacityView.emptyRosterBody":
    "Adiciona alguém à equipa para veres aqui a sua carga em construção.",

  // ── Vista de Guias ──────────────────────────────────────────────────────
  "roadmap.guidesView.subtitle":
    "Guias de recursos com informação de saúde, legal ou de segurança: acompanha aqui tanto o estado da revisão como o de publicação.",
  "roadmap.guidesView.reVerifyWarning_one":
    "{count} guia precisa de reverificação. Informação de saúde e legal desatualiza-se. {names}.",
  "roadmap.guidesView.reVerifyWarning_other":
    "{count} guias precisam de reverificação. Informação de saúde e legal desatualiza-se. {names}.",
  "roadmap.guidesView.progressLabel": "Progresso",
  "roadmap.guidesView.reviewerLabel": "Revisor",
  "roadmap.guidesView.notAssigned": "Sem atribuição",
  "roadmap.guidesView.credentialNeeded": "falta credencial",
  "roadmap.guidesView.reVerifyByLabel": "Reverificar até",
  "roadmap.guidesView.overdueLabel": "{days} dias em atraso",
  "roadmap.guidesView.dueInLabel": "dentro de {days} dias",
  "roadmap.guidesView.emptyTitle": "Ainda sem guias",
  "roadmap.guidesView.emptyBody":
    "Marca um item do roteiro como guia de recursos para lhe dar uma lista de verificação.",

  // ── Vista de Ideias de membros ──────────────────────────────────────────
  "roadmap.ideasView.ageSuffix": "há {age}",
  "roadmap.ideasView.submittedByMember": "De um membro",
  "roadmap.ideasView.submittedByTeam": "Da equipa",
  "roadmap.ideasView.duplicateHint": "Parece um duplicado de {name}",
  "roadmap.ideasView.mergeInsteadCta": "Juntar em vez disso",
  "roadmap.ideasView.votesLabel": "votos",
  "roadmap.ideasView.mergeCta": "Juntar",
  "roadmap.ideasView.declineCta": "Recusar",
  "roadmap.ideasView.emptyTitle": "Caixa de entrada vazia",
  "roadmap.ideasView.emptyBody":
    'Todas as ideias de membros foram triadas. As ideias recusadas ficam em "Não vamos construir" com um motivo.',

  // ── Vista Não vamos construir ───────────────────────────────────────────
  "roadmap.notBuildingView.publicBanner":
    "Esta página é pública. Dizer o que não vamos construir, e porquê, é a coisa que mais gera confiança no roteiro. A maioria das plataformas esconde isto.",
  "roadmap.notBuildingView.hadAskedLabel": "tinham pedido",
  "roadmap.notBuildingView.reopenCta": "Reabrir",
  "roadmap.notBuildingView.emptyTitle": "Ainda nada recusado",
  "roadmap.notBuildingView.emptyBody":
    "Quando recusas uma ideia de um membro, ela fica aqui com o motivo.",

  // ── Vista de Arquivo ────────────────────────────────────────────────────
  "roadmap.archiveView.wasColumnLabel": "estava em {column}",
  "roadmap.archiveView.votesLabel": "votos",
  "roadmap.archiveView.restoreCta": "Restaurar",
  "roadmap.archiveView.deleteForGoodCta": "Eliminar definitivamente",
  "roadmap.archiveView.deleteConfirmTitle":
    'Eliminar "{name}" definitivamente?',
  "roadmap.archiveView.deleteConfirmBody":
    "Eliminar é para sempre. Arquivar guarda o histórico. Isto não pode ser desfeito.",
  "roadmap.archiveView.emptyTitle": "O arquivo está vazio",
  "roadmap.archiveView.emptyBody":
    "Arquivar guarda o histórico sem sobrecarregar o quadro. Eliminar é para sempre. Prefere arquivar.",

  // ── Vista de pré-visualização pública ───────────────────────────────────
  "roadmap.publicPreview.banner_one":
    "É isto que os membros veem em /roadmap. {hidden} item oculto · {promises} assumidos como promessas · passa o rato por cima de qualquer item para o editar.",
  "roadmap.publicPreview.banner_other":
    "É isto que os membros veem em /roadmap. {hidden} itens ocultos · {promises} assumidos como promessas · passa o rato por cima de qualquer item para o editar.",
  "roadmap.publicPreview.editCta": "Editar",
  "roadmap.publicPreview.buildingHeading": "Em construção",
  "roadmap.publicPreview.buildingSub": "O que estamos mesmo a fazer agora.",
  "roadmap.publicPreview.nextUpHeading": "A seguir",
  "roadmap.publicPreview.nextUpSub":
    "Assumido. As datas são metas, e avisamos-te quando mudam.",
  "roadmap.publicPreview.somedayHeading": "Um dia, com sinceridade",
  "roadmap.publicPreview.somedaySub":
    "Queremos isto. Dar uma data seria mentir.",
  "roadmap.publicPreview.shippedHeading": "Lançado",
  "roadmap.publicPreview.shippedSub":
    "O registo de mudanças. Cada um destes foi pedido por alguém da comunidade.",
  "roadmap.publicPreview.notBuildingHeading":
    "Não vamos construir isto, e porquê",
  "roadmap.publicPreview.notBuildingSub":
    "A lista que a maioria das plataformas esconde. Se dissermos que não, tens um motivo.",
  "roadmap.publicPreview.requestedTag": "Pediste isto",
  "roadmap.publicPreview.committedTag": "Assumido",
  "roadmap.publicPreview.noPublicNoteFallback":
    "Ainda sem nota pública. Os membros não vão ver nada aqui até adicionares uma.",
  "roadmap.publicPreview.movedOnce": "Adiada uma vez: de {from} para {to}.",
  "roadmap.publicPreview.movedMultiple":
    "Adiada {count} vezes: de {from} para {to}.",
  "roadmap.publicPreview.noDateHonest": "Sem data, sinceramente",
  "roadmap.publicPreview.liveLabel": "Ativo",
  "roadmap.publicPreview.editItemTooltip": "Editar este item",

  // ── Notificações — resposta para cada ação que altera dados ─────────────
  "roadmap.toasts.moved": '"{name}" passou para {column}',
  "roadmap.toasts.bulkMoved_one": "{count} item movido para {column}",
  "roadmap.toasts.bulkMoved_other": "{count} itens movidos para {column}",
  "roadmap.toasts.published": "Agora visível no roteiro público",
  "roadmap.toasts.hidden": "Oculto do roteiro público",
  "roadmap.toasts.duplicated": "Duplicado.",
  "roadmap.toasts.bulkPublished_one":
    "{count} item mostrado no roteiro público",
  "roadmap.toasts.bulkPublished_other":
    "{count} itens mostrados no roteiro público",
  "roadmap.toasts.bulkHidden_one": "{count} item ocultado do roteiro público",
  "roadmap.toasts.bulkHidden_other":
    "{count} itens ocultados do roteiro público",
  "roadmap.toasts.archived": '"{name}" arquivado',
  "roadmap.toasts.bulkArchived_one": "{count} item arquivado",
  "roadmap.toasts.bulkArchived_other": "{count} itens arquivados",
  "roadmap.toasts.restored": '"{name}" restaurado',
  "roadmap.toasts.deleted": '"{name}" eliminado',
  "roadmap.toasts.bulkDeleted_one": "{count} item eliminado",
  "roadmap.toasts.bulkDeleted_other": "{count} itens eliminados",
  "roadmap.toasts.saved": "Guardado. Roteiro público atualizado",
  "roadmap.toasts.dateMoved": "Data alterada. Os membros vão ver o motivo",
  "roadmap.toasts.safetyCleared": "Segurança confirmada e publicado",
  "roadmap.toasts.merged_one":
    "Juntado. {votes} voto movido, e {name} soube para onde foi",
  "roadmap.toasts.merged_other":
    "Juntado. {votes} votos movidos, e {name} soube para onde foi",
  "roadmap.toasts.promoted_one":
    '"{name}" promovido. {votes} pessoa notificada',
  "roadmap.toasts.promoted_other":
    '"{name}" promovido. {votes} pessoas notificadas',
  "roadmap.toasts.promoteError": "Não foi possível promover esta ideia",
  "roadmap.toasts.declined":
    "Recusado publicamente com um motivo. Avisámos {name}",
  "roadmap.toasts.reopened": '"{name}" está de volta à fila de ideias',
  "roadmap.toasts.reopenError": "Não foi possível reabrir esta ideia",
  "roadmap.toasts.notified_one":
    "{count} pessoa notificada. Um email, sem seguimentos",
  "roadmap.toasts.notified_other":
    "{count} pessoas notificadas. Um email, sem seguimentos",
  "roadmap.toasts.digestCopyFailed":
    "Não foi possível copiar. Seleciona e copia o texto à mão.",
  "roadmap.toasts.digestCopied": "Resumo copiado. Cola-o no email mensal",
  "roadmap.toasts.auditExported":
    "Registo de auditoria exportado para a governança",
  "roadmap.toasts.boardReset": "Quadro reposto com o roteiro semeado",

  // ── Página inicial (/admin/landing) ─────────────────────────────────────
  "landing.header.sub":
    "Cura as secções que os visitantes não autenticados veem na página inicial.",
  "landing.header.title": "Página <em>inicial</em>",
  "landing.quickLinks.homepage": "Abrir a página inicial como visitante",
  "landing.quickLinks.studio": "Abrir a página do Studio como visitante",
  "landing.quickLinks.forBusinesses": "Abrir a página para negócios",
  "landing.quickLinks.forCommunities": "Abrir a página para comunidades",
  "landing.quickLinks.forPerformers": "Abrir a página para artistas",
  "landing.quickLinks.forPractitioners": "Abrir a página para profissionais",
  "landing.quickLinks.opensInNewTab": "(abre num novo separador)",

  "landing.tabs.member": "Pessoas",
  "landing.tabs.community": "Comunidades",
  "landing.tabs.changemaker": "Agentes de mudança",

  "landing.helper.member":
    "Só aparecem aqui pessoas públicas que aceitaram ser destacadas. Ninguém aparece sem ter dito que sim primeiro.",
  "landing.helper.community":
    "Qualquer comunidade publicada pode ser destacada. Escolhe as que gostarias que quem visita pela primeira vez visse.",
  "landing.helper.changemaker":
    "Os perfis de agentes de mudança publicados estão prontos a ser destacados aqui.",

  "landing.picker.searchPlaceholder": "Pesquisar por nome…",
  "landing.picker.searchAriaLabel": "Pesquisar pessoas elegíveis para destaque",
  // Texto da pesquisa do seletor de encontros e histórias (PRD-323).
  "landing.picker.searchPlaceholder.gathering": "Pesquisa eventos pelo título…",
  "landing.picker.searchPlaceholder.story": "Pesquisa histórias pelo título…",
  "landing.picker.searchAriaLabel.gathering":
    "Pesquisa os eventos que podes destacar",
  "landing.picker.searchAriaLabel.story":
    "Pesquisa as histórias que podes destacar",
  "landing.picker.submitCta": "Adicionar à página inicial",
  "landing.picker.addedToast": "Adicionado à página inicial",
  "landing.picker.noResults": 'Sem resultados para "{search}".',
  "landing.picker.empty.member":
    "Ninguém elegível neste momento. As pessoas têm de aceitar antes de poderem aparecer aqui.",
  "landing.picker.empty.community":
    "Ainda não há comunidades publicadas elegíveis.",
  "landing.picker.empty.changemaker":
    "Ainda não há perfis de agentes de mudança publicados elegíveis.",

  "landing.editor.quoteLabel": "Citação",
  "landing.editor.quoteHelper":
    "Uma frase curta, nas palavras dela: o que a QueerPulse significa para a pessoa.",
  "landing.editor.quotePlaceholder":
    '"Este foi o primeiro lugar onde me senti completamente eu."',
  "landing.editor.blurbLabel": "Descrição breve",
  "landing.editor.blurbHelperOptional":
    "Opcional: uma frase sobre o que torna esta comunidade especial.",
  "landing.editor.blurbPlaceholder": "Uma ou duas frases, nas tuas palavras.",
  "landing.editor.causeLabel": "Causa",
  "landing.editor.causePlaceholder": "ex.: Justiça habitacional",
  "landing.editor.tagsLabel": "Etiquetas",
  "landing.editor.tagsHelper":
    "Separa as etiquetas com vírgulas. Aparecem como pequenas etiquetas no cartão.",
  "landing.editor.tagsPlaceholder": "habitação, entreajuda, ativismo",

  "landing.list.activeToggleAria": "Mostrar {name} na página inicial pública",
  "landing.list.moveUpAria": "Mover {name} para cima",
  "landing.list.moveDownAria": "Mover {name} para baixo",
  "landing.list.previewEmpty":
    "Ainda sem texto. Adiciona algum para ficar bem na página inicial.",
  "landing.list.unknownTarget": "Este destaque já não existe",
  "landing.list.empty.member.title": "Ainda sem pessoas em destaque",
  "landing.list.loadError.title": "A lista em destaque não carregou",
  "landing.list.loadError.body":
    "A falha é do nosso lado. Pode haver destaques publicados que esta lista não conseguiu ler. Tenta de novo.",
  "landing.list.empty.member.body":
    "Procura uma pessoa pública à esquerda e adiciona-a. A citação dela vai aparecer aqui, pronta a editar.",
  "landing.list.empty.community.title": "Ainda sem comunidades em destaque",
  "landing.list.empty.community.body":
    "Procura uma comunidade publicada à esquerda e adiciona-a à página inicial.",
  "landing.list.empty.changemaker.title":
    "Ainda sem agentes de mudança em destaque",
  "landing.list.empty.changemaker.body":
    "Procura um perfil de agente de mudança publicado à esquerda e adiciona-o à página inicial.",

  "landing.remove.title": "Remover {name} da página inicial?",
  "landing.remove.body":
    "{name} sai da página inicial pública. Podes voltar a adicionar quando quiseres.",
  "landing.remove.confirm": "Remover",
  "landing.remove.toast": "Removido da página inicial",

  // `hiddenReason` classificado pelo backend num slot já destacado — ver
  // `HIDDEN_REASON_KEY` em `landingFeatures.adapters.ts`.
  "landing.hidden.consent_revoked": "Oculto: consentimento retirado",
  "landing.hidden.went_private": "Oculto: perfil tornou-se privado",
  "landing.hidden.unpublished": "Oculto: despublicado",
  "landing.hidden.not_public": "Oculto: já não é público",
  "landing.hidden.deleted": "Oculto: eliminado",
  // Secções de encontros e histórias (PRD-323): separadores, ajudas, estados vazios, motivos de ocultação, linha de destaque.
  "landing.tabs.gathering": "Eventos",
  "landing.tabs.story": "Histórias",
  "landing.helper.gathering":
    "Só aparecem aqui eventos publicados, abertos a toda a gente e ainda por acontecer. Um evento sai da página inicial sozinho quando termina ou é cancelado.",
  "landing.helper.story":
    "As histórias originais publicadas na revista estão prontas a ser destacadas aqui. Uma história sai da página inicial sozinha se deixar de estar publicada.",
  "landing.picker.empty.gathering":
    "Ainda não há eventos públicos futuros elegíveis.",
  "landing.picker.empty.story": "Ainda não há histórias publicadas elegíveis.",
  "landing.list.empty.gathering.title": "Ainda sem eventos em destaque",
  "landing.list.empty.gathering.body":
    "Procura um evento público futuro e adiciona-o à página inicial.",
  "landing.list.empty.story.title": "Ainda sem histórias em destaque",
  "landing.list.empty.story.body":
    "Procura uma história publicada e adiciona-a à página inicial.",
  "landing.hidden.cancelled": "Oculto: cancelado",
  "landing.hidden.ended": "Oculto: já terminou",
  "landing.hidden.space_event": "Oculto: o evento pertence a um espaço",
  "landing.editor.kickerLabel": "Linha de destaque",
  "landing.editor.kickerHelper":
    "Opcional: uma linha curta por cima do título, até {max} caracteres.",
  // Contagem de caracteres por baixo da linha de destaque.
  "landing.editor.kickerCount": "{count}/{max}",
  "landing.editor.kickerPlaceholder.gathering": "ex.: Escolha do mês",
  "landing.editor.kickerPlaceholder.story": "ex.: Escolha da redação",

  // ── Pré-visualização da página inicial (AdminLandingPreview) ────────────
  "landing.preview.eyebrow": "Pré-visualização da página inicial",
  "landing.preview.device.label": "Tamanho da pré-visualização",
  "landing.preview.device.phone": "Telemóvel",
  "landing.preview.device.tablet": "Tablet",
  "landing.preview.device.desktop": "Computador",
  "landing.preview.loading": "A montar a pré-visualização…",
  "landing.preview.empty":
    "Ainda não há nada aqui. Adiciona a partir da lista para veres como fica na página inicial.",
  "landing.preview.pendingTitle": "Adicionado, detalhes ainda a carregar",
  "landing.preview.pendingNote":
    "Aparecem como cartões completos assim que os seus dados reais carregarem.",
  // Notas de pendentes por secção nas pré-visualizações de encontros e histórias.
  "landing.preview.pendingNote.gathering":
    "Estes aparecem como linhas completas quando os dados ao vivo carregarem.",
  "landing.preview.pendingNote.story":
    "Estes aparecem como cartões completos quando os dados ao vivo carregarem.",

  // Landing preview editor (/admin/landing)
  "landing.liveLinks.trigger": "Ver páginas públicas",
  "landing.sections.aria": "Secções da página inicial",
  "landing.sections.liveCount_one": "{count} ativo",
  "landing.sections.liveCount_other": "{count} ativos",
  "landing.workspace.ineligibleSlotNote":
    "Quem visita não vê isto agora porque {reason}.",
  "landing.rail.moveUp": "Mover para cima",
  "landing.rail.moveDown": "Mover para baixo",
  "landing.rail.needsFix": "Preenche para guardar",
  "landing.rail.liveToast": "{name} está ativo na página inicial",
  "landing.rail.hiddenToast": "{name} está oculto na página inicial",
  "landing.rail.undo": "Anular",
  "landing.rail.discardSlotCta": "Descartar alterações",
  "landing.saveBar.blockedTooLong_one": "Encurta {count} campo para guardar",
  "landing.saveBar.blockedTooLong_other": "Encurta {count} campos para guardar",
  "landing.remove.bodyUnsaved":
    "{name} sai da página inicial pública e as alterações por guardar são descartadas. Podes voltar a adicionar quando quiseres.",
  "landing.rail.needsShorten": "Encurta para guardar",
  "landing.workspace.savingWait":
    "A guardar as alterações. Podes mudar de secção daqui a pouco.",
  "landing.workspace.hint":
    "Clica num texto para o editar. Passa o rato por uma foto para a reposicionar ou substituir.",
  "landing.workspace.hintTextOnly": "Clica num texto para o editar.",
  "landing.workspace.hiddenSlotNote":
    "Oculto na página inicial. Ativa-o para o mostrares aqui.",
  "landing.workspace.switchConfirm.title":
    "Descartar as alterações por guardar?",
  "landing.workspace.switchConfirm.body_one":
    "Tens {count} alteração por guardar nesta secção. Mudar de secção descarta-a.",
  "landing.workspace.switchConfirm.body_other":
    "Tens {count} alterações por guardar nesta secção. Mudar de secção descarta-as.",
  "landing.workspace.switchConfirm.confirm": "Descartar alterações",
  "landing.workspace.switchConfirm.cancel": "Continuar a editar",
  "landing.workspace.leaveConfirm":
    "Tens alterações por guardar no editor da página inicial. Sair e descartá-las?",
  "landing.rail.heading": "Na página inicial",
  "landing.rail.stripAria": "Destaques na página inicial",
  "landing.rail.addCta.member": "Adicionar pessoa",
  "landing.rail.addCta.community": "Adicionar comunidade",
  "landing.rail.addCta.changemaker": "Adicionar agente de mudança",
  "landing.rail.addCta.gathering": "Adicionar evento",
  "landing.rail.addCta.story": "Adicionar história",
  "landing.rail.selectAria": "Mostrar {name} na pré-visualização",
  "landing.rail.dragHandleAria": "Arrastar {name} para reordenar",
  "landing.rail.state.live": "Ativo",
  "landing.rail.state.hidden": "Oculto",
  "landing.rail.unsaved": "Por guardar",
  "landing.rail.saveFailed": "Não guardado",
  "landing.rail.moreAria": "Mais ações para {name}",
  "landing.rail.removeCta": "Remover da página inicial",
  "landing.rail.drag.instructions":
    "Para pegar num destaque, prime Espaço ou Enter. Usa as setas para o mover, prime Espaço ou Enter para o largar, ou prime Escape para cancelar.",
  "landing.rail.drag.start": "Pegaste em {name}.",
  "landing.rail.drag.over":
    "{name} está agora na posição {position} de {total}.",
  "landing.rail.drag.end": "Largaste {name} na posição {position} de {total}.",
  "landing.rail.drag.cancel": "O movimento de {name} foi cancelado.",
  "landing.add.backCta": "Voltar à pesquisa",
  "landing.add.copyHeading": "O que deve a página inicial dizer sobre {name}?",
  "landing.inline.editAria.quote": "Editar a citação de {name}",
  "landing.inline.editAria.subtitle": "Editar o subtítulo de {name}",
  "landing.inline.editAria.blurb": "Editar a descrição de {name}",
  "landing.inline.editAria.cause": "Editar a causa de {name}",
  "landing.inline.editAria.kicker": "Editar a linha curta acima de {name}",
  "landing.inline.placeholder.subtitle": "Adicionar um subtítulo",
  "landing.inline.placeholder.kicker": "Adicionar uma linha curta",
  "landing.inline.placeholder.blurb": "Adicionar uma descrição",
  "landing.inline.placeholder.quote": "Adicionar uma citação",
  "landing.inline.placeholder.cause": "Adicionar uma causa",
  "landing.inline.keyboardHint":
    "Prime Ctrl ou Cmd e Enter, ou clica fora, para manter a alteração. Prime Escape para a cancelar.",
  "landing.inline.required.quote":
    "Adiciona uma citação. Os destaques de pessoas precisam de uma.",
  "landing.inline.required.cause":
    "Adiciona uma causa. Os destaques de agentes de mudança precisam de uma.",
  "landing.inline.required.blurb":
    "Adiciona uma descrição. Os destaques de agentes de mudança precisam de uma.",
  "landing.inline.tooLong.subtitle": "Mantém o subtítulo até {max} caracteres.",
  "landing.inline.tooLong.kicker": "Mantém a linha curta até {max} caracteres.",
  "landing.inline.tooLong.quote": "Mantém a citação até {max} caracteres.",
  "landing.inline.tooLong.cause": "Mantém a causa até {max} caracteres.",
  "landing.inline.tooLong.blurb": "Mantém a descrição até {max} caracteres.",
  "landing.inline.useProfileSubtitle": "Usar o subtítulo do perfil",
  "landing.tags.editCta": "Editar etiquetas",
  "landing.tags.applyCta": "Aplicar etiquetas",
  "landing.tags.editAria": "Editar etiquetas de {name}",
  "landing.tags.error.tooMany": "Fica-te por {max} etiquetas.",
  "landing.tags.error.tooLong": "Mantém cada etiqueta até {max} caracteres.",
  "landing.portrait.toolbarAria": "Ferramentas de foto para {name}",
  "landing.portrait.reposition": "Reposicionar",
  "landing.portrait.keepFraming": "Manter enquadramento",
  "landing.portrait.resetFraming": "Repor enquadramento",
  "landing.portrait.replace": "Substituir foto",
  "landing.portrait.add": "Adicionar foto",
  "landing.portrait.useProfile": "Usar a foto do perfil",
  "landing.portrait.removeUploadedPhoto": "Remover a foto carregada",
  "landing.portrait.zoomLabel": "Ampliar a foto de {name}",
  "landing.portrait.zoomValue": "{percent}%",
  "landing.portrait.frameAria":
    "Foto de {name}. Arrasta-a ou usa as setas para a reenquadrar.",
  "landing.portrait.hiddenNote":
    "{name} ocultou a foto, por isso a página inicial mostra as iniciais.",
  "landing.photoDialog.title": "Substituir a foto de {name} na página inicial",
  "landing.photoDialog.titleAdd":
    "Adicionar uma foto de {name} à página inicial",
  "landing.photoDialog.photoMissing": "Escolhe primeiro uma foto.",
  "landing.photoDialog.intro":
    "Esta foto aparece só na página inicial. O perfil de {name} mantém a sua foto.",
  "landing.photoDialog.dropZone": "Larga aqui uma foto ou escolhe uma",
  "landing.photoDialog.chooseCta": "Escolher foto",
  "landing.photoDialog.chooseAnotherCta": "Escolher outra foto",
  "landing.photoDialog.uploading": "A carregar a foto…",
  "landing.photoDialog.consent":
    "A pessoa retratada concordou com esta foto na página inicial",
  "landing.photoDialog.consentMissing":
    "Marca a caixa de consentimento para usar esta foto.",
  "landing.photoDialog.confirmCta": "Usar esta foto",
  "landing.photoDialog.pendingNote":
    "A nova foto fica pública quando guardares as alterações.",
  "landing.saveBar.aria": "Alterações por guardar na página inicial",
  "landing.saveBar.count_one": "{count} alteração por guardar",
  "landing.saveBar.count_other": "{count} alterações por guardar",
  "landing.saveBar.discard": "Descartar alterações",
  "landing.saveBar.save": "Guardar alterações",
  "landing.saveBar.saving": "A guardar…",
  "landing.saveBar.blocked_one":
    "Preenche {count} campo obrigatório para guardar",
  "landing.saveBar.blocked_other":
    "Preenche {count} campos obrigatórios para guardar",
  "landing.saveBar.savedToast_one":
    "Guardado. A página inicial já mostra a tua alteração.",
  "landing.saveBar.savedToast_other":
    "Guardado. A página inicial já mostra as tuas alterações.",
  "landing.saveBar.failed_one": "{count} alteração não foi guardada",
  "landing.saveBar.failed_other": "{count} alterações não foram guardadas",
  "landing.saveBar.failureLine": "{name}: {reason}",
  "landing.errors.landing_quote_required":
    "Adiciona uma citação antes de guardar. Os destaques de pessoas precisam de uma.",
  "landing.errors.landing_changemaker_copy_required":
    "Adiciona uma causa e uma descrição antes de guardar. Os destaques de agentes de mudança precisam das duas.",
  "landing.errors.landing_kicker_too_long":
    "A linha curta tem mais de 80 caracteres. Encurta-a e guarda outra vez.",
  "landing.errors.landing_subtitle_too_long":
    "O subtítulo tem mais de 120 caracteres. Encurta-o e guarda outra vez.",
  "landing.errors.landing_photo_consent_required":
    "A foto precisa da confirmação de consentimento. Confirma que a pessoa retratada concordou e guarda outra vez.",
  "landing.errors.landing_photo_not_yours":
    "Outra pessoa carregou esta foto. Carrega-a tu e guarda outra vez.",
  "landing.errors.landing_photo_upload_missing":
    "A foto carregada já não está no armazenamento. Escolhe-a outra vez e guarda.",
  "landing.errors.landing_override_member_only":
    "Só os destaques de pessoas aceitam foto ou enquadramento da página inicial.",
  "landing.errors.landing_feature_not_found":
    "Este destaque foi removido da página inicial enquanto editavas. Recarrega para veres a lista atual.",
  "landing.errors.landing_target_ineligible":
    "Não pode ir para a página inicial porque {reason}.",
  "landing.errors.ineligibleReason.consent_revoked":
    "a pessoa retirou o consentimento para destaque",
  "landing.errors.ineligibleReason.went_private": "o perfil é privado",
  "landing.errors.ineligibleReason.unpublished": "ainda não está publicado",
  "landing.errors.ineligibleReason.not_public": "não é público",
  "landing.errors.ineligibleReason.deleted": "foi eliminado",
  "landing.errors.ineligibleReason.cancelled": "foi cancelado",
  "landing.errors.ineligibleReason.ended": "já terminou",
  "landing.errors.ineligibleReason.space_event":
    "o evento pertence a um espaço e só quem está nesse espaço o pode ver",
  "landing.errors.ineligibleReason.unknown":
    "não cumpre as regras da página inicial",
  "landing.errors.landing_target_already_featured":
    "Isto já está na página inicial nesta secção.",
  "landing.errors.landing_order_mismatch":
    "A lista mudou enquanto a reordenavas. Recarrega e tenta outra vez.",
  "landing.errors.LANDING_COPY_TOO_LONG":
    "Uma linha passa do limite de caracteres. Encurta-a e guarda outra vez.",
  "landing.errors.LANDING_COPY_TOO_MANY_TAGS":
    "Este lugar de changemaker tem mais etiquetas do que o cartão mostra. Tira algumas e guarda outra vez.",
  "landing.errors.copyTooLong.quote":
    "Esta citação é demasiado longa. Mantém-na até {maxLength} caracteres.",
  "landing.errors.copyTooLong.cause":
    "Esta causa é demasiado longa. Mantém-na até {maxLength} caracteres.",
  "landing.errors.copyTooLong.blurb":
    "Esta descrição é demasiado longa. Mantém-na até {maxLength} caracteres.",
  "landing.errors.copyTooLong.tag":
    "Uma etiqueta é demasiado longa. Mantém cada etiqueta até {maxLength} caracteres.",
  "landing.errors.copyTooLong.unknown":
    "Este texto é demasiado longo. Mantém-no até {maxLength} caracteres.",
  "landing.errors.tooManyTags":
    "Um lugar de changemaker leva até {maxCount} etiquetas.",

  // ── Kit de imprensa (/admin/press-kit) ────────────────────────────────────
  "pressKit.header.sub":
    "Faz a curadoria da cobertura de imprensa e dos contactos mostrados no kit de imprensa público.",
  "pressKit.header.title": "Kit de <em>imprensa</em>",

  "pressKit.tabs.coverage": "Cobertura",
  "pressKit.tabs.team": "Equipa",

  "pressKit.fields.source": "Publicação",
  "pressKit.fields.sourcePlaceholder": "ex.: Público",
  "pressKit.fields.publishedOn": "Publicado",
  "pressKit.fields.publishedOnPlaceholder": "ex.: 4 mar 2026",
  "pressKit.fields.title": "Título",
  "pressKit.fields.titlePlaceholder": "O título da peça, tal como publicado.",
  "pressKit.fields.meta": "Detalhe",
  "pressKit.fields.metaHelper":
    "Autoria, extensão ou formato: mostrado sob o título.",
  "pressKit.fields.metaPlaceholder": "ex.: Reportagem longa · por Ana Sá Lopes",
  "pressKit.fields.url": "Ligação",
  "pressKit.fields.urlHelper":
    "Opcional: deixa em branco se não houver versão online.",
  "pressKit.fields.urlPlaceholder": "https://…",
  "pressKit.fields.name": "Nome",
  "pressKit.fields.namePlaceholder": "ex.: Marta Reis",
  "pressKit.fields.role": "Função",
  "pressKit.fields.rolePlaceholder": "ex.: Fundadora e diretora",
  "pressKit.fields.description": "Sobre o que fala",
  "pressKit.fields.descriptionPlaceholder":
    "ex.: Fala sobre estratégia, financiamento e a história da plataforma.",
  "pressKit.fields.email": "Email",
  "pressKit.fields.emailPlaceholder": "nome@queerpulse.app",
  "pressKit.fields.languages": "Línguas",
  "pressKit.fields.languagesPlaceholder": "ex.: EN / PT",
  "pressKit.fields.avatarUrl": "Foto",
  "pressKit.fields.avatarUrlHelper": "Opcional: uma ligação para a fotografia.",
  "pressKit.fields.avatarUrlPlaceholder": "https://…",

  "pressKit.add.coverage.cta": "Adicionar cobertura",
  "pressKit.add.coverage.submit": "Adicionar ao kit",
  "pressKit.add.coverage.toast": "Cobertura adicionada",
  "pressKit.add.coverage.error": "Não foi possível adicionar. Tenta de novo",
  "pressKit.add.team.cta": "Adicionar contacto",
  "pressKit.add.team.submit": "Adicionar ao kit",
  "pressKit.add.team.toast": "Contacto adicionado",
  "pressKit.add.team.error": "Não foi possível adicionar. Tenta de novo",

  "pressKit.list.inactivePill": "Oculto por ti",
  "pressKit.list.loadError.title": "O kit de imprensa não carregou",
  "pressKit.list.loadError.body":
    "A falha é do nosso lado, por isso nada aparece porque nada chegou. Tenta de novo.",
  "pressKit.list.previewEmpty": "Ainda sem detalhe.",
  "pressKit.list.moveUpAria": "Mover {name} para cima",
  "pressKit.list.moveDownAria": "Mover {name} para baixo",
  "pressKit.list.activeToggleAria": "Mostrar {name} no kit de imprensa público",
  "pressKit.list.activeToggleLabel": "Visível",
  "pressKit.list.activeToggleError":
    "Não foi possível atualizar. Tenta de novo",
  "pressKit.list.reorderError": "Não foi possível reordenar. Tenta de novo",
  "pressKit.list.empty.coverage.title": "Ainda sem cobertura em destaque",
  "pressKit.list.empty.coverage.body":
    "Adiciona uma peça de imprensa acima para a mostrar no kit público.",
  "pressKit.list.empty.team.title": "Ainda sem contactos listados",
  "pressKit.list.empty.team.body":
    "Adiciona um contacto de imprensa acima para as jornalistas saberem a quem chegar.",

  "pressKit.editor.edit": "Editar",
  "pressKit.editor.close": "Fechar",
  "pressKit.editor.save": "Guardar",
  "pressKit.editor.savedToast": "Guardado",
  "pressKit.editor.saveError": "Não foi possível guardar. Tenta de novo",

  "pressKit.remove.cta": "Remover",
  "pressKit.remove.confirm": "Remover",
  "pressKit.remove.toast": "Removido do kit de imprensa",
  "pressKit.remove.error": "Não foi possível remover. Tenta de novo",
  "pressKit.remove.coverage.title": "Remover esta cobertura?",
  "pressKit.remove.coverage.body":
    "Deixará de aparecer no kit de imprensa público. Podes voltar a adicioná-la mais tarde.",
  "pressKit.remove.team.title": "Remover este contacto?",
  "pressKit.remove.team.body":
    "Deixará de aparecer no kit de imprensa público. Podes voltar a adicioná-lo mais tarde.",

  "pressKit.facts.title": "Factos (auto)",
  "pressKit.facts.sub":
    "Derivados dos dados da plataforma. Mostrados no kit público, e só de leitura aqui.",
  "pressKit.facts.empty": "Ainda sem factos disponíveis.",

  // ── Mensagens de marketing (/admin/marketing-messages) ────────────────────
  "marketingMessages.header.sub": "Textos prontos a enviar para divulgação",
  "marketingMessages.header.add": "Adicionar mensagem",
  "marketingMessages.search.groupLabel": "Pesquisar mensagens",
  "marketingMessages.search.label": "Pesquisar mensagens",
  "marketingMessages.search.placeholder": "Pesquisar mensagens",
  "marketingMessages.search.reorderOff":
    "Limpa a pesquisa para mover mensagens para cima ou para baixo.",
  "marketingMessages.loadError.title": "As mensagens não carregaram",
  "marketingMessages.empty.title": "Ainda sem mensagens",
  "marketingMessages.empty.body":
    "Guarda aqui os textos que envias quando contactas pessoas, para que qualquer pessoa da equipa os possa copiar.",
  "marketingMessages.noMatch.title":
    "Nenhuma mensagem corresponde à tua pesquisa",
  "marketingMessages.noMatch.body":
    "Experimenta outra palavra ou limpa a pesquisa para veres todas as mensagens.",
  "marketingMessages.card.tabs.label": "Idiomas de {title}",
  "marketingMessages.card.tabs.en": "English",
  "marketingMessages.card.tabs.pt": "Português",
  "marketingMessages.card.tabs.emptyMarker": "Vazio",
  "marketingMessages.card.tabs.emptyMarkerAria": "ainda sem texto",
  "marketingMessages.card.copy": "Copiar texto",
  "marketingMessages.card.copied": "Copiado",
  "marketingMessages.card.copiedAnnouncement":
    "Texto copiado para a área de transferência",
  "marketingMessages.card.copyBlocked":
    "O teu navegador bloqueou a cópia. Seleciona o texto e copia-o tu.",
  "marketingMessages.card.emptyLanguage.en": "Ainda sem versão em inglês",
  "marketingMessages.card.emptyLanguage.pt": "Ainda sem versão em português",
  "marketingMessages.card.addLanguage.en": "Adicionar versão em inglês",
  "marketingMessages.card.addLanguage.pt": "Adicionar versão em português",
  "marketingMessages.card.moveUp": "Mover para cima",
  "marketingMessages.card.moveDown": "Mover para baixo",
  "marketingMessages.card.moveUpAria": "Mover {title} para cima",
  "marketingMessages.card.moveDownAria": "Mover {title} para baixo",
  "marketingMessages.card.movedAnnouncement":
    "{title} passou para a posição {position}",
  "marketingMessages.card.editAria": "Editar {title}",
  "marketingMessages.card.deleteAria": "Eliminar {title}",
  "marketingMessages.editor.addTitle": "Adicionar mensagem",
  "marketingMessages.editor.editTitle": "Editar mensagem",
  "marketingMessages.editor.cancel": "Cancelar",
  "marketingMessages.editor.saveChanges": "Guardar alterações",
  "marketingMessages.editor.addMessage": "Adicionar mensagem",
  "marketingMessages.editor.savedToast": "Alterações guardadas",
  "marketingMessages.editor.addedToast": "Mensagem adicionada",
  "marketingMessages.editor.counter": "{length}/{limit}",
  "marketingMessages.editor.limitHint": "(até {limit} caracteres)",
  "marketingMessages.editor.saving": "A guardar…",
  "marketingMessages.editor.fields.title": "Título",
  "marketingMessages.editor.fields.titlePlaceholder": "ex. Pitch deck",
  "marketingMessages.editor.fields.usageNote": "Onde usar",
  "marketingMessages.editor.fields.usageNoteHelper":
    "Opcional. Diz à equipa onde esta mensagem encaixa.",
  "marketingMessages.editor.fields.usageNotePlaceholder":
    "ex. Publicar em grupos da comunidade",
  "marketingMessages.editor.fields.bodyEn": "Texto em inglês",
  "marketingMessages.editor.fields.bodyEnPlaceholder":
    "Escreve ou cola a versão em inglês",
  "marketingMessages.editor.fields.bodyPt": "Texto em português",
  "marketingMessages.editor.fields.bodyPtPlaceholder":
    "Escreve ou cola a versão em português",
  "marketingMessages.editor.discard.title": "Descartar as tuas alterações?",
  "marketingMessages.editor.discard.body":
    "O que mudaste nesta mensagem vai perder-se.",
  "marketingMessages.editor.discard.confirm": "Descartar alterações",
  "marketingMessages.editor.discard.keepEditing": "Continuar a editar",
  "marketingMessages.delete.title": 'Eliminar "{title}"?',
  "marketingMessages.delete.body": "Não dá para desfazer.",
  "marketingMessages.delete.confirm": "Eliminar mensagem",
  "marketingMessages.delete.cancel": "Cancelar",
  "marketingMessages.delete.toast": "Mensagem eliminada",
  "marketingMessages.errors.marketing_message_title_required":
    "Adiciona um título para a equipa encontrar esta mensagem.",
  "marketingMessages.errors.marketing_message_title_too_long":
    "Mantém o título até {limit} caracteres.",
  "marketingMessages.errors.marketing_message_note_too_long":
    'Mantém "Onde usar" até {limit} caracteres.',
  "marketingMessages.errors.marketing_message_text_required":
    "Adiciona um texto em inglês ou em português antes de guardar.",
  "marketingMessages.errors.marketing_message_text_too_long":
    "Mantém este texto até {limit} caracteres.",
  "marketingMessages.errors.marketing_message_not_found":
    "Esta mensagem já não existe. Alguém pode tê-la apagado, por isso recarrega a página para veres a lista atual.",
  "marketingMessages.errors.marketing_message_order_mismatch":
    "A lista mudou enquanto movias mensagens. Recarrega a página e tenta de novo.",

  // ── Integridade dos anúncios de habitação (Wave B1) — fila por risco ──

  // ── Relatórios consolidados da plataforma (ADM-17/ADM-19) — /admin/reports ──
  "reports.title": "<em>Relatórios</em> da plataforma",
  "reports.header.title": "<em>Relatórios</em> da plataforma",
  "reports.header.sub":
    "Crescimento, denúncias por tipo, finanças da governação e saúde das comunidades, num só lugar.",
  "reports.trends.title": "Crescimento e denúncias por tipo",
  "reports.trends.sub":
    "Ajusta o período para veres uma janela mais longa ou mais curta.",
  "reports.trends.rangeWeeks": "{count}sem",
  "reports.trends.rangeYear": "1 ano",
  "reports.trends.growthSub": "Total de pessoas · últimas {count} semanas",
  "reports.trends.exportGrowth": "Exportar CSV de crescimento",
  "reports.trends.exportReportsByType": "Exportar CSV de denúncias",
  "reports.trends.exportToast": "Exportação iniciada",
  "reports.trends.exportError": "Não foi possível exportar. Tenta de novo",
  "reports.finance.title": "Finanças da governação",
  "reports.finance.sub": "Receita, despesa e excedente trimestrais.",
  "reports.finance.latestQuarter": "Último trimestre: {quarter}",
  "reports.finance.income": "Receita: {amount}",
  "reports.finance.expense": "Despesa: {amount}",
  "reports.finance.surplus": "Excedente: {amount}",
  "reports.finance.notEntered": "ainda por introduzir",
  "reports.communityHealth.title": "Saúde das comunidades",
  "reports.communityHealth.sub":
    "Uma fotografia da pontuação de saúde de cada comunidade.",
  "reports.communityHealth.asOfNow":
    "A partir das {time}. Uma fotografia num momento.",
  "reports.communityHealth.notMeasured": "Ainda não medido",
  "reports.communityHealth.needsSupportChip": "Precisa de apoio",
  "reports.communityHealth.columns.name": "Comunidade",
  "reports.communityHealth.columns.score": "Pontuação",
  "reports.communityHealth.columns.activity": "Atividade",
  "reports.communityHealth.columns.members": "Membros",
  "reports.communityHealth.columns.openReports": "Denúncias abertas",

  "dashboard.viewFullReport": "Ver relatório completo",
  "dashboard.landingVisits.title": "Visitas à página inicial",
  "dashboard.landingVisits.sub":
    "Contagens diárias anónimas, sem dados pessoais",
  "dashboard.landingVisits.range30": "Últimos 30 dias",
  "dashboard.landingVisits.range90": "Últimos 90 dias",
  "dashboard.landingVisits.total_one": "{count} visita",
  "dashboard.landingVisits.total_other": "{count} visitas",
  "dashboard.landingVisits.topSources": "Principais origens",
  "dashboard.landingVisits.sourceDirect": "Direto ou desconhecido",
  "dashboard.landingVisits.ariaLabel": "Visitas diárias à página inicial",
  "dashboard.landingVisits.empty":
    "Ainda não há visitas contadas. Partilha a página e volta mais tarde.",
  "dashboard.landingVisits.loadError":
    "Não foi possível carregar as visitas à página inicial",
  "dashboard.landingVisits.retry": "Tentar de novo",
  "dashboard.landingVisits.tip_one": "{day}: {countLabel} visita",
  "dashboard.landingVisits.tip_other": "{day}: {countLabel} visitas",
  "dashboard.landingVisits.tipCount_one": "{countLabel} visita",
  "dashboard.landingVisits.tipCount_other": "{countLabel} visitas",
  "dashboard.landingVisits.rangeLabel": "Período",
  "dashboard.landingVisits.pageLabel": "Página",
  "dashboard.landingVisits.pageHome": "Página inicial",
  "dashboard.landingVisits.pageStudio": "Página do Studio",
  "dashboard.landingVisits.subStudio":
    "Visitas anónimas à página do Studio por quem não tem sessão iniciada, por dia",

  // ── CNT-14: CRUD de diretório de recursos (admin) ───────────────────────
  "adminResourceListings.title": "Diretório de <em>recursos</em>",
  "adminResourceListings.header.sub":
    "As organizações reais e verificadas de Apoio Jurídico e Testagem de Saúde Sexual que os membros podem contactar. Publicar aqui é sempre um passo deliberado: aprovar uma sugestão nunca cria um recurso automaticamente.",
  "adminResourceListings.newCta": "Novo recurso",
  "adminResourceListings.loadError": "Não foi possível carregar os recursos.",
  "adminResourceListings.category.legal_aid": "Apoio Jurídico",
  "adminResourceListings.category.sexual_health_testing":
    "Testagem de Saúde Sexual",
  "adminResourceListings.status.active": "Ativo",
  "adminResourceListings.status.archived": "Arquivado",
  "adminResourceListings.row.noRegion": "Sem região definida",
  "adminResourceListings.field.category": "Categoria",
  "adminResourceListings.field.title": "Título",
  "adminResourceListings.field.description": "Descrição",
  "adminResourceListings.field.region": "Região / morada",
  "adminResourceListings.field.phone": "Telefone",
  "adminResourceListings.field.email": "E-mail",
  "adminResourceListings.field.website": "Site",
  "adminResourceListings.field.status": "Estado",
  "adminResourceListings.form.editEyebrow": "Editar recurso",
  "adminResourceListings.form.editTitle": "Editar recurso",
  "adminResourceListings.form.createTitle": "Novo recurso",
  "adminResourceListings.form.createCta": "Criar recurso",
  "adminResourceListings.toast.created": '"{title}" foi publicado.',
  "adminResourceListings.toast.updated": '"{title}" foi atualizado.',
  "adminResourceListings.toast.removed": '"{title}" foi removido.',
  "adminResourceListings.delete.title": 'Remover "{title}"?',
  "adminResourceListings.delete.body":
    "Este recurso deixará de ser mostrado aos membros. Esta ação não pode ser desfeita aqui.",
  "adminResourceListings.delete.confirmCta": "Remover recurso",
  "adminResourceListings.emptyTitle": "Ainda não há recursos",
  "adminResourceListings.emptyBody":
    "Cria o primeiro, ou espreita a fila de sugestões para ideias.",

  // ── CNT-14: fila de revisão de sugestões (admin) ────────────────────────
  "adminResourceSuggestions.title": "Sugestões de <em>recursos</em>",
  "adminResourceSuggestions.header.title": "Sugestões de <em>recursos</em>",
  "adminResourceSuggestions.header.sub":
    "Todos os recursos de Apoio Jurídico / Testagem de Saúde Sexual sugeridos por membros. Aprovar aqui apenas regista a decisão: publica o recurso real e verificado manualmente em Diretório de recursos.",
  "adminResourceSuggestions.filter.all": "Todas as categorias",
  "adminResourceSuggestions.category.legal_aid": "Apoio Jurídico",
  "adminResourceSuggestions.category.sexual_health_testing":
    "Testagem de Saúde Sexual",
  "adminResourceSuggestions.status.pending": "Pendente",
  "adminResourceSuggestions.status.approved": "Aprovada",
  "adminResourceSuggestions.status.declined": "Recusada",
  "adminResourceSuggestions.status.archived": "Arquivada",
  "adminResourceSuggestions.action.approve": "Aprovar",
  "adminResourceSuggestions.action.decline": "Recusar",
  "adminResourceSuggestions.action.archive": "Arquivar",
  "adminResourceSuggestions.row.by": "Sugerido por {name}",
  "adminResourceSuggestions.row.sent": "Enviado a {date}",
  "adminResourceSuggestions.unknownMember": "Um membro",
  // PRD-269: ver a nota no catálogo EN.
  "adminResourceSuggestions.approve.eyebrow": "Aprovar e publicar",
  "adminResourceSuggestions.approve.title":
    "Revê a ficha antes de ficar visível",
  "adminResourceSuggestions.approve.body":
    "Aprovar publica {name} no diretório público de imediato. Confirma cada campo primeiro: estes dados foram escritos de memória por um membro e ninguém os verificou.",
  "adminResourceSuggestions.approve.confirmCta": "Aprovar e publicar",
  "adminResourceSuggestions.approve.noteLabel": "Nota para o membro",
  "adminResourceSuggestions.approve.notePlaceholder":
    "Opcional. Quem sugeriu isto vai ler.",
  "adminResourceSuggestions.approve.contactRequired":
    "Adiciona um telefone, um email ou um site. Uma ficha que ninguém consegue contactar não vale a pena publicar.",
  "adminResourceSuggestions.publishedChip": "No diretório",
  "adminResourceSuggestions.empty": "Ainda não há sugestões.",
  "adminResourceSuggestions.error": "Não foi possível carregar as sugestões.",
  "adminResourceSuggestions.loadMore": "Carregar mais",
  "adminResourceSuggestions.loadingMore": "A carregar…",
  "adminResourceSuggestions.toast.approved": "Sugestão aprovada.",
  "adminResourceSuggestions.toast.declined": "Sugestão recusada.",
  "adminResourceSuggestions.toast.archived": "Sugestão arquivada.",
  "adminResourceSuggestions.toast.error":
    "Não foi possível atualizar a sugestão.",

  // ── Pedidos de etiquetas de comunidades (AdminCommunityTagRequestsPage) ───
  "adminCommunityTagRequests.title": "Pedidos de <em>etiquetas</em>",
  "adminCommunityTagRequests.header.title": "Pedidos de <em>etiquetas</em>",
  "adminCommunityTagRequests.header.sub":
    "Sugestões de etiquetas de proprietários e moderadores de comunidades, para etiquetas que ainda não existem.",
  "adminCommunityTagRequests.filter.pending": "Pendentes",
  "adminCommunityTagRequests.filter.resolved": "Resolvidos",
  "adminCommunityTagRequests.filter.all": "Todos",
  "adminCommunityTagRequests.status.pending": "Pendente",
  "adminCommunityTagRequests.status.resolved": "Resolvido",
  "adminCommunityTagRequests.row.by": "Pedido por {name}",
  "adminCommunityTagRequests.row.sent": "Enviado a {date}",
  "adminCommunityTagRequests.unknownRequester": "Um membro",
  "adminCommunityTagRequests.withheldRequester": "Não visível aqui",
  "adminCommunityTagRequests.action.resolve": "Resolver",
  "adminCommunityTagRequests.empty": "Ainda não há pedidos de etiquetas.",
  "adminCommunityTagRequests.error":
    "Não foi possível carregar os pedidos de etiquetas.",
  "adminCommunityTagRequests.loadMore": "Carregar mais",
  "adminCommunityTagRequests.loadingMore": "A carregar…",
  "adminCommunityTagRequests.toast.resolved": "Pedido de etiqueta resolvido.",
  "adminCommunityTagRequests.toast.error":
    "Não foi possível resolver o pedido.",

  // ── Pedidos de espaços de comunidades (AdminCommunitySpaceRequestsPage) ───
  "adminCommunitySpaceRequests.title": "Pedidos de <em>espaços</em>",
  "adminCommunitySpaceRequests.header.title": "Pedidos de <em>espaços</em>",
  "adminCommunitySpaceRequests.header.sub":
    "Pessoas responsáveis e cotitulares a pedir para abrir espaços dentro da sua comunidade. Aprovar ativa os espaços de imediato.",
  "adminCommunitySpaceRequests.filter.open": "Em aberto",
  "adminCommunitySpaceRequests.filter.approved": "Aprovados",
  "adminCommunitySpaceRequests.filter.declined": "Recusados",
  "adminCommunitySpaceRequests.filter.all": "Todos",
  "adminCommunitySpaceRequests.status.open": "Em aberto",
  "adminCommunitySpaceRequests.status.approved": "Aprovado",
  "adminCommunitySpaceRequests.status.declined": "Recusado",
  "adminCommunitySpaceRequests.status.withdrawn": "Retirado",
  "adminCommunitySpaceRequests.row.by": "Pedido por {name}",
  "adminCommunitySpaceRequests.row.sent": "Pedido {age}",
  "adminCommunitySpaceRequests.row.declineReason": "Recusado: {reason}",
  "adminCommunitySpaceRequests.row.accessTier": "Acesso ao espaço: {tier}",
  "adminCommunitySpaceRequests.unknownRequester": "Uma pessoa que já saiu",
  "adminCommunitySpaceRequests.withheldRequester":
    "A pessoa responsável ou cotitular",
  "adminCommunitySpaceRequests.action.approve": "Aprovar",
  "adminCommunitySpaceRequests.action.decline": "Recusar",
  "adminCommunitySpaceRequests.decline.eyebrow": "Pedido de espaços",
  "adminCommunitySpaceRequests.decline.title": "Recusar este pedido?",
  "adminCommunitySpaceRequests.decline.label": "Motivo (opcional)",
  "adminCommunitySpaceRequests.decline.placeholder":
    "O que as ajudaria a voltar a pedir mais tarde?",
  "adminCommunitySpaceRequests.decline.hint":
    "A equipa da comunidade vê isto nas ferramentas de moderação.",
  "adminCommunitySpaceRequests.decline.confirm": "Recusar pedido",
  "adminCommunitySpaceRequests.empty": "Não há pedidos aqui.",
  "adminCommunitySpaceRequests.error":
    "Não foi possível carregar os pedidos de espaços.",
  "adminCommunitySpaceRequests.loadMore": "Carregar mais",
  "adminCommunitySpaceRequests.loadingMore": "A carregar…",
  "adminCommunitySpaceRequests.toast.approved": "Espaços ativados em {name}",
  "adminCommunitySpaceRequests.toast.declined": "Pedido recusado",
  "adminCommunitySpaceRequests.toast.notOpen":
    "Este pedido já foi decidido ou retirado.",
  "adminCommunitySpaceRequests.toast.error":
    "Não foi possível guardar. Tenta de novo.",

  // ── 2026-08-21 code-review 4.6 fixes ──
  "members.flagged.openMemberAriaLabel": "Abrir os detalhes de {handle}",
  "members.flagged.loadingDrawerLabel": "A carregar os detalhes do membro",
  "members.flagged.loadErrorToast":
    "Não foi possível carregar os detalhes deste membro. Tenta outra vez",
  "adminListings.queerOwned.verifyCta": "Confirmar negócio queer",
  "adminListings.queerOwned.unverifyCta": "Retirar negócio queer",
  "adminListings.queerOwned.toast.verified":
    "{name} passou a ter o selo de negócio queer verificado.",
  "adminListings.queerOwned.toast.unverified":
    "Retirámos o selo de negócio queer verificado a {name}.",
  "adminListings.queerOwned.toast.failed":
    "Não foi possível atualizar o selo de negócio queer de {name}",
  "adminListings.refusal.statusSelfReview":
    "Geres ou sugeriste esta listagem, por isso tem de ser outra pessoa da equipa a definir o estado.",
  "adminListings.refusal.bulkStatusSelfReview_one":
    "Geres ou sugeriste {count} das listagens selecionadas, por isso tem de ser outra pessoa da equipa a definir o estado. Nada foi movido.",
  "adminListings.refusal.bulkStatusSelfReview_other":
    "Geres ou sugeriste {count} das listagens selecionadas, por isso tem de ser outra pessoa da equipa a definir o estado delas. Nada foi movido.",
  "adminListings.refusal.badgeSelfReview":
    "Geres ou sugeriste esta listagem, por isso tem de ser outra pessoa da equipa a decidir o selo de negócio queer.",
  "listingClaims.loadError.title": "A fila de reivindicações não carregou",
  "listingClaims.loadError.body":
    "A falha é do nosso lado, por isso a fila está vazia porque nada chegou. Pode haver reivindicações pendentes. Tenta de novo.",
  "communities.grid.truncatedNotice":
    "A leitura das denúncias atingiu o limite. Podem faltar denúncias recentes nestes números de saúde.",
  "communities.queue.truncatedNotice":
    "A leitura das denúncias atingiu o limite. Podem faltar denúncias desta comunidade na lista abaixo.",
  "communities.settings.mod.removeFromCommunityAriaLabel":
    "Remover {name} da comunidade",
  "communities.settings.mod.removeFromCommunityConfirmTitle":
    "Remover {name} desta comunidade?",
  "communities.settings.mod.removeFromCommunityConfirmBody":
    "{name} perde o papel de moderação e o lugar na comunidade, e recebe um aviso de que já não faz parte dela. As publicações ficam. Pode voltar a pedir para entrar, segundo as regras de entrada da comunidade.",
  "communities.settings.mod.removeFromCommunityCta": "Remover da comunidade",
  "communities.settings.mod.removeFromCommunityConfirmBodyBarred":
    "{name} perde o papel de moderação e o lugar na comunidade, e recebe um aviso de que já não faz parte dela. As publicações ficam. Não pode voltar a pedir para entrar nesta comunidade até a moderação levantar o impedimento.",
  "communities.settings.mod.removeFromCommunityAndBarCta":
    "Remover e impedir regresso",
  "communities.settings.mod.removeFromCommunityBarLabel":
    "Impedir também que volte a entrar nesta comunidade",
  "communities.settings.mod.removeFromCommunityBarHint":
    "A pessoa fica a saber que não pode voltar a entrar. A moderação da comunidade pode levantar isto mais tarde.",
  "communities.settings.mod.removedFromCommunityToast":
    "Removemos {name} da comunidade",
  "communities.settings.mod.removeFromCommunityFailedToast":
    "Não foi possível remover {name} da comunidade",
  "communities.settings.mod.removeFromCommunityOwnerError":
    "Não é possível remover da comunidade quem a fundou.",
  "governance.overview.badge.neverEdited": "Ainda sem edições",
  "governance.overview.badge.editedBy": "Editado por {name} em {date}",
  "governance.overview.edit.dragToReorder": "Arrasta para reordenar",
  "governance.overview.edit.removeRow": "Remover esta linha",
  "governance.overview.edit.removeRowNamed": "Remover {label}",
  "governance.overview.edit.moveRowUp": "Mover {label} para cima",
  "governance.overview.edit.moveRowDown": "Mover {label} para baixo",
  "governance.overview.edit.rowMoved":
    "{label} passou para a posição {position} de {total}",
  "governance.overview.edit.saved":
    "Guardado no rascunho. Publica quando estiveres pronto.",
  "governance.overview.edit.error":
    "Não foi possível guardar. Tenta novamente.",
  // ── Separador Política: o rascunho ao nível da página ───────────────────
  "governance.policy.section.health": "Saúde da comunidade",
  "governance.policy.section.moderationSteps": "Como funciona a moderação",
  "governance.policy.section.council": "Conselho consultivo",
  "governance.policy.section.principles": "Princípios da plataforma",
  "governance.policy.section.decisions": "Registo de decisões",
  "governance.policy.section.unsaved": "Alterações por guardar",

  "governance.policy.rail.label": "Secções da página de Governação",
  "governance.policy.rail.head": "Secções",
  "governance.policy.rail.collapse": "Recolher secções",
  "governance.policy.rail.expand": "Expandir secções",
  "governance.policy.rail.changed": "Tem alterações por guardar",
  "governance.policy.rail.rowCount_one": "{count} linha",
  "governance.policy.rail.rowCount_other": "{count} linhas",
  "governance.policy.rail.lastEdit": "Última edição",
  "governance.policy.rail.lastEditValue": "{date} por {name}",

  "governance.policy.bar.changes_one": "{count} alteração",
  "governance.policy.bar.changes_other": "{count} alterações",
  "governance.policy.bar.changesDetail_one":
    "em {count} secção. Nada fica público até guardares e publicares.",
  "governance.policy.bar.changesDetail_other":
    "em {count} secções. Nada fica público até guardares e publicares.",
  "governance.policy.bar.clean": "Sem alterações por guardar",
  "governance.policy.bar.cleanDetail":
    "A página pública corresponde a este rascunho.",
  "governance.policy.bar.review": "Rever alterações",
  "governance.policy.bar.discard": "Descartar",
  "governance.policy.bar.discarded":
    "Rascunho reposto para a versão publicada.",
  "governance.policy.bar.save": "Guardar todas as alterações",

  "governance.policy.review.eyebrow": "Página de Governação",
  "governance.policy.review.title": "Antes de guardares",
  "governance.policy.review.sub":
    "Estas são as diferenças entre o teu rascunho e o que os membros podem ler neste momento.",
  "governance.policy.review.keepEditing": "Continuar a editar",
  "governance.policy.review.note":
    "Porquê (opcional, aparece no registo de auditoria)",
  "governance.policy.review.notePlaceholder":
    "ex.: números do 2.º trimestre aprovados pelo conselho",

  "governance.policy.diff.empty": "vazio",
  "governance.policy.diff.row": "Linha {index}",
  "governance.policy.diff.added": "Nova linha: {value}",
  "governance.policy.diff.removed": "Linha removida: {value}",

  "governance.policy.field.stat": "Indicador",
  "governance.policy.field.trendArrow": "Seta de tendência",
  "governance.policy.field.step": "Passo",
  "governance.policy.field.stepText": "O que os membros leem",
  "governance.policy.field.promise": "Promessa",
  "governance.policy.field.entry": "Entrada",

  "governance.policy.add.stat": "Adicionar um indicador",
  "governance.policy.add.step": "Adicionar um passo",

  "governance.policy.hint.wordingInBundle":
    "O texto vive no pacote de traduções. Esta lista controla a ordem e o que aparece.",

  "governance.policy.aria.figure": "Número de {label}",
  "governance.policy.aria.trend": "Linha de tendência de {label}",
  "governance.policy.aria.trendCount": "Número da tendência de {label}",
  "governance.policy.aria.up": "Mostrar {label} como um aumento",
  "governance.policy.aria.seatMember": "Quem ocupa o lugar: {label}",
  "governance.policy.aria.tint": "Cor do avatar de {label}",
  "governance.policy.aria.icon": "Ícone de {label}",

  "governance.policy.preview.label": "Página pública, ao vivo",
  "governance.policy.preview.open": "Pré-visualização pública",
  "governance.policy.preview.collapse": "Esconder a pré-visualização",
  "governance.policy.preview.expand": "Mostrar a pré-visualização",
  "governance.policy.preview.url": "queerpulse.com/governance",
  "governance.policy.preview.languageHint":
    "A pré-visualização mostra o idioma em que esta consola está.",
  "governance.policy.preview.zoomLabel": "Zoom da pré-visualização",
  "governance.policy.preview.zoomFit": "Ajustar",
  "governance.policy.preview.zoomFull": "100%",
  "governance.policy.preview.editing":
    "A editar {section}, destacado na pré-visualização. Nada fica público até guardares e publicares.",
  "governance.policy.preview.emptySection":
    "Nada listado. Os membros encontrariam aqui uma secção vazia.",
  // PRD-265: ver a nota no catálogo EN.
  "governance.overview.edit.textEn": "{label}, inglês",
  "governance.overview.edit.textPt": "{label}, português",
  "governance.overview.edit.restoreSeeded": "Repor uma entrada do pacote",
  "governance.overview.edit.needsBothLanguages":
    "Preenche o inglês e o português em todas as entradas que escreveste. Nada aqui é traduzido depois.",
  "governance.overview.decisions.addDecision": "Adicionar uma decisão",
  "governance.overview.decisions.newEntry": "Nova decisão",
  "governance.overview.decisions.field.lead": "Decisão",
  "governance.overview.decisions.field.body": "O que aconteceu",
  "governance.overview.principles.addPrinciple": "Adicionar um princípio",
  "governance.overview.principles.newEntry": "Novo princípio",
  "governance.overview.principles.field.titleText": "Princípio",
  "governance.overview.principles.field.bodyText": "O que significa",
  "governance.overview.council.newSeat": "Novo lugar",
  "governance.overview.health.title": "Saúde da <em>comunidade</em>",
  "governance.overview.health.sub":
    "Os números da página pública de Governação, na ordem em que as pessoas os veem. As pessoas ativas são contadas em direto e não se escrevem aqui.",
  "governance.overview.health.field.value": "Valor",
  "governance.overview.health.field.trend": "Linha de tendência",
  "governance.overview.health.field.trendCount": "Número da tendência",
  "governance.overview.health.field.up": "Mostrar como subida",
  "governance.overview.health.field.upOn": "Seta e tom verde",
  "governance.overview.health.field.upOff": "Simples, sem seta",
  "governance.overview.health.field.trendCountUnused":
    "Esta linha de tendência não usa número.",
  "governance.overview.moderation.title": "Como funciona a <em>moderação</em>",
  "governance.overview.moderation.sub":
    "Os passos que as pessoas leem na página pública de Governação, pela ordem em que acontecem.",
  "governance.overview.council.title": "Conselho <em>consultivo</em>",
  "governance.overview.council.sub":
    "Quem tem assento no conselho, e por que ordem aparece na página pública de Governação. Os assentos são ocupados pela equipa da plataforma.",
  "governance.overview.council.field.member": "Assento ocupado por",
  "governance.overview.council.pickMember": "Escolhe alguém da equipa…",
  "governance.overview.council.needsMember":
    "Cada assento precisa de alguém da equipa antes de poderes guardar.",
  "governance.overview.council.offRoster": "{name} · já não é da equipa",
  "governance.overview.council.unresolvedMember": "Este membro já não existe",
  "governance.overview.council.field.role": "Papel",
  "governance.overview.council.field.tint": "Cor do avatar",
  "governance.overview.council.addSeat": "Adicionar um assento",
  "governance.overview.principles.title": "Princípios da <em>plataforma</em>",
  "governance.overview.principles.sub":
    "As promessas listadas na página pública de Governação, pela ordem em que as pessoas as leem.",
  "governance.overview.principles.field.icon": "Ícone",
  "governance.overview.decisions.title": "Decisões <em>recentes</em>",
  "governance.overview.decisions.sub":
    "Que decisões aparecem no registo público, das mais recentes para as mais antigas.",
  "members.verify.mutualLabel": "Conhecimento em comum",
  "members.verify.page.title": "Pedidos de <em>convite</em>",
  "members.verify.page.sub":
    "Todas as pessoas que pediram um convite. Abre o guia aqui em baixo antes da primeira análise.",
  "errors.updatePartner":
    "Não foi possível atualizar essa organização parceira",
  "errors.saveChanges": "Não foi possível guardar essas alterações",
  "errors.createCoop": "Não foi possível criar essa cooperativa",
  "errors.createTier": "Não foi possível criar esse escalão",
  "errors.saveDecision": "Não foi possível guardar essa decisão",
  "errors.removeListing": "Não foi possível remover esse recurso",
  "errors.updateCoop": "Não foi possível atualizar essa cooperativa",
  "errors.removeCoop": "Não foi possível remover essa cooperativa",
  "errors.saveTestimonial": "Não foi possível guardar esse testemunho",
  "errors.updateTier": "Não foi possível atualizar esse escalão",
  "errors.removeTier": "Não foi possível remover esse escalão",
  "errors.createListing": "Não foi possível criar esse recurso",
  "errors.saveChange": "Não foi possível guardar essa alteração",
  "errors.updateTargetDate": "Não foi possível atualizar a data da meta",
  "errors.updateVisibility": "Não foi possível atualizar a visibilidade",
  "errors.createItem": "Não foi possível criar esse item",
  "errors.archiveItem": "Não foi possível arquivar esse item",
  "errors.deleteItem": "Não foi possível eliminar esse item",
  "errors.restoreItem": "Não foi possível restaurar esse item",
  "errors.saveStat": "Não foi possível guardar essa estatística",
  "governance.finances.edit.field.amountInvalid":
    "Escreve isto como número. 1840, 1840,50 e 1 840,50 funcionam todos.",
  "governance.finances.edit.field.amountRequired":
    "Esta linha precisa de um valor. Desliga a linha se já não se aplica.",
  "governance.finances.edit.field.newLine": "Nova linha {position}",
  "governance.finances.edit.blockedByAmounts":
    "Só podes guardar quando todos os valores assinalados forem números.",
  "governance.finances.edit.addLine": "Adicionar uma linha",
  "governance.finances.edit.breakdown.toggle": "Dividir em itens",
  "governance.finances.edit.breakdown.toggleCount_one": "{count} item",
  "governance.finances.edit.breakdown.toggleCount_other": "{count} itens",
  "governance.finances.edit.breakdown.readsAs": "Lê-se como {amount}",
  "governance.finances.edit.breakdown.amountRequired":
    "Adiciona um montante ou remove este item.",
  "governance.finances.edit.breakdown.amountNegative":
    "Usa um montante igual ou superior a zero.",
  "governance.finances.edit.breakdown.amountTooPrecise":
    "Usa no máximo duas casas decimais e até 12 dígitos.",
  "governance.finances.edit.breakdown.sumCaption_one": "Soma de {count} item",
  "governance.finances.edit.breakdown.sumCaption_other":
    "Soma de {count} itens",
  "governance.finances.edit.breakdown.empty":
    "Adiciona itens e o montante desta linha passa a ser o total deles.",
  "governance.finances.edit.breakdown.col.name": "Nome",
  "governance.finances.edit.breakdown.col.period": "Detalhe",
  "governance.finances.edit.breakdown.col.amount": "Montante",
  "governance.finances.edit.breakdown.newItem": "Item {position}",
  "governance.finances.edit.breakdown.aria.name": "Item {position}: nome",
  "governance.finances.edit.breakdown.aria.period": "{label}: detalhe",
  "governance.finances.edit.breakdown.aria.amount": "{label}: montante",
  "governance.finances.edit.breakdown.namePlaceholder": "ex.: Alojamento",
  "governance.finances.edit.breakdown.periodPlaceholder": "ex.: 15 €/mês",
  "governance.finances.edit.breakdown.remove": "Remover {label}",
  "governance.finances.edit.breakdown.add": "Adicionar um item",
  "governance.finances.edit.breakdown.full": "Uma linha leva até {max} itens.",
  "governance.finances.edit.breakdown.blocked":
    "Corrige os itens da discriminação assinalados antes de guardar.",
  "governance.finances.edit.blockedByLabels":
    "Cada linha precisa de um nome antes de poderes guardar.",
  "governance.finances.status.public":
    "{quarter} está visível na página pública de Governação.",
  "governance.finances.status.hidden":
    "{quarter} só aparece na página pública de Governação quando todos os números principais estiverem introduzidos.",
  "governance.finances.report.cta": "Editar relatório público",
  "governance.finances.report.title": "Editar o <em>relatório público</em>",
  "governance.finances.report.sub":
    "Os cartões, notas, parceiros e reserva que a página de Governação mostra ao lado dos números deste trimestre. Cada lista é guardada por inteiro.",
  "governance.finances.report.section.stats": "Cartões de números",
  "governance.finances.report.section.notes":
    "Como funcionam as finanças dos eventos",
  "governance.finances.report.section.partners": "Parceiros declarados",
  "governance.finances.report.section.reserve": "Reserva operacional",
  "governance.finances.report.col.figure": "Número",
  "governance.finances.report.col.label": "Legenda",
  "governance.finances.report.col.trend": "Tendência",
  "governance.finances.report.col.rising": "A subir",
  "governance.finances.report.col.lead": "Destaque",
  "governance.finances.report.col.text": "Texto",
  "governance.finances.report.col.name": "Nome",
  "governance.finances.report.col.amount": "Montante",
  "governance.finances.report.col.scope": "Destinado a",
  "governance.finances.report.col.held": "Valor atual",
  "governance.finances.report.col.target": "Meta",
  "governance.finances.report.col.remove": "Remover",
  "governance.finances.report.add.stat": "Adicionar um cartão",
  "governance.finances.report.add.note": "Adicionar uma nota",
  "governance.finances.report.add.partner": "Adicionar um parceiro",
  "governance.finances.report.remove": "Remover a linha {position}",
  "governance.finances.report.empty": "Ainda não há nada aqui.",
  "governance.finances.report.aria.field": "{column}, linha {position}",
  "governance.finances.report.reserveHint":
    "Deixa os dois vazios para esconder a reserva.",
  "governance.finances.report.saved": "Relatório público atualizado.",
  "governance.finances.report.blockedByText":
    "Cada cartão precisa de um número e de uma legenda, cada nota de um destaque, e cada parceiro de um nome e de um destino.",
  "governance.finances.quarter.cta": "Abrir o próximo trimestre",
  "governance.finances.quarter.title": "Abrir um <em>trimestre</em>",
  "governance.finances.quarter.sub":
    "Cria um relatório vazio para a equipa de governação preencher. Só aparece na página pública quando todos os números principais estiverem introduzidos.",
  "governance.finances.quarter.field.quarter": "Trimestre",
  "governance.finances.quarter.field.year": "Ano",
  "governance.finances.quarter.option": "T{quarter}",
  "governance.finances.quarter.label": "{quarter}.º trimestre de {year}",
  "governance.finances.quarter.save": "Abrir trimestre",
  "governance.finances.quarter.saved": "Trimestre aberto.",
  "governance.finances.quarter.error":
    "Não foi possível abrir esse trimestre. Confirma que o trimestre mais recente tem todos os números principais introduzidos, e que este vem depois dele e ainda não tem relatório.",
  "moderation.action.created": "Denúncia recebida",
  "moderation.action.appealOverturned": "Recurso revogado",
  "moderation.action.conversationContextViewed":
    "Abriu a conversa em redor da mensagem denunciada",
  "moderation.action.messageDeletedByStaff":
    "Apagou uma mensagem para toda a gente",
  "moderation.action.reportMessageAttachmentViewed":
    "Abriu o ficheiro anexado à mensagem denunciada",
  "moderation.action.creatorDraftViewed": "Abriu um rascunho em curso",
  "moderation.oldestNote_one":
    "A mostrar {count} denúncia em aberto · a mais antiga chegou {oldest}",
  "moderation.oldestNote_other":
    "A mostrar {count} denúncias em aberto · a mais antiga chegou {oldest}",
  "members.drawer.label": "{name}, detalhe do membro",
  "members.drawer.verifyFailedToast": "Não foi possível verificar esta pessoa",
  "members.flagged.openReportsCta": "Ver denúncias",
  "members.flagged.openReportsAriaLabel": "Abrir as denúncias sobre {handle}",
  "modPanel.members.unavailableToast":
    "Não foi possível agir sobre a linha de {name}. Recarrega a lista de membros e tenta outra vez.",
  "modPanel.members.roleErrorToast":
    "O papel de {name} não mudou. Nada foi guardado, por isso tenta novamente daqui a pouco.",
  "modPanel.members.removeErrorToast":
    "{name} continua na comunidade. A remoção não foi concluída.",
  "modPanel.members.removeConfirm.title": "Remover {name}?",
  "modPanel.members.removeConfirm.body":
    "{name} perde acesso às publicações e aos eventos desta comunidade de imediato. Pode voltar a pedir para entrar mais tarde, e analisas esse pedido como qualquer outro.",
  "modPanel.members.removeConfirm.cta": "Sim, remover",
  "modPanel.requests.errorToast":
    "O pedido de {name} continua à espera. Essa decisão não foi concluída.",
  "modPanel.requests.approveAllConfirm.title_one": "Aprovar este pedido?",
  "modPanel.requests.approveAllConfirm.title_other":
    "Aprovar todos os {count} pedidos?",
  "modPanel.requests.approveAllConfirm.body_one":
    "Entra na comunidade de imediato. Podes remover alguém mais tarde no separador Membros.",
  "modPanel.requests.approveAllConfirm.body_other":
    "Os {count} entram na comunidade de imediato. Podes remover alguém mais tarde no separador Membros.",
  "modPanel.requests.approveAllConfirm.cta": "Sim, aprovar",
  "modPanel.requests.approvedSomeToast":
    "{approved} aprovados. {failed} não foram concluídos e continuam à espera de ti.",
  "modPanel.requests.approveAllFailedToast_one":
    "O pedido não foi concluído. Continua à espera de ti.",
  "modPanel.requests.approveAllFailedToast_other":
    "Nenhum dos {count} pedidos foi concluído. Continuam todos à espera de ti.",
  "common.notSet": "Por definir",
  "vouchGraph.pathSeparator": "para",
  "roadmap.modals.auditLog.empty": "Ainda não há alterações registadas.",
  "media.delete.confirmAnyway": "Eliminar mesmo assim",
  "media.delete.refusedTitle": "Este ficheiro ainda está em uso",
  "media.delete.refusedInUse_one":
    "O servidor voltou a verificar e este ficheiro ainda é usado num local, listado abaixo. Eliminá-lo agora quebra essa imagem de vez, e a decisão fica registada.",
  "media.delete.refusedInUse_other":
    "O servidor voltou a verificar e este ficheiro ainda é usado em {count} locais, listados abaixo. Eliminá-lo agora quebra essas imagens de vez, e a decisão fica registada.",
  "media.delete.refusedUnverified":
    "O servidor não conseguiu verificar onde este ficheiro é usado, por isso recusou eliminá-lo. Tenta outra vez daqui a pouco, ou elimina mesmo assim se for uma remoção urgente. A decisão fica registada.",
  "media.delete.liveCoverScene": "Cena: {label}",
  "media.delete.liveCoverRelease": "Lançamento: {label}",
  "media.delete.liveCoverLandingPhoto.hero":
    "Página do Studio: fotografia do topo",
  "media.delete.liveCoverLandingPhoto.manifesto":
    "Página do Studio: fotografia do manifesto",
  "media.delete.liveCoverHomepagePhoto":
    "Fotografia de membro na página inicial",
  "errors.deleteMediaObject": "Não foi possível eliminar esse ficheiro",
  "errors.mediaLiveCover":
    "Esta imagem está em uso como capa de uma cena ou lançamento ativo, como fotografia da página do Studio ou como fotografia de membro na página inicial. Se a apagares, essa imagem fica partida até alguém a substituir.",
  "roadmap.modals.digest.movedLine": "mudou de {from} para {to}",

  // ── 2026-08-21 code-review 4.6: dynamic-key siblings ──
  "listingClaims.filter.pending": "Pendentes",
  "listingClaims.filter.approved": "Aprovadas",
  "listingClaims.filter.declined": "Recusadas",
  "listingClaims.filter.all": "Todas",
  "listingClaims.status.pending": "Pendente",
  "listingClaims.status.approved": "Aprovada",
  "listingClaims.status.declined": "Recusada",
  "listingClaims.toast.approved":
    "{name} passou a pertencer a quem o reivindicou.",
  "listingClaims.toast.declined": "A reivindicação de {name} foi recusada.",
  // ENG-41: a fila de pendentes é paginada, por isso a sua dimensão real e as
  // linhas já carregadas são números diferentes.
  "listingClaims.pendingCount_one": "{count} reivindicação à espera",
  "listingClaims.pendingCount_other": "{count} reivindicações à espera",
  "listingClaims.loadMore": "Carregar mais reivindicações",
  "listingClaims.loadingMore": "A carregar…",
  "listingClaims.intro":
    "Membros que dizem gerir um espaço listado aqui. Se aprovares, a ficha passa a ser deles.",
  "listingClaims.emptyState.pending.title": "Nenhuma reivindicação à espera",
  "listingClaims.emptyState.pending.body":
    "Quando um membro diz que gere um espaço do diretório, a reivindicação chega aqui para reveres.",
  "listingClaims.emptyState.approved.title":
    "Ainda não há reivindicações aprovadas",
  "listingClaims.emptyState.approved.body":
    "As reivindicações que aprovares aparecem aqui enquanto esta página estiver aberta.",
  "listingClaims.emptyState.declined.title":
    "Ainda não há reivindicações recusadas",
  "listingClaims.emptyState.declined.body":
    "As reivindicações que recusares aparecem aqui enquanto esta página estiver aberta.",
  "listingClaims.emptyState.all.title": "Nada para rever",
  "listingClaims.emptyState.all.body":
    "Aqui aparecem as reivindicações pendentes e as que decidires enquanto esta página estiver aberta.",
  "listingClaims.row.filed": "Enviada a {date}",
  "listingClaims.row.waiting_one": "À espera há {count} dia",
  "listingClaims.row.waiting_other": "À espera há {count} dias",
  "listingClaims.row.waited_one": "Esperou {count} dia",
  "listingClaims.row.waited_other": "Esperou {count} dias",
  "listingClaims.row.claimantLabel": "Reivindicada por",
  "listingClaims.row.formerMember": "um membro que entretanto saiu",
  "listingClaims.row.noteLabel": "A nota que deixou",
  "listingClaims.row.openListingAria": "Abrir {name} no editor de fichas",
  "listingClaims.row.approveCta": "Aprovar reivindicação",
  "listingClaims.row.approveAria": "Aprovar reivindicação de {name}",
  "listingClaims.row.declineCta": "Recusar reivindicação",
  "listingClaims.row.declineAria": "Recusar reivindicação de {name}",
  "listingClaims.approveConfirm.title": "Aprovar a reivindicação de {listing}?",
  "listingClaims.approveConfirm.body":
    "Isto torna {claimant} responsável por {listing}, com acesso para editar a página a partir daí.",
  "governance.overview.health.stat.activeMembers": "Pessoas ativas",
  "governance.overview.health.stat.retention": "Taxa de retenção de pessoas",
  "governance.overview.health.stat.reportsFiled":
    "Denúncias apresentadas este trimestre",
  "governance.overview.health.stat.membersRemoved": "Pessoas afastadas",
  "governance.overview.health.stat.gatheringsHosted": "Eventos realizados",
  "governance.overview.health.stat.appealUpheld":
    "Contestação de moderação aceite",
  "governance.overview.health.trend.upThisQuarter": "Subiu este trimestre",
  "governance.overview.health.trend.steady": "Estável",
  "governance.overview.health.trend.allResolved": "Todas resolvidas",
  "governance.overview.health.trend.cocViolations":
    "Violações do Código de Cuidado",
  "governance.overview.health.trend.upVsQ1": "Subiu face ao T1",
  "governance.overview.health.trend.ofFiled": "das apresentadas",
  "governance.overview.moderation.step.reportFiled": "Denúncia apresentada",
  "governance.overview.moderation.step.review": "Revisão em 48 horas",
  "governance.overview.moderation.step.decision": "Decisão e comunicação",
  "governance.overview.moderation.step.appeal": "Direito a contestar",
  "governance.overview.council.role.psychologistChair":
    "Psicologia · Presidência",
  "governance.overview.council.role.lawyerLegalAdvisor":
    "Direito · Aconselhamento jurídico",
  "governance.overview.council.role.housingActivist": "Ativismo pela habitação",
  "governance.overview.council.role.healthcareAdvocate": "Defesa da saúde",
  "governance.overview.council.tint.jade": "Jade",
  "governance.overview.council.tint.violet": "Violeta",
  "governance.overview.council.tint.plum": "Ameixa",
  "governance.overview.principles.key.noSellingData":
    "Nunca vendemos dados de pessoas",
  "governance.overview.principles.key.visibilityChoice":
    "A visibilidade é sempre uma escolha tua",
  "governance.overview.principles.key.noAlgorithms":
    "Nenhum algoritmo decide quem vês",
  "governance.overview.principles.key.communityVoice":
    "A comunidade tem voz nas decisões",
  "governance.overview.principles.key.transparency":
    "A transparência não é negociável",
  "governance.overview.principles.key.accessNotConditional":
    "O custo dos eventos é sempre indicado à partida",
  "governance.overview.principles.icon.lock": "Cadeado",
  "governance.overview.principles.icon.eye": "Olho",
  "governance.overview.principles.icon.slash": "Círculo cortado",
  "governance.overview.principles.icon.message": "Balão de mensagem",
  "governance.overview.principles.icon.book": "Livro",
  "governance.overview.principles.icon.accessible": "Acessibilidade",
  "governance.overview.decisions.key.slidingScale":
    "Maio de 2026: Introduzida escala progressiva para os eventos",
  "governance.overview.decisions.key.forumLaunched":
    "Abril de 2026: Fórum lançado",
  "governance.overview.decisions.key.visibilityDefaults":
    "Março de 2026: Predefinições de visibilidade tornadas mais conservadoras",
  "governance.overview.decisions.key.languageToggle":
    "Fevereiro de 2026: Alternador de idioma adicionado",

  // ── 2026-08-21 code-review 4.6 fixes ──
  "moderation.resolved.closedAt": "Fechada {age}",
  "moderation.resolved.resolvedBy": "Resolvida por {name}: {note}",
  "moderation.notified.member": "Membro notificado",
  "moderation.notified.reporter": "Quem denunciou foi notificado",
  "moderation.notified.affected": "Membro afetado apoiado",
  "moderation.reporter.anonymous": "anónimo",
  "communities.queue.status.open": "Aberta",
  "communities.queue.status.resolved": "Resolvida",
  "communities.queue.status.escalated": "Encaminhada",

  // ── ID-04 · Fila de revisão de pedidos sobre dados pessoais (/admin/dsar) ──
  // Um pedido RGPD arranca um prazo legal de 30 dias no momento em que é
  // submetido, por isso toda a redação aqui gira à volta desse prazo. Nada
  // neste bloco pode prometer email: o único canal que a plataforma tem é uma
  // notificação QueerPulse.
  "adminDsar.navLabel": "Pedidos de dados",
  "adminDsar.title": "Pedidos de <em>dados</em>",
  "adminDsar.header.title": "Pedidos sobre <em>dados pessoais</em>",
  "adminDsar.header.sub":
    "Todos os pedidos de dados submetidos por membros, com o prazo legal mais próximo à cabeça. Cada um tem 30 dias.",
  "adminDsar.header.subOverdue":
    "Prazo legal mais próximo à cabeça. Fora do prazo de 30 dias neste momento: {count}.",
  "adminDsar.filter.received": "Recebidos",
  "adminDsar.filter.in_review": "Em análise",
  "adminDsar.filter.resolved": "Resolvidos",
  "adminDsar.filter.rejected": "Recusados",
  "adminDsar.filter.all": "Todos",
  "adminDsar.status.received": "Recebido",
  "adminDsar.status.in_review": "Em análise",
  "adminDsar.status.resolved": "Resolvido",
  "adminDsar.status.rejected": "Recusado",
  "adminDsar.article.access": "Acesso (Art. 15.º)",
  "adminDsar.article.rectification": "Retificação (Art. 16.º)",
  "adminDsar.article.erasure": "Apagamento (Art. 17.º)",
  "adminDsar.article.objection": "Oposição (Art. 21.º)",
  "adminDsar.clock.overdue": "{days} dias fora do prazo",
  "adminDsar.clock.dueToday": "Termina hoje",
  "adminDsar.clock.urgent": "Faltam {days} dias",
  "adminDsar.clock.remaining": "Faltam {days} dias",
  "adminDsar.clock.closed": "Prazo parado",
  "adminDsar.row.openAriaLabel": "Abrir o pedido de dados {reference}",
  "adminDsar.row.filedBy": "Submetido por {name}",
  "adminDsar.row.dueBy": "Resposta devida até {date}",
  "adminDsar.unknownMember": "Um membro",
  "adminDsar.erasedMember": "Membro que apagou a conta",
  "adminDsar.detailsErased": "Removido quando o membro apagou a conta.",
  "adminDsar.outcome.notifyHintErased":
    "Este membro apagou a conta, por isso ninguém será notificado.",
  "adminDsar.outcome.closedHintErased":
    "Este pedido está fechado. O membro entretanto apagou a conta.",
  "adminDsar.drawer.label": "Pedido de dados {reference}",
  "adminDsar.drawer.member": "Submetido por",
  "adminDsar.drawer.asked": "O que pediram",
  "adminDsar.drawer.scopes": "Dados indicados",
  "adminDsar.drawer.filed": "Submetido",
  "adminDsar.drawer.due": "Prazo legal",
  "adminDsar.drawer.answered": "Respondido",
  "adminDsar.drawer.context": "Submetido a partir de",
  "adminDsar.drawer.outcome": "Desfecho",
  "adminDsar.outcome.label": "Nota de desfecho",
  "adminDsar.outcome.placeholder": "O que foi feito sobre este pedido?",
  "adminDsar.outcome.notifyHint":
    "Fechar um pedido envia uma notificação QueerPulse ao membro. Não é enviado nenhum email.",
  "adminDsar.outcome.requiredHint":
    "Escreve uma nota de desfecho antes de fechar o pedido.",
  "adminDsar.outcome.closedHint":
    "Este pedido está fechado. O membro foi notificado no QueerPulse.",
  "adminDsar.action.startReview": "Iniciar análise",
  "adminDsar.action.resolve": "Resolver",
  "adminDsar.action.reject": "Recusar",
  "adminDsar.toast.in_review": "Passou para em análise.",
  "adminDsar.toast.resolved": "Pedido resolvido. O membro foi notificado.",
  "adminDsar.toast.rejected": "Pedido recusado. O membro foi notificado.",
  "adminDsar.toast.movedOn":
    "Este pedido já mudou de estado. Recarrega a fila para veres onde ficou.",
  "adminDsar.toast.error": "Não conseguimos atualizar esse pedido.",
  "adminDsar.toast.statusChanged":
    "Este pedido mudou desde que o abriste. Atualiza e tenta outra vez.",
  "adminDsar.toast.outcomeNoteRequired":
    "Escreve uma nota a dizer o que foi feito antes de fechares este pedido.",
  "adminDsar.toast.notFound": "Este pedido de dados já não existe.",
  "adminDsar.empty": "Não há pedidos de dados neste filtro.",
  "adminDsar.error": "Não conseguimos carregar os pedidos de dados.",
  "adminDsar.loadMore": "Carregar mais",
  "adminDsar.loadingMore": "A carregar…",

  // ── Consola do diretório de tópicos (/admin/topics, SOC-01) ───────────────
  "topics.eyebrow": "Descoberta",
  "topics.title": "Diretório de <em>tópicos</em>",
  "topics.sub":
    "O grafo de interesses por trás de /topics, de cada página de tópico e dos resultados de tópicos na pesquisa. Arquivar retira um tópico e mantém as publicações e quem o segue.",
  "topics.newCta": "Novo tópico",
  "topics.empty":
    "Ainda não há tópicos. Cria o primeiro e fica já no diretório.",
  "topics.loadError": "Não foi possível carregar o diretório de tópicos.",
  "topics.postsCount_one": "{countLabel} publicação",
  "topics.postsCount_other": "{countLabel} publicações",
  "topics.followersCount_one": "{countLabel} seguidor",
  "topics.followersCount_other": "{countLabel} seguidores",
  "topics.crisisBadge": "Cartão de apoio em crise",
  "topics.archivedBadge": "Arquivado",
  "topics.archiveCta": "Arquivar",
  "topics.restoreCta": "Restaurar",
  "topics.archiveError":
    "Não foi possível alterar o estado de arquivo desse tópico.",
  "topics.deleteError": "Não foi possível eliminar esse tópico.",
  "topics.toast.created": "#{tag} está no diretório.",
  "topics.toast.updated": "#{tag} atualizado.",
  "topics.toast.archived":
    "#{tag} arquivado. As publicações e quem o segue ficam guardados.",
  "topics.toast.restored": "#{tag} voltou ao diretório.",
  "topics.toast.deleted": "#{tag} eliminado.",
  "topics.form.createTitle": "Novo tópico",
  "topics.form.createCta": "Criar tópico",
  "topics.form.saveError": "Não foi possível guardar esse tópico.",
  "topics.form.tagField": "Etiqueta",
  "topics.form.tagHint":
    "Letras minúsculas, números e hífenes. Passa a ser o endereço da página e o hashtag que os membros escrevem.",
  "topics.form.tagLockedHint":
    "A etiqueta não pode mudar: é o endereço da página, o hashtag já dentro das publicações e a chave onde cada seguidor está guardado. Arquiva este tópico e cria a nova etiqueta.",
  "topics.form.labelField": "Nome",
  "topics.form.labelHint":
    'O nome simples mostrado no diretório e na pesquisa, por exemplo "Saúde mental".',
  "topics.form.descriptionField": "Descrição",
  "topics.form.descriptionHint":
    "Uma ou duas frases sobre o que pertence aqui. Aparece no cartão do diretório e no topo da página do tópico.",
  "topics.form.crisisField": "Mostrar o cartão de apoio em crise",
  "topics.form.crisisHint":
    "Acrescenta o painel de apoio em crise à barra lateral deste tópico, para tópicos onde alguém pode chegar num momento difícil.",
  "topics.delete.title": "Eliminar #{tag}?",
  "topics.delete.body":
    "Isto destrói o tópico, {posts} publicações e {followers} seguidores. Arquivar retira-o do diretório na mesma e guarda tudo.",
  "topics.delete.confirmCta": "Eliminar tópico",

  // ── Consola de guias de recursos (CON-08 / CON-09) ──────────────────────
  // ── PRD-264: consola do glossário ───────────────────────────────────────
  // Ver a nota no catálogo EN.
  "adminGlossary.title": "O <em>glossário</em>",
  "adminGlossary.guidesBreadcrumb": "Guias de recursos",
  "adminGlossary.header.sub":
    "Todos os termos que as pessoas leem, dos mais antigos primeiro. Acrescenta uma palavra, corrige uma definição e termina o português: um termo sem português mostra na mesma o inglês, por isso a falha não se vê de fora.",
  "adminGlossary.searchLabel": "Pesquisar termos",
  "adminGlossary.searchPlaceholder": "Termo, slug ou categoria",
  "adminGlossary.newTermCta": "Adicionar um termo",
  "adminGlossary.untranslatedBanner_one":
    "{count} termo ainda não tem definição em português.",
  "adminGlossary.untranslatedBanner_other":
    "{count} termos ainda não têm definição em português.",
  "adminGlossary.noMatches": "Nenhum termo corresponde a essa pesquisa.",
  "adminGlossary.viewPublicGlossaryCta": "Abrir o glossário público",
  "adminGlossary.loadError.title":
    "Não conseguimos carregar o <em>glossário.</em>",
  "adminGlossary.loadError.body":
    "A lista de termos não chegou. Tenta outra vez daqui a um momento.",
  "adminGlossary.row.noPortuguese": "Sem português",

  // Glossary term preview modal
  "adminGlossary.preview.rowCta": "Pré-visualizar",
  "adminGlossary.preview.title": "Como os leitores veem este termo",
  "adminGlossary.preview.intro":
    "É assim que o glossário público mostra este termo neste momento. Os termos ficam públicos assim que são guardados, tenham sido revistos ou não.",
  "adminGlossary.preview.englishLabel": "Inglês",
  "adminGlossary.preview.portugueseLabel": "Português",
  "adminGlossary.preview.fallbackNotice":
    "Este termo ainda não tem definição em português, por isso quem navega em português vê a definição em inglês abaixo.",
  "adminGlossary.preview.openInGlossaryCta": "Abrir no glossário",
  "adminGlossary.preview.openInGlossaryAriaLabel":
    "Abrir no glossário (abre num novo separador)",
  "adminGlossary.editor.createTitle": "Adicionar um termo ao glossário",
  "adminGlossary.editor.editTitle": "Editar este termo",
  "adminGlossary.editor.createCta": "Adicionar termo",
  "adminGlossary.editor.saveCta": "Guardar alterações",
  "adminGlossary.field.term": "Termo",
  "adminGlossary.field.slug": "Slug",
  "adminGlossary.field.slugHint":
    "Palavras em minúsculas ligadas por hífenes simples. É preenchido a partir do termo e não pode ser mudado depois, para que as ligações para este termo continuem a funcionar.",
  "adminGlossary.field.category": "Categoria",
  "adminGlossary.field.categoryHint":
    "A etiqueta na página pública. Reutiliza uma categoria existente sempre que possível: uma nova aparece em inglês nas duas línguas até ser adicionada ao catálogo.",
  "adminGlossary.field.definition": "Definição (inglês)",
  "adminGlossary.field.definitionPt": "Definição (português)",
  "adminGlossary.field.definitionPtHint":
    "Se ficar vazia, a página mostra a definição em inglês a quem lê em português sem o dizer.",
  "adminGlossary.review.title": "Marcar este termo como revisto",
  "adminGlossary.review.body":
    "Confirma que leste esta definição e que ela ainda se aplica: as palavras que as pessoas usam mesmo, o que abrange e o que não abrange, e se a comunidade já deixou o termo para trás.",
  "adminGlossary.delete.title": "Apagar este termo?",
  "adminGlossary.delete.body":
    '"{term}" desaparece do glossário e de todas as páginas que lhe apontam. Não há como voltar atrás.',
  "adminGlossary.delete.confirmCta": "Apagar termo",
  "adminGlossary.toast.created": "{term} adicionado.",
  "adminGlossary.toast.saved": "{term} guardado.",
  "adminGlossary.toast.reviewed": "{term} marcado como revisto.",
  "adminGlossary.toast.deleted": "{term} apagado.",
  "adminGlossary.error.save": "Não foi possível guardar o termo.",
  "adminGlossary.error.review": "Não foi possível registar a revisão.",
  "adminGlossary.error.delete": "Não foi possível apagar o termo.",
  "adminGlossary.emptyTitle": "Ainda não há termos",
  "adminGlossary.emptyBody": "Adiciona o primeiro com Adicionar termo.",

  "adminResourceGuides.title": "Guias de <em>recursos</em>",
  "adminResourceGuides.header.sub":
    "Todos os guias da plataforma, os mais desatualizados primeiro. Edite o texto aqui em vez de fazer um deploy, e marque a revisão quando tiver lido um de ponta a ponta.",
  "adminResourceGuides.sortLabel": "Ordenar guias",
  "adminResourceGuides.sort.reviewDue": "Revisão pendente",
  "adminResourceGuides.sort.title": "Título",
  "adminResourceGuides.sort.updated": "Atualizados recentemente",
  "adminResourceGuides.staleBanner_one":
    "{count} guia nunca foi revisto por ninguém.",
  "adminResourceGuides.staleBanner_other":
    "{count} guias nunca foram revistos por ninguém.",
  // PRD-270: ver a nota no catálogo EN.
  "adminResourceGuides.overdueBanner_one":
    "{count} guia passou a data de revisão.",
  "adminResourceGuides.overdueBanner_other":
    "{count} guias passaram a data de revisão.",
  "adminResourceGuides.viewPublicIndexCta": "Abrir o índice público de guias",
  "adminResourceGuides.loadError": "Não foi possível carregar os guias.",

  "adminResourceGuides.row.unpublished": "Não publicado",
  "adminResourceGuides.row.notManaged": "Página ainda no código",
  "adminResourceGuides.row.reviewed": "Revisto a {date}",
  "adminResourceGuides.row.reviewedBy": "Revisto a {date} por {reviewer}",
  "adminResourceGuides.row.neverReviewed": "Nunca revisto",
  "adminResourceGuides.row.overdue": "Em atraso desde {date}",
  "adminResourceGuides.row.reviewCta": "Marcar como revisto",
  "adminResourceGuides.row.editCta": "Editar",

  "adminResourceGuides.editor.takeoverNotice":
    "Adicionar uma secção passa a controlar esta página: quem a ler vê o que escrever aqui em vez da página incorporada.",
  "adminResourceGuides.field.title": "Título",
  "adminResourceGuides.field.titlePt": "Título (português)",
  "adminResourceGuides.field.description": "Descrição",
  "adminResourceGuides.field.descriptionPt": "Descrição (português)",
  "adminResourceGuides.field.category": "Categoria",
  "adminResourceGuides.field.routePath": "Caminho da página",
  "adminResourceGuides.field.meta": "Etiqueta do cartão",

  "adminResourceGuides.blockKind.paragraph": "Parágrafo",
  "adminResourceGuides.blockKind.subheading": "Subtítulo",
  "adminResourceGuides.blockKind.listItem": "Item de lista",
  "adminResourceGuides.blockKind.note": "Destaque",

  "adminResourceGuides.review.title": "Marcar este guia como revisto",
  "adminResourceGuides.review.body":
    "Confirma que leste este guia de ponta a ponta e que tudo continua correto: números de telefone, critérios de elegibilidade, horários de clínicas, referências legais.",
  "adminResourceGuides.review.reviewedByLabel": "Revisto por",
  "adminResourceGuides.review.reviewedByHint": "Uma pessoa ou uma equipa",
  "adminResourceGuides.review.reviewedOnLabel": "Revisto a",
  "adminResourceGuides.review.dueLabel": "Próxima revisão",
  "adminResourceGuides.review.confirmCta": "Marcar como revisto",

  // Guide preview (/admin/resource-guides/preview/:id)
  "guidePreview.row.previewCta": "Pré-visualizar",
  "guidePreview.shellTitle": "Pré-visualização do guia",
  "guidePreview.bar.label": "Controlos da pré-visualização do guia",
  "guidePreview.bar.eyebrow": "Pré-visualização",
  "guidePreview.bar.public": "Publicado. Quem lê consegue ver este guia.",
  "guidePreview.bar.unpublished":
    "Não publicado. Quem lê não consegue ver este guia.",
  "guidePreview.bar.neverReviewed":
    "Quem lê só vê este guia depois de alguém o marcar como revisto.",
  "guidePreview.bar.unpublishedNeverReviewed":
    "Não publicado e nunca revisto. Quem lê não consegue ver este guia.",
  "guidePreview.bar.portugueseMissing":
    "Ainda não há versão em português. Quem lê em português vê o texto em inglês.",
  "guidePreview.noPage.title": "{title} ainda não tem página",
  "guidePreview.noPage.body":
    "Não tem secções no editor nem uma página própria no código, por isso quem lê não encontraria nada aqui. Adiciona uma secção no editor para lhe dares uma.",

  // ── Espaço de edição de guias (/admin/resource-guides/new, /edit/:id) ──
  "guideWorkspace.breadcrumb": "Guias de recursos",
  "guideWorkspace.untitled": "Guia sem título",
  "guideWorkspace.newGuideCta": "Novo guia",
  "guideWorkspace.leaveConfirm":
    "Tens alterações por guardar neste guia. Sair mesmo assim?",
  "guideWorkspace.notFound.title": "Guia não encontrado",
  "guideWorkspace.notFound.body":
    "Este guia pode ter sido apagado, ou a ligação está errada.",
  "guideWorkspace.backToGuidesCta": "Voltar aos guias",
  "guideWorkspace.loadError": "Não foi possível carregar este guia.",
  "guideWorkspace.retryCta": "Tentar outra vez",
  "guideWorkspace.undo": "Desfazer",
  "guideWorkspace.header.languageLabel": "Idioma",
  "guideWorkspace.header.language.en": "Inglês",
  "guideWorkspace.header.language.pt": "Português",
  "guideWorkspace.header.viewLabel": "Vista",
  "guideWorkspace.header.view.edit": "Editar",
  "guideWorkspace.header.view.split": "Lado a lado",
  "guideWorkspace.header.view.preview": "Pré-visualizar",
  "guideWorkspace.header.status.dirty": "Alterações por guardar",
  "guideWorkspace.header.status.saving": "A guardar...",
  "guideWorkspace.header.status.saved": "Guardado às {time}",
  "guideWorkspace.header.issues": "Problemas a corrigir: {count}",
  "guideWorkspace.header.saveCta": "Guardar",
  "guideWorkspace.links.label": "Onde aparece",
  "guideWorkspace.links.live": "Página pública",
  "guideWorkspace.links.library": "Biblioteca",
  "guideWorkspace.links.index": "Índice de guias",
  "guideWorkspace.links.notPublic":
    "Por agora, quem lê vê a página de guia em revisão.",
  "guideWorkspace.recovery.body": "Tens alterações por guardar de {time}.",
  "guideWorkspace.recovery.olderBase":
    "Este guia foi guardado entretanto, por isso restaurar substitui essas alterações mais recentes quando guardares.",
  "guideWorkspace.recovery.restoreCta": "Restaurar",
  "guideWorkspace.recovery.discardCta": "Descartar",
  "guideWorkspace.conflict.body": "Alguém guardou este guia às {time}.",
  "guideWorkspace.conflict.loadTheirsCta": "Carregar a versão dessa pessoa",
  "guideWorkspace.conflict.saveMineCta": "Guardar a minha mesmo assim",
  "guideWorkspace.toast.demoNotSaved":
    "Modo de demonstração, nada foi guardado.",
  "guideWorkspace.toast.published": "{title} está publicado.",
  "guideWorkspace.toast.unpublished": "{title} deixou de estar publicado.",
  "guideWorkspace.error.publish":
    "Não foi possível mudar o estado de publicação",
  "guideWorkspace.status.title": "Estado",
  "guideWorkspace.status.published": "Publicado",
  "guideWorkspace.status.unpublished": "Não publicado",
  "guideWorkspace.status.hiddenUntilReviewed":
    "Publicado, mas escondido de quem lê até ser revisto.",
  "guideWorkspace.status.reviewDue": "Próxima revisão a {date}",
  "guideWorkspace.status.reviewOverdue": "Revisão em atraso desde {date}",
  "guideWorkspace.status.saveBeforeReview":
    "Guarda primeiro, para que a revisão cubra o que quem lê vê.",
  "guideWorkspace.status.publishCta": "Publicar",
  "guideWorkspace.status.unpublishCta": "Despublicar",
  "guideWorkspace.status.newGuide":
    "Os guias novos começam sem publicação e sem revisão.",
  "guideWorkspace.details.title": "Detalhes",
  "guideWorkspace.details.categoryPlaceholder": "Escolhe uma categoria",
  "guideWorkspace.details.currentCategory": "{category} (atual)",
  "guideWorkspace.details.slug": "Identificador (slug)",
  "guideWorkspace.details.slugHint":
    "Palavras em minúsculas e hífenes. Fica fixo depois de guardares pela primeira vez.",
  "guideWorkspace.details.routePathHint":
    "Opcional, por exemplo /resources/sober",
  "guideWorkspace.chip.format.guide": "Guia",
  "guideWorkspace.chip.format.checklist": "Lista de verificação",
  "guideWorkspace.chip.format.template": "Modelo",
  "guideWorkspace.chip.format.directory": "Diretório",
  "guideWorkspace.chip.format.toolkit": "Kit de ferramentas",
  "guideWorkspace.chip.keep": "Manter a etiqueta atual: {chip}",
  "guideWorkspace.chip.none": "nenhuma",
  "guideWorkspace.chip.result": "Quem lê vê: {chip}",
  "guideWorkspace.chip.hint":
    "O tempo de leitura e os idiomas atualizam-se a partir do texto.",
  "guideWorkspace.cards.title": "Pré-visualização dos cartões",
  "guideWorkspace.cards.library": "Biblioteca de recursos",
  "guideWorkspace.cards.index": "Índice de guias",
  "guideWorkspace.cards.englishOnly":
    "Os cartões mostram o título e a descrição em inglês.",
  "guideWorkspace.outline.title": "Estrutura",
  "guideWorkspace.outline.untitledSection": "Secção sem título",
  "guideWorkspace.outline.words_one": "{count} palavra",
  "guideWorkspace.outline.words_other": "{count} palavras",
  "guideWorkspace.outline.jump": "Ir para {section}",
  "guideWorkspace.outline.moveUp": "Mover {section} para cima",
  "guideWorkspace.outline.moveDown": "Mover {section} para baixo",
  "guideWorkspace.outline.moved":
    "{section} passou para a posição {position} de {total}.",
  "guideWorkspace.outline.flag.empty": "Por traduzir",
  "guideWorkspace.outline.flag.noEnglishMatch": "Sem secção em inglês",
  "guideWorkspace.outline.missing": "Só em inglês: {sections}",
  "guideWorkspace.outline.empty": "Ainda sem secções.",
  "guideWorkspace.document.label": "Texto do guia",
  "guideWorkspace.document.headingPlaceholder": "Título da secção",
  "guideWorkspace.document.headingLabel": "Título da secção {position}",
  "guideWorkspace.document.addBarLabel": "Adicionar no fim",
  "guideWorkspace.document.addSectionCta": "Nova secção",
  "guideWorkspace.document.addBlockCta": "Adicionar parágrafo",
  "guideWorkspace.document.hint":
    "Escreve / num bloco vazio para mais opções. Enter começa um bloco novo.",
  "guideWorkspace.document.copyEnglishCta": "Copiar a estrutura em inglês",
  "guideWorkspace.document.copyEnglishHint":
    "Secções em inglês sem versão em português: {count}",
  "guideWorkspace.document.empty": "Este guia ainda não tem secções.",
  "guideWorkspace.block.placeholder.paragraph": "Escreve, ou usa / para blocos",
  "guideWorkspace.block.placeholder.subheading": "Subtítulo",
  "guideWorkspace.block.placeholder.listItem": "Item de lista",
  "guideWorkspace.block.placeholder.note": "Texto do destaque",
  "guideWorkspace.block.ariaLabel": "{kind}, bloco {position}",
  "guideWorkspace.block.moveUp": "Mover bloco para cima",
  "guideWorkspace.block.moveDown": "Mover bloco para baixo",
  "guideWorkspace.block.remove": "Remover bloco",
  "guideWorkspace.block.removedToast": "Bloco removido.",
  "guideWorkspace.section.menuLabel": "Opções da secção",
  "guideWorkspace.section.anchorLabel": "Âncora",
  "guideWorkspace.section.anchorHint":
    "As ligações para esta secção usam #{anchor}.",
  "guideWorkspace.section.moveUp": "Mover secção para cima",
  "guideWorkspace.section.moveDown": "Mover secção para baixo",
  "guideWorkspace.section.remove": "Remover secção",
  "guideWorkspace.section.removedToast": "Secção removida.",
  "guideWorkspace.section.unreadAnchor":
    "A página só lê secções com as âncoras {anchors}, por isso quem lê não vai ver esta ({anchor}).",
  "guideWorkspace.section.changeAnchor": "Mudar a âncora",
  "guideWorkspace.translation.referenceLabel": "Versão em inglês desta secção",
  "guideWorkspace.translation.englishEyebrow": "Inglês",
  "guideWorkspace.translation.noEnglishMatch":
    "Nenhuma secção em inglês usa esta âncora.",
  "guideWorkspace.preview.label": "Pré-visualização",
  "guideWorkspace.preview.englishFallback":
    "Quem lê em português vê a versão em inglês até existir uma secção em português.",
  "guideWorkspace.preview.empty": "Ainda não há nada para pré-visualizar.",
  "guideWorkspace.preview.editSection": "Editar esta secção",
  "guideWorkspace.preview.composedPageNotice":
    "Este painel mostra só as secções; Pré-visualizar, na lista de guias, mostra-as dentro da página.",
  "guideWorkspace.issue.titleRequired": "Adiciona um título.",
  "guideWorkspace.issue.titleTooLong":
    "Mantém o título abaixo de 300 caracteres.",
  "guideWorkspace.issue.descriptionRequired": "Adiciona uma descrição.",
  "guideWorkspace.issue.descriptionTooLong":
    "Mantém a descrição abaixo de 2000 caracteres.",
  "guideWorkspace.issue.categoryRequired": "Escolhe uma categoria.",
  "guideWorkspace.issue.slugRequired": "Adiciona um identificador.",
  "guideWorkspace.issue.slugInvalid":
    "Usa palavras em minúsculas separadas por um hífen.",
  "guideWorkspace.issue.slugTaken": "Outro guia já usa este identificador.",
  "guideWorkspace.issue.routePathInvalid":
    "Começa com / e usa só letras, números, hífenes e barras.",
  "guideWorkspace.issue.chipTooLong":
    "A etiqueta do cartão tem mais de 120 caracteres.",
  "guideWorkspace.issue.tooManySections": "Um guia pode ter até 40 secções.",
  "guideWorkspace.issue.headingTooLong":
    "Mantém os títulos das secções abaixo de 300 caracteres.",
  "guideWorkspace.issue.anchorInvalid":
    "A âncora precisa de palavras em minúsculas separadas por hífenes.",
  "guideWorkspace.issue.anchorDuplicate": "Outra secção já usa esta âncora.",
  "guideWorkspace.issue.tooManyBlocks": "Uma secção pode ter até 60 blocos.",
  "guideWorkspace.issue.blockTooLong":
    "Este bloco passa o limite de 4000 caracteres.",
  "guideWorkspace.composedPage.title":
    "Este guia mantém a sua própria página com separadores. Cada secção substitui o separador com o nome da sua âncora: {anchors}. Os separadores sem secção mantêm o texto original.",
  "guideWorkspace.composedPage.guidesDetail":
    'Uma secção "guides" substitui os cartões dos guias e as respetivas avaliações.',

  // ── AdminHousingListingsPage — consola de revisão de habitação (LOC-01) ──
  "housingListings.title": "Revisão de <em>habitação</em>",
  "housingListings.header.title": "Casas à espera de uma <em>decisão</em>",
  "housingListings.header.sub":
    "Cada anúncio publicado por alguém espera aqui até uma pessoa o ler. Primeiro os de maior risco, com os sinais que os puseram lá.",
  "housingListings.keyHint":
    "J e K movem entre anúncios. A publica, C devolve para alterações, R recusa, D retira um que esteja no ar.",
  "housingListings.count_one": "{count} anúncio",
  "housingListings.count_other": "{count} anúncios",
  "housingListings.loadMore": "Mostrar mais",
  "housingListings.loadingMore": "A carregar…",
  "housingListings.tab.review": "À espera",
  "housingListings.tab.question": "Devolvidos",
  "housingListings.tab.live": "No ar",
  "housingListings.tab.rejected": "Recusados",
  "housingListings.tab.taken_down": "Retirados",
  "housingListings.tab.all": "Tudo",
  "housingListings.sort.label": "Ordenar",
  "housingListings.sort.risk": "Maior risco",
  "housingListings.sort.oldest": "À espera há mais tempo",
  "housingListings.sort.newest": "Mais recentes",
  "housingListings.empty.title": "Nada à espera aqui",
  "housingListings.empty.body":
    "Neste momento não há nenhum anúncio neste estado. Usa outro separador para rever o que já foi decidido.",
  "housingListings.error.title": "Não foi possível carregar a fila",
  "housingListings.error.body":
    "Algo correu mal do nosso lado. Verifica a ligação e tenta outra vez.",
  "housingListings.error.retry": "Tentar novamente",
  "housingListings.status.review": "À espera",
  "housingListings.status.question": "Devolvido",
  "housingListings.status.live": "No ar",
  "housingListings.status.rejected": "Recusado",
  "housingListings.status.takenDown": "Retirado",
  "housingListings.row.submitted": "Publicado {date}",
  "housingListings.row.rent": "{amount} por mês",
  "housingListings.row.bedrooms_one": "{count} quarto",
  "housingListings.row.bedrooms_other": "{count} quartos",
  "housingListings.row.billsIncluded": "Despesas incluídas",
  "housingListings.row.billsExcluded": "Despesas à parte",
  "housingListings.row.photoAlt": "Foto {position} de {title}",
  "housingListings.row.noPhotos": "Este anúncio não tem fotos",
  "housingListings.risk.band.high": "Risco alto",
  "housingListings.risk.band.medium": "Alguns sinais",
  "housingListings.risk.band.low": "Risco baixo",
  "housingListings.risk.scoreTitle":
    "Pontuação de risco em 100, calculada a partir dos sinais listados abaixo",
  "housingListings.risk.heading_one": "{count} sinal, a somar {score}",
  "housingListings.risk.heading_other": "{count} sinais, a somar {score}",
  "housingListings.risk.weight": "+{weight}",
  "housingListings.risk.noneRaised": "Não foi levantado nenhum sinal de risco",
  "housingListings.risk.rentFarBelowMarket":
    "A renda está muito abaixo do plausível para este tipo de casa, o isco clássico do pagamento adiantado",
  "housingListings.risk.rentBelowMarket":
    "A renda fica abaixo do limite inferior plausível para este tipo de casa",
  "housingListings.risk.contactInfoInText":
    "O anúncio traz um número de telefone, email, IBAN ou contacto de mensagens, levando a conversa para fora da plataforma",
  "housingListings.risk.offPlatformPayment":
    "O anúncio pede dinheiro antes de uma visita, ou por um meio que ninguém consegue rastrear",
  "housingListings.risk.discriminatoryLanguage":
    "A escrita condiciona a casa a identidades ou crenças em vez de descrever o espaço",
  "housingListings.risk.listerUnverified":
    "Quem anuncia só confirmou um endereço de email",
  "housingListings.risk.listerPhoneOnly":
    "Quem anuncia confirmou um telefone e nenhum documento de identidade",
  "housingListings.risk.incompleteListing":
    "A descrição é curta demais para dizer a alguém como é a casa",
  "housingListings.risk.noPhotos": "O anúncio não tem fotos",
  "housingListings.risk.missingAccessibilityInfo":
    "O anúncio não diz nada sobre como se entra e se circula",
  "housingListings.lister.erased":
    "Esta pessoa apagou a conta. Já não há ninguém a quem comunicar uma decisão.",
  "housingListings.lister.verification.none": "Nada confirmado",
  "housingListings.lister.verification.email": "Email confirmado",
  "housingListings.lister.verification.phone": "Telefone confirmado",
  "housingListings.lister.verification.id": "Identidade verificada",
  "housingListings.lister.memberSince": "Aqui desde {date}",
  "housingListings.lister.agent": "Agência",
  "housingListings.lister.history.total_one": "{count} anúncio no total",
  "housingListings.lister.history.total_other": "{count} anúncios no total",
  "housingListings.lister.history.live_one": "{count} no ar",
  "housingListings.lister.history.live_other": "{count} no ar",
  "housingListings.lister.history.changes_one": "{count} devolvido",
  "housingListings.lister.history.changes_other": "{count} devolvidos",
  "housingListings.lister.history.rejected_one": "{count} recusado",
  "housingListings.lister.history.rejected_other": "{count} recusados",
  "housingListings.lister.history.takenDown_one": "{count} retirado",
  "housingListings.lister.history.takenDown_other": "{count} retirados",
  "housingListings.details.open": "O anúncio tal como foi escrito",
  "housingListings.details.noDescription": "Não foi escrita nenhuma descrição.",
  "housingListings.details.access": "Como se entra e se circula",
  "housingListings.details.noAccess": "Nada indicado",
  "housingListings.details.available": "Disponível a partir de",
  "housingListings.details.availableNow": "Já",
  "housingListings.details.minStay": "Estadia mínima",
  "housingListings.details.minStayMonths_one": "{count} mês",
  "housingListings.details.minStayMonths_other": "{count} meses",
  "housingListings.details.minStayNone": "Sem mínimo",
  "housingListings.details.address": "Morada",
  "housingListings.details.noAddress": "Sem morada registada",
  "housingListings.details.tourLink": "Abrir a visita virtual",
  "housingListings.details.priorDecision": "Última decisão a {date}",
  "housingListings.details.priorDecisionNoReason": "Aprovado sem nota anexada.",
  "housingListings.details.decidedBy": "Decidido por {name}",
  "housingListings.decide.approve": "Publicar",
  "housingListings.decide.requestChanges": "Pedir alterações",
  "housingListings.decide.reject": "Recusar",
  "housingListings.decide.takeDown": "Retirar do quadro",
  "housingListings.decide.cancel": "Cancelar",
  "housingListings.decide.reasonEyebrow": "Revisão de habitação",
  "housingListings.decide.reasonTitle.request_changes":
    "O que precisa de mudar?",
  "housingListings.decide.reasonTitle.reject": "Porque estás a recusar isto?",
  "housingListings.decide.reasonTitle.take_down":
    "Porque estás a retirar isto?",
  "housingListings.decide.reasonLabel": "A tua razão",
  "housingListings.decide.reasonHint":
    "Quem anunciou lê isto palavra por palavra, nas notificações e na própria página de anúncios. Escreve para essa pessoa.",
  "housingListings.decide.reasonPlaceholder.request_changes":
    "ex.: Podes acrescentar uma foto da cozinha e dizer se a renda inclui a água? Assim que isso estiver, fica pronto.",
  "housingListings.decide.reasonPlaceholder.reject":
    "ex.: Este anúncio pede um depósito antes de uma visita, o que não permitimos aqui. És bem-vinde a publicar de novo sem isso.",
  "housingListings.decide.reasonPlaceholder.take_down":
    "ex.: Duas pessoas disseram-nos que esta casa já estava arrendada. Retirámos por agora, diz-nos se estiver errado.",
  "housingListings.toast.approve": "{title} está no quadro.",
  "housingListings.toast.request_changes":
    "{title} foi devolvido a quem o publicou.",
  "housingListings.toast.reject": "{title} foi recusado.",
  "housingListings.toast.take_down": "{title} foi retirado do quadro.",
  "housingListings.toast.error":
    "Não foi possível registar essa decisão. Verifica a ligação e tenta outra vez.",
  "housingListings.refusal.selfReview":
    "Tem de ser outra pessoa da equipa a rever uma casa que publicaste.",

  "adminResourceGuides.toast.saved": "{title} guardado.",
  "adminResourceGuides.toast.reviewed": "{title} marcado como revisto.",
  "adminResourceGuides.error.save": "Não foi possível guardar o guia.",
  "adminResourceGuides.error.review": "Não foi possível registar a revisão.",
  "adminResourceGuides.emptyTitle": "Ainda não há guias",
  "adminResourceGuides.emptyBody":
    "Cada guia publicado aparece aqui para revisão.",

  // ── Trust, safety and moderation (section 1 build) ──────────────────────
  // Community attribution on the report queue (TS-14).
  "moderation.community.all": "Todas as comunidades",
  "moderation.community.filterLabel": "Filtrar por comunidade",
  "moderation.community.rowFlag": "De {community}",

  // Clustered rows: one pile-on reads as one thing (TS-06).
  "moderation.cluster.clearAllCta_one": "Limpar {count}",
  "moderation.cluster.clearAllCta_other": "Limpar todas ({count})",
  "moderation.cluster.heading_one": "{count} denúncia aberta sobre {subject}",
  "moderation.cluster.heading_other":
    "{count} denúncias abertas sobre {subject}",
  "moderation.cluster.notOnPage_one":
    "Falta carregar mais {count} denúncia deste conjunto.",
  "moderation.cluster.notOnPage_other":
    "Faltam carregar mais {count} denúncias deste conjunto.",
  "moderation.cluster.overdue_one": "{count} fora do prazo",
  "moderation.cluster.overdue_other": "{count} fora do prazo",
  "moderation.cluster.reporters_one": "de 1 pessoa",
  "moderation.cluster.reporters_other": "de {count} pessoas diferentes",
  "moderation.cluster.selectAllCta_one": "Selecionar {count}",
  "moderation.cluster.selectAllCta_other": "Selecionar todas ({count})",
  "moderation.cluster.surge": "Onda",
  "moderation.cluster.surgeHint":
    "Várias pessoas denunciaram isto ao mesmo tempo. Lê como um só acontecimento antes de agir sobre uma denúncia isolada: uma perseguição em grupo e uma emergência real são iguais linha a linha.",

  // The overdue and surge filters that ride the queue (TS-06).
  "moderation.filters.overdue": "Fora do prazo",
  "moderation.filters.surge": "Ondas",

  // The reason-keyed library a decision note is prefilled from (TS-16).
  "moderation.templates.activeToggleLabel": "Ativa: {label}",
  "moderation.templates.anyAction": "Qualquer ação",
  "moderation.templates.anyReason": "Qualquer motivo",
  "moderation.templates.delete.body":
    "A resposta desaparece do seletor. As notas já enviadas aos membros não são afetadas: o que o moderador aprovou fica guardado na própria decisão. Desative-a se puder vir a precisar dela.",
  "moderation.templates.delete.confirmCta": "Eliminar resposta",
  "moderation.templates.delete.title": 'Eliminar "{label}"?',
  "moderation.templates.empty":
    "Ainda não há respostas guardadas. Adiciona uma e aparece já no painel do relatório.",
  "moderation.templates.eyebrow": "Moderação",
  "moderation.templates.form.actionField": "Ação a que se adequa",
  "moderation.templates.form.bodyField": "O que o membro lê",
  "moderation.templates.form.bodyHint":
    "Podes usar {tokens}. São preenchidos antes de o moderador enviar a nota, e o moderador pode na mesma editar o resultado.",
  "moderation.templates.form.createCta": "Adicionar resposta",
  "moderation.templates.form.createTitle": "Nova resposta guardada",
  "moderation.templates.form.editTitle": "Editar resposta guardada",
  "moderation.templates.form.labelField": "Nome",
  "moderation.templates.form.labelHint":
    "Só os moderadores veem isto. Os membros nunca.",
  "moderation.templates.form.reasonField": "Motivo a que se destina",
  "moderation.templates.form.saveError":
    "Não foi possível guardar essa resposta",
  "moderation.templates.loadError":
    "Não foi possível carregar as respostas guardadas.",
  "moderation.templates.moveDownAriaLabel": "Mover {label} para baixo",
  "moderation.templates.moveUpAriaLabel": "Mover {label} para cima",
  "moderation.templates.navLabel": "Respostas guardadas",
  "moderation.templates.newCta": "Nova resposta",
  "moderation.templates.picker.anyCommunity": "a plataforma",
  "moderation.templates.picker.empty":
    "Ainda não há uma resposta guardada para este motivo e ação.",
  "moderation.templates.picker.hint":
    "Preenche a nota abaixo. Leia-a e edite-a antes de confirmar.",
  "moderation.templates.picker.loadError":
    "Não foi possível carregar as respostas guardadas.",
  "moderation.templates.picker.replaceBody":
    'Já escreveu uma nota. Usar "{label}" substitui-a.',
  "moderation.templates.picker.replaceCancelCta": "Manter a minha",
  "moderation.templates.picker.replaceConfirmCta": "Substituir",
  "moderation.templates.picker.replaceTitle": "Substituir o que escreveu?",
  "moderation.templates.picker.title": "Respostas guardadas",
  "moderation.templates.picker.undoAriaLabel": "Anular a nota preenchida",
  "moderation.templates.picker.undoCta": "Anular",
  "moderation.templates.picker.useAriaLabel":
    "Usar a resposta guardada {label}",
  "moderation.templates.removeError": "Não foi possível remover essa resposta",
  "moderation.templates.reorderError": "Não foi possível alterar a ordem",
  "moderation.templates.sub":
    "As mensagens que os moderadores podem preencher numa decisão. Cada nota é editada e aprovada antes de ser enviada.",
  "moderation.templates.title": "Respostas <em>guardadas</em>",
  "moderation.templates.toast.created": '"{label}" adicionada',
  "moderation.templates.toast.removed": '"{label}" removida',
  "moderation.templates.toast.updated": '"{label}" guardada',

  // Lifting a scoped restriction from the member drawer (TS-09).
  "members.restriction.confirm.body":
    "{name} recupera de imediato a possibilidade de publicar, comentar e enviar mensagens. É avisado de que a restrição terminou e lê exatamente o que escreveres abaixo.",
  "members.restriction.confirm.confirmCta": "Levantar restrição",
  "members.restriction.confirm.noteLabel": "O que {name} vai ler",
  "members.restriction.confirm.notePlaceholder":
    "Diz o que mudou, nas palavras que o membro vai ver.",
  "members.restriction.confirm.title": "Levantar a restrição de {name}?",
  "members.restriction.description":
    "Este membro está restrito: continua a poder ler, mas não pode publicar, comentar nem enviar mensagens. Levantar a restrição tem efeito imediato e explica-lhe porquê.",
  "members.restriction.descriptionUntil":
    "Este membro está restrito até {date}: continua a poder ler, mas não pode publicar, comentar nem enviar mensagens. Levantar a restrição tem efeito imediato e explica-lhe porquê.",
  "members.restriction.liftCta": "Levantar restrição",
  "members.restriction.liftedToast": "{name} já pode publicar.",
  "members.restriction.missingNoteToast":
    "Escreve o que o membro vai ler antes de levantar.",
  "members.restriction.sectionTitle": "Restrição",
  "members.restriction.liftFailedToast":
    "Não foi possível levantar a restrição",

  // The returning-account signal on invite review (TS-05).
  "invites.banEvasion.accountErased": "Essa conta foi entretanto apagada.",
  "invites.banEvasion.context.community": "Removida de {community} a {date}.",
  "invites.banEvasion.context.communityUnnamed":
    "Removida de uma comunidade a {date}.",
  "invites.banEvasion.context.platform": "Removida da QueerPulse a {date}.",
  "invites.banEvasion.note":
    "Isto é um sinal para verificar. Lê primeiro a conta removida e depois avalia esta candidatura pelos seus próprios méritos.",
  "invites.banEvasion.reasons.intakeContact":
    "Candidatou-se com o endereço com que uma conta removida se candidatou",
  "invites.banEvasion.reasons.inviterOfRemoved":
    "Convidada pelo membro que convidou uma conta removida",
  "invites.banEvasion.reasons.inviterRemoved":
    "Convidada por um membro que foi ele próprio removido",
  "invites.banEvasion.reasons.referenceOfRemoved":
    "Indica como referência alguém que deu um voto de confiança a uma conta removida",
  "invites.banEvasion.reasons.referenceRemoved":
    "Indica como referência alguém que foi ele próprio removido",
  "invites.banEvasion.reasons.signInIdentifier":
    "Inicia sessão com o identificador que uma conta removida usava",
  "invites.banEvasion.reasons.statedDetails":
    "Indica o mesmo nome que uma conta removida indicou",
  "invites.banEvasion.tier.high": "Confiança alta",
  "invites.banEvasion.tier.low": "Confiança baixa",
  "invites.banEvasion.tier.medium": "Confiança média",
  "invites.banEvasion.title": "Possível conta que regressa",
  "invites.banEvasion.viewAccount": "Ver a conta removida",

  // ── Fila de revisão de quartos de grupo (/admin/housing-group-listings) ────
  "groupListingQueue.title": "Quartos à <em>espera</em>",
  "groupListingQueue.header.title": "Anúncios de grupo à espera de <em>ti</em>",
  "groupListingQueue.header.sub":
    "Todos os quartos publicados num grupo de habitação chegam aqui antes de alguém os ver. Publica, faz uma pergunta a quem publicou, ou diz claramente que não vai avançar.",
  "groupListingQueue.keyHint":
    "J e K movem-se entre quartos. P publica, Q envia uma pergunta, D recusa, R devolve um quarto recusado à fila.",

  "groupListingQueue.tab.review": "À espera",
  "groupListingQueue.tab.question": "Perguntado",
  "groupListingQueue.tab.live": "Publicado",
  "groupListingQueue.tab.declined": "Recusado",
  "groupListingQueue.tab.all": "Tudo",
  "groupListingQueue.groupFilter.label": "Grupo",
  "groupListingQueue.groupFilter.placeholder": "Filtrar pelo slug do grupo",

  "groupListingQueue.count_one": "{count} quarto",
  "groupListingQueue.count_other": "{count} quartos",
  "groupListingQueue.loadMore": "Ver mais",
  "groupListingQueue.loadingMore": "A carregar…",

  "groupListingQueue.empty.title": "Nada à espera",
  "groupListingQueue.empty.body":
    "Todos os quartos nesta vista já têm resposta. Vê outro separador para saber o que foi decidido.",
  "groupListingQueue.error.title": "A fila não carregou",
  "groupListingQueue.error.body":
    "Algo correu mal pelo caminho. Tenta outra vez daqui a pouco.",
  "groupListingQueue.error.retry": "Tentar outra vez",
  "groupListingQueue.forbidden.title":
    "Esta fila é para moderação de habitação",
  "groupListingQueue.forbidden.body":
    "Precisas do papel de moderação ou administração, ou da permissão de moderação de habitação, para rever quartos.",

  "groupListingQueue.status.review": "À espera",
  "groupListingQueue.status.question": "Pergunta enviada",
  "groupListingQueue.status.live": "Publicado",
  "groupListingQueue.status.declined": "Recusado",

  "groupListingQueue.row.hidden": "Escondido",
  "groupListingQueue.row.noGroup": "Sem grupo",
  "groupListingQueue.row.noPoster":
    "A conta que publicou este quarto já não existe, por isso ninguém será avisado da tua decisão.",
  "groupListingQueue.row.perMonth": "{amount} por mês",
  "groupListingQueue.row.submitted": "Publicado {age}",
  "groupListingQueue.row.waitingDays_one": "À espera há {count} dia",
  "groupListingQueue.row.waitingDays_other": "À espera há {count} dias",

  "groupListingQueue.prior.heading": "Já decidido",
  "groupListingQueue.prior.meta": "{date} por {moderator}",
  "groupListingQueue.prior.unknownStaff": "alguém da moderação",

  "groupListingQueue.risk.band.high": "Alto",
  "groupListingQueue.risk.band.medium": "Médio",
  "groupListingQueue.risk.band.low": "Baixo",
  "groupListingQueue.risk.scoreTitle":
    "Pontuação de sinais de alerta. Ordena esta fila e não decide nada.",
  "groupListingQueue.risk.listLabel": "Sinais por trás da pontuação",
  "groupListingQueue.risk.noneRaised": "Nada assinalado.",
  "groupListingQueue.risk.reason.rent_far_below_market":
    "Renda muito abaixo do mercado",
  "groupListingQueue.risk.reason.rent_below_market": "Renda abaixo do mercado",
  "groupListingQueue.risk.reason.contact_info_in_text":
    "Contactos no meio do texto",
  "groupListingQueue.risk.reason.off_platform_payment_language":
    "Pede pagamento fora da plataforma",
  "groupListingQueue.risk.reason.discriminatory_language":
    "Possível linguagem discriminatória",
  "groupListingQueue.risk.reason.lister_unverified":
    "Quem publicou não está verificado",
  "groupListingQueue.risk.reason.lister_phone_only":
    "Verificado apenas por telemóvel",
  "groupListingQueue.risk.reason.incomplete_listing": "Pouco detalhe",
  "groupListingQueue.risk.reason.no_photos": "Sem fotografias",
  "groupListingQueue.risk.reason.missing_accessibility_info":
    "Sem informação de acessibilidade",

  "groupListingQueue.decide.publish": "Publicar",
  "groupListingQueue.decide.question": "Perguntar",
  "groupListingQueue.decide.decline": "Recusar",
  "groupListingQueue.decide.reopen": "Devolver à fila",
  "groupListingQueue.decide.groupLabel": "Decisões para {title}",
  "groupListingQueue.decide.liveNote":
    "Este quarto está publicado. Para o retirar por quebrar as normas do grupo, usa Esconder na página dos grupos de habitação.",
  "groupListingQueue.decide.reasonEyebrow": "Quem publicou vai ler isto",
  "groupListingQueue.decide.reasonTitle.live":
    "Queres enviar alguma coisa com isto?",
  "groupListingQueue.decide.reasonTitle.question":
    "O que precisas de perguntar?",
  "groupListingQueue.decide.reasonTitle.declined":
    "Porque é que este quarto não avança?",
  "groupListingQueue.decide.reasonTitle.review":
    "Porque é que isto volta para a fila?",
  "groupListingQueue.decide.reasonLabel": "A tua mensagem",
  "groupListingQueue.decide.reasonPlaceholder.live":
    "Algo que queiras que quem publicou saiba.",
  "groupListingQueue.decide.reasonPlaceholder.question":
    "Podes dizer se as despesas estão incluídas?",
  "groupListingQueue.decide.reasonPlaceholder.declined":
    "Diz o que impediu isto de avançar, e o que mudaria a decisão.",
  "groupListingQueue.decide.reasonPlaceholder.review":
    "Diz porque é que isto volta para a fila.",
  "groupListingQueue.decide.reasonHint":
    "Isto chega a quem publicou palavra por palavra, na app e no telemóvel. Escreve para essa pessoa.",

  "groupListingQueue.toast.live": "{title} está no ar no grupo.",
  "groupListingQueue.toast.question":
    "A tua pergunta segue para quem publicou.",
  "groupListingQueue.toast.declined":
    "Quem publicou já foi avisado, com a tua razão.",
  "groupListingQueue.toast.review": "De volta à fila.",
  "groupListingQueue.toast.error":
    "Essa decisão não ficou guardada. Tenta outra vez.",
  "groupListingQueue.refusal.selfReview":
    "Tem de ser outra pessoa da equipa a rever um anúncio de grupo que publicaste.",

  // ── Consola do diretório de senhorios (/admin/landlords) ───────────────────
  "landlords.title": "Diretório de <em>senhorios</em>",
  "landlords.header.title": "Senhorios que vale a pena <em>conhecer</em>",
  "landlords.header.sub":
    "As pessoas sugerem senhorios de quem já arrendaram, e pedem para serem apresentadas. As duas coisas estão à espera de uma resposta tua.",

  "landlords.pane.directory": "Diretório",
  "landlords.pane.introductions": "Apresentações",
  "landlords.filter.review": "À espera",
  "landlords.filter.live": "Publicado",
  "landlords.filter.all": "Tudo",
  "landlords.introFilter.pending": "À espera",
  "landlords.introFilter.accepted": "Aceite",
  "landlords.introFilter.declined": "Recusado",
  "landlords.introFilter.all": "Tudo",
  "landlords.search.label": "Procurar",
  "landlords.search.placeholder": "Procurar por nome",

  "landlords.count_one": "{count} registo",
  "landlords.count_other": "{count} registos",
  "landlords.loadMore": "Ver mais",
  "landlords.loadingMore": "A carregar…",

  "landlords.empty.title": "Nada à espera",
  "landlords.empty.body":
    "Nenhum registo nesta vista. Vê outro separador para saber o que foi decidido.",
  "landlords.error.title": "O diretório não carregou",
  "landlords.error.body":
    "Algo correu mal pelo caminho. Tenta outra vez daqui a pouco.",
  "landlords.error.retry": "Tentar outra vez",
  "landlords.forbidden.title": "Esta consola é para a moderação",
  "landlords.forbidden.body":
    "Precisas do papel de moderação ou administração para trabalhar estas filas.",

  "landlords.status.review": "À espera",
  "landlords.status.live": "Publicado",

  "landlords.row.noHood": "Bairro não indicado",
  "landlords.row.recommendations_one": "{count} recomendação",
  "landlords.row.recommendations_other": "{count} recomendações",
  "landlords.row.suggestedBy": "Sugerido por {name}",
  "landlords.row.staffAdded": "Adicionado pela equipa",
  "landlords.row.added": "Adicionado {age}",
  "landlords.row.waitingDays_one": "À espera há {count} dia",
  "landlords.row.waitingDays_other": "À espera há {count} dias",

  "landlords.action.publish": "Publicar",
  "landlords.action.holdBack": "Segurar",
  "landlords.action.remove": "Remover",

  "landlords.prior.heading": "Já decidido",
  "landlords.prior.meta": "{date} por {moderator}",
  "landlords.prior.unknownStaff": "alguém da moderação",

  "landlords.toast.published": "{name} está no diretório.",
  "landlords.toast.heldBack":
    "{name} voltou para revisão, e quem sugeriu já foi avisado.",
  "landlords.toast.removed": "{name} foi removido, com a tua razão.",
  "landlords.toast.error": "Essa decisão não ficou guardada. Tenta outra vez.",

  "landlords.reason.label": "A tua mensagem",
  "landlords.reason.labelOptional": "A tua mensagem (opcional)",
  "landlords.reason.hint":
    "Isto chega à pessoa palavra por palavra, na app e no telemóvel. Escreve para ela.",
  "landlords.reason.eyebrow.holdBack": "A pessoa vai ler isto",
  "landlords.reason.eyebrow.remove": "A pessoa vai ler isto",
  "landlords.reason.eyebrow.introAccept": "A pessoa vai ler isto",
  "landlords.reason.eyebrow.introDecline": "A pessoa vai ler isto",
  "landlords.reason.title.holdBack": "Porque é que isto volta para revisão?",
  "landlords.reason.title.remove": "Porque é que este registo sai?",
  "landlords.reason.title.introAccept": "O que acontece a seguir?",
  "landlords.reason.title.introDecline":
    "Porque é que esta apresentação não pode acontecer?",
  "landlords.reason.confirm.holdBack": "Segurar",
  "landlords.reason.confirm.remove": "Remover",
  "landlords.reason.confirm.introAccept": "Aceitar",
  "landlords.reason.confirm.introDecline": "Recusar",
  "landlords.reason.placeholder.holdBack":
    "Diz o que falta confirmar antes de isto entrar no diretório.",
  "landlords.reason.placeholder.remove": "Diz porque é que isto sai.",
  "landlords.reason.placeholder.introAccept":
    "Já passámos a tua nota. Deves ter notícias esta semana.",
  "landlords.reason.placeholder.introDecline":
    "Diz o que impediu, e o que essa pessoa pode tentar em alternativa.",

  "landlords.intro.status.pending": "À espera",
  "landlords.intro.status.accepted": "Aceite",
  "landlords.intro.status.declined": "Recusado",
  "landlords.intro.askedBy": "{name} pediu",
  "landlords.intro.askedByName": "Pedido por {name}",
  "landlords.intro.asked": "Pedido {age}",
  "landlords.intro.waitingDays_one": "À espera há {count} dia",
  "landlords.intro.waitingDays_other": "À espera há {count} dias",
  "landlords.intro.acceptCta": "Aceitar",
  "landlords.intro.declineCta": "Recusar",
  "landlords.intro.answered": "Respondido",
  "landlords.intro.count_one": "{count} pedido",
  "landlords.intro.count_other": "{count} pedidos",
  "landlords.intro.empty.title": "Ninguém à espera",
  "landlords.intro.empty.body":
    "Todas as apresentações nesta vista já têm resposta.",
  "landlords.intro.error.title": "Os pedidos não carregaram",
  "landlords.intro.error.body":
    "Algo correu mal pelo caminho. Tenta outra vez daqui a pouco.",
  "landlords.intro.reasonSubject":
    "{member} pediu para ser apresentado a {name}",
  "landlords.intro.toast.accepted":
    "A pessoa já sabe que vais fazer a apresentação a {name}.",
  "landlords.intro.toast.declined": "A pessoa já foi avisada, com a tua razão.",
  "landlords.intro.toast.error":
    "Essa resposta não ficou guardada. Tenta outra vez.",

  // ── ADIÇÕES ao grupo existente housingGroups.listings.* ────────────────────
  "housingGroups.listings.reviewQueueNote":
    "Esconder retira um anúncio já publicado. Se um quarto chega a ser publicado é decidido na fila de revisão.",
  "housingGroups.listings.reviewQueueCta": "Abrir a fila de revisão",

  // ── ADIÇÕES ao grupo existente adminReadingGroupProposals.* ────────────────
  "adminReadingGroupProposals.statusTab.pending": "À espera",
  "adminReadingGroupProposals.statusTab.approved": "Aprovado",
  "adminReadingGroupProposals.statusTab.declined": "Recusado",
  "adminReadingGroupProposals.statusTab.archived": "Arquivado",
  "adminReadingGroupProposals.statusTab.all": "Tudo",
  "adminReadingGroupProposals.filter.formatLabel": "Formato",
  "adminReadingGroupProposals.row.decided": "decidido {date}",
  "adminReadingGroupProposals.row.decisionNote": "O que lhe foi dito: {note}",
  "adminReadingGroupProposals.row.openCommunity":
    "Abrir a comunidade que isto criou",
  "adminReadingGroupProposals.decline.eyebrow": "Quem propôs vai ler isto",
  "adminReadingGroupProposals.decline.title":
    "Porque é que este grupo não avança?",
  "adminReadingGroupProposals.decline.label": "A tua mensagem",
  "adminReadingGroupProposals.decline.placeholder":
    "Diz o que impediu, e se um livro ou formato diferente funcionaria.",
  "adminReadingGroupProposals.decline.hint":
    "Isto chega à pessoa palavra por palavra, na app e no telemóvel. Escreve para ela.",
  "adminReadingGroupProposals.refusal.alreadyDecided":
    "Esta proposta já foi decidida. Atualiza para veres o resultado.",

  // ── Appeals and ban ratification (section 1 build) ──────────────────────
  // Appeal deadlines and the awaiting/decided split (TS-11).
  "moderation.appeals.awaitingTab": "À espera ({count})",
  "moderation.appeals.decidedTab": "Decididos ({count})",
  "moderation.appeals.drawerDue": "A decisão é devida até {date}.",
  "moderation.appeals.drawerOverdue":
    "Este recurso era devido a {date}. A pessoa está à espera há mais tempo do que o Código de Conduta promete.",
  "moderation.appeals.dueFlag": "Até {date}",
  "moderation.appeals.noDecided": "Ainda não foi decidido nenhum recurso.",
  "moderation.appeals.noOverdue":
    "Todos os recursos estão dentro do prazo. É o trabalho todo feito a tempo.",
  "moderation.appeals.overdueFilter": "Fora do prazo ({count})",
  "moderation.appeals.overdueFlag": "Fora do prazo",
  "moderation.appeals.tabsAriaLabel": "Filtrar recursos",
  "moderation.appeals.windowNote":
    "O Código de Conduta promete que cada recurso é decidido no prazo de 7 dias, por alguém que não o moderador que tomou a decisão original.",

  // The second signature a permanent ban waits on (TS-12).
  "moderation.ratification.askedBy": "{name} pediu isto a {date}",
  "moderation.ratification.badge": "Expulsão permanente",
  "moderation.ratification.confirmCta": "Confirmar a expulsão",
  "moderation.ratification.confirmModal.askedByLabel": "O que {name} escreveu",
  "moderation.ratification.confirmModal.body":
    "Isto termina a conta de {name}. Todas as sessões são encerradas e a pessoa não pode voltar. O caminho de volta é um recurso, decidido por outro moderador.",
  "moderation.ratification.confirmModal.cta": "Confirmar a expulsão",
  "moderation.ratification.confirmModal.lapseNote":
    "Se ninguém confirmar, isto caduca a {date} e a conta volta.",
  "moderation.ratification.confirmModal.noteLabel": "A tua nota (opcional)",
  "moderation.ratification.confirmModal.notePlaceholder":
    "O que quiseres deixar registado sobre porque concordaste.",
  "moderation.ratification.confirmModal.title": "Expulsar a conta de {name}?",
  "moderation.ratification.confirmedToast": "{name} foi expulso.",
  "moderation.ratification.declineCta": "Recusar",
  "moderation.ratification.declineModal.body":
    "{name} volta de imediato. O moderador que pediu pode voltar a apresentar o caso com mais fundamento.",
  "moderation.ratification.declineModal.cta": "Recusar",
  "moderation.ratification.declineModal.notePlaceholder":
    "Diz porquê, para o moderador que pediu saber o que te faria mudar de ideias.",
  "moderation.ratification.declineModal.title": "Recusar a expulsão de {name}?",
  "moderation.ratification.declinedToast":
    "{name} está de volta. A expulsão foi recusada.",
  "moderation.ratification.empty":
    "Não há nada à espera de um segundo moderador.",
  "moderation.ratification.errorToast": "Isto não foi. Tenta de novo.",
  "moderation.ratification.interim":
    "Entretanto a conta está suspensa. Se ninguém confirmar, a suspensão termina sozinha e a conta volta.",
  "moderation.ratification.intro":
    "Uma expulsão permanente exige <em>dois</em> moderadores. Um pede, outro confirma. Nada aqui expulsou ninguém ainda, e o que ninguém confirmar caduca sozinho.",
  "moderation.ratification.lapsed": "Caducou",
  "moderation.ratification.lapsesAt": "Caduca a {date}",
  "moderation.ratification.noReason":
    "Não foi escrita nenhuma razão. Pergunta antes de confirmares.",
  "moderation.ratification.ownRequest":
    "Foste tu que pediste esta, por isso precisa dos olhos de outra pessoa.",
  "moderation.ratification.title": "Expulsar {name} da QueerPulse",

  // Remaining section 1 moderation keys.
  "moderation.tabs.ratification": "À espera de segunda opinião",
  "moderation.tabs.health": "Estado das filas",

  // ── TS-04. Carga de trabalho de moderação e estado dos prazos. ────────────
  // A regra de tom para tudo aqui: descreve o ESTADO DO TRABALHO e nunca o
  // desempenho de uma pessoa. Nada aqui conta o que alguém despachou, nem
  // ordena ninguém, nem sugere que uma fila acumulada é culpa de alguém. Esta
  // vista existe para apanhar uma equipa sobrecarregada antes do esgotamento, e
  // texto que soasse a pressão causaria aquilo que ela vem evitar.
  "moderationHealth.intro":
    "O que está à espera em cada fila, e como cada uma se lê face aos prazos que publicamos. Isto é sobre o tamanho do trabalho, para se poder repartir antes de pesar.",
  "moderationHealth.summaryAriaLabel": "Estado geral das filas",
  "moderationHealth.overallExplainer":
    "É a pior fila que o define, para nada se diluir numa média.",
  "moderationHealth.activeModerators_one":
    "{count} pessoa pode trabalhar estas filas",
  "moderationHealth.activeModerators_other":
    "{count} pessoas podem trabalhar estas filas",
  "moderationHealth.measuredAt": "Medido às {time}",
  "moderationHealth.loadError":
    "Não foi possível ler as filas agora. Tenta daqui a pouco.",

  // Três níveis e mais nenhum. `ok` é não haver nada a dizer, `warning` é
  // planear trabalhá-la, `critical` é um prazo publicado que já passou.
  "moderationHealth.severity.ok": "Em dia",
  "moderationHealth.severity.warning": "A encher",
  "moderationHealth.severity.critical": "Precisa de alguém agora",

  // Estes nomes são do cliente: a resposta traz só a chave estável da fila.
  "moderationHealth.queue.invite_requests": "Pedidos de convite",
  "moderationHealth.queue.reports": "Denúncias",
  "moderationHealth.queue.appeals": "Recursos",
  "moderationHealth.queue.verification": "Pedidos de verificação",
  "moderationHealth.queue.ban_ratifications":
    "Banimentos pendentes de segunda assinatura",
  "moderationHealth.queue.unknown": "Outra fila",
  // As outras vinte e duas filas que o registo de notificações de admin pode
  // nomear (ver ADMIN_QUEUE_KEYS em features/notifications/api/adminQueueRoutes).
  "moderationHealth.queue.dsar": "Pedidos de dados",
  "moderationHealth.queue.housing_listings": "Anúncios de habitação",
  "moderationHealth.queue.housing_group_listings":
    "Anúncios de habitação em grupo",
  "moderationHealth.queue.landlord_intro_requests":
    "Apresentações de senhorios",
  "moderationHealth.queue.landlord_suggestions": "Sugestões de senhorios",
  "moderationHealth.queue.concerns": "Preocupações de governação",
  "moderationHealth.queue.intakes": "Formulários",
  "moderationHealth.queue.legal_requests": "Exigências legais e do Estado",
  "moderationHealth.queue.housing_group_join_requests":
    "Pedidos de entrada em grupos de habitação",
  "moderationHealth.queue.housing_coop_join_requests":
    "Pedidos de adesão a cooperativas",
  "moderationHealth.queue.community_tag_requests": "Pedidos de etiquetas",
  "moderationHealth.queue.community_space_requests": "Pedidos de espaços",
  "moderationHealth.queue.reading_group_proposals":
    "Propostas de grupos de leitura",
  "moderationHealth.queue.safe_space_nominations":
    "Nomeações de espaços seguros",
  "moderationHealth.queue.safe_space_flags": "Sinalizações de espaços seguros",
  "moderationHealth.queue.listing_submissions": "Espaços do diretório",
  "moderationHealth.queue.listing_claims": "Reivindicações de espaços",
  "moderationHealth.queue.listing_edit_suggestions":
    "Sugestões de edição de espaços",
  "moderationHealth.queue.resource_suggestions": "Sugestões de recursos",
  "moderationHealth.queue.magazine_submissions": "Propostas de histórias",
  "moderationHealth.queue.writer_applications": "Candidaturas a escritor",
  "moderationHealth.queue.commission_interests": "Interesse em encomendas",
  "moderationHealth.queue.partner_applications": "Candidaturas a parceiro",
  "moderationHealth.queue.changemaker_nominations":
    "Nomeações de agentes de mudança",
  "moderationHealth.queue.roadmap_ideas": "Ideias de membros",
  "moderationHealth.queue.guide_reviews": "Revisões de guias",
  "moderationHealth.queue.ban_evasion_escalations":
    "Escalonamentos de evasão a bloqueio",
  "moderationHealth.queue.community_owner_review_requests":
    "Pedidos de revisão de dono",
  "moderationHealth.queue.forum_thread_reviews":
    "Conversas do fórum à espera de revisão",
  "moderationHealth.queue.safety_inquiries": "Mensagens de segurança",
  "adminForumReview.title": "Revisão do <em>fórum</em>",
  "adminForumReview.header.title": "Conversas à espera de <em>leitura</em>",
  "adminForumReview.header.sub":
    "Estas conversas ficaram à espera de moderação. Mais ninguém as vê até as aprovares.",
  "adminForumReview.empty":
    "Nada à espera. Todas as conversas enviadas para revisão já têm decisão.",
  "adminForumReview.error": "A fila não carregou.",
  "adminForumReview.loadMore": "Carregar mais",
  "adminForumReview.loadingMore": "A carregar…",
  "adminForumReview.row.submitted": "Enviada {time}",
  "adminForumReview.row.inCommunity": "Em {community}",
  "adminForumReview.row.anonymous": "Vai ser publicada em anonimato",
  "adminForumReview.row.scheduled": "Fica visível {time} depois de aprovada",
  "adminForumReview.row.warnings": "Avisos: {warnings}",
  "adminForumReview.funding.chip": "Angariação",
  "adminForumReview.funding.aria": "Verificações da angariação",
  "adminForumReview.funding.goal": "Objetivo",
  "adminForumReview.funding.link": "As doações vão para",
  "adminForumReview.funding.verification": "Verificação de quem publica",
  "adminForumReview.funding.accountAge": "Idade da conta",
  "adminForumReview.funding.accountAgeDays_one": "{count} dia",
  "adminForumReview.funding.accountAgeDays_other": "{count} dias",
  "adminForumReview.action.approve": "Aprovar",
  "adminForumReview.action.reject": "Recusar",
  "adminForumReview.rejectModal.title": 'Recusar "{title}"?',
  "adminForumReview.rejectModal.body":
    "Quem a escreveu fica a saber que foi recusada. Uma nota ajuda a corrigir.",
  "adminForumReview.rejectModal.noteLabel":
    "Nota para quem escreveu (opcional)",
  "adminForumReview.rejectModal.submit": "Recusar conversa",
  "adminForumReview.rejectModal.cancel": "Deixar à espera",
  "adminForumReview.toast.approved":
    "Aprovada. A conversa está visível e quem a escreveu já sabe.",
  "adminForumReview.toast.rejected": "Recusada. Avisámos quem a escreveu.",
  "adminForumReview.toast.conflict": "Alguém já decidiu sobre esta conversa.",
  "adminForumReview.toast.communityArchived":
    "A comunidade desta conversa está arquivada, por isso não a podes aprovar. Ainda a podes recusar.",
  "adminForumReview.toast.error": "Não passou. Tentas outra vez?",

  // Qual dos três eixos disparou, dito pelo que significa e não pelo nome do
  // campo.
  "moderationHealth.breachesLabel": "O que a fez disparar:",
  "moderationHealth.breach.depth": "está muita coisa à espera",
  "moderationHealth.breach.oldest": "há algo à espera há muito tempo",
  "moderationHealth.breach.overdue": "passaram prazos que publicámos",

  "moderationHealth.stat.depth": "À espera",
  "moderationHealth.stat.oldest": "Espera mais longa",
  // Um valor nulo aqui quer dizer que a fila está VAZIA, a melhor notícia.
  "moderationHealth.stat.oldestEmpty": "Nada à espera",
  "moderationHealth.stat.overdue": "Fora do prazo",
  "moderationHealth.stat.unassigned": "Por atribuir",
  // Um valor nulo quer dizer que esta fila não tem atribuição nenhuma. Um zero
  // leria-se como "está tudo atribuído", o contrário do que o nulo diz.
  "moderationHealth.stat.unassignedNotApplicable": "Não se aplica",
  "moderationHealth.stat.unassignedNoClaiming":
    "Esta fila não tem passo de atribuição",
  "moderationHealth.stat.perModerator": "Cada, se repartido",
  // Um valor nulo quer dizer que não há moderação ativa nenhuma.
  "moderationHealth.stat.noModerators": "Ninguém de serviço",
  "moderationHealth.stat.noModeratorsNote":
    "Sem contas ativas de moderação ou administração",
  "moderationHealth.stat.median": "Tempo habitual de resposta",

  // Lidos da resposta, nunca repetidos aqui: os limites mudam numa só edição
  // no servidor e esta linha muda com eles.
  "moderationHealth.threshold.warnsAt": "Assinala aos {value}",
  "moderationHealth.threshold.criticalAt": "Precisa de alguém aos {value}",
  "moderationHealth.threshold.pastCritical": "Já passou dos {value}",

  // A leitura compacta, mostrada só em alerta ou crítico.
  "moderationHealth.indicator.warning_one": "{count} fila está a encher.",
  "moderationHealth.indicator.warning_other": "{count} filas estão a encher.",
  "moderationHealth.indicator.critical_one":
    "{count} fila precisa de alguém agora.",
  "moderationHealth.indicator.critical_other":
    "{count} filas precisam de alguém agora.",
  "moderationHealth.indicator.cta": "Ver estado das filas",

  "moderationHealth.overview.headline.critical_one":
    "{count} fila precisa de alguém agora",
  "moderationHealth.overview.headline.critical_other":
    "{count} filas precisam de alguém agora",
  "moderationHealth.overview.headline.warning_one":
    "{count} fila está a encher",
  "moderationHealth.overview.headline.warning_other":
    "{count} filas estão a encher",
  "moderationHealth.overview.headline.ok": "Todas as filas estão em dia",
  "moderationHealth.overview.legendAriaLabel": "Filas por nível",
  "moderationHealth.overview.legend.critical_one":
    "{count} precisa de alguém agora",
  "moderationHealth.overview.legend.critical_other":
    "{count} precisam de alguém agora",
  "moderationHealth.overview.legend.warning_one": "{count} a encher",
  "moderationHealth.overview.legend.warning_other": "{count} a encher",
  "moderationHealth.overview.legend.ok_one": "{count} em dia",
  "moderationHealth.overview.legend.ok_other": "{count} em dia",
  "moderationHealth.overview.total.waitingNote_one": "em {count} fila",
  "moderationHealth.overview.total.waitingNote_other": "em {count} filas",
  "moderationHealth.overview.total.overdueNote":
    "à espera para lá de um prazo que publicámos",
  "moderationHealth.overview.total.unclaimedNote":
    "nas filas com passo de atribuição",
  "moderationHealth.overview.total.unclaimedNotApplicable": "Não se aplica",
  "moderationHealth.overview.total.unclaimedNoClaimingNote":
    "Nenhuma destas filas tem passo de atribuição",
  "moderationHealth.overview.total.rota": "De serviço",
  "moderationHealth.overview.total.rotaNote_one":
    "pessoa que pode tratar destas filas",
  "moderationHealth.overview.total.rotaNote_other":
    "pessoas que podem tratar destas filas",
  "moderationHealth.overview.refreshFailed":
    "A última atualização falhou, por isso estes números são das {time}",
  "moderationHealth.overview.refreshFailedUndated":
    "A última atualização falhou, por isso estes números podem estar desatualizados",
  "moderationHealth.overview.refreshFailedReason": "Motivo: {reason}",
  "moderationHealth.refresh": "Atualizar",
  "moderationHealth.row.openQueue": "Abrir fila",

  // A notificação para a equipa. `ok` é o aviso de recuperação, por isso fecha
  // o alerta em vez de abrir um. Nada aqui pede pressa a ninguém.
  "moderationHealth.notification.warning.text_one":
    "{queue}: {count} item à espera, {overdue}. Espera mais longa: {oldest}.",
  "moderationHealth.notification.warning.text_other":
    "{queue}: {count} itens à espera, {overdue}. Espera mais longa: {oldest}.",
  "moderationHealth.notification.warning.meta":
    "Vale uma vista de olhos quando alguém tiver tempo.",
  "moderationHealth.notification.critical.text_one":
    "{queue}: {count} item à espera, {overdue}. Espera mais longa: {oldest}.",
  "moderationHealth.notification.critical.text_other":
    "{queue}: {count} itens à espera, {overdue}. Espera mais longa: {oldest}.",
  "moderationHealth.notification.critical.meta":
    "Passou um prazo que publicámos. Se ninguém estiver livre, diz na sala da equipa.",
  "moderationHealth.notification.ok.text_one":
    "{queue} voltou ao normal, com {count} item à espera.",
  "moderationHealth.notification.ok.text_other":
    "{queue} voltou ao normal, com {count} itens à espera.",
  "moderationHealth.notification.ok.meta":
    "Nada a fazer. Obrigade por a teres despachado.",
  "moderationHealth.notification.overdueToken_one": "{value} fora do prazo",
  "moderationHealth.notification.overdueToken_other": "{value} fora do prazo",
  "moderationHealth.notification.oldestToken_one": "{value} hora",
  "moderationHealth.notification.oldestToken_other": "{value} horas",
  "moderationHealth.notification.oldestNone": "nada à espera",

  // O aviso de chegada para a equipa. Uma string para as vinte e seis filas:
  // a fila interpola como {queue} e a contagem segue o plural do CLDR. Junta-se
  // por fila, por isso {count} pode ser maior do que um. Nada aqui pede pressa
  // a ninguém, nem diz que algo foi enviado.
  "queueArrival.text_one":
    "{queue}: {count} item à espera de uma vista de olhos.",
  "queueArrival.text_other":
    "{queue}: {count} itens à espera de uma vista de olhos.",
  "queueArrival.meta": "Chegou algo a uma fila que trabalhas.",

  // ── Relatório de horas de voluntariado (SUS-05) ────────────────────────
  // Supervisão do voluntariado: sessões e horas confirmadas num período.
  // Só agregados. Não há aqui nenhum ranking por pessoa nem string para um.
  "volunteerHours.title": "Horas de <em>voluntariado</em>",
  "volunteerHours.header.title": "Horas de <em>voluntariado</em>",
  "volunteerHours.header.sub":
    "Sessões de voluntariado confirmadas e as horas que somaram, para a equipa poder responder a um parceiro com um número.",
  "volunteerHours.periodLabel": "Período",
  "volunteerHours.period.days30": "Últimos 30 dias",
  "volunteerHours.period.days90": "Últimos 90 dias",
  "volunteerHours.period.months12": "Últimos 12 meses",
  "volunteerHours.period.all": "Desde sempre",
  "volunteerHours.headline.hours": "Horas contribuídas",
  "volunteerHours.headline.sessions": "Sessões confirmadas",
  "volunteerHours.headline.volunteers": "Pessoas que fizeram voluntariado",
  "volunteerHours.method":
    "Só contam as sessões que quem publicou confirmou como comparecidas. Uma falta registada fica de fora de todos os números aqui. Estes são totais da plataforma: esta página não guarda registo de quem fez mais voluntariado, e nunca guardará.",
  "volunteerHours.empty":
    "Ainda não foi confirmado nada neste período. As horas aparecem aqui assim que quem publicou confirmar que alguém apareceu.",
  "volunteerHours.error":
    "Não foi possível carregar estes números. Tenta outra vez daqui a pouco.",
  "volunteerHours.sessionsHeader": "Sessões",
  "volunteerHours.hoursHeader": "Horas",
  "volunteerHours.capped":
    "Esta lista mostra as {limit} linhas principais. Os totais acima cobrem tudo o que existe no período.",
  "volunteerHours.byOpportunity.caption": "Por oportunidade",
  "volunteerHours.byOpportunity.roleHeader": "Função",
  "volunteerHours.byOpportunity.empty":
    "Nenhuma oportunidade tem horas confirmadas neste período.",
  "volunteerHours.byCommunity.caption": "Por comunidade",
  "volunteerHours.byCommunity.communityHeader": "Comunidade",
  "volunteerHours.byCommunity.empty":
    "Nenhuma comunidade tem horas confirmadas neste período. As oportunidades publicadas sem comunidade continuam a contar nos totais acima.",
  "volunteerHours.byCommunity.unresolved": "Comunidade já não consta",

  // Fila de candidaturas de parceria, agora que o filtro do OPS-04 a pode
  // deixar vazia (tarefa B).
  "partners.emptyFiltered":
    "Nada corresponde a este filtro. Volta a Tudo para veres a fila inteira.",
  "partners.refusal.selfReview":
    "Tem de ser outra pessoa da equipa a rever um parceiro que candidataste ou que geres.",

  // ── Recuperação de conta: as três alavancas que impedem que um acidente
  // deixe alguém de fora para sempre (PRD-06/11/13). Aparecem na gaveta do
  // membro só quando há algo a recuperar, mais a ferramenta da lista de
  // supressão no cabeçalho da página, que não pertence a nenhum membro porque
  // a conta que protegia foi apagada.
  //
  // As frases de `blockedReason` não estão aqui. É o servidor que as escreve,
  // porque é o único sítio que sabe qual das recusas se aplica, e uma cópia
  // traduzida seria um segundo conjunto de salvaguardas livre de divergir das
  // que são realmente aplicadas.
  "recovery.sectionTitle": "Recuperação de conta",
  "recovery.sectionHint":
    "Reparações para membros que não conseguem voltar a entrar sozinhos. Tudo o que fizeres aqui fica registado em teu nome.",
  "recovery.loadError":
    "Não foi possível carregar o estado de recuperação deste membro. Recarrega antes de assumires que não há nada aqui.",
  "recovery.reasonLabel": "Porque estás a fazer isto?",
  "recovery.reasonHint":
    "Fica no registo permanente de auditoria. Escreve o que um colega precisaria de saber daqui a um ano.",
  "recovery.missingReasonToast": "Escreve um motivo antes de confirmar.",

  "recovery.reactivate.label": "Desativação sem registo",
  "recovery.reactivate.body":
    "Esta conta está desativada sem qualquer registo de alguém o ter pedido, por isso iniciar sessão não a traz de volta sozinho.",
  "recovery.reactivate.cta": "Reativar conta",
  "recovery.reactivate.blockedFallback":
    "A reativação não está disponível para este membro.",
  "recovery.reactivate.confirmTitle": "Reativar {name}?",
  "recovery.reactivate.confirmBody":
    "{name} volta a ficar ativo e reaparece na plataforma. Não restaura mais nada: nenhuma sanção é levantada e nenhuma eliminação é cancelada.",
  "recovery.reactivate.confirmCta": "Reativar",
  "recovery.reactivate.reasonPlaceholder":
    "ex.: pedido de apoio 412: desativado sem linha no registo depois da migração de junho",
  "recovery.reactivate.doneToast": "{name} está ativo outra vez.",

  "recovery.relink.label": "Identidade de início de sessão",
  "recovery.relink.body":
    "Uma conta Google com o endereço verificado deste membro foi recusada ao iniciar sessão. Isso acontece quando a conta Google é recriada, o que gera uma identidade nova para o mesmo endereço.",
  "recovery.relink.blockedFallback":
    "A religação não está disponível para este membro.",
  "recovery.relink.candidateLabel": "Identidade Google terminada em {tail}",
  "recovery.relink.candidateMeta":
    "{attempts} tentativas, a primeira a {first}, a mais recente a {last}",
  "recovery.relink.status.pending": "À espera",
  "recovery.relink.status.applied": "Ligada",
  "recovery.relink.status.dismissed": "Recusada",
  "recovery.relink.status.superseded": "Retirada",
  "recovery.relink.applyCta": "Religar",
  "recovery.relink.dismissCta": "Recusar",
  "recovery.relink.relinkConfirmTitle":
    "Entregar a conta de {name} a esta identidade?",
  "recovery.relink.relinkConfirmBody":
    "A partir de agora, quem tiver a conta Google terminada em {tail} inicia sessão como {name}. Todas as sessões que {name} tem neste momento terminam de imediato. Só faz isto quando tiveres a certeza de que essa conta é mesmo dele.",
  "recovery.relink.relinkConfirmCta": "Religar início de sessão",
  "recovery.relink.relinkReasonPlaceholder":
    "ex.: pedido de apoio 987: confirmado por videochamada que a conta Google de trabalho foi recriada",
  "recovery.relink.relinkDoneToast":
    "{name} já pode iniciar sessão com a conta Google nova. As sessões antigas foram terminadas.",
  "recovery.relink.dismissConfirmTitle": "Recusar esta identidade?",
  "recovery.relink.dismissConfirmBody":
    "A conta Google terminada em {tail} deixa de ser oferecida como forma de voltar à conta de {name}. Fica registada, e voltar a tentar não a devolve à fila.",
  "recovery.relink.dismissConfirmCta": "Recusar identidade",
  "recovery.relink.dismissReasonPlaceholder":
    "ex.: o membro confirmou que esta conta não é dele",
  "recovery.relink.dismissDoneToast":
    "Essa identidade não será oferecida outra vez.",

  "recovery.suppression.openCta": "Lista de supressão",
  "recovery.suppression.title": "Lista de supressão de eliminações",
  "recovery.suppression.body":
    "Quando alguém apaga a conta, o endereço entra numa lista permanente para que iniciar sessão outra vez não a recrie em silêncio. Procura aqui um endereço e levanta-o quando a pessoa mudou de ideias ou a eliminação foi um engano.",
  "recovery.suppression.emailLabel": "Endereço de email",
  "recovery.suppression.emailPlaceholder":
    "o endereço que a pessoa está a tentar usar",
  "recovery.suppression.lookupCta": "Verificar endereço",
  "recovery.suppression.missingEmailToast":
    "Escreve um endereço para verificar.",
  "recovery.suppression.notSuppressed":
    "{email} não está na lista de supressão. O que os está a bloquear é outra coisa.",
  "recovery.suppression.found":
    "{email} foi suprimido a {date}. Entrada {hash}.",
  "recovery.suppression.liftWarning":
    "Levantar não restaura nada. A conta apagada e tudo o que tinha desapareceram de vez. Isto só deixa de recusar uma conta nova neste endereço.",
  "recovery.suppression.reasonPlaceholder":
    "ex.: pedido de apoio 233: pediu para voltar e recomeçar",
  "recovery.suppression.liftCta": "Levantar supressão",
  "recovery.suppression.liftedToast": "Supressão levantada.",
  "recovery.suppression.liftedBody":
    "Levantada. Esse endereço já pode criar uma conta nova. Nada da antiga volta.",

  // ── PRD-32: registo de exigências legais e do Estado ──────────────────────
  "legalRequests.navLabel": "Pedidos legais",
  "legalRequests.title": "Exigências <em>legais e do Estado</em>",
  "legalRequests.headerSub":
    "Todas as exigências de dados de membros vindas de um tribunal, de uma força policial, de um ministério ou de qualquer outro braço do Estado. O relatório público de transparência conta estas linhas e não publica nenhum dos seus campos.",
  "legalRequests.recordCta": "Registar uma exigência",
  "legalRequests.demoNotice":
    "O modo de demonstração mostra linhas de exemplo. Nada aqui foi registado e nada é enviado.",
  "legalRequests.countLine":
    "Registos que correspondem a estes filtros: {count}.",
  "legalRequests.empty":
    "Nenhum registo corresponde a estes filtros. Alarga-os para ver o resto do registo.",
  "legalRequests.loadError":
    "Não conseguimos ler o registo. Tenta outra vez antes de tratares isto como um registo vazio.",
  "legalRequests.forbidden":
    "A tua conta não pode ler este registo. Está aberto apenas a administração.",
  "legalRequests.loadMore": "Carregar mais",
  "legalRequests.loadingMore": "A carregar…",
  "legalRequests.voidedChip": "Anulado",
  "legalRequests.gagOrderChip": "Ordem de silêncio",
  "legalRequests.row.openAriaLabel":
    "Abrir a exigência de {body}, recebida a {date}",
  "legalRequests.row.meta": "{jurisdiction}, recebida a {date}",
  "legalRequests.row.accounts_one":
    "{affected} conta nomeada, {notified} avisada",
  "legalRequests.row.accounts_other":
    "{affected} contas nomeadas, {notified} avisadas",
  "legalRequests.type.subpoena": "Intimação",
  "legalRequests.type.court_order": "Ordem judicial",
  "legalRequests.type.police_request": "Pedido policial",
  "legalRequests.type.emergency_disclosure_request":
    "Exigência de divulgação de emergência",
  "legalRequests.type.preservation_request": "Pedido de preservação",
  "legalRequests.type.takedown_demand": "Exigência de remoção",
  "legalRequests.type.other": "Outro",
  "legalRequests.outcome.complied_in_full": "Cumprida na íntegra",
  "legalRequests.outcome.complied_in_part": "Cumprida em parte",
  "legalRequests.outcome.narrowed": "Reduzida e depois cumprida",
  "legalRequests.outcome.refused": "Recusada",
  "legalRequests.outcome.withdrawn": "Retirada",
  "legalRequests.outcome.pending": "Pendente",
  "legalRequests.dataCategory.account_identifiers": "Identificadores de conta",
  "legalRequests.dataCategory.contact_details": "Dados de contacto",
  "legalRequests.dataCategory.account_metadata": "Metadados da conta",
  "legalRequests.dataCategory.connection_logs": "Registos de ligação",
  "legalRequests.dataCategory.profile_content": "Conteúdo do perfil",
  "legalRequests.dataCategory.posts_and_comments": "Publicações e comentários",
  "legalRequests.dataCategory.private_messages": "Mensagens privadas",
  "legalRequests.dataCategory.uploaded_media": "Ficheiros carregados",
  "legalRequests.dataCategory.membership_records": "Registos de adesão",
  "legalRequests.dataCategory.other": "Outro",
  "legalRequests.filter.stateLabel": "Registos",
  "legalRequests.filter.state.all": "Todos os registos",
  "legalRequests.filter.state.active": "Em vigor",
  "legalRequests.filter.state.voided": "Anulados",
  "legalRequests.filter.typeLabel": "Tipo de exigência",
  "legalRequests.filter.anyType": "Qualquer tipo",
  "legalRequests.filter.outcomeLabel": "Desfecho",
  "legalRequests.filter.anyOutcome": "Qualquer desfecho",
  "legalRequests.field.requestingBody": "Quem exigiu",
  "legalRequests.field.requestingBodyHint":
    "O organismo que fez a exigência, com o nome que usa no próprio documento.",
  "legalRequests.field.jurisdiction": "Jurisdição",
  "legalRequests.field.requestType": "Tipo de exigência",
  "legalRequests.field.receivedOn": "Recebida a",
  "legalRequests.field.accountsAffected": "Contas nomeadas",
  "legalRequests.field.accountsAffectedHint":
    "Quantas contas de membros a exigência abrangia, seja o que for que tenha sido entregue no fim.",
  "legalRequests.field.outcome": "Desfecho",
  "legalRequests.field.outcomeHint":
    "Deixa pendente se a exigência chegou hoje. Volta e completa quando a equipa tiver respondido.",
  "legalRequests.field.dataDisclosed": "O que foi entregue",
  "legalRequests.field.dataDisclosedHint":
    "Não marques nada quando nada saiu da plataforma. Estas categorias são só para a equipa, em qualquer nível de agregação.",
  "legalRequests.field.memberNotifiedOn": "Membros avisados a",
  "legalRequests.field.memberNotifiedOnHint":
    "O dia em que os membros nomeados foram avisados. Isto regista o que a equipa fez: a QueerPulse não envia nada a partir deste ecrã.",
  "legalRequests.field.accountsNotified": "Contas avisadas",
  "legalRequests.field.accountsNotifiedHint":
    "Quantas das contas nomeadas foram avisadas. Nunca pode ser mais do que o número de contas nomeadas.",
  "legalRequests.field.withheldReason": "Porque não foram avisados",
  "legalRequests.field.withheldReasonHint":
    "Opcional enquanto não houver ninguém a avisar.",
  "legalRequests.field.withheldReasonRequired":
    "Porque não foram avisados (obrigatório)",
  "legalRequests.field.withheldReasonRequiredHint":
    "Saíram dados da plataforma e ninguém foi avisado, por isso a razão tem de ficar em ficha. Um espaço em branco aqui é recusado.",
  "legalRequests.field.gagOrder": "Sob ordem de silêncio",
  "legalRequests.field.gagOrderHint":
    "Ligado quando o documento proíbe avisar os membros que nomeia.",
  "legalRequests.field.internalNote": "Nota interna",
  "legalRequests.field.internalNoteHint":
    "Só para a equipa, em qualquer nível de agregação. Não chega a nenhum membro nem a nenhum número publicado.",
  "legalRequests.form.drawerLabel": "Editor de exigências legais",
  "legalRequests.form.createEyebrow": "Novo registo",
  "legalRequests.form.createTitle": "Registar uma exigência",
  "legalRequests.form.editEyebrow": "Alterar",
  "legalRequests.form.editTitle": "Alterar este registo",
  "legalRequests.action.cancel": "Cancelar",
  "legalRequests.action.record": "Registar",
  "legalRequests.action.save": "Guardar alterações",
  "legalRequests.action.amend": "Alterar",
  "legalRequests.action.void": "Anular este registo",
  "legalRequests.problem.requestingBodyRequired":
    "Nomeia o organismo que fez a exigência.",
  "legalRequests.problem.jurisdictionRequired": "Nomeia a jurisdição.",
  "legalRequests.problem.receivedOnRequired":
    "Indica o dia em que a exigência chegou.",
  "legalRequests.problem.accountsAffectedInvalid":
    "Contas nomeadas tem de ser um número inteiro, até 100000.",
  "legalRequests.problem.accountsNotifiedInvalid":
    "Contas avisadas tem de ser um número inteiro, até 100000.",
  "legalRequests.problem.notifiedExceedsAffected":
    "Foram avisadas mais contas do que as que a exigência nomeou. Só uma conta nomeada pode ser avisada.",
  "legalRequests.problem.notifiedCountNeedsDate":
    "Indica o dia em que os membros foram avisados, ou volta a pôr a contagem a zero.",
  "legalRequests.problem.notifiedDateNeedsCount":
    "Indica quantas contas foram avisadas nesse dia, ou limpa a data.",
  "legalRequests.problem.withheldReasonRequired":
    "Foram entregues dados e ninguém foi avisado. Diz porquê.",
  "legalRequests.detail.drawerLabel": "Exigência registada",
  "legalRequests.detail.eyebrow": "Registo",
  "legalRequests.detail.untitled": "A carregar este registo",
  "legalRequests.detail.loadError":
    "Não conseguimos ler este registo. Lê-o outra vez antes de agires sobre ele.",
  "legalRequests.detail.voidedOn": "Retirado dos números publicados a {date}.",
  "legalRequests.detail.noVoidReason": "Não ficou nenhuma razão guardada.",
  "legalRequests.detail.nothingDisclosed": "Não foi entregue nada.",
  "legalRequests.detail.nobodyNotified": "Ainda não foi avisado ninguém.",
  "legalRequests.detail.noWithheldReason": "Nada em ficha.",
  "legalRequests.detail.gagOrderYes":
    "Sim. O documento proíbe avisar os membros que nomeia.",
  "legalRequests.detail.gagOrderNo": "Não.",
  "legalRequests.detail.noInternalNote": "Sem nota.",
  "legalRequests.detail.recordedBy": "Registado por",
  "legalRequests.detail.recorderErased": "Essa conta foi entretanto apagada.",
  "legalRequests.detail.lastUpdated": "Última atualização",
  "legalRequests.history.title": "Histórico de alterações",
  "legalRequests.history.loadError":
    "Não conseguimos ler o histórico de alterações. Abre o registo outra vez antes de confiares nele.",
  "legalRequests.history.empty":
    "Sem alterações desde que este registo foi criado.",
  "legalRequests.history.actorErased": "Uma conta entretanto apagada",
  "legalRequests.history.emptyValue": "Nada registado",
  "legalRequests.history.yes": "Sim",
  "legalRequests.history.no": "Não",
  "legalRequests.history.nothingDisclosed": "Nada entregue",
  "legalRequests.history.changeSpoken": "Alterado de {from} para {to}.",
  "legalRequests.void.eyebrow": "Retirar um registo",
  "legalRequests.void.title": "Anular este registo",
  "legalRequests.void.warning":
    "Isto não pode ser desfeito. A linha fica no registo e continua legível, todos os números publicados deixam de a contar, e a contagem de registos anulados é ela própria publicada.",
  "legalRequests.void.body":
    "A exigência de {body} sai dos números publicados assim que fizeres isto.",
  "legalRequests.void.reasonLabel": "Porque está a ser anulado",
  "legalRequests.void.reasonPlaceholder":
    "ex.: introduzido duas vezes, e o registo que fica é o de 11 de maio",
  "legalRequests.void.reasonHint":
    "Obrigatório. Um registo que não consegue dizer porque é que uma linha saiu dos números vale menos do que um que nunca a deixasse sair.",
  "legalRequests.toast.created": "Registado.",
  "legalRequests.toast.updated": "Registo alterado.",
  "legalRequests.toast.voided":
    "Registo anulado. Continua no registo, fora dos números publicados.",
  "legalRequests.error.save": "Não conseguimos guardar esse registo.",
  "legalRequests.error.voidedConflict":
    "Este registo foi anulado, e um registo anulado fica congelado.",
  "legalRequests.error.void": "Não conseguimos anular esse registo.",
  "legalRequests.error.alreadyVoided": "Alguém já anulou este registo.",

  // ── PRD-31: fila de escalamentos de evasão a banimentos ───────────────────
  "banEvasionEscalations.navLabel": "Escalamentos de evasão",
  "banEvasionEscalations.title": "Escalamentos de <em>evasão a banimentos</em>",
  "banEvasionEscalations.headerSub":
    "Quem modera uma comunidade vê uma só coisa sobre quem se candidata: se corresponde a alguém que essa comunidade barrou. Escalar pede o resto, e é lido aqui.",
  "banEvasionEscalations.demoNotice":
    "O modo de demonstração mostra escalamentos de exemplo. Nada aqui é uma candidatura real, e resolver um não envia nada.",
  "banEvasionEscalations.status.open": "Abertos",
  "banEvasionEscalations.status.resolved": "Resolvidos",
  "banEvasionEscalations.emptyOpen":
    "Não há nenhum escalamento à espera. Todas as perguntas levantadas por moderação de comunidade estão fechadas.",
  "banEvasionEscalations.emptyResolved":
    "Ainda não foi fechado nenhum escalamento.",
  "banEvasionEscalations.loadError":
    "Não conseguimos ler a fila. Pode haver alguém à espera, por isso lê outra vez antes de tratares isto como resolvido.",
  "banEvasionEscalations.forbidden":
    "A tua conta não pode ler esta fila. Está aberta a moderação e administração.",
  "banEvasionEscalations.subjectErased": "Quem se candidatou apagou a conta",
  "banEvasionEscalations.moderatorErased":
    "alguém da moderação que entretanto apagou a conta",
  "banEvasionEscalations.resolverErased":
    "uma colega que entretanto apagou a conta",
  "banEvasionEscalations.raisedBy": "Levantado por {name} a {date}",
  "banEvasionEscalations.moderatorNote": "O que a moderação escreveu",
  "banEvasionEscalations.assessmentNote":
    "Isto é um sinal para ler, e o juízo é teu. Nada na plataforma age sobre ele, e nada disto volta para a comunidade que perguntou.",
  "banEvasionEscalations.assessmentClear":
    "Verificado em todas as comunidades e na lista de banimentos da plataforma. Nada correspondeu a uma conta removida.",
  "banEvasionEscalations.assessmentUnavailable":
    "A conta de quem se candidatou foi apagada, por isso já não há nada para cruzar. Não é possível fazer nenhuma avaliação.",
  "banEvasionEscalations.outcomeTerm": "O que a equipa encontrou",
  "banEvasionEscalations.resolvedBy": "Fechado por {name} a {date}",
  "banEvasionEscalations.resolvedUnknownDate": "Fechado por {name}",
  "banEvasionEscalations.noResolutionNote": "Ninguém escreveu nenhuma nota.",
  "banEvasionEscalations.action.resolve": "Resolver",
  "banEvasionEscalations.action.cancel": "Cancelar",
  "banEvasionEscalations.resolve.eyebrow": "Fechar a pergunta",
  "banEvasionEscalations.resolve.title": "Resolver este escalamento",
  "banEvasionEscalations.resolve.body":
    "Isto regista que olhaste, e permite que {community} volte a perguntar se a pessoa aparecer outra vez. Não bane ninguém: o que decidires fazer acontece nas superfícies que já existem para isso.",
  "banEvasionEscalations.resolve.noteLabel": "Nota (opcional)",
  "banEvasionEscalations.resolve.notePlaceholder":
    "O que verificaste e o que encontraste",
  "banEvasionEscalations.resolve.noteHint":
    "Só para a equipa. Quem escalou fica a saber que alguém fechou a pergunta, e nada sobre o que encontraste.",
  "banEvasionEscalations.toast.resolved": "Escalamento resolvido.",
  "banEvasionEscalations.error.resolve":
    "Não conseguimos resolver esse escalamento.",
  "banEvasionEscalations.error.alreadyResolved":
    "Alguém já resolveu este escalamento.",
  "banEvasionEscalations.loadMore": "Carregar mais",
  "banEvasionEscalations.loadingMore": "A carregar…",
  "banEvasionEscalations.loadMoreError":
    "Não foi possível carregar mais escalamentos. Tenta outra vez.",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PHOTO-EVIDENCE — PHOTO-EVIDENCE. The reported gathering photo inside the moderation report drawer (AdminReportPhotoEvidence.tsx). Rendered only for an event_photo report. imageAlt is the image's accessible name and deliberately says what the image IS rather than what is in it: a moderator's screen reader is often audible to whoever is nearby, and describing the person in a photo that may be outing them is the exact harm being judged. unavailable is the honest state for a photo the uploader deleted after filing; the report stays actionable, so the wording never implies the case is over.
  // PRD-47d — PRD-47d - OVERWRITES two existing keys; adds none. `ambiguous_authors` answers the `review` subject type (a review and the reviewed party's public reply under it, on a directory listing, an employer or a home). Today's copy names a question and a listing, so a moderator refused on an employer-review or housing-review report reads a sentence about a surface they are not looking at. Two further corrections on top of the generalisation. (1) The drawer note said restrict and ban "won't go through here"; the backend only sets `is_author_ambiguous` when a second half actually EXISTS, and nothing on the wire tells the drawer whether it does, so the old sentence was already false on a review with no reply yet and would be false on most reviews. It now says they CAN be refused. The refusal string keeps its absolute phrasing, because it only ever renders when the flag really fired. (2) It names "whoever posted first" rather than "whoever asked", which is true of a reviewer as well as an asker, and points at "the page it was posted on" rather than "the listing", which is true of a home and an employer as well. This block supersedes the identical pair in PRD-47c.json (see the note in PRD-47D-LANDLORD-TAKEDOWN.md): that manifest is missing `overwrite`, so the merge would have skipped it, and its Portuguese is unaccented where the live catalogue is accented.
  "moderation.reportDrawer.photoEvidence.title": "Fotografia denunciada",
  "moderation.reportDrawer.photoEvidence.imageAlt":
    "A fotografia a que esta denuncia diz respeito, tal como estava no momento em que foi apresentada.",
  "moderation.reportDrawer.photoEvidence.unavailable":
    "Esta fotografia ja nao esta disponivel. Foi retirada depois de a denuncia ter sido apresentada, por isso estas a decidir com base nos detalhes abaixo e nao na imagem. O facto de a fotografia ter desaparecido nao encerra a denuncia.",
  "moderation.reportDrawer.photoEvidence.captionLabel":
    "Legenda escrita por quem publicou",
  "moderation.reportDrawer.photoEvidence.uploadedAt":
    "Publicada no album a {date}",
  "moderation.reportDrawer.photoEvidence.fullSizeCta": "Abrir em tamanho real",

  // Scan section 9: the reported message snapshot (AdminReportEvidence) and
  // the conversation around it (AdminReportConversationContext).
  "moderation.reportDrawer.messageEvidence.title":
    "Mensagem denunciada, tal como estava no momento da denúncia",
  "moderation.reportDrawer.messageEvidence.noBody":
    "Esta mensagem não trazia texto.",
  "moderation.reportDrawer.messageEvidence.sentLabel": "Enviada",
  "moderation.reportDrawer.messageEvidence.capturedLabel": "Registada",
  "moderation.reportDrawer.messageEvidence.kindLabel": "Tipo",
  "moderation.reportDrawer.messageEvidence.kindText": "Texto",
  "moderation.reportDrawer.messageEvidence.editedNote":
    "Quem a enviou editou-a antes de ser denunciada.",
  "moderation.reportDrawer.messageEvidence.deletedWhenReported":
    "Quem a enviou já a tinha apagado para toda a gente quando esta denúncia foi feita. A QueerPulse guardou-a para a poderes rever.",
  "moderation.reportDrawer.messageEvidence.imageAlt":
    "A fotografia anexada à mensagem denunciada",
  "moderation.reportDrawer.messageEvidence.attachmentUnavailable":
    "Este ficheiro já não está disponível. Os detalhes aqui continuam válidos e a denúncia continua à espera da tua decisão.",
  "moderation.reportDrawer.evidenceBytesRefused":
    "Este ficheiro está retido porque o conteúdo não corresponde ao tipo de ficheiro ou ainda traz dados de localização. Os detalhes aqui continuam válidos e a denúncia continua à espera da tua decisão.",
  "moderation.reportDrawer.messageEvidence.openFileCta":
    "Mostrar o ficheiro anexado",
  "moderation.reportDrawer.messageEvidence.fileAuditNotice":
    "Abrir o ficheiro fica registado no histórico de ações desta denúncia. Ninguém na conversa é avisado.",
  "moderation.reportDrawer.conversationContext.openCta":
    "Mostrar a conversa em redor desta mensagem",
  "moderation.reportDrawer.conversationContext.auditNotice":
    "Abrir a conversa fica registado no histórico de ações desta denúncia. As pessoas na conversa não são avisadas.",
  "moderation.reportDrawer.conversationContext.loading": "A abrir a conversa",
  "moderation.reportDrawer.conversationContext.error":
    "Não conseguimos abrir esta conversa. A mensagem pode já não existir, ou a ligação falhou.",
  "moderation.reportDrawer.conversationContext.retryCta": "Tentar de novo",
  "moderation.reportDrawer.conversationContext.windowNote":
    "Até 20 mensagens antes e depois da denunciada, das mais antigas para as mais recentes.",
  "moderation.reportDrawer.conversationContext.listLabel":
    "Mensagens em redor da mensagem denunciada",
  "moderation.reportDrawer.conversationContext.earlierNotShown":
    "Há mensagens anteriores que esta vista não mostra.",
  "moderation.reportDrawer.conversationContext.laterNotShown":
    "Há mensagens posteriores que esta vista não mostra.",
  "moderation.reportDrawer.conversationContext.formerMember": "Antigo membro",
  "moderation.reportDrawer.conversationContext.reportedTag": "Denunciada",
  "moderation.reportDrawer.conversationContext.deletedTag": "Apagada",
  "moderation.reportDrawer.conversationContext.editedTag": "Editada",
  "moderation.reportDrawer.conversationContext.deletedBody":
    "Esta mensagem foi apagada.",
  "moderation.reportDrawer.conversationContext.photoLabel": "Fotografia",
  "moderation.reportDrawer.conversationContext.gifLabel": "GIF",
  "moderation.reportDrawer.conversationContext.documentLabel": "Documento",

  // PRD-356: a fotografia do GRUPO denunciado (AdminReportGroupEvidence.tsx),
  // mostrada só numa denúncia `conversation` (de grupo).
  "moderation.reportDrawer.groupEvidence.title": "Grupo reportado",
  "moderation.reportDrawer.groupEvidence.memberCountLabel": "Membros",
  "moderation.reportDrawer.groupEvidence.capturedLabel": "Captado",
  "moderation.reportDrawer.homeEvidence.title":
    "Casa denunciada, tal como estava no momento da denúncia",
  "moderation.reportDrawer.homeEvidence.locationLabel": "Localização",
  "moderation.reportDrawer.homeEvidence.listerLabel": "Conta de quem anunciou",
  "moderation.reportDrawer.groupRoomEvidence.title":
    "Quarto denunciado, tal como estava no momento da denúncia",
  "moderation.reportDrawer.groupRoomEvidence.groupLabel": "Grupo de habitação",
  "moderation.reportDrawer.groupRoomEvidence.neighbourhoodLabel": "Bairro",
  "moderation.reportDrawer.groupRoomEvidence.accessibilityLabel":
    "Acessibilidade",
  "moderation.reportDrawer.groupRoomEvidence.posterLabel":
    "Conta de quem publicou",
  "moderation.reportDrawer.housingEvidence.rentLabel": "Renda mensal",
  "moderation.reportDrawer.housingEvidence.listedLabel": "Publicação",
  "moderation.reportDrawer.housingEvidence.capturedLabel": "Captado",
  "moderation.reportDrawer.housingEvidence.noAccount": "Sem conta registada",
  "moderation.reportDrawer.housingEvidence.copyAccountId":
    "Copiar o ID da conta",
  "moderation.reportDrawer.housingEvidence.accountIdCopied":
    "ID da conta copiado",
  "moderation.reportDrawer.housingEvidence.copyFailed":
    "Não foi possível copiar o ID da conta. Seleciona-o e copia-o à mão.",

  // ── PRD-282, the staff triage console (`AdminQueuesPage`) ──────────────
  // The three "null" cells below are three different sentences on purpose and
  // must stay that way. `cell.noDeadline` is a queue that never promised
  // anything, so calling it "on time" would invent a promise; `cell.onTime` is
  // a queue with a real clock and nothing late; `cell.notTracked` is a queue
  // that keeps no record of what has been worked, and must never drift towards
  // "nothing waiting". The queue NAMES are not here: they reuse the existing
  // `moderationHealth.queue.*` block, because two hand-curated lists mirroring
  // one taxonomy drift apart silently.
  "adminQueues.title": "O que está à <em>espera</em>",
  "adminQueues.header.title": "O que está à <em>espera</em>",
  "adminQueues.header.sub":
    "Todas as filas em que podes trabalhar, num só ecrã, com a coisa mais antiga à espera em cada uma.",
  "adminQueues.asOf": "Contado às {time}",
  "adminQueues.refresh": "Atualizar",
  "adminQueues.refreshing": "A atualizar",
  "adminQueues.verdict.overdueBody":
    "Começa pelas linhas marcadas como fora do prazo em baixo. Cada uma é uma promessa que a plataforma já fez.",
  "adminQueues.verdict.clearTitle": "Nada está fora do prazo",
  "adminQueues.verdict.clearBody":
    "Todas as filas com prazo estão dentro dele. O que está em baixo continua à tua espera.",
  "adminQueues.verdict.heroLabel_one": "coisa fora do prazo",
  "adminQueues.verdict.heroLabel_other": "coisas fora do prazo",
  "adminQueues.stat.waiting": "À espera de nós",
  "adminQueues.stat.queuesWithWork": "Filas com trabalho",
  "adminQueues.stat.queuesWithWorkNote": "de {total} em que podes trabalhar",
  "adminQueues.stat.untracked": "Impossíveis de contar",
  "adminQueues.stat.untrackedNote":
    "Estas filas não guardam registo do que já foi tratado.",
  "adminQueues.table.caption": "Filas com algo à espera",
  "adminQueues.table.queue": "Fila",
  "adminQueues.table.waiting": "À espera",
  "adminQueues.table.oldest": "Espera mais antiga",
  "adminQueues.table.deadline": "Prazo",
  "adminQueues.cell.notTracked": "Sem registo",
  "adminQueues.cell.noDeadline": "Sem prazo",
  "adminQueues.cell.onTime": "Dentro do prazo",
  "adminQueues.cell.overdue_one": "{count} fora do prazo",
  "adminQueues.cell.overdue_other": "{count} fora do prazo",
  "adminQueues.age.days_one": "{count} dia",
  "adminQueues.age.days_other": "{count} dias",
  "adminQueues.clear.summary_one": "{count} fila está vazia",
  "adminQueues.clear.summary_other": "{count} filas estão vazias",
  "adminQueues.deskClear.title": "A tua secretária está limpa",
  "adminQueues.deskClear.body_one":
    "Nada está à espera na fila em que trabalhas.",
  "adminQueues.deskClear.body_other":
    "Nada está à espera em nenhuma das {count} filas em que trabalhas.",
  "adminQueues.noQueues.title": "Ainda não tens filas",
  "adminQueues.noQueues.body":
    "A tua conta não chega a nenhuma fila de equipa neste momento. Pede a um admin a permissão que cobre o trabalho que fazes.",
  "adminQueues.error.title": "Não conseguimos ler as contagens",
  "adminQueues.error.body":
    "Tenta outra vez. Se continuar a falhar, abre as filas diretamente: o que falta aqui são só as contagens.",

  // Feature usage panel. Feature display names cover every key in the
  // backend's launchedFeatures, so no row can render a raw key.
  "featureUsage.title": "Utilização de <em>funcionalidades</em>",
  "featureUsage.header.title": "Utilização de <em>funcionalidades</em>",
  "featureUsage.sub":
    "Quanto cada parte da plataforma é vista, comparado com quanto é usada para criar algo. São contagens agregadas. Nada aqui acompanha o comportamento de um membro em concreto.",
  "featureUsage.rangeLabel": "Período",
  "featureUsage.range.d7": "Últimos 7 dias",
  "featureUsage.range.d30": "Últimos 30 dias",
  "featureUsage.range.d90": "Últimos 90 dias",
  "featureUsage.reachOnlyNote":
    "Há funcionalidades que não têm nada que um membro possa criar. As colunas Criados e Total explicam porquê com uma nota curta, para uma célula vazia nunca ser confundida com um zero.",
  "reports.communityHealth.stat.averageScore": "Pontuação média",
  "reports.communityHealth.stat.needingSupport":
    "Comunidades a precisar de apoio",
  "reports.communityHealth.tableLabel": "Comunidades por saúde",
  "legalRequests.filter.toolbarLabel": "Filtrar o registo",
  "communities.governanceLog.toolbarLabel": "Filtrar o registo",
  "featureUsage.table.caption":
    "Alcance e criação por funcionalidade, ordenados pelo que precisa de decisão primeiro.",
  "featureUsage.column.feature": "Funcionalidade",
  "featureUsage.column.state": "Estado",
  "featureUsage.column.reach": "Alcance",
  "featureUsage.column.reachInfoLabel": "Sobre o alcance",
  "featureUsage.column.reachInfo":
    "O alcance conta pedidos à funcionalidade, por isso mede tráfego. Nada aqui conta pessoas. Cada linha compara este período com o imediatamente anterior, que as barras claras mostram, e a nota por baixo situa a funcionalidade face à funcionalidade lançada mediana.",
  "featureUsage.column.created": "Criados",
  "featureUsage.column.total": "Total",
  "featureUsage.column.details": "Detalhes",
  "featureUsage.state.busy.label": "Ativa",
  "featureUsage.state.busy.explainer": "Bom alcance e boa criação. Não mexas.",
  "featureUsage.state.browsedButEmpty.label": "Vista mas vazia",
  "featureUsage.state.browsedButEmpty.explainer":
    "As pessoas chegam e não se cria nada. É o percurso que as está a travar.",
  "featureUsage.state.quiet.label": "Silenciosa",
  "featureUsage.state.quiet.explainer":
    "Pouco alcance e pouca criação. Ou ninguém encontra, ou ninguém quer.",
  "featureUsage.state.notLaunched.label": "Não lançada",
  "featureUsage.state.notLaunched.explainer":
    "Desligada de propósito, por isso fica fora da ordenação acima.",
  "featureUsage.stat.busy.trend": "Estável",
  "featureUsage.stat.browsedButEmpty.trend": "Prioridade máxima",
  "featureUsage.stat.quiet.trend": "Sinal fraco",
  "featureUsage.stat.notLaunched.trend": "Desligada de propósito",
  "featureUsage.dateRange": "{start} a {end}",
  "featureUsage.error.forbidden":
    "A utilização de funcionalidades precisa do papel de admin ou da permissão de gestor de produto.",
  "featureUsage.error.rangeConflictingParams":
    "O pedido misturou um período predefinido com datas personalizadas. Escolhe um período e tenta outra vez.",
  "featureUsage.error.rangeIncomplete":
    "Um período personalizado precisa de uma data de início e de uma data de fim.",
  "featureUsage.error.rangeInvalidDate":
    "Uma das datas não é um dia válido do calendário.",
  "featureUsage.error.rangeInvalidDays":
    "A duração do período tem de ser um número inteiro de dias.",
  "featureUsage.error.rangeReversed":
    "A data de início é depois da data de fim.",
  "featureUsage.error.rangeTooLong":
    "Um período personalizado pode ter no máximo 365 dias.",
  "featureUsage.error.rangeBeforeRetention":
    "O alcance é guardado durante 24 meses, por isso a data de início tem de ficar dentro desse prazo.",
  "featureUsage.error.rangeIncludesToday":
    "Hoje ainda está a ser contado, por isso o período tem de acabar ontem ou antes.",
  "featureUsage.error.unknownFeature":
    "Esta funcionalidade não está na lista de utilização.",
  "featureUsage.error.featureNotTracked":
    "Esta funcionalidade nunca é medida, de propósito.",
  "featureUsage.error.network":
    "Não foi possível contactar o servidor ou demorou demasiado. Verifica a ligação e tenta outra vez.",
  "featureUsage.error.server":
    "O servidor teve um erro ao contar a utilização. Tenta outra vez daqui a pouco.",
  "featureUsage.reachCompare.withPercent":
    "{difference} ({percent}) face a {previous}",
  "featureUsage.reachCompare.absolute": "{difference} face a {previous}",
  "featureUsage.reachCompare.same": "Igual ao anterior, {previous}",
  "featureUsage.reachCompare.new": "Novo neste período",
  "featureUsage.reachCompare.none": "Sem alcance em nenhum dos períodos",
  "featureUsage.reachCompare.partial":
    "Só parte do período anterior ainda está guardada",
  "featureUsage.column.reachVs": "face a {dates}",
  "featureUsage.range.previousPartial":
    "Parte do período anterior tem mais de 24 meses, o tempo que o alcance é guardado, por isso a comparação fica abaixo do real.",
  "featureUsage.detail.emptyBoth": "Sem pedidos neste período nem no anterior.",
  "featureUsage.median.above": "{multiple} vezes a funcionalidade mediana",
  "featureUsage.median.about": "Perto da funcionalidade mediana",
  "featureUsage.median.below": "{percent} da funcionalidade mediana",
  "featureUsage.detail.regionLabel": "Detalhes de {feature}",
  "featureUsage.detail.summary.peak": "Dia com mais movimento",
  "featureUsage.detail.summary.peakValue": "{countLabel} a {day}",
  "featureUsage.detail.summary.peakNone": "Sem pedidos neste período",
  "featureUsage.detail.summary.average": "Média por dia",
  "featureUsage.detail.summary.zeroDays": "Dias sem atividade",
  "featureUsage.detail.summary.zeroDaysValue": "{zeroDays} de {totalDays}",
  "featureUsage.detail.reach.title": "Alcance por dia",
  "featureUsage.detail.reach.subtitle": "{current}, com {previous} a tracejado",
  "featureUsage.detail.reach.ariaLabel": "Alcance por dia de {feature}",
  "featureUsage.detail.legend.current": "Este período",
  "featureUsage.detail.legend.previous": "Período anterior",
  "featureUsage.detail.tip.requests_one": "{countLabel} pedido",
  "featureUsage.detail.tip.requests_other": "{countLabel} pedidos",
  "featureUsage.detail.tip.previous": "Anterior, {day}: {countLabel}",
  "featureUsage.detail.bar.ariaLabel":
    "{day}: {currentLabel} neste período, {previousLabel} no período anterior",
  "featureUsage.detail.created.title": "Criados por dia",
  "featureUsage.detail.created.subtitle": "O que os membros criaram, {current}",
  "featureUsage.detail.created.ariaLabel": "Criados por dia de {feature}",
  "featureUsage.detail.created.tip_one": "{countLabel} criado",
  "featureUsage.detail.created.tip_other": "{countLabel} criados",
  "featureUsage.detail.created.pointAriaLabel": "{day}: {createdLabel}",
  "featureUsage.detail.created.loadError":
    "Não foi possível carregar os criados por dia: {reason}",
  "featureUsage.detail.previousPartial":
    "Parte do período anterior tem mais de 24 meses, o tempo que o alcance é guardado, por isso esses dias aparecem a zero.",
  "featureUsage.detail.drillDownTitle": "Detalhe",
  "featureUsage.range.custom": "Personalizado",
  "featureUsage.range.customLabel": "Período personalizado",
  "featureUsage.range.customHint": "Até 365 dias, a acabar ontem no máximo.",
  "featureUsage.range.summary": "{current}, comparado com {previous}",
  "featureUsage.drillDown.expandLabel": "Mostrar detalhes de {feature}",
  "featureUsage.drillDown.collapseLabel": "Esconder detalhes de {feature}",
  "featureUsage.drillDown.housingListings.listings": "Anúncios criados",
  "featureUsage.drillDown.housingListings.savedSearches": "Pesquisas guardadas",
  "featureUsage.drillDown.housingListings.viewings": "Visitas marcadas",
  "featureUsage.drillDown.forum.threads": "Tópicos",
  "featureUsage.drillDown.forum.replies": "Respostas",
  "featureUsage.drillDown.communities.created": "Comunidades criadas",
  "featureUsage.drillDown.communities.stillPostingThisWeek":
    "Ainda a publicar esta semana",
  "featureUsage.drillDown.communities.stillPostingNote":
    "Uma contagem contínua dos últimos 7 dias, independente do período escolhido acima.",
  "featureUsage.feature.housingListings": "Anúncios de habitação",
  "featureUsage.feature.landlords": "Senhorios",
  "featureUsage.feature.magazine": "Revista",
  "featureUsage.feature.content": "Tópicos",
  "featureUsage.feature.feed": "Feed",
  "featureUsage.feature.communities": "Comunidades",
  "featureUsage.feature.forum": "Fórum",
  "featureUsage.feature.events": "Eventos",
  "featureUsage.feature.cinema": "Cinema",
  "featureUsage.feature.companies": "Empresas",
  "featureUsage.feature.jobs": "Trabalhos",
  "featureUsage.feature.barter": "Trocas",
  "featureUsage.feature.community": "Programas comunitários",
  "featureUsage.feature.partners": "Parceiros",
  "featureUsage.feature.volunteering": "Voluntariado",
  "featureUsage.feature.connections": "Conexões",
  "featureUsage.feature.messaging": "Mensagens",
  "featureUsage.feature.listings": "Anúncios de negócios",
  "featureUsage.feature.housing": "Cooperativas de habitação",
  "featureUsage.feature.flatmateProfiles": "Perfis de colegas de casa",
  "featureUsage.feature.resources": "Recursos",
  "featureUsage.feature.culture": "Cultura",
  "featureUsage.feature.governance": "Governação",
  "featureUsage.feature.roadmap": "Roteiro",
  "featureUsage.noReachSignal.notice":
    "Não foi registado alcance para o período selecionado. Por isso, todas as funcionalidades aparecem como Silenciosa até haver alcance registado, e os estados abaixo ainda não têm significado.",
  "featureUsage.notApplicable": "Não aplicável:",
  "featureUsage.reachOnlyReason.feed":
    "O feed é uma superfície de leitura e não cria nada.",
  "featureUsage.reachOnlyReason.content":
    "Os tópicos são uma taxonomia curada sem rota de criação para membros, e as publicações de tópicos derivam de tópicos do fórum já contados na profundidade do fórum.",
  "featureUsage.reachOnlyReason.cinema":
    "Os títulos só são publicados pela equipa editorial; não há rota de criação para membros, e o histórico de visualização fica excluído pelos mesmos motivos de privacidade das mensagens.",
  "featureUsage.reachOnlyReason.generic":
    "Esta funcionalidade não tem nada que um membro possa criar.",
  "featureUsage.loadError":
    "Não foi possível carregar a utilização de funcionalidades. Tenta novamente daqui a pouco.",
  "featureUsage.empty":
    "Ainda não há funcionalidades para mostrar neste período.",

  // Scan section 9: official messages console (AdminOfficialMessagesPage).
  // `status.*` resolves dynamically from the broadcast row's status.
  "officialMessages.title": "Mensagens oficiais",
  "officialMessages.subtitle":
    "Fala como QueerPulse, na conversa oficial de cada membro. Só para admins.",
  // Só aparece quando as caixas deste membro da equipa incluem a da Equipa
  // QueerPulse, onde chegam as respostas dos membros às mensagens oficiais.
  "officialMessages.openInbox": "Abrir a caixa da equipa",
  "officialMessages.member.title": "Enviar mensagem a um membro",
  "officialMessages.member.subtitle":
    "Chega à conversa oficial da QueerPulse, fixada no topo da caixa de entrada. Não é enviada nenhuma notificação para o telemóvel.",
  "officialMessages.member.searchLabel": "Procurar um membro",
  "officialMessages.member.searchPlaceholder":
    "Pesquisa por nome ou identificador",
  "officialMessages.member.noResults":
    "Nenhum membro corresponde a essa pesquisa.",
  "officialMessages.member.change": "Mudar",
  "officialMessages.member.notActive": "Conta inativa",
  "officialMessages.member.bodyLabel": "Mensagem",
  "officialMessages.member.bodyPlaceholder": "Escreve o que queres que saibam.",
  "officialMessages.member.send": "Enviar mensagem",
  "officialMessages.member.sending": "A enviar",
  "officialMessages.member.sent": "Enviada a {name}.",
  "officialMessages.member.recipientGone":
    "A conta desse membro já não existe. Escolhe outra pessoa.",
  "officialMessages.member.sendFailed":
    "A mensagem não foi enviada. Tenta de novo daqui a pouco.",
  "officialMessages.body.count": "{used}/{max}",
  "officialMessages.broadcast.title": "Enviar a toda a gente",
  "officialMessages.broadcast.subtitle":
    "Uma mensagem para cada membro ativo, na sua conversa oficial. Guarda isto para o que toda a gente precisa de saber.",
  "officialMessages.broadcast.bodyLabel": "Mensagem para todos",
  "officialMessages.broadcast.bodyPlaceholder":
    "Janelas de manutenção, avisos de segurança, mudanças que afetam toda a comunidade.",
  "officialMessages.broadcast.review": "Rever e enviar",
  "officialMessages.broadcast.confirmTitle":
    "Enviar isto a todos os membros ativos?",
  "officialMessages.broadcast.confirmScope":
    "Cada membro ativo recebe-a na sua conversa oficial da QueerPulse. Contas suspensas ou em pausa ficam de fora. Depois de enviada, não dá para voltar atrás.",
  "officialMessages.broadcast.confirm": "Enviar a todos",
  "officialMessages.broadcast.cancel": "Continuar a editar",
  "officialMessages.broadcast.accepted":
    "Mensagem a caminho. Vês o progresso abaixo.",
  "officialMessages.broadcast.keyReused":
    "Este rascunho mudou depois de ser enviado. Envia de novo e sai como uma nova mensagem.",
  "officialMessages.broadcast.failed":
    "A mensagem não seguiu. Tenta de novo: nunca chega duas vezes à mesma pessoa.",
  "officialMessages.history.title": "Histórico de envios",
  "officialMessages.history.empty": "Ainda não há envios.",
  "officialMessages.history.loadFailed":
    "O histórico não carregou. Atualiza para tentar de novo.",
  "officialMessages.history.progress": "{delivered} de {total} entregues",
  "officialMessages.history.sentBy": "Enviado por {name}",
  "officialMessages.history.sentByErased": "Enviado por um antigo admin",
  "officialMessages.status.pending": "Na fila",
  "officialMessages.status.sending": "A enviar",
  "officialMessages.status.completed": "Entregue",
  "officialMessages.status.failed": "Interrompido",
  "officialMessages.header.title": "Mensagens <em>oficiais</em>",

  // Criador de packs de stickers (AdminStickerPacksPage, src/features/admin/stickerBuilder/)
  "stickerPacks.title": "<em>Packs</em> de stickers",
  "stickerPacks.sub":
    "Cria stickers a partir de um modelo e publica o pack quando estiver pronto.",

  "stickerPacks.rail.heading": "Packs",
  "stickerPacks.rail.newCta": "Novo pack",
  "stickerPacks.rail.newSlug": "Slug",

  "stickerPacks.status.draft": "Rascunho",
  "stickerPacks.status.published": "Publicado",
  "stickerPacks.status.archived": "Arquivado",

  "stickerPacks.controls.flagsLegend": "Bandeiras",
  "stickerPacks.controls.selectAll": "Selecionar tudo",
  "stickerPacks.controls.clear": "Limpar",
  "stickerPacks.controls.frameColor": "Cor da moldura",
  "stickerPacks.controls.cornerArrows": "Setas nos cantos",

  "stickerPacks.publish.stickerLabel": "{flag} reverse",

  "stickerPacks.detail.publishBlocked":
    "Adiciona pelo menos um sticker primeiro",

  "stickerPacks.toast.packCreated": "Pack criado",

  "stickerPacks.errors.create": "Não foi possível criar o pack",
  "stickerPacks.errors.updateStatus": "Não foi possível atualizar o pack",
  "stickerPacks.errors.setCover": "Não foi possível definir a capa",
  "stickerPacks.errors.deleteSticker": "Não foi possível remover o sticker",
  "stickerPacks.errors.lastStickerInPublishedPack":
    "Um pack publicado precisa de pelo menos um sticker. Despublica ou arquiva o pack primeiro, ou adiciona outro sticker.",
  "stickerPacks.publish.retrying": "A tentar de novo…",
  "stickerPacks.contents.hintTouch":
    "Usa o menu de um sticker para o mudar de lugar. Os membros veem os stickers por esta ordem.",
  "stickerPacks.page.error.retry": "Tentar de novo",
  "stickerPacks.page.error.retrying": "A tentar de novo…",
  "stickerPacks.publish.mode.legendShort": "{count} já no pack",
  "stickerPacks.publish.failures.show": "Ver o que falhou",
  "stickerPacks.publish.failures.hide": "Esconder o que falhou",
  "stickerPacks.publish.running.addToPack":
    "A adicionar {current} de {total} a {pack}",
  "stickerPacks.publish.running.updateInPack":
    "A atualizar {current} de {total} em {pack}",
  "stickerPacks.publish.goToPack": "Ir para {pack}",
  "stickerPacks.controls.templateDefaults": "Valores do modelo",
  "stickerPacks.header.menu.runLocked":
    "Espera que os stickers acabem de ser guardados antes de arquivares ou apagares este pack.",
  "stickerPacks.flags.keyboardHint":
    "Usa as setas para te moveres entre as bandeiras. Carrega em Espaço para incluíres ou tirares uma bandeira, e em Enter para a pré-visualizares sem mudares o que publicas.",
  "stickerPacks.rail.stickerCount_one": "{count} sticker",
  "stickerPacks.rail.stickerCount_other": "{count} stickers",
  "stickerPacks.rail.emptyDescription": "Ainda não há packs.",
  "stickerPacks.newPack.title": "Novo pack",
  "stickerPacks.newPack.sub":
    "Começa como rascunho. Os membros só o veem quando o publicares.",
  "stickerPacks.newPack.namePlaceholder": "ex.: Bandeiras do orgulho",
  "stickerPacks.newPack.nameRequired": "Dá um nome ao pack",
  "stickerPacks.newPack.slugAuto": "A partir do nome em inglês",
  "stickerPacks.newPack.slugHint":
    "Palavras em minúsculas ligadas por hífenes. Usado nos links.",
  "stickerPacks.newPack.slugInvalid":
    "Usa letras minúsculas e números ligados por hífenes simples, de 2 a 64 caracteres",
  "stickerPacks.newPack.slugTaken": "Esse slug já é usado por outro pack",
  "stickerPacks.newPack.slugRequired": "Escreve um slug para este pack",
  "stickerPacks.newPack.submit": "Criar pack",
  "stickerPacks.newPack.creating": "A criar…",
  "stickerPacks.newPack.namePt": "Nome em português",
  "stickerPacks.newPack.namePtHelper":
    "Opcional. Se o deixares vazio, quem lê em português vê o nome em inglês.",
  "stickerPacks.newPack.nameEn": "Nome em inglês",
  "stickerPacks.header.stickerCount_one": "{count} sticker",
  "stickerPacks.header.stickerCount_other": "{count} stickers",
  "stickerPacks.header.explainer.draft":
    "Os membros ainda não veem este pack. Publica-o quando estiver pronto.",
  "stickerPacks.header.explainer.published":
    "Ativo. Todos os membros podem enviar estes stickers.",
  "stickerPacks.header.explainer.archived":
    "Retirado. Os membros já não o podem escolher; os stickers enviados ficam nas conversas.",
  "stickerPacks.header.renameLabel": "Mudar o nome de {name}",
  "stickerPacks.header.nameInputLabel": "Nome do pack",
  "stickerPacks.header.renameHint": "Enter para guardar, Esc para cancelar",
  "stickerPacks.header.namePtValue": "Em português: {namePt}",
  "stickerPacks.header.namePtEmpty": "Adicionar nome em português",
  "stickerPacks.header.namePtLabel": "Nome do pack em português",
  "stickerPacks.header.namePtHint":
    "Enter para guardar, Esc para cancelar. Deixa vazio para usar o nome em inglês.",
  "stickerPacks.header.action.publish": "Publicar pack",
  "stickerPacks.header.action.unpublish": "Despublicar",
  "stickerPacks.header.action.restore": "Repor como rascunho",
  "stickerPacks.header.publishConfirm.title": "Publicar {name}?",
  "stickerPacks.header.publishConfirm.body_one":
    "O sticker aparece logo no seletor de stickers de todos os membros.",
  "stickerPacks.header.publishConfirm.body_other":
    "Os {count} stickers aparecem logo no seletor de stickers de todos os membros.",
  "stickerPacks.header.unpublishConfirm.title": "Despublicar {name}?",
  "stickerPacks.header.unpublishConfirm.body":
    "Sai do seletor de stickers de todos os membros e volta a rascunho. Os stickers já enviados ficam nas conversas, e podes voltar a publicá-lo quando quiseres.",
  "stickerPacks.header.restoreConfirm.title": "Repor {name} como rascunho?",
  "stickerPacks.header.restoreConfirm.body":
    "Continua escondido dos membros até o voltares a publicar. Entretanto, podes adicionar, editar e reordenar os stickers.",
  "stickerPacks.header.menu.triggerLabel": "Mais ações para {name}",
  "stickerPacks.header.menu.archive": "Arquivar pack",
  "stickerPacks.header.menu.delete": "Apagar pack",
  "stickerPacks.header.archiveConfirm.title": "Arquivar {name}?",
  "stickerPacks.header.archiveConfirm.body":
    "Os membros deixam de o poder escolher. Os stickers já enviados ficam nas conversas, e podes repô-lo como rascunho mais tarde.",
  "stickerPacks.header.deleteConfirm.title": "Apagar {name}?",
  "stickerPacks.header.deleteConfirm.body_one":
    "O pack e o seu {count} sticker são apagados para sempre. Não dá para desfazer.",
  "stickerPacks.header.deleteConfirm.body_other":
    "O pack e os seus {count} stickers são apagados para sempre. Não dá para desfazer.",
  "stickerPacks.header.deleteConfirm.bodyEmpty":
    "O pack é apagado para sempre. Não dá para desfazer.",
  "stickerPacks.header.namePtEditSuffix": "Editar",
  "stickerPacks.contents.hint":
    "Arrasta para reordenar. Os membros veem os stickers por esta ordem.",
  "stickerPacks.contents.savingOrder": "A guardar a nova ordem…",
  "stickerPacks.contents.addCta": "Adicionar stickers",
  "stickerPacks.contents.noCover":
    "Este pack ainda não tem capa. Escolhe uma no menu de um sticker.",
  "stickerPacks.contents.listLabel": "Stickers em {name}",
  "stickerPacks.contents.coverBadge": "Capa",
  "stickerPacks.contents.moved":
    "{label} passou para a posição {position} de {total}",
  "stickerPacks.contents.emptyTitle": "Ainda não há stickers neste pack",
  "stickerPacks.contents.emptyBody":
    "Gera-os a partir do modelo no separador Adicionar stickers.",
  "stickerPacks.contents.menu.trigger": "Ações para {label}",
  "stickerPacks.contents.menu.setCover": "Definir como capa",
  "stickerPacks.contents.menu.edit": "Editar nome e palavras-chave",
  "stickerPacks.contents.menu.moveEarlier": "Mover para antes",
  "stickerPacks.contents.menu.moveLater": "Mover para depois",
  "stickerPacks.contents.menu.remove": "Remover",
  "stickerPacks.contents.remove.title": "Remover {label}?",
  "stickerPacks.contents.remove.body":
    "Os membros que já o enviaram continuam a tê-lo nas conversas.",
  "stickerPacks.contents.remove.coverNote":
    "É a capa deste pack, por isso o pack fica sem capa até escolheres outra.",
  "stickerPacks.contents.remove.confirm": "Remover",
  "stickerPacks.editSticker.title": "Editar sticker",
  "stickerPacks.editSticker.label": "Nome",
  "stickerPacks.editSticker.labelEn": "Nome em inglês",
  "stickerPacks.editSticker.labelPt": "Nome em português",
  "stickerPacks.editSticker.labelPtHelper":
    "Opcional. Se o deixares vazio, quem lê em português vê o nome em inglês.",
  "stickerPacks.editSticker.keywords.en": "Palavras-chave em inglês",
  "stickerPacks.editSticker.keywords.pt": "Palavras-chave em português",
  "stickerPacks.editSticker.keywordsHelper":
    "Separa-as com vírgulas. A pesquisa encontra estas palavras. Até 24, cada uma com até 40 caracteres.",
  "stickerPacks.editSticker.errors.labelRequired": "Dá um nome ao sticker",
  "stickerPacks.editSticker.errors.labelTooLong":
    "Mantém o nome com 80 caracteres ou menos",
  "stickerPacks.editSticker.errors.keywordTooLong":
    "Encurta estas para 40 caracteres ou menos: {keywords}",
  "stickerPacks.editSticker.errors.tooManyKeywords":
    "Fica-te pelas 24 palavras-chave. Esta lista tem {total}.",
  "stickerPacks.editSticker.save": "Guardar alterações",
  "stickerPacks.editSticker.saving": "A guardar…",
  "stickerPacks.controls.heading": "Estilo",
  "stickerPacks.controls.templateName": "Uno reverse",
  "stickerPacks.controls.templateDescription":
    "Sticker de carta reverse nas cores de cada bandeira",
  "stickerPacks.controls.usePackStyle": "Usar o estilo deste pack",
  "stickerPacks.controls.packStyleApplied": "Igual ao estilo deste pack",
  "stickerPacks.controls.sectionCard": "Carta",
  "stickerPacks.controls.sectionOval": "Oval",
  "stickerPacks.controls.sectionArrows": "Setas",
  "stickerPacks.controls.borderWidth": "Largura da borda",
  "stickerPacks.controls.ovalAngle": "Ângulo do oval",
  "stickerPacks.controls.ovalLine": "Linha do oval",
  "stickerPacks.controls.arrowSize": "Tamanho das setas",
  "stickerPacks.controls.resetField": "Repor {field}",
  "stickerPacks.controls.exactValue": "{field}, valor exato",
  "stickerPacks.color.hexLabel": "{field}, código hex",
  "stickerPacks.color.hexInvalid": "Usa um código hex como #f6f2e8 ou #fff.",
  "stickerPacks.color.presetsLabel": "Cores predefinidas",
  "stickerPacks.color.preset.cream": "Creme",
  "stickerPacks.color.preset.white": "Branco",
  "stickerPacks.color.preset.ink": "Preto",
  "stickerPacks.color.preset.coral": "Coral",
  "stickerPacks.color.fadesLight_one":
    "Esta cor confunde-se com as riscas claras da bandeira {flags}. O oval pode ficar difícil de ver.",
  "stickerPacks.color.fadesLight_other":
    "Esta cor confunde-se com as riscas claras das bandeiras {flags}. O oval pode ficar difícil de ver.",
  "stickerPacks.color.fadesDark_one":
    "Esta cor confunde-se com as riscas escuras da bandeira {flags}. O oval pode ficar difícil de ver.",
  "stickerPacks.color.fadesDark_other":
    "Esta cor confunde-se com as riscas escuras das bandeiras {flags}. O oval pode ficar difícil de ver.",
  "stickerPacks.color.fadesMid_one":
    "Esta cor é demasiado parecida com algumas riscas da bandeira {flags}. O oval pode ficar difícil de ver.",
  "stickerPacks.color.fadesMid_other":
    "Esta cor é demasiado parecida com algumas riscas das bandeiras {flags}. O oval pode ficar difícil de ver.",
  "stickerPacks.color.moreFlags_one": "mais {count}",
  "stickerPacks.color.moreFlags_other": "mais {count}",
  "stickerPacks.flags.heading": "Bandeiras",
  "stickerPacks.flags.selectedCount_one": "{count} de {total} selecionada",
  "stickerPacks.flags.selectedCount_other": "{count} de {total} selecionadas",
  "stickerPacks.flags.selectMissing": "Selecionar só as que faltam",
  "stickerPacks.flags.hint":
    "Todas as bandeiras começam incluídas. Seleciona uma para a tirares ou voltares a pôr, e a pré-visualização mostra a última que selecionaste.",
  "stickerPacks.flags.badge.new": "Novo",
  "stickerPacks.flags.badge.inPack": "No pack",
  "stickerPacks.flags.badge.willReplace": "Vai substituir",
  "stickerPacks.flags.run.queued": "{flag}: em espera",
  "stickerPacks.flags.run.running": "{flag}: a adicionar",
  "stickerPacks.flags.run.done": "{flag}: adicionado",
  "stickerPacks.flags.run.failed": "{flag}: falhou",
  "stickerPacks.flags.run.cancelled": "{flag}: cancelado",
  "stickerPacks.preview.heading": "Pré-visualização",
  "stickerPacks.preview.noFlagTitle": "Nenhuma bandeira escolhida",
  "stickerPacks.preview.pickFlag":
    "Escolhe uma bandeira para a pré-visualizares",
  "stickerPacks.preview.backdropLabel": "Fundo da pré-visualização",
  "stickerPacks.preview.backdrop.light": "Claro",
  "stickerPacks.preview.backdrop.dark": "Escuro",
  "stickerPacks.preview.backdrop.checker": "Transparente",
  "stickerPacks.preview.inChat": "Numa conversa",
  "stickerPacks.preview.chatBubble": "És a pessoa mais dramática que conheço",
  "stickerPacks.preview.download": "Descarregar PNG",
  "stickerPacks.preview.downloadError":
    "Não foi possível criar o PNG. Tenta de novo",
  "stickerPacks.publish.regionLabel": "Adicionar ao pack",
  "stickerPacks.publish.cta.idle": "Adicionar stickers",
  "stickerPacks.publish.cta.add_one": "Adicionar {count} sticker a {pack}",
  "stickerPacks.publish.cta.add_other": "Adicionar {count} stickers a {pack}",
  "stickerPacks.publish.cta.update_one": "Atualizar {count} sticker em {pack}",
  "stickerPacks.publish.cta.update_other":
    "Atualizar {count} stickers em {pack}",
  "stickerPacks.publish.cta.addAndUpdate":
    "Adicionar {added} e atualizar {replaced} em {pack}",
  "stickerPacks.publish.statusHelper.draft":
    "Os membros veem-nos depois de publicares o pack.",
  "stickerPacks.publish.statusHelper.published":
    "Ficam logo disponíveis para os membros.",
  "stickerPacks.publish.statusHelper.archived":
    "Este pack está arquivado. Os membros não os vão ver.",
  "stickerPacks.publish.blocked.noPack":
    "Escolhe um pack ou cria um para lhe adicionares stickers.",
  "stickerPacks.publish.blocked.noFlags":
    "Escolhe pelo menos uma bandeira para adicionar.",
  "stickerPacks.publish.blocked.allSkipped":
    "Todas as bandeiras escolhidas já estão neste pack. Escolhe Substituir as existentes para atualizar a arte.",
  "stickerPacks.publish.mode.legend_one":
    "{count} bandeira escolhida já está neste pack",
  "stickerPacks.publish.mode.legend_other":
    "{count} bandeiras escolhidas já estão neste pack",
  "stickerPacks.publish.mode.addMissing": "Adicionar só as que faltam",
  "stickerPacks.publish.mode.replace": "Substituir as existentes",
  "stickerPacks.publish.running.add": "A adicionar {current} de {total}",
  "stickerPacks.publish.running.update": "A atualizar {current} de {total}",
  "stickerPacks.publish.progressLabel": "Progresso",
  "stickerPacks.publish.cancel": "Cancelar",
  "stickerPacks.publish.stopping": "A parar depois deste",
  "stickerPacks.publish.stopped": "Paraste depois de {done} de {total}.",
  "stickerPacks.publish.result.added_one":
    "{count} sticker adicionado a {pack}",
  "stickerPacks.publish.result.added_other":
    "{count} stickers adicionados a {pack}",
  "stickerPacks.publish.result.updated_one":
    "{count} sticker atualizado em {pack}",
  "stickerPacks.publish.result.updated_other":
    "{count} stickers atualizados em {pack}",
  "stickerPacks.publish.result.addedAndUpdated":
    "Adicionaste {added} e atualizaste {replaced} em {pack}",
  "stickerPacks.publish.result.none": "Nada mudou em {pack}",
  "stickerPacks.publish.failures.title_one": "{count} sticker não entrou",
  "stickerPacks.publish.failures.title_other": "{count} stickers não entraram",
  "stickerPacks.publish.failureReason.conflict": "Já está neste pack",
  "stickerPacks.publish.failureReason.rate-limit":
    "Demasiados envios de uma vez. Espera um minuto e tenta de novo",
  "stickerPacks.publish.failureReason.upload": "A imagem não foi enviada",
  "stickerPacks.publish.failureReason.unknown": "Algo correu mal",
  "stickerPacks.publish.viewPack": "Ver pack",
  "stickerPacks.publish.publishPackNow": "Publicar o pack agora",
  "stickerPacks.publish.retryFailed": "Tentar de novo ({count})",
  "stickerPacks.publish.dismiss": "Fechar",
  "stickerPacks.review.title": "Revê antes de adicionar",
  "stickerPacks.review.adding_one": "Adicionar {count} novo",
  "stickerPacks.review.adding_other": "Adicionar {count} novos",
  "stickerPacks.review.replacing_one": "Substituir {count}",
  "stickerPacks.review.replacing_other": "Substituir {count}",
  "stickerPacks.review.replacingNote_one":
    "(a ordem, o nome e a capa mantêm-se)",
  "stickerPacks.review.replacingNote_other":
    "(a ordem, os nomes e a capa mantêm-se)",
  "stickerPacks.review.skipping_one": "Ignorar {count} que já está no pack",
  "stickerPacks.review.skipping_other": "Ignorar {count} que já estão no pack",
  "stickerPacks.review.target": "Para {pack} ({status})",
  "stickerPacks.review.replacingTag": "(a substituir)",
  "stickerPacks.page.empty.title": "Cria o teu primeiro pack",
  "stickerPacks.page.empty.body":
    "Um pack junta stickers que os membros podem enviar no chat. Começa como rascunho, por isso os membros só o veem quando o publicares.",
  "stickerPacks.page.demo.title": "O criador funciona no modo ao vivo",
  "stickerPacks.page.demo.body":
    "Os packs e os stickers são guardados através da API ao vivo, por isso muda para o modo ao vivo para os criares.",
  "stickerPacks.page.error.title": "Os packs não carregaram",
  "stickerPacks.page.error.body": "Verifica a ligação e tenta de novo.",
  "stickerPacks.tabs.label": "Trabalhar em {name}",
  "stickerPacks.tabs.add": "Adicionar stickers",
  "stickerPacks.tabs.contents": "Neste pack",
  "stickerPacks.toast.renamed": "Nome alterado para {name}",
  "stickerPacks.toast.renamedPt": "Nome em português guardado",
  "stickerPacks.toast.status.published": "{name} está publicado",
  "stickerPacks.toast.status.draft": "{name} voltou a ser rascunho",
  "stickerPacks.toast.status.archived": "{name} foi arquivado",
  "stickerPacks.toast.packDeleted": "{name} apagado",
  "stickerPacks.toast.stickerRemoved": "{label} removido",
  "stickerPacks.toast.stickerUpdated": "{label} guardado",
  "stickerPacks.errors.rename": "Não foi possível mudar o nome do pack",
  "stickerPacks.errors.deletePack": "Não foi possível apagar o pack",
  "stickerPacks.errors.reorder": "Não foi possível guardar a nova ordem",
  "stickerPacks.errors.updateSticker": "Não foi possível guardar o sticker",
  "stickerPacks.grid.itemsLegend": "Stickers",
  "stickerPacks.grid.hint":
    "Todos os stickers começam incluídos nesta publicação. Carrega num sticker para o pré-visualizares, e usa o visto no canto para o tirares ou voltares a pôr.",
  "stickerPacks.grid.keyboardHint":
    "Usa as setas para te moveres entre os stickers. Carrega em Espaço para incluíres ou tirares um sticker, e em Enter para o pré-visualizares sem mudares o que publicas.",
  "stickerPacks.preview.noItemTitle": "Nenhum item escolhido",
  "stickerPacks.preview.pickItem": "Escolhe um item para o pré-visualizares",
  "stickerPacks.controls.itemsLegend": "Stickers",
  "stickerPacks.publish.blocked.noItems":
    "Escolhe pelo menos um sticker para adicionar.",
  "stickerPacks.publish.blocked.allSkippedItems":
    "Todos os stickers escolhidos já estão neste pack. Escolhe Substituir para atualizar a arte.",
  "stickerPacks.publish.mode.itemsLegend_one":
    "{count} sticker escolhido já está neste pack",
  "stickerPacks.publish.mode.itemsLegend_other":
    "{count} stickers escolhidos já estão neste pack",
  "stickerPacks.templates.label": "Modelo",
  "stickerPacks.templates.lockedNote":
    "Modelo: {template}. Cada pack fica com um só modelo.",
  "stickerPacks.templates.unoReverse.name": "Uno reverse",
  "stickerPacks.templates.unoReverse.description":
    "Sticker de carta reverse nas cores de cada bandeira",
  "stickerPacks.templates.blip.name": "Blip",
  "stickerPacks.templates.blip.description":
    "A nossa pequena mascote em {count} estados de espírito",
  "stickerPacks.templates.tea.name": "Chá, indiretas e brilho",
  "stickerPacks.templates.tea.description":
    "Stickers de calão queer: conta tudo, mãe, arrasou",
  "stickerPacks.blip.sectionBody": "Corpo",
  "stickerPacks.blip.fillLegend": "Preenchimento",
  "stickerPacks.blip.fillColor": "Cor",
  "stickerPacks.blip.fillFlag": "Bandeira",
  "stickerPacks.blip.bodyColor": "Cor",
  "stickerPacks.blip.bodyFlag": "Bandeira",
  "stickerPacks.blip.faceContrastWarning":
    "A cara do Blip fica difícil de ler nesta cor. Escolhe um corpo mais claro.",
  "stickerPacks.tea.sectionAccent": "Destaque",
  "stickerPacks.tea.accentColor": "Cor de destaque",
  "stickerPacks.dieCut.section": "Acabamento",
  "stickerPacks.dieCut.label": "Contorno branco recortado",
  "stickerPacks.publish.mode.addMissingShort": "Só as que faltam",
  "stickerPacks.publish.mode.replaceShort": "Substituir",
  "stickerPacks.publish.blocked.showReason":
    "Porque é que não posso adicionar stickers?",

  // ── Espaços do diretório escritos pela equipa (`/admin/listings/new`) ─────
  // A equipa escreve sobre um espaço que ainda não se juntou à QueerPulse. O
  // espaço não pertence a ninguém até um membro aceitar, por isso tudo o que
  // diz respeito a quem o gere fica por preencher até essa pessoa concordar.
  "listingNew.title": "Adicionar um espaço",
  "listingNew.sub":
    "Escreve sobre um espaço que ainda não se juntou. Podes passá-lo a quem o gere quando quiseres.",
  // Uma etiqueta simples só para a migalha, porque `adminListings.title` traz
  // marcação `<em>` para o título da própria fila.
  "listingNew.queueBreadcrumb": "Espaços",
  "listingNew.fields.aria": "Definições de administração deste espaço",
  "listingNew.publishState.label": "Como é que isto deve sair?",
  "listingNew.publishState.hint":
    "Podes mudar isto mais tarde, na fila de espaços.",
  "listingNew.publishState.review.title": "Enviar para revisão",
  "listingNew.publishState.review.desc":
    "Entra na fila de moderação e espera por um segundo par de olhos.",
  "listingNew.publishState.live.title": "Publicar já",
  "listingNew.publishState.live.desc":
    "Aparece no diretório assim que enviares.",
  "listingNew.owner.label": "Oferecer a alguém",
  "listingNew.owner.hint":
    "Opcional. A pessoa fica com o espaço em nome dela depois de aceitar, e tudo o que diz respeito a quem o gere fica para ela preencher.",
  "listingNew.owner.memberLabel": "Pessoa",
  "listingNew.owner.memberSearchAria":
    "Procura a pessoa a quem queres oferecer este espaço",
  "listingNew.owner.slugHelper":
    "Deixa vazio para o espaço ficar com a equipa por agora.",
  "listingNew.owner.noteLabel": "Mensagem para a pessoa",
  "listingNew.owner.noteHelper":
    "A pessoa lê isto com a oferta. Uma oferta que ninguém pediu cai melhor com algum contexto.",
  // Título do SuccessPanel; o nome do espaço vai como `em` coral, por isso o
  // cabeçalho lê-se "Adicionado <nome>".
  "listingNew.success.title": "Adicionado",
  "listingNew.success.body":
    "Referência {ref}. Nada sobre quem gere o espaço foi preenchido, porque isso pertence a quem ficar com ele.",
  "listingNew.success.step.review": "Está à espera na fila de moderação.",
  "listingNew.success.step.live": "Já está a aparecer no diretório.",
  "listingNew.success.closeCta": "Voltar à fila de espaços",
  "listingNew.success.viewLiveCta": "Ver no diretório",
  "listingNew.success.addAnotherCta": "Adicionar outro espaço",
  "listingNew.fromDraft.noteAria": "Sobre este rascunho",
  "listingNew.fromDraft.title": "A terminar o rascunho de {name}",
  "listingNew.fromDraft.titleNoOwner":
    "A terminar o rascunho de uma pessoa que entretanto saiu",
  "listingNew.fromDraft.body":
    "Os dados do negócio já estão preenchidos. As respostas pessoais não são copiadas: quem a pessoa é, os consentimentos, o compromisso e qualquer indicação de espaço queer-owned. Isto sai como um espaço da equipa, oferecido de volta à pessoa, que acrescenta essas respostas quando aceitar. O rascunho dela fica como estava, por isso, se também o terminar, aparecem os dois na fila.",
  "listingNew.fromDraft.offerNote":
    "Olá, {firstName}! Pegámos onde deixaste {name} e terminámos o registo. Dá uma vista de olhos e, se estiver certo, aceita-o para acrescentares os teus dados. Fica com a equipa até aceitares.",
  "listingNew.fromDraft.offerNoteUntitled":
    "Olá, {firstName}! Pegámos no espaço que começaste a registar e terminámo-lo. Dá uma vista de olhos e, se estiver certo, aceita-o para acrescentares os teus dados. Fica com a equipa até aceitares.",
  "listingNew.fromDraft.gone.title": "Este rascunho já não está aqui",
  "listingNew.fromDraft.gone.body":
    "A pessoa pode tê-lo enviado ou deitado fora desde que a lista carregou.",
  "listingNew.fromDraft.gone.backCta": "Voltar aos espaços",
  "listingNew.fromDraft.loadError.title": "Este rascunho não carregou",
  "listingNew.fromDraft.loadError.body":
    "Verifica a ligação e tenta outra vez.",
  "listingNew.header.title": "Adicionar um <em>espaço</em>",

  // ── Edição pela administração de um espaço ao cuidado da plataforma
  // (`/admin/listings/:ref/edit`) ────────────────────────────────────────────
  // Um espaço que ainda não é de ninguém, editado pela equipa em nome da
  // QueerPulse. Se entretanto ganhou um proprietário, a página mostra o
  // estado hasOwner em vez do editor.
  "listingEdit.title": "Editar espaço",
  "listingEdit.sub":
    "A QueerPulse cuida deste espaço até alguém o assumir. Num espaço publicado, as tuas alterações aparecem no diretório assim que gravares.",
  "listingEdit.queueBreadcrumb": "Espaços",
  "listingEdit.submitCta": "Guardar alterações",
  "listingEdit.publishCta": "Guardar e publicar",
  "listingEdit.editingRef": "A editar {ref}",
  "listingEdit.previewFoot.live":
    "As tuas alterações aparecem no diretório assim que guardares.",
  "listingEdit.previewFoot.unpublished":
    "Este espaço ainda não está publicado. Ao guardar, continua na fila de revisão.",
  "listingEdit.hasOwner.title": "Este espaço já tem proprietário",
  "listingEdit.hasOwner.body":
    "Alguém assumiu este espaço, por isso passa a ser essa pessoa a editá-lo. Para mudar alguma coisa, sugere uma edição na página dele no diretório.",
  "listingEdit.hasOwner.backCta": "Voltar aos espaços",
  "listingEdit.hasOwner.viewCta": "Ver no diretório",
  "listingEdit.loadError.title": "Este espaço não carregou",
  "listingEdit.loadError.body": "Verifica a ligação e tenta outra vez.",
  "listingEdit.notFound.title": "Não encontrámos este espaço",
  "listingEdit.notFound.body":
    "Pode ter sido removido. Volta à fila para escolher outro.",
  "listingEdit.success.title": "Guardado",
  "listingEdit.success.body": "As tuas alterações a {ref} estão guardadas.",
  "listingEdit.success.publishedTitle": "Guardado e publicado",
  "listingEdit.success.publishedBody":
    "As tuas alterações a {ref} já estão no diretório.",
  "listingEdit.success.closeCta": "Voltar à fila de espaços",
  // O aviso de uma gravação que falhou sem apontar um campo, quando o
  // servidor não deu motivo. Cada um diz o que a própria falha revela.
  "listingEdit.saveError.network":
    "As tuas alterações não chegaram ao servidor. Verifica a ligação e guarda outra vez.",
  "listingEdit.saveError.notFound":
    "Este espaço foi removido enquanto o editavas, por isso já não há onde guardar.",
  "listingEdit.saveError.forbidden":
    "Só administradores podem editar espaços a cargo da QueerPulse, e a tua conta não tem essa função.",
  "listingEdit.saveError.server":
    "O servidor teve um problema ao guardar este espaço. As tuas alterações continuam na página, por isso podes guardar outra vez daqui a pouco.",
  "listingEdit.saveError.refused":
    "O servidor recusou esta gravação sem dizer porquê. As tuas alterações continuam na página.",

  // ── Seletor de membros da administração (AdminMemberPickerField) ─────────
  // A pesquisa que um formulário da administração usa para escolher uma
  // pessoa pelo nome; a escolha fica num chip que se pode limpar.
  "memberPicker.placeholder": "Procura pelo nome",
  "memberPicker.emptyHint": "Escreve pelo menos duas letras do nome.",
  "memberPicker.searchError":
    "A pesquisa de membros não está a responder agora. Tenta daqui a pouco.",
  "memberPicker.clearAria": "Tirar {name} e escolher outra pessoa",

  // ── Painel de delegação de um espaço ──────────────────────────────────────
  // Quem trata de um espaço escrito pela equipa: quem é proprietário, a
  // oferta de propriedade à espera de resposta, e as pessoas com lugar para
  // ajudar. Um espaço tem uma oferta em aberto de cada vez e cinco lugares.
  "listingDelegation.heading": "Delegação",
  "listingDelegation.intro":
    "Quem trata deste espaço: quem é proprietário, qualquer oferta de propriedade em aberto, e as pessoas com lugar para ajudar.",
  "listingDelegation.unknownMember": "Alguém que entretanto saiu",
  "listingDelegation.unknownMemberError":
    "Essa pessoa já não está ativa, por isso isto não pode ir para ela. Escolhe outra pessoa.",
  "listingDelegation.loadError.title": "O painel de delegação não carregou",
  "listingDelegation.loadError.body":
    "A oferta em aberto e a lista de cogestores faltam as duas nesta vista. Tenta outra vez.",

  "listingDelegation.owner.heading": "Proprietário",
  "listingDelegation.owner.ownedBy": "Pertence a @{slug}",
  "listingDelegation.owner.heldByPlatform": "Ao cuidado da QueerPulse.",
  "listingDelegation.owner.heldByPlatformDetail":
    "Ainda ninguém é dono deste espaço. Podes editá-lo, oferecê-lo a um membro ou aprovar uma reivindicação.",
  "listingDelegation.owner.suggestedBy": "Sugerido por @{slug}",

  "listingDelegation.offer.heading": "Oferta de propriedade",
  "listingDelegation.offer.ownedNotice":
    "Este espaço já tem proprietário, por isso não há nada para oferecer. Uma oferta de propriedade vai para um espaço que a casa ainda tem.",
  "listingDelegation.offer.none":
    "Não há nenhuma oferta de propriedade em aberto neste espaço.",
  "listingDelegation.offer.offeredTo": "Oferecida a {name}",
  "listingDelegation.offer.sentOn": "Enviada a {date}",
  "listingDelegation.offer.awaitingReply": "à espera da resposta",
  "listingDelegation.offer.oneAtATime":
    "Um espaço tem uma oferta em aberto de cada vez. Para o oferecer a outra pessoa, retira esta primeiro.",
  "listingDelegation.offer.memberLabel": "Oferecer a",
  "listingDelegation.offer.memberSearchAria":
    "Procura a pessoa a quem queres oferecer este espaço",
  "listingDelegation.offer.noteLabel": "Um recado para a pessoa (opcional)",
  "listingDelegation.offer.notePlaceholder":
    "Diz porque lhe estás a oferecer este espaço.",
  "listingDelegation.offer.sendCta": "Oferecer propriedade",
  "listingDelegation.offer.sendingCta": "A enviar…",
  "listingDelegation.offer.revokeCta": "Retirar oferta",
  "listingDelegation.offer.revokeConfirmTitle": "Retirar a oferta a {name}?",
  "listingDelegation.offer.revokeConfirmBody":
    "A pessoa perde a oferta de imediato. Depois de retirada, podes oferecer este espaço a outra pessoa.",
  "listingDelegation.offer.revokeConfirmCta": "Retirar",
  "listingDelegation.offer.sentToast": "Propriedade oferecida a {name}.",
  "listingDelegation.offer.revokedToast":
    "A oferta de propriedade foi retirada.",
  "listingDelegation.offer.conflictError":
    "Este espaço já tem proprietário, ou já tem uma oferta em aberto. Reabre a gaveta para veres como está.",
  "listingDelegation.offer.failedError":
    "A oferta não passou. Tenta daqui a pouco.",
  "listingDelegation.offer.revokeFailedError":
    "A oferta continua em aberto. Tenta retirá-la outra vez daqui a pouco.",
  "listingDelegation.offer.revokeGoneError":
    "Essa oferta já não está em aberto. Alguém respondeu, ou outra pessoa da equipa retirou-a. O painel foi atualizado.",

  "listingDelegation.roster.heading": "Cogestores",
  "listingDelegation.roster.seats": "{used} de {cap} lugares ocupados",
  "listingDelegation.roster.empty": "Ainda ninguém tem lugar neste espaço.",
  // Descreve o convite, e nunca a pessoa: um adjetivo com género aplicado
  // a um membro assume algo sobre ele. Os irmãos deste bloco ("A gerir",
  // "Recusou", "Saiu") já são neutros.
  "listingDelegation.roster.status.invited": "Convite enviado",
  "listingDelegation.roster.status.active": "A gerir",
  "listingDelegation.roster.status.declined": "Recusou",
  "listingDelegation.roster.status.revoked": "Lugar retirado",
  "listingDelegation.roster.status.left": "Saiu",
  "listingDelegation.roster.invitedOn":
    "Convite enviado a {date}, ainda a decidir",
  "listingDelegation.roster.acceptedOn": "A editar desde {date}",
  "listingDelegation.roster.endedOn": "Lugar terminado a {date}",
  "listingDelegation.roster.staffSeatNotice":
    "Enquanto este espaço não tiver proprietário, um lugar que abras agora mantém-se na passagem para quem ficar com ele.",
  "listingDelegation.roster.ownerSeatNotice":
    "Um lugar aberto num espaço que já tem proprietário sai quando essa pessoa sai.",
  "listingDelegation.roster.seatsFullNotice":
    "Todos os lugares deste espaço estão ocupados. Liberta um antes de convidares mais alguém.",
  "listingDelegation.roster.inviteMemberLabel": "Convidar alguém para cogerir",
  "listingDelegation.roster.inviteSearchAria":
    "Procura a pessoa que queres convidar para cogerir",
  "listingDelegation.roster.inviteCta": "Enviar convite",
  "listingDelegation.roster.invitingCta": "A enviar…",
  "listingDelegation.roster.invitedToast": "Convite enviado a {name}.",
  "listingDelegation.roster.removeCta": "Retirar lugar",
  "listingDelegation.roster.cancelInviteCta": "Cancelar convite",
  "listingDelegation.roster.removeConfirmTitle": "Retirar {name} deste espaço?",
  "listingDelegation.roster.removeConfirmBody":
    "A pessoa perde o editor de imediato. Podes convidá-la outra vez quando quiseres.",
  "listingDelegation.roster.cancelInviteConfirmBody":
    "O convite desaparece da caixa de entrada da pessoa. Podes enviar outro quando quiseres.",
  "listingDelegation.roster.removeConfirmCta": "Retirar",
  "listingDelegation.roster.removedToast": "O lugar está livre outra vez.",
  "listingDelegation.roster.removeFailedError":
    "O lugar continua lá. Tenta daqui a pouco.",
  "listingDelegation.roster.conflictError":
    "Esse membro já tem ou já recebeu um lugar, ou este espaço chegou ao limite de cinco.",
  "listingDelegation.roster.failedError":
    "O convite não passou. Tenta daqui a pouco.",
  "emailTemplates.navLabel": "Modelos de email",
  "emailTemplates.eyebrow": "Biblioteca de emails",
  "emailTemplates.title": "Modelos de <em>email</em>",
  "emailTemplates.sub":
    "Os emails que a equipa envia à mão, escritos uma vez e guardados num só sítio. Copia um, cola-o na tua caixa de correio e envia-o tu.",
  "emailTemplates.newCta": "Novo modelo",
  "emailTemplates.loadError":
    "Os modelos de email não carregaram. Tenta outra vez daqui a pouco.",
  "emailTemplates.empty": "Ainda não há modelos de email. Escreve o primeiro.",
  "emailTemplates.purpose.invite_approved": "Convite aprovado",
  "emailTemplates.purpose.general": "Geral",
  "emailTemplates.list.editCta": "Editar",
  "emailTemplates.list.previewCta": "Pré-visualizar",
  "emailTemplates.list.deleteLabel": "Eliminar {label}",
  "emailTemplates.list.activeToggleLabel": "Ativo: {label}",
  "emailTemplates.list.inactive": "Inativo",
  "emailTemplates.delete.title": "Eliminar {label}?",
  "emailTemplates.delete.body":
    "Isto remove o modelo para toda a gente. Os emails já enviados ficam como estão, nas caixas de correio de onde saíram.",
  "emailTemplates.delete.confirmCta": "Eliminar modelo",
  "emailTemplates.toast.removed": "{label} removido.",
  "emailTemplates.toast.saved": "Modelo guardado.",
  "emailTemplates.removeError": "O modelo não foi eliminado.",
  "emailTemplates.saveError": "O modelo não foi guardado.",
  "emailTemplates.editor.newTitle": "Novo modelo de <em>email</em>",
  "emailTemplates.editor.editTitle": "Editar <em>{label}</em>",
  "emailTemplates.editor.backToList": "Todos os modelos de email",
  "emailTemplates.editor.allTemplates": "todos os modelos de email",
  "emailTemplates.editor.backCta": "Voltar",
  "emailTemplates.editor.labelField": "Nome (só para a equipa)",
  "emailTemplates.editor.purposeField": "Usado para",
  "emailTemplates.editor.purposeHint":
    "Define que marcadores o modelo pode usar.",
  "emailTemplates.editor.activeField": "Ativo",
  "emailTemplates.editor.subjectField": "Assunto",
  "emailTemplates.editor.languageLabel": "Idioma",
  "emailTemplates.editor.localeTab.en": "Inglês",
  "emailTemplates.editor.localeTab.pt": "Português",
  "emailTemplates.editor.localeUnsaved": "{language} (por guardar)",
  "emailTemplates.editor.ptMissing":
    "Este modelo ainda não tem versão em português.",
  "emailTemplates.editor.ptStart": "Começar a partir da versão em inglês",
  "emailTemplates.editor.ptRemove": "Remover a versão em português",
  "emailTemplates.editor.saveCta": "Guardar modelo",
  "emailTemplates.editor.saving": "A guardar…",
  "emailTemplates.editor.saveAsNewCta": "Guardar como novo modelo",
  "emailTemplates.editor.deletedWhileEditing":
    "Este modelo foi eliminado enquanto o editavas.",
  "emailTemplates.editor.labelTaken": "Já existe outro modelo com este nome.",
  "emailTemplates.editor.validationTitle": "Corrige isto antes de guardar:",
  "emailTemplates.editor.leaveConfirm":
    "Sair sem guardar? As alterações a este modelo perdem-se.",
  "emailTemplates.editor.notFound": "Este modelo já não existe.",
  "emailTemplates.editor.unknownPlaceholder":
    "{token} não é um marcador que este modelo possa usar.",
  "emailTemplates.placeholders.label": "Inserir um marcador",
  "emailTemplates.placeholders.shortLabel": "Inserir",
  "emailTemplates.placeholders.none": "Este uso não tem marcadores.",
  "emailTemplates.placeholders.name": "Primeiro nome",
  "emailTemplates.placeholders.inviteLink": "Link de convite",
  "emailTemplates.placeholders.expiresOn": "Data de expiração do link",
  "emailTemplates.mode.viewHtml": "Ver HTML",
  "emailTemplates.mode.viewHtmlTitle": "HTML gerado",
  "emailTemplates.mode.copyHtml": "Copiar HTML",
  "emailTemplates.mode.editAsHtml": "Editar como HTML",
  "emailTemplates.mode.editAsHtmlTitle": "Passar este idioma para HTML?",
  "emailTemplates.mode.editAsHtmlBody":
    "O editor de código passa a tratar deste idioma. Os teus blocos ficam guardados, e Voltar aos blocos regressa a eles, descartando o HTML.",
  "emailTemplates.mode.backToBlocks": "Voltar aos blocos",
  "emailTemplates.mode.backToBlocksTitle": "Descartar o HTML personalizado?",
  "emailTemplates.mode.backToBlocksBody":
    "Este idioma volta aos blocos tal como estavam antes da mudança. O HTML que escreveste perde-se.",
  "emailTemplates.mode.backToBlocksConfirm": "Descartar HTML",
  "emailTemplates.mode.htmlField": "HTML do email",
  "emailTemplates.mode.copySample": "Copiar com valores de exemplo",
  "emailTemplates.mode.copySampleShort": "Copiar",
  "emailTemplates.blocks.addLabel": "Adicionar um bloco",
  "emailTemplates.blocks.empty":
    "Ainda não há blocos. Adiciona um título ou um parágrafo para começar.",
  "emailTemplates.blocks.type.heading": "Título",
  "emailTemplates.blocks.type.paragraph": "Parágrafo",
  "emailTemplates.blocks.type.button": "Botão",
  "emailTemplates.blocks.type.image": "Imagem",
  "emailTemplates.blocks.type.divider": "Divisória",
  "emailTemplates.blocks.type.spacer": "Espaço",
  "emailTemplates.blocks.type.html": "HTML",
  "emailTemplates.blocks.moveUp": "Subir {type}",
  "emailTemplates.blocks.moveDown": "Descer {type}",
  "emailTemplates.blocks.remove": "Remover {type}",
  "emailTemplates.blocks.field.text": "Texto",
  "emailTemplates.blocks.field.level": "Tamanho",
  "emailTemplates.blocks.field.levelLarge": "Grande",
  "emailTemplates.blocks.field.levelSmall": "Pequeno",
  "emailTemplates.blocks.field.paragraphHint":
    "Aqui funcionam **negrito**, *itálico* e [link](https://…).",
  "emailTemplates.blocks.field.buttonLabel": "Texto do botão",
  "emailTemplates.blocks.field.buttonHref": "Link do botão",
  "emailTemplates.blocks.field.buttonHrefHint":
    "Um endereço https://, ou um marcador dos botões acima.",
  "emailTemplates.blocks.field.imageSrc": "Endereço da imagem (https://)",
  "emailTemplates.blocks.field.imageAlt": "Descrição para leitores de ecrã",
  "emailTemplates.blocks.field.imageWidth": "Largura em píxeis, até 600",
  "emailTemplates.blocks.field.spacerSize": "Espaço",
  "emailTemplates.blocks.field.sizeSm": "Pequeno",
  "emailTemplates.blocks.field.sizeMd": "Médio",
  "emailTemplates.blocks.field.sizeLg": "Grande",
  "emailTemplates.blocks.field.html": "HTML",
  "emailTemplates.preview.label": "Pré-visualização",
  "emailTemplates.preview.frameTitle":
    "Pré-visualização do email com valores de exemplo",
  "emailTemplates.preview.desktop": "Computador",
  "emailTemplates.preview.mobile": "Telemóvel",
  "emailTemplates.preview.sampleNote":
    "Os marcadores mostram valores de exemplo.",
  "emailTemplates.preview.inbox": "Caixa de entrada",
  "emailTemplates.preview.toRecipient": "para {name}",
  "emailTemplates.preview.noSubject": "(sem assunto)",
  "emailTemplates.editor.preheaderField":
    "Texto de pré-visualização (opcional)",
  "emailTemplates.editor.preheaderHint":
    "A linha cinzenta que as caixas de entrada mostram depois do assunto.",
  "emailTemplates.designSwitch.label": "Design do email (temporário)",
  "emailTemplates.designSwitch.shortLabel": "Design",
  "emailTemplates.designSwitch.current": "Atual",
  "emailTemplates.designSwitch.stage": "Palco",
  "emailTemplates.designSwitch.letter": "Carta",
  "emailTemplates.blocks.type.hero": "Abertura",
  "emailTemplates.blocks.type.ticket": "Bilhete",
  "emailTemplates.blocks.type.featureList": "Lista de destaques",
  "emailTemplates.blocks.type.signature": "Assinatura",
  "emailTemplates.blocks.featureRow": "Linha {number}",
  "emailTemplates.blocks.featureMoveUp": "Subir a linha {number}",
  "emailTemplates.blocks.featureMoveDown": "Descer a linha {number}",
  "emailTemplates.blocks.featureRemove": "Remover a linha {number}",
  "emailTemplates.blocks.featureAdd": "Adicionar uma linha",
  "emailTemplates.blocks.featureIcon.communities": "Comunidades",
  "emailTemplates.blocks.featureIcon.gatherings": "Eventos",
  "emailTemplates.blocks.featureIcon.directory": "Diretório",
  "emailTemplates.blocks.featureIcon.messages": "Mensagens",
  "emailTemplates.blocks.featureIcon.magazine": "Revista",
  "emailTemplates.blocks.featureIcon.safety": "Segurança",
  "emailTemplates.blocks.field.heroEyebrow":
    "Linha pequena por cima do título (opcional)",
  "emailTemplates.blocks.field.heroHeadline": "Título",
  "emailTemplates.blocks.field.headlineHint":
    "Põe uma palavra entre *asteriscos* para a escrever em itálico.",
  "emailTemplates.blocks.field.heroText":
    "Texto por baixo do título (opcional)",
  "emailTemplates.blocks.field.ticketLabel": "Etiqueta pequena",
  "emailTemplates.blocks.field.ticketTitle": "Título",
  "emailTemplates.blocks.field.ticketText": "Texto (opcional)",
  "emailTemplates.blocks.field.featureIcon": "Ícone",
  "emailTemplates.blocks.field.featureTitle": "Título",
  "emailTemplates.blocks.field.featureText": "Texto",
  "emailTemplates.blocks.field.signatureName": "Nome",
  "emailTemplates.blocks.field.signatureRole": "Função (opcional)",
  "emailTemplates.blocks.field.signatureNote": "Nota (opcional)",
  "emailTemplates.blocks.field.signaturePhoto": "Endereço da foto (opcional)",
  "emailTemplates.blocks.field.signaturePhotoHint":
    "Um endereço https:// de uma foto quadrada. Deixa em branco para mostrar a marca do QueerPulse.",
  "emailTemplates.blocks.field.heroHint":
    "Põe-no em primeiro lugar para abrir o email com ele.",
  "emailTemplates.blocks.field.signatureLetterHint":
    "No design Carta, uma assinatura com foto aparece também no topo, como remetente.",
  "emailTemplates.copy.languageLabel": "Idioma do email",
  // "Enviar email de boas-vindas" com um clique nos pedidos aprovados. O email
  // é o modelo publicado no Resend, por isso estas linhas só enquadram o envio.
  "emailTemplates.send.cta": "Enviar email de boas-vindas",
  "emailTemplates.send.sending": "A enviar…",
  "emailTemplates.send.sentToast": "Email de boas-vindas enviado para {email}",
  "emailTemplates.send.sendAgainCta": "Enviar outra vez",
  // O registo de envios por cima da escolha de idioma, unido como "{sent} · {lastOn}".
  "emailTemplates.send.status.notSent": "Ainda não enviado",
  "emailTemplates.send.status.sent_one": "Email de boas-vindas enviado uma vez",
  "emailTemplates.send.status.sent_other":
    "Email de boas-vindas enviado {count} vezes",
  "emailTemplates.send.status.lastOn": "último envio a {date}",
  // Perguntado antes de seguir uma segunda cópia ou mais. {language} fica a meio da frase.
  "emailTemplates.send.confirmResend.title":
    "Enviar o email de boas-vindas outra vez?",
  "emailTemplates.send.confirmResend.description_one":
    "Já o enviaste uma vez para {email}, a {date}. A pessoa vai receber outra cópia em {language}.",
  "emailTemplates.send.confirmResend.description_other":
    "Já o enviaste {count} vezes para {email}, a última a {date}. A pessoa vai receber outra cópia em {language}.",
  "emailTemplates.send.confirmResend.descriptionUndated_one":
    "Já o enviaste uma vez para {email}. A pessoa vai receber outra cópia em {language}.",
  "emailTemplates.send.confirmResend.descriptionUndated_other":
    "Já o enviaste {count} vezes para {email}. A pessoa vai receber outra cópia em {language}.",
  "emailTemplates.send.languageName.en": "inglês",
  "emailTemplates.send.languageName.pt": "português",
  "emailTemplates.send.error.join_request_not_found":
    "Este pedido de adesão já não existe, por isso não foi enviado nenhum email. Atualiza a página e procura outra vez.",
  "emailTemplates.send.error.invite_not_usable":
    "O convite foi revogado, já foi usado ou caducou, por isso não foi enviado nenhum email. Se a ligação caducou, reemite-a primeiro.",
  "emailTemplates.send.error.welcome_email_not_configured":
    "O Resend ainda não tem modelo de boas-vindas nem chave de envio configurados para este idioma, por isso não foi enviado nenhum email. Escolhe o outro idioma ou pede a um administrador que conclua a configuração.",
  "emailTemplates.send.error.welcome_email_rejected":
    "O Resend recusou enviar este email, por isso não seguiu. Confirma que o endereço do pedido é válido.",
  "emailTemplates.send.error.welcome_email_unavailable":
    "O Resend não respondeu a tempo, por isso o email pode não ter seguido. Tenta outra vez daqui a pouco.",
  "emailTemplates.send.error.unrecognised":
    'O email não foi enviado, e o código de motivo "{reason}" não é um que esta página reconheça.',
  "emailTemplates.send.error.forbidden":
    "Enviar emails de boas-vindas é para moderação e administração. Pede a alguém dessas funções que o envie.",
  "emailTemplates.send.error.noReason":
    "O servidor recusou enviar o email (estado {status}) sem dar um motivo.",
  "emailTemplates.send.error.unreachable":
    "A QueerPulse não conseguiu chegar ao servidor, por isso não foi enviado nenhum email. Verifica a ligação e tenta outra vez.",
  "emailTemplates.send.error.email_not_verified":
    "A pessoa ainda não confirmou este endereço, por isso não pode receber nenhum email de boas-vindas. Primeiro tem de voltar a fazer o pedido com um código por email.",
  "emailTemplates.copy.htmlCopiedToast": "HTML copiado.",
  "emailTemplates.copy.sampleCopiedToast": "Copiado com valores de exemplo.",
  "emailTemplates.copy.failedToast":
    "A cópia não funcionou neste navegador. Tenta outra vez.",
  // QueerPulse Ambassadors admin page (/admin/ambassadors) and member-drawer line.
  "ambassadors.title": "Pessoas embaixadoras",
  "ambassadors.header.title": "<em>Pessoas embaixadoras</em> QueerPulse",
  "ambassadors.header.sub":
    "Pessoas da comunidade que apoiam publicamente a QueerPulse. Atribui o estatuto, define a área de foco de cada pessoa e guarda o registo de quem o atribuiu ou retirou e porquê.",
  "ambassadors.tabs.active": "Ativas",
  "ambassadors.tabs.past": "Anteriores",
  "ambassadors.loadError":
    "Não conseguimos carregar as pessoas embaixadoras. Tenta de novo daqui a pouco.",
  "ambassadors.empty.active.title": "Ainda não há pessoas embaixadoras",
  "ambassadors.empty.active.description":
    "Atribui o estatuto a alguém com o formulário desta página.",
  "ambassadors.empty.past.title": "Sem pessoas embaixadoras anteriores",
  "ambassadors.empty.past.description":
    "Os estatutos retirados ficam aqui, com quem os retirou e porquê.",
  "ambassadors.row.tagHidden": "Etiqueta escondida",
  "ambassadors.row.since": "Desde",
  "ambassadors.row.grantedBy": "Atribuído por",
  "ambassadors.row.unknownStaff": "Sem registo",
  "ambassadors.row.grantReason": "Porquê",
  "ambassadors.row.revokedOn": "Retirado a",
  "ambassadors.row.revokedBy": "Retirado por",
  "ambassadors.row.revokeReason": "Porque foi retirado",
  "ambassadors.row.quotaOverride":
    "A quota de convites foi fixada em {quota} por mês, por isso o bónus de pessoa embaixadora não se aplica.",
  "ambassadors.row.changeFocus": "Mudar o foco",
  "ambassadors.row.changeFocusAria": "Mudar o foco de {name}",
  "ambassadors.row.focusSaved": "Área de foco atualizada.",
  "ambassadors.row.revoke": "Retirar",
  "ambassadors.row.revokeAria":
    "Retirar o estatuto de pessoa embaixadora a {name}",
  "ambassadors.grant.title": "Atribuir o estatuto",
  "ambassadors.grant.hint":
    "As pessoas embaixadoras entram logo no círculo privado e recebem mais 10 convites por mês.",
  "ambassadors.grant.memberLabel": "Pessoa",
  "ambassadors.grant.memberPlaceholder": "Procura pelo nome",
  "ambassadors.grant.memberSearchAria":
    "Procurar pessoas para atribuir o estatuto",
  "ambassadors.grant.clearMemberAria": "Tirar {name} e escolher outra pessoa",
  "ambassadors.grant.focusLabel": "Área de foco",
  "ambassadors.grant.focusPlaceholder": "Escolhe uma área de foco",
  "ambassadors.grant.reasonLabel": "Porquê esta pessoa",
  "ambassadors.grant.reasonHint":
    "Pelo menos {min} caracteres. Fica registado com o estatuto; só a equipa o vê.",
  "ambassadors.grant.submit": "Atribuir o estatuto",
  "ambassadors.grant.pending": "A atribuir…",
  "ambassadors.grant.success":
    "{name} é agora pessoa embaixadora da QueerPulse.",
  "ambassadors.revoke.eyebrow": "Retirar o estatuto",
  "ambassadors.revoke.title": "Retirar o estatuto a {name}?",
  "ambassadors.revoke.body":
    "A pessoa perde a etiqueta, os convites extra e o lugar no círculo, e recebe uma notificação. Podes voltar a atribuir o estatuto mais tarde.",
  "ambassadors.revoke.reasonLabel": "Motivo para retirar",
  "ambassadors.revoke.reasonHint":
    "Obrigatório, com pelo menos {min} caracteres. Fica registado; só a equipa o vê.",
  "ambassadors.revoke.confirm": "Retirar o estatuto",
  "ambassadors.revoke.pending": "A retirar…",
  "ambassadors.revoke.success": "{name} deixou de ser pessoa embaixadora.",
  "ambassadors.circle.title": "O círculo de pessoas embaixadoras",
  "ambassadors.circle.hint":
    "Uma comunidade privada para antevisões e sondagens. As pessoas embaixadoras entram quando recebem o estatuto e saem quando o perdem.",
  "ambassadors.circle.memberCount_one": "{count} pessoa",
  "ambassadors.circle.memberCount_other": "{count} pessoas",
  "ambassadors.circle.open": "Abrir o círculo",
  "ambassadors.circle.takeSeat": "Ocupar um lugar da equipa",
  "ambassadors.circle.seatTaken": "Tens um lugar da equipa no círculo.",
  "ambassadors.circle.error": "Não conseguimos carregar o círculo.",
  "ambassadors.errors.generic": "Algo correu mal. Tenta de novo.",
  "ambassadors.errors.ambassador_already_active":
    "Esta pessoa já tem o estatuto de pessoa embaixadora.",
  "ambassadors.errors.ambassador_not_found":
    "Esta pessoa não tem o estatuto ativo. Atualiza a lista.",
  "ambassadors.errors.ambassador_member_not_found":
    "Não encontrámos essa pessoa.",
  "ambassadors.errors.ambassador_self_grant":
    "Não te podes atribuir o estatuto.",
  "ambassadors.errors.ambassador_ineligible_member":
    "Esta conta não pode ter o estatuto. É uma conta de sistema ou não está ativa.",
  "ambassadors.drawer.label": "Pessoa embaixadora",
  "ambassadors.drawer.since": "Desde {since} · {focus}",
  "ambassadors.drawer.none": "Sem etiqueta visível",
  "ambassadors.drawer.hiddenNote":
    "As etiquetas escondidas não aparecem aqui. A página de pessoas embaixadoras tem o registo completo.",
  "ambassadors.drawer.manage": "Gerir pessoas embaixadoras",
  // ── Studio v1 (2026-10-08) ─────────────────────────────────────────────────
  "studioAccess.label": "Studio",
  "studioAccess.grantedBy": "Dado por {staff} a {date}",
  "studioAccess.grantedOn": "Dado a {date}",
  "studioAccess.none": "Sem acesso",
  "studioAccess.loadFailed": "Não conseguimos carregar o acesso ao Studio",
  "studioAccess.retry": "Verificar o acesso de novo",
  "studioAccess.grantCta": "Dar acesso ao Studio",
  "studioAccess.revokeCta": "Retirar acesso ao Studio",
  "studioAccess.hint":
    "Deixa a pessoa ouvir no Studio e carregar música se gerir uma persona de música ou DJ publicada e aberta a todas as pessoas",
  "studioAccess.revokeTitle": "Retirar o acesso ao Studio?",
  "studioAccess.revokeBody":
    "O leitor para e o Studio volta a mostrar-lhe a página de brevemente",
  "studioAccess.revokeConfirm": "Retirar acesso ao Studio",
  // ── Invite access (2026-10-26) ─────────────────────────────────────────────
  "inviteAccess.label": "Convites",
  "inviteAccess.on": "Pode convidar pessoas novas",
  "inviteAccess.off": "Convites em pausa",
  "inviteAccess.hint":
    "Em pausa, esta pessoa não pode criar nem reenviar convites. O resto da conta continua a funcionar",
  "inviteAccess.toggleLabel": "Convites de {name}",
  "inviteAccess.pauseTitle": "Pausar os convites de {name}?",
  "inviteAccess.pauseBody_one":
    "{name} deixa de poder criar ou reenviar convites até os voltares a ativar. Tem {count} convite pendente, que continua válido a menos que o revogues na página de Convites",
  "inviteAccess.pauseBody_other":
    "{name} deixa de poder criar ou reenviar convites até os voltares a ativar. Tem {count} convites pendentes, que continuam válidos a menos que os revogues na página de Convites",
  "inviteAccess.pauseBodyNoPending":
    "{name} deixa de poder criar ou reenviar convites até os voltares a ativar. Neste momento não tem convites pendentes",
  "inviteAccess.pauseBodyCountUnknown":
    "{name} deixa de poder criar ou reenviar convites até os voltares a ativar. Os convites pendentes que tiver continuam válidos, a menos que os revogues na página de Convites",
  "inviteAccess.pauseConfirm": "Pausar convites",
  "moderation.studioRelease.heading": "Lançamento do Studio",
  "moderation.studioRelease.subject": "{title}, de {artist}",
  "moderation.studioRelease.takeDownCta": "Retirar lançamento",
  "moderation.studioRelease.restoreCta": "Repor lançamento",
  "moderation.studioRelease.takeDownTitle": "Retirar {title}?",
  "moderation.studioRelease.takeDownBody":
    "Sai do Studio para toda a gente. Quem o publicou vê o teu motivo na página de artista",
  "moderation.studioRelease.takeDownConfirm": "Retirar lançamento",
  "moderation.studioRelease.reasonLabel": "Motivo que quem publicou vai ver",
  "moderation.studioRelease.takenDownNote": "Lançamento retirado",
  "moderation.studioRelease.restoredNote": "Lançamento reposto e de novo no ar",
  "moderation.studioRelease.restoredDraftNote":
    "Lançamento reposto como rascunho: não estava no ar quando foi retirado",
  "moderation.studioRelease.statusLabel": "Estado",
  "moderation.studioRelease.takedownReasonLabel": "Motivo da retirada",
  "moderation.studioRelease.retry": "Carregar o lançamento de novo",
  "moderation.studioRelease.loadFailed":
    "Não conseguimos carregar este lançamento",
  "moderation.studioRelease.thumbAlt": "Capa de {title}",
  // ── Studio v3 artist tools (2026-10-13) ──────────────────────────────────────
  "moderation.personaPost.heading": "Novidade denunciada",
  "moderation.personaPost.subject": "Uma novidade publicada por {persona}",
  "moderation.personaPost.removeCta": "Remover novidade",
  "moderation.personaPost.removeTitle": "Remover esta novidade?",
  "moderation.personaPost.removeBody":
    "A novidade sai da página da persona de vez e a foto é apagada. Fica um registo na auditoria",
  "moderation.personaPost.reasonLabel": "Motivo para o registo",
  "moderation.personaPost.removedNote":
    "Novidade removida. Quem segue a persona já não a vê",
  "moderation.personaPost.goneNote":
    "Esta novidade já não existe, não há nada para remover",
  "moderation.personaPost.loadFailed":
    "Não conseguimos carregar a novidade denunciada",
  "moderation.personaPost.retry": "Carrega a novidade outra vez",
  "moderation.personaPost.removeFailed":
    "Não foi possível remover esta novidade",
  "moderation.personaPost.photoAlt": "Foto na novidade de {persona}",
  "moderation.personaPost.linkLabel": "Link",
  "moderation.category.copyright": "Direitos de autor",
  "moderation.action.studioAccessGranted": "Deu acesso ao Studio",
  "moderation.action.studioAccessRevoked": "Retirou o acesso ao Studio",
  "moderation.action.studioAccessRequestDismissed":
    "Dispensou um pedido de acesso ao Studio",
  "moderation.action.studioReleaseTakenDown": "Retirou um lançamento do Studio",
  "moderation.action.studioReleaseRestored": "Repôs um lançamento do Studio",
  "moderation.action.studioTrackMarkedExplicit":
    "Marcou uma faixa do Studio como explícita",
  "moderation.action.studioTrackWarningAdded":
    "Adicionou um aviso de conteúdo a uma faixa do Studio",
  "moderation.action.studioCopyrightClaimAccepted":
    "Aceitou uma reivindicação de direitos de autor",
  "moderation.action.studioCopyrightClaimDeclined":
    "Recusou uma reivindicação de direitos de autor",
  "moderation.action.studioCopyrightClaimUpheld":
    "Manteve uma reivindicação de direitos de autor",
  "moderation.action.studioCopyrightClaimRejected":
    "Rejeitou uma reivindicação de direitos de autor",
  "moderation.action.personaPostRemoved": "Removeu uma publicação de persona",
  "moderation.action.earlyAccessGranted": "Ativou o acesso antecipado",
  "moderation.action.earlyAccessRevoked": "Retirou o acesso antecipado",
  "moderation.action.inviteAccessChanged": "Alterou o acesso a convites",
  "ambassadors.loadMore": "Ver mais",
  "ambassadors.loadingMore": "A carregar…",
  "ambassadors.loadMoreError":
    "Não conseguimos carregar mais pessoas embaixadoras. Tenta de novo.",
  "ambassadors.row.history": "Histórico",
  "ambassadors.row.historyAria": "Histórico do estatuto de {name}",
  "ambassadors.history.label": "Histórico do estatuto de {name}",
  "ambassadors.history.title": "Histórico do estatuto",
  "ambassadors.history.active": "Ativo",
  "ambassadors.history.grantedOn": "Atribuído a",
  "ambassadors.history.revoked": "Retirado",
  "ambassadors.history.error":
    "Não conseguimos carregar este histórico. Tenta de novo daqui a pouco.",
  "ambassadors.history.empty": "Não há estatutos registados para esta pessoa.",
  "ambassadors.circle.notFounded":
    "O círculo abre quando for atribuído o estatuto à primeira pessoa embaixadora.",
  "marketingVideos.header.sub":
    "Os nossos filmes de lançamento, flyers de eventos, stories, posts para o feed, banners de eventos e merch da equipa, guardados como código. Vê um filme e transforma-o num ficheiro de vídeo, ou descarrega ficheiros para imprimir, stories, posts e banners, sempre que precisares.",
  "marketingVideos.header.title": "Ficheiros de <em>marketing</em>",
  "marketingVideos.sections.films": "Filmes",
  "marketingVideos.sections.flyers": "Flyers",
  "marketingVideos.sections.posts": "Posts de Instagram",
  "marketingVideos.sections.eventBanners": "Banners de eventos",
  "marketingVideos.sections.merch": "Merch",
  "marketingVideos.merch.team-tee.title": "T-shirt da equipa",
  "marketingVideos.merch.team-tee.summary":
    "Para t-shirts e camisolas pretas: o logótipo com 9\u00a0cm à altura do peito e o lema com 28\u00a0cm entre as omoplatas.",
  "marketingVideos.merchCard.meta": "T-shirt ou camisola preta · 2 cores",
  "marketingVideos.merchCard.previewAlt": "Maquete da {title}, frente e costas",
  "marketingVideos.merchCard.view": "Ver maquete",
  "marketingVideos.merchCard.download.frontPng": "Descarregar PNG da frente",
  "marketingVideos.merchCard.download.frontPdf": "Descarregar PDF da frente",
  "marketingVideos.merchCard.download.frontSvg": "Descarregar SVG da frente",
  "marketingVideos.merchCard.download.backPng": "Descarregar PNG das costas",
  "marketingVideos.merchCard.download.backPdf": "Descarregar PDF das costas",
  "marketingVideos.merchCard.download.backSvg": "Descarregar SVG das costas",
  "marketingVideos.flyers.cinema-open-call.title": "Convocatória do Cinema",
  "marketingVideos.flyers.cinema-open-call.summary":
    "Uma story de Instagram a convidar cineastas queer a mostrar os seus filmes no QueerPulse Cinema, em inglês e português.",
  "marketingVideos.flyers.studio-open-call.title": "Convocatória do Studio",
  "marketingVideos.flyers.studio-open-call.summary":
    "Uma story de Instagram a convidar artistas e DJs queer de Lisboa a juntar a sua música ao QueerPulse Studio, em inglês e português.",
  "marketingVideos.flyers.first-event.title": "Primeiro evento",
  "marketingVideos.flyers.first-event.summary":
    "Feito para o nosso primeiro evento: uma rede queer com raízes em Lisboa e um código QR que abre queerpulse.com.",
  "marketingVideos.flyers.queer-history-quiz-night.title":
    "Quiz de história queer",
  "marketingVideos.flyers.queer-history-quiz-night.summary":
    "Capa para um quiz Pulse Live de história queer: momentos de Stonewall a 2018 e uma pergunta ao vivo sobre a primeira Marcha do Orgulho de Lisboa.",
  "marketingVideos.flyerCard.meta.a5": "A5 vertical · PDF e PNG",
  "marketingVideos.flyerCard.meta.story": "Story de Instagram · 1080 × 1920",
  "marketingVideos.flyerCard.meta.banner": "Capa de evento · 2400 × 1200",
  "marketingVideos.flyerCard.previewAlt.a5": "O flyer {title}",
  "marketingVideos.flyerCard.previewAlt.story": "A story {title}",
  "marketingVideos.flyerCard.previewAlt.banner": "O banner {title}",
  "marketingVideos.flyerCard.view.a5": "Ver flyer",
  "marketingVideos.flyerCard.view.story": "Ver story",
  "marketingVideos.flyerCard.view.banner": "Ver banner",
  "marketingVideos.flyerCard.download.pdfA5": "Descarregar PDF (A5)",
  "marketingVideos.flyerCard.download.pdfA5Print":
    "Descarregar PDF com sangria (A5)",
  "marketingVideos.flyerCard.download.pdfA4": "Descarregar PDF (A4)",
  "marketingVideos.flyerCard.download.png": "Descarregar PNG",
  "marketingVideos.flyerCard.download.png.story": "Descarregar PNG (inglês)",
  "marketingVideos.flyerCard.download.png.banner": "Descarregar PNG (inglês)",
  "marketingVideos.flyerCard.download.pngPt": "Descarregar PNG (português)",
  "marketingVideos.posts.cinema-open-call-carousel.title":
    "Carrossel da chamada aberta do Cinema",
  "marketingVideos.posts.cinema-open-call-carousel.summary":
    "Seis imagens para o feed: porque é que cineastas queer devem trazer o seu filme ao Cinema, como o enviar e um convite para nos mandarem mensagem.",
  "marketingVideos.posts.cinema-how-it-works.title":
    "Como os filmes chegam ao Cinema",
  "marketingVideos.posts.cinema-how-it-works.summary":
    "Cinco imagens para o feed que explicam a cineastas como enviar um filme, a nossa revisão, a entrada no Cinema e como o retirar quando quiserem.",
  "marketingVideos.posts.cinema-what-is-cinema.title": "O que é o Cinema",
  "marketingVideos.posts.cinema-what-is-cinema.summary":
    "Um post para o feed que diz o que é o Cinema e convida cineastas queer a mandar-nos mensagem sobre o seu filme.",
  "marketingVideos.postCard.meta": "Post de Instagram · 1080 × 1350",
  "marketingVideos.postCard.slides_one": "{count} imagem",
  "marketingVideos.postCard.slides_other": "{count} imagens",
  "marketingVideos.postCard.previewAlt.single": "O post {title}",
  "marketingVideos.postCard.previewAlt.carousel":
    "A primeira imagem de {title}",
  "marketingVideos.postCard.view.single": "Ver post",
  "marketingVideos.postCard.view.carousel": "Ver imagens",
  "marketingVideos.postCard.download.single.en": "Descarregar PNG (inglês)",
  "marketingVideos.postCard.download.single.pt": "Descarregar PNG (português)",
  "marketingVideos.postCard.download.carousel.en":
    "Descarregar imagens em ZIP (inglês)",
  "marketingVideos.postCard.download.carousel.pt":
    "Descarregar imagens em ZIP (português)",
  "marketingVideos.postCard.zipping.en": "A criar o ZIP (inglês)…",
  "marketingVideos.postCard.zipping.pt": "A criar o ZIP (português)…",
  "marketingVideos.postCard.language.en": "inglês",
  "marketingVideos.postCard.language.pt": "português",
  "marketingVideos.postCard.error.missing":
    "A imagem {slide} em {language} não está no site ({file}), por isso o ZIP não foi criado.",
  "marketingVideos.postCard.error.network":
    "A imagem {slide} em {language} não foi descarregada porque a ligação falhou. Verifica a tua ligação e descarrega as imagens outra vez.",
  "marketingVideos.postCard.error.status":
    "A imagem {slide} em {language} não foi descarregada porque o site respondeu com o erro {status}.",
  "marketingVideos.postCard.error.zipLoad":
    "A ferramenta de ZIP não carregou porque a ligação falhou. Verifica a tua ligação e descarrega as imagens outra vez.",
  "marketingVideos.viewer.language": "Idioma",
  "marketingVideos.viewer.languageOption.en": "Inglês",
  "marketingVideos.viewer.languageOption.pt": "Português",
  "marketingVideos.viewer.previous": "Imagem anterior",
  "marketingVideos.viewer.next": "Imagem seguinte",
  "marketingVideos.viewer.position": "Imagem {slide} de {total}",
  "marketingVideos.viewer.slideAlt": "Imagem {slide} de {title}, em {language}",
  "marketingVideos.viewer.error.missing":
    "A imagem {slide} em {language} não está no site ({file}).",
  "marketingVideos.viewer.error.network":
    "A imagem {slide} em {language} não carregou porque a ligação falhou. Verifica a tua ligação e abre as imagens outra vez.",
  "marketingVideos.viewer.error.status":
    "A imagem {slide} em {language} não carregou porque o site respondeu com o erro {status}.",
  "marketingVideos.viewer.error.unreadable":
    "A imagem {slide} em {language} chegou, mas este navegador não a conseguiu ler como imagem ({file}).",
  "marketingVideos.postCard.error.zipBuild":
    "Este navegador não conseguiu juntar as imagens em {language} num ZIP.",
  "marketingVideos.films.cinematic.title": "Cinematográfico",
  "marketingVideos.films.cinematic.summary":
    "Lento e caloroso, a 100 BPM. O produto em seis momentos, depois a cidade e o convite.",
  "marketingVideos.films.upbeat.title": "Animado",
  "marketingVideos.films.upbeat.summary":
    "Letra forte, uma cor para cada funcionalidade e duas chuvas de confetes no nome. Feito para as redes sociais.",
  "marketingVideos.films.pro.title": "Pro",
  "marketingVideos.films.pro.summary":
    "Filmado como um lançamento de produto: palco escuro, uma câmara a percorrer os seis cartões e um mapa de Lisboa em pontos.",
  "marketingVideos.films.vouch.title": "Voto de confiança",
  "marketingVideos.films.vouch.summary":
    "O convite de uma pessoa amiga, do princípio ao fim: o voto de confiança, a entrada lado a lado e a chegada já a conhecer pessoas.",
  "marketingVideos.format.landscape.ratio": "16:9",
  "marketingVideos.format.landscape.resolution": "1080p",
  "marketingVideos.format.landscape.output": "vídeo (16:9)",
  "marketingVideos.format.portrait.ratio": "4:5",
  "marketingVideos.format.portrait.resolution": "1080×1350",
  "marketingVideos.format.portrait.output": "publicação de Instagram (4:5)",
  "marketingVideos.card.meta": "{duration} · {resolution} · 30 fps",
  "marketingVideos.card.motionBlur":
    "Com desfoque de movimento, por isso demora mais a gerar",
  "marketingVideos.card.preview": "Pré-visualizar",
  "marketingVideos.card.render": "Gerar vídeo",
  "marketingVideos.card.renderFormat.landscape": "Gerar vídeo (16:9)",
  "marketingVideos.card.renderFormat.portrait":
    "Gerar publicação de Instagram (4:5)",
  "marketingVideos.card.frameTitle": "{title}, imagem fixa",
  "marketingVideos.preview.format": "Formato",
  "marketingVideos.preview.eyebrow": "Pré-visualização",
  "marketingVideos.preview.frameTitle": "{title}, a reproduzir",
  "marketingVideos.preview.play": "Reproduzir",
  "marketingVideos.preview.pause": "Pausa",
  "marketingVideos.preview.restart": "Voltar ao início",
  "marketingVideos.preview.scrub": "Posição no filme",
  "marketingVideos.preview.fullScreen": "Ecrã inteiro",
  "marketingVideos.preview.exitFullScreen": "Sair do ecrã inteiro",
  "marketingVideos.preview.soundLoading": "A preparar o som…",
  "marketingVideos.preview.soundOn": "Som ligado",
  "marketingVideos.preview.soundFailed":
    "Reproduz sem som: a banda sonora não carregou.",
  "marketingVideos.preview.note":
    "A pré-visualização corre ao vivo no teu navegador. Gerar o vídeo cria o ficheiro perfeito, imagem a imagem.",
  "marketingVideos.studio.eyebrow": "Gerar",
  "marketingVideos.studio.title": "{title} em vídeo",
  "marketingVideos.studio.titleFormat": "{title} como {format}",
  "marketingVideos.studio.frameTitle": "{title}, a gerar",
  "marketingVideos.studio.intro":
    "O teu navegador reproduz o filme imagem a imagem e grava um vídeo em {resolution} com som. Quando to pedir, partilha este separador. Mantém-no aberto e à frente até terminar, cerca de {minutes} minutos.",
  "marketingVideos.studio.soft":
    "A tua janela mostra o filme abaixo de {resolution}, por isso o ficheiro ficaria um pouco desfocado. Passa a ecrã inteiro ou aumenta a janela para um resultado nítido.",
  "marketingVideos.studio.fullScreen": "Ecrã inteiro",
  "marketingVideos.studio.start": "Começar a gerar",
  "marketingVideos.studio.stop": "Parar",
  "marketingVideos.studio.close": "Fechar",
  "marketingVideos.studio.again": "Gerar de novo",
  "marketingVideos.studio.step.sharing":
    "Escolhe este separador para partilhar…",
  "marketingVideos.studio.step.score": "A compor a banda sonora…",
  "marketingVideos.studio.step.frames": "A gravar a imagem {done} de {total}",
  "marketingVideos.studio.step.finishing": "A terminar o ficheiro…",
  "marketingVideos.studio.timeLeft": "Faltam cerca de {time}",
  "marketingVideos.studio.progress": "Progresso da geração",
  "marketingVideos.studio.done.title": "O teu vídeo está <em>pronto.</em>",
  "marketingVideos.studio.done.download": "Descarregar {fileName}",
  "marketingVideos.studio.done.meta": "{size} · gravado a {width}×{height}",
  "marketingVideos.studio.done.notMp4":
    "Este navegador não consegue criar MP4, por isso o ficheiro é WebM. O Chrome ou o Edge no Windows ou no Mac criam MP4.",
  "marketingVideos.studio.error.denied":
    "A partilha foi cancelada, por isso nada foi gravado. Começa de novo e escolhe este separador.",
  "marketingVideos.studio.error.wrongTab":
    "Esse não era este separador. Começa de novo e partilha este separador, não uma janela nem o ecrã.",
  "marketingVideos.studio.error.stopped":
    "A partilha parou antes de o filme terminar. Começa de novo para o gravar desde o início.",
  "marketingVideos.studio.error.stalled":
    "A gravação parou, normalmente porque este separador passou para segundo plano. Mantém-no à frente e começa de novo.",
  "marketingVideos.studio.error.encoder":
    "Este navegador não consegue codificar vídeo. Experimenta o Chrome ou o Edge num computador.",
  "marketingVideos.studio.error.format":
    "Este filme ainda não existe como {format}, por isso não há nada para gravar.",
  "marketingVideos.studio.error.failed":
    "Algo correu mal ao gerar o vídeo. Começa de novo e, se continuar a acontecer, avisa a equipa técnica.",
  "marketingVideos.studio.unsupported":
    "Para gerar vídeos precisas do Chrome ou do Edge num computador. Podes pré-visualizar todos os filmes aqui na mesma.",
  // ── Conceitos de logótipo (/admin/logo-concepts) ─────────────────────────
  "logoConcepts.header.sub":
    "Marcas candidatas para os avatares nas redes sociais, feitas a partir do Q do início de sessão: compara-as em cada esquema de cores e tamanho e descarrega os ficheiros.",
  "logoConcepts.header.title": "Conceitos de <em>logótipo</em>",
  "logoConcepts.current.title": "Marca atual",
  "logoConcepts.current.body":
    "Os pontos de pulso que usamos hoje, a 96px e como avatar de 40px, para comparares cada conceito.",
  "logoConcepts.current.alt": "A marca atual da QueerPulse",
  "logoConcepts.colorways.plum": "Ameixa",
  "logoConcepts.colorways.cream": "Creme",
  "logoConcepts.colorways.mono": "Uma cor",
  "logoConcepts.card.heroAlt": "Logótipo {title}, {colorway}",
  "logoConcepts.card.colorwayLabel": "Esquema de cores de {title}",
  "logoConcepts.card.sizesLabel": "Tamanhos de avatar",
  "logoConcepts.card.sizePx": "{size}px",
  "logoConcepts.card.downloadSvg": "Descarregar SVG",
  "logoConcepts.card.downloadPng": "Descarregar PNG",
  "logoConcepts.card.pngError":
    "Não foi possível exportar o PNG. Tenta outra vez.",
  "logoConcepts.card.svgError":
    "Não foi possível descarregar o SVG. Tenta outra vez.",
  "logoConcepts.concepts.constellation.title": "Constelação",
  "logoConcepts.concepts.constellation.summary":
    "Pessoas ao longo do Q, ligadas por fios como na arte da página de entrada. Brilha em grande: capas, imprensa, site.",
  "logoConcepts.concepts.thread.title": "Fio",
  "logoConcepts.concepts.thread.summary":
    "Uma linha forte em Q com pessoas enfiadas como contas. Fica nítida do favicon ao cartaz.",
  "logoConcepts.concepts.hearth.title": "Lareira",
  "logoConcepts.concepts.hearth.summary":
    "Um anel de pontos grandes à volta de uma lareira coral, com a cauda a sair. O mais forte para avatares pequenos.",
  "logoConcepts.ripple.title": "Ondas",
  "logoConcepts.ripple.sub":
    "O P cai como um pulso e as ondas que cria tornam-se o Q. Quatro leituras do mesmo esboço. A 32px ou menos, cada uma passa para um corte pequeno mais simples.",
  "logoConcepts.concepts.rippleDrop.title": "Gota",
  "logoConcepts.concepts.rippleDrop.summary":
    "O esboço tal como foi desenhado: ondas partidas à volta do P, a haste a romper o Q como cauda e uma gota coral na ponta.",
  "logoConcepts.concepts.rippleRings.title": "Anéis",
  "logoConcepts.concepts.rippleRings.summary":
    "Duas ondas inteiras à volta do P, mais leves para o centro. A mais próxima dos pontos de pulso que usamos hoje.",
  "logoConcepts.concepts.rippleSplash.title": "Salpico",
  "logoConcepts.concepts.rippleSplash.summary":
    "O P cai fora do centro, por isso as ondas apertam-se do lado dele e abrem-se do outro, como uma onda a afastar-se.",
  "logoConcepts.concepts.rippleSerif.title": "Serifa",
  "logoConcepts.concepts.rippleSerif.summary":
    "Cada onda é o oval inclinado da Fraunces, grosso e fino como o Traço, por isso a marca entra na família do Fio.",
  "logoConcepts.rippleLetter.title": "Um novo P",
  "logoConcepts.rippleLetter.sub":
    "A Gota e a Serifa ficam com o Q delas e o P passa a ser uma letra a sério da Fraunces ou da DM Sans, com o bojo mais cheio e o miolo aberto. A 32px ou menos, cada uma passa para um corte pequeno mais simples.",
  "logoConcepts.concepts.rippleLetterDropFraunces.title": "Gota, Fraunces",
  "logoConcepts.concepts.rippleLetterDropFraunces.summary":
    "As ondas da Gota com um P em Fraunces Black, a haste a sair pelo Q como cauda e a gota coral na ponta.",
  "logoConcepts.concepts.rippleLetterDropFrauncesTail.title":
    "Gota, Fraunces cauda",
  "logoConcepts.concepts.rippleLetterDropFrauncesTail.summary":
    "A mesma Gota sem a gota coral, a haste do P e o traço do Q a sair juntos como uma cauda comprida de Q.",
  "logoConcepts.concepts.rippleLetterDropSans.title": "Gota, DM Sans",
  "logoConcepts.concepts.rippleLetterDropSans.summary":
    "A mesma Gota com um P pesado em DM Sans, a letra da nossa interface, tão regular como as ondas à volta dele.",
  "logoConcepts.concepts.rippleLetterDropUpright.title": "Gota, direita",
  "logoConcepts.concepts.rippleLetterDropUpright.summary":
    "Um P suave da Fraunces fica de pé no meio das ondas e o Q desenha a própria cauda, como um monograma.",
  "logoConcepts.concepts.rippleLetterSerifFraunces.title": "Serifa, Fraunces",
  "logoConcepts.concepts.rippleLetterSerifFraunces.summary":
    "O Q da Fraunces com um P da Fraunces do mesmo peso, a haste a sair do bojo onde estaria a cauda do próprio Q.",
  "logoConcepts.concepts.rippleLetterSerifSoft.title": "Serifa, suave",
  "logoConcepts.concepts.rippleLetterSerifSoft.summary":
    "Um P suave da Fraunces fica de pé dentro do bojo e o Q mantém a cauda da Fraunces, um gémeo mais quente do Itálico.",
  "logoConcepts.concepts.rippleLetterSerifItalic.title": "Serifa, itálico",
  "logoConcepts.concepts.rippleLetterSerifItalic.summary":
    "Um P em itálico da Fraunces fica dentro do bojo e o Q mantém a cauda da Fraunces, por isso as duas letras são do mesmo tipo.",
  "logoConcepts.rippleOutside.title": "P por fora",
  "logoConcepts.rippleOutside.sub":
    "O P cresce e o Q fica dentro do bojo dele, como o pulso no centro. A 32px ou menos, o Q passa a ser um ponto coral com cauda.",
  "logoConcepts.concepts.rippleOutsideNest.title": "Ninho",
  "logoConcepts.concepts.rippleOutsideNest.summary":
    "Um P direito com um Q coral inteiro pousado no bojo. Lês primeiro o P e depois o Q lá dentro.",
  "logoConcepts.concepts.rippleOutsideRings.title": "Eco",
  "logoConcepts.concepts.rippleOutsideRings.summary":
    "O bojo do P é a onda de fora, com mais dois anéis a fechar sobre o Q coral no centro.",
  "logoConcepts.concepts.rippleOutsideTail.title": "Rutura",
  "logoConcepts.concepts.rippleOutsideTail.summary":
    "A cauda do Q sai pelo bojo do P e acaba numa gota coral: a primeira ideia das Ondas virada do avesso.",
  "logoConcepts.rippleFused.title": "Fundidos",
  "logoConcepts.rippleFused.sub":
    "O bojo do P é a primeira onda do Q, por isso as duas letras partilham o mesmo centro e a haste do P é a cauda do Q.",
  "logoConcepts.concepts.rippleFusedRing.title": "Anel",
  "logoConcepts.concepts.rippleFusedRing.summary":
    "Só o bojo do P e o anel do Q, à volta do mesmo centro. O mais limpo da família em tamanho de avatar.",
  "logoConcepts.concepts.rippleFusedSpiral.title": "Espiral",
  "logoConcepts.concepts.rippleFusedSpiral.summary":
    "Uma só linha desenha o P, continua a rodar até ser o Q e sai como cauda. A cor muda onde o P se torna Q.",
  "logoConcepts.concepts.rippleFusedStack.title": "Camadas",
  "logoConcepts.concepts.rippleFusedStack.summary":
    "O bojo do P, uma onda fina e o anel do Q à volta do mesmo centro. O mais cheio dos três fundidos.",
  "logoConcepts.variants.title": "Variantes do Fio",
  "logoConcepts.variants.sub":
    "Cinco maneiras de dar profundidade ao Fio. A 32px ou menos, cada uma passa para um corte pequeno mais simples.",
  "logoConcepts.concepts.threadSignature.title": "Assinatura",
  "logoConcepts.concepts.threadSignature.summary":
    "A linha que engrossa, a cauda pousada sobre o Q e três pessoas diferentes, juntas numa só marca.",
  "logoConcepts.concepts.threadWoven.title": "Entrelaçado",
  "logoConcepts.concepts.threadWoven.summary":
    "O fio passa por cima e por baixo de si mesmo, e o Q parece atado à mão.",
  "logoConcepts.concepts.threadSwell.title": "Traço",
  "logoConcepts.concepts.threadSwell.summary":
    "A linha engrossa e afina como o Q da Fraunces, com uma pessoa atada no topo fino como um nó.",
  "logoConcepts.concepts.threadTrio.title": "Trio",
  "logoConcepts.concepts.threadTrio.summary":
    "Três pessoas, cada uma diferente, a percorrer a linha juntas. A mais legível em tamanho de avatar.",
  "logoConcepts.concepts.threadRibbon.title": "Fita",
  "logoConcepts.concepts.threadRibbon.summary":
    "A linha torna-se uma fita plana que mostra o verso onde dobra para trás, como papel dobrado.",
  // ── Rascunhos de espaços por acabar (só Admin, separador de /admin/listings)
  "listingDrafts.intro":
    "Espaços que as pessoas começaram a registar mas ainda não enviaram. Vês o nome e até onde chegaram. Oferece ajuda se uma pessoa parecer ter encontrado alguma dificuldade, ou termina os dados do negócio como um espaço da equipa que ela pode aceitar.",
  "listingDrafts.count_one": "{count} rascunho em curso",
  "listingDrafts.count_other": "{count} rascunhos em curso",
  "listingDrafts.creatorDraftsLink": "Abrir rascunhos em curso",
  "listingDrafts.empty": "Sem rascunhos por acabar, por agora.",
  "listingDrafts.loadError.title": "A lista de rascunhos não carregou",
  "listingDrafts.loadError.body":
    "Não conseguimos chegar ao servidor. Nada mudou. Tenta de novo daqui a pouco.",
  "listingDrafts.loadMore": "Carregar mais rascunhos",
  "listingDrafts.loadingMore": "A carregar…",
  "listingDrafts.untitled": "Espaço sem nome",
  "listingDrafts.path.claim": "O próprio espaço",
  "listingDrafts.path.suggest": "Sugestão de espaço",
  "listingDrafts.active": "Editado há pouco",
  "listingDrafts.stalled_one": "Parado há {count} dia",
  "listingDrafts.stalled_other": "Parado há {count} dias",
  "listingDrafts.progress": "Passo {step} de {total}: {label}",
  "listingDrafts.dates": "Começado a {started} · editado a {edited}",
  "listingDrafts.startedBy": "Começado por {name}",
  "listingDrafts.unknownOwner": "uma pessoa que entretanto saiu",
  "listingDrafts.profileCta": "Ver perfil",
  "listingDrafts.messageCta": "Escrever a {name}",
  "listingDrafts.finishCta": "Terminar como espaço da equipa",
  "listingDrafts.message.eyebrow": "Oferecer ajuda",
  "listingDrafts.message.title": "Escrever a {name}",
  "listingDrafts.message.sub":
    "Chega à conversa oficial da QueerPulse, fixada na caixa de entrada. Não faz vibrar o telemóvel.",
  "listingDrafts.message.label": "A tua mensagem",
  "listingDrafts.message.helper":
    "Já começámos por ti. Torna-a tua e mantém-na uma oferta.",
  "listingDrafts.message.template":
    "Olá, {firstName}! Vimos que começaste a registar {name} na QueerPulse. Se alguma coisa te travou, ou se quiseres ajuda para acabar, responde aqui e ajudamos. Sem pressa nenhuma.",
  "listingDrafts.message.templateUntitled":
    "Olá, {firstName}! Vimos que começaste a registar um espaço na QueerPulse. Se alguma coisa te travou, ou se quiseres ajuda para acabar, responde aqui e ajudamos. Sem pressa nenhuma.",
  "listingDrafts.message.send": "Enviar mensagem",
  "listingDrafts.message.sending": "A enviar…",
  "listingDrafts.message.cancel": "Cancelar",
  "listingDrafts.message.sent": "Enviada a {name}.",
  "listingDrafts.message.action": "enviar a tua mensagem",
  // ── Rascunhos em curso (só Admin, /admin/creator-drafts) ──────────────────
  // Eventos, comunidades, personas, trabalho no Studio e edições de espaços
  // por acabar. `missing.<kind>.<code>` dá nome ao que ainda falta; um código
  // sem chave aqui junta-se em `missing.other`.
  "creatorDrafts.title": "Rascunhos <em>em curso</em>",
  "creatorDrafts.header.title": "Rascunhos que estão <em>a nascer</em>",
  "creatorDrafts.header.sub":
    "Páginas por acabar de comunidades, personas e negócios. Abre uma para a veres como o público a veria. Se alguém parecer ter encravado, escreve-lhe",
  "creatorDrafts.filter.all": "Todos",
  "creatorDrafts.kind.persona": "Persona",
  "creatorDrafts.kind.studio_release": "Lançamento no Studio",
  "creatorDrafts.kind.studio_episode": "Episódio de podcast",
  "creatorDrafts.kind.listing": "Novo espaço",
  "creatorDrafts.kind.event": "Evento",
  "creatorDrafts.kind.listing_edit": "Edição de espaço",
  "creatorDrafts.kind.community": "Comunidade",
  "creatorDrafts.count_one": "{count} rascunho em curso",
  "creatorDrafts.count_other": "{count} rascunhos em curso",
  "creatorDrafts.untitled": "Sem título",
  "creatorDrafts.madeFor.community": "Para {name}",
  "creatorDrafts.madeFor.listing": "Para {name}",
  "creatorDrafts.madeFor.persona": "Como {name}",
  "creatorDrafts.startedBy": "Começado por {name}",
  "creatorDrafts.unknownOwner": "alguém cuja conta já não existe",
  "creatorDrafts.lastSaved": "Guardado pela última vez a {date}",
  "creatorDrafts.progress": "{done} de {total} passos",
  "creatorDrafts.moreMissing": "+{count}",
  "creatorDrafts.empty": "Neste momento ninguém tem um rascunho aberto",
  "creatorDrafts.loadError.title": "Não conseguimos carregar os rascunhos",
  "creatorDrafts.loadError.body": "Verifica a ligação e tenta outra vez",
  "creatorDrafts.loadMore": "Mostrar mais rascunhos",
  "creatorDrafts.loadingMore": "A carregar",
  "creatorDrafts.emptyKind":
    "Neste momento ninguém tem um rascunho aberto do tipo {kind}",
  "creatorDrafts.detail.eyebrow": "Rascunho em curso",
  "creatorDrafts.detail.sub":
    "Uma pré-visualização só de leitura do que o público veria se isto fosse publicado hoje",
  "creatorDrafts.detail.logged":
    "Abrir um rascunho fica anotado no Registo da plataforma",
  "creatorDrafts.detail.loadError.title": "Este rascunho não carregou",
  "creatorDrafts.detail.loadError.body": "Verifica a ligação e tenta outra vez",
  "creatorDrafts.strip.label": "Detalhes do rascunho por acabar",
  "creatorDrafts.strip.unfinished": "Por acabar",
  "creatorDrafts.strip.kind": "Tipo",
  "creatorDrafts.strip.owner": "Quem criou",
  "creatorDrafts.strip.noOwner": "Alguém cuja conta já não existe",
  "creatorDrafts.strip.lastSaved": "Última gravação",
  "creatorDrafts.strip.progress": "Progresso",
  "creatorDrafts.strip.missing": "Ainda falta",
  "creatorDrafts.strip.nothingMissing": "Já está tudo preenchido",
  "creatorDrafts.messageCta": "Escrever a {name}",
  "creatorDrafts.profileCta": "Ver perfil",
  "creatorDrafts.openLiveListing": "Abrir o espaço público",
  "creatorDrafts.backToList": "Voltar aos rascunhos em curso",
  "creatorDrafts.notFound.title": "Este rascunho já não está aqui",
  "creatorDrafts.notFound.body":
    "Pode ter sido publicado, apagado ou ficado parado tempo suficiente para expirar",
  "creatorDrafts.message.template":
    "Olá, {firstName}! Vimos que começaste {name} na QueerPulse. Se alguma coisa te travou, ou se quiseres ajuda para acabar, responde aqui e ajudamos. Sem pressa nenhuma.",
  "creatorDrafts.message.templateUntitled":
    "Olá, {firstName}! Vimos que começaste uma coisa na QueerPulse. Se alguma coisa te travou, ou se quiseres ajuda para acabar, responde aqui e ajudamos. Sem pressa nenhuma.",
  "creatorDrafts.message.editTemplate":
    "Olá, {firstName}! Vimos que tens alterações por guardar em {name} na QueerPulse. Se alguma coisa te travou, ou se quiseres ajuda para as acabar, responde aqui e ajudamos. Sem pressa nenhuma.",
  "creatorDrafts.message.editTemplateUntitled":
    "Olá, {firstName}! Vimos que tens alterações por guardar no teu espaço na QueerPulse. Se alguma coisa te travou, ou se quiseres ajuda para as acabar, responde aqui e ajudamos. Sem pressa nenhuma.",
  "creatorDrafts.preview.label":
    "Pré-visualização deste rascunho como o público o veria",
  "creatorDrafts.preview.inertToast":
    "Isto é uma pré-visualização. Aqui os botões e as ligações não fazem nada",
  "creatorDrafts.preview.episodeMissing":
    "Este episódio ainda não tem pré-visualização",
  "creatorDrafts.missing.other": "Outra coisa",
  "creatorDrafts.missing.event.what": "O que é",
  "creatorDrafts.missing.event.whenWhere": "Quando e onde",
  "creatorDrafts.missing.event.who": "Para quem é",
  "creatorDrafts.missing.event.access": "Acessibilidade",
  "creatorDrafts.missing.event.care": "Cuidado",
  "creatorDrafts.missing.community.open": "Começar",
  "creatorDrafts.missing.community.why": "Porque é que existe",
  "creatorDrafts.missing.community.who": "Para quem é",
  "creatorDrafts.missing.community.safety": "Segurança",
  "creatorDrafts.missing.community.running": "Como funciona",
  "creatorDrafts.missing.community.tone": "Tom",
  "creatorDrafts.missing.community.feeling": "Aspeto",
  "creatorDrafts.missing.community.people": "Primeiras pessoas",
  "creatorDrafts.missing.community.confirm": "Última revisão",
  "creatorDrafts.missing.persona.handle_invalid": "Endereço por corrigir",
  "creatorDrafts.missing.persona.handle_taken": "Endereço ocupado",
  "creatorDrafts.missing.persona.handle_reserved": "Endereço reservado",
  "creatorDrafts.missing.persona.handle_names_owner":
    "Endereço com o nome de quem criou",
  "creatorDrafts.missing.persona.handle_is_kind":
    "Endereço igual a um tipo de persona",
  "creatorDrafts.missing.persona.avatar_missing": "Foto de perfil",
  "creatorDrafts.missing.persona.bio_too_short": "Bio mais longa",
  "creatorDrafts.missing.persona.not_enough_items": "Mais itens",
  "creatorDrafts.missing.persona.blocked_terms": "Palavras que não publicamos",
  "creatorDrafts.missing.studio_release.studio_publish_missing_title": "Título",
  "creatorDrafts.missing.studio_release.studio_publish_missing_cover": "Capa",
  "creatorDrafts.missing.studio_release.studio_publish_missing_rights":
    "Confirmação de direitos",
  "creatorDrafts.missing.studio_release.studio_publish_missing_tracks":
    "Faixas",
  "creatorDrafts.missing.studio_release.studio_publish_tracks_pending":
    "Faixas ainda a processar",
  "creatorDrafts.missing.studio_release.studio_publish_missing_sources":
    "Ficheiros de áudio",
  // Os códigos das edições de espaços são as chaves ANCHOR do editor
  // (`listingEditMissingCodes.ts`), com as palavras do próprio formulário.
  "creatorDrafts.missing.listing_edit.name": "Nome do negócio",
  "creatorDrafts.missing.listing_edit.cats": "Categorias",
  "creatorDrafts.missing.listing_edit.hood": "Bairro",
  "creatorDrafts.missing.listing_edit.price": "Escalão de preço",
  "creatorDrafts.missing.listing_edit.blurb": "Descrição curta",
  "creatorDrafts.missing.listing_edit.tagline": "Lema",
  "creatorDrafts.missing.listing_edit.whatItIs": "Descrição",
  "creatorDrafts.missing.listing_edit.langs": "Idiomas falados",
  "creatorDrafts.missing.listing_edit.attributes": "Detalhes e comodidades",
  "creatorDrafts.missing.listing_edit.highlights": "Destaques do cartão",
  "creatorDrafts.missing.listing_edit.inclusionPractices":
    "Práticas de inclusão",
  "creatorDrafts.missing.listing_edit.saferSpacePolicyUrl":
    "Link da política de espaço seguro",
  "creatorDrafts.missing.listing_edit.langsOther": "Outros idiomas",
  "creatorDrafts.missing.listing_edit.entryMode": "Como se entra",
  "creatorDrafts.missing.listing_edit.coverPolicy": "Entrada",
  "creatorDrafts.missing.listing_edit.coverFreeBefore": "Entrada livre até",
  "creatorDrafts.missing.listing_edit.waysToPay":
    "Formas de pagamento no local",
  "creatorDrafts.missing.listing_edit.nifInvoices": "Faturas com NIF",
  "creatorDrafts.missing.listing_edit.address": "Morada",
  "creatorDrafts.missing.listing_edit.online": "Onde as pessoas o encontram",
  "creatorDrafts.missing.listing_edit.city": "Com base em",
  "creatorDrafts.missing.listing_edit.hasOnlineShop": "Também vende online",
  "creatorDrafts.missing.listing_edit.mainLink": "Link principal",
  "creatorDrafts.missing.listing_edit.moreLinks": "Mais links",
  "creatorDrafts.missing.listing_edit.fulfilment": "Como o recebem",
  "creatorDrafts.missing.listing_edit.pickupNote": "Nota de recolha",
  "creatorDrafts.missing.listing_edit.shipsFrom": "Envia a partir de",
  "creatorDrafts.missing.listing_edit.payments": "Formas de pagamento",
  "creatorDrafts.missing.listing_edit.sessionFormats": "Formatos das sessões",
  "creatorDrafts.missing.listing_edit.registration": "Registo profissional",
  "creatorDrafts.missing.listing_edit.replyNote": "Respostas e envios",
  "creatorDrafts.missing.listing_edit.whereYouWork": "Onde trabalha",
  "creatorDrafts.missing.listing_edit.meetingPoint": "Ponto de encontro",
  "creatorDrafts.missing.listing_edit.byAppointment": "Só por marcação",
  "creatorDrafts.missing.listing_edit.hours": "Horário de funcionamento",
  "creatorDrafts.missing.listing_edit.hoursNote": "Nota sobre o horário",
  "creatorDrafts.missing.listing_edit.hoursExceptions":
    "Horário em feriados e datas especiais",
  "creatorDrafts.missing.listing_edit.social": "Contactos e redes sociais",
  "creatorDrafts.missing.listing_edit.cover": "Foto de capa",
  "creatorDrafts.missing.listing_edit.photos": "Fotos",
  "creatorDrafts.missing.listing_edit.pricingMode": "O que a página mostra",
  "creatorDrafts.missing.listing_edit.services": "Serviços e preços",
  "creatorDrafts.missing.listing_edit.accessibility":
    "Respostas de acessibilidade",
  // ── Consola da descoberta no Studio (/admin/studio) ───────────────────────
  "studioAdmin.title": "Descoberta no <em>Studio</em>",
  "studioAdmin.sub":
    "Gere a página inicial do Studio: lançamento em destaque, prateleiras, cenas, Artista do mês e Novas estrelas, a página do Studio, artistas da fundação e quem entra a seguir",
  "studioAdmin.subCurator":
    "Define o lançamento em destaque, arruma as prateleiras, gere as cenas e escolhe quem entra em Artista do mês e Novas estrelas na página inicial do Studio",
  "studioAdmin.tabs.shelves": "Prateleiras",
  "studioAdmin.tabs.scenes": "Cenas",
  "studioAdmin.tabs.spotlight": "Artistas",
  "studioAdmin.loadError":
    "Não foi possível carregar a descoberta do Studio. Tenta outra vez",
  "studioAdmin.searchError": "Essa pesquisa não carregou",
  "studioAdmin.retryCta": "Tentar outra vez",
  "studioAdmin.saveError": "Essa alteração não ficou guardada. Tenta outra vez",
  "studioAdmin.forbidden": "A tua conta não pode abrir a descoberta no Studio",
  "studioAdmin.shelf.featured": "Em destaque",
  "studioAdmin.shelf.staff_picks": "Escolhas da equipa",
  "studioAdmin.shelf.new_this_week": "Novidades da semana",
  "studioAdmin.shelf.count": "{count} de {max}",
  "studioAdmin.shelf.empty": "Ainda não há nada nesta prateleira",
  "studioAdmin.shelf.full": "Esta prateleira está cheia",
  "studioAdmin.shelf.addCta.featured": "Definir lançamento em destaque",
  "studioAdmin.shelf.addCta.staff_picks": "Juntar às Escolhas da equipa",
  "studioAdmin.shelf.addCta.new_this_week": "Juntar às Novidades da semana",
  "studioAdmin.featured.replaceCta": "Trocar lançamento",
  "studioAdmin.featured.emptyBody":
    "Enquanto não escolheres um, a página inicial do Studio mostra o lançamento mais recente",
  "studioAdmin.shelf.emptyBody":
    "A página inicial do Studio esconde esta fila até juntares um lançamento",
  "studioAdmin.pick.added": "Na prateleira {age}",
  "studioAdmin.pick.notListenable":
    "Escondido de quem ouve: este lançamento não pode tocar agora",
  "studioAdmin.pick.editNoteCta": "Editar nota",
  "studioAdmin.pick.editNoteAria": "Editar nota de {title}",
  "studioAdmin.pick.addNoteCta": "Juntar nota",
  "studioAdmin.pick.addNoteAria": "Juntar nota a {title}",
  "studioAdmin.pick.removeCta": "Remover escolha",
  "studioAdmin.pick.removeAria": "Remover escolha {title} de {shelf}",
  "studioAdmin.moveUpAria": "Subir: {name}",
  "studioAdmin.moveDownAria": "Descer: {name}",
  "studioAdmin.dragAria": "Arrasta {name} para mudar a ordem",
  "studioAdmin.moved": "{name} está agora na posição {position}",
  "studioAdmin.moveEarlierCta": "Mover para antes",
  "studioAdmin.moveLaterCta": "Mover para depois",
  "studioAdmin.moveEarlierAria": "Mover para antes: {name}",
  "studioAdmin.moveLaterAria": "Mover para depois: {name}",
  "studioAdmin.pickDialog.title": "Juntar um lançamento a {shelf}",
  "studioAdmin.pickDialog.titleFeatured": "Definir o lançamento em destaque",
  "studioAdmin.pickDialog.searchLabel": "Procurar lançamentos publicados",
  "studioAdmin.pickDialog.searchHint":
    "Procura pelo título do lançamento ou pelo nome de quem o fez",
  "studioAdmin.pickDialog.searching": "A procurar",
  "studioAdmin.pickDialog.noResults": "Nenhum lançamento publicado corresponde",
  "studioAdmin.pickDialog.resultsLabel": "Lançamentos encontrados",
  "studioAdmin.pickDialog.chosen": "Escolha: {title}",
  "studioAdmin.pickDialog.noteLabel": "Nota (opcional)",
  "studioAdmin.pickDialog.noteHint":
    "Uma linha, até 140 caracteres, mostrada por baixo do lançamento",
  "studioAdmin.pickDialog.submitCta": "Juntar lançamento",
  "studioAdmin.pickDialog.submitFeaturedCta": "Pôr em destaque",
  "studioAdmin.pickDialog.chooseFirst": "Escolhe primeiro um lançamento",
  "studioAdmin.pickDialog.recentHeading": "Lançados há pouco",
  "studioAdmin.pickDialog.noRecent": "Ainda não há lançamentos publicados",
  "studioAdmin.pickDialog.clearSearchCta": "Limpar a pesquisa",
  "studioAdmin.pickDialog.chosenHeading": "A tua escolha",
  "studioAdmin.pickDialog.changeCta": "Escolher outro lançamento",
  "studioAdmin.pickDialog.replacesFeatured":
    "Isto substitui {title} no destaque",
  "studioAdmin.pickDialog.takenOnShelf": "Na prateleira",
  "studioAdmin.pickDialog.takenFeatured": "Em destaque agora",
  "studioAdmin.pickDialog.searchPlaceholder": "Título ou artista",
  "studioAdmin.pickDialog.noteCount": "{count} de {max}",
  "studioAdmin.noteDialog.saveCta": "Guardar nota",
  "studioAdmin.toast.pickAdded": "{title} está em {shelf}",
  "studioAdmin.toast.pickRemoved": "{title} saiu de {shelf}",
  "studioAdmin.toast.noteSaved": "Nota guardada",
  "studioAdmin.scenes.newCta": "Nova cena",
  "studioAdmin.scenes.empty": "Ainda não há cenas",
  "studioAdmin.scenes.activeHeading": "Ativas",
  "studioAdmin.scenes.archivedHeading": "Arquivadas",
  "studioAdmin.scenes.releaseCount_one": "{count} lançamento",
  "studioAdmin.scenes.releaseCount_other": "{count} lançamentos",
  "studioAdmin.scenes.pinnedCount_one": "{count} evento fixado",
  "studioAdmin.scenes.pinnedCount_other": "{count} eventos fixados",
  "studioAdmin.scenes.editCta": "Editar cena",
  "studioAdmin.scenes.editAria": "Editar cena {name}",
  "studioAdmin.scenes.archiveCta": "Arquivar cena",
  "studioAdmin.scenes.archiveAria": "Arquivar cena {name}",
  "studioAdmin.scenes.restoreCta": "Restaurar cena",
  "studioAdmin.scenes.restoreAria": "Restaurar cena {name}",
  "studioAdmin.scenes.manageCta": "Eventos e lançamentos",
  "studioAdmin.scenes.manageAria": "Eventos e lançamentos: {name}",
  "studioAdmin.sceneDialog.createTitle": "Nova cena",
  "studioAdmin.sceneDialog.editTitle": "Editar {name}",
  "studioAdmin.sceneDialog.nameLabel": "Nome",
  "studioAdmin.sceneDialog.cityLabel": "Cidade",
  "studioAdmin.sceneDialog.slugLabel": "Endereço",
  "studioAdmin.sceneDialog.slugHint":
    "Letras minúsculas, algarismos e hífenes simples. Deixa vazio para o criar a partir do nome",
  "studioAdmin.sceneDialog.blurbLabel": "Descrição",
  "studioAdmin.sceneDialog.blurbCount": "{count} de {max}",
  "studioAdmin.sceneDialog.coverLabel": "Capa",
  "studioAdmin.sceneDialog.coverPlaceholder": "Capa da cena",
  "studioAdmin.sceneDialog.createCta": "Criar cena",
  "studioAdmin.sceneDialog.saveCta": "Guardar cena",
  "studioAdmin.sceneDialog.nameRequired": "Dá um nome à cena",
  "studioAdmin.sceneDialog.cityRequired": "Indica a cidade",
  "studioAdmin.sceneDialog.slugInvalid":
    "Usa entre 2 e 60 letras minúsculas, algarismos e hífenes simples",
  "studioAdmin.toast.sceneCreated": "Cena {name} criada",
  "studioAdmin.toast.sceneSaved": "Cena guardada",
  "studioAdmin.toast.sceneArchived": "Cena {name} arquivada",
  "studioAdmin.toast.sceneRestored": "Cena {name} restaurada",
  "studioAdmin.sceneSheet.title": "{name}: eventos e lançamentos",
  "studioAdmin.sceneSheet.events.heading": "Eventos fixados",
  "studioAdmin.sceneSheet.events.hint":
    "Os eventos fixados aparecem ao lado dos eventos que as personas da cena indicam",
  "studioAdmin.sceneSheet.events.searchLabel": "Procurar próximos eventos",
  "studioAdmin.sceneSheet.events.resultsLabel": "Eventos encontrados",
  "studioAdmin.sceneSheet.events.noResults":
    "Nenhum próximo evento corresponde",
  "studioAdmin.sceneSheet.events.empty": "Não há eventos fixados",
  "studioAdmin.sceneSheet.events.past": "Já passou",
  "studioAdmin.sceneSheet.events.pinCta": "Fixar evento",
  "studioAdmin.sceneSheet.events.pinAria": "Fixar evento {title}",
  "studioAdmin.sceneSheet.events.unpinCta": "Desafixar evento",
  "studioAdmin.sceneSheet.events.unpinAria": "Desafixar evento {title}",
  "studioAdmin.sceneSheet.releases.heading": "Lançamentos nesta cena",
  "studioAdmin.sceneSheet.releases.empty": "Não há lançamentos nesta cena",
  "studioAdmin.sceneSheet.releases.removeCta": "Tirar da cena",
  "studioAdmin.sceneSheet.releases.removeAria": "Tirar da cena: {title}",
  "studioAdmin.sceneSheet.releases.showMore": "Mostrar mais lançamentos",
  "studioAdmin.sceneSheet.releases.loadingMore": "A carregar mais lançamentos",
  "studioAdmin.sceneSheet.releases.loadMoreError":
    "Não foi possível carregar mais lançamentos",
  "studioAdmin.toast.eventPinned": "Evento fixado",
  "studioAdmin.toast.eventUnpinned": "Evento desafixado",
  "studioAdmin.toast.releaseRemoved": "{title} saiu da cena",
  // Studio landing v2 (2026-10-28)
  "studioAdmin.tabs.landing": "Página do Studio",
  "studioAdmin.tabs.founding": "Artistas da fundação",
  "studioAdmin.tabs.waiting": "À espera do Studio",
  "studioAdmin.landing.loadError":
    "Não conseguimos carregar o conteúdo da página do Studio",
  "studioAdmin.landing.saveFailed": "Não conseguimos guardar essa alteração",
  "studioAdmin.landing.previews.heading": "Ouve primeiro",
  "studioAdmin.landing.previews.sub":
    "Faixas que a nossa equipa pede para tocar na página do Studio. Quem gere a persona recebe o pedido, e a primeira resposta decide. Tocam até 5, por esta ordem",
  "studioAdmin.landing.previews.addCta": "Pedir para tocar uma faixa",
  "studioAdmin.landing.previews.empty": "Ainda não foi pedida nenhuma faixa",
  "studioAdmin.landing.previews.full":
    "10 pedidos em aberto. Remove um para pedir outro",
  "studioAdmin.landing.previews.status.pending": "À espera da persona",
  "studioAdmin.landing.previews.status.approved": "Aprovada",
  "studioAdmin.landing.previews.status.declined": "Recusada",
  "studioAdmin.landing.previews.status.withdrawn": "Retirada",
  "studioAdmin.landing.previews.onLanding": "Na página agora",
  "studioAdmin.landing.previews.askedBy": "Pedida por {name} a {date}",
  "studioAdmin.landing.previews.answeredBy": "Respondida por {name} a {date}",
  "studioAdmin.landing.previews.showHistory": "Mostrar pedidos respondidos",
  "studioAdmin.landing.previews.hideHistory": "Esconder pedidos respondidos",
  "studioAdmin.landing.previews.removeCta": "Remover pré-escuta",
  "studioAdmin.landing.previews.removeLabel": "Remover a pré-escuta de {track}",
  "studioAdmin.landing.previews.removeConfirm.title":
    "Remover {track} da página do Studio?",
  "studioAdmin.landing.previews.removeConfirm.body":
    "Deixa de tocar dentro de um minuto. A persona não recebe mensagem.",
  "studioAdmin.landing.previews.removed": "{track} saiu da página do Studio",
  "studioAdmin.landing.previews.requested":
    "{track} foi enviada à persona para aprovação",
  "studioAdmin.landing.previews.ineligible.not_playable":
    "Não pode tocar agora",
  "studioAdmin.landing.previews.ineligible.persona_not_eligible":
    "A persona não pode aparecer",
  "studioAdmin.landing.previews.ineligible.podcast": "Episódio de podcast",
  "studioAdmin.landing.previews.ineligible.content_warnings":
    "Tem avisos de conteúdo",
  "studioAdmin.landing.previews.ineligible.explicit": "Marcada como explícita",
  "studioAdmin.landing.previews.ineligible.open_claim":
    "Com uma reclamação de direitos",
  "studioAdmin.landing.previews.ineligible.unknown": "Não pode tocar na página",
  "studioAdmin.landing.previews.notEligibleBecause":
    "Esta faixa não pode tocar na página do Studio: {reason}",
  "studioAdmin.landing.trackDialog.title": "Pedir para tocar uma faixa",
  "studioAdmin.landing.trackDialog.searchLabel": "Procurar uma faixa",
  "studioAdmin.landing.trackDialog.placeholder": "Faixa, lançamento ou persona",
  "studioAdmin.landing.trackDialog.hasOpen": "Já pedida",
  "studioAdmin.landing.trackDialog.noResults": "Nenhuma faixa corresponde",
  "studioAdmin.landing.trackDialog.askCta": "Pedir à persona",
  "studioAdmin.landing.trackDialog.askLabel": "Pedir para tocar {track}",
  "studioAdmin.landing.cards.heading": "Cartões de artista",
  "studioAdmin.landing.cards.sub":
    "Até 6 na página do Studio, primeiro artistas da fundação. Junta um cartão só depois de a pessoa concordar, com a citação exata que aceitou",
  "studioAdmin.landing.cards.addCta": "Juntar um cartão de artista",
  "studioAdmin.landing.cards.empty":
    "Ainda não há cartões. A secção fica escondida até haver 2",
  "studioAdmin.landing.cards.editCta": "Editar cartão",
  "studioAdmin.landing.cards.editLabel": "Editar o cartão de {name}",
  "studioAdmin.landing.cards.removeCta": "Remover cartão",
  "studioAdmin.landing.cards.removeLabel": "Remover o cartão de {name}",
  "studioAdmin.landing.cards.removeConfirm.title":
    "Remover o cartão de {name}?",
  "studioAdmin.landing.cards.removeConfirm.body":
    "Sai da página do Studio dentro de um minuto.",
  "studioAdmin.landing.cards.notShown":
    "Não aparece: esta persona não pode aparecer agora",
  "studioAdmin.landing.cards.consentedOn": "Consentimento a {date}",
  "studioAdmin.landing.cards.saved": "O cartão de {name} está guardado",
  "studioAdmin.landing.cards.removed": "O cartão de {name} foi removido",
  "studioAdmin.landing.cards.full":
    "A página do Studio tem no máximo 6 cartões de artista",
  "studioAdmin.landing.cardDialog.addTitle": "Juntar um cartão de artista",
  "studioAdmin.landing.cardDialog.editTitle": "Editar o cartão de {name}",
  "studioAdmin.landing.cardDialog.artistLabel": "Persona",
  "studioAdmin.landing.cardDialog.quoteLabel": "Citação (opcional)",
  "studioAdmin.landing.cardDialog.quoteHelp":
    "Nas palavras da própria pessoa, até 240 caracteres",
  "studioAdmin.landing.cardDialog.consent":
    "A pessoa artista concordou em aparecer na página do Studio, com esta citação",
  "studioAdmin.landing.cardDialog.saveCta": "Guardar cartão",
  "studioAdmin.landing.personaSearch.label": "Procurar uma persona",
  "studioAdmin.landing.personaSearch.placeholder": "Nome ou identificador",
  "studioAdmin.landing.personaSearch.hasCard": "Já tem cartão",
  "studioAdmin.landing.personaSearch.isFounding": "Artista da fundação",
  "studioAdmin.landing.personaSearch.notEligible": "Não pode aparecer",
  "studioAdmin.landing.personaSearch.noResults": "Nenhuma persona corresponde",
  "studioAdmin.landing.personaSearch.pickLabel": "Escolher {name}",
  "studioAdmin.landing.photos.heading": "Fotografias",
  "studioAdmin.landing.photos.sub":
    "Uma fotografia real de um evento do QueerPulse no topo e ao lado do manifesto. Sem ela, a página mostra a imagem habitual",
  "studioAdmin.landing.photos.slot.hero": "Fotografia do topo",
  "studioAdmin.landing.photos.slot.manifesto": "Fotografia do manifesto",
  "studioAdmin.landing.photos.empty": "Sem fotografia",
  "studioAdmin.landing.photos.addCta": "Juntar fotografia",
  "studioAdmin.landing.photos.replaceCta": "Substituir fotografia",
  "studioAdmin.landing.photos.removeCta": "Remover fotografia",
  "studioAdmin.landing.photos.removeConfirm.title": "Remover esta fotografia?",
  "studioAdmin.landing.photos.removeConfirm.body":
    "A página volta à imagem habitual dentro de um minuto.",
  "studioAdmin.landing.photos.saved": "Fotografia guardada",
  "studioAdmin.landing.photos.removed": "Fotografia removida",
  "studioAdmin.landing.photoDialog.imageLabel": "Fotografia",
  "studioAdmin.landing.photoDialog.altEnLabel": "Descrição em inglês",
  "studioAdmin.landing.photoDialog.altPtLabel": "Descrição em português",
  "studioAdmin.landing.photoDialog.altHelp":
    "O que a fotografia mostra, para quem não a vê, até 200 caracteres",
  "studioAdmin.landing.photoDialog.creditLabel": "Crédito (opcional)",
  "studioAdmin.landing.photoDialog.consent":
    "Todas as pessoas reconhecíveis nesta fotografia concordaram em aparecer na página do Studio",
  "studioAdmin.landing.photoDialog.saveCta": "Guardar fotografia",
  "studioAdmin.founding.heading": "Artistas da fundação",
  "studioAdmin.founding.sub":
    "Guardam o distintivo Artista da fundação na página até saírem desta lista, e enchem a prateleira de lançamento no início do Studio enquanto estiver ligada",
  "studioAdmin.founding.shelfLabel":
    "Mostrar a prateleira Artistas da fundação no início do Studio",
  "studioAdmin.founding.shelfHelp":
    "O distintivo fica nas páginas de artista em qualquer caso",
  "studioAdmin.founding.shelfOn":
    "A prateleira Artistas da fundação está ligada",
  "studioAdmin.founding.shelfOff":
    "A prateleira Artistas da fundação está desligada",
  "studioAdmin.founding.addCta": "Juntar artista da fundação",
  "studioAdmin.founding.addTitle": "Juntar artista da fundação",
  "studioAdmin.founding.empty": "Ainda não há artistas da fundação",
  "studioAdmin.founding.notListed":
    "Não aparece: esta persona não pode aparecer agora",
  "studioAdmin.founding.removeCta": "Remover artista da fundação",
  "studioAdmin.founding.removeLabel": "Remover {name} da fundação",
  "studioAdmin.founding.removeConfirm.title": "Remover {name} da fundação?",
  "studioAdmin.founding.removeConfirm.body":
    "O distintivo sai da página e a persona sai da prateleira de lançamento.",
  "studioAdmin.founding.added": "{name} é artista da fundação",
  "studioAdmin.founding.removed": "{name} deixou de ser artista da fundação",
  "studioAdmin.founding.addedOn": "Adicionada a {date}",
  "studioAdmin.founding.loadError":
    "A lista de artistas da fundação não carregou",
  "studioAdmin.spotlight.monthTitle": "Artista do mês",
  "studioAdmin.spotlight.monthEmpty": "Ainda não há artista do mês",
  "studioAdmin.spotlight.pickedOn": "Escolha feita a {date}",
  "studioAdmin.spotlight.stale":
    "Escolha de {month}. Escolhe quem fica em destaque este mês",
  "studioAdmin.spotlight.newStarsTitle": "Novas estrelas",
  "studioAdmin.spotlight.newStarsEmpty": "Ainda não há novas estrelas",
  "studioAdmin.spotlight.count": "{count} de 12",
  "studioAdmin.spotlight.addArtist": "Adicionar artista",
  "studioAdmin.spotlight.pickArtist": "Escolher artista",
  "studioAdmin.spotlight.changeArtist": "Mudar de artista",
  "studioAdmin.spotlight.removeArtist": "Remover artista",
  "studioAdmin.spotlight.editNote": "Editar nota",
  "studioAdmin.spotlight.notListenable":
    "Invisível para quem ouve: esta persona não tem lançamentos que se possam ouvir",
  "studioAdmin.spotlight.searchLabel":
    "Procurar artistas pelo nome ou identificador",
  "studioAdmin.spotlight.searchEmpty":
    'Nenhuma persona artística do Studio corresponde a "{q}"',
  "studioAdmin.spotlight.alreadyThere": "Já está nas Novas estrelas",
  "studioAdmin.spotlight.pickerTitleMonth": "Escolher quem é Artista do mês",
  "studioAdmin.spotlight.pickerTitleNewStars":
    "Adicionar artista às Novas estrelas",
  "studioAdmin.spotlight.noteLabel": "Nota (opcional)",
  "studioAdmin.spotlight.noteHint":
    "Uma linha, até 140 caracteres, mostrada junto à persona",
  "studioAdmin.spotlight.noteDialogTitle": "Editar a nota de {name}",
  "studioAdmin.spotlight.saveNoteCta": "Guardar nota",
  "studioAdmin.spotlight.noNote": "Sem nota",
  "studioAdmin.spotlight.chosen": "Escolha: {name}",
  "studioAdmin.spotlight.chooseFirst": "Escolhe primeiro uma persona",
  "studioAdmin.spotlight.pickAria": "Escolher {name}",
  "studioAdmin.spotlight.editNoteAria": "Editar nota de {name}",
  "studioAdmin.spotlight.removeAria": "Remover artista: {name}",
  "studioAdmin.spotlight.monthSet": "{name} é Artista do mês",
  "studioAdmin.spotlight.addedToNewStars": "{name} está nas Novas estrelas",
  "studioAdmin.spotlight.removed": "{name} saiu do destaque",
  "studioAdmin.waiting.heading": "À espera do Studio",
  "studioAdmin.waiting.sub":
    "Pessoas que pediram acesso ao Studio. Primeiro artistas, depois quem espera há mais tempo",
  "studioAdmin.waiting.counts_one": "{count} à espera, artistas: {artistCount}",
  "studioAdmin.waiting.counts_other":
    "{count} à espera, artistas: {artistCount}",
  "studioAdmin.waiting.artistChip": "Artista",
  "studioAdmin.waiting.fromInviteChip": "Entrou pela página do Studio",
  "studioAdmin.waiting.askedOn": "Pediu a {date}",
  "studioAdmin.waiting.grantCta": "Dar acesso ao Studio",
  "studioAdmin.waiting.grantLabel": "Dar acesso ao Studio a {name}",
  "studioAdmin.waiting.dismissCta": "Dispensar pedido",
  "studioAdmin.waiting.dismissLabel": "Dispensar o pedido de {name}",
  "studioAdmin.waiting.dismissConfirm.title": "Dispensar o pedido de {name}?",
  "studioAdmin.waiting.dismissConfirm.body":
    "Sai desta lista sem aviso. {name} não recebe mensagem e pode pedir outra vez.",
  "studioAdmin.waiting.granted":
    "{name} já pode usar o Studio e recebe uma notificação",
  "studioAdmin.waiting.dismissed": "O pedido de {name} foi dispensado",
  "studioAdmin.waiting.grantFailed": "Não conseguimos dar acesso ao Studio",
  "studioAdmin.waiting.dismissFailed": "Não conseguimos dispensar o pedido",
  "studioAdmin.waiting.empty": "Ninguém está à espera do Studio",
  "studioAdmin.waiting.showMore": "Mostrar mais pedidos",
  "studioAdmin.waiting.loadError":
    "Não conseguimos carregar quem está à espera do Studio",
  // ── Acesso antecipado (2026-10-20) ─────────────────────────────────────────
  // Acesso por pessoa a uma funcionalidade ainda por lançar. A secção da
  // gaveta de membro (`earlyAccess.drawer.*`, `earlyAccess.row.*`) e a lista
  // em /admin/early-access (`earlyAccess.page.*`, `earlyAccess.roster.*`).
  // `earlyAccess.feature.<key>.*` dá nome a cada chave de EARLY_ACCESS_FEATURE_KEYS.
  "earlyAccess.drawer.title": "Acesso antecipado",
  "earlyAccess.drawer.hint":
    "Ativa uma funcionalidade para esta pessoa antes do lançamento. Passa a vê-la da próxima vez que abrir a app.",
  "earlyAccess.row.on": "Ativado por {staff} a {date}",
  "earlyAccess.row.onNoStaff": "Desde {date}",
  "earlyAccess.row.off": "Inativo",
  "earlyAccess.row.toggleLabel": "{feature}: acesso antecipado",
  "earlyAccess.row.loadFailed": "Não conseguimos carregar o acesso antecipado.",
  "earlyAccess.row.retry": "Verificar de novo",
  "earlyAccess.row.saveFailed":
    "Não conseguimos guardar o acesso antecipado. Tenta de novo.",
  "earlyAccess.feature.quizshow.name": "Pulse Live",
  "earlyAccess.feature.quizshow.description":
    "Organizar jogos de quiz ao vivo em eventos e em qualquer outro lado. Para jogar basta um código",
  "earlyAccess.feature.eventBatch.name": "Adicionar um mês de eventos",
  "earlyAccess.feature.eventBatch.description":
    "Quem organiza adiciona várias datas de uma vez a partir de um dos seus eventos",
  "earlyAccess.page.title": "Acesso <em>antecipado</em>",
  "earlyAccess.page.subtitle":
    "Pessoas a testar funcionalidades antes do lançamento. A administração ativa o acesso na gaveta de cada membro, em Membros.",
  "earlyAccess.page.empty":
    "Neste momento, nenhuma funcionalidade está em acesso antecipado.",
  "earlyAccess.roster.count_one": "{count} pessoa",
  "earlyAccess.roster.count_other": "{count} pessoas",
  "earlyAccess.roster.empty":
    "Ainda ninguém tem acesso antecipado a {feature}.",
  "earlyAccess.roster.emptyCta": "Abre Membros para ativar o acesso",
  "earlyAccess.roster.grantedBy": "Ativado por {staff} a {date}",
  "earlyAccess.roster.grantedOn": "Desde {date}",
  "earlyAccess.roster.capped": "A mostrar as {limit} mais recentes de {total}.",
  "earlyAccess.roster.revokeCta": "Retirar acesso",
  "earlyAccess.roster.revokeTitle": "Retirar o acesso antecipado?",
  "earlyAccess.roster.revokeBody":
    "{name} perde o acesso a {feature} da próxima vez que abrir a app.",
  "earlyAccess.roster.revokeConfirm": "Retirar acesso",
  "earlyAccess.roster.loadFailed": "Não conseguimos carregar a lista.",
  "earlyAccess.roster.retry": "Verificar de novo",
  // ── Pulse Live: reported game (staff tools) ──
  "moderation.quizshowGame.heading": "Jogo denunciado",
  "moderation.quizshowGame.body":
    "Terminar o jogo tira toda a gente do jogo. Apagá-lo remove o jogo e as perguntas de vez",
  "moderation.quizshowGame.end": "Terminar este jogo",
  "moderation.quizshowGame.endTitle": "Terminar este jogo?",
  "moderation.quizshowGame.endBody":
    "Toda a gente que está a jogar sai do jogo. O jogo em si fica",
  "moderation.quizshowGame.ended": "Jogo terminado",
  "moderation.quizshowGame.delete": "Apagar este jogo",
  "moderation.quizshowGame.deleteTitle": "Apagar este jogo?",
  "moderation.quizshowGame.deleteBody":
    "Qualquer lobby aberto termina primeiro e depois o jogo e as perguntas desaparecem de vez",
  "moderation.quizshowGame.deleted": "Jogo apagado",
  "moderation.quizshowGame.gone": "Este jogo já não existe",
  "moderation.quizshowGame.error": "Não resultou. Tenta outra vez",
  "moderation.action.quizshowGameEnded": "Terminou um jogo do Pulse Live",
  "moderation.action.quizshowGameDeleted": "Apagou um jogo do Pulse Live",
  "moderation.action.quizshowTemplatePublished": "Publicou um modelo de quiz",
  "moderation.action.quizshowTemplateUnpublished":
    "Despublicou um modelo de quiz",
  "moderation.action.quizshowTemplateDeleted": "Apagou um modelo de quiz",
  "moderation.action.quizBadgeAttached": "Associou um crachá de quiz a um jogo",
  "moderation.action.quizBadgeDetached": "Tirou um crachá de quiz de um jogo",
  "moderation.action.quizBadgeAwardedAfterGame":
    "Deu um crachá de quiz depois do jogo",
  "moderation.action.quizGameWinRevoked":
    "Revogou a vitória de um jogo de quiz",
  "moderation.action.quizBadgeDefinitionArchived": "Arquivou um crachá de quiz",
  "moderation.action.quizBadgeDefinitionRestored":
    "Restaurou um crachá de quiz",
  "moderation.action.quizBadgeDefinitionDeleted": "Apagou um crachá de quiz",
  "governance.audit.actionType.quizshow_game_ended":
    "Jogo do Pulse Live terminado",
  "governance.audit.actionType.quizshow_game_deleted":
    "Jogo do Pulse Live apagado",
  "governance.audit.actionType.quizshow_template_published":
    "Modelo de quiz publicado",
  "governance.audit.actionType.quizshow_template_unpublished":
    "Modelo de quiz despublicado",
  "governance.audit.actionType.quizshow_template_deleted":
    "Modelo de quiz apagado",
  "governance.audit.actionType.quiz_badge_attached":
    "Associou um crachá de quiz a um jogo",
  "governance.audit.actionType.quiz_badge_detached":
    "Tirou um crachá de quiz de um jogo",
  "governance.audit.actionType.quiz_badge_awarded_after_game":
    "Deu um crachá de quiz depois do jogo",
  "governance.audit.actionType.quiz_game_win_revoked":
    "Revogou a vitória de um jogo de quiz",
  "governance.audit.actionType.quiz_badge_definition_archived":
    "Arquivou um crachá de quiz",
  "governance.audit.actionType.quiz_badge_definition_restored":
    "Restaurou um crachá de quiz",
  "governance.audit.actionType.quiz_badge_definition_deleted":
    "Apagou um crachá de quiz",
  "governance.audit.actionType.lead_persona_linked":
    "Contacto ligado a uma persona",
  "governance.audit.actionType.lead_persona_unlinked":
    "Contacto desligado de uma persona",
  "governance.audit.actionType.lead_deleted": "Contacto apagado",
  "moderation.quizshowGame.reasonLabel": "Motivo",
  "moderation.quizshowGame.reasonHint":
    "Fica guardado no registo de moderação com esta denúncia",
  "moderation.quizshowGame.reasonRequired": "Escreve primeiro um motivo",

  // Staff utilities hub and PDF toolkit (/admin/utilities)
  "utilities.breadcrumb": "Utilitários",
  "utilities.hub.title": "<em>Utilitários</em>",
  "utilities.hub.eyebrow": "Utilitários",
  "utilities.hub.header.title":
    "Pequenas tarefas com ficheiros, <em>feitas aqui</em>",
  "utilities.hub.sub":
    "Ferramentas para as tarefas do dia a dia com ficheiros. Correm no teu navegador, por isso os ficheiros ficam no teu dispositivo",
  "utilities.hub.listLabel": "Ferramentas da equipa",
  "utilities.tools.pdf.name": "Páginas de PDF",
  "utilities.tools.pdf.description":
    "Remove, roda, reordena, junta e divide as páginas de um PDF",
  "utilities.pdf.title": "Páginas de <em>PDF</em>",
  "utilities.pdf.header.title": "Edita as páginas de um <em>PDF</em>",
  "utilities.pdf.sub":
    "Abre um ou vários PDFs, remove, roda, reordena ou divide páginas e descarrega o resultado",
  "utilities.pdf.drop.title": "Larga aqui os PDFs ou escolhe ficheiros",
  "utilities.pdf.drop.titleTouch": "Escolhe PDFs para editar",
  "utilities.pdf.drop.choose": "Escolher PDFs",
  "utilities.pdf.drop.add": "Adicionar PDFs",
  "utilities.pdf.drop.active": "Larga para abrir",
  "utilities.pdf.drop.privacy":
    "Os ficheiros ficam neste dispositivo e nunca são enviados",
  "utilities.pdf.drop.inputLabel": "Ficheiros PDF",
  "utilities.pdf.drop.opening_one": "A abrir {count} ficheiro…",
  "utilities.pdf.drop.opening_other": "A abrir {count} ficheiros…",
  "utilities.pdf.files.heading": "Ficheiros abertos",
  "utilities.pdf.files.pageCount_one": "{count} página",
  "utilities.pdf.files.pageCount_other": "{count} páginas",
  "utilities.pdf.files.signedWarning":
    "Este PDF tem uma assinatura digital. Depois de o editares, a assinatura deixa de ser válida",
  "utilities.pdf.files.largeWarning":
    "Este ficheiro é grande, por isso as páginas podem demorar a aparecer e guardar pode ser lento",
  "utilities.pdf.errors.notPdf": "{fileName} não é um ficheiro PDF",
  "utilities.pdf.errors.passwordRequired":
    "{fileName} precisa de uma palavra-passe para abrir, por isso não pode ser aberto aqui",
  "utilities.pdf.errors.damaged":
    "{fileName} está danificado e não foi possível lê-lo",
  "utilities.pdf.errors.tooLarge":
    "{fileName} tem mais de {limit} MB, demasiado grande para o teu navegador",
  "utilities.pdf.errors.unreadable":
    "Não foi possível ler {fileName} do teu dispositivo. Confirma que o ficheiro ainda lá está e tenta outra vez",
  "utilities.pdf.errors.decrypterUnavailable":
    "{fileName} tem restrições de impressão ou cópia, e a parte desta ferramenta que abre esses ficheiros não carregou. Verifica a ligação e tenta outra vez",
  "utilities.pdf.errors.rendererUnavailable":
    "A parte desta ferramenta que mostra as páginas não carregou, por isso {fileName} não foi aberto. Verifica a ligação e tenta outra vez",
  "utilities.pdf.errors.buildPdf":
    "Não foi possível criar o PDF, por isso nada foi descarregado. Tenta outra vez",
  "utilities.pdf.errors.buildZip":
    "Não foi possível criar o ficheiro zip, por isso nada foi descarregado. Tenta outra vez",
  "utilities.pdf.errors.dismiss": "Fechar mensagem",
  "utilities.pdf.grid.label": "Páginas",
  "utilities.pdf.grid.keyboardHint":
    "As setas mudam de página e a barra de espaço seleciona",
  "utilities.pdf.page.label": "Página {number}",
  "utilities.pdf.page.labelWithFile": "Página {number}, de {fileName}",
  "utilities.pdf.page.thumbnailFailed":
    "Pré-visualização indisponível. Esta página é guardada na mesma",
  "utilities.pdf.page.partLabel": "Parte {number}",
  "utilities.pdf.cut.add": "Dividir depois da página {number}",
  "utilities.pdf.cut.remove": "Remover a divisão depois da página {number}",
  "utilities.pdf.selection.count_one": "{count} página selecionada",
  "utilities.pdf.selection.count_other": "{count} páginas selecionadas",
  "utilities.pdf.selection.hint":
    "Seleciona páginas para as rodar, mover ou remover",
  "utilities.pdf.selection.selectAll": "Selecionar todas as páginas",
  "utilities.pdf.selection.clear": "Limpar seleção",
  "utilities.pdf.actions.remove": "Remover páginas",
  "utilities.pdf.actions.removeBlocked":
    "Mantém pelo menos uma página. Tira uma da seleção para remover as restantes",
  "utilities.pdf.actions.rotateLeft": "Rodar para a esquerda",
  "utilities.pdf.actions.rotateRight": "Rodar para a direita",
  "utilities.pdf.actions.moveEarlier": "Mover páginas para antes",
  "utilities.pdf.actions.moveLater": "Mover páginas para depois",
  "utilities.pdf.actions.undo": "Desfazer edição",
  "utilities.pdf.actions.redo": "Refazer edição",
  "utilities.pdf.output.download": "Descarregar PDF",
  "utilities.pdf.output.split": "Dividir em ficheiros",
  "utilities.pdf.output.splitCount_one": "Dividir em {count} ficheiro",
  "utilities.pdf.output.splitCount_other": "Dividir em {count} ficheiros",
  "utilities.pdf.output.splitHint":
    "Adiciona uma divisão entre duas páginas para ativar esta opção",
  "utilities.pdf.output.everyPage": "Descarregar cada página num ficheiro",
  "utilities.pdf.output.building": "A preparar o teu ficheiro…",
  "utilities.pdf.output.startOver": "Começar de novo",
  "utilities.pdf.startOver.title": "Começar de novo?",
  "utilities.pdf.startOver.body":
    "Isto fecha todos os ficheiros e apaga as tuas edições. O que não descarregaste perde-se",
  "utilities.pdf.startOver.confirm": "Fechar ficheiros e começar de novo",
  "utilities.pdf.startOver.cancel": "Continuar a editar",
  "utilities.pdf.drag.instructions":
    "Arrasta uma página com o rato ou o dedo para a mover. Com o teclado, seleciona páginas e usa Mover páginas para antes ou Mover páginas para depois",
  "utilities.pdf.drag.start": "Pegaste na página {number}",
  "utilities.pdf.drag.over":
    "A página {number} está sobre a posição {position}",
  "utilities.pdf.drag.cancel": "A página {number} voltou à posição {position}",
  "utilities.pdf.announce.removed_one": "{count} página removida",
  "utilities.pdf.announce.removed_other": "{count} páginas removidas",
  "utilities.pdf.announce.rotated_one": "{count} página rodada",
  "utilities.pdf.announce.rotated_other": "{count} páginas rodadas",
  "utilities.pdf.announce.moved_one": "{count} página movida",
  "utilities.pdf.announce.moved_other": "{count} páginas movidas",
  "utilities.pdf.announce.added_one": "{count} página adicionada",
  "utilities.pdf.announce.added_other": "{count} páginas adicionadas",
  "utilities.pdf.announce.cutAdded": "Divisão adicionada",
  "utilities.pdf.announce.cutRemoved": "Divisão removida",
  "utilities.pdf.announce.undone": "Edição desfeita",
  "utilities.pdf.announce.redone": "Edição refeita",
  // ── Parceiros do diretório (só Admin) ─────────────────────────────────────
  "directoryPartners.heading": "Negócios parceiros",
  "directoryPartners.intro":
    "Escolhe os negócios com quem temos parceria. Aparecem numa fila no topo do diretório, por esta ordem.",
  "directoryPartners.count": "{count} de {max}",
  "directoryPartners.addCta": "Adicionar parceiro",
  "directoryPartners.full":
    "A fila leva {max} parceiros. Remove um para adicionares outro",
  "directoryPartners.empty.title": "Ainda não há parceiros",
  "directoryPartners.empty.body":
    "Adiciona um negócio e ele aparece no topo do diretório para toda a gente",
  "directoryPartners.loadError.title": "Não conseguimos carregar os parceiros",
  "directoryPartners.loadError.retryCta": "Carregar os parceiros de novo",
  "directoryPartners.row.moveUpCta": "Subir",
  "directoryPartners.row.moveUpAria": "Subir {name}",
  "directoryPartners.row.moveDownCta": "Descer",
  "directoryPartners.row.moveDownAria": "Descer {name}",
  "directoryPartners.row.editNoteCta": "Editar nota",
  "directoryPartners.row.editNoteAria": "Editar a nota de {name}",
  "directoryPartners.row.addNoteCta": "Adicionar uma nota",
  "directoryPartners.row.addNoteAria": "Adicionar uma nota a {name}",
  "directoryPartners.row.removeCta": "Remover dos parceiros",
  "directoryPartners.row.removeAria": "Remover {name} dos parceiros",
  "directoryPartners.row.dragTitle": "Arrasta {name} para outra posição",
  "directoryPartners.publicState.not_live":
    "Não aparece: o anúncio não está publicado",
  "directoryPartners.publicState.closed_for_good":
    "Não aparece: o negócio fechou de vez",
  "directoryPartners.publicState.hidden_by_owner":
    "Não aparece: quem o gere escondeu-o do diretório",
  "directoryPartners.publicState.moderated":
    "Não aparece: a moderação tirou-o do diretório",
  "directoryPartners.publicState.adult_only":
    "Não aparece: está na categoria 18+, que a fila pública deixa de fora",
  "directoryPartners.moved": "{name} está agora na posição {position}",
  "directoryPartners.toast.added": "{name} é agora parceiro",
  "directoryPartners.toast.removed": "{name} deixou de ser parceiro",
  "directoryPartners.toast.noteSaved": "Nota guardada",
  "directoryPartners.addDialog.title": "Adicionar parceiro",
  "directoryPartners.addDialog.searchLabel": "Pesquisar anúncios publicados",
  "directoryPartners.addDialog.searchPlaceholder": "Nome do negócio",
  "directoryPartners.addDialog.searchHint":
    "Só aparecem aqui anúncios que estão no diretório público",
  "directoryPartners.addDialog.idle":
    "Escreve o nome de um negócio para o encontrares",
  "directoryPartners.addDialog.searching": "A pesquisar",
  "directoryPartners.addDialog.noResults":
    "Nenhum anúncio publicado corresponde a {query}",
  "directoryPartners.addDialog.resultsLabel": "Anúncios encontrados",
  "directoryPartners.addDialog.alreadyPartner": "Já é parceiro",
  "directoryPartners.addDialog.searchErrorTitle": "A pesquisa não terminou",
  "directoryPartners.addDialog.searchRetryCta": "Pesquisar de novo",
  "directoryPartners.addDialog.chooseFirst": "Escolhe primeiro um negócio",
  "directoryPartners.addDialog.chosenHeading": "A tua escolha",
  "directoryPartners.addDialog.changeCta": "Escolher outro negócio",
  "directoryPartners.addDialog.submitCta": "Adicionar parceiro",
  "directoryPartners.noteHint":
    "Aparece no cartão do negócio na fila de parceiros. Deixa vazio para não mostrar nada",
  "directoryPartners.noteDialog.saveCta": "Guardar nota",
  "directoryPartners.error.listing_not_found":
    "Esse anúncio já não existe, por isso não pode ser adicionado",
  "directoryPartners.error.partner_not_found":
    "Esse parceiro já foi removido, talvez noutro separador. Recarrega para veres a lista atual",
  "directoryPartners.error.listing_not_live":
    "Este anúncio não está agora no diretório público, por isso não pode ser parceiro",
  "directoryPartners.error.listing_adult_only":
    "Anúncios 18+ não podem ser parceiros, porque a fila de parceiros é pública para toda a gente",
  "directoryPartners.error.already_partner": "Este negócio já é parceiro",
  "directoryPartners.error.partner_limit_reached":
    "A fila já tem {max} parceiros. Remove um para adicionares outro",
  "directoryPartners.error.note_too_long":
    "A nota tem mais de {noteMax} caracteres. Encurta-a e guarda de novo",
  "directoryPartners.error.order_mismatch":
    "A lista de parceiros mudou noutro separador, por isso voltou a ordem atual. Move de novo",
  "directoryPartners.failure.offline":
    "Estás offline, por isso isto não chegou ao QueerPulse. Verifica a ligação e tenta de novo",
  "directoryPartners.failure.timeout":
    "O QueerPulse demorou demasiado a responder. Tenta de novo",
  "directoryPartners.failure.rateLimited":
    "Fizeste muitas alterações em pouco tempo. Espera um minuto e tenta de novo",
  "directoryPartners.failure.server":
    "O nosso servidor teve um problema. A falha é nossa, tenta de novo daqui a pouco",
  "directoryPartners.failure.unreachable":
    "Não conseguimos chegar ao QueerPulse. Verifica a ligação ou tenta de novo daqui a pouco",
  "directoryPartners.failure.forbidden":
    "Só admins podem mudar os parceiros do diretório, e esta conta não é admin",
  "directoryPartners.failure.notFound":
    "Este servidor ainda não tem parceiros do diretório. Recarrega a página e avisa a equipa técnica se continuar",
  "directoryPartners.failure.restricted":
    "Não podes fazer alterações enquanto houver uma restrição de moderação na tua conta",
  "directoryPartners.failure.unknown":
    "Isto não seguiu e o servidor não indicou o motivo. Tenta de novo",

  // ── Directory wall (Admin only) ──
  "personaWall.navLabel": "Mural do diretório",
  "personaWall.title": "Mural do diretório",
  "personaWall.intro":
    "Escolhe quem aparece no topo do diretório de pessoas. Os lugares que deixares livres são preenchidos automaticamente.",
  "personaWall.picksHeading": "Personas escolhidas",
  "personaWall.count": "{count} de {max} escolhidas",
  "personaWall.phoneNote":
    "Os telemóveis mostram os primeiros 6 lugares. Uma escolha com a etiqueta “Só no computador” aparece apenas em ecrãs maiores",
  "personaWall.addCta": "Adicionar persona",
  "personaWall.full":
    "O mural já tem {max} escolhas. Remove uma para adicionares outra",
  "personaWall.empty.title": "Ainda não escolheste nenhuma persona",
  "personaWall.empty.body":
    "Todos os lugares se preenchem automaticamente até adicionares uma",
  "personaWall.loadError.title":
    "Não conseguimos carregar o mural do diretório",
  "personaWall.loadError.retryCta": "Carregar o mural de novo",
  "personaWall.row.moveUpCta": "Subir",
  "personaWall.row.moveUpAria": "Subir {name}",
  "personaWall.row.moveDownCta": "Descer",
  "personaWall.row.moveDownAria": "Descer {name}",
  "personaWall.row.removeCta": "Tirar do mural",
  "personaWall.row.removeAria": "Tirar {name} do mural",
  "personaWall.row.dragTitle": "Arrasta {name} para outra posição",
  "personaWall.row.desktopOnly": "Só no computador",
  "personaWall.state.draft": "Rascunho",
  "personaWall.state.not_open": "Não pública",
  "personaWall.state.removed": "Removida",
  "personaWall.state.taken_down": "Retirada",
  "personaWall.stateReason.draft":
    "Não está no mural: quem a gere voltou a pô-la em rascunho",
  "personaWall.stateReason.not_open":
    "Não está no mural: quem a gere tornou-a só para membros ou privada",
  "personaWall.stateReason.removed":
    "Não está no mural: a persona foi removida da QueerPulse",
  "personaWall.stateReason.taken_down":
    "Não está no mural: a moderação retirou-a",
  "personaWall.moved": "{name} está agora na posição {position}",
  "personaWall.toast.added": "{name} está no mural",
  "personaWall.toast.removed": "{name} saiu do mural",
  "personaWall.addDialog.title": "Adicionar persona",
  "personaWall.addDialog.searchLabel": "Pesquisar personas",
  "personaWall.addDialog.searchPlaceholder": "Nome ou ofício",
  "personaWall.addDialog.searchHint":
    "Só aparecem aqui personas que estão no diretório",
  "personaWall.addDialog.idle": "Escreve um nome para encontrares uma persona",
  "personaWall.addDialog.searching": "A pesquisar",
  "personaWall.addDialog.noResults":
    "Nenhuma persona do diretório corresponde a {query}",
  "personaWall.addDialog.resultsLabel": "Personas encontradas",
  "personaWall.addDialog.addResultAria": "Adicionar {name} ao mural",
  "personaWall.addDialog.alreadyPicked": "Já está no mural",
  "personaWall.addDialog.searchErrorTitle": "A pesquisa não terminou",
  "personaWall.addDialog.searchRetryCta": "Pesquisar de novo",
  "personaWall.fill.heading": "Preencher o resto",
  "personaWall.fill.intro":
    "Os lugares sem escolha enchem-se primeiro com personas com foto, por esta ordem",
  "personaWall.fill.order.endorsed.label": "Mais recomendadas",
  "personaWall.fill.order.endorsed.description":
    "Primeiro as personas com mais recomendações",
  "personaWall.fill.order.followed.label": "Mais seguidas",
  "personaWall.fill.order.followed.description":
    "Primeiro as personas com mais seguidores",
  "personaWall.fill.order.newest.label": "Mais recentes",
  "personaWall.fill.order.newest.description":
    "Primeiro as personas criadas mais recentemente",
  "personaWall.fill.order.daily_shuffle.label": "Mistura diária",
  "personaWall.fill.order.daily_shuffle.description":
    "Muda uma vez por dia, igual para toda a gente",
  "personaWall.fill.saved": "Ordem guardada",
  "personaWall.preview.heading": "Pré-visualização",
  "personaWall.preview.intro":
    "O mural como os membros o veem: as tuas escolhas e depois o preenchimento automático",
  "personaWall.preview.deviceLabel": "Tamanho da pré-visualização",
  "personaWall.preview.desktop": "Computador",
  "personaWall.preview.phone": "Telemóvel",
  "personaWall.preview.picked": "Escolhida",
  "personaWall.preview.filled": "Automática",
  "personaWall.preview.tooFew":
    "O mural precisa de pelo menos 3 personas, por isso está escondido por agora",
  "personaWall.error.full":
    "O mural já tem {max} personas. Remove uma para adicionares outra",
  "personaWall.error.alreadyPicked": "Esta persona já está no mural",
  "personaWall.error.personaNotFound":
    "Essa persona já não existe, por isso não pode ser adicionada",
  "personaWall.error.notListed.draft":
    "Esta persona está em rascunho, por isso não pode ir para o mural",
  "personaWall.error.notListed.not_open":
    "Esta persona é só para membros ou privada, por isso não pode ir para o mural",
  "personaWall.error.notListed.removed":
    "Esta persona foi removida da QueerPulse, por isso não pode ir para o mural",
  "personaWall.error.notListed.taken_down":
    "A moderação retirou esta persona, por isso não pode ir para o mural",
  "personaWall.error.notListed.unknownState":
    "Esta persona saiu do diretório: está em rascunho, é privada, foi removida ou retirada, por isso não pode ir para o mural",
  "personaWall.error.pickNotFound":
    "Essa escolha já foi removida, talvez noutro separador. A lista mostra agora o mural atual",
  "personaWall.error.reorderMismatch":
    "As escolhas mudaram noutro separador, por isso voltou a ordem atual. Move de novo",
  "personaWall.error.invalidFillOrder":
    "O servidor não conhece essa ordem. Recarrega a página e escolhe de novo",
  "personaWall.failure.offline":
    "Estás offline, por isso isto não chegou ao QueerPulse. Verifica a ligação e tenta de novo",
  "personaWall.failure.timeout":
    "O QueerPulse demorou demasiado a responder. Tenta de novo",
  "personaWall.failure.rateLimited":
    "Fizeste muitas alterações em pouco tempo. Espera um minuto e tenta de novo",
  "personaWall.failure.server":
    "O nosso servidor teve um problema. A falha é nossa, tenta de novo daqui a pouco",
  "personaWall.failure.unreachable":
    "Não conseguimos chegar ao QueerPulse. Verifica a ligação ou tenta de novo daqui a pouco",
  "personaWall.failure.forbidden":
    "Só admins podem mudar o mural do diretório, e esta conta não é admin",
  "personaWall.failure.notFound":
    "Este servidor ainda não tem o mural do diretório. Recarrega a página e avisa a equipa técnica se continuar",
  "personaWall.failure.restricted":
    "Não podes fazer alterações enquanto houver uma restrição de moderação na tua conta",
  "personaWall.failure.unknown":
    "Isto não seguiu e o servidor não indicou o motivo. Tenta de novo",
  "personaWall.header.title": "Mural do <em>diretório</em>",

  // ── Leads (Admin and music_manager_producer) ──
  "leads.title": "Contactos",
  "leads.intro":
    "Todas as pessoas que contactamos, com os links, as notas e o próximo seguimento",
  "leads.addCta": "Adicionar contacto",
  "leads.list.searchLabel": "Pesquisar contactos",
  "leads.list.searchPlaceholder": "Nome, email ou link",
  "leads.list.stageFilterLabel": "Fase",
  "leads.list.stageChipAria_one": "{stage}, {count} contacto",
  "leads.list.stageChipAria": "{stage}, {count} contactos",
  "leads.list.typeFilterLabel": "Tipo",
  "leads.list.typeAll": "Todos os tipos",
  "leads.list.dueOnly": "Seguimento pendente",
  "leads.list.followUpOn": "Seguimento a {date}",
  "leads.list.followUpOverdue": "Em atraso · {date}",
  "leads.list.lastActivity": "Última atividade {time}",
  "leads.list.noteCount_one": "{count} nota",
  "leads.list.noteCount": "{count} notas",
  "leads.list.linksLabel": "Links: {platforms}",
  "leads.list.moreLinksAria_one": "Mais {count} link",
  "leads.list.moreLinksAria": "Mais {count} links",
  "leads.list.personaLinked": "Ligado a {name}",
  "leads.list.loadMore": "Mostrar mais contactos",
  "leads.list.loadError": "Não conseguimos carregar os contactos",
  "leads.list.retryCta": "Carregar os contactos de novo",
  "leads.empty.none.title": "Ainda não há contactos",
  "leads.empty.none.body": "Adiciona a primeira pessoa que estamos a contactar",
  "leads.empty.filtered.title": "Nenhum contacto corresponde a estes filtros",
  "leads.empty.filtered.body":
    "Experimenta outro nome ou fase, ou limpa os filtros",
  "leads.empty.clearFilters": "Limpar filtros",
  "leads.column.lead": "Contacto",
  "leads.column.lastActivity": "Última atividade",
  "leads.column.followUp": "Seguimento",
  "leads.pipeline.dueCount_one": "{count} à espera",
  "leads.pipeline.dueCount": "{count} à espera",
  "leads.toolbar.count_one": "{count} contacto",
  "leads.toolbar.count": "{count} contactos",
  "leads.toolbar.showingOf": "A mostrar {shown} de {count}",
  "leads.toolbar.shown_one": "{count} contacto à vista",
  "leads.toolbar.shown": "{count} contactos à vista",
  "leads.quick.stageTriggerAria": "Fase de {name}: {stage}. Mudar fase",
  "leads.quick.stageMenuLabel": "Mover {name} para",
  "leads.quick.followUpTriggerAria": "{name}: {followUp}. Mudar seguimento",
  "leads.quick.followUpMenuLabel": "Seguimento com {name}",
  "leads.quick.setFollowUp": "Marcar seguimento",
  "leads.quick.followUp.tomorrow": "Amanhã",
  "leads.quick.followUp.inThreeDays": "Daqui a 3 dias",
  "leads.quick.followUp.nextWeek": "Daqui a uma semana",
  "leads.quick.followUp.inTwoWeeks": "Daqui a 2 semanas",
  "leads.quick.followUp.inAMonth": "Daqui a um mês",
  "leads.quick.movedToast": "{name} passou para {stage}",
  "leads.quick.followUpSetToast": "Seguimento com {name} a {date}",
  "leads.quick.followUpClearedToast": "Seguimento de {name} limpo",
  "leads.quick.undo": "Desfazer",
  "leads.quick.undone": "Alteração desfeita",
  "leads.quick.failed": "Essa alteração não ficou guardada",
  "leads.action.openLead": "Abrir {name}",
  "leads.toast.created": "{name} está nos contactos",
  "leads.toast.deleted": "{name} foi apagado",
  "leads.stage.to_contact": "Por contactar",
  "leads.stage.contacted": "Contactado",
  "leads.stage.in_talks": "Em conversa",
  "leads.stage.on_board": "A bordo",
  "leads.stage.not_now": "Agora não",
  "leads.type.artist": "Artista",
  "leads.type.dj": "DJ",
  "leads.type.band": "Banda",
  "leads.type.venue": "Espaço",
  "leads.type.promoter": "Promotor",
  "leads.type.collective": "Coletivo",
  "leads.type.business": "Negócio",
  "leads.type.other": "Outro",
  "leads.platform.instagram": "Instagram",
  "leads.platform.tiktok": "TikTok",
  "leads.platform.soundcloud": "SoundCloud",
  "leads.platform.spotify": "Spotify",
  "leads.platform.bandcamp": "Bandcamp",
  "leads.platform.youtube": "YouTube",
  "leads.platform.facebook": "Facebook",
  "leads.platform.x": "X",
  "leads.platform.residentAdvisor": "Resident Advisor",
  "leads.platform.mixcloud": "Mixcloud",
  "leads.platform.website": "Site",
  "leads.field.name": "Nome",
  "leads.field.type": "Tipo",
  "leads.field.typePlaceholder": "Escolhe um tipo",
  "leads.field.stage": "Fase",
  "leads.field.location": "Localização",
  "leads.field.locationPlaceholder": "Cidade ou zona",
  "leads.field.email": "Email",
  "leads.field.phone": "Telefone",
  "leads.field.links": "Links",
  "leads.form.subtitle":
    "Alguém que estamos a contactar. Basta um nome e um tipo para começar",
  "leads.form.sectionAbout": "Sobre o contacto",
  "leads.form.sectionContact": "Como contactar",
  "leads.form.sectionFollowUp": "Seguimento",
  "leads.form.emailPlaceholder": "nome@exemplo.com",
  "leads.form.phonePlaceholder": "+351 912 345 678",
  "leads.field.linksHint":
    "Cola qualquer link e reconhecemos a plataforma pelo endereço",
  "leads.field.linkLabel": "Link {position}",
  "leads.field.linkPlaceholder": "instagram.com/nome",
  "leads.field.openLinkAria": "Abrir o link {position} num novo separador",
  "leads.field.removeLinkAria": "Remover o link {position}",
  "leads.field.addLink": "Adicionar link",
  "leads.field.linksFull": "Um contacto tem no máximo {max} links",
  "leads.field.followUp": "Data de seguimento",
  "leads.field.followUpHint": "Neste dia o contacto sobe para o topo da lista",
  "leads.field.firstNote": "Primeira nota",
  "leads.field.firstNoteHint":
    "Opcional. Como se conheceram e sobre o que falaram",
  "leads.addDialog.title": "Adicionar contacto",
  "leads.addDialog.submit": "Adicionar contacto",
  "leads.details.heading": "Detalhes",
  "leads.details.save": "Guardar alterações",
  "leads.details.cancel": "Cancelar",
  "leads.details.edit": "Editar detalhes",
  "leads.details.notAdded": "Por preencher",
  "leads.details.followUpDue": "Pendente desde {date}",
  "leads.details.followUpDueToday": "Para hoje",
  "leads.details.followUpOverdue": "Em atraso desde {date}",
  "leads.details.stageSavesOnPick": "A fase fica guardada assim que a escolhes",
  "leads.details.opensInNewTab": "abre num novo separador",
  "leads.details.addedOn": "Adicionado a {date}",
  "leads.details.changedOn": "Última alteração a {date}",
  "leads.details.saved": "Alterações guardadas",
  "leads.details.stageSaved": "Passou para {stage}",
  "leads.details.clearFollowUp": "Limpar seguimento",
  "leads.details.emailAction": "Enviar email a {name}",
  "leads.details.phoneAction": "Ligar a {name}",
  "leads.persona.heading": "Persona",
  "leads.persona.none":
    "Ainda sem persona ligada. Liga uma quando entrarem no QueerPulse",
  "leads.persona.linkCta": "Ligar persona",
  "leads.persona.unlinkCta": "Desligar persona",
  "leads.persona.openAria": "Abrir {name} num novo separador",
  "leads.persona.moveToOnBoardPrompt":
    "Persona ligada. A fase continua a ser {stage}",
  "leads.persona.moveToOnBoard": "Passar para A bordo",
  "leads.persona.linkedToast": "{name} está ligada a este contacto",
  "leads.persona.unlinkedToast": "{name} já não está ligada",
  "leads.persona.state.draft":
    "Já não é pública: quem a gere voltou a pô-la em rascunho",
  "leads.persona.state.not_open":
    "Já não é pública: quem a gere tornou-a só para membros ou privada",
  "leads.persona.state.removed":
    "Já não é pública: esta persona foi removida do QueerPulse",
  "leads.persona.state.taken_down":
    "Já não é pública: a moderação retirou esta persona",
  "leads.personaDialog.title": "Ligar persona",
  "leads.personaDialog.searchLabel": "Pesquisar personas",
  "leads.personaDialog.searchPlaceholder": "Nome ou @handle",
  "leads.personaDialog.searchHint":
    "Só aparecem aqui personas listadas no diretório público",
  "leads.personaDialog.idle":
    "Escreve um nome ou @handle para encontrares uma persona",
  "leads.personaDialog.searching": "A pesquisar",
  "leads.personaDialog.noResults":
    "Nenhuma persona listada corresponde a {query}",
  "leads.personaDialog.resultsLabel": "Personas encontradas",
  "leads.personaDialog.chooseAria": "Ligar {name} a este contacto",
  "leads.personaDialog.linkedElsewhere": "Ligada a {name}",
  "leads.personaDialog.searchErrorTitle": "A pesquisa não terminou",
  "leads.personaDialog.retryCta": "Pesquisar de novo",
  "leads.history.heading": "Histórico",
  "leads.history.composerLabel": "Nova nota",
  "leads.history.composerPlaceholder": "O que aconteceu e o que vem a seguir",
  "leads.history.noteCounter": "{used} de {max}",
  "leads.history.addNote": "Adicionar nota",
  "leads.history.editNote": "Editar nota",
  "leads.history.deleteNote": "Apagar nota",
  "leads.history.saveNote": "Guardar nota",
  "leads.history.noteEditLabel": "Editar esta nota",
  "leads.history.edited": "editada",
  "leads.history.unknownAuthor": "Alguém que já não está na equipa",
  "leads.history.created": "{author} adicionou este contacto em {stage}",
  "leads.history.stageChanged": "{author} passou isto de {from} para {to}",
  "leads.history.personaLinked": "{author} ligou {persona}",
  "leads.history.personaUnlinked": "{author} desligou {persona}",
  "leads.history.personaGoneLinked":
    "{author} ligou uma persona que já não está disponível",
  "leads.history.personaGoneUnlinked":
    "{author} desligou uma persona que já não está disponível",
  "leads.history.deleteConfirm.title": "Apagar esta nota",
  "leads.history.deleteConfirm.body": "A nota sai do histórico de vez",
  "leads.delete.heading": "Apagar contacto",
  "leads.delete.body": "Apagar remove este contacto e todo o histórico de vez",
  "leads.delete.cta": "Apagar contacto",
  "leads.delete.confirmTitle": "Apagar {name}",
  "leads.delete.confirmBody":
    "{name} e todas as notas, mudanças de fase e ligações a personas do histórico vão ser apagadas de vez. Não dá para desfazer",
  "leads.delete.confirmCta": "Apagar contacto",
  "leads.page.backCta": "Voltar aos contactos",
  "leads.page.notFound.title": "Este contacto já não está aqui",
  "leads.page.notFound.body":
    "Alguém o apagou, talvez noutro separador, ou o link tem uma gralha",
  "leads.page.loadError.title": "Não conseguimos carregar este contacto",
  "leads.page.loadError.retryCta": "Carregar o contacto de novo",
  "leads.error.notFound": "Este contacto foi apagado, talvez noutro separador",
  "leads.error.nameRequired": "Dá um nome a este contacto",
  "leads.error.nameTooLong": "Os nomes têm no máximo {max} caracteres",
  "leads.error.typeInvalid": "Escolhe um dos tipos da lista",
  "leads.error.stageInvalid": "Escolhe uma das fases da lista",
  "leads.error.locationTooLong":
    "As localizações têm no máximo {max} caracteres",
  "leads.error.emailInvalid":
    "Este endereço de email não é válido. Verifica se tem gralhas",
  "leads.error.emailTaken": "{name} já tem este email",
  "leads.error.phoneTooLong":
    "Os números de telefone têm no máximo {max} caracteres",
  "leads.error.linkInvalid":
    "Isto não é um endereço web. Os links começam por http:// ou https://",
  "leads.error.linkTooLong": "Os links têm no máximo {max} caracteres",
  "leads.error.tooManyLinks":
    "Um contacto tem no máximo {max} links. Remove um para adicionares outro",
  "leads.error.linkTaken": "{name} já tem este link",
  "leads.error.followUpInvalid":
    "Escolhe um dia real entre 2000 e 2100 para o seguimento",
  "leads.error.personaNotFound":
    "Essa persona já não existe, por isso não pode ser ligada",
  "leads.error.personaNotListed.draft":
    "Esta persona está em rascunho, por isso não pode ser ligada",
  "leads.error.personaNotListed.not_open":
    "Esta persona é só para membros ou privada, por isso não pode ser ligada",
  "leads.error.personaNotListed.removed":
    "Esta persona foi removida do QueerPulse, por isso não pode ser ligada",
  "leads.error.personaNotListed.taken_down":
    "A moderação retirou esta persona, por isso não pode ser ligada",
  "leads.error.personaNotListed.unknownState":
    "Esta persona saiu do diretório público: está em rascunho, é privada, foi removida ou retirada, por isso não pode ser ligada",
  "leads.error.personaTaken": "Esta persona já está ligada a {name}",
  "leads.error.noteEmpty": "Escreve alguma coisa antes de adicionares a nota",
  "leads.error.noteTooLong": "As notas têm no máximo {max} caracteres",
  "leads.error.noteNotFound":
    "Esta nota foi apagada, talvez noutro separador. O histórico mostra agora o que resta",
  "leads.error.noteNotYours":
    "Só quem escreveu a nota ou um admin pode mudá-la",
  "leads.error.entryNotEditable":
    "Só as notas podem ser editadas ou apagadas. As linhas de fase e de persona ficam como registo",
  "leads.error.cursorInvalid":
    "A lista mudou enquanto paginavas. Carrega os contactos de novo",
  "leads.error.entryNotFound":
    "Esta mudança de fase já não está no histórico do contacto, por isso não há nada para desfazer",
  "leads.error.entryNotRevertible.not_stage_change":
    "Só uma mudança de fase pode ser desfeita desta forma",
  "leads.error.entryNotRevertible.not_newest":
    "Alguém mudou este contacto de fase depois de ti, por isso esta mudança já não pode ser desfeita",
  "leads.error.entryNotRevertible.stage_moved":
    "A fase deste contacto voltou a mudar entretanto, por isso esta mudança já não pode ser desfeita",
  "leads.error.entryNotRevertible.not_yours":
    "Só quem fez esta mudança de fase ou um admin a pode desfazer",
  "leads.error.entryNotRevertible.too_old":
    "As mudanças de fase só podem ser desfeitas durante 10 minutos. Muda o contacto de fase outra vez na sua linha",
  "leads.error.entryNotRevertible.unknownReason":
    "Esta mudança de fase já não pode ser desfeita",
  "leads.failure.offline":
    "Estás offline, por isso isto não chegou ao QueerPulse. Verifica a ligação e tenta de novo",
  "leads.failure.timeout":
    "O QueerPulse demorou demasiado a responder. Tenta de novo",
  "leads.failure.rateLimited":
    "Fizeste muitas alterações em pouco tempo. Espera um minuto e tenta de novo",
  "leads.failure.server":
    "O nosso servidor teve um problema. A falha é nossa, tenta de novo daqui a pouco",
  "leads.failure.unreachable":
    "Não conseguimos chegar ao QueerPulse. Verifica a ligação ou tenta de novo daqui a pouco",
  "leads.failure.forbidden":
    "Os contactos estão abertos a admins e à função Gestão e produção musical, e esta conta não tem nenhuma das duas",
  "leads.failure.notFound":
    "Este servidor ainda não tem contactos. Recarrega a página e avisa a equipa técnica se continuar",
  "leads.failure.restricted":
    "Não podes fazer alterações enquanto houver uma restrição de moderação na tua conta",
  "leads.failure.unknown":
    "Isto não seguiu e o servidor não indicou o motivo. Tenta de novo",
  // Leads: staff in charge (assignees contract, sections 4 and 9)
  "leads.assignees.heading": "Responsáveis",
  "leads.assignees.none": "Ainda não há responsáveis",
  "leads.assignees.assignCta": "Atribuir equipa",
  "leads.assignees.unassign": "Remover",
  "leads.assignees.unassignAria": "Remover {name}",
  "leads.assignees.unassignSelfAria": "Remover-te",
  "leads.assignees.you": "Tu",
  "leads.assignees.pickerListLabel": "Equipa com acesso aos contactos",
  "leads.assignees.searchLabel": "Procurar na equipa",
  "leads.assignees.searchPlaceholder": "Procura pelo nome",
  "leads.assignees.previewHint":
    "Procura para encontrares mais pessoas da equipa",
  "leads.assignees.searchEmpty":
    "Ninguém da equipa com acesso aos contactos corresponde a {query}",
  "leads.assignees.capReached":
    "Um contacto pode ter até {max} responsáveis. Remove alguém para adicionares outra pessoa",
  "leads.assignees.loadError": "Não conseguimos carregar a lista da equipa",
  "leads.assignees.retry": "Carregar a lista da equipa outra vez",
  "leads.assignees.close": "Fechar",
  "leads.assignees.assignedToast": "{name} é responsável por este contacto",
  "leads.assignees.assignedSelfToast": "És responsável por este contacto",
  "leads.assignees.unassignedToast": "{name} deixou de ser responsável",
  "leads.assignees.unassignedSelfToast": "Deixaste de ser responsável",
  "leads.list.assigneeFilterLabel": "Responsáveis",
  "leads.list.assignee.everyone": "Todos",
  "leads.list.assignee.me": "Atribuídos a mim",
  "leads.list.assignee.me_or_unassigned": "Meus e sem responsável",
  "leads.list.assignee.unassigned": "Sem responsável",
  "leads.list.assigneesAria": "Responsáveis: {names}",
  "leads.list.assigneesMoreAria": "Responsáveis: {names} e mais {count}",
  "leads.list.assigneesMore": "+{count}",
  "leads.empty.mine.title": "Não tens contactos atribuídos",
  "leads.empty.mine.body":
    "Os contactos pelos quais ficares responsável aparecem aqui",
  "leads.empty.mineAndUnassigned.title":
    "Não há contactos teus nem sem responsável",
  "leads.empty.unassigned.title": "Todos os contactos têm responsável",
  "leads.empty.showEveryone": "Mostrar todos",
  "leads.history.assigneeAdded": "{author} atribuiu este contacto a {subject}",
  "leads.history.assigneeAddedSelf":
    "{author} ficou responsável por este contacto",
  "leads.history.assigneeRemoved":
    "{author} removeu {subject} dos responsáveis",
  "leads.history.assigneeRemovedSelf": "{author} saiu dos responsáveis",
  "leads.history.assigneeAccessEnded":
    "{subject} saiu dos responsáveis quando perdeu o acesso aos contactos",
  "leads.history.assigneeAccessEndedGone":
    "Alguém que já não está na equipa saiu dos responsáveis quando perdeu o acesso aos contactos",
  "leads.history.unknownSubject": "alguém que já não está na equipa",
  "leads.error.assignedToInvalid":
    "Esta vista de responsáveis não existe. Escolhe Todos, Atribuídos a mim, Meus e sem responsável ou Sem responsável",
  "leads.error.assigneeNotFound":
    "Esta conta já não existe, por isso não pode ficar responsável",
  "leads.error.assigneeNotStaff.no_access":
    "Esta pessoa não tem acesso aos contactos, por isso não pode ficar responsável",
  "leads.error.assigneeNotStaff.suspended":
    "Esta conta está suspensa, por isso não pode ficar responsável",
  "leads.error.assigneeNotStaff.deactivated":
    "Esta conta está desativada, por isso não pode ficar responsável",
  "leads.error.assigneeNotStaff.unknownReason":
    "Esta pessoa não pode ficar responsável porque a conta ou o acesso aos contactos mudou",
  "leads.error.tooManyAssignees":
    "Um contacto pode ter até {max} responsáveis. Remove alguém primeiro",

  // Cultural Production (contract 2026-11-20)
  "culturalProduction.title": "Produção cultural",
  "culturalProduction.intro":
    "Planeia os eventos do QueerPulse com a equipa: partilha ideias, divide o trabalho em tarefas e mantém um guia para cada tipo de evento.",
  "culturalProduction.tabs.label": "Secções da produção cultural",
  "culturalProduction.tabs.ideas": "Ideias",
  "culturalProduction.tabs.tasks": "Tarefas",
  "culturalProduction.tabs.guides": "Guias",
  "culturalProduction.tabs.tasksDueAria_one":
    "{count} tarefa tua termina hoje ou está em atraso",
  "culturalProduction.tabs.tasksDueAria_other":
    "{count} tarefas tuas terminam hoje ou estão em atraso",
  "culturalProduction.eventType.board_game_night":
    "Noite de jogos de tabuleiro",
  "culturalProduction.eventType.quiz_night": "Noite de quiz",
  "culturalProduction.eventType.music_night": "Noite de música",
  "culturalProduction.eventType.film_night": "Noite de cinema",
  "culturalProduction.eventType.workshop": "Oficina",
  "culturalProduction.eventType.talk": "Conversa",
  "culturalProduction.eventType.party": "Festa",
  "culturalProduction.eventType.other": "Outro",
  "culturalProduction.ideaStatus.new": "Nova",
  "culturalProduction.ideaStatus.exploring": "A explorar",
  "culturalProduction.ideaStatus.planned": "Planeada",
  "culturalProduction.ideaStatus.parked": "Em pausa",
  "culturalProduction.taskStatus.todo": "Por fazer",
  "culturalProduction.taskStatus.doing": "Em curso",
  "culturalProduction.taskStatus.done": "Feita",
  "culturalProduction.guides.locale.en": "Inglês",
  "culturalProduction.guides.locale.pt": "Português",
  "culturalProduction.common.cancel": "Cancelar",
  "culturalProduction.common.saving": "A guardar",
  "culturalProduction.common.close": "Fechar",
  "culturalProduction.common.formerTeamMember":
    "Alguém que já não está na equipa",
  "culturalProduction.ideas.addCta": "Adicionar ideia",
  "culturalProduction.ideas.toolbarLabel": "Filtrar ideias",
  "culturalProduction.ideas.filter.statusLabel": "Estado",
  "culturalProduction.ideas.filter.allStatuses": "Todas",
  "culturalProduction.ideas.filter.eventTypeLabel": "Tipo de evento",
  "culturalProduction.ideas.filter.allEventTypes": "Todos os tipos de evento",
  "culturalProduction.ideas.count_one": "{count} ideia",
  "culturalProduction.ideas.count_other": "{count} ideias",
  "culturalProduction.ideas.empty.title": "Ainda não há ideias",
  "culturalProduction.ideas.empty.body":
    "Adiciona a primeira, grande ou pequena, e a equipa pode apoiá-la",
  "culturalProduction.ideas.emptyFiltered.title":
    "Nenhuma ideia corresponde a estes filtros",
  "culturalProduction.ideas.clearFilters": "Limpar filtros",
  "culturalProduction.ideas.truncated": "A mostrar as 500 ideias mais recentes",
  "culturalProduction.ideas.loadError.title":
    "Não conseguimos carregar as ideias",
  "culturalProduction.ideas.loadError.retryCta": "Carregar as ideias outra vez",
  "culturalProduction.ideas.card.openAria": "Abrir a ideia {title}",
  "culturalProduction.ideas.card.backers_one": "{count} pessoa alinha",
  "culturalProduction.ideas.card.backers_other": "{count} pessoas alinham",
  "culturalProduction.ideas.card.comments_one": "{count} comentário",
  "culturalProduction.ideas.card.comments_other": "{count} comentários",
  "culturalProduction.ideas.card.tasks_one": "{count} tarefa",
  "culturalProduction.ideas.card.tasks_other": "{count} tarefas",
  "culturalProduction.ideas.byline": "Adicionada por {name} a {date}",
  "culturalProduction.ideas.bylineUnknown":
    "Adicionada a {date} por alguém que já não está na equipa",
  "culturalProduction.ideas.form.addTitle": "Adicionar uma ideia",
  "culturalProduction.ideas.form.editTitle": "Editar ideia",
  "culturalProduction.ideas.form.titleLabel": "Título",
  "culturalProduction.ideas.form.titlePlaceholder":
    "Bingo drag num bar nos Anjos",
  "culturalProduction.ideas.form.descriptionLabel": "Descrição",
  "culturalProduction.ideas.form.descriptionHint":
    "O que é, para quem é e o que já sabes",
  "culturalProduction.ideas.form.eventTypeLabel": "Tipo de evento",
  "culturalProduction.ideas.form.statusLabel": "Estado",
  "culturalProduction.ideas.form.characterCount": "{count} de {max} caracteres",
  "culturalProduction.ideas.form.saveAddCta": "Adicionar ideia",
  "culturalProduction.ideas.form.saveEditCta": "Guardar ideia",
  "culturalProduction.ideas.form.addedToast": "Ideia adicionada",
  "culturalProduction.ideas.form.savedToast": "Ideia guardada",
  "culturalProduction.ideas.drawer.label": "Ideia",
  "culturalProduction.ideas.drawer.statusLabel": "Estado",
  "culturalProduction.ideas.drawer.editCta": "Editar ideia",
  "culturalProduction.ideas.drawer.deleteCta": "Apagar ideia",
  "culturalProduction.ideas.drawer.deleteConfirmTitle": "Apagar esta ideia?",
  "culturalProduction.ideas.drawer.deleteConfirmBody":
    "Os comentários vão com ela. As tarefas ligadas a ela ficam na lista de tarefas.",
  "culturalProduction.ideas.drawer.deletedToast": "Ideia apagada",
  "culturalProduction.ideas.drawer.backersHeading": "Quem alinha",
  "culturalProduction.ideas.drawer.backCta": "Alinho",
  "culturalProduction.ideas.drawer.backersNone":
    "Ainda ninguém alinhou. Sê a primeira pessoa",
  "culturalProduction.ideas.drawer.linkedTasksHeading": "Tarefas desta ideia",
  "culturalProduction.ideas.drawer.linkedTasksNone":
    "Ainda não há tarefas. Adiciona uma para pôr isto a andar",
  "culturalProduction.ideas.drawer.addTaskCta": "Adicionar tarefa",
  "culturalProduction.ideas.drawer.commentsHeading": "Comentários",
  "culturalProduction.ideas.drawer.commentsNone": "Ainda não há comentários",
  "culturalProduction.ideas.drawer.commentLabel": "Adicionar um comentário",
  "culturalProduction.ideas.drawer.commentPlaceholder":
    "Partilha uma ideia, um contacto ou uma pergunta",
  "culturalProduction.ideas.drawer.commentCta": "Publicar comentário",
  "culturalProduction.ideas.drawer.commentDeleteCta": "Apagar comentário",
  "culturalProduction.ideas.drawer.commentDeleteAria":
    "Apagar o comentário de {date}",
  "culturalProduction.ideas.drawer.commentDeleteConfirmTitle":
    "Apagar este comentário?",
  "culturalProduction.ideas.drawer.commentDeletedToast": "Comentário apagado",
  "culturalProduction.ideas.drawer.notFound": "Esta ideia já não está aqui",
  "culturalProduction.ideas.drawer.loadError.title":
    "Não conseguimos carregar esta ideia",
  "culturalProduction.ideas.drawer.loadError.retryCta":
    "Carregar a ideia outra vez",
  "culturalProduction.tasks.addCta": "Adicionar tarefa",
  "culturalProduction.tasks.toolbarLabel": "Filtrar tarefas",
  "culturalProduction.tasks.assigneeFilterLabel": "Atribuídas a",
  "culturalProduction.tasks.assignee.everyone": "Toda a gente",
  "culturalProduction.tasks.assignee.me": "Atribuídas a mim",
  "culturalProduction.tasks.assignee.unassigned": "Sem responsável",
  "culturalProduction.tasks.statusFilterLabel": "Estado",
  "culturalProduction.tasks.statusView.open": "Abertas",
  "culturalProduction.tasks.statusView.all": "Todas",
  "culturalProduction.tasks.statusView.withCount": "{status} ({count})",
  "culturalProduction.tasks.count_one": "{count} tarefa",
  "culturalProduction.tasks.count_other": "{count} tarefas",
  "culturalProduction.tasks.columns.task": "Tarefa",
  "culturalProduction.tasks.columns.due": "Prazo",
  "culturalProduction.tasks.columns.status": "Estado",
  "culturalProduction.tasks.columns.assignees": "Responsáveis",
  "culturalProduction.tasks.group.toggleAria_one": "{status}, {count} tarefa",
  "culturalProduction.tasks.group.toggleAria_other":
    "{status}, {count} tarefas",
  "culturalProduction.tasks.truncated": "A mostrar as primeiras 500 tarefas",
  "culturalProduction.tasks.loadError.title":
    "Não conseguimos carregar as tarefas",
  "culturalProduction.tasks.loadError.retryCta":
    "Carregar as tarefas outra vez",
  "culturalProduction.tasks.empty.title": "Ainda não há tarefas",
  "culturalProduction.tasks.empty.body":
    "Adiciona uma tarefa ou cria as tarefas de um evento a partir de um guia",
  "culturalProduction.tasks.empty.guidesCta": "Abrir os guias",
  "culturalProduction.tasks.empty.mine.title": "Não tens nada atribuído",
  "culturalProduction.tasks.empty.mine.body":
    "As tarefas que te atribuírem aparecem aqui",
  "culturalProduction.tasks.empty.unassigned.title":
    "Todas as tarefas têm responsável",
  "culturalProduction.tasks.empty.filtered.title":
    "Nenhuma tarefa corresponde a estes filtros",
  "culturalProduction.tasks.empty.showEveryone": "Mostrar toda a gente",
  "culturalProduction.tasks.empty.clearFilters": "Limpar filtros",
  "culturalProduction.tasks.row.openAria": "Abrir a tarefa {title}",
  "culturalProduction.tasks.row.statusLabel": "Estado de {title}",
  "culturalProduction.tasks.row.due": "Prazo: {date}",
  "culturalProduction.tasks.row.dueToday": "Termina hoje",
  "culturalProduction.tasks.row.overdue": "Em atraso desde {date}",
  "culturalProduction.tasks.row.noDue": "Sem prazo",
  "culturalProduction.tasks.row.done": "Feita a {date}",
  "culturalProduction.tasks.row.forEvent": "Para o evento de {date}",
  "culturalProduction.tasks.row.fromGuide": "Guia: {title}",
  "culturalProduction.tasks.row.fromIdea": "Ideia: {title}",
  "culturalProduction.tasks.row.hasNotes": "Tem notas",
  "culturalProduction.tasks.row.unassigned": "Sem responsável",
  "culturalProduction.tasks.row.assigneesAria": "Atribuída a {names}",
  "culturalProduction.tasks.row.assigneesMore": "+{count}",
  "culturalProduction.tasks.statusToast": "Passou para {status}",
  "culturalProduction.tasks.form.addTitle": "Adicionar uma tarefa",
  "culturalProduction.tasks.form.titleLabel": "Título",
  "culturalProduction.tasks.form.titlePlaceholder":
    "Reservar o espaço para a noite de quiz",
  "culturalProduction.tasks.form.notesLabel": "Notas",
  "culturalProduction.tasks.form.notesHint":
    "Links, contactos, tudo o que a próxima pessoa precisa",
  "culturalProduction.tasks.form.dueLabel": "Prazo",
  "culturalProduction.tasks.form.dueClearCta": "Limpar prazo",
  "culturalProduction.tasks.form.statusLabel": "Estado",
  "culturalProduction.tasks.form.assigneesLabel": "Atribuída a",
  "culturalProduction.tasks.form.assignCta": "Atribuir equipa",
  "culturalProduction.tasks.form.ideaLabel": "Ideia",
  "culturalProduction.tasks.form.ideaNone": "Sem ideia ligada",
  "culturalProduction.tasks.form.guideLabel": "Guia",
  "culturalProduction.tasks.form.guideNone": "Sem guia ligado",
  "culturalProduction.tasks.form.saveAddCta": "Adicionar tarefa",
  "culturalProduction.tasks.form.saveEditCta": "Guardar tarefa",
  "culturalProduction.tasks.form.addedToast": "Tarefa adicionada",
  "culturalProduction.tasks.form.savedToast": "Tarefa guardada",
  "culturalProduction.tasks.drawer.label": "Tarefa",
  "culturalProduction.tasks.drawer.byline": "Adicionada por {name} a {date}",
  "culturalProduction.tasks.drawer.bylineUnknown":
    "Adicionada a {date} por alguém que já não está na equipa",
  "culturalProduction.tasks.drawer.deleteCta": "Apagar tarefa",
  "culturalProduction.tasks.drawer.deleteConfirmTitle": "Apagar esta tarefa?",
  "culturalProduction.tasks.drawer.deleteConfirmBody":
    "As notas e as atribuições vão com ela.",
  "culturalProduction.tasks.drawer.deletedToast": "Tarefa apagada",
  "culturalProduction.tasks.drawer.discardTitle":
    "Descartar as alterações a esta tarefa?",
  "culturalProduction.tasks.drawer.discardCta": "Descartar alterações",
  "culturalProduction.tasks.drawer.keepEditingCta": "Continuar a editar",
  "culturalProduction.tasks.drawer.notFound": "Esta tarefa já não está aqui",
  "culturalProduction.tasks.drawer.loadError.title":
    "Não conseguimos carregar esta tarefa",
  "culturalProduction.tasks.drawer.loadError.retryCta":
    "Carregar a tarefa outra vez",
  "culturalProduction.staff.pickerListLabel":
    "Pessoas com acesso à produção cultural",
  "culturalProduction.staff.searchLabel": "Procurar na equipa",
  "culturalProduction.staff.searchPlaceholder": "Procura pelo nome",
  "culturalProduction.staff.previewHint":
    "Procura para encontrares mais pessoas da equipa",
  "culturalProduction.staff.searchEmpty":
    "Ninguém com acesso à produção cultural corresponde a {query}",
  "culturalProduction.staff.capReached":
    "Uma tarefa pode ter até {max} pessoas. Remove alguém para adicionares outra",
  "culturalProduction.staff.loadError":
    "Não conseguimos carregar a lista da equipa",
  "culturalProduction.staff.retry": "Carregar a lista da equipa outra vez",
  "culturalProduction.staff.you": "Tu",
  "culturalProduction.staff.youInSentence": "ti",
  "culturalProduction.staff.unassignAria": "Remover {name}",
  "culturalProduction.staff.unassignSelfAria": "Remover-te",
  "culturalProduction.staff.assignedToast": "{name} ficou com esta tarefa",
  "culturalProduction.staff.assignedSelfToast": "Ficaste com esta tarefa",
  "culturalProduction.staff.unassignedToast": "{name} saiu desta tarefa",
  "culturalProduction.staff.unassignedSelfToast": "Saíste desta tarefa",
  "culturalProduction.guides.addCta": "Adicionar guia",
  "culturalProduction.guides.toolbarLabel": "Guias",
  "culturalProduction.guides.empty.title": "Ainda não há guias",
  "culturalProduction.guides.empty.body":
    "Escreve como se organiza um tipo de evento, para que a próxima pessoa da produção o organize também",
  "culturalProduction.guides.loadError.title":
    "Não conseguimos carregar os guias",
  "culturalProduction.guides.loadError.retryCta": "Carregar os guias outra vez",
  "culturalProduction.guides.card.openAria": "Abrir o guia {title}",
  "culturalProduction.guides.card.sections_one": "{count} secção",
  "culturalProduction.guides.card.sections_other": "{count} secções",
  "culturalProduction.guides.card.steps_one": "{count} passo na lista",
  "culturalProduction.guides.card.steps_other": "{count} passos na lista",
  "culturalProduction.guides.card.updated": "Editado por {name} a {date}",
  "culturalProduction.guides.card.updatedUnknown": "Editado a {date}",
  "culturalProduction.guides.card.starter": "Guia inicial da equipa QueerPulse",
  "culturalProduction.guides.form.addTitle": "Adicionar um guia",
  "culturalProduction.guides.form.titleLabel": "Título",
  "culturalProduction.guides.form.titlePlaceholder": "Noite de cinema",
  "culturalProduction.guides.form.eventTypeLabel": "Tipo de evento",
  "culturalProduction.guides.form.localeLabel": "Língua",
  "culturalProduction.guides.form.summaryLabel": "Resumo",
  "culturalProduction.guides.form.summaryHint":
    "Uma ou duas frases sobre o que este guia cobre",
  "culturalProduction.guides.form.saveAddCta": "Adicionar guia",
  "culturalProduction.guides.form.addedToast":
    "Guia adicionado. A seguir, adiciona as secções",
  "culturalProduction.guides.page.backCta": "Voltar aos guias",
  "culturalProduction.guides.page.editCta": "Editar guia",
  "culturalProduction.guides.page.createTasksCta":
    "Criar tarefas para um evento",
  "culturalProduction.guides.page.moreActionsLabel": "Mais ações do guia",
  "culturalProduction.guides.page.deleteCta": "Apagar guia",
  "culturalProduction.guides.page.deleteConfirmTitle": "Apagar este guia?",
  "culturalProduction.guides.page.deleteConfirmBody":
    "As tarefas criadas a partir dele ficam na lista de tarefas.",
  "culturalProduction.guides.page.deletedToast": "Guia apagado",
  "culturalProduction.guides.page.notFound.title": "Este guia já não está aqui",
  "culturalProduction.guides.page.notFound.body":
    "Alguém o apagou ou o link tem um erro",
  "culturalProduction.guides.page.loadError.title":
    "Não conseguimos carregar este guia",
  "culturalProduction.guides.page.loadError.retryCta":
    "Carregar o guia outra vez",
  "culturalProduction.guides.page.contentsLabel": "Secções",
  "culturalProduction.guides.page.noSections":
    "Este guia ainda não tem secções. Edita-o para adicionares a primeira",
  "culturalProduction.guides.page.checklistHeading": "Lista de passos",
  "culturalProduction.guides.stepWhen.before_one":
    "{count} dia antes do evento",
  "culturalProduction.guides.stepWhen.before_other":
    "{count} dias antes do evento",
  "culturalProduction.guides.stepWhen.dayOf": "No dia do evento",
  "culturalProduction.guides.stepWhen.after_one":
    "{count} dia depois do evento",
  "culturalProduction.guides.stepWhen.after_other":
    "{count} dias depois do evento",
  "culturalProduction.guides.stepWhen.anyTime": "Sem dia marcado",
  "culturalProduction.guides.editor.heading": "Editar guia",
  "culturalProduction.guides.editor.sectionsHeading": "Secções",
  "culturalProduction.guides.editor.addSectionCta": "Adicionar secção",
  "culturalProduction.guides.editor.sectionLabel": "Secção {number}",
  "culturalProduction.guides.editor.headingLabel": "Título da secção",
  "culturalProduction.guides.editor.bodyLabel": "Texto",
  "culturalProduction.guides.editor.bodyHint":
    "Deixa uma linha em branco entre parágrafos. Começa uma linha com - para um item de lista. Escreve [texto](/admin/caminho) para um link dentro do QueerPulse.",
  "culturalProduction.guides.editor.stepsHeading": "Lista de passos",
  "culturalProduction.guides.editor.addStepCta": "Adicionar passo",
  "culturalProduction.guides.editor.stepTextLabel": "Passo {number}",
  "culturalProduction.guides.editor.stepDaysLabel": "Dias antes do evento",
  "culturalProduction.guides.editor.stepDaysHint":
    "0 é o dia do evento. Usa um número negativo para depois: -1 é o dia seguinte. Deixa em branco para qualquer dia",
  "culturalProduction.guides.editor.moveSectionUpCta": "Subir secção",
  "culturalProduction.guides.editor.moveSectionDownCta": "Descer secção",
  "culturalProduction.guides.editor.removeSectionCta": "Remover secção",
  "culturalProduction.guides.editor.moveStepUpCta": "Subir passo",
  "culturalProduction.guides.editor.moveStepDownCta": "Descer passo",
  "culturalProduction.guides.editor.removeStepCta": "Remover passo",
  "culturalProduction.guides.editor.stepsTotal":
    "{count} de {max} passos neste guia",
  "culturalProduction.guides.editor.saveCta": "Guardar guia",
  "culturalProduction.guides.editor.savedToast": "Guia guardado",
  "culturalProduction.guides.editor.discardTitle":
    "Descartar as alterações a este guia?",
  "culturalProduction.guides.editor.discardBody":
    "O guia fica como estava da última vez que foi guardado.",
  "culturalProduction.guides.editor.discardCta": "Descartar alterações",
  "culturalProduction.guides.editor.keepEditingCta": "Continuar a editar",
  "culturalProduction.guides.editor.reloadLatestCta":
    "Carregar a versão mais recente",
  "culturalProduction.batch.title": "Criar tarefas para um evento",
  "culturalProduction.batch.intro":
    "Uma tarefa por cada passo da lista, cada uma com o prazo contado a partir da data do evento.",
  "culturalProduction.batch.eventDateLabel": "Data do evento",
  "culturalProduction.batch.assigneesLabel": "Atribuir todas as tarefas a",
  "culturalProduction.batch.assigneesHint":
    "Opcional. Podes mudar quem faz o quê depois",
  "culturalProduction.batch.previewHeading": "Tarefas a criar",
  "culturalProduction.batch.previewDue": "Prazo: {date}",
  "culturalProduction.batch.previewNoDue": "Sem prazo",
  "culturalProduction.batch.previewPast_one":
    "{count} tarefa já passou do prazo",
  "culturalProduction.batch.previewPast_other":
    "{count} tarefas já passaram do prazo",
  "culturalProduction.batch.submitCta_one": "Criar {count} tarefa",
  "culturalProduction.batch.submitCta_other": "Criar {count} tarefas",
  "culturalProduction.batch.creatingCta": "A criar tarefas",
  "culturalProduction.batch.createdToast_one": "{count} tarefa criada",
  "culturalProduction.batch.createdToast_other": "{count} tarefas criadas",
  "culturalProduction.batch.openTasksCta": "Abrir as tarefas",
  "culturalProduction.batch.noSteps":
    "Este guia ainda não tem passos na lista. Edita-o para adicionares alguns primeiro",
  "culturalProduction.error.ideaNotFound":
    "Esta ideia já não está aqui. Alguém pode tê-la apagado",
  "culturalProduction.error.taskNotFound":
    "Esta tarefa já não está aqui. Alguém pode tê-la apagado",
  "culturalProduction.error.guideNotFound":
    "Este guia já não está aqui. Alguém pode tê-lo apagado",
  "culturalProduction.error.commentNotFound":
    "Este comentário já não está aqui. Alguém pode tê-lo apagado",
  "culturalProduction.error.titleRequired": "Dá-lhe um título",
  "culturalProduction.error.titleTooLong":
    "Mantém o título até {max} caracteres",
  "culturalProduction.error.descriptionTooLong":
    "Mantém a descrição até {max} caracteres",
  "culturalProduction.error.notesTooLong":
    "Mantém as notas até {max} caracteres",
  "culturalProduction.error.eventTypeInvalid":
    "Escolhe um tipo de evento da lista",
  "culturalProduction.error.ideaStatusInvalid":
    "Escolhe um estado da lista: Nova, A explorar, Planeada ou Em pausa",
  "culturalProduction.error.taskStatusInvalid":
    "Escolhe um estado da lista: Por fazer, Em curso ou Feita",
  "culturalProduction.error.assignedToInvalid":
    "Esta vista não existe. Escolhe Toda a gente, Atribuídas a mim ou Sem responsável",
  "culturalProduction.error.dueDateInvalid":
    "Escolhe um prazo real entre 2000 e 2100",
  "culturalProduction.error.eventDateInvalid":
    "Escolhe uma data real para o evento entre 2000 e 2100",
  "culturalProduction.error.linkedIdeaNotFound":
    "A ideia ligada foi apagada. Escolhe outra ou deixa em branco",
  "culturalProduction.error.linkedGuideNotFound":
    "O guia ligado foi apagado. Escolhe outro ou deixa em branco",
  "culturalProduction.error.commentEmpty":
    "Escreve alguma coisa antes de publicar",
  "culturalProduction.error.commentTooLong":
    "Mantém o comentário até {max} caracteres",
  "culturalProduction.error.commentNotYours":
    "Só quem escreveu este comentário, a moderação ou um admin o pode apagar",
  "culturalProduction.error.ideaNotYours":
    "Só quem adicionou esta ideia, a moderação ou um admin a pode apagar",
  "culturalProduction.error.taskNotYours":
    "Só quem adicionou esta tarefa, a moderação ou um admin a pode apagar",
  "culturalProduction.error.guideNotYours":
    "Só quem escreveu este guia, a moderação ou um admin o pode apagar",
  "culturalProduction.error.assigneeNotFound":
    "Esta conta já não existe, por isso não pode ficar com tarefas",
  "culturalProduction.error.assigneeNotStaff.no_access":
    "Esta pessoa não tem acesso à produção cultural, por isso não pode ficar com tarefas",
  "culturalProduction.error.assigneeNotStaff.suspended":
    "Esta conta está suspensa, por isso não pode ficar com tarefas",
  "culturalProduction.error.assigneeNotStaff.deactivated":
    "Esta conta está desativada, por isso não pode ficar com tarefas",
  "culturalProduction.error.assigneeNotStaff.unknownReason":
    "Esta pessoa não pode ficar com tarefas porque a conta ou o acesso mudou",
  "culturalProduction.error.tooManyAssignees":
    "Uma tarefa pode ter até {max} pessoas atribuídas",
  "culturalProduction.error.guideLocaleInvalid":
    "Escolhe a língua do guia: inglês ou português",
  "culturalProduction.error.guideSummaryTooLong":
    "Mantém o resumo até {max} caracteres",
  "culturalProduction.error.guideSectionsInvalid":
    "As secções deste guia chegaram ao QueerPulse num formato que não consegue ler. Recarrega o guia e tenta de novo",
  "culturalProduction.error.guideTooManySections":
    "Um guia pode ter até {max} secções",
  "culturalProduction.error.guideHeadingRequired":
    "A secção {section} precisa de um título",
  "culturalProduction.error.guideHeadingTooLong":
    "Mantém o título da secção {section} até {max} caracteres",
  "culturalProduction.error.guideBodyTooLong":
    "Mantém o texto da secção {section} até {max} caracteres",
  "culturalProduction.error.guideTooManySteps.section":
    "A secção {section} pode ter até {max} passos",
  "culturalProduction.error.guideTooManySteps.total":
    "Um guia pode ter até {max} passos no total",
  "culturalProduction.error.guideStepTextRequired":
    "O passo {step} da secção {section} precisa de texto",
  "culturalProduction.error.guideStepTextTooLong":
    "Mantém o passo {step} da secção {section} até {max} caracteres",
  "culturalProduction.error.guideStepDaysInvalid":
    "O passo {step} da secção {section} precisa de um número inteiro de dias entre {min} e {max}",
  "culturalProduction.error.guideRevisionInvalid":
    "Esta gravação chegou ao QueerPulse sem a versão do guia. Recarrega o guia e tenta de novo",
  "culturalProduction.error.guideEditConflict":
    "Alguém guardou este guia enquanto o editavas. Carrega a versão mais recente e volta a fazer as tuas alterações",
  "culturalProduction.error.guideHasNoSteps":
    "Este guia ainda não tem passos na lista, por isso não há tarefas para criar",
  "culturalProduction.failure.offline":
    "Estás offline, por isso isto não chegou ao QueerPulse. Verifica a ligação e tenta de novo",
  "culturalProduction.failure.timeout":
    "O QueerPulse demorou demasiado a responder. Tenta de novo",
  "culturalProduction.failure.rateLimited":
    "Fizeste muitas alterações em pouco tempo. Espera um minuto e tenta de novo",
  "culturalProduction.failure.server":
    "O nosso servidor teve um problema. A falha é nossa, tenta de novo daqui a pouco",
  "culturalProduction.failure.unreachable":
    "Não conseguimos chegar ao QueerPulse. Verifica a ligação ou tenta de novo daqui a pouco",
  "culturalProduction.failure.forbidden":
    "A produção cultural está aberta à moderação, a admins e às funções Produção cultural e Gestão e produção musical, e esta conta não tem nenhuma",
  "culturalProduction.failure.notFound":
    "Este servidor ainda não tem a produção cultural. Recarrega a página e avisa a equipa técnica se continuar",
  "culturalProduction.failure.restricted":
    "Não podes fazer alterações enquanto houver uma restrição de moderação na tua conta",
  "culturalProduction.failure.unknown":
    "Isto não seguiu e o servidor não indicou o motivo. Tenta de novo",
  "moderation.refusal.reportAboutYou":
    "Esta denúncia é sobre ti ou sobre algo que publicaste, por isso outra pessoa da equipa vai abri-la e decidir.",
  "moderation.refusal.memberVerifySelf":
    "Não podes verificar o teu próprio perfil. Pede a outra pessoa moderadora ou admin para o fazer.",
  "moderation.refusal.restrictionLiftSelf":
    "Não podes levantar a tua própria restrição. Recorre e outra pessoa moderadora ou admin vai decidir.",
  "moderation.refusal.promotionTargetRestricted":
    "Esta pessoa tem uma restrição ativa. Levanta-a primeiro e depois atribui o papel.",
  "members.suspension.confirm.noteLabel": "Porque é que a estás a levantar",
  "members.suspension.confirm.notePlaceholder":
    "Diz o que mudou. Isto fica no registo de auditoria com o teu nome.",
  "members.suspension.missingNoteToast":
    "Escreve porque estás a levantar a suspensão antes de confirmares.",
  "listingClaims.errors.claim_reviewer_is_claimant":
    "Foste tu que fizeste este pedido, por isso tem de ser outra pessoa a decidir.",
  "listingClaims.errors.reviewFailed": "O pedido não ficou decidido",
  "members.row.ariaLabelNoReports": "Abrir {name}: {status}, {role}",
  "governance.audit.actionType.housing_group_create":
    "Grupo de habitação criado",
  "governance.audit.actionType.housing_group_update":
    "Grupo de habitação editado",
  "platformLog.kind.mod.housing_group_create": "criou um grupo de habitação",
  "platformLog.kind.mod.housing_group_update": "editou um grupo de habitação",
  // Book club variants (communityKindCopy.ts picks these on a book club)
  "bookClub.modPanel.notFound.title": "Clube de leitura não encontrado",
  "bookClub.modPanel.notFound.description":
    "Não encontrámos esse clube de leitura. Pode ter sido arquivado.",
  "bookClub.modPanel.requests.approvedAllToast":
    "Todos os {count} pedidos foram aprovados. O clube de leitura cresce.",
  "bookClub.modPanel.reports.emptyDesc":
    "Nada foi sinalizado. O clube de leitura cuida de si próprio.",
  "bookClub.modPanel.members.removedToast":
    "Removemos {name} do clube de leitura.",
  "bookClub.modPanel.settings.nameLabel": "Nome do clube de leitura",
  "bookClub.modPanel.settings.descPlaceholder":
    "Descreve brevemente do que se trata este clube de leitura…",
  "bookClub.modPanel.settings.rulesLabel": "Regras do clube de leitura",
  "bookClub.modPanel.settings.savedToast":
    "Definições do clube de leitura guardadas.",
  "bookClub.modPanel.settings.archive.title": "Arquivar clube de leitura",
  "bookClub.modPanel.settings.archive.desc":
    "Encerra o clube de leitura. As pessoas mantêm o histórico, mas ele sai da descoberta e ninguém pode publicar.",
  "bookClub.modPanel.settings.archive.toast": "Clube de leitura arquivado.",
  "bookClub.modPanel.settings.archive.confirm.title":
    "Arquivar este clube de leitura?",
  "bookClub.modPanel.settings.archive.confirm.body":
    "Isto encerra o clube de leitura para todas as pessoas. Mantêm o histórico, mas ele desaparece da descoberta e ninguém pode publicar. Só tu, como pessoa fundadora, podes fazer isto.",
  "bookClub.modPanel.settings.transfer.modal.emptyDesc":
    "Precisas de pelo menos mais uma pessoa no clube de leitura antes de poderes oferecer a gestão.",
  "bookClub.modPanel.members.removeErrorToast":
    "{name} continua no clube de leitura. A remoção não foi concluída.",
  "bookClub.modPanel.members.removeConfirm.body":
    "{name} perde acesso às publicações e aos eventos deste clube de leitura de imediato. Pode voltar a pedir para entrar mais tarde, e analisas esse pedido como qualquer outro.",
  "bookClub.modPanel.requests.approveAllConfirm.body_one":
    "Entra no clube de leitura de imediato. Podes remover alguém mais tarde no separador Membros.",
  "bookClub.modPanel.requests.approveAllConfirm.body_other":
    "Os {count} entram no clube de leitura de imediato. Podes remover alguém mais tarde no separador Membros.",
  // Cinema v1: console
  "cinema.title": "QueerPulse <em>Cinema</em>",
  "cinema.sub":
    "Filmes, coleções, a programação semanal, convocatórias, candidaturas e os membros à espera do Cinema.",
  "cinema.subEditorial":
    "Filmes, coleções, a programação semanal, convocatórias e candidaturas.",
  "cinema.tabs.films": "Filmes",
  "cinema.tabs.collections": "Coleções",
  "cinema.tabs.programme": "Programação",
  "cinema.tabs.openCalls": "Convocatórias",
  "cinema.tabs.submissions": "Candidaturas",
  "cinema.tabs.waiting": "À espera do Cinema",
  "cinema.films.addCta": "Adicionar filme",
  "cinema.films.searchLabel": "Pesquisar filmes pelo título",
  "cinema.films.filterLabel": "Filtrar filmes pelo estado",
  "cinema.films.empty.all":
    "Ainda não há filmes. Adiciona o primeiro para começar o catálogo.",
  "cinema.films.empty.filtered": "Nenhum filme corresponde a este filtro.",
  "cinema.films.viewCount_one": "{count} visualização",
  "cinema.films.viewCount_other": "{count} visualizações",
  "cinema.films.updated": "Atualizado a {date}",
  "cinema.films.previousPage": "Página anterior",
  "cinema.films.nextPage": "Página seguinte",
  "cinema.films.page": "Página {page} de {pageCount}",
  "cinema.films.loadFailed": "Não conseguimos carregar os filmes",
  "cinema.newFilm.title": "Adicionar um filme",
  "cinema.newFilm.kindLabel": "Tipo",
  "cinema.newFilm.titleLabel": "Título",
  "cinema.newFilm.titleRequired": "Dá um título ao filme.",
  "cinema.newFilm.formatLabel": "Formato",
  "cinema.newFilm.formatNone": "Escolher depois",
  "cinema.newFilm.createCta": "Adicionar filme",
  "cinema.newFilm.createFailed": "O filme não foi adicionado",
  "cinema.waiting.total_one": "{count} membro à espera",
  "cinema.waiting.total_other": "{count} membros à espera",
  "cinema.waiting.empty": "Ninguém está à espera do Cinema neste momento.",
  "cinema.waiting.requested": "Pediu {age}",
  "cinema.waiting.grantCta": "Dar acesso ao Cinema",
  "cinema.waiting.grantLabel": "Dar acesso ao Cinema a {name}",
  "cinema.waiting.dismissCta": "Dispensar pedido",
  "cinema.waiting.dismissLabel": "Dispensar o pedido de {name}",
  "cinema.waiting.dismissConfirm.title": "Dispensar o pedido de {name}?",
  "cinema.waiting.dismissConfirm.body":
    "{name} sai da lista e não recebe nenhuma notificação. Pode pedir outra vez.",
  "cinema.waiting.showMore": "Mostrar mais membros",
  "cinema.waiting.loadingMore": "A carregar mais membros",
  "cinema.waiting.loadFailed":
    "Não conseguimos carregar os membros à espera do Cinema",
  "cinema.waiting.grantFailed": "O acesso ao Cinema não foi dado",
  "cinema.waiting.dismissFailed": "O pedido não foi dispensado",
  "cinema.waiting.granted": "{name} já pode usar o Cinema.",
  "cinema.waiting.dismissed":
    "{name} saiu da lista. Não recebe nenhuma notificação.",
  "cinema.editor.breadcrumb": "Cinema",
  "cinema.editor.backToFilms": "Voltar aos filmes",
  "cinema.editor.notFound":
    "Este filme já não existe. Alguém pode tê-lo apagado.",
  "cinema.editor.loadFailed": "Não conseguimos carregar este filme",
  "cinema.editor.slugLine": "Endereço: /cinema/films/{slug}",
  "cinema.status.previewCta": "Pré-visualizar filme",
  "cinema.status.previewUnavailableDraft":
    "Carrega um vídeo para pré-visualizar este filme.",
  "cinema.status.previewUnavailableAwaitingUpload":
    "O vídeo ainda não chegou. A pré-visualização abre quando ele chegar e acabar de ser processado.",
  "cinema.status.previewUnavailableProcessing":
    "A Mux ainda está a processar o vídeo. A pré-visualização abre quando ele estiver pronto.",
  "cinema.status.previewUnavailableFailed":
    "O processamento do vídeo falhou. Carrega-o outra vez para pré-visualizar o filme.",
  "cinema.status.publishCta": "Publicar filme",
  "cinema.status.unpublishCta": "Despublicar filme",
  "cinema.status.takeDownCta": "Retirar filme",
  "cinema.status.restoreCta": "Repor filme",
  "cinema.status.deleteCta": "Apagar filme",
  "cinema.status.publishFailed": "O filme não foi publicado",
  "cinema.status.unpublishFailed": "O filme continua publicado",
  "cinema.status.restoreFailed": "O filme continua retirado",
  "cinema.status.removedLine": "Retirado a {date} por {staff}: {reason}",
  "cinema.status.removedLineNoStaff": "Retirado a {date}: {reason}",
  "cinema.status.withdrawnNote":
    "A pessoa realizadora retirou a autorização, por isso não é possível repor o filme. Uma nova candidatura dessa pessoa traz o filme de volta.",
  "cinema.status.published": "Publicado a {date}",
  "cinema.status.previewUnavailableRemoved":
    "A pré-visualização volta a abrir quando restaurares o filme.",
  "cinema.metadata.heading": "Detalhes",
  "cinema.metadata.kind": "Tipo",
  "cinema.metadata.title": "Título",
  "cinema.metadata.titleRequired": "Dá um título ao filme.",
  "cinema.metadata.slug": "Endereço",
  "cinema.metadata.slugHint":
    "Letras minúsculas, números e hífenes. Se o mudares, os links antigos deixam de funcionar.",
  "cinema.metadata.slugInvalid":
    "Usa letras minúsculas, números e hífenes simples.",
  "cinema.metadata.slugRequired": "Dá um endereço ao filme.",
  "cinema.metadata.format": "Formato",
  "cinema.metadata.formatNone": "Ainda sem formato",
  "cinema.metadata.year": "Ano",
  "cinema.metadata.yearInvalid": "Usa um ano entre 1888 e {maxYear}.",
  "cinema.metadata.countries": "Países",
  "cinema.metadata.countriesHint":
    "Códigos de país com duas letras, como PT ou BR.",
  "cinema.metadata.spokenLanguages": "Línguas faladas",
  "cinema.metadata.spokenLanguagesHint":
    "Códigos de língua com duas letras, como pt ou en.",
  "cinema.metadata.moods": "Ambientes",
  "cinema.metadata.moodsHint": "Até três.",
  "cinema.metadata.description": "Sinopse",
  "cinema.metadata.directorStatement": "Nota de realização",
  "cinema.metadata.photosensitivity":
    "Este filme tem luzes ou padrões intermitentes",
  "cinema.metadata.tooLong": "Mantém isto abaixo dos {max} caracteres.",
  "cinema.metadata.saveCta": "Guardar detalhes",
  "cinema.metadata.saveFailed": "Os detalhes não foram guardados",
  "cinema.metadata.saved": "Detalhes guardados.",
  "cinema.metadata.leaveGuard": "Sair sem guardar os detalhes do filme?",
  "cinema.codes.add": "Adicionar código",
  "cinema.codes.addLanguage": "Adicionar código de língua",
  "cinema.codes.remove": "Remover {name}",
  "cinema.codes.invalidRegion":
    "{code} não é um código de país com duas letras.",
  "cinema.codes.invalidLanguage":
    "{code} não é um código de língua com duas letras.",
  "cinema.codes.duplicate": "{name} já está na lista.",
  "cinema.codes.full": "A lista tem no máximo {max}.",
  "cinema.cover.heading": "Capa",
  "cinema.cover.addCta": "Adicionar capa",
  "cinema.cover.changeCta": "Mudar capa",
  "cinema.cover.saveFailed": "A capa não foi guardada",
  "cinema.takedown.title": "Retirar {film}?",
  "cinema.takedown.body":
    "O filme sai de todas as páginas dos membros e a reprodução para de imediato. O vídeo, os créditos e as legendas ficam, por isso podes repô-lo mais tarde.",
  "cinema.takedown.reason": "Motivo",
  "cinema.takedown.note": "Nota para a nossa equipa",
  "cinema.takedown.noteHint": "{count} de 500 caracteres",
  "cinema.takedown.confirm": "Retirar filme",
  "cinema.takedown.failed": "O filme continua disponível",
  "cinema.delete.title": "Apagar {film} de vez?",
  "cinema.delete.body":
    "Isto remove o filme, o vídeo na Mux e os ficheiros de legendas. Não dá para desfazer.",
  "cinema.delete.confirm": "Apagar filme",
  "cinema.delete.failed": "O filme não foi apagado",
  "cinema.preview.title": "Pré-visualização: {film}",
  "cinema.preview.note":
    "Uma pré-visualização não guarda progresso nem conta como visualização.",
  "cinema.preview.mintFailed": "A pré-visualização não começou",
  "cinema.preview.retryCta": "Começar a pré-visualização outra vez",
  "cinema.credits.heading": "Créditos",
  "cinema.credits.addCta": "Adicionar crédito",
  "cinema.credits.editCta": "Editar crédito",
  "cinema.credits.removeCta": "Remover crédito",
  "cinema.credits.moveUp": "Subir {name}",
  "cinema.credits.moveDown": "Descer {name}",
  "cinema.credits.full": "Um filme tem no máximo 50 créditos.",
  "cinema.credits.unlinkable":
    "Aparece só como nome: esta persona está privada ou não publicada neste momento.",
  "cinema.credits.identityTags": "Definidas pelas pessoas donas da persona",
  "cinema.credits.removeTitle": "Remover {name} dos créditos?",
  "cinema.credits.removeBody": "O filme mantém todos os outros créditos.",
  "cinema.credits.reorderFailed": "Os créditos mantiveram a ordem",
  "cinema.credits.removeFailed": "O crédito continua no filme",
  "cinema.creditDialog.addTitle": "Adicionar um crédito",
  "cinema.creditDialog.editTitle": "Editar crédito",
  "cinema.creditDialog.role": "Função",
  "cinema.creditDialog.displayName": "Nome que aparece no filme",
  "cinema.creditDialog.displayNameRequired": "Dá um nome ao crédito.",
  "cinema.creditDialog.linkPersona": "Associar uma persona",
  "cinema.creditDialog.unlinkPersona": "Desassociar persona",
  "cinema.creditDialog.linkedTo": "Associado a {name}",
  "cinema.creditDialog.ownersNotified":
    "As pessoas donas da persona recebem uma notificação e podem remover o crédito.",
  "cinema.creditDialog.saveCta": "Guardar crédito",
  "cinema.creditDialog.saveFailed": "O crédito não foi guardado",
  "cinema.personaPicker.searchLabel": "Pesquisar personas",
  "cinema.personaPicker.listenableNote":
    "Aqui só aparecem personas publicadas e abertas.",
  "cinema.personaPicker.noResults": "Nenhuma persona corresponde a {query}.",
  "cinema.personaPicker.searchFailed": "A pesquisa não correu",
  "cinema.personaPicker.notLinkable":
    "Privada ou não publicada neste momento, por isso não pode ser associada",
  "cinema.notes.heading": "Avisos de conteúdo",
  "cinema.notes.hint": "Os membros leem estes avisos antes de o filme começar.",
  "cinema.notes.addCta": "Adicionar aviso de conteúdo",
  "cinema.notes.topic": "Tema",
  "cinema.notes.topicRequired": "Dá um tema ao aviso de conteúdo.",
  "cinema.notes.detail": "Detalhe",
  "cinema.notes.start": "Começa em",
  "cinema.notes.end": "Acaba em",
  "cinema.notes.timeHint":
    "Como 12:04 ou 1:02:05. Deixa vazio para o filme todo.",
  "cinema.notes.timeInvalid": "Usa minutos e segundos, como 12:04.",
  "cinema.notes.endBeforeStart": "O fim vem depois do início.",
  "cinema.notes.moveUp": "Subir {name}",
  "cinema.notes.moveDown": "Descer {name}",
  "cinema.notes.removeCta": "Remover aviso de conteúdo",
  "cinema.notes.full": "Um filme tem no máximo 20 avisos de conteúdo.",
  "cinema.notes.saveCta": "Guardar avisos de conteúdo",
  "cinema.notes.saveFailed": "Os avisos de conteúdo não foram guardados",
  "cinema.notes.leaveGuard": "Sair sem guardar os avisos de conteúdo?",
  "cinema.captions.heading": "Legendas",
  "cinema.captions.hint":
    "Um ficheiro WebVTT por língua. As faixas ligam-se ao vídeo quando ele estiver pronto.",
  "cinema.captions.addCta": "Adicionar faixa de legendas",
  "cinema.captions.replaceCta": "Substituir ficheiro",
  "cinema.captions.editCta": "Editar etiqueta",
  "cinema.captions.removeCta": "Remover faixa de legendas",
  "cinema.captions.removeTitle": "Remover as legendas {label}?",
  "cinema.captions.removeBody":
    "Os membros deixam de ver esta faixa de legendas de imediato.",
  "cinema.captions.removeFailed": "A faixa de legendas continua no filme",
  "cinema.captions.language": "Língua",
  "cinema.captions.languageHint": "Como en, pt ou pt-BR.",
  "cinema.captions.languageInvalid":
    "Usa um código de duas letras, com uma região opcional como pt-BR.",
  "cinema.captions.label": "Etiqueta que os membros veem",
  "cinema.captions.labelRequired": "Dá uma etiqueta à faixa de legendas.",
  "cinema.captions.closedCaptions":
    "Legendas para surdos (descrevem os sons além das falas)",
  "cinema.captions.closedCaptionsChip": "Legendas para surdos",
  "cinema.captions.file": "Ficheiro de legendas (.vtt)",
  "cinema.captions.fileRequired": "Escolhe um ficheiro de legendas.",
  "cinema.captions.full": "Um filme tem no máximo 20 faixas de legendas.",
  "cinema.captions.duplicate":
    "Este filme já tem legendas {label} para essa língua.",
  "cinema.captions.problem.wrongType":
    "Escolhe um ficheiro WebVTT terminado em .vtt.",
  "cinema.captions.problem.tooLarge":
    "Os ficheiros de legendas têm de ter menos de 2 MB.",
  "cinema.captions.problem.notWebvtt":
    "Este ficheiro não começa por WEBVTT, por isso não é um ficheiro WebVTT.",
  "cinema.captions.problem.uploadTimedOut":
    "O envio das legendas expirou: nenhuma parte do ficheiro avançou durante um minuto. Verifica a tua ligação e envia-o de novo.",
  "cinema.captions.saveCta": "Guardar faixa de legendas",
  "cinema.captions.saveFailed": "A faixa de legendas não foi guardada",
  "cinema.video.heading": "Vídeo",
  "cinema.video.awaiting": "Ainda não há vídeo.",
  "cinema.video.processing":
    "A Mux está a processar o vídeo. Esta página atualiza-se sozinha.",
  "cinema.video.failed": "A Mux não conseguiu processar o vídeo: {reason}",
  "cinema.video.failedNoReason":
    "A Mux não conseguiu processar o vídeo e não disse porquê. Carrega-o outra vez.",
  "cinema.video.ready": "Pronto, com {duration} de duração.",
  "cinema.video.replacementProcessing":
    "Há um vídeo novo a ser processado. Os membros continuam a ver o atual até ele estar pronto.",
  "cinema.video.uploadCta": "Carregar vídeo",
  "cinema.video.replaceCta": "Substituir vídeo",
  "cinema.video.cancelCta": "Cancelar carregamento",
  "cinema.video.progressLabel": "A carregar o vídeo",
  "cinema.video.uploading": "{percent} carregado",
  "cinema.video.finishing": "A entregar o vídeo à Mux",
  "cinema.video.uploadFailed": "O vídeo não foi carregado",
  "cinema.video.uploadCancelled": "Cancelaste o carregamento.",
  "cinema.video.leaveGuard":
    "Sair enquanto o vídeo está a carregar? O carregamento para.",
  "cinema.collections.addCta": "Adicionar coleção",
  "cinema.collections.editCta": "Editar coleção",
  "cinema.collections.empty": "Ainda não há coleções.",
  "cinema.collections.shortsShelf": "Prateleira Feito aqui",
  "cinema.collections.moveUp": "Subir {name}",
  "cinema.collections.moveDown": "Descer {name}",
  "cinema.collections.reorderFailed": "As coleções mantiveram a ordem",
  "cinema.collections.dialogTitle": "Adicionar uma coleção",
  "cinema.collections.titleLabel": "Título",
  "cinema.collections.titleRequired": "Dá um título à coleção.",
  "cinema.collections.tagline": "Frase de apresentação",
  "cinema.collections.slug": "Endereço",
  "cinema.collections.coverLabel": "Capa",
  "cinema.collections.essay": "Ensaio",
  "cinema.collections.essayCount": "{count} de 20000 caracteres",
  "cinema.collections.shortsShelfToggle":
    "Usar como prateleira de curtas Feito aqui",
  "cinema.collections.saveCta": "Guardar coleção",
  "cinema.collections.saveFailed": "A coleção não foi guardada",
  "cinema.collections.publishCta": "Publicar coleção",
  "cinema.collections.unpublishCta": "Despublicar coleção",
  "cinema.collections.publishFailed": "A coleção não foi publicada",
  "cinema.collections.deleteCta": "Apagar coleção",
  "cinema.collections.deleteTitle": "Apagar {name}?",
  "cinema.collections.deleteBody": "Só rascunhos. Os filmes ficam no catálogo.",
  "cinema.collections.deleteFailed": "A coleção não foi apagada",
  "cinema.collections.curatorsHeading": "Pessoas curadoras",
  "cinema.collections.addCurator": "Adicionar pessoa curadora",
  "cinema.collections.roleLabel": "Função",
  "cinema.collections.curatorsFull":
    "Uma coleção tem no máximo 4 pessoas curadoras.",
  "cinema.collections.saveCurators": "Guardar pessoas curadoras",
  "cinema.collections.filmsHeading": "Filmes",
  "cinema.collections.addFilm": "Adicionar filme",
  "cinema.collections.filmsFull": "Uma coleção tem no máximo 100 filmes.",
  "cinema.collections.whyNote": "Porquê este filme",
  "cinema.collections.whyCurator": "Nota de",
  "cinema.collections.whyCuratorNone": "Sem pessoa curadora indicada",
  "cinema.collections.saveFilms": "Guardar filmes",
  "cinema.collections.draftEntryNote":
    "Os membros veem este filme quando ele for publicado.",
  "cinema.curation.removeAria": "Remover {name}",
  "cinema.curation.retryCta": "Carregar a lista outra vez",
  "cinema.titlePicker.searchLabel": "Pesquisar filmes",
  "cinema.titlePicker.noResults": "Nenhum filme corresponde a {query}.",
  "cinema.titlePicker.searchFailed": "A pesquisa de filmes não correu",
  "cinema.programme.planCta": "Planear uma semana",
  "cinema.programme.empty": "Ainda não há semanas planeadas.",
  "cinema.programme.current": "Em destaque no Cinema agora",
  "cinema.programme.weekOf": "Semana de {date}",
  "cinema.programme.pickCount_one": "{count} escolha",
  "cinema.programme.pickCount_other": "{count} escolhas",
  "cinema.programme.showEarlier": "Mostrar semanas anteriores",
  "cinema.programme.dialogTitle": "Planear a semana de {date}",
  "cinema.programme.weekStartsOn": "A semana começa em (uma segunda-feira)",
  "cinema.programme.weekHint": "As semanas seguem a hora de Lisboa.",
  "cinema.programme.notMonday": "Escolhe uma segunda-feira.",
  "cinema.programme.cover": "Filme de capa",
  "cinema.programme.addPick": "Adicionar filme",
  "cinema.programme.picksFull": "Uma semana tem no máximo 8 filmes.",
  "cinema.programme.picksEmpty": "Junta pelo menos um filme.",
  "cinema.programme.note": "Nota de curadoria",
  "cinema.programme.curator": "Pessoa curadora",
  "cinema.programme.saveCta": "Guardar semana",
  "cinema.programme.saveFailed": "A semana não foi guardada",
  "cinema.programme.deleteCta": "Apagar semana",
  "cinema.programme.deleteTitle": "Apagar a semana de {date}?",
  "cinema.programme.deleteBody":
    "O Cinema volta a mostrar a semana anterior mais recente.",
  "cinema.programme.deleteFailed": "A semana não foi apagada",
  "cinema.openCalls.addCta": "Adicionar convocatória",
  "cinema.openCalls.editCta": "Editar convocatória",
  "cinema.openCalls.empty": "Ainda não há convocatórias.",
  "cinema.openCalls.statusDraft": "Rascunho",
  "cinema.openCalls.statusOpen": "Aberta até {date}",
  "cinema.openCalls.statusClosed": "Fechou a {date}",
  "cinema.openCalls.meta": "{type} · {submissions}",
  "cinema.openCalls.metaDraft": "{type} · {submissions} · Prazo: {date}",
  "cinema.openCalls.submissionCount_one": "{count} candidatura",
  "cinema.openCalls.submissionCount_other": "{count} candidaturas",
  "cinema.openCalls.publishCta": "Publicar convocatória",
  "cinema.openCalls.unpublishCta": "Despublicar convocatória",
  "cinema.openCalls.publishFailed": "A convocatória não foi publicada",
  "cinema.openCalls.unpublishFailed": "A convocatória continua publicada",
  "cinema.openCalls.unpublishNote":
    "As candidaturas que indicam esta convocatória ficam na fila.",
  "cinema.openCalls.deleteCta": "Apagar convocatória",
  "cinema.openCalls.deleteTitle": "Apagar {name}?",
  "cinema.openCalls.deleteBody": "Só rascunhos.",
  "cinema.openCalls.deleteFailed": "A convocatória não foi apagada",
  "cinema.openCalls.dialogTitleNew": "Adicionar uma convocatória",
  "cinema.openCalls.dialogTitleEdit": "Editar convocatória",
  "cinema.openCalls.titleLabel": "Título",
  "cinema.openCalls.titleRequired": "Dá um título à convocatória.",
  "cinema.openCalls.slug": "Endereço",
  "cinema.openCalls.slugKept":
    "Se deixares isto vazio, o endereço continua {slug}.",
  "cinema.openCalls.type": "Tipo",
  "cinema.openCalls.brief": "Descrição",
  "cinema.openCalls.briefRequired": "Escreve a descrição.",
  "cinema.openCalls.details": "Detalhes",
  "cinema.openCalls.detailLabel": "Etiqueta",
  "cinema.openCalls.detailValue": "Valor",
  "cinema.openCalls.detailLabelRow": "Etiqueta do detalhe {number}",
  "cinema.openCalls.detailValueRow": "Valor do detalhe {number}",
  "cinema.openCalls.removeDetailRow": "Remover detalhe {number}",
  "cinema.openCalls.detailIncomplete":
    "Preenche a etiqueta e o valor, ou remove a linha",
  "cinema.openCalls.addDetail": "Adicionar detalhe",
  "cinema.openCalls.detailsFull": "Uma convocatória tem no máximo 20 detalhes.",
  "cinema.openCalls.deadline": "Prazo",
  "cinema.openCalls.deadlineRequired": "Define um prazo.",
  "cinema.openCalls.deadlineLisbon": "Em Lisboa: {date}",
  "cinema.openCalls.saveCta": "Guardar convocatória",
  "cinema.openCalls.saveFailed": "A convocatória não foi guardada",
  "cinema.submissions.empty": "Não há candidaturas com este estado.",
  "cinema.submissions.all": "Todas",
  "cinema.submissions.openCta": "Abrir candidatura",
  "cinema.submissions.memberFallback": "Membro",
  "cinema.submissions.submittedBy": "De {name}",
  "cinema.submissions.received": "Enviada a {date}",
  "cinema.submissions.viaCall": "Para {call}",
  "cinema.submissions.rowMeta": "{director} · {format}",
  "cinema.submissions.rowOrigin": "{submitter} · {received}",
  "cinema.submissions.rowOriginCall": "{submitter} · {call} · {received}",
  "cinema.submissions.openScreener": "Abrir link de visionamento",
  "cinema.submissions.notes": "Notas da pessoa realizadora",
  "cinema.submissions.rights":
    "Direitos confirmados a {date} com a versão {version}",
  "cinema.submissions.markInReviewCta": "Marcar como em análise",
  "cinema.submissions.markReceivedCta": "Voltar a recebida",
  "cinema.submissions.acceptCta": "Aceitar candidatura",
  "cinema.submissions.declineCta": "Recusar candidatura",
  "cinema.submissions.decidedBy": "Decidida por {staff} a {date}",
  "cinema.submissions.decidedOn": "Decidida a {date}",
  "cinema.submissions.decisionNote": "Nota para a pessoa realizadora",
  "cinema.submissions.openDraft": "Abrir rascunho do filme",
  "cinema.submissions.statusFailed": "O estado não mudou",
  "cinema.submissions.loadFailed": "Não conseguimos carregar esta candidatura",
  "cinema.submissions.facts.submitter": "Enviada por",
  "cinema.submissions.facts.director": "Realização",
  "cinema.submissions.facts.persona": "Persona creditada",
  "cinema.submissions.facts.originalTitle": "Título original",
  "cinema.submissions.facts.year": "Ano",
  "cinema.submissions.facts.runtime": "Duração",
  "cinema.submissions.facts.country": "País",
  "cinema.submissions.facts.language": "Língua",
  "cinema.submissions.facts.format": "Formato",
  "cinema.submissions.facts.synopsis": "Sinopse",
  "cinema.submissions.facts.statement": "Nota de intenções",
  "cinema.submissions.facts.contentNotes": "Avisos de conteúdo",
  "cinema.submissions.facts.contentNoteBare": "{topic}",
  "cinema.submissions.facts.contentNoteDetail": "{topic}: {detail}",
  "cinema.submissions.facts.contentNoteTimed": "{topic} ({range})",
  "cinema.submissions.facts.contentNoteDetailTimed":
    "{topic}: {detail} ({range})",
  "cinema.submissions.facts.contentNoteRange": "de {start} a {end}",
  "cinema.submissions.facts.captions": "Legendas",
  "cinema.submissions.facts.captionLanguages": "Línguas das legendas",
  "cinema.accept.title": "Aceitar {film}?",
  "cinema.accept.createDraft":
    "Criar um rascunho de filme a partir desta candidatura",
  "cinema.accept.kind": "Tipo",
  "cinema.accept.draftTitle": "Título do rascunho: {film}",
  "cinema.accept.note": "Nota para a pessoa realizadora",
  "cinema.accept.noteHint": "A pessoa realizadora lê esta nota.",
  "cinema.accept.confirm": "Aceitar candidatura",
  "cinema.accept.failed": "A candidatura não foi aceite",
  "cinema.accept.accepted":
    "Aceite. A pessoa realizadora recebe uma notificação.",
  "cinema.accept.noCover":
    "Não foi possível copiar o cartaz para o rascunho do filme, por isso ainda não tem capa.",
  "cinema.accept.uploadCoverCta": "Carregar uma capa no editor do filme",
  "cinema.decline.title": "Recusar {film}?",
  "cinema.decline.note": "Nota para a pessoa realizadora",
  "cinema.decline.noteRequired": "Escreve uma nota para a pessoa realizadora.",
  "cinema.decline.noteHint":
    "A pessoa realizadora lê esta nota. {count} de 2000 caracteres",
  "cinema.decline.confirm": "Recusar candidatura",
  "cinema.decline.failed": "A candidatura não foi recusada",
  "cinema.access.label": "Cinema",
  "cinema.access.grantedBy": "Dado por {staff} a {date}",
  "cinema.access.grantedOn": "Dado a {date}",
  "cinema.access.none": "Sem acesso",
  "cinema.access.loadFailed": "Não conseguimos carregar o acesso ao Cinema",
  "cinema.access.retry": "Verificar o acesso de novo",
  "cinema.access.grantCta": "Dar acesso ao Cinema",
  "cinema.access.revokeCta": "Retirar acesso ao Cinema",
  "cinema.access.hint":
    "O Cinema é gratuito para os membros convidados. Dar acesso envia-lhes uma notificação.",
  "cinema.access.revokeTitle": "Retirar o acesso ao Cinema?",
  "cinema.access.revokeBody":
    "A pessoa perde o Cinema de imediato. O progresso dos filmes fica guardado para um acesso futuro. Não recebe nenhuma notificação.",
  "cinema.access.revokeConfirm": "Retirar acesso ao Cinema",
  "cinema.report.heading": "Filme denunciado",
  "cinema.report.upholdNote":
    "Dar razão a esta denúncia retira o filme para todos os membros.",
  "cinema.report.takeDownCta": "Retirar filme",
  "cinema.report.takeDownTitle": "Retirar {title}?",
  "cinema.report.takeDownBody":
    "O filme sai do Cinema para todos os membros de imediato e esta denúncia fica fechada. Podes repô-lo mais tarde na consola do Cinema.",
  "cinema.report.takeDownConfirm": "Retirar filme",
  "cinema.report.noteLabel": "Nota para o registo de auditoria (opcional)",
  "cinema.report.takenDownNote": "Filme retirado. Esta denúncia está fechada.",
  "cinema.report.alreadyDownNote": "Este filme já foi retirado.",
  "cinema.report.titleLoadFailed":
    "Não conseguimos verificar se este filme já foi retirado",
  "cinema.report.openFilmCta": "Abrir o filme na consola do Cinema",
  "cinema.titleState.draft": "Rascunho",
  "cinema.titleState.awaitingUpload": "À espera do vídeo",
  "cinema.titleState.processing": "A processar",
  "cinema.titleState.ready": "Pronto a publicar",
  "cinema.titleState.failed": "O vídeo falhou",
  "cinema.titleState.published": "Publicado",
  "cinema.titleState.removed": "Retirado",
  "cinema.vocab.kind.film": "Filme",
  "cinema.vocab.kind.short": "Curta",
  "cinema.vocab.format.narrative": "Ficção",
  "cinema.vocab.format.documentary": "Documentário",
  "cinema.vocab.format.experimental": "Experimental",
  "cinema.vocab.format.animation": "Animação",
  "cinema.vocab.format.essay": "Filme-ensaio",
  "cinema.vocab.format.hybrid": "Híbrido",
  "cinema.vocab.creditRole.director": "Realização",
  "cinema.vocab.creditRole.coDirector": "Corealização",
  "cinema.vocab.creditRole.writer": "Argumento",
  "cinema.vocab.creditRole.producer": "Produção",
  "cinema.vocab.creditRole.cinematographer": "Direção de fotografia",
  "cinema.vocab.creditRole.editor": "Montagem",
  "cinema.vocab.creditRole.composer": "Música",
  "cinema.vocab.creditRole.cast": "Elenco",
  "cinema.vocab.creditRole.other": "Outra função",
  "cinema.vocab.mood.slow": "Lento",
  "cinema.vocab.mood.tender": "Terno",
  "cinema.vocab.mood.political": "Político",
  "cinema.vocab.mood.funny": "Divertido",
  "cinema.vocab.mood.healing": "Reparador",
  "cinema.vocab.mood.joyful": "Alegre",
  "cinema.vocab.takedownReason.reportUpheld":
    "Uma denúncia foi considerada procedente",
  "cinema.vocab.takedownReason.rightsClaim": "Uma reclamação de direitos",
  "cinema.vocab.takedownReason.filmmakerWithdrawn":
    "A pessoa realizadora retirou a autorização",
  "cinema.vocab.takedownReason.staffDecision": "Decisão da nossa equipa",
  "cinema.vocab.submissionStatus.received": "Recebida",
  "cinema.vocab.submissionStatus.inReview": "Em análise",
  "cinema.vocab.submissionStatus.accepted": "Aceite",
  "cinema.vocab.submissionStatus.declined": "Recusada",
  "cinema.vocab.submissionStatus.withdrawn": "Retirada",
  "cinema.vocab.openCallType.commission": "Encomenda",
  "cinema.vocab.openCallType.residency": "Residência",
  "cinema.vocab.openCallType.mentorship": "Mentoria",
  "cinema.vocab.openCallType.programme": "Programa",
  "cinema.vocab.captionTrackStatus.pending": "A ligar",
  "cinema.vocab.captionTrackStatus.ready": "Pronta",
  "cinema.vocab.captionTrackStatus.errored": "A Mux recusou esta faixa",
  "cinema.vocab.curatorRole.lead": "Curadoria principal",
  "cinema.vocab.curatorRole.coCurator": "Cocuradoria",
  "cinema.vocab.captionAvailability.have": "Tem legendas",
  "cinema.vocab.captionAvailability.help": "Quer ajuda com as legendas",
  "cinema.vocab.captionAvailability.none": "Ainda não tem legendas",
  "cinema.vocab.filter.all": "Todos",
  "cinema.vocab.filter.draft": "Rascunhos",
  "cinema.vocab.filter.processing": "A processar",
  "cinema.vocab.filter.ready": "Prontos",
  "cinema.vocab.filter.failed": "O vídeo falhou",
  "cinema.vocab.filter.published": "Publicados",
  "cinema.vocab.filter.removed": "Retirados",
  "members.verify.source.cinema_landing": "Página do Cinema",
  // Cinema v1: console actions (moderation trail and audit log labels)
  "moderation.action.cinemaAccessGranted": "Deu acesso ao Cinema",
  "moderation.action.cinemaAccessRevoked": "Retirou o acesso ao Cinema",
  "moderation.action.cinemaAccessRequestDismissed":
    "Dispensou um pedido de acesso ao Cinema",
  "moderation.action.cinemaTitleCreated": "Adicionou um filme ao Cinema",
  "moderation.action.cinemaTitleUpdated": "Editou um filme do Cinema",
  "moderation.action.cinemaTitleUploadRequested":
    "Começou a carregar um vídeo do Cinema",
  "moderation.action.cinemaTitlePublished": "Publicou um filme do Cinema",
  "moderation.action.cinemaTitleUnpublished": "Despublicou um filme do Cinema",
  "moderation.action.cinemaTitleTakenDown": "Retirou um filme do Cinema",
  "moderation.action.cinemaTitleRestored": "Repôs um filme do Cinema",
  "moderation.action.cinemaTitleDeleted": "Apagou um filme do Cinema",
  "moderation.action.cinemaCreditAdded": "Adicionou um crédito no Cinema",
  "moderation.action.cinemaCreditUpdated": "Editou um crédito no Cinema",
  "moderation.action.cinemaCreditRemoved": "Removeu um crédito no Cinema",
  "moderation.action.cinemaCreditRemovedByOwner":
    "Uma pessoa dona da persona removeu o seu crédito no Cinema",
  "moderation.action.cinemaCreditsReordered":
    "Reordenou os créditos de um filme do Cinema",
  "moderation.action.cinemaContentNotesReplaced":
    "Atualizou os avisos de conteúdo de um filme",
  "moderation.action.cinemaCaptionTrackAdded":
    "Adicionou uma faixa de legendas",
  "moderation.action.cinemaCaptionTrackUpdated": "Editou uma faixa de legendas",
  "moderation.action.cinemaCaptionTrackReplaced":
    "Substituiu um ficheiro de legendas",
  "moderation.action.cinemaCaptionTrackRemoved":
    "Removeu uma faixa de legendas",
  "moderation.action.cinemaCollectionCreated":
    "Adicionou uma coleção ao Cinema",
  "moderation.action.cinemaCollectionUpdated": "Editou uma coleção do Cinema",
  "moderation.action.cinemaCollectionTitlesReplaced":
    "Mudou os filmes de uma coleção",
  "moderation.action.cinemaCollectionCuratorsReplaced":
    "Mudou as pessoas curadoras de uma coleção",
  "moderation.action.cinemaCollectionsReordered":
    "Reordenou as coleções do Cinema",
  "moderation.action.cinemaCollectionPublished":
    "Publicou uma coleção do Cinema",
  "moderation.action.cinemaCollectionUnpublished":
    "Despublicou uma coleção do Cinema",
  "moderation.action.cinemaCollectionDeleted": "Apagou uma coleção do Cinema",
  "moderation.action.cinemaProgrammeWeekSaved":
    "Guardou uma semana de programação",
  "moderation.action.cinemaProgrammeWeekDeleted":
    "Apagou uma semana de programação",
  "moderation.action.cinemaOpenCallCreated": "Adicionou uma convocatória",
  "moderation.action.cinemaOpenCallUpdated": "Editou uma convocatória",
  "moderation.action.cinemaOpenCallPublished": "Publicou uma convocatória",
  "moderation.action.cinemaOpenCallUnpublished": "Despublicou uma convocatória",
  "moderation.action.cinemaOpenCallDeleted": "Apagou uma convocatória",
  "moderation.action.cinemaSubmissionStatusChanged":
    "Mudou o estado de uma candidatura",
  "moderation.action.cinemaSubmissionAccepted":
    "Aceitou uma candidatura de filme",
  "moderation.action.cinemaSubmissionDeclined":
    "Recusou uma candidatura de filme",
  "governance.audit.actionType.cinema_access_granted": "Acesso ao Cinema dado",
  "governance.audit.actionType.cinema_access_revoked":
    "Acesso ao Cinema retirado",
  "governance.audit.actionType.cinema_access_request_dismissed":
    "Pedido de acesso ao Cinema dispensado",
  "governance.audit.actionType.cinema_title_created":
    "Filme do Cinema adicionado",
  "governance.audit.actionType.cinema_title_updated": "Filme do Cinema editado",
  "governance.audit.actionType.cinema_title_upload_requested":
    "Carregamento de vídeo do Cinema iniciado",
  "governance.audit.actionType.cinema_title_published":
    "Filme do Cinema publicado",
  "governance.audit.actionType.cinema_title_unpublished":
    "Filme do Cinema despublicado",
  "governance.audit.actionType.cinema_title_taken_down":
    "Filme do Cinema retirado",
  "governance.audit.actionType.cinema_title_restored":
    "Filme do Cinema reposto",
  "governance.audit.actionType.cinema_title_deleted": "Filme do Cinema apagado",
  "governance.audit.actionType.cinema_credit_added":
    "Crédito no Cinema adicionado",
  "governance.audit.actionType.cinema_credit_updated":
    "Crédito no Cinema editado",
  "governance.audit.actionType.cinema_credit_removed":
    "Crédito no Cinema removido",
  "governance.audit.actionType.cinema_credit_removed_by_owner":
    "Crédito no Cinema removido pela persona",
  "governance.audit.actionType.cinema_credits_reordered":
    "Créditos no Cinema reordenados",
  "governance.audit.actionType.cinema_content_notes_replaced":
    "Avisos de conteúdo atualizados",
  "governance.audit.actionType.cinema_caption_track_added":
    "Faixa de legendas adicionada",
  "governance.audit.actionType.cinema_caption_track_updated":
    "Faixa de legendas editada",
  "governance.audit.actionType.cinema_caption_track_replaced":
    "Ficheiro de legendas substituído",
  "governance.audit.actionType.cinema_caption_track_removed":
    "Faixa de legendas removida",
  "governance.audit.actionType.cinema_collection_created":
    "Coleção do Cinema adicionada",
  "governance.audit.actionType.cinema_collection_updated":
    "Coleção do Cinema editada",
  "governance.audit.actionType.cinema_collection_titles_replaced":
    "Filmes de uma coleção mudados",
  "governance.audit.actionType.cinema_collection_curators_replaced":
    "Pessoas curadoras de uma coleção mudadas",
  "governance.audit.actionType.cinema_collections_reordered":
    "Coleções do Cinema reordenadas",
  "governance.audit.actionType.cinema_collection_published":
    "Coleção do Cinema publicada",
  "governance.audit.actionType.cinema_collection_unpublished":
    "Coleção do Cinema despublicada",
  "governance.audit.actionType.cinema_collection_deleted":
    "Coleção do Cinema apagada",
  "governance.audit.actionType.cinema_programme_week_saved":
    "Semana de programação guardada",
  "governance.audit.actionType.cinema_programme_week_deleted":
    "Semana de programação apagada",
  "governance.audit.actionType.cinema_open_call_created":
    "Convocatória adicionada",
  "governance.audit.actionType.cinema_open_call_updated":
    "Convocatória editada",
  "governance.audit.actionType.cinema_open_call_published":
    "Convocatória publicada",
  "governance.audit.actionType.cinema_open_call_unpublished":
    "Convocatória despublicada",
  "governance.audit.actionType.cinema_open_call_deleted":
    "Convocatória apagada",
  "governance.audit.actionType.cinema_submission_status_changed":
    "Estado de uma candidatura mudado",
  "governance.audit.actionType.cinema_submission_accepted":
    "Candidatura de filme aceite",
  "governance.audit.actionType.cinema_submission_declined":
    "Candidatura de filme recusada",
  // Cinema follow-ups: film file on submissions, staff player, invite chip
  "cinema.waiting.fromInviteChip": "Do convite",
  "members.verify.cinemaChip": "Cinema",
  "cinema.submissions.film.heading": "Filme",
  "cinema.submissions.film.noFilm": "Ainda sem filme",
  "cinema.submissions.film.fileAwaiting": "À espera do ficheiro",
  "cinema.submissions.film.fileProcessing": "Ficheiro em processamento",
  "cinema.submissions.film.fileReady": "Ficheiro pronto",
  "cinema.submissions.film.fileFailed": "O ficheiro falhou",
  "cinema.submissions.film.fileMoved":
    "Ficheiro passou para o filme em rascunho",
  "cinema.submissions.film.linkOnly": "Link de visionamento",
  "cinema.submissions.film.runtime": "O ficheiro dura {runtime}",
  "cinema.submissions.film.watchCta": "Ver o ficheiro",
  "cinema.submissions.film.noFilmNotice":
    "Esta candidatura ainda não tem filme. Para a aceitar, precisa de um ficheiro do filme pronto ou de um link de visionamento.",
  "cinema.submissions.film.processingNotice":
    "O ficheiro do filme ainda está a ser enviado ou processado. Decide quando estiver pronto.",
  "cinema.submissions.acceptLockedHint":
    "Aceitar fica disponível quando houver um ficheiro de filme pronto ou um link de visionamento.",
  "cinema.submissions.film.movedNote":
    "O ficheiro pertence agora ao filme em rascunho.",
  "cinema.submissions.selfReview":
    "Foste tu que enviaste este filme, por isso outra pessoa da nossa equipa tem de o aceitar ou recusar.",
  "cinema.submissionPlayer.title": "Ver {film}",
  "cinema.submissionPlayer.note":
    "Só para a equipa. Ver aqui não regista visualizações nem progresso.",
  "cinema.submissionPlayer.mintFailed": "A reprodução não começou",
  "cinema.submissionPlayer.retryCta": "Recomeçar a reprodução",
  "cinema.accept.fileNeedsDraft":
    "Esta candidatura tem um ficheiro do filme enviado, por isso aceitá-la cria um filme em rascunho que fica com o ficheiro.",
  "joinRequests.addressNotConfirmed.label": "Endereço não confirmado",
  "joinRequests.addressNotConfirmed.hint":
    "Este pedido foi feito antes dos códigos por email, por isso ninguém provou que este endereço é seu. Não pode receber nenhum email de boas-vindas até a pessoa voltar a fazer o pedido com um código por email.",
  "joinRequests.status.superseded": "Substituído por um pedido confirmado",
  "quizBadges.revoke.freedGameNumber":
    "O jogo {number} fica livre para o próximo jogo",
};
