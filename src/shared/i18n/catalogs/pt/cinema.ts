import type { Catalog } from "../../types";

/**
 * Cinema — pt-PT inclusivo. Mesmas chaves que `en/cinema.ts`.
 *
 * Notas de tradução:
 * - "Cinema" e "Studio" são nomes de marca/produto — nunca traduzidos (ver
 *   docs/i18n/glossary-pt.md).
 * - "Filmmaker(s)" → *cineasta(s)* — já neutro em português, evita
 *   "realizador/a" genderizado.
 * - "Sustain"/"sustainer" segue o precedente já lançado em `pt/studio.ts`
 *   (`shell.sustainCta`): verbo "Contribuir", substantivo "sustentador(es)".
 * - "Membership" → *Adesão*, alinhado com `pt/marketing.ts`.
 * - Registo `tu`, caloroso, nunca `você`.
 * - Títulos de filmes, sinopses, biografias e ensaios de curadoria fictícios
 *   NÃO são traduzidos — em modo live vêm da API como texto de quem os
 *   escreveu.
 */
export const cinema: Catalog = {
  // ── Estrutura (CinemaShell.tsx) — nav flutuante escura + rodapé do Cinema ─
  "nav.thisWeek": "Esta semana",
  "nav.browse": "Explorar",
  "nav.collections": "Coleções",
  "nav.madeHere": "Feito aqui",
  "nav.openCalls": "Convocatórias",
  "nav.about": "Sobre",
  "nav.membership": "Adesão",
  "nav.submitCta": "Submeter um filme",
  "nav.sustainCta": "Apoiar · {price}/mês",
  "brand.tag": "Cinema",
  "footer.tagline":
    "Uma rede profissional queer com raízes em Lisboa. O Cinema é uma parte dela.",
  "footer.cinema.heading": "Cinema",
  "footer.cinema.thisWeek": "Esta semana",
  "footer.cinema.browseAll": "Ver tudo",
  "footer.cinema.collections": "Coleções",
  "footer.cinema.membership": "Adesão",
  "footer.filmmakers.heading": "Cineastas",
  "footer.filmmakers.submit": "Submeter",
  "footer.filmmakers.revenueSplit": "Divisão de receita",
  "footer.filmmakers.rights": "Direitos",
  "footer.about.heading": "Sobre",
  "footer.about.publicLedger": "Registo público",
  "footer.about.queerpulse": "QueerPulse",
  "footer.copyright": "© {year} QueerPulse Cinema Co-op CRL, Lisboa",
  "footer.split": "80% de cada aluguer vai para quem fez o filme.",

  // ── Página de entrada (CinemaPage.tsx) ─────────────────────────────────────
  "meta.title":
    "QueerPulse Cinema: uma cooperativa de cinema queer que pertence à comunidade",
  "meta.description":
    "Vê cinema queer em streaming, descobre coleções com curadoria e apoia filmes feitos aqui. O QueerPulse Cinema é uma cooperativa de cinema que pertence à comunidade, em Lisboa.",

  // CinemaHero.tsx — CinemaMast / AskStrip / CinemaCover
  "mast.issueLabel": "Programação: Semana {week} · {year}",
  "mast.dateRange": "{start} a {end}",
  "mast.tagline":
    "Um cinema, um arquivo, uma cooperativa. Oitenta por cento de cada aluguer vai para quem fez o filme.",
  "mast.sectionNav.thisWeek": "Esta semana",
  "mast.sectionNav.browseAll": "Ver tudo",
  "mast.sectionNav.collections": "Coleções",
  "mast.sectionNav.documentaries": "Documentários",
  "mast.sectionNav.features": "Longas-metragens",
  "mast.sectionNav.shorts": "Curtas-metragens",
  "mast.sectionNav.series": "Séries",
  "mast.sectionNav.openCalls": "Convocatórias",
  "ask.text":
    "Não sabes o que ver? Diz-nos o teu estado de espírito e a curadoria escolhe-te um filme.",
  "ask.cta": "Pergunta à curadoria",
  "cover.nowShowing": "Em exibição",
  "cover.freeForSustainers": "Grátis para apoiantes",
  "cover.liveQna": "Q&A ao vivo · qua. 21:00",
  "cover.watchNowCta": "Ver agora",
  "cover.rentCta": "Alugar · {price}",
  "cover.rsvpCta": "Confirmar presença no Q&A",
  "cover.splitNote":
    "Se alugares, <strong>{filmmakerShare} vai diretamente para a Maria.</strong> {platformShare} cobre pagamentos e alojamento.",

  // CinemaCatalog.tsx — ProgrammeSection / CollectionsSection / MadeHereSection
  "access.free": "Grátis",
  "access.sustainer": "Apoiante",
  "access.rent": "Alugar · {price}",
  "format.feature": "Longa-metragem",
  "format.documentary": "Documentário",
  "format.short": "Curta-metragem",
  "format.series": "Série",
  "format.experimental": "Experimental",
  "programme.title": "A <em>programação</em> desta semana",
  "programme.lead":
    "Seis filmes, escolhidos a dedo. Disponíveis toda a semana. Mudam à segunda-feira ao meio-dia, hora de Lisboa.",
  "programme.allCta": "Toda a programação",
  "programme.notebook.eyebrow": "Bloco de notas da curadoria",
  "programme.notebook.week": "semana {week}",
  "programme.notebook.readMoreCta": "Ler a nota completa",
  "collectionsSection.title": "Explora uma <em>coleção</em>",
  "collectionsSection.lead":
    "A curadoria constrói-as devagar, ao longo de meses. Cada uma é um argumento.",
  "collectionsSection.allCta": "Todas as coleções",
  "collectionsSection.totalSuffix": "no total",
  "madeHere.title": "Feito <em>aqui</em>",
  "madeHere.lead":
    "Curtas e médias-metragens de pessoas da QueerPulse. Grátis para ver, pago para fazer.",
  "madeHere.exploreCta": "Explorar o Feito aqui",

  // CinemaClosing.tsx — LiveSection / LedgerSection / OpenCallsStrip / AboutStrip / CinemaOutro
  "live.title": "Ao vivo <em>esta semana</em>",
  "live.lead":
    "Estreias, Q&As, sessões em grupo. Organizadas por pessoas da comunidade e, à partida, abertas a toda a gente.",
  "live.fullCalendarCta": "Abrir calendário completo",
  "live.badge.premiere": "Estreia",
  "live.badge.watchParty": "Sessão em grupo",
  "live.badge.inTheRoom": "Presencial",
  "live.rsvpCta": "Confirmar presença",
  "ledger.eyebrow": "Como funciona",
  "ledger.title": "A cooperativa <em>paga</em> a quem faz o filme.",
  "ledger.body":
    "O QueerPulse Cinema funciona como cooperativa. 80% de cada aluguer ou compra vai para quem fez o filme. 100% de cada gorjeta. O resto cobre pagamentos, alojamento e legendagem. O registo é público. A divisão não é negociável.",
  "ledger.submitCta": "Submete o teu filme",
  "ledger.sustainCta": "Torna-te apoiante · {price}/mês",
  "ledger.readDeedCta": "Lê a escritura da cooperativa",
  "ledger.rightsCta": "Direitos de cineastas",
  "ledger.card.heading": "Registo público · este mês",
  "ledger.card.paidToFilmmakers": "Pago a cineastas",
  "ledger.card.filmsStreamed": "Filmes em streaming",
  "ledger.card.averageShare": "Percentagem média para cineastas",
  "ledger.card.openCommissions": "Encomendas em aberto",
  "ledger.card.footnote":
    "Atualizado todas as segundas-feiras ao meio-dia, hora de Lisboa. Auditado trimestralmente.",
  "openCallsStrip.eyebrow_one": "{count} convocatória aberta agora",
  "openCallsStrip.eyebrow_other": "{count} convocatórias abertas agora",
  "openCallsStrip.title": "Faz a <em>próxima</em>.",
  "openCallsStrip.body":
    "Encomendas, residências e mentorias: financiadas por apoiantes, pagas pela cooperativa. {count} convocatórias abertas · {amount} disponíveis esta temporada.",
  "openCallsStrip.cta": "Ver todas as convocatórias",
  "aboutStrip.eyebrow": "A cooperativa",
  "aboutStrip.title": "Um cinema, um arquivo, <em>uma cooperativa</em>.",
  "aboutStrip.body":
    "Programado por pessoas queer, pago a pessoas queer, governado por quem faz os filmes e por quem apoia o projeto. Lê o que o QueerPulse Cinema realmente é: a escritura, a divisão, o conselho de curadoria.",
  "aboutStrip.cta": "Lê a história da cooperativa",
  "outro.title": "Vê <em>em conjunto</em>.",
  "outro.sub":
    "O Cinema são os seus membros, a ver em conjunto. Há um lugar para ti.",
  "outro.sustainCta": "Apoiar o Cinema",

  // ── Explorar (CinemaBrowsePage.tsx, CinemaBrowseControls.tsx) ─────────────
  "browse.hero.eyebrow": "O catálogo completo",
  "browse.hero.title": "Explora <em>tudo</em>",
  "browse.hero.lead":
    "{count} filmes, programados por pessoas queer e pagos a pessoas queer. Filtra por acesso, formato, idioma e estado de espírito, com a ajuda da curadoria.",
  "browse.filters.heading": "Filtrar e ordenar",
  "browse.filters.clearAll": "Limpar tudo",
  "browse.filters.groupAccess": "Acesso",
  "browse.filters.groupFormat": "Formato",
  "browse.filters.groupMadeBy": "Feito por",
  "browse.filters.groupCountry": "País de origem",
  "browse.filters.groupAccessibility": "Acessibilidade",
  "browse.filters.groupMood": "Estado de espírito",
  "browse.filters.accessRent": "Alugar",
  "browse.madeBy.trans": "Cineastas trans",
  "browse.madeBy.lesbian": "Cineastas lésbicas",
  "browse.madeBy.gay": "Cineastas gays",
  "browse.madeBy.nonBinary": "Cineastas não binárias",
  "browse.madeBy.qpMembers": "Pessoas da QueerPulse",
  "browse.country.portugal": "Portugal",
  "browse.country.brazil": "Brasil",
  "browse.country.france": "França",
  "browse.country.japan": "Japão",
  "browse.country.uk": "Reino Unido",
  "browse.country.senegal": "Senegal",
  "browse.country.egypt": "Egito",
  "browse.accessibility.ptSubtitles": "Legendas em PT",
  "browse.accessibility.enSubtitles": "Legendas em EN",
  "browse.accessibility.audioDescription": "Audiodescrição",
  "browse.accessibility.signLanguage": "Língua gestual",
  "browse.mood.slow": "Calmo",
  "browse.mood.tender": "Terno",
  "browse.mood.political": "Político",
  "browse.mood.funny": "Divertido",
  "browse.mood.healing": "Reparador",
  "browse.mood.joyful": "Alegre",
  "browse.sort.curated": "Escolha da curadoria",
  "browse.sort.newest": "Mais recentes primeiro",
  "browse.sort.oldest": "Mais antigos primeiro",
  "browse.sort.az": "Título de A a Z",
  "browse.activeLabel": "Ativos:",
  "browse.removeChipAriaLabel": "Remover {chip}",
  "browse.results.showing_one": "A mostrar <strong>{count} filme</strong>",
  "browse.results.showing_other": "A mostrar <strong>{count} filmes</strong>",
  "browse.results.matchingFilters": " que correspondem aos teus filtros",
  "browse.results.inCatalogue": " no catálogo",
  "browse.empty.title": "Nenhum filme corresponde a estes filtros",
  "browse.empty.description":
    "Experimenta tirar um ou dois filtros. O catálogo é vasto, mas estas escolhas são específicas.",
  "browse.empty.clearCta": "Limpar filtros",

  // ── Chrome partilhado de relação entre filmes (data.ts filmRelationReason) ─
  "film.relation.sameCountry": "Mesmo país · {country}",
  "film.relation.sameForm": "Mesmo formato · {format}",
  "film.relation.curatorsPick": "Escolha da curadoria",

  // ── Legendas de placeholder partilhadas do ImageSlot — rótulos da própria
  // plataforma mostrados no quadro de imagem vazio/falhado (o src do slot é
  // uma capa real em ambos os modos; esta é a legenda de recurso quando a
  // imagem não carrega). ────────────────────────────────────────────────────
  "slot.poster": "cartaz",
  "slot.coverFilm": "filme de capa · cartaz",
  "slot.programmeCover": "capa da programação",
  "slot.spotlightPoster": "cartaz em destaque",
  "slot.curatorPortrait": "retrato da pessoa curadora · 3:4",
  "slot.filmPoster": "cartaz do filme · 3:4",
  "slot.filmmakerPortrait": "retrato de cineasta · 3:4",
  "slot.filmFrame": "fotograma do filme · imagem cinematográfica",

  // ── Página do filme (FilmPage.tsx, FilmHero*.tsx, FilmBody.tsx) — só chrome;
  // título/sinopse/biografias da equipa/citação da curadoria/data do evento
  // são conteúdo deste filme e ficam em inglês ───────────────────────────────
  "film.crumb.backCta": "Voltar ao Cinema",
  "film.split.eyebrow": "A divisão",
  "film.split.title":
    "Oitenta por cento de cada aluguer vai para <em>quem fez o filme.</em>",
  "film.split.body":
    "Sem exceções, sem escalões, sem tarifas negociadas. O mesmo acordo para quem se estreia e para quem já ganhou festivais. O registo é público; a escritura é vinculativa.",
  "film.split.breakdownHeading": "Aluguer de {price} · para onde vai",
  "film.split.amountTo": "{amount} para {name}",
  "film.split.explainer":
    "Quando alugas por {rentPrice}, <strong>{filmmakerShare} vai para {name}.</strong> {paymentFee} cobre o processamento de pagamentos. {hostingFee} cobre alojamento e legendagem. A divisão é igual para todas as pessoas cineastas.",
  "film.split.readDeedCta": "Lê a escritura",
  "film.related.title": "Mais da <em>programação</em>",
  "film.related.sub":
    "Filmes que partilham uma curadoria, um país ou uma pergunta.",

  "film.hero.coverWeek": "Filme de capa · semana {week}",
  "film.hero.programmedBy": "Com curadoria de",
  "film.hero.rsvpCta": "Confirmar presença",
  "film.facts.language": "Idioma",
  "film.facts.captions": "Legendas",

  "film.poster.trailerCta": "Reproduzir · trailer {duration}",
  "film.tipjar.heading": "dar gorjeta a quem fez o filme",
  "film.tipjar.note": "100% vai para {name}. Sem taxas.",
  "film.tipjar.footnote_one":
    "<strong>{count} pessoa</strong> deu gorjeta esta semana.",
  "film.tipjar.footnote_other":
    "<strong>{count} pessoas</strong> deram gorjeta esta semana.",
  "film.tipjar.tippedToast": "Gorjeta de {amount} enviada a {name}",

  "film.watchTabs.watch.label": "Ver",
  "film.watchTabs.watch.sub": "incluído · apoiante",
  "film.watchTabs.rent.sub": "{hours} h",
  "film.watchTabs.buy.label": "Comprar · {price}",
  "film.watchTabs.buy.sub": "para sempre",
  "film.watch.mainCta": "Ver o filme completo · {duration}",
  "film.watchlist.add": "Adicionar à lista para ver",
  "film.watchlist.remove": "Remover da lista para ver",
  "film.watchlist.addedToast": "Adicionado à tua lista para ver",
  "film.watchlist.removedToast": "Removido da tua lista para ver",
  "film.share.title": "Partilhar",
  "film.share.ariaLabel": "Copiar ligação para este filme",
  "film.share.copiedToast": "Ligação copiada",
  "film.share.copyErrorToast": "Não foi possível copiar a ligação",

  "film.body.filmWords.title": "As <em>palavras</em> do próprio filme",
  "film.body.cast.title": "Elenco e <em>equipa</em>",
  "film.body.tag.member": "Pessoa da QueerPulse",
  "film.body.filmmaker.stat.films_one": "{count} filme no Cinema",
  "film.body.filmmaker.stat.films_other": "{count} filmes no Cinema",
  "film.body.filmmaker.stat.earned": "ganho aqui",
  "film.body.filmmaker.viewProfileCta": "Ver perfil",
  "film.body.filmmaker.followCta": "Seguir cineasta",
  "film.body.filmmaker.followingCta": "A seguir",
  "film.body.filmmaker.followedToast": "A seguir {name}",
  "film.body.filmmaker.unfollowedToast": "Deixaste de seguir {name}",

  // ── Detalhe da coleção (CinemaCollectionPage.tsx + Header/Essay/Films/Aside)
  // — só o chrome; o ensaio/estatísticas/lista de filmes/preços de cada
  // coleção são conteúdo dessa coleção e ficam em inglês (vêm de
  // GET /cinema/collections/:slug em modo live) ──────────────────────────────
  "collection.notFound.eyebrow": "Coleção não encontrada",
  "collection.notFound.title":
    "Não conseguimos encontrar <em>essa coleção</em>",
  "collection.notFound.body":
    "Pode ter sido renomeada ou retirada. Explora o catálogo completo para veres para onde foram os filmes.",
  "collection.notFound.browseCta": "Ver todos os filmes",
  "collection.outro.title": "Um cinema que <em>argumenta</em>.",
  "collection.outro.sub":
    "As coleções são argumentos da curadoria. Quem apoia financia as próximas.",
  "collection.backCta": "Voltar ao Cinema",
  "collection.details.heading": "Detalhes da coleção",
  "collection.details.startWatchingCta": "Começar a ver",
  "collection.details.saveCta": "+ Guardar coleção",
  "collection.films.watchCta": "Ver",
  "collection.films.watchNowCta": "Ver agora",
  "collection.films.seeAllFallback": "Ver todos os filmes",
  "collection.aside.progressHeading": "O teu progresso",
  "collection.aside.progressHint": "Inicia sessão para veres onde ficaste",
  "collection.aside.signInCta": "Iniciar sessão para acompanhar o progresso",
  "collection.aside.relatedHeading": "Coleções relacionadas",

  // ── Índice de coleções (CinemaCollectionsPage.tsx, CinemaCollectionsSections.tsx)
  // — chips de filtro + chrome da página; a citação do cabeçalho, a
  // descrição/estatísticas/curadoria de cada coleção e o texto da proposta
  // de coleção são conteúdo editorial desta página e ficam em inglês ────────
  "collectionsIndex.filter.all": "Todas",
  "collectionsIndex.filter.new": "Novas",
  "collectionsIndex.filter.shortCollections": "Coleções curtas",
  "collectionsIndex.filterLabel": "Filtrar:",
  "collectionsIndex.summary_one":
    "{count} coleção · {filmTotal} filmes no total",
  "collectionsIndex.summary_other":
    "{count} coleções · {filmTotal} filmes no total",
  "collectionsIndex.empty.title": "Ainda não há coleções neste filtro.",
  "collectionsIndex.empty.body":
    "O conselho está sempre a construir. Tenta outra lente.",
  "collectionsIndex.empty.resetCta": "Mostrar todas as coleções",
  "collectionsIndex.outro.title": "Começa a <em>vaguear</em>.",
  "collectionsIndex.outro.sub":
    "É com as coleções que discutimos cinema. Escolhe uma e começa.",
  "collectionsIndex.outro.cta": "Abrir uma coleção",
  "collectionsIndex.card.curatedBy": "Com curadoria de",
  "collectionsIndex.propose.toast":
    "Envia a tua tese de 200 palavras para hello@queerpulse.com. O conselho responde em 3 semanas.",
  "collectionsIndex.propose.cta": "Propor uma coleção",
  "collectionsIndex.propose.meetCouncilCta": "Conhecer o conselho",

  // ── Perfil de curadoria (CinemaCuratorPage.tsx, CuratorHero/Main/Aside.tsx)
  // — só o chrome; a biografia, a citação, as notas de programação e as
  // entradas do bloco de notas de cada pessoa são conteúdo do seu próprio
  // perfil e ficam em inglês (vêm de GET /cinema/curators/:slug em modo live) ─
  "curator.notFound.title": "Perfil de curadoria não encontrado",
  "curator.notFound.description":
    "Esta página de curadoria não existe ou foi movida. Conhece o conselho na página Sobre do Cinema.",
  "curator.notFound.backCta": "Voltar ao Cinema",
  "curator.crumb.council": "Conselho",
  "curator.crumb.backCta": "Voltar ao conselho",
  "curator.outro.openCollectionCta": "Abrir a coleção",
  "curator.main.coverFilmsTitle": "Filmes de capa <em>recentes</em>",
  "curator.main.programmesTotal_one": "{count} programação no total",
  "curator.main.programmesTotal_other": "{count} programações no total",
  "curator.main.collectionsByTitle": "Coleções <em>de {name}</em>",
  "curator.main.notebookTitle": "Do <em>bloco de notas</em>",
  "curator.main.notebookEntries_one": "{count} entrada",
  "curator.main.notebookEntries_other": "{count} entradas",
  "curator.aside.otherCuratorsHeading": "Outras pessoas da curadoria",
  "curator.aside.contactHeading": "Contacto",
  "curator.aside.contactBody":
    "Para questões de imprensa, propostas de exibição ou sugestões de coleção, contacta {name} através da cooperativa.",
  "curator.aside.contactCta": "Contactar {name}",
  "curator.aside.proposeHeading": "Propor uma coleção",
  "curator.aside.proposeBody":
    "Tens uma tese? Um conjunto de filmes que, lado a lado, defendem uma ideia? Escreve ao conselho.",
  "curator.aside.proposeCta": "Propor",

  // ── Perfil de cineasta (CinemaFilmmakerPage.tsx, FilmmakerHero/Main/Aside.tsx)
  // — só o chrome; a biografia, a declaração, a filmografia, os festivais e
  // os eventos de cada pessoa são conteúdo do seu próprio perfil e ficam em
  // inglês (vêm de GET /cinema/filmmakers/:slug em modo live) ───────────────
  "filmmaker.notFound.title": "Perfil de cineasta não encontrado",
  "filmmaker.notFound.description":
    "Esta página não existe ou foi movida. Explora o Cinema para encontrares trabalho de pessoas cineastas queer em toda a cooperativa.",
  "filmmaker.crumb.backCta": "Voltar ao Cinema",
  "filmmaker.outro.title": "Faz algo. <em>Recebe por isso.</em>",
  "filmmaker.outro.sub":
    "Submete o teu filme ao Cinema. A divisão é igual para todas as pessoas.",
  "filmmaker.hero.tipCta":
    "Dar gorjeta a {name} · 100% vai diretamente para essa pessoa",
  "filmmaker.hero.requestScreeningCta": "Pedir uma exibição",
  "filmmaker.hero.connectCta": "Conectar na QueerPulse",
  "filmmaker.main.filmographyTitle": "Filmografia <em>no Cinema</em>",
  "filmmaker.main.filmsTotal_one": "{count} filme no total",
  "filmmaker.main.filmsTotal_other": "{count} filmes no total",
  "filmmaker.main.festivalCircuitTitle": "Circuito de <em>festivais</em>",
  "filmmaker.main.upcomingEventsTitle": "Próximos eventos <em>de {name}</em>",
  "filmmaker.aside.tipHeading": "Dar gorjeta a {name}",
  "filmmaker.aside.tipSub":
    "100% vai para {name}. A cooperativa não retém nada de uma gorjeta. As gorjetas dão-lhe meios para continuar a criar.",
  "filmmaker.aside.sendCta": "Enviar {amount}",
  "filmmaker.aside.tippedToast": "{amount} a caminho de {name}. Agradecemos",
  "filmmaker.aside.tippedNote_one":
    "<strong>{count} pessoa</strong> deu gorjeta a {name} este mês.",
  "filmmaker.aside.tippedNote_other":
    "<strong>{count} pessoas</strong> deram gorjeta a {name} este mês.",
  "filmmaker.aside.splitHeading": "A divisão da cooperativa",
  "filmmaker.aside.splitBody":
    "Quando alugas qualquer filme de {name}, <strong>80%</strong> vai para essa pessoa. Quando compras, o mesmo. As gorjetas são 100%. A divisão é igual para todas as pessoas cineastas no Cinema.",
  "filmmaker.aside.seeOpenCallsCta": "Ver convocatórias abertas",

  // ── Feito aqui / Shorts (CinemaShortsPage.tsx + Header/Intro/Curated/
  // Shelves/Catalog/Parts/Community.tsx) — só o chrome + vocabulário de
  // filtro/ordenação/idioma; a nota semanal da curadoria, o filme em
  // destaque, as sessões em grupo, as opções de votação e os números de
  // transparência são conteúdo editorial/comunitário desta página e ficam
  // em inglês ─────────────────────────────────────────────────────────────
  "shorts.toast.savedToWatchlist": "Guardado na tua lista para ver",
  "shorts.toast.linkCopiedShare": "Ligação copiada. Partilha “{label}”",
  "shorts.outro.title": "Dá uma gorjeta a <em>quem fez o filme</em>.",
  "shorts.outro.sub":
    "100% vai para essa pessoa. Sem taxas. Sem mínimo. Vê primeiro, decide depois.",
  "shorts.outro.browseCta": "Ver todos os filmes da comunidade",
  "shorts.header.eyebrow": "Filmes da comunidade · todos grátis para ver",
  "shorts.header.sub":
    "Curtas, médias-metragens e documentários feitos por pessoas da QueerPulse. Grátis para ver, pago para fazer. Dá uma gorjeta a quem fez o filme. 100% vai para essa pessoa.",
  "shorts.curatorNote.readPastNotesCta": "ler notas anteriores",
  "shorts.accessNote.body":
    "<strong>Todos os filmes têm legendas.</strong> As notas de conteúdo aparecem em cada filme, e os trabalhos com audiodescrição estão marcados com AD. Filtra pelas tuas necessidades de acesso abaixo.",
  "shorts.spotlight.mostWatchedBadge": "Mais visto esta semana",
  "shorts.spotlight.communityPickKicker":
    "Escolha da comunidade · semana {week}",
  "shorts.spotlight.watchNowCta": "Ver agora · grátis",
  "shorts.spotlight.tipCollectiveCta": "Dar uma gorjeta ao coletivo",
  "shorts.spotlight.becomeSustainerCta": "Torna-te apoiante",
  "shorts.shelf.newThisWeek.title": "Novo <em>esta semana</em>",
  "shorts.shelf.newThisWeek.sub":
    "Filmes submetidos e aprovados nos últimos 7 dias",
  "shorts.shelf.newThisWeek.cta": "Ver todos os novos",
  "shorts.shelf.becauseYouTipped.title":
    "Porque deste gorjeta a <em>{filmTitle}</em>",
  "shorts.shelf.becauseYouTipped.sub": "Mais de {maker} e filmes no mesmo tom",
  "shorts.shelf.becauseYouTipped.cta": "Página de {maker}",
  "shorts.shelf.firstFilm.title": "O primeiro <em>filme de alguém</em>",
  "shorts.shelf.firstFilm.sub":
    "As estreias merecem um primeiro público. Faz parte dele",
  "shorts.shelf.firstFilm.cta": "Ver todas as estreias",
  "shorts.shelf.mostTipped.title": "Mais <em>gorjetas</em>",
  "shorts.shelf.mostTipped.sub":
    "Filmes em que a comunidade foi generosa este mês",
  "shorts.shelf.mostTipped.cta": "Ver todos os filmes",
  "shorts.shelf.continueWatching.title": "Continuar <em>a ver</em>",
  "shorts.shelf.continueWatching.sub": "Retoma onde ficaste",
  "shorts.shelf.continueWatching.cta": "A tua biblioteca",
  "shorts.shelf.continueWatching.minutesLeft":
    "{minutes} min restantes · {maker}",
  "shorts.shelf.programmes.title": "Ver por <em>programação</em>",
  "shorts.shelf.programmes.sub":
    "Conjuntos de curtas com curadoria de pessoas da comunidade, uma forma de entrar quando não sabes por onde começar",
  "shorts.shelf.programmes.cta": "Todas as programações",
  "shorts.shelf.programmes.shareAriaLabel": "Partilhar programação",
  "shorts.shelf.meetMakers.title": "Conhece quem <em>faz os filmes</em>",
  "shorts.shelf.meetMakers.sub":
    "Todos os filmes aqui têm uma pessoa por trás. Diz olá",
  "shorts.shelf.meetMakers.cta": "Todas as pessoas cineastas",
  "shorts.catalog.title": "Explora o <em>catálogo completo</em>",
  "shorts.catalog.sub":
    "Todos os filmes da comunidade: filtra, ordena e pesquisa à tua maneira",
  "shorts.catalog.cta": "Abrir em Explorar",
  "shorts.catalog.searchPlaceholder": "Pesquisa filmes, cineastas ou temas…",
  "shorts.catalog.searchAriaLabel": "Pesquisar filmes",
  "shorts.catalog.languageLabel": "Idioma",
  "shorts.catalog.sortLabel": "Ordenar",
  "shorts.catalog.surpriseCta": "Surpreende-me",
  "shorts.catalog.surpriseToast": "Experimenta este: {title}",
  "shorts.catalog.allFilmsChip": "Todos os filmes",
  "shorts.catalog.empty.title": "Ainda nada corresponde",
  "shorts.catalog.empty.body":
    "Nenhum filme corresponde a essa combinação. Tira um filtro ou diz-nos o que gostavas que existisse. Encomendamos filmes a partir dos pedidos da comunidade.",
  "shorts.catalog.empty.clearCta": "Limpar filtros",
  "shorts.catalog.empty.suggestCta": "Sugerir um filme",
  "shorts.catalog.count_one": "{count} filme · todos grátis para ver",
  "shorts.catalog.count_other": "{count} filmes · todos grátis para ver",
  "shorts.card.runtime": "{minutes} min",
  "shorts.card.ccBadge": "CC",
  "shorts.card.adBadge": "AD",
  "shorts.card.saveAriaLabel": "Guardar na lista para ver",
  "shorts.card.watches_one": "{count} visualização",
  "shorts.card.watches_other": "{count} visualizações",
  "shorts.card.contentNoteLabel": "nota de conteúdo",
  "shorts.card.contentNoteHeading": "Nota de conteúdo",
  "shorts.card.noContentNotes": "sem notas de conteúdo",
  "shorts.watchParties.title": "Ver <em>em conjunto</em>",
  "shorts.watchParties.sub":
    "Sessões ao vivo onde o conjunto passa todo seguido, com quem fez os filmes no chat",
  "shorts.watchParties.hostCta": "Organizar uma",
  "shorts.watchParties.nextBadge": "A seguir",
  "shorts.watchParties.goingCount_one": "{count} presença",
  "shorts.watchParties.goingCount_other": "{count} presenças",
  "shorts.watchParties.goingCta": "Vou",
  "shorts.watchParties.rsvpFreeCta": "Confirmar presença · grátis",
  "shorts.watchParties.rsvpToast": "Vais participar · {title}",
  "shorts.vote.title": "Programa o <em>próximo conjunto</em>",
  "shorts.vote.window":
    "As pessoas escolhem o tema de agosto · a votação fecha a 20 de julho",
  "shorts.vote.yourPickLabel": "A tua escolha",
  "shorts.vote.voteCta": "Votar",
  "shorts.vote.countedToast": "Voto contabilizado. Agradecemos",
  "shorts.transparency.heading": "Para onde foi o dinheiro · junho",
  "shorts.transparency.ledgerCta": "Ver o registo público",
  "shorts.submitCta.eyebrow": "O teu filme podia estar aqui",
  "shorts.submitCta.title": "Fizeste alguma coisa? Submete-a.",
  "shorts.submitCta.body":
    "Qualquer pessoa da QueerPulse pode submeter ao Feito aqui. Grátis para listar, grátis para ver. Ficas com os teus direitos. As gorjetas vão 100% para ti. Há também uma encomenda de {amount} que fecha a 21 de junho.",
  "shorts.submitCta.cta": "Submete o teu filme",
  "shorts.submitCta.seeGrantsCta": "Ver bolsas abertas",
  "shorts.curatorNote.eyebrow": "Da programação · semana {week}",
  "shorts.filterCat.runtime": "Duração",
  "shorts.filterCat.type": "Tipo",
  "shorts.filterCat.access": "Acesso",
  "shorts.filterCat.more": "Mais",
  "shorts.filter.rtU10": "Menos de 10 min",
  "shorts.filter.rt1030": "10 a 30 min",
  "shorts.filter.rt30": "Mais de 30 min",
  "shorts.filter.kDoc": "Documentário",
  "shorts.filter.kNar": "Narrativa",
  "shorts.filter.kEss": "Ensaio / experimental",
  "shorts.filter.aAd": "Com audiodescrição",
  "shorts.filter.aCnf": "Sem notas de conteúdo",
  "shorts.filter.mGrant": "Com financiamento",
  "shorts.filter.mLisbon": "Lisboa",
  "shorts.filter.mSaved": "Guardados",
  "shorts.lang.any": "Qualquer idioma",
  "shorts.lang.pt": "Português",
  "shorts.lang.es": "Espanhol",
  "shorts.lang.ptbr": "Português-BR",
  "shorts.lang.en": "Legendas em inglês",
  "shorts.sort.newest": "Mais recentes primeiro",
  "shorts.sort.mostWatched": "Mais vistos",
  "shorts.sort.mostTipped": "Mais gorjetas",
  "shorts.sort.shortest": "Mais curtos primeiro",
  "shorts.sort.staffPicks": "Escolhas da equipa",

  // ── Sobre (CinemaAboutPage.tsx, CinemaAboutSections.tsx, cinemaAbout.data.tsx) ─
  "about.hero.eyebrow": "QueerPulse Cinema · a cooperativa",
  "about.hero.title": "Um cinema, um arquivo, <em>uma cooperativa</em>.",
  "about.hero.sub":
    "O QueerPulse Cinema é programado por pessoas queer, pago a pessoas queer e governado por quem faz os filmes e por quem o apoia.",
  "about.deed.label": "A escritura · em linguagem simples",
  "about.deed.p1":
    "O QueerPulse Cinema existe porque as plataformas de streaming não foram feitas para nós. Ficam com 70%. Mostram os nossos filmes entre coisas que nunca escolheríamos. Enterram as nossas comunidades em etiquetas de identidade única e armadilhas algorítmicas.",
  "about.deed.p2":
    "Por isso construímos algo diferente. <strong>80% de cada aluguer ou compra</strong> vai para quem fez o filme, pago na segunda-feira seguinte. 100% de cada gorjeta vai diretamente para essa pessoa. A divisão é igual para todas as pessoas cineastas, sem qualquer exceção.",
  "about.deed.p3":
    "O contrato não é exclusivo. Ficas com o teu filme. Podes mostrá-lo em qualquer outro lugar. Não há fidelização, nem exclusividade territorial, nem direito de preferência. Limitamo-nos a exibi-lo.",
  "about.deed.p4":
    "O conselho de curadoria (seis pessoas, com rotação anual) programa o catálogo. Recebem um estipêndio votado por apoiantes do escalão mecenas. O registo é público. O fundo de encomendas é público. O cálculo da divisão é público.",
  "about.deed.p5": "É este o acordo, por inteiro.",
  "about.principles.title": "Seis <em>princípios</em>",
  "about.principles.p1.title": "Quem faz o filme vem primeiro",
  "about.principles.p1.body":
    "80% de cada transação, pago semanalmente. 100% das gorjetas. A divisão é igual para todas as pessoas. Sem exceções. Sem renegociação. Está na escritura.",
  "about.principles.p2.title": "Programar é autoria",
  "about.principles.p2.body":
    "A curadoria é autoria: escreve introduções, constrói argumentos, programa sequências. O nome de cada pessoa curadora está em tudo o que escolhe.",
  "about.principles.p3.title": "O acesso é prioridade",
  "about.principles.p3.body":
    "Todos os filmes têm legendas. A audiodescrição cresce todas as semanas. Notas de conteúdo com marcação temporal em cada título. Faixas de língua gestual sempre que possível. Não é um luxo.",
  "about.principles.p4.title": "Não exclusivo, sempre",
  "about.principles.p4.body":
    "O filme nunca é nosso. Quem o fez pode mostrá-lo onde, quando e em que formato quiser. Sem exclusividade territorial. Sem fidelização. Qualquer das partes pode terminar o contrato com 30 dias de aviso prévio.",
  "about.principles.p5.title": "O registo é público",
  "about.principles.p5.body":
    "Todos os meses publicamos: total pago a cineastas, total de visualizações, percentagem média para cineastas, saldo do fundo de encomendas. Auditado trimestralmente. Sem asteriscos.",
  "about.principles.p6.title": "A porta continua aberta",
  "about.principles.p6.body":
    "Os filmes da comunidade são sempre gratuitos. Os eventos abertos são sempre gratuitos. A quota de apoiante nunca é condição para ver algo feito aqui, para a comunidade.",
  "about.split.title": "A divisão, <em>explicada</em>",
  "about.split.body1":
    "Quando alugas um filme por {rentPrice}, {filmmakerShare} vai para quem o fez. São 80%. Os restantes 20% cobrem o processamento de pagamentos (Stripe/IBAN, cerca de 12%) e os custos de alojamento de vídeo e legendagem (cerca de 8%).",
  "about.split.body2":
    "Numa compra direta de {buyPrice}, aplica-se a mesma divisão 80/20: {buyFilmmakerShare} para quem fez o filme. Nas gorjetas, 100% vai para essa pessoa. Não retemos nada de uma gorjeta.",
  "about.split.body3":
    "O fundo da biblioteca de apoiantes é distribuído todos os meses com base nos minutos vistos: 80% da receita das subscrições, depois dos custos da plataforma, vai para quem faz os filmes.",
  "about.split.viewAccountsCta": "Ver as contas públicas completas",
  "about.split.exampleHeading": "Exemplo: aluguer de {price}",
  "about.split.divideLabel": "Como se divide {price}",
  "about.split.legend.filmmaker": "Quem fez o filme (80%)",
  "about.split.legend.paymentFees": "Taxas de pagamento (12%)",
  "about.split.legend.hosting": "Alojamento (8%)",
  "about.split.tipsNote":
    "As gorjetas são 100% para quem fez o filme. Sem dedução.",
  "about.council.title": "O conselho de <em>curadoria</em>",
  "about.council.sub":
    "Seis pessoas que programam o Cinema. Mudam todos os anos, com nomeação da comunidade e confirmação por voto de apoiantes. Cada uma traz uma geografia, um foco e um olhar diferentes.",
  "about.gov.ledgerTitle": "Registo público · {month}",
  "about.gov.ledger.sustainers": "Apoiantes",
  "about.gov.ledger.paidToFilmmakers": "Pago a cineastas este mês",
  "about.gov.ledger.filmsStreamed": "Filmes em streaming este mês",
  "about.gov.ledger.averageShare": "Percentagem média para cineastas",
  "about.gov.ledger.commissioningPool":
    "Fundo de encomendas (temporada {season})",
  "about.gov.ledger.filmsInCatalogue": "Filmes no catálogo",
  "about.gov.fullAccountsCta": "Contas completas",
  "about.gov.decisionsTitle": "Como se tomam as decisões",
  "about.gov.decision.programme": "Decisões de programação",
  "about.gov.decision.programmeValue": "Conselho de curadoria",
  "about.gov.decision.stipend": "Estipêndio da curadoria",
  "about.gov.decision.stipendValue": "Voto de mecenas",
  "about.gov.decision.revenueSplit": "Divisão de receita",
  "about.gov.decision.revenueSplitValue": "Não negociável",
  "about.gov.decision.openCallBriefs": "Termos das convocatórias",
  "about.gov.decision.openCallBriefsValue": "Conselho + comunidade",
  "about.gov.decision.annualAssembly": "Assembleia anual",
  "about.gov.decision.annualAssemblyValue": "Todas as pessoas mecenas",
  "about.gov.decision.audit": "Auditoria",
  "about.gov.decision.auditValue": "Trimestral",
  "about.gov.rightsCta": "Direitos de cineastas",
  "about.outro.title": "Apoia <em>o cinema</em>.",
  "about.outro.sub":
    "{price}/mês. Cancela quando quiseres. Cada apoiante mantém a porta aberta.",
  "about.outro.cta": "Torna-te apoiante",

  // ── Direitos (CinemaRightsPage.tsx, RightsHero/SideNav/ContractCard.tsx) —
  // só o chrome (hero, tabela-resumo, navegação lateral, rótulos de secção,
  // cartão do contrato). As perguntas/respostas da FAQ (RightsFaqParts.tsx) e
  // o título/corpo do bloco de contacto citam cláusulas contratuais precisas
  // e ficam deliberadamente em inglês — ver o relatório do sweep de i18n.  ──
  "rights.hero.eyebrow": "Para cineastas · os teus direitos",
  "rights.hero.title": "O teu filme <em>continua teu</em>.",
  "rights.hero.sub":
    "Tudo sobre como a cooperativa trata o teu trabalho: a divisão, o contrato, o que podemos e não podemos fazer, como sais se quiseres. Linguagem simples, sem asteriscos.",
  "rights.hero.shortVersionHeading": "A versão resumida",
  "rights.shortVersion.revenueSplit.label": "Divisão de receita",
  "rights.shortVersion.revenueSplit.value": "80% para ti",
  "rights.shortVersion.tips.label": "Gorjetas",
  "rights.shortVersion.tips.value": "100% para ti",
  "rights.shortVersion.contractType.label": "Tipo de contrato",
  "rights.shortVersion.contractType.value": "Não exclusivo",
  "rights.shortVersion.territory.label": "Território",
  "rights.shortVersion.territory.value": "Tu escolhes",
  "rights.shortVersion.exitNotice.label": "Aviso de saída",
  "rights.shortVersion.exitNotice.value": "30 dias",
  "rights.shortVersion.rightsRetained.label": "Direitos que manténs",
  "rights.shortVersion.rightsRetained.value": "Todos",
  "rights.sideNav.ariaLabel": "Nesta página",
  "rights.section.contract.label": "O contrato",
  "rights.section.contract.title": "O <em>contrato</em>",
  "rights.section.revenue.label": "Receita e pagamento",
  "rights.section.revenue.title": "Receita <em>e pagamento</em>",
  "rights.section.territory.label": "Território e exclusividade",
  "rights.section.territory.title": "Território <em>e exclusividade</em>",
  "rights.section.content.label": "O teu conteúdo",
  "rights.section.content.title": "O teu <em>conteúdo</em>",
  "rights.section.exit.label": "Rescisão e saída",
  "rights.section.exit.title": "Rescisão <em>e saída</em>",
  "rights.section.access.label": "Acessibilidade",
  "rights.section.access.title": "<em>Acessibilidade</em>",
  "rights.contractCard.eyebrow": "O contrato, em linguagem simples",
  "rights.contractCard.title": "Aquilo que aceitas e aquilo que nós aceitamos.",
  "rights.contractCard.point.pay": "Pagamos-te 80% de cada transação",
  "rights.contractCard.point.tips": "100% das gorjetas vão para ti, sem taxas",
  "rights.contractCard.point.nonExclusive":
    "Não exclusivo: mostra-o também noutros sítios",
  "rights.contractCard.point.territory":
    "Escolhes em que territórios disponibilizamos o filme",
  "rights.contractCard.point.consent":
    "Nunca alteramos o teu filme sem consentimento por escrito",
  "rights.contractCard.point.withdraw":
    "Podes retirar o filme com um aviso prévio por escrito de 30 dias",
  "rights.contractCard.downloadToast":
    "O contrato completo em PDF chega em breve.",
  "rights.contractCard.downloadCta": "Descarregar o contrato completo (PDF)",
  "rights.contact.contactTeamCta": "Contactar a equipa de direitos",
  "rights.contact.submitCta": "Submeter um filme",

  // ── Chamadas abertas (CinemaOpenCallsPage.tsx + Hero/HowItWorks/Body.tsx) —
  // só o chrome. O corpo, os detalhes, os montantes, os prazos e o número de
  // candidaturas de cada encomenda/residência são conteúdo dessa chamada e
  // ficam em inglês, tal como o precedente dos dados fictícios no resto deste
  // ficheiro. ─────────────────────────────────────────────────────────────
  "openCalls.hero.sub":
    "Encomendas, residências e mentorias: financiadas por apoiantes, pagas pela cooperativa, distribuídas através do Cinema. Só para cineastas queer. Qualquer pessoa pode candidatar-se.",
  "openCalls.hero.seasonLabel": "Temporada 3 · primavera/verão 2026",
  "openCalls.hero.sidebarNote":
    "Financiado pelas subscrições de apoiantes. O fundo cresce todos os meses. Cada apoiante que se junta acrescenta ~{amount} ao fundo da próxima temporada.",
  "openCalls.hero.stat.totalAvailable": "Total disponível",
  "openCalls.hero.stat.activeCalls": "Chamadas ativas",
  "openCalls.hero.stat.applicationsSoFar": "Candidaturas até agora",
  "openCalls.hero.stat.filmsFunded": "Filmes financiados até à data",
  "openCalls.how.title": "Como funciona o <em>fundo</em>",
  "openCalls.how.step1.title": "Apoiantes financiam-no",
  "openCalls.how.step1.body":
    "Os {price}/mês de cada apoiante contribuem com ~{poolShare} por mês para o fundo de encomendas. O total do fundo é público.",
  "openCalls.how.step2.title": "A curadoria define as chamadas",
  "openCalls.how.step2.body":
    "Em cada temporada, o conselho de curadoria escreve os termos: abertos, específicos, pensados a partir dos filmes que quer ver nascer.",
  "openCalls.how.step3.title": "Cineastas candidatam-se",
  "openCalls.how.step3.body":
    "As candidaturas são avaliadas pelo conselho de curadoria. Decisões em 14 dias. Feedback por escrito, aceite ou não.",
  "openCalls.how.step4.title": "Os filmes estreiam aqui",
  "openCalls.how.step4.body":
    "O trabalho encomendado estreia primeiro no QueerPulse Cinema, sendo depois distribuído livremente ou com uma divisão de receita à escolha de quem fez o filme.",
  "openCalls.body.commissionsTitle": "Encomendas <em>e bolsas</em>",
  "openCalls.body.openCount": "{count} em aberto",
  "openCalls.body.residenciesTitle": "Residências <em>e mentorias</em>",
  "openCalls.body.gotMadeTitle": "O que <em>se fez</em>",
  "openCalls.body.allFundedCta": "Todos os filmes financiados",
  "openCalls.card.deadlineLabel": "Prazo",
  "openCalls.card.applyNowCta": "Candidata-te agora",
  "openCalls.card.downloadBriefCta": "Descarregar termos (PDF)",
  "openCalls.card.downloadToast":
    "Os termos em PDF estão a ser descarregados. Verifica os teus ficheiros.",
  "openCalls.card.applyCta": "Candidata-te",
  "openCalls.outro.title": "Financia a <em>próxima</em> chamada.",
  "openCalls.outro.sub":
    "Quem apoia financia as encomendas. Cada nova adesão faz crescer o fundo da próxima temporada.",
  "openCalls.outro.cta": "Torna-te apoiante por {price}/mês",

  // ── Adesão (CinemaMembershipPage.tsx + Pays.tsx) — página de preços/planos.
  // Nomes de escalão, descrições e pontos de funcionalidades são copy de
  // marketing da própria plataforma (nunca vinda da API), por isso, ao
  // contrário da maior parte deste ficheiro, tudo aqui é traduzido. ────────
  "membership.hero.eyebrow": "QueerPulse Cinema · adesão de apoiante",
  "membership.hero.title":
    "O cinema <em>continua aberto</em> porque tu estás nele.",
  "membership.hero.sub":
    "Quem apoia financia os filmes, as encomendas, as legendas e a curadoria. Em troca: tudo. Sem algoritmo, sem fidelização, sem padrões enganosos. Cancela quando quiseres.",
  "membership.tier.free.tag": "Grátis · sempre",
  "membership.tier.free.name": "A porta",
  "membership.tier.free.desc":
    "A porta está aberta. Filmes da comunidade, curtas do Feito aqui e filmes selecionados do escalão gratuito. Não precisas de conta. Sem limite de tempo.",
  "membership.tier.free.feature1":
    "Todos os filmes do escalão gratuito (40+ no catálogo)",
  "membership.tier.free.feature2": "Todas as curtas do Feito aqui",
  "membership.tier.free.feature3": "Eventos ao vivo e Q&As gratuitos",
  "membership.tier.free.feature4": "Legendas e audiodescrição",
  "membership.tier.free.feature5": "Biblioteca de apoiantes (100+ filmes)",
  "membership.tier.free.feature6": "Downloads offline",
  "membership.tier.free.feature7": "Votos nas convocatórias",
  "membership.tier.free.cta": "Explorar filmes gratuitos",
  "membership.tier.sustainer.tag": "Apoiante · mensal",
  "membership.tier.sustainer.name": "O lugar",
  "membership.tier.sustainer.desc":
    "Tudo o que o Cinema tem. Além disso, os teus {price} financiam diretamente o fundo de encomendas, o fundo de legendagem e o estipêndio da curadoria. O valor é transparente.",
  "membership.tier.sustainer.feature1": "Tudo no escalão Grátis",
  "membership.tier.sustainer.feature2":
    "Biblioteca completa de apoiantes, 142 filmes",
  "membership.tier.sustainer.feature3":
    "Downloads offline (títulos para apoiantes)",
  "membership.tier.sustainer.feature4":
    "Sessões em grupo com quem também apoia",
  "membership.tier.sustainer.feature5": "Vota nas convocatórias e encomendas",
  "membership.tier.sustainer.feature6":
    "Bloco de notas da curadoria, ensaios completos",
  "membership.tier.sustainer.feature7":
    "Acesso a cópias de festival (screeners)",
  "membership.tier.sustainer.cta": "Torna-te apoiante · {price}/mês",
  "membership.tier.sustainer.note":
    "Cancela quando quiseres. Sem fidelização. Sem padrões enganosos.",
  "membership.tier.sustainer.badge": "A escolha da maioria",
  "membership.tier.patron.tag": "Mecenas · mensal",
  "membership.tier.patron.name": "O mecenato",
  "membership.tier.patron.desc":
    "Tudo no escalão Apoiante e ainda o teu nome no mural público de mecenas e uma contribuição maior para o fundo de encomendas (~{poolShare}/mês após custos).",
  "membership.tier.patron.feature1": "Tudo no escalão Apoiante",
  "membership.tier.patron.feature2": "Nome no mural de mecenas (opcional)",
  "membership.tier.patron.feature3":
    "Contributo direto nas próximas convocatórias",
  "membership.tier.patron.feature4":
    "Convite para a assembleia anual da cooperativa",
  "membership.tier.patron.feature5":
    "~{poolShare}/mês para o fundo de encomendas",
  "membership.tier.patron.feature6":
    "Cópias antecipadas antes do público em geral",
  "membership.tier.patron.feature7": "Dois convites para acompanhantes por ano",
  "membership.tier.patron.cta": "Torna-te mecenas · {price}/mês",
  "membership.tier.patron.note": "Cancela quando quiseres.",
  "membership.pays.title": "Para onde o dinheiro <em>vai mesmo</em>",
  "membership.pays.sub":
    "Publicamos o detalhe completo todos os trimestres. Fica aqui o resumo: números honestos, atualizados todos os meses.",
  "membership.pays.filmmakers.title": "Pago a cineastas",
  "membership.pays.filmmakers.body":
    "80% de cada aluguer ou compra vai diretamente para quem fez o filme. As gorjetas são 100% suas. O fundo de apoiantes é distribuído todos os meses conforme os minutos vistos.",
  "membership.pays.filmmakers.numSub": "Este mês · para cineastas",
  "membership.pays.commissioning.title": "Fundo de encomendas",
  "membership.pays.commissioning.body":
    "~20% das subscrições de apoiantes entra no fundo de encomendas: convocatórias, residências e apoio à legendagem para cineastas da comunidade.",
  "membership.pays.commissioning.numSub": "Disponível esta temporada",
  "membership.pays.curators.title": "Curadoria e legendas",
  "membership.pays.curators.body":
    "O conselho de curadoria recebe um estipêndio trimestral votado por quem é mecenas. Um fundo de legendagem separado apoia cineastas que não podem pagar a legendagem.",
  "membership.pays.curators.numSub": "Pessoas na curadoria",
  "membership.ledger.label": "Registo público · {month} · atualizado à segunda",
  "membership.ledger.sustainers.label": "Apoiantes",
  "membership.ledger.sustainers.note": "Mais 38 este mês",
  "membership.ledger.paidToFilmmakers.note": "Este mês, todas as transações",
  "membership.ledger.filmsInCatalogue.note": "9 novos este mês",
  "membership.ledger.commissionPool.label": "Fundo de encomendas",
  "membership.ledger.commissionPool.note":
    "Temporada 3 · 4 convocatórias abertas",
  "membership.ledger.fullAccountsCta": "Contas públicas completas",

  // ── Wizard de submissão (CinemaSubmitPage.tsx, CinemaSubmitStepper.tsx,
  // CinemaSubmitAside.tsx) — cabeçalho, stepper, navegação, validação, painel
  // de sucesso e barra lateral de reforço — mais (abaixo, "submit.form.*"/
  // "submit.option.*"/"submit.widgets.*"/"submit.review.*") os campos do
  // formulário (Step1/Steps234/Review — rótulos, placeholders, listas de
  // opções), agora varridos. As duas caixas de consentimento legal ("I hold
  // the rights…" no Passo 3, "I agree to the co-op distribution terms…" na
  // Revisão) ficam deliberadamente em inglês, fixas no código — NÃO passam
  // pelo catálogo — porque uma tradução ligeiramente incorreta mudaria o que
  // a pessoa cineasta está a declarar/aceitar; ver o relatório do sweep. O
  // bloco de chamada aberta na barra lateral é conteúdo dessa chamada e fica
  // em inglês. ─────────────────────────────────────────────────────────────
  "submit.header.eyebrow": "Para cineastas · submissão aberta",
  "submit.header.title": "Submete <em>o teu</em> filme.",
  "submit.header.sub":
    "O Cinema está aberto a qualquer cineasta queer, pessoa da comunidade ou não. Cinco passos, 20 minutos. Escolhes o teu modelo de receita. A divisão é igual para toda a gente: 80% de cada aluguer ou compra vem para ti.",
  "submit.promise.heading": "A promessa, em números",
  "submit.promise.note":
    "Não exclusivo significa que podes continuar a mostrar o filme noutros sítios: festivais, o teu próprio site, outras plataformas. Não há fidelização.",
  "submit.promise.row.yourShareRent": "A tua parte de cada aluguer",
  "submit.promise.row.yourShareBuy": "A tua parte de cada compra",
  "submit.promise.row.yourShareTip": "A tua parte de cada gorjeta",
  "submit.promise.row.paidToYou": "Pago a ti",
  "submit.promise.row.contractType": "Tipo de contrato",
  "submit.promise.value.weekly": "Semanal",
  "submit.promise.value.nonExclusive": "Não exclusivo",
  "submit.stepper.ariaLabel": "Passos da submissão",
  "submit.step.theFilm.label": "O filme",
  "submit.step.theFilm.sub": "Informação básica",
  "submit.step.accessibility.label": "Acessibilidade",
  "submit.step.accessibility.sub": "Legendas e AD",
  "submit.step.rights.label": "Direitos",
  "submit.step.rights.sub": "Território e prazo",
  "submit.step.revenue.label": "Receita",
  "submit.step.revenue.sub": "Como queres vender",
  "submit.step.review.label": "Rever",
  "submit.step.review.sub": "e submeter",
  "submit.nav.next.accessibility": "Seguinte: Acessibilidade",
  "submit.nav.next.rights": "Seguinte: Direitos",
  "submit.nav.next.revenue": "Seguinte: Receita",
  "submit.nav.next.review": "Rever o teu filme",
  "submit.nav.next.submit": "Submeter o teu filme",
  "submit.nav.saveDraft": "Guardar rascunho",
  "submit.nav.back": "Voltar",
  "submit.nav.hint":
    "Passo {step} de {total} · O progresso é guardado automaticamente",
  "submit.blocker.title": "Adiciona primeiro o título do teu filme.",
  "submit.blocker.synopsis": "Uma sinopse curta, nas tuas próprias palavras.",
  "submit.blocker.screener":
    "Cola uma ligação de visionamento para podermos ver o filme.",
  "submit.blocker.rights": "Confirma que detens os direitos, por favor.",
  "submit.blocker.agree":
    "Aceita os termos da cooperativa para submeteres o filme.",
  "submit.toast.draftSaved": "Rascunho guardado neste dispositivo",
  "submit.sending.text": "A enviar o teu filme para a equipa de programação…",
  "submit.toast.submitted": "O teu filme está com a equipa de programação",
  "submit.success.title": "O teu filme está",
  "submit.success.em": "na fila.",
  "submit.success.closeLabel": "Voltar ao Cinema",
  "submit.success.step1":
    "A nossa equipa vê todas as submissões, sem exceção, num prazo de 10 a 14 dias.",
  "submit.success.step2":
    "Respondemos sempre, com notas específicas se for uma recusa.",
  "submit.success.step3":
    "Se for um sim, recebes no prazo de 7 dias após cada aluguer, compra e gorjeta.",
  "submit.success.body":
    "Agradecemos teres-nos confiado o teu filme. Como o contrato é não exclusivo, nada muda para ti noutros sítios. Continua a mostrá-lo onde quiseres enquanto o vemos.",
  "submit.success.anotherCta": "Submeter outro filme",
  "submit.comingSoon.title": "As submissões ainda",
  "submit.comingSoon.em": "não estão abertas.",
  "submit.comingSoon.body":
    "O Feito aqui ainda não recebe filmes, por isso nada do que escreveres aqui é enviado ou guardado. Estamos a construir o processo de submissão. Volta em breve e, entretanto, vê o que a cooperativa já está a exibir.",
  "submit.comingSoon.closeLabel": "Ver o Cinema",
  "submit.aside.nextHeading": "O que acontece a seguir",
  "submit.aside.openCallHeading": "Convocatória aberta",
  "submit.aside.applyCta": "Candidata-te à encomenda",
  "submit.aside.next.point1.strong": "Vemo-lo.",
  "submit.aside.next.point1.rest":
    "A nossa equipa vê todas as submissões em 10 a 14 dias.",
  "submit.aside.next.point2.strong": "Respondemos sempre.",
  "submit.aside.next.point2.rest":
    "Se não o aceitarmos, explicamos porquê em concreto, por palavras nossas.",
  "submit.aside.next.point3.strong": "Contrato não exclusivo.",
  "submit.aside.next.point3.rest":
    "Manténs todos os teus outros direitos. Podes continuar a mostrar o filme onde quiseres.",
  "submit.aside.next.point4.strong": "Pagamento até 7 dias",
  "submit.aside.next.point4.rest":
    "após cada transação, para o teu IBAN ou conta Stripe.",

  // ── Formulário do wizard de submissão (CinemaSubmitStep1.tsx,
  // CinemaSubmitSteps234.tsx, CinemaSubmitReview.tsx, CinemaSubmitParts.tsx,
  // CinemaSubmitWidgets.tsx). "submit.form.*" — cabeçalhos/rótulos/
  // placeholders/texto de ajuda de cada passo.
  "submit.form.step1.heading": "Fala-nos do teu filme",
  "submit.form.step1.sub":
    "Informação básica, visível na página pública do filme",
  "submit.form.step1.title.label": "Título do filme",
  "submit.form.step1.title.placeholder": "ex.: A luz entre os quartos",
  "submit.form.step1.originalTitle.label": "Título original",
  "submit.form.step1.originalTitle.opt": "(se for diferente)",
  "submit.form.step1.originalTitle.placeholder": "Título na língua original",
  "submit.form.step1.year.label": "Ano de produção",
  "submit.form.step1.runtime.label": "Duração (minutos)",
  "submit.form.step1.country.label": "País de origem",
  "submit.form.step1.language.label": "Língua original",
  "submit.form.step1.format.label": "Formato",
  "submit.form.step1.format.ariaLabel": "Formato",
  "submit.form.step1.synopsis.label": "Sinopse",
  "submit.form.step1.synopsis.why":
    "Escrita por ti, com a tua própria voz. 80 a 200 palavras. Descreve o filme como se escrevesses a uma pessoa amiga que ainda não o viu.",
  "submit.form.step1.synopsis.placeholder":
    "Um filme paciente e generoso sobre pessoas queer idosas da classe trabalhadora de Lisboa, feito ao longo de três anos nas cozinhas que as criaram…",
  "submit.form.step1.statement.label": "Nota de realização",
  "submit.form.step1.statement.opt":
    "(opcional, mas aparece na página do filme)",
  "submit.form.step1.statement.why":
    "Porque o fizeste e o que queres que o público traga consigo ao vê-lo. 60 a 120 palavras.",
  "submit.form.step1.statement.placeholder":
    "Faço filmes sobre pessoas a quem nunca perguntaram se queriam ser documentadas…",
  "submit.form.step1.identityTags.label":
    "As tuas etiquetas de identidade como cineasta",
  "submit.form.step1.identityTags.why":
    "Só de autoidentificação. Ajudam quem vê a encontrar mais trabalho feito pelas suas comunidades. Nunca são obrigatórias. Marca o que quiseres mostrar.",
  "submit.form.step1.contentNotes.label": "Notas de conteúdo",
  "submit.form.step1.contentNotes.why":
    "Mostramo-las em destaque, com códigos de tempo se conseguires indicá-los. Pensa nelas como informação: ajudam quem vê a decidir se esta é a noite certa para o teu filme.",
  "submit.form.step1.poster.label": "Carregar cartaz / imagem principal",
  "submit.form.step1.poster.why":
    "De preferência na proporção 3:4. Mínimo de 1800px de altura. Aparece na página do teu filme e na grelha do catálogo.",
  "submit.form.step1.screener.label": "Ligação de visionamento",
  "submit.form.step1.screener.why":
    "Aceitamos ligações protegidas por palavra-passe do Vimeo, Frame.io ou WeTransfer. Vemos todos os filmes antes de os aceitar. Prazo de resposta: 10 a 14 dias.",
  "submit.form.step1.screener.placeholder":
    "https://vimeo.com/… ou cola uma ligação do WeTransfer",

  "submit.form.step2.heading": "Materiais de acessibilidade",
  "submit.form.step2.sub":
    "Legendas, audiodescrição, faixas em língua gestual. Ajudamos se estiveres com dificuldades. Ninguém fica de fora por causa do custo.",
  "submit.form.step2.captions.label": "Já tens legendas?",
  "submit.form.step2.captions.why":
    "Legendamos todos os filmes antes de ficarem disponíveis. Se não tiveres legendas, o nosso fundo de acessibilidade pode fazê-las por ti.",
  "submit.form.step2.captions.ariaLabel": "Legendas",
  "submit.form.step2.captionLangs.label":
    "Línguas de legendagem que consegues fornecer",
  "submit.form.step2.ad.label": "Audiodescrição",
  "submit.form.step2.ad.why":
    "Uma faixa de audiodescrição ou um guião que possamos narrar. Opcional, mas abre o teu filme a pessoas cegas ou com baixa visão.",
  "submit.form.step2.ad.ariaLabel": "Audiodescrição",
  "submit.form.step2.signTracks.label": "Faixas em língua gestual disponíveis",
  "submit.form.step2.notes.label": "Mais alguma coisa que devamos saber",
  "submit.form.step2.notes.opt": "(opcional)",
  "submit.form.step2.notes.placeholder":
    "Códigos de tempo de imagens com luzes intermitentes, notas sensoriais, ou necessidades de acesso tuas que devamos ter em conta…",

  "submit.form.step3.heading": "Os direitos que estás a conceder",
  "submit.form.step3.sub":
    "Sempre não exclusivo. Manténs todos os outros direitos e podes mostrar o filme onde e quando quiseres.",
  "submit.form.step3.territory.label": "Território",
  "submit.form.step3.territory.why":
    "Onde podemos transmiti-lo. A opção Mundial chega a mais gente, mas uma estreia só local é perfeitamente válida.",
  "submit.form.step3.territory.ariaLabel": "Território",
  "submit.form.step3.term.label": "Prazo",
  "submit.form.step3.term.why":
    "Quanto tempo o filme fica no catálogo. Podes retirá-lo mais cedo a qualquer momento, sem penalização.",
  "submit.form.step3.term.ariaLabel": "Prazo",

  "submit.form.step4.heading": "Como queres vender",
  "submit.form.step4.sub":
    "Tu escolhes. Podes alterar isto depois de submeteres, uma vez por ano.",
  "submit.form.step4.rentPrice.label": "Preço de aluguer (2 a 8 €)",
  "submit.form.step4.buyPrice.label": "Preço de compra (mín. 2× o aluguer)",

  "submit.form.review.heading": "Rever e submeter",
  "submit.form.review.sub":
    "Uma última vista de olhos. Podes editar qualquer resposta ou enviar já o filme à equipa.",

  // "submit.option.*" — as próprias listas de opções (Pattern A: `value`
  // canónico em cinemaSubmit.data.ts, `labelKey`/`subKey` resolvidos aqui).
  "submit.option.format.documentary.label": "Documentário",
  "submit.option.format.documentary.sub": "Não ficção",
  "submit.option.format.narrative.label": "Longa-metragem de ficção",
  "submit.option.format.narrative.sub": "Ficção",
  "submit.option.format.short.label": "Curta-metragem",
  "submit.option.format.short.sub": "Até 40 min",
  "submit.option.format.series.label": "Série",
  "submit.option.format.series.sub": "Episódica",
  "submit.option.format.experimental.label": "Experimental",
  "submit.option.format.experimental.sub": "Ensaio / híbrido",
  "submit.option.format.animation.label": "Animação",

  "submit.option.country.pt": "Portugal",
  "submit.option.country.br": "Brasil",
  "submit.option.country.fr": "França",
  "submit.option.country.es": "Espanha",
  "submit.option.country.other": "Outro",

  "submit.option.language.pt": "Português",
  "submit.option.language.en": "Inglês",
  "submit.option.language.fr": "Francês",
  "submit.option.language.es": "Espanhol",
  "submit.option.language.other": "Outra",

  // Termos de autoidentificação (etiquetas da própria pessoa cineasta) — ver
  // a tabela de terminologia queer em docs/i18n/glossary-pt.md; sinalizado
  // no relatório do sweep para atenção extra de revisão nativa.
  "submit.option.identity.lesbian": "Lésbica",
  "submit.option.identity.gay": "Gay",
  "submit.option.identity.bi": "Bi",
  "submit.option.identity.transWoman": "Mulher trans",
  "submit.option.identity.transMan": "Homem trans",
  "submit.option.identity.nonBinary": "Pessoa não binária",
  "submit.option.identity.queer": "Queer",
  "submit.option.identity.intersex": "Intersexo",
  "submit.option.identity.asexual": "Assexual",

  "submit.option.captions.have.label": "Já as tenho",
  "submit.option.captions.have.sub": "SRT / VTT prontos",
  "submit.option.captions.help.label": "Preciso de ajuda",
  "submit.option.captions.help.sub": "Usar o fundo",
  "submit.option.captions.none.label": "Ainda não",
  "submit.option.captions.none.sub": "Vamos conversar",

  // Línguas de legendagem que a pessoa cineasta consegue fornecer, incl.
  // "Português do Brasil" para um ficheiro de legendas pt-BR já existente —
  // distinto do chrome pt-PT-only da própria plataforma; ver o comentário
  // de CAPTION_LANGS em cinemaSubmit.data.ts.
  "submit.option.captionLang.pt": "Português",
  "submit.option.captionLang.en": "Inglês",
  "submit.option.captionLang.es": "Espanhol",
  "submit.option.captionLang.fr": "Francês",
  "submit.option.captionLang.ptBr": "Português do Brasil",

  "submit.option.ad.have.label": "Audiodescrição pronta",
  "submit.option.ad.have.sub": "Faixa ou guião",
  "submit.option.ad.help.label": "Gostava de ajuda a criar uma",
  "submit.option.ad.help.sub": "Fundo de acessibilidade",
  "submit.option.ad.none.label": "Não desta vez",

  "submit.option.signTrack.lgp": "LGP",
  "submit.option.signTrack.asl": "ASL",
  "submit.option.signTrack.bsl": "BSL",
  "submit.option.signTrack.none": "Ainda não",

  "submit.option.territory.worldwide.label": "Mundial",
  "submit.option.territory.worldwide.sub": "Alcança mais pessoas",
  "submit.option.territory.europe.label": "Só Europa",
  "submit.option.territory.europe.sub": "UE + Reino Unido",
  "submit.option.territory.portugal.label": "Só Portugal",
  "submit.option.territory.portugal.sub": "Estreia local",

  "submit.option.term.oneYear.label": "Um ano",
  "submit.option.term.oneYear.sub":
    "Renova automaticamente, cancela quando quiseres",
  "submit.option.term.twoYear.label": "Dois anos",
  "submit.option.term.twoYear.sub": "Um pouco mais de estabilidade",
  "submit.option.term.rolling.label": "Contínuo",
  "submit.option.term.rolling.sub": "Até o retirares",

  "submit.option.revenue.free.label": "Grátis para ver",
  "submit.option.revenue.free.tag": "Grátis",
  "submit.option.revenue.free.desc":
    "Qualquer pessoa pode ver. Ganhas, por visualização, uma parte do fundo comunitário, que é financiado por apoiantes. Bom para curtas e trabalho ativista.",
  "submit.option.revenue.free.split": "~0,03 a 0,12 € por visualização",
  "submit.option.revenue.sustainer.label": "Biblioteca de apoiantes",
  "submit.option.revenue.sustainer.tag": "Apoiante",
  "submit.option.revenue.sustainer.desc":
    "Incluído no acesso de apoiante. Ganhas uma parte por minuto visto. Previsível, cresce mais devagar.",
  "submit.option.revenue.sustainer.split": "~0,008 €/min visto · 80% para ti",
  "submit.option.revenue.rent.label": "Aluguer · tu defines o preço",
  "submit.option.revenue.rent.tag": "€",
  "submit.option.revenue.rent.desc":
    "Defines o preço de aluguer (mín. 2 €, máx. 8 €). 80% é para ti. Janela de aluguer de 48 horas.",
  "submit.option.revenue.rent.split": "80% para ti · pago semanalmente",
  "submit.option.revenue.rentbuy.label": "Aluguer + Compra",
  "submit.option.revenue.rentbuy.tag": "€€",
  "submit.option.revenue.rentbuy.desc":
    "Define um preço de aluguer e um preço de compra (mín. 2× o aluguer). 80% de ambos é para ti. As gorjetas são sempre 100%.",
  "submit.option.revenue.rentbuy.split": "80% aluguer + compra · 100% gorjeta",

  // "submit.widgets.*" — ContentNotesBuilder + PosterUpload (CinemaSubmitWidgets.tsx).
  "submit.widgets.contentNotes.head":
    "Adiciona uma linha por tema, com o máximo de detalhe possível",
  "submit.widgets.contentNotes.topicPlaceholder": "ex.: Luto",
  "submit.widgets.contentNotes.detailPlaceholder":
    "ex.: Discussão sobre luto e a morte de uma pessoa querida",
  "submit.widgets.contentNotes.timecodePlaceholder": "Código de tempo (opc.)",
  "submit.widgets.contentNotes.topicAriaLabel":
    "Tema da nota de conteúdo {index}",
  "submit.widgets.contentNotes.detailAriaLabel":
    "Detalhe da nota de conteúdo {index}",
  "submit.widgets.contentNotes.timecodeAriaLabel":
    "Código de tempo da nota de conteúdo {index}",
  "submit.widgets.contentNotes.removeAriaLabel":
    "Remover nota de conteúdo {index}",
  "submit.widgets.contentNotes.addCta": "Adicionar outra nota de conteúdo",
  "submit.widgets.poster.attached": "{filename} anexado",
  "submit.widgets.poster.dropTitle": "Arrasta o teu cartaz para aqui",
  "submit.widgets.poster.replaceHint": "Clica para substituir",
  "submit.widgets.poster.browseHint":
    "Ou clica para procurar · JPG, PNG, TIFF · Máx. 50 MB",
  "submit.widgets.poster.note":
    "Não vamos cortar nem aplicar filtros ao teu cartaz sem perguntar primeiro.",

  // "submit.review.*" — linhas de leitura de CinemaSubmitReview.tsx.
  "submit.review.editCta": "Editar",
  "submit.review.value.notAddedYet": "Ainda não adicionado",
  "submit.review.value.runtimeMinutes": "{minutes} min",
  "submit.review.value.notesAdded_one": "{count} adicionada",
  "submit.review.value.notesAdded_other": "{count} adicionadas",
  "submit.review.value.yes": "Sim",
  "submit.review.field.title": "Título",
  "submit.review.field.yearRuntime": "Ano · duração",
  "submit.review.field.format": "Formato",
  "submit.review.field.origin": "Origem",
  "submit.review.field.contentNotes": "Notas de conteúdo",
  "submit.review.field.poster": "Cartaz",
  "submit.review.field.screener": "Ligação de visionamento",
  "submit.review.field.captions": "Legendas",
  "submit.review.field.rightsConfirmed": "Direitos confirmados",
  "submit.review.field.revenueModel": "Modelo de receita",

  // ── Reprodutor (WatchPage.tsx, WatchPageSections.tsx) — só o chrome do
  // leitor. O título/meta/citação da curadoria do filme, as suas notas de
  // conteúdo e o chat da Lobby/Live Q&A são conteúdo desse filme e ficam em
  // inglês. A armadilha de valor guardado do `WatchTab` já está corrigida —
  // o estado/comparação da faixa de separadores usa os ids canónicos em
  // watchPage.data.ts (`"film-info" | "lobby" | "live-qna"`); "watch.tab.*"
  // abaixo são só os rótulos visíveis. ──────────────────────────────────────
  "watch.nav.backToFilm": "Informação do filme",
  "watch.nav.cinemaHome": "Página inicial do Cinema",
  "watch.nav.watchingAs": "A ver como <strong>{name}</strong>",
  "watch.nav.signInCta": "Inicia sessão para guardar o progresso",
  "watch.overlay.ariaLabel": "Notas de conteúdo antes de veres",
  "watch.overlay.heading": "Antes de veres",
  "watch.overlay.sub_one":
    "Este filme tem {count} nota de conteúdo. Dá-te um momento e começa quando quiseres.",
  "watch.overlay.sub_other":
    "Este filme tem {count} notas de conteúdo. Dá-te um momento e começa quando quiseres.",
  "watch.overlay.readyCta": "Quero ver · reproduzir o filme",
  "watch.overlay.backCta": "Voltar à página do filme",
  "watch.tab.filmInfo": "Informação do filme",
  "watch.tab.lobby": "Lobby",
  "watch.tab.liveQna": "Q&A ao vivo",
  "watch.facts.director": "Realização",
  "watch.facts.runtime": "Duração",
  "watch.facts.year": "Ano",
  "watch.controls.subtitleLang.pt": "Legendas PT",
  "watch.controls.subtitleLang.en": "Legendas EN",
  "watch.controls.subtitleLang.es": "Legendas ES",
  "watch.controls.subtitleLang.none": "Sem legendas",
  "watch.controls.ccAria": "Legendas em inglês",
  "watch.controls.adAria": "Audiodescrição",
  "watch.controls.ccToggleLabel": "CC EN",
  "watch.controls.adToggleLabel": "AD",
  "watch.controls.pausedStatus": "Em pausa aos {time} · faltam {remaining} min",
  "watch.sidePanel.lobbyPlaceholder": "Escreve algo no lobby…",
  "watch.sidePanel.qnaPlaceholder": "Faz uma pergunta a {name}…",
  "watch.sidePanel.sendCta": "Enviar",
  "watch.below.nextUpTitle": "A <em>seguir</em>",
  "watch.below.splitHeading": "A tua visualização · para onde vai o dinheiro",
  "watch.below.splitLegend.filmmaker": "Quem fez o filme",
  "watch.below.splitLegend.payments": "Pagamentos",
  "watch.below.splitLegend.hosting": "Alojamento",

  // ── Live mode (catálogo real + leitor) ─────────────────────────────────────
  "live.finished": "Visto",
  "live.resumeAt": "{percent}% visto",
  "live.error.retry": "Recarregar esta página",
  "live.notFound.title": "Este filme não está disponível",
  "live.notFound.description":
    "Este filme não está disponível para ver neste momento.",
  "live.notFound.cta": "Explorar o programa",
  "live.playCta": "Reproduzir filme",
  "live.resumeCta": "Retomar o filme",
  "live.unsupported.title":
    "Este navegador ainda não consegue reproduzir os nossos filmes",
  "live.unsupported.description":
    "Este navegador não consegue reproduzir a transmissão do filme. Atualiza o navegador para a versão mais recente, ou abre esta página noutro navegador atualizado, e o filme começa.",
  "live.unsupported.cta": "Explorar o programa",

  // ── Página "ainda não lançado" em modo live (CinemaComingSoon, CON-03) ─────
  // Aparece em TODAS as rotas /cinema/* quando o modo demo está desligado. O
  // cinema tem `launchedFeatures.cinema.launched = false`, por isso nada é
  // transmitido nem vendido. O teaser descreve só a intenção: nunca repete a
  // oferta (sem preços, sem partilha de receita, sem subscrições, sem contas
  // públicas) e nunca cita um número que não conseguimos provar.
  "comingSoon.metaTitle": "Cinema QueerPulse: em breve",
  "comingSoon.hero.eyebrow": "Cinema QueerPulse",
  "comingSoon.hero.title": "As nossas histórias, <em>no grande ecrã</em>.",
  "comingSoon.hero.lede":
    "Estamos a construir um cinema para os filmes queer feitos perto de nós: curtas, documentários e primeiras longas, escolhidos por quem os adora e pensado para pôr quem realiza em primeiro lugar.",
  "comingSoon.hero.status":
    "Aberto a membros convidados. Pede acesso e avisamos-te quando o teu lugar estiver pronto.",
  "comingSoon.preview.eyebrow": "Uma primeira espreitadela",
  "comingSoon.preview.title": "Como <em>vai ser</em>",
  "comingSoon.preview.reelLabel": "Bobina {number}",
  "comingSoon.preview.plate.seasons.kicker": "Temporada um",
  "comingSoon.preview.plate.seasons.title": "Escolha da curadoria",
  "comingSoon.preview.plate.local.scene": "Cena",
  "comingSoon.preview.plate.local.take": "Take",
  "comingSoon.preview.plate.local.note": "Filmado aqui ao lado",
  "comingSoon.preview.plate.open.captions": "CC",
  "comingSoon.preview.plate.open.subtitle": "[risos baixinhos na sala ao lado]",
  "comingSoon.preview.seasons.title": "Temporadas com um olhar próprio",
  "comingSoon.preview.seasons.body":
    "Os filmes chegam em temporadas com curadoria, cada uma escolhida e apresentada por uma pessoa curadora queer que te sabe dizer porque é que importa.",
  "comingSoon.preview.local.title": "Feito perto de nós",
  "comingSoon.preview.local.body":
    "Curtas, documentários, filmes musicais e primeiras longas de quem realiza nas nossas comunidades. O plano é que quem realiza mantenha os direitos dos seus filmes e os possa mostrar noutros sítios também.",
  "comingSoon.preview.open.title": "Aberto a quem vê",
  "comingSoon.preview.open.body":
    "As legendas fazem parte do plano desde o início, para que mais gente possa ver cada filme do programa.",
  "comingSoon.why.eyebrow": "Porque importa",
  "comingSoon.why.quote":
    "As nossas histórias chegam de outra forma quando somos nós a contá-las.",
  "comingSoon.why.p1":
    "Os filmes queer feitos por pessoas queer apanham o que uma câmara de fora não vê: as piadas internas, os silêncios, os sítios onde nos encontramos de verdade. Foi assim que muita gente se viu num ecrã pela primeira vez.",
  "comingSoon.why.p2":
    "A maioria dos filmes pequenos passa num festival ou dois e depois desaparece. Raramente encontram uma casa onde continuem a ser vistos, ou onde alguma coisa volte para quem os fez.",
  "comingSoon.why.p3":
    "Ver trabalho local, partilhá-lo e falar sobre ele é o que permite a quem realiza fazer o próximo filme. É para isso que este cinema existe.",
  "comingSoon.closing.title": "Pede <em>o teu lugar</em>.",
  "comingSoon.description":
    "O nosso cinema para filmes queer feitos perto de nós está aberto aos membros que a nossa equipa convida, em pequenos grupos. Pede um lugar e avisamos-te na app quando for teu.",
  "comingSoon.magazineCta": "Ler a revista",
  "comingSoon.backHome": "Voltar ao início",
  // Cinema v1: access
  "access.teaser.body":
    "O Cinema está a abrir aos membros que a nossa equipa convida, em pequenos grupos. Pede um lugar e avisamos-te na app quando for teu.",
  "access.teaser.checking": "A verificar o teu lugar na lista",
  "access.teaser.memberNote":
    "A nossa equipa lê todos os pedidos e abre o Cinema aos membros em pequenos grupos.",
  "access.teaser.requestCta": "Pedir acesso ao Cinema",
  "access.teaser.requestFailed": "O teu pedido não chegou à nossa equipa",
  "access.teaser.onListTitle": "Estás na lista do Cinema",
  "access.teaser.onListBody":
    "Enviamos-te uma notificação assim que o Cinema abrir para ti.",
  "access.teaser.cancelCta": "Cancelar o meu pedido",
  "access.teaser.cancelFailed": "O teu pedido continua na lista",
  "access.teaser.requestSent": "Pedido enviado. Estás na lista do Cinema.",
  "access.teaser.requestCancelled":
    "Pedido cancelado. Saíste da lista do Cinema.",
  "access.error.metaTitle": "Acesso ao Cinema",
  "access.error.heading":
    "Não conseguimos verificar o teu <em>acesso ao Cinema</em>",
  "access.error.retryCta": "Verificar o acesso ao Cinema outra vez",
  "access.error.homeCta": "Voltar ao início",
  "access.gate.loadingLabel": "A verificar o teu acesso ao Cinema",
  // Cinema v1: player
  "player.regionLabel": "{title}, leitor do filme",
  "player.gate.heading": "Antes de carregares em reproduzir",
  "player.gate.sub_one": "{count} aviso de conteúdo para este filme",
  "player.gate.sub_other": "{count} avisos de conteúdo para este filme",
  "player.gate.photosensitivity":
    "Este filme tem luzes ou padrões intermitentes que podem afetar pessoas com epilepsia fotossensível.",
  "player.gate.range": "de {start} a {end}",
  "player.gate.at": "a partir de {start}",
  "player.gate.startCta": "Começar o filme",
  "player.gate.startPreviewCta": "Começar a pré-visualização",
  "player.gate.leaveCta": "Voltar à página do filme",
  "player.captions.button": "Legendas",
  "player.captions.off": "Sem legendas",
  "player.captions.closedCaptions": "{label} (legendas para surdos)",
  "player.resuming": "A retomar o filme",
  "player.failure.unsupported":
    "Este navegador não consegue reproduzir os filmes do Cinema. O Safari, ou uma versão recente do Chrome, Edge ou Firefox, consegue.",
  "player.failure.network": "O filme deixou de carregar porque a ligação caiu.",
  "player.failure.media":
    "Este navegador não conseguiu descodificar o vídeo do filme.",
  "player.failure.expired":
    "A ligação de reprodução do filme expirou e não chegou uma nova.",
  "player.failure.retryCta": "Reproduzir o filme outra vez",
  // Cinema v1: errors
  "errors.accessRequired":
    "O Cinema está aberto aos membros que a nossa equipa convidou. Pede acesso na página do Cinema.",
  "errors.accessRequestExists": "Já estás na lista do Cinema.",
  "errors.accessAlreadyGranted": "Já tens acesso ao Cinema.",
  "errors.accessRequestNotFound":
    "Este pedido já não existe. Alguém da nossa equipa já deu o acesso ou dispensou o pedido.",
  "errors.memberNotFound": "Esta conta de membro já não existe.",
  "errors.titleNotFound":
    "Este filme já não existe ou os membros não o podem ver neste momento.",
  "errors.titleNoPlayableAsset":
    "Este filme ainda não tem um vídeo pronto a reproduzir.",
  "errors.progressBeyondDuration": "Essa posição fica depois do fim do filme.",
  "errors.muxUnavailable":
    "A Mux, o nosso serviço de vídeo, não respondeu. Tenta outra vez daqui a um minuto.",
  "errors.uploadAlreadyProcessing":
    "A Mux ainda está a processar o último vídeo. Espera que termine primeiro.",
  "errors.publishNotReady":
    "O vídeo tem de acabar de ser processado antes de o filme poder ser publicado.",
  "errors.publishMissingFormat":
    "Escolhe um formato antes de publicar o filme.",
  "errors.titleRemoved":
    "Este filme foi retirado. Repõe-o antes de o publicar.",
  "errors.titleAlreadyRemoved": "Este filme já foi retirado.",
  "errors.titleNotRemoved":
    "Este filme está disponível, por isso não há nada para repor.",
  "errors.restoreFilmmakerWithdrawn":
    "A pessoa realizadora retirou a autorização para este filme, por isso ele continua retirado.",
  "errors.slugTaken": "Este endereço já está a ser usado. Escolhe outro.",
  "errors.creditNotFound":
    "Este crédito já não existe. Alguém pode tê-lo removido.",
  "errors.notCreditOwner":
    "Só as pessoas donas da persona creditada podem alterar este crédito.",
  "errors.creditLimit": "Um filme tem no máximo 50 créditos.",
  "errors.creditOrderMismatch":
    "Os créditos mudaram enquanto os reordenavas. Recarrega e tenta outra vez.",
  "errors.personaNotLinkable":
    "Esta persona é privada, não está publicada ou está oculta, por isso não pode ser associada.",
  "errors.curatorPersonaKind":
    "Só personas de curadoria podem fazer curadoria.",
  "errors.whyCuratorNotCurating":
    "A nota tem de vir de uma das pessoas curadoras desta coleção.",
  "errors.contentNoteLimit": "Um filme tem no máximo 20 avisos de conteúdo.",
  "errors.captionTrackNotFound":
    "Esta faixa de legendas já não existe. Alguém pode tê-la removido.",
  "errors.captionTrackExists":
    "Este filme já tem uma faixa de legendas para essa língua e esse tipo de legendas.",
  "errors.captionTrackLimit": "Um filme tem no máximo 20 faixas de legendas.",
  "errors.captionsNotWebvtt":
    "Este ficheiro não começa por WEBVTT, por isso não é um ficheiro de legendas WebVTT.",
  "errors.captionsUploadNotMaintainer":
    "Só a equipa do Cinema pode carregar ficheiros de legendas.",
  "errors.uploadWrongKind":
    "Este ficheiro foi carregado para outra coisa. Carrega-o outra vez aqui.",
  "errors.collectionNotFound":
    "Esta coleção já não existe ou não está publicada.",
  "errors.collectionPublishEmpty":
    "Junta pelo menos um filme publicado antes de publicar a coleção.",
  "errors.collectionNotDraft": "Despublica a coleção antes de a apagar.",
  "errors.collectionOrderMismatch":
    "As coleções mudaram enquanto as reordenavas. Recarrega e tenta outra vez.",
  "errors.programmeWeekNotFound": "Esta semana não tem escolhas para apagar.",
  "errors.programmeWeekNotMonday":
    "Uma semana de programação começa a uma segunda-feira.",
  "errors.programmeTitleNotVisible":
    "Os membros ainda não podem ver este filme, por isso não pode ser uma escolha. Publica-o primeiro.",
  "errors.filmmakerNotFound":
    "A página desta pessoa realizadora não está disponível. A persona pode ser privada ou não estar publicada.",
  "errors.curatorNotFound":
    "A página desta pessoa curadora não está disponível. A persona pode ser privada ou não estar publicada.",
  "errors.openCallNotFound":
    "Esta convocatória já não existe ou não está publicada.",
  "errors.openCallClosed":
    "Esta convocatória fechou antes de o teu filme chegar.",
  "errors.openCallDeadlinePast":
    "Muda o prazo para uma data futura antes de publicar a convocatória.",
  "errors.openCallNotDraft": "Despublica a convocatória antes de a apagar.",
  "errors.submissionNotFound": "Esta candidatura já não existe.",
  "errors.submissionLimit":
    "Tens 5 candidaturas à espera da nossa equipa. Envia outra quando uma delas for decidida.",
  "errors.termsVersionOutdated":
    "O acordo de exibição mudou. Lê a nova versão e confirma outra vez.",
  "errors.rightsNotConfirmed":
    "Confirma que tens os direitos antes de enviar o teu filme.",
  "errors.notPersonaOwner":
    "Só podes enviar candidaturas com uma persona que é tua, sozinha ou em conjunto.",
  "errors.submissionPersonaKind":
    "Um filme pode creditar uma persona de realização, videografia, criação de vídeo, vídeos curtos, argumento ou animação.",
  "errors.submissionPersonaRequired":
    "Para enviar um filme precisas de uma das tuas personas de cinema ou vídeo. Cria uma e depois envia outra vez.",
  "errors.submissionNotOpen":
    "A nossa equipa já decidiu sobre esta candidatura.",
  "errors.submissionNotWithdrawable":
    "Esta candidatura já foi recusada ou retirada.",
  "errors.takedownReportMismatch":
    "Esta denúncia é sobre outra coisa, por isso não pode retirar este filme.",
  "errors.takedownReportNotOpen":
    "A nossa equipa já tratou desta denúncia, por isso ela não pode retirar o filme.",
  "errors.captionsFileMissing":
    "O ficheiro de legendas ainda não acabou de carregar. Carrega-o outra vez.",
  "errors.storageUnavailable":
    "O nosso armazenamento de ficheiros não respondeu ao verificar o ficheiro. Tenta outra vez daqui a uns minutos.",
  // Cinema v1: member pages (PLAN 3)
  // shell
  "live.shell.nav.home": "Início",
  "live.shell.nav.access": "Acesso",
  "live.shell.nav.queerpulse": "QueerPulse",
  "live.shell.nav.backToQueerpulse": "Voltar à QueerPulse",
  "live.shell.footer.tagline":
    "Cinema queer feito perto de casa, para pessoas convidadas da QueerPulse.",
  "live.shell.footer.mySubmissions": "As tuas submissões",
  "live.shell.footer.myCredits": "Os teus créditos",
  "live.shell.footer.aboutCinema": "Sobre o Cinema",
  "live.shell.footer.copyright": "© {year} QueerPulse",
  // vocabularies
  "live.format.narrative": "Ficção",
  "live.format.animation": "Animação",
  "live.format.essay": "Filme-ensaio",
  "live.format.hybrid": "Híbrido",
  "live.madeBy.bi": "Cineastas bi",
  "live.madeBy.queer": "Cineastas queer",
  "live.madeBy.intersex": "Cineastas intersexo",
  "live.madeBy.asexual": "Cineastas assexuais",
  "live.role.director": "Realização",
  "live.role.coDirector": "Corealização",
  "live.role.writer": "Argumento",
  "live.role.producer": "Produção",
  "live.role.cinematographer": "Direção de fotografia",
  "live.role.editor": "Montagem",
  "live.role.composer": "Música",
  "live.role.cast": "Elenco",
  "live.role.other": "Equipa técnica",
  "live.openCalls.type.commission": "Encomenda",
  "live.openCalls.type.residency": "Residência",
  "live.openCalls.type.mentorship": "Mentoria",
  "live.openCalls.type.programme": "Programa",
  "live.submissions.status.received": "Recebida",
  "live.submissions.status.inReview": "A nossa equipa está a vê-lo",
  "live.submissions.status.accepted": "Aceite",
  "live.submissions.status.declined": "Recusada",
  "live.submissions.status.withdrawn": "Retirada",
  // common
  "live.common.durationHours": "{hours} h {minutes} min",
  "live.common.durationMinutes": "{minutes} min",
  "live.common.filmCount_one": "{count} filme",
  "live.common.filmCount_other": "{count} filmes",
  "live.common.minutesLeft_one": "Falta {count} min",
  "live.common.minutesLeft_other": "Faltam {count} min",
  "live.error.staleTitle": "Não conseguimos atualizar esta página",
  // hub
  "live.hub.metaTitle": "QueerPulse Cinema",
  "live.hub.metaDescription":
    "O programa desta semana, filmes novos, coleções e curtas feitas perto de casa.",
  "live.hub.mastTagline":
    "Filmes queer escolhidos com cuidado, grátis para as pessoas convidadas.",
  "live.hub.issueLabel": "Esta semana no Cinema",
  "live.hub.weekOf": "Semana de {date}",
  "live.hub.coverKicker": "O filme de capa desta semana",
  "live.hub.programmedBy": "Programação de {name}",
  "live.hub.filmPageCta": "Abrir página do filme",
  "live.hub.noProgramme.title": "O programa desta semana está a ser preparado",
  "live.hub.noProgramme.body":
    "A nossa equipa está a escolher os filmes. Entretanto, explora o catálogo completo.",
  "live.hub.programme.title": "O <em>programa</em> desta semana",
  "live.hub.programme.lead":
    "Escolhido pela nossa equipa e pela curadoria, com uma nota sobre o porquê de cada filme.",
  "live.hub.programme.cta": "Explorar todos os filmes",
  "live.hub.arrivals.title": "Acabados de <em>chegar</em>",
  "live.hub.arrivals.lead": "Os filmes mais recentes no Cinema.",
  "live.hub.arrivals.cta": "Explorar todos os filmes",
  "live.hub.collections.title": "Coleções",
  "live.hub.collections.lead":
    "Filmes reunidos pela curadoria, pela ordem que escolheu.",
  "live.hub.collections.cta": "Todas as coleções",
  "live.hub.madeHere.title": "Feito <em>aqui</em>",
  "live.hub.madeHere.lead": "Curtas de pessoas das nossas comunidades.",
  "live.hub.madeHere.cta": "Explorar Feito aqui",
  "live.hub.openCalls.body_one":
    "{count} convocatória está aberta a submissões neste momento.",
  "live.hub.openCalls.body_other":
    "{count} convocatórias estão abertas a submissões neste momento.",
  "live.hub.outro.title": "Encontra o teu próximo <em>filme</em>",
  "live.hub.outro.sub":
    "Todos os filmes aqui são grátis para as pessoas convidadas.",
  "live.hub.outro.cta": "Explorar todos os filmes",
  "live.hub.empty.title": "Ainda não há filmes no Cinema",
  "live.hub.empty.body":
    "A nossa equipa está a preparar os primeiros filmes. Volta em breve.",
  "live.hub.errorTitle": "O programa desta semana não carregou",
  // browse
  "live.browse.metaTitle": "Explorar filmes",
  "live.browse.metaDescription":
    "Todos os filmes do QueerPulse Cinema, com filtros por formato, quem o fez, país, legendas e ambiente.",
  "live.browse.title": "Explora <em>todos os filmes</em>",
  "live.browse.lead":
    "Filtra por formato, quem o fez, país, legendas e ambiente.",
  "live.browse.facetOption": "{label} · {count}",
  "live.browse.groupCaptions": "Legendas",
  "live.browse.searchLabel": "Pesquisar filmes",
  "live.browse.searchPlaceholder": "Pesquisa por título ou nome",
  "live.browse.filtersButton": "Filtros",
  "live.browse.filtersActiveAria_one": "{count} filtro aplicado",
  "live.browse.filtersActiveAria_other": "{count} filtros aplicados",
  "live.browse.filtersDone": "Concluído",
  "live.browse.kindChip.film": "Só longas-metragens",
  "live.browse.kindChip.short": "Só curtas-metragens",
  "live.browse.loadMore": "Carregar mais filmes",
  "live.browse.loadingMore": "A carregar mais filmes",
  "live.browse.emptyCatalogue.title": "Ainda não há filmes no Cinema",
  "live.browse.emptyCatalogue.body":
    "A nossa equipa está a preparar os primeiros filmes.",
  "live.browse.errorTitle": "Os filmes não carregaram",
  // film
  "live.film.crumbBackToBrowse": "Voltar a explorar",
  "live.film.metaDescription": "Vê {title} no QueerPulse Cinema.",
  "live.film.synopsisTitle": "O <em>filme</em>",
  "live.film.watchCta": "Ver filme · {duration}",
  "live.film.reportCta": "Denunciar filme",
  "live.film.photosensitivity":
    "Este filme tem luzes ou padrões intermitentes que podem afetar pessoas com epilepsia fotossensível.",
  "live.film.factNotListed": "Não indicado",
  "live.film.factNoCaptions": "Ainda sem legendas",
  "live.film.factCountry": "País",
  "live.film.noteRange": "de {start} a {end}",
  "live.film.noteFrom": "A partir de {start}",
  "live.film.notesTitle": "Notas de <em>conteúdo</em>",
  "live.film.noNotes": "Este filme não tem notas de conteúdo.",
  "live.film.collectionsTitle": "Nestas coleções",
  "live.film.filmmakerTitle": "Feito por",
  "live.film.filmmakerCta": "Ver a página de cineasta",
  "live.film.memberTag": "Pessoa da QueerPulse",
  "live.film.relation.sharedMood": "Também {mood}",
  "live.film.errorTitle": "Este filme não carregou",
  // credit owner
  "live.credit.setTagsCta": "Definir as tuas etiquetas de identidade",
  "live.credit.removeMyCreditCta": "Remover o meu crédito",
  "live.credit.tagsTitle": "As tuas etiquetas de identidade para {film}",
  "live.credit.tagsSub":
    "Opcionais, e só tu as podes definir. Nunca aparecem junto ao teu nome. Contam para o filtro Feito por em Explorar, para que quem procura filmes de cineastas trans encontre este.",
  "live.credit.saveTagsCta": "Guardar etiquetas de identidade",
  "live.credit.clearTagsCta": "Limpar etiquetas de identidade",
  "live.credit.tagsSavedToast": "Etiquetas de identidade guardadas",
  "live.credit.removeTitle": "Remover o teu crédito de {film}?",
  "live.credit.removeBody":
    "A tua persona sai dos créditos deste filme. O filme continua no Cinema, e a nossa equipa só volta a pôr um nome se lhe pedires.",
  "live.credit.removeCta": "Remover o meu crédito",
  "live.credit.removedToast": "O teu crédito foi removido",
  // watch
  "live.watch.metaTitle": "A ver {title}",
  "live.watch.retryCta": "Começar o filme outra vez",
  "live.watch.errorTitle": "O filme não conseguiu começar",
  "live.watch.backToBrowse": "Explorar filmes",
  // people
  "live.people.kindFilmmaker": "Cineasta",
  "live.people.kindCurator": "Curadoria",
  "live.people.personaPageCta": "Abrir a página da persona",
  "live.people.weekOf": "Semana de {date}",
  "live.filmmaker.metaTitle": "{name} no QueerPulse Cinema",
  "live.filmmaker.notFound.description":
    "Esta página de cineasta não está disponível. Explora o Cinema para encontrar filmes de cineastas queer.",
  "live.filmmaker.aside.filmsTitle": "Filmes no Cinema",
  "live.filmmaker.aside.browseCta": "Explorar todos os filmes",
  "live.filmmaker.aside.submitTitle": "Fizeste um filme?",
  "live.filmmaker.aside.submitBody": "Envia-o à nossa equipa para o Cinema.",
  "live.filmmaker.aside.submitCta": "Submeter um filme",
  "live.filmmaker.outro.title": "Faz o <em>próximo</em>",
  "live.filmmaker.outro.sub":
    "A nossa equipa vê todos os filmes enviados para o Cinema.",
  "live.filmmaker.outro.cta": "Submeter um filme",
  "live.filmmaker.errorTitle": "Esta página de cineasta não carregou",
  "live.curator.metaTitle": "{name}, curadoria",
  "live.curator.notFound.description":
    "Esta página de curadoria não está disponível. Explora as coleções para encontrar o seu trabalho.",
  "live.curator.outroSub":
    "Cada coleção é o argumento de quem a montou, pela ordem que escolheu.",
  "live.curator.aside.title": "Mais desta curadoria",
  "live.curator.aside.personaCta": "Abrir a página da persona",
  "live.curator.aside.collectionsCta": "Todas as coleções",
  "live.curator.errorTitle": "Esta página de curadoria não carregou",
  // collections
  "live.collections.metaTitle": "Coleções",
  "live.collections.metaDescription":
    "Filmes reunidos pela curadoria, pela ordem que escolheu.",
  "live.collections.header.eyebrow": "Coleções com curadoria",
  "live.collections.header.titlePre": "Filmes que ",
  "live.collections.header.titleEm": "fazem sentido juntos",
  "live.collections.header.sub":
    "Cada coleção é montada pela curadoria, com uma nota sobre o porquê de cada filme.",
  "live.collections.tag": "Coleção",
  "live.collections.shelfTag": "Prateleira de curtas",
  "live.collections.summary_one": "{count} coleção",
  "live.collections.summary_other": "{count} coleções",
  "live.collections.empty.title": "Ainda não há coleções",
  "live.collections.empty.body": "A nossa equipa está a montar as primeiras.",
  "live.collections.outro.title": "Ou explora <em>tudo</em>",
  "live.collections.outro.sub": "Todos os filmes, com filtros.",
  "live.collections.outro.cta": "Explorar todos os filmes",
  "live.collections.errorTitle": "As coleções não carregaram",
  "live.collection.filmPageCta": "Abrir página do filme",
  "live.collection.role.lead": "Curadoria principal",
  "live.collection.role.coCurator": "Cocuradoria",
  "live.collection.stat.films": "Filmes",
  "live.collection.stat.runtime": "Duração total",
  "live.collection.details.curators": "Curadoria de",
  "live.collection.details.films": "Filmes",
  "live.collection.details.runtime": "Duração",
  "live.collection.aside.curatorsTitle": "Curadoria de",
  "live.collection.aside.allCollectionsCta": "Todas as coleções",
  "live.collection.outro.title": "Continua a <em>ver</em>",
  "live.collection.outro.sub":
    "Todos os filmes aqui são grátis para as pessoas convidadas.",
  "live.collection.outro.cta": "Explorar todos os filmes",
  "live.collection.errorTitle": "Esta coleção não carregou",
  // made here
  "live.madeHere.metaTitle": "Feito aqui",
  "live.madeHere.metaDescription": "Curtas de pessoas das nossas comunidades.",
  "live.madeHere.headerSub": "Curtas de pessoas das nossas comunidades.",
  "live.madeHere.stat.shelves": "Prateleiras",
  "live.madeHere.stat.makers": "Cineastas",
  "live.madeHere.shelfCta": "Abrir a prateleira",
  "live.madeHere.searchPlaceholder": "Pesquisa curtas por título ou nome",
  "live.madeHere.captionsAny": "Qualquer língua de legendas",
  "live.madeHere.catalogEmptyBody":
    "Nenhuma curta corresponde a essa combinação. Alarga um filtro, ou envia-nos o teu próprio filme.",
  "live.madeHere.catalogErrorTitle": "As curtas não carregaram",
  "live.madeHere.outro.title": "Todas as <em>curtas</em>",
  "live.madeHere.outro.sub": "Explora todas as curtas com filtros.",
  "live.madeHere.outro.cta": "Explorar curtas",
  "live.madeHere.errorTitle": "A página Feito aqui não carregou",
  // open calls
  "live.openCalls.metaTitle": "Convocatórias",
  "live.openCalls.metaDescription":
    "Convocatórias da nossa equipa para filmes, com propostas e prazos.",
  "live.openCalls.heroSub":
    "A nossa equipa abre convocatórias para filmes com um tema ou uma proposta. Candidata-te com uma submissão antes do prazo.",
  "live.openCalls.openTitle": "Abertas <em>agora</em>",
  "live.openCalls.closedTitle": "Convocatórias encerradas",
  "live.openCalls.open": "Aberta",
  "live.openCalls.closingSoon": "Fecha em breve",
  "live.openCalls.closed": "Encerrada",
  "live.openCalls.daysLeft_one": "Falta {count} dia",
  "live.openCalls.daysLeft_other": "Faltam {count} dias",
  "live.openCalls.closedOn": "Encerrou a {date}",
  "live.openCalls.empty.title": "Não há convocatórias abertas neste momento",
  "live.openCalls.empty.body":
    "Podes enviar um filme à nossa equipa a qualquer momento.",
  "live.openCalls.empty.cta": "Submeter um filme",
  "live.openCalls.how.title": "Como funciona uma <em>convocatória</em>",
  "live.openCalls.how.step1.title": "Lê a proposta",
  "live.openCalls.how.step1.body":
    "Cada convocatória diz o que procura e quando fecha.",
  "live.openCalls.how.step2.title": "Envia o teu filme",
  "live.openCalls.how.step2.body":
    "Candidata-te com uma submissão e uma ligação de visionamento.",
  "live.openCalls.how.step3.title": "Recebe a resposta no Cinema",
  "live.openCalls.how.step3.body":
    "A nossa equipa decide e lês a decisão nas tuas submissões.",
  "live.openCalls.outro.title": "Tens um filme <em>pronto</em>?",
  "live.openCalls.outro.sub":
    "Envia-o à nossa equipa, com ou sem convocatória.",
  "live.openCalls.outro.cta": "Submeter um filme",
  "live.openCalls.errorTitle": "As convocatórias não carregaram",
  // submit
  "live.submit.metaTitle": "Submeter um filme",
  "live.submit.metaDescription":
    "Envia um filme à nossa equipa para o QueerPulse Cinema.",
  "live.submit.headerSub":
    "Fala-nos do teu filme. Se o aceitarmos, fica disponível grátis para as pessoas convidadas até o retirares.",
  "live.submit.step.film.label": "O filme",
  "live.submit.step.film.sub": "O que é",
  "live.submit.step.captions.label": "Legendas",
  "live.submit.step.captions.sub": "Quem o pode acompanhar",
  "live.submit.step.rights.label": "Direitos",
  "live.submit.step.rights.sub": "O que autorizas",
  "live.submit.step.review.label": "Revisão",
  "live.submit.step.review.sub": "Verificar e enviar",
  "live.submit.nextCta.captions": "Continuar para as legendas",
  "live.submit.format.narrative.sub": "Uma história contada com elenco",
  "live.submit.format.documentary.sub": "Pessoas e lugares reais",
  "live.submit.format.experimental.sub": "A forma em primeiro lugar",
  "live.submit.format.animation.sub": "Desenhada, modelada ou em stop motion",
  "live.submit.format.essay.sub": "Um filme que pensa em voz alta",
  "live.submit.format.hybrid.sub": "Mais do que um destes",
  "live.submit.country.other": "Outro lugar (diz-nos nas notas)",
  "live.submit.language.other": "Outra língua (diz-nos nas notas)",
  "live.submit.synopsisWhy": "Entre 80 e 200 palavras",
  "live.submit.statementWhy": "Entre 60 e 120 palavras",
  "live.submit.captions.have.label": "Tenho ficheiros de legendas",
  "live.submit.captions.have.sub":
    "A nossa equipa junta-as quando o filme entrar no Cinema",
  "live.submit.captions.help.label": "Gostava de ajuda com as legendas",
  "live.submit.captions.help.sub": "A nossa equipa fala contigo sobre isso",
  "live.submit.captions.none.label": "Ainda sem legendas",
  "live.submit.captions.none.sub": "Podes submeter na mesma",
  "live.submit.captions.languagesLabel": "Línguas das legendas que tens",
  "live.submit.field.directorName.label": "Nome de quem realizou",
  "live.submit.field.directorName.placeholder":
    "Como deve aparecer nos créditos",
  "live.submit.field.persona.label": "Creditar uma das tuas personas",
  "live.submit.personaGate.heading":
    "O teu filme precisa de uma persona de cinema ou vídeo",
  "live.submit.personaGate.body":
    "Um filme fica creditado a uma das tuas personas de cinema ou vídeo: realização, videografia, criação de vídeo, vídeos curtos, argumento ou animação. Cria uma e o formulário abre já com ela creditada",
  "live.submit.personaGate.atCapBody":
    "Tens {max} personas, o máximo que uma conta pode ter, e nenhuma faz filmes ou vídeos. Apaga uma que já não uses e depois volta aqui para criar uma",
  "live.submit.personaGate.createCta": "Criar uma persona",
  "live.submit.personaGate.modalSub":
    "Um filme pode creditar uma destas artes. Ficas nesta página e a nova persona fica creditada no teu filme",
  "live.submit.personaGate.dashboardCta": "Ir para as tuas personas",
  "live.submit.personaGate.backCta": "Voltar ao Cinema",
  "live.submit.personaGate.loading": "A verificar as tuas personas",
  "live.submit.personaGate.errorTitle": "As tuas personas não carregaram",
  "live.submit.personaGate.errorBody":
    "Não conseguimos carregar as tuas personas, por isso não podemos verificar se tens uma persona de cinema ou vídeo. Verifica a tua ligação e tenta outra vez.",
  "live.submit.field.notesForTeam.label": "Notas para a nossa equipa",
  "live.submit.field.notesForTeam.placeholder":
    "Palavra-passe do visionamento, tudo o que devamos saber",
  "live.submit.rights.heading": "Os teus direitos",
  "live.submit.rights.body":
    "Manténs todos os direitos sobre o teu filme. O Cinema transmite-o grátis para as pessoas convidadas da QueerPulse até o retirares, e podes retirá-lo a qualquer momento nas tuas submissões.",
  "live.submit.rights.confirm":
    "Tenho os direitos deste filme, incluindo a música, as imagens de arquivo e todas as pessoas que nele aparecem, e autorizo a transmissão gratuita para as pessoas convidadas da QueerPulse até o retirar.",
  "live.submit.review.heading": "Verifica e envia",
  "live.submit.review.sub": "É isto que a nossa equipa vai ver.",
  "live.submit.review.termsTitle": "O acordo de exibição",
  "live.submit.review.termsVersion": "Versão {version}, em vigor desde {date}",
  "live.terms.translationNote":
    "Tradução para referência. O texto em inglês é o acordo.",
  "live.terms.cinemaScreening202611":
    "Ao submeteres este filme, confirmas que tens os direitos para o partilhar, incluindo a música, as imagens e o consentimento das pessoas que nele aparecem.\n\nAutorizas a QueerPulse a transmitir o filme grátis para as pessoas convidadas para o QueerPulse Cinema, desde o dia em que a nossa equipa o aceita até o retirares.\n\nPodes retirá-lo a qualquer momento em As minhas submissões, e o filme sai de imediato.\n\nNão é feito nenhum pagamento pelo filme, e as pessoas não pagam nada para o ver.\n\nEste acordo cobre apenas a transmissão no QueerPulse Cinema.",
  "live.submit.blocker.persona":
    "Escolhe a persona a quem este filme fica creditado.",
  "live.submit.blocker.title": "Adiciona o título do filme.",
  "live.submit.blocker.directorName": "Adiciona o nome de quem realizou.",
  "live.submit.blocker.format": "Escolhe um formato.",
  "live.submit.blocker.runtime": "Adiciona a duração em minutos, de 1 a 600.",
  "live.submit.blocker.year":
    "Usa um ano entre 1888 e o próximo ano, ou deixa em branco.",
  "live.submit.blocker.synopsis":
    "Adiciona uma sinopse com até 2000 caracteres.",
  "live.submit.blocker.screener":
    "Adiciona uma ligação de visionamento que comece por https://.",
  "live.submit.blocker.noteTopic": "Dá um tema a cada nota de conteúdo.",
  "live.submit.blocker.noteTimecode":
    "Escreve os tempos assim: 12:04 ou 12:04-13:10.",
  "live.submit.blocker.captionLanguages": "Escolhe até 10 línguas de legendas.",
  "live.submit.blocker.rights":
    "Confirma a declaração de direitos para continuar.",
  "live.submit.call.applying": "Estás a candidatar-te a {title}",
  "live.submit.call.removeCta": "Remover esta convocatória",
  "live.submit.call.closed":
    "Esta convocatória encerrou a {date}. O teu filme segue para a nossa equipa como submissão geral.",
  "live.submit.call.notFound":
    "Não encontrámos essa convocatória. O teu filme segue para a nossa equipa como submissão geral.",
  "live.submit.error.termsChanged":
    "O acordo de exibição mudou enquanto preenchias isto. Lê a nova versão abaixo e envia outra vez.",
  "live.submit.cancelCta": "Cancelar submissão",
  "live.submit.submitCta": "Submeter filme",
  "live.submit.sendingLabel": "A enviar o teu filme",
  "live.submit.done.title": "O teu filme está ",
  "live.submit.done.em": "com a nossa equipa",
  "live.submit.done.body":
    "Enviamos-te uma notificação quando houver uma decisão.",
  "live.submit.done.step1": "A nossa equipa vê o teu filme",
  "live.submit.done.step2": "Recebes uma notificação com a decisão",
  "live.submit.done.step3": "Lês as notas da nossa equipa nas tuas submissões",
  "live.submit.done.mySubmissionsCta": "Ver as tuas submissões",
  "live.submit.done.anotherCta": "Submeter outro filme",
  "live.submit.aside.title": "O que acontece a seguir",
  "live.submit.aside.point1": "A nossa equipa vê todos os filmes enviados.",
  "live.submit.aside.point2":
    "Nada entra no Cinema sem a tua confirmação de direitos.",
  "live.submit.aside.point3": "Podes retirar o teu filme a qualquer momento.",
  "live.submit.aside.openCallsCta": "Ver convocatórias",
  // my submissions
  "live.submissions.metaTitle": "As tuas submissões",
  "live.submissions.title": "As tuas <em>submissões</em>",
  "live.submissions.intro":
    "Filmes que enviaste à nossa equipa, do mais recente para o mais antigo.",
  "live.submissions.sentOn": "Enviada {date}",
  "live.submissions.decidedOn": "Decidida {date}",
  "live.submissions.callLabel": "Convocatória",
  "live.submissions.personaLabel": "Créditos para",
  "live.submissions.noteTitle": "Uma nota da nossa equipa",
  "live.submissions.withdrawCta": "Retirar submissão",
  "live.submissions.withdrawTitle": "Retirar {film}?",
  "live.submissions.withdrawBody":
    "A nossa equipa deixa de a analisar. Podes enviá-la outra vez mais tarde.",
  "live.submissions.withdrawAcceptedBody":
    "{film} sai do Cinema de imediato e as pessoas deixam de o poder ver.",
  "live.submissions.withdrawConfirmCta": "Retirar submissão",
  "live.submissions.withdrawnToast": "Submissão retirada",
  "live.submissions.empty.title": "Ainda não enviaste nenhum filme",
  "live.submissions.empty.body":
    "Quando submeteres um, podes acompanhá-lo aqui.",
  "live.submissions.empty.cta": "Submeter um filme",
  "live.submissions.errorTitle": "As tuas submissões não carregaram",
  // my credits
  "live.credits.metaTitle": "Os teus créditos",
  "live.credits.title": "Os teus <em>créditos</em>",
  "live.credits.intro":
    "Filmes que creditam uma das tuas personas. As etiquetas de identidade são tuas para definir, mudar ou limpar, e podes remover um crédito a qualquer momento.",
  "live.credits.noTags": "Sem etiquetas de identidade",
  "live.credits.filmHidden": "Não está visível no Cinema neste momento",
  "live.credits.empty.title": "Ainda sem créditos",
  "live.credits.empty.body":
    "Quando um filme creditar uma das tuas personas, aparece aqui.",
  "live.credits.errorTitle": "Os teus créditos não carregaram",
  // about
  "live.about.metaTitle": "Sobre o Cinema",
  "live.about.hero.eyebrow": "Sobre o Cinema",
  "live.about.hero.title": "Um espaço de exibição para <em>cinema queer</em>",
  "live.about.hero.sub":
    "O QueerPulse Cinema transmite filmes queer grátis para as pessoas convidadas. A nossa equipa e a nossa curadoria escolhem o que entra.",
  "live.about.principles.title": "Como <em>funciona</em>",
  "live.about.principle1.title": "Grátis para as pessoas convidadas",
  "live.about.principle1.body":
    "Quem tem acesso ao Cinema vê todos os filmes sem custos.",
  "live.about.principle2.title": "Escolhidos com cuidado",
  "live.about.principle2.body":
    "A nossa equipa e a curadoria escolhem os filmes e dizem porque cada um está aqui.",
  "live.about.principle3.title": "Cada cineasta mantém os seus direitos",
  "live.about.principle3.body":
    "Quem fez o filme pode retirá-lo a qualquer momento, e ele sai de imediato.",
  "live.about.principle4.title": "Legendas sempre que as temos",
  "live.about.principle4.body":
    "Todas as faixas de legendas de um filme estão no leitor. A página do filme indica-as.",
  "live.about.principle5.title": "Notas de conteúdo primeiro",
  "live.about.principle5.body":
    "As notas sobre o que um filme mostra aparecem antes de carregares em reproduzir.",
  "live.about.how.title": "Como os filmes <em>chegam</em>",
  "live.about.how1.title": "Alguém submete um filme",
  "live.about.how1.body":
    "Envia os detalhes, uma ligação de visionamento e a confirmação de direitos.",
  "live.about.how2.title": "A nossa equipa vê",
  "live.about.how2.body": "Decidimos e respondemos com uma nota.",
  "live.about.how3.title": "O filme entra no Cinema",
  "live.about.how3.body":
    "Com os créditos, as legendas e as notas de conteúdo.",
  "live.about.outro.title": "Começa a <em>ver</em>",
  "live.about.outro.sub": "Ou envia-nos um filme teu.",
  "live.about.outro.browseCta": "Explorar todos os filmes",
  "live.about.outro.submitCta": "Submeter um filme",
  // membership
  "live.membership.metaTitle": "Acesso ao Cinema",
  "live.membership.hero.eyebrow": "Acesso",
  "live.membership.hero.title": "Grátis para as <em>pessoas convidadas</em>",
  "live.membership.hero.sub":
    "O Cinema abre-se às pessoas que a nossa equipa convida. Tudo o que lá está é grátis.",
  "live.membership.status.hasAccess": "Tens acesso ao Cinema",
  "live.membership.status.hasAccessBody": "Podes ver todos os filmes.",
  "live.membership.status.browseCta": "Explorar todos os filmes",
  "live.membership.stepsTitle": "Como funciona o <em>acesso</em>",
  "live.membership.step1": "Uma pessoa pede acesso na página do Cinema.",
  "live.membership.step2": "A nossa equipa analisa o pedido.",
  "live.membership.step3": "Chega uma notificação quando o acesso é concedido.",
  "live.membership.step4": "O Cinema abre-se, com todos os filmes.",
  // rights
  "live.rights.metaTitle": "Direitos para cineastas",
  "live.rights.hero.eyebrow": "Para cineastas",
  "live.rights.hero.title": "O teu filme, <em>os teus direitos</em>",
  "live.rights.hero.sub":
    "Quando a nossa equipa aceita um filme, autorizas a transmissão gratuita para as pessoas convidadas da QueerPulse até o retirares. Nada mais.",
  "live.rights.shortHeading": "A versão curta",
  "live.rights.row.whoWatches.label": "Quem vê",
  "live.rights.row.whoWatches.value": "Pessoas convidadas da QueerPulse",
  "live.rights.row.allow.label": "O que autorizas",
  "live.rights.row.allow.value": "Transmissão gratuita no Cinema",
  "live.rights.row.yourRights.label": "Os teus direitos",
  "live.rights.row.yourRights.value":
    "Continuam teus, mostra-o noutros sítios também",
  "live.rights.row.ending.label": "Terminar",
  "live.rights.row.ending.value":
    "Retira-o a qualquer momento, sai de imediato",
  "live.rights.row.weKeep.label": "O que guardamos",
  "live.rights.row.weKeep.value": "A tua confirmação e a versão do acordo",
  "live.rights.nav.terms": "O acordo",
  "live.rights.nav.faq": "Perguntas",
  "live.rights.nav.contact": "Contacto",
  "live.rights.termsTitle": "O <em>acordo</em> de exibição",
  "live.rights.faqTitle": "Perguntas <em>frequentes</em>",
  "live.rights.faq1.q": "Abdico de algum direito?",
  "live.rights.faq1.a":
    "Não. Autorizas a transmissão gratuita para as pessoas convidadas e ficas com tudo o resto.",
  "live.rights.faq2.q": "Posso mostrar o meu filme noutros sítios?",
  "live.rights.faq2.a": "Sim, onde quiseres, ao mesmo tempo.",
  "live.rights.faq3.q": "Como retiro o meu filme?",
  "live.rights.faq3.a":
    "Retira-o nas tuas submissões. Sai do Cinema de imediato.",
  "live.rights.faq4.q": "Quem pode ver o meu filme?",
  "live.rights.faq4.a":
    "Só as pessoas da QueerPulse a quem a nossa equipa deu acesso ao Cinema.",
  "live.rights.faq5.q": "O que fica registado?",
  "live.rights.faq5.a":
    "A data em que confirmaste os direitos e a versão do acordo que viste.",
  "live.rights.contact.title": "Perguntas sobre o teu filme?",
  "live.rights.contact.body": "A nossa equipa lê todas as mensagens.",
  "live.rights.contact.contactCta": "Contactar a nossa equipa",
  "live.rights.contact.submitCta": "Submeter um filme",
  "live.rights.errorTitle": "O acordo não carregou",
  // Cinema follow-ups: film upload, share cards, submission film panel
  "errors.screenerUrlRequired":
    "Adiciona um link de visionamento ao teu filme ou escolhe enviar o ficheiro do filme.",
  "errors.videoWrongType":
    "Aqui só podes enviar ficheiros de vídeo. Escolhe o ficheiro de vídeo do teu filme.",
  "errors.videoTooLarge":
    "Este ficheiro do filme tem mais de 20 GB. Exporta um ficheiro mais pequeno e envia-o de novo.",
  "errors.videoNotAVideo":
    "Este ficheiro não é um vídeo que consigamos ler. Escolhe o ficheiro do filme em si, como um MP4, MOV, MKV ou WebM.",
  "errors.videoTooLong":
    "Este filme dura mais de 4 horas, por isso o ficheiro foi removido. Envia uma versão com 4 horas ou menos.",
  "errors.videoNoPicture":
    "Este ficheiro tem som mas não tem imagem. Envia o ficheiro do filme em si, com o vídeo.",
  "errors.videoUploadExpired":
    "O envio não terminou em 24 horas. Envia de novo o ficheiro do filme.",
  "errors.videoUploadFailed":
    "O envio parou antes de chegar o ficheiro completo. Envia de novo o ficheiro do filme.",
  "errors.videoUploadTimedOut":
    "Nenhuma parte do ficheiro chegou ao nosso fornecedor de vídeo durante um minuto, por isso o envio parou. Verifica a tua ligação e envia de novo o ficheiro do filme.",
  "errors.videoProcessingFailed":
    "O nosso fornecedor de vídeo não conseguiu ler este ficheiro. Exporta-o de novo em MP4 e envia-o.",
  "errors.submissionVideoLocked":
    "Esta candidatura já tem uma decisão ou foi retirada, por isso o filme já não pode mudar.",
  "errors.submissionVideoProcessing":
    "O ficheiro do filme ainda está a ser enviado ou processado. Decide quando estiver pronto.",
  "errors.submissionFileNeedsDraft":
    "Esta candidatura tem um ficheiro do filme enviado. Aceita-a com um filme em rascunho para o ficheiro passar para esse filme.",
  "errors.submissionNoFilm":
    "Esta candidatura ainda não tem filme. Precisa de um ficheiro do filme pronto ou de um link de visionamento antes de ser aceite.",
  "errors.submissionVideoNotReady":
    "Esta candidatura não tem um ficheiro do filme pronto para ver.",
  "errors.submissionSelfReview":
    "Foste tu que enviaste este filme, por isso outra pessoa da nossa equipa tem de o aceitar ou recusar.",
  "share.label": "Filme do Cinema",
  "share.teaserTitle": "Um filme no Cinema da QueerPulse",
  "share.teaserBody":
    "O Cinema está aberto a membros convidados pela nossa equipa.",
  "share.requestAccessCta": "Pedir acesso ao Cinema",
  "share.watchCta": "Ver filme",
  "share.directedBy": "Realização de {names}",
  "share.runtime": "{minutes} min",
  "share.loadFailed": "Este filme não carregou",
  "share.retryCta": "Carregar o filme de novo",
  "share.loading": "A carregar o filme",
  "live.submit.delivery.legend": "Como queres enviar o teu filme?",
  "live.submit.delivery.uploadOption": "Enviar o ficheiro do filme",
  "live.submit.delivery.uploadHint":
    "A nossa equipa vê o ficheiro para decidir. Fica privado até a nossa equipa aceitar o teu filme.",
  "live.submit.delivery.linkOption": "Partilhar um link de visionamento",
  "live.submit.delivery.linkHint":
    "Um link privado que a nossa equipa pode ver, como o Vimeo ou uma pasta na nuvem.",
  "live.submit.delivery.chooseFileCta": "Escolher o ficheiro do filme",
  "live.submit.delivery.changeFileCta": "Escolher outro ficheiro",
  "live.submit.delivery.fileChosen": "{name}, {size}",
  "live.submit.delivery.fileLimits":
    "Um ficheiro de vídeo até 20 GB com 4 horas ou menos.",
  "live.submit.delivery.afterSendNote":
    "O ficheiro começa a ser enviado assim que envias a candidatura. Mantém este separador aberto até terminar.",
  "live.submit.blocker.filmFile": "Escolhe o ficheiro de vídeo do teu filme.",
  "live.submit.blocker.filmFileType":
    "Aqui só podes enviar ficheiros de vídeo. Escolhe o ficheiro de vídeo do teu filme.",
  "live.submit.blocker.filmFileSize":
    "Este ficheiro do filme tem mais de 20 GB. Exporta um ficheiro mais pequeno e envia-o de novo.",
  "live.submit.blocker.filmFileNotVideo":
    "Este ficheiro não é um vídeo que consigamos ler. Escolhe o ficheiro do filme em si, como um MP4, MOV, MKV ou WebM.",
  "live.submit.blocker.filmFileChecking":
    "Ainda estamos a verificar este ficheiro no teu dispositivo. Tenta de novo daqui a um momento.",
  "live.submit.review.filmFile": "Ficheiro do filme",
  "live.submit.done.uploadNote":
    "O ficheiro do teu filme está a ser enviado aqui em baixo. Mantém este separador aberto até chegar a 100%.",
  "live.upload.preparing": "A preparar o envio",
  "live.upload.uploading": "A enviar o ficheiro do filme",
  "live.upload.paused":
    "Em pausa enquanto estás sem ligação. O envio continua quando a ligação voltar.",
  "live.upload.finished":
    "Envio terminado. O nosso fornecedor de vídeo está a processar o ficheiro.",
  "live.upload.failed": "O envio parou",
  "live.upload.cancelled":
    "Envio cancelado. A tua candidatura fica à espera de um filme.",
  "live.upload.retryCta": "Tentar o envio de novo",
  "live.upload.cancelCta": "Cancelar o envio",
  "live.upload.progressLabel": "Envio do ficheiro do filme",
  "live.submissions.film.heading": "Filme",
  "live.submissions.film.noFilm": "Ainda sem filme",
  "live.submissions.film.noFilmHint":
    "Envia o ficheiro do filme ou adiciona um link de visionamento para a nossa equipa poder ver o teu filme.",
  "live.submissions.film.awaiting": "À espera do ficheiro do filme",
  "live.submissions.film.processing":
    "O nosso fornecedor de vídeo está a processar o ficheiro do filme",
  "live.submissions.film.ready": "Ficheiro do filme pronto, dura {duration}",
  "live.submissions.film.readyNoDuration": "Ficheiro do filme pronto",
  "live.submissions.film.failed": "Não é possível usar o ficheiro do filme",
  "live.submissions.film.moved":
    "O ficheiro do filme pertence agora ao teu filme no Cinema",
  "live.submissions.film.screenerAdded": "Link de visionamento adicionado",
  "live.submissions.film.privateNote":
    "Só a nossa equipa pode ver este ficheiro até aceitarmos o teu filme.",
  "live.submissions.film.uploadCta": "Enviar o ficheiro do filme",
  "live.submissions.film.replaceCta": "Substituir o ficheiro do filme",
  "live.submissions.film.addScreenerCta": "Adicionar um link de visionamento",
  "live.submissions.film.changeScreenerCta": "Alterar o link de visionamento",
  "live.submissions.film.screenerDialogTitle": "Link de visionamento de {film}",
  "live.submissions.film.screenerLabel": "Link de visionamento",
  "live.submissions.film.screenerHint":
    "Um link https que a nossa equipa consiga abrir, como o Vimeo ou uma pasta na nuvem.",
  "live.submissions.film.screenerSaveCta": "Guardar link de visionamento",
  "live.submissions.film.screenerSaved": "Link de visionamento guardado",
  "live.submissions.film.screenerSaveFailed":
    "O link de visionamento não foi guardado",
};
