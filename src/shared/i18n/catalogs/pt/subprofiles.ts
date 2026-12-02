import type { Catalog } from "../../types";

/** Subperfis — pt-PT inclusivo. Mesmas chaves que `en/subprofiles.ts`. */
export const subprofiles: Catalog = {
  // Cabeçalho do diretório (SubprofileCreditsHero, SubprofileCreditsHeroSearch,
  // SubprofileCreditsQuickChips)
  "directory.hero.eyebrow": "O diretório de pessoas",
  "directory.hero.title":
    "Encontra as pessoas com quem vais querer <em>trabalhar outra vez</em>",
  "directory.hero.lead":
    "Cada persona pertence a alguém da nossa comunidade. Vê o trabalho, segue o que te toca e entra em contacto quando quiseres criar algo em conjunto.",
  "directory.hero.searchLabel": "Pesquisar personas",
  "directory.hero.searchPlaceholder": "DJ, terapia, Rust…",
  "directory.hero.searchSubmit": "Encontrar pessoas",
  "directory.hero.quickFiltersLabel": "Filtros rápidos",
  "directory.hero.quick.therapists": "Terapeutas",
  "directory.hero.quick.djs": "DJs para o teu evento",
  "directory.searchChip": "Pesquisa: {term}",

  // Parede de personas do diretório
  "directory.wall.label": "Algumas das pessoas no diretório",

  // Diretório (SubprofileDirectoryPage)
  "directory.loading": "A carregar personas…",
  "directory.empty.title": "Ainda não há personas aqui",
  "directory.empty.description":
    "Por agora não há resultados. Experimenta outra profissão ou limpa a pesquisa para veres toda a gente.",
  "directory.empty.clear": "Limpar filtros",
  "directory.error.title": "Não conseguimos carregar o diretório",
  "directory.error.description":
    "Não conseguimos contactar o servidor, e é por isso que não vês personas. Tenta novamente daqui a pouco.",
  "directory.error.retry": "Tentar novamente",
  "directory.openToCollabsChip": "Disponível para colaborações",

  // Faixa "Feito em conjunto" do diretório: trabalho recente em que personas
  // se creditaram umas às outras.
  "directory.madeTogether.title": "Feito em conjunto",
  "directory.madeTogether.lead":
    "Trabalho recente em que personas se creditaram umas às outras. Quem colabora bem costuma conhecer quem também colabora bem.",
  "directory.madeTogether.pair": "{author} com {partner}",
  "directory.madeTogether.metaTwo": "{first}, {second} · {month}",
  "directory.madeTogether.metaOne": "{kind} · {month}",
  "directory.madeTogether.previous": "Mostrar colaborações anteriores",
  "directory.madeTogether.next": "Mostrar colaborações seguintes",
  "directory.madeTogether.loading": "A carregar colaborações recentes…",

  // Título da secção de exploração do diretório e ordenação
  "directory.sectionTitle": "Explorar personas",
  "directory.sort.label": "Ordenar",
  "directory.sort.recent": "Atualizadas recentemente",
  "directory.sort.followed": "Mais seguidas",
  "directory.sort.name": "Nome, de A a Z",

  // Painel "Refinar" (SubprofileDirectoryToolbar / SubprofileDirectoryRefinePanel).
  // A faixa Profissão é encabeçada pela área de trabalho, e esses títulos
  // reutilizam as chaves `members:directory.discipline.*` do onboarding. Os
  // tipos sem uma área única fecham a faixa em professionOtherGroup.
  "directory.refine.professionLabel": "Profissão",
  "directory.refine.professionOtherGroup": "Outra coisa",
  "directory.refine.availabilityLabel": "Disponibilidade",
  "directory.refine.availabilityAny": "Qualquer disponibilidade",
  "directory.refine.tagsLabel": "Tags",
  "directory.refine.tableLabel": "À mesa",
  "directory.refine.tableFormatLabel": "Formato",
  "directory.refine.tableVibeLabel": "Ambiente",
  // Nome acessível completo de um chip com contagem: o número está
  // aria-hidden, logo "Poeta 4" seria lido como uma quantidade de Poetas.
  "directory.refine.optionWithCount_one": "{label}, {count} persona",
  "directory.refine.optionWithCount_other": "{label}, {count} personas",
  // Acompanha a linha de filtros ativos, por isso só aparece quando algo está
  // a filtrar a grelha.
  "directory.resultCount_one": "{count} persona",
  "directory.resultCount_other": "{count} personas",
  "directory.filtersSheetLabel": "Filtrar personas",
  "directory.showResultsCta_one": "Ver {count} persona",
  "directory.showResultsCta_other": "Ver {count} personas",
  "directory.showResultsCtaNone": "Nenhuma persona corresponde, vê as opções",
  "directory.showMore": "Ver mais",
  "directory.shownOfTotal": "{shown} de {total}",
  "directory.showMoreLoading": "A carregar…",
  "directory.showMoreError": "Não conseguimos carregar mais personas.",

  // Separador "personas que segues" (PRD-208). Seguir nao dava nada a quem
  // seguia: a unica consequencia era uma notificacao para quem e dona da
  // persona. Esta e a metade da lista.
  "directory.tabs.ariaLabel": "Personas",
  "directory.tabs.browse": "Toda a gente",
  "directory.tabs.following": "Quem segues",
  "following.loading": "A carregar as personas que segues",
  "following.error.title": "Não conseguimos carregar as personas que segues",
  "following.error.description":
    "Correu algo mal do nosso lado. Tenta outra vez daqui a pouco.",
  "following.empty.title": "Ainda não segues ninguém",
  "following.empty.description":
    "Segue uma persona e o trabalho novo dela aparece aqui, e nas tuas notificações.",
  "following.empty.cta": "Ver personas",
  "following.countLine_one": "Segues {count} persona",
  "following.countLine_other": "Segues {count} personas",
  // A nota em cada cartao, "Segues desde mar. de 2026"; `since` e a versao
  // curta para o cartao compacto do telemovel.
  "following.cardSince": "Segues desde {date}",
  "following.since": "Desde {date}",

  // Nota de reencaminhamento em `/p/:handle` (PRD-204). Chaves proprias, nao as
  // de `members:profile.moved.*`: o nome do endereco aqui e um identificador de
  // persona e nao um nome de utilizador. "identificador" segue a escolha ja
  // feita em metaForm.handleLabel, em vez do estrangeirismo "handle".
  "page.moved.body":
    "Seguiste uma ligação para @{oldHandle}. Esse identificador mudou, e agora leva aqui: @{handle}.",
  "page.moved.announcement": "Encaminhado de @{oldHandle} para @{handle}.",
  "page.moved.ariaLabel": "Encaminhado a partir de um identificador antigo",
  "page.moved.dismiss": "Dispensar esta nota",
  "page.rehomed.body":
    "Seguiste uma ligação antiga para esta persona. Tem um endereço novo, por isso trouxemos-te até aqui.",
  "page.rehomed.announcement":
    "Encaminhámos-te para o novo endereço desta persona.",
  "page.rehomed.ariaLabel":
    "Aviso de encaminhamento para um novo endereço da persona",
  "page.rehomed.dismiss": "Dispensar esta nota",

  // Secção final do diretório
  "directory.closing.title":
    "O teu trabalho <em>também</em> merece estar nesta parede",
  "directory.closing.lead":
    "Cada persona aqui foi criada por uma pessoa da nossa comunidade. Cria uma página para o teu ofício e credita as pessoas com quem fazes coisas.",
  "directory.closing.cta": "Cria a tua persona",

  // Cartão do diretório (linhas de créditos, ligação, erros ao seguir)
  "directory.card.creditLine_one": "Créditos partilhados com {count} pessoa",
  "directory.card.creditLine_other": "Créditos partilhados com {count} pessoas",
  "directory.card.creditShort_one": "{count} crédito",
  "directory.card.creditShort_other": "{count} créditos",
  "directory.card.viewPersona": "Ver persona",
  "directory.card.viewPersonaNamed": "Ver persona {name}",
  "directory.card.byOwner": "por {name}",
  "directory.card.followError.notFollowable":
    "Já não é possível seguir esta persona.",
  "directory.card.followError.ownPersona":
    "Geres esta persona, por isso não a podes seguir.",

  // Afinidades do cartão do diretório (SubprofileCard)
  "card.openToCollabs": "Aberto a colaborar",
  "card.linkCount_one": "{count} link",
  "card.linkCount_other": "{count} links",
  "card.followerCount_one": "{count} seguidor",
  "card.followerCount_other": "{count} seguidores",
  "card.openPersona": "Abrir esta persona",

  // Bloco "Também como…" no perfil principal (ProfileSubprofilesSection)
  "alsoAs.title": "Também a trabalhar como",
  "alsoAs.subtitlePublic": "Personas profissionais ligadas a este perfil.",
  "alsoAs.subtitleSelf": "As personas profissionais que ligaste aqui.",
  "alsoAs.subtitleEmpty": "Outra persona do teu trabalho pode viver aqui.",
  "alsoAs.viewPersona": "Visitar",
  "alsoAs.previewLabel": "Pré-visualização da persona",
  "alsoAs.featuredEyebrow": "Destaque",
  "alsoAs.addAnother": "Adicionar outra persona",
  "alsoAs.manage": "Gerir as tuas personas",
  "alsoAs.edit": "Editar",
  "alsoAs.empty.title": "Mostra mais do que <em>fazes</em>",
  "alsoAs.empty.description":
    "A tua música, o teu código, a tua escrita, ligado aqui ou por si só.",
  "alsoAs.empty.cta": "Criar uma persona",

  // Sugestão mais forte para quem vê o próprio perfil vazio (SidesPrompt, em
  // ProfileSubprofilesSection — descoberta de personas, Fase 5, Momento 1).
  // Mostrada até este lembrete ser dispensado ou o limite partilhado ser
  // atingido; depois disso, volta ao texto simples de `alsoAs.empty.*` acima.
  "alsoAs.sidesPrompt.eyebrow": "Uma sugestão discreta",
  "alsoAs.sidesPrompt.heading": "Fazes mais do que <em>uma coisa</em>.",
  "alsoAs.sidesPrompt.description":
    "Uma persona dá a esse outro ofício a sua própria página, ligada aqui, ou totalmente independente.",
  "alsoAs.sidesPrompt.cta": "Criar uma persona",
  "alsoAs.sidesPrompt.notNow": "Agora não",

  // Navegação + paleta de comandos

  // Rótulos de ofício — `kind` é um campo PERSISTIDO (guardado no subperfil),
  // por isso usa indireção por chave: o id canónico em inglês
  // (developer/writer/…) nunca muda, só a etiqueta apresentada. Em vez de
  // género gramatical numa profissão (evitando "programador/a" etc.), cada
  // etiqueta nomeia o ofício, não a pessoa.
  "kind.developer": "Programação",
  "kind.writer": "Escrita",
  "kind.musician": "Música",
  "kind.visual_artist": "Arte visual",
  "kind.filmmaker": "Realização",
  "kind.designer": "Design",
  "kind.maker": "Maker",
  "kind.drag": "Arte drag",
  "kind.dj": "DJ",
  "kind.dancer": "Dança",
  "kind.performer": "Performance",
  "kind.photographer": "Fotografia",
  "kind.videomaker": "Videografia",
  "kind.video_creator": "Vídeo e YouTube",
  "kind.short_form_creator": "Vídeo curto",
  "kind.chef": "Cozinha",
  "kind.mixologist": "Mixologia",
  "kind.therapist": "Terapia",
  "kind.astrologer": "Astrologia",
  "kind.generic": "Outra área",
  // Expanded kind labels (personas expansion — 75 new crafts)
  "kind.comedian": "Comédia",
  "kind.vocalist": "Canto",
  "kind.burlesque": "Burlesco",
  "kind.circus": "Circo e aéreo",
  "kind.spoken_word": "Spoken word",
  "kind.host": "Apresentação",
  "kind.voguer": "Ballroom e vogue",
  "kind.illustrator": "Ilustração",
  "kind.tattoo_artist": "Tatuagem",
  "kind.animator": "Animação",
  "kind.comic_artist": "Banda desenhada",
  "kind.game_designer": "Videojogos",
  "kind.artist_3d": "Arte 3D",
  "kind.printmaker": "Gravura",
  "kind.architect": "Arquitetura",
  "kind.journalist": "Jornalismo",
  "kind.poet": "Poesia",
  "kind.editor": "Edição",
  "kind.screenwriter": "Argumento",
  "kind.translator": "Tradução",
  "kind.zinester": "Fanzines",
  "kind.academic": "Investigação",
  "kind.ceramicist": "Cerâmica",
  "kind.jeweler": "Joalharia",
  "kind.textile_artist": "Têxteis",
  "kind.woodworker": "Madeira",
  "kind.florist": "Arte floral",
  "kind.data_scientist": "Ciência de dados",
  "kind.coach": "Coaching",
  "kind.bodyworker": "Massagem",
  "kind.yoga_teacher": "Yoga e movimento",
  "kind.nutritionist": "Nutrição",
  "kind.doula": "Doula",
  "kind.personal_trainer": "Treino pessoal",
  "kind.sex_educator": "Educação sexual",
  "kind.peer_support": "Apoio entre pares e serviço social",
  "kind.baker": "Pastelaria e pão",
  "kind.barista": "Barista",
  "kind.brewer": "Cerveja e destilados",
  "kind.sommelier": "Escanção",
  "kind.caterer": "Catering",
  "kind.hair_stylist": "Cabelo",
  "kind.barber": "Barbearia",
  "kind.makeup_artist": "Maquilhagem",
  "kind.nail_artist": "Unhas",
  "kind.esthetician": "Estética",
  "kind.piercer": "Piercing",
  "kind.fashion_designer": "Moda",
  "kind.stylist": "Styling",
  "kind.model": "Modelo",
  "kind.costume_designer": "Guarda-roupa",
  "kind.curator": "Curadoria",
  "kind.gallerist": "Galeria",
  "kind.art_dealer": "Comércio de arte",
  "kind.archivist": "Arquivo",
  "kind.conservator": "Conservação",
  "kind.registrar": "Gestão de coleções",
  "kind.exhibition_designer": "Design expositivo",
  "kind.art_critic": "Crítica de arte",
  "kind.docent": "Mediação",
  "kind.preparator": "Montagem",
  "kind.historian": "História",
  "kind.art_historian": "História da arte",
  "kind.oral_historian": "História oral",
  "kind.genealogist": "Genealogia",
  "kind.heritage": "Património",
  "kind.archival_researcher": "Investigação em arquivo",
  "kind.memory_keeper": "Memória cultural",
  "kind.organizer": "Organização",
  "kind.activist": "Ativismo",
  "kind.event_producer": "Produção de eventos",
  "kind.promoter": "Promoção",
  "kind.teacher": "Ensino",
  "kind.facilitator": "Facilitação",
  "kind.tutor": "Explicações",
  "kind.lecturer": "Docência universitária",
  "kind.pole_dancer": "Pole dance",
  "kind.game_master": "Narração de RPG",
  "kind.ttrpg_designer": "Escrita de RPG",
  "kind.board_game_reviewer": "Crítica de jogos de tabuleiro",
  "kind.game_night_host": "Noites de jogos",
  "kind.larp_organizer": "LARP",
  "kind.miniature_painter": "Pintura de miniaturas",
  "kind.cartographer": "Cartografia fantástica",
  "kind.dice_maker": "Dados artesanais",
  "kind.tournament_organizer": "Organização de torneios",
  "kind.actual_play": "Actual play",
  "kind.streamer": "Streaming",
  "kind.speedrunner": "Speedrunning",
  "kind.modder": "Modding",
  "kind.cosplayer": "Cosplay",
  "kind.prop_maker": "Adereços e armaduras",
  "kind.puzzle_designer": "Puzzles e escape rooms",
  "kind.podcaster": "Podcast",
  "kind.podcast_producer": "Produção de podcast",
  "kind.radio_host": "Rádio",
  "kind.voice_actor": "Dobragem e voz",
  "kind.fanfic_writer": "Fanfic",
  "kind.game_critic": "Crítica de videojogos",

  // Rótulos de secção — `section` também é persistido (SubprofileItemDTO.section).
  "section.projects": "Projetos",
  "section.open_source": "Código aberto",
  "section.publications": "Publicações",
  "section.readings": "Leituras",
  "section.discography": "Discografia",
  "section.gigs": "Concertos",
  "section.portfolio": "Portefólio",
  "section.exhibitions": "Exposições",
  "section.filmography": "Filmografia",
  "section.screenings": "Exibições",
  "section.selected_work": "Trabalho selecionado",
  "section.clients": "Clientes",
  "section.collections": "Coleções",
  "section.workshops": "Oficinas",
  "section.shows": "Espetáculos",
  "section.looks": "Looks",
  "section.mixes": "Sets",
  "section.performances": "Atuações",
  "section.reel": "Reel",
  "section.appearances": "Aparições",
  "section.series": "Séries",
  "section.videos": "Vídeos",
  "section.menus": "Menus",
  "section.residencies": "Residências",
  "section.cocktails": "Cocktails",
  "section.specialisms": "Especialidades",
  "section.credentials": "Credenciais",
  "section.charts": "Leituras de mapas",
  "section.sky": "No céu",
  "section.showcase": "Mostra",
  "section.links": "Links",
  "section.gallery": "Galeria de fotos",
  // Expanded section labels (personas expansion — 81 new sections)
  "section.sets": "Espetáculos",
  "section.tour": "Digressão",
  "section.recordings": "Gravações",
  "section.acts": "Números",
  "section.pieces": "Peças",
  "section.hosted": "Noites que apresentei",
  "section.balls": "Bailes e categorias",
  "section.flash": "Flash",
  "section.healed": "Trabalho cicatrizado",
  "section.books": "Livros",
  "section.strips": "Tiras e fanzines",
  "section.games": "Jogos",
  "section.jams": "Jams e protótipos",
  "section.models": "Modelos e renders",
  "section.editions": "Edições",
  "section.reporting": "Reportagem",
  "section.bylines": "Onde publiquei",
  "section.poems": "Poemas",
  "section.edited": "Editados",
  "section.scripts": "Argumentos",
  "section.productions": "Produções",
  "section.translations": "Traduções",
  "section.languages": "Línguas entre que trabalho",
  "section.zines": "Fanzines",
  "section.distros": "Onde encontrar",
  "section.papers": "Artigos",
  "section.teaching": "Docência",
  "section.wares": "Louça",
  "section.firings": "Fornadas e residências",
  "section.commissions": "Encomendas",
  "section.builds": "Construções",
  "section.arrangements": "Arranjos",
  "section.events": "Eventos",
  "section.analyses": "Análises",
  "section.programmes": "Programas",
  "section.treatments": "Tratamentos",
  "section.classes": "Aulas",
  "section.trainings": "Formações",
  "section.support": "Como te acompanho",
  "section.training": "Treino",
  "section.resources": "Recursos",
  "section.groups": "Grupos",
  "section.bakes": "Pães e bolos",
  "section.markets": "Mercados e pontos de venda",
  "section.brews": "Cafés",
  "section.releases": "Lançamentos",
  "section.taprooms": "Onde beber",
  "section.lists": "Cartas de vinhos",
  "section.pairings": "Harmonizações e jantares",
  "section.services": "Serviços",
  "section.cuts": "Cortes",
  "section.nail_sets": "Conjuntos",
  "section.aftercare": "Cuidados depois",
  "section.piercings": "Piercings",
  "section.editorials": "Editoriais",
  "section.book": "Book",
  "section.campaigns": "Campanhas",
  "section.sketches": "Esboços e construção",
  "section.texts": "Textos e catálogos",
  "section.programme": "Programa",
  "section.artists": "Artistas representados",
  "section.available": "Obras disponíveis",
  "section.advisory": "Consultoria",
  "section.finding_aids": "Instrumentos de pesquisa",
  "section.loans": "Empréstimos e logística",
  "section.installations": "Instalações",
  "section.reviews": "Críticas",
  "section.tours": "Visitas",
  "section.talks": "Conversas",
  "section.installs": "Montagens",
  "section.research": "Investigação",
  "section.lectures": "Conferências",
  "section.testimonies": "Testemunhos",
  "section.findings": "Descobertas",
  "section.sites": "Lugares",
  "section.actions": "Ações e datas",
  "section.writing": "Escrita e conversas",
  "section.nights": "Noites",
  "section.roster": "Quem toca",
  "section.courses": "Cursos",
  "section.subjects": "Matérias",
  "section.sessions": "Sessões",
  "section.playthroughs": "Partidas gravadas",
  "section.library": "Ludoteca",
  "section.larps": "LARPs",
  "section.minis": "Miniaturas",
  "section.maps": "Mapas",
  "section.dice": "Dados",
  "section.results": "Resultados",
  "section.streams": "Streams",
  "section.runs": "Runs",
  "section.mods": "Mods",
  "section.cons": "Convenções",
  "section.puzzles": "Puzzles",
  "section.episodes": "Episódios",
  "section.roles": "Papéis",
  "section.works": "Obras",
  "section.built_work": "Obra construída",
  "section.competitions": "Concursos e prémios",

  // Estado / visibilidade de ligação — também campos persistidos.
  "status.draft": "Rascunho",
  "status.published": "Publicado",
  "link.linked": "Ligado",
  "link.standalone": "Autónomo",
  "link.help.linked":
    "Aparece no teu perfil principal como outra persona tua. As pessoas conseguem ver que é a mesma pessoa.",
  "link.help.unlinked":
    "Existe por si só. Nada aqui aponta de volta ao teu perfil principal, por isso podes manter este trabalho à parte do resto da tua vida. Escolhes tu o identificador público.",
  "link.creatorOnlyHint":
    "Só quem criou esta persona a pode ligar ao seu perfil, porque passaria a mostrar o nome dessa pessoa.",

  // Chips de estado de concerto/projeto (ItemRow, skins stage + studio/workshop)
  // e legenda de marcas dietéticas (skin Table) — campos persistidos
  // `gigState`/`workState` e marcas estruturadas dos pratos (`v`/`ve`/`gf`).
  "gigState.sold_out": "Esgotado",
  "gigState.cancelled": "Cancelado",
  "gigState.guest": "Set convidado",
  "workState.shipped": "Lançado",
  "workState.archived": "Arquivado",
  "workState.in_progress": "Em curso",
  "dietary.v": "vegetariano",
  "dietary.ve": "vegano",
  "dietary.gf": "sem glúten",

  // Opções de visibilidade (useSubprofileMetaEditor, mostradas por
  // SubprofileLinkFields) — campo `visibility` persistido.
  "visibility.open.label": "Aberto a todas as pessoas",
  "visibility.open.help":
    "Qualquer pessoa da comunidade pode encontrar e ver esta persona.",
  "visibility.network.label": "A tua rede",
  "visibility.network.help": "Só quem está na tua rede consegue vê-la.",
  "visibility.private.label": "Só tu",
  "visibility.private.help":
    "Guardada só para ti, enquanto a vais construindo.",

  // Presença — cores de destaque (SubprofilePresenceFields) e estado de
  // disponibilidade (SubprofileAvailability, SubprofileCard,
  // SubprofilePresenceFields) — também campos persistidos.
  "accent.plum": "Ameixa",
  "accent.coral": "Coral",
  "accent.jade": "Jade",
  "accent.amber": "Âmbar",
  "accent.violet": "Violeta",
  "availability.openToCollabs": "Disponível para colaborações",
  "availability.booking": "A aceitar marcações",
  "availability.notAvailable": "Sem disponibilidade agora",

  // Rótulos/placeholders dos campos do editor de itens
  // (SubprofileItemDrawerFields, na SubprofileItemDrawer)
  "field.title.label": "Título",
  "field.title.placeholder": "Como se chama?",
  "field.subtitle.label": "Subtítulo",
  "field.subtitle.placeholder": "Uma etiqueta, local ou editora",
  "field.description.label": "Descrição",
  "field.description.placeholder": "Uma ou duas frases",
  "field.url.label": "Link",
  "field.url.placeholder": "https://",
  "field.date.label": "Data",
  "field.date.placeholder": "por ex. 2025",
  "field.meta.label": "Detalhe",
  "field.meta.placeholder": "Uma nota breve",
  "field.tags.label": "Tags",
  "field.tags.placeholder": "por ex. React, TypeScript",

  // Lista de requisitos de publicação (PublishChecklist + publishChecklist.data.ts)
  "checklist.title": "Quase <em>lá</em>",
  "checklist.ledeUnknown":
    "Ainda não conseguimos publicar isto. Percorre estes pontos e tenta outra vez.",
  "checklist.ledeDefault":
    "Ainda faltam alguns pormenores para esta persona poder existir por si só.",
  "checklist.jumpAction": "Levar-me lá",
  "checklist.statePass": "Feito",
  "checklist.stateFail": "Precisa de atenção",
  "checklist.stateUnknown": "Por verificar",
  "checklist.reqHandleTitle": "Um identificador só teu",
  "checklist.reqHandleMet":
    "É aqui que as pessoas te vão encontrar: queerpulse.app/p/o-teu-identificador.",
  "checklist.reqHandleFailInvalid":
    "Os identificadores têm entre 3 e 30 caracteres: letras minúsculas, números e hífenes.",
  "checklist.reqHandleFailTaken":
    "Já existe alguém com esse identificador. Tenta outro.",
  "checklist.reqHandleFailReserved":
    "Esse identificador está reservado. Escolhe um diferente.",
  "checklist.reqHandleFailNamesOwner":
    "Este identificador inclui o nome de utilizador de quem criou a persona, por isso mostraria quem está por trás dela. Escolhe outro.",
  "checklist.reqHandleFailIsKind":
    "Esse identificador é só o tipo de persona. Escolhe um nome próprio.",
  "checklist.reqAvatarTitle": "Uma fotografia ou imagem",
  "checklist.reqAvatarMet":
    "O teu avatar ajuda as pessoas a reconhecerem esta persona.",
  "checklist.reqAvatarFail":
    "Adiciona um avatar para as pessoas poderem associar um rosto, ou uma marca, ao nome.",
  "checklist.reqBioTitle": "Uma biografia com pelo menos 80 carateres",
  "checklist.reqBioMet":
    "Suficiente para alguém perceber quem és, num relance.",
  "checklist.reqBioFail":
    "Conta um pouco mais. A tua biografia precisa de pelo menos 80 carateres.",
  "checklist.reqLanguageTitle": "Linguagem que acolhe toda a gente",
  "checklist.reqLanguageMet": "Nada foi assinalado.",
  "checklist.reqLanguageFail":
    "Uma palavra no teu nome, identificador ou biografia pode não cair bem a toda a gente. Importas-te de a reformular?",

  // Sugestões de polimento, não bloqueantes (PublishChecklist.tsx)
  "checklist.polishTitle": "Uns retoques finais",
  "checklist.polishItems": "Algumas coisas para mostrar",
  "checklist.polishCover": "Uma imagem de capa",
  "checklist.polishSocials": "Um link social",
  "checklist.polishAvailability": "A tua disponibilidade",
  "checklist.polishDone": "Página cuidada",

  // Painel de gestão (MySubprofilesPage + SideCard)
  "mine.title": "As tuas outras <em>personas</em>",
  "mine.sub":
    "Uma persona profissional tua para cada coisa que fazes, ligada ao teu perfil principal, ou por si só.",
  "mine.newCta": "Nova persona",
  "mine.newSideTile": "Nova persona",
  "mine.count": "{n} de {max}",
  "mine.atCap": "Chegaste ao máximo de personas que uma conta pode ter.",
  "mine.untitled": "Persona sem nome",
  "mine.toastDeleted": "{name} eliminada",
  "mine.toastDeleteError":
    "Não conseguimos eliminar isso agora. Tenta outra vez.",
  "mine.toastDeleteCreatorOnly":
    "Só quem criou esta persona a pode eliminar. Se a tens em co-propriedade, podes sair dela.",
  "mine.toastDeleteGone":
    "Esta persona já foi eliminada. Recarrega as tuas personas para veres a lista atual.",
  "mine.deleteModalTitle": "Eliminar esta persona?",
  "mine.deleteModalSub":
    "“{name}” e tudo o que lá está vai desaparecer para sempre.",
  "mine.deleteModalDefaultName": "Esta persona",
  "mine.deleteModalKeep": "Manter",
  "mine.deleteModalConfirm": "Eliminar",
  "mine.deleteModalDeleting": "A eliminar…",
  "mine.deleteModalBody": "Isto não pode ser desfeito.",
  // Conta toda a gente MENOS quem lê. Quem lê é sempre quem criou a persona, a
  // única pessoa que chega a esta janela, por isso a chave substituída
  // contava-a entre as pessoas a quem estava a tirar a persona. PRD-207.
  "mine.deleteModalBodyCoOwned_one":
    "Isto remove {name} para ti e para mais 1 coproprietário. Não pode ser desfeito.",
  "mine.deleteModalBodyCoOwned_other":
    "Isto remove {name} para ti e para mais {count} coproprietários. Não pode ser desfeito.",
  "mine.rowEdit": "Editar",
  "mine.rowDelete": "Eliminar",
  "mine.endorsementCount_one": "{count} recomendação",
  "mine.endorsementCount_other": "{count} recomendações",
  "mine.followerCount_one": "{count} seguidor",
  "mine.followerCount_other": "{count} seguidores",

  // Ordem das personas (MySubprofilesBoard + ReorderableSideCard). A pega tem
  // `aria-hidden`, por isso os dois botões levam o nome da persona: caso
  // contrário, um leitor de ecrã ouve o mesmo "Mover para trás" em todos os
  // cartões, sem nada que os distinga.
  "mine.order.groupTitle": "No teu perfil",
  "mine.order.groupHint":
    "Arrasta uma persona, ou usa as setas, para definir a ordem em que aparecem no teu perfil.",
  "mine.order.dragToReorder": "Arrasta para reordenar",
  "mine.order.position": "{position} de {total}",
  "mine.order.moveEarlier": "Mover {name} para trás",
  "mine.order.moveLater": "Mover {name} para a frente",
  "mine.order.emptyGroup":
    "Ainda não tens nada no teu perfil. Publica uma persona e liga-a ao teu perfil para aparecer aqui.",
  "mine.order.saveError":
    "Não conseguimos guardar essa ordem. Tenta outra vez.",
  "mine.order.saveErrorStale":
    "As tuas personas mudaram enquanto as reordenavas, por isso a nova ordem não ficou guardada. Recarrega a página e tenta outra vez.",
  "ownerAction.notOwner":
    "Só quem gere esta persona a pode alterar. Se foste removida da co-propriedade, recarrega para veres o teu acesso atual.",
  "ownerAction.conflict":
    "Uma pessoa com co-propriedade guardou alterações a esta persona mesmo antes de ti. Recarrega a página para veres as alterações e tenta outra vez.",

  // Alternar Cartões / Lista no painel (PersonaViewToggle), e as acções só com
  // ícone de uma linha da lista (variante de linha do SideCardFooter).
  "mine.view.label": "Mostrar personas como",
  "mine.view.cards": "Cartões",
  "mine.view.list": "Lista",
  "mine.rowEditNamed": "Editar {name}",
  "mine.rowViewNamed": "Ver {name}",
  "mine.rowShareNamed": "Partilhar {name}",
  "mine.rowDeleteNamed": "Eliminar {name}",
  "mine.rowLeaveNamed": "Sair de {name}",
  "mine.rowActions": "Ações",
  "mine.rowActionsFor": "Ações para {name}",
  "mine.stat.endorsements_one": "recomendação",
  "mine.stat.endorsements_other": "recomendações",
  "mine.stat.followers_one": "seguidor",
  "mine.stat.followers_other": "seguidores",

  // Personas que o perfil não lista (NotShownPersonas). Uma razão e um link
  // para cada, com ligação directa ao painel do editor onde se resolve.
  "mine.notShown.title": "Não aparecem no teu perfil",
  "mine.notShown.sub":
    "Estas também são tuas. O teu perfil é que não as lista, por isso não entram na ordem acima.",
  "mine.notShown.draftReason": "Ainda é um rascunho, por isso só tu a vês.",
  "mine.notShown.draftAction": "Põe-na no ar",
  "mine.notShown.standaloneReason":
    "É independente, por isso vive na própria página.",
  "mine.notShown.standaloneAction": "Muda onde vive",

  // Estados de carregamento / vazio / erro do painel (SubprofileDashboardStates,
  // Fase 2 Tarefa 2) — construídos isoladamente, ligados à página mais tarde.
  "mine.loadingAria": "A carregar as tuas personas…",
  "mine.empty.eyebrow": "As tuas personas",
  "mine.empty.title": "Tens um perfil. <em>Não és uma coisa só.</em>",
  "mine.empty.sub":
    "Cada ofício que praticas pode ter a sua própria página, ligada ao teu nome, ou totalmente independente. Começa pelo primeiro.",
  "mine.empty.newCta": "Cria a tua primeira persona",
  "mine.empty.browseCta": "Vê o que outras pessoas criaram",
  "mine.emptySamples.stage.name": "Hot Mess Express",
  "mine.emptySamples.stage.line": "Dupla de DJs · festas queer",
  "mine.emptySamples.practice.name": "Sofia Neves",
  "mine.emptySamples.practice.line":
    "Psicoterapia para pessoas adultas LGBTQ+ · PT / EN",
  "mine.emptySamples.table.name": "Casa Corvo",
  "mine.emptySamples.table.line":
    "Clube de jantar para quem chega com fome e sai tarde",
  "mine.error.title": "Não conseguimos carregar as tuas",
  "mine.error.em": "personas",
  "mine.error.description":
    "Algo correu mal ao contactar o servidor. Nada aqui se perdeu. Tenta novamente daqui a pouco.",
  "mine.error.retry": "Tentar novamente",

  // Página do editor (SubprofileEditorPage)
  "editor.loading": "A carregar a tua persona…",
  "editor.notFoundTitle": "Não encontrámos essa persona",
  "editor.notFoundDescription":
    "Pode ter sido removida, ou o link não está certo.",
  "editor.notFoundAction": "Voltar às tuas personas",

  // Editor base (useSubprofileMetaEditor, usado pelos painéis Identidade/
  // Presença/Endereço)
  "metaForm.avatarLabel": "Avatar",
  "metaForm.avatarPlaceholder": "Avatar",
  "metaForm.displayNameLabel": "Nome apresentado",
  "metaForm.displayNameError":
    "Esta persona precisa de um nome para ficar visível.",
  "metaForm.displayNamePlaceholder": "Como esta persona é conhecida",
  "metaForm.taglineLabel": "Frase de apresentação",
  "metaForm.taglineHelper": "Uma linha sobre o que fazes.",
  "metaForm.taglinePlaceholder":
    "por ex. Eletrónica noturna para pistas de dança queer",
  "metaForm.bioLabel": "Biografia",
  "metaForm.bioHelper":
    "Pelo menos 80 carateres para publicares uma persona autónoma. Escreve @ para mencionar um membro, c/ uma comunidade, e/ um evento ou t/ um tópico do fórum, e fica uma ligação.",
  "metaForm.bioPlaceholder": "Umas frases nas tuas próprias palavras.",
  "metaForm.linkLabel": "Ligar ao teu perfil principal",
  "metaForm.handleLabel": "Identificador",
  "metaForm.addressFieldLabel": "Endereço",
  "metaForm.standalonePlaceholder": "nome-da-persona",
  "metaForm.linkedHandleHint": "Deixa-o vazio e usamos {handle}.",
  "metaForm.handleNamesOwner":
    "Este identificador inclui @{creator}, por isso mostraria quem está por trás desta persona. Escolhe outro.",
  "metaForm.handleRequired":
    "Uma persona independente precisa de endereço próprio. Dá-lhe um nome.",
  "metaForm.handleRequiredPublished":
    "Uma persona publicada precisa de um endereço. Escreve um novo, ou despublica-a para a tirar do ar.",
  "metaForm.handleIsKind":
    "“{handle}” é o que esta persona faz. Dá ao endereço um nome próprio.",
  "metaForm.visibilityLabel": "Quem pode ver",

  // Campos de presença (SubprofilePresenceFields): capa, cor, disponibilidade, CTA
  "metaForm.coverLabel": "Imagem de capa",
  "metaForm.coverHelper":
    "Um banner largo no topo da tua página de persona. Enquadra-o em 3:1 (pelo menos 1500 × 500px); a página mantém o que centraste no enquadramento e corta um pouco em cima e em baixo nos ecrãs largos.",
  "metaForm.coverPlaceholder": "Imagem de capa",
  "metaForm.accentLabel": "Cor de destaque",
  "metaForm.bannerEdgeLabel": "Borda do banner",
  "metaForm.bannerEdgeHelper":
    "Escolhe como a capa encontra a página. Adiciona uma imagem de capa para ativar.",
  "metaForm.bannerEdgeContained": "Contida",
  "metaForm.bannerEdgeBleed": "Sangrar na página",
  "metaForm.studioHero.label": "Layout da página no Studio",
  "metaForm.studioHero.helper":
    "Escolhe o que aparece no topo da tua página no Studio.",
  "metaForm.studioHero.banner": "Banner",
  "metaForm.studioHero.bannerEffect":
    "A tua foto de capa ocupa o topo da tua página no Studio, com o teu nome por cima.",
  "metaForm.studioHero.portrait": "Avatar",
  "metaForm.studioHero.portraitEffect":
    "O teu avatar redondo aparece no topo da tua página no Studio, com o teu nome.",
  "metaForm.studioHero.both": "Banner e avatar",
  "metaForm.studioHero.bothEffect":
    "A tua foto de capa ocupa o topo da tua página no Studio, com o teu avatar redondo por cima.",
  "metaForm.availabilityLabel": "Disponibilidade",
  "metaForm.availabilityUnset": "Não definida",
  "metaForm.ctaLabelLabel": "Texto do botão",
  "metaForm.ctaLabelPlaceholder": "por ex. Marcar uma sessão",
  "metaForm.ctaUrlLabel": "Link do botão",
  "metaForm.ctaUrlPlaceholder": "https://",
  "metaForm.ctaHelper":
    "Adiciona um texto e um link para mostrar um botão na tua página.",
  "metaForm.ctaMismatch":
    "Adiciona os dois, texto e link, ou deixa ambos em branco.",

  "metaForm.leaveConfirm":
    "Tens alterações por guardar neste perfil. Queres sair sem as guardar?",

  // Gaveta de item (SubprofileItemDrawerFields, aberta pela SubprofileItemDrawer)
  "itemEditor.untitledPhoto": "Foto",
  "itemEditor.moveUp": "Mover para cima",
  "itemEditor.moveDown": "Mover para baixo",
  "itemEditor.dragToReorder": "Arrasta para reordenar",
  "itemEditor.remove": "Remover",
  "itemEditor.tagsHelper": "Separa com vírgulas",
  "itemEditor.feature": "Tornar isto o destaque",
  "itemEditor.unfeature": "Remover do destaque",
  // Interruptor de destaque na coluna de definições da gaveta (ItemDrawerSettings)
  "itemEditor.spotlightLabel": "Destaque",
  "itemEditor.spotlightOffHelp":
    "Mostra isto primeiro na tua página, num cartão maior. Só uma peça pode estar em destaque.",
  "itemEditor.spotlightOnHelp":
    "É o que as visitas veem primeiro. Ligar aqui tira o destaque de qualquer outra peça.",

  // Seletor de pessoas colaboradoras (CollaboratorPicker, na coluna de
  // definições da gaveta). Só as tuas conexões podem ser creditadas.
  "itemEditor.collaboratorsLabel": "Pessoas colaboradoras",
  "itemEditor.collaboratorsCount": "{taken} de {max}",
  "itemEditor.collaboratorsPlaceholder": "Pesquisar nas tuas conexões",
  "itemEditor.collaboratorsEmpty":
    "Nenhuma das tuas conexões corresponde a isso.",
  "itemEditor.collaboratorsHelper":
    "Credita quem fez isto contigo. Podes marcar qualquer pessoa com quem estejas conectade.",
  "itemEditor.collaboratorsCapHint":
    "É o máximo de pessoas colaboradoras que podes acrescentar.",
  "itemEditor.collaboratorsLoading": "A procurar nas tuas conexões…",
  "itemEditor.collaboratorsLoadError": "As tuas conexões não carregaram.",
  "itemEditor.collaboratorsNoConnections":
    "Ainda não tens conexões. Quando alguém aceitar, podes creditar essa pessoa aqui.",
  "itemEditor.collaboratorsFindPeople": "Encontrar a tua gente",
  "itemEditor.collaboratorsResultsLabel": "As tuas conexões",
  "itemEditor.collaboratorsAdd": "Creditar {name}",
  "itemEditor.collaboratorsPickedLabel": "Creditades",
  "itemEditor.collaboratorsRemove": "Remover {name}",

  // Editor de links sociais (SubprofileSocialLinksEditor)
  "socialEditor.title": "Links sociais",
  "socialEditor.add": "Adicionar um link",
  "socialEditor.platformLabel": "Plataforma do link",
  "socialEditor.linkFor": "Link de {platform}",
  "socialEditor.removeLinkFor": "Remover link de {platform}",
  "socialEditor.other": "Outro link",
  "socialEditor.capHint": "É o máximo de links que podes acrescentar.",

  // Editor de links por item (projetos / código aberto)
  "itemLinks.label": "Links",
  "itemLinks.helper": "Adiciona um link do repositório, demo ou documentação.",
  "itemLinks.add": "Adicionar link",

  // Editor de secção (SubprofileSectionEditor)
  "sectionEditor.empty":
    "Ainda nada aqui. Acrescenta o primeiro quando quiseres.",
  "sectionEditor.add": "Acrescentar",
  "sectionEditor.addTo": "Acrescentar a {section}",
  "sectionEditor.removedAnnounce": "Removido: {title}",
  "sectionEditor.removedPhotoAnnounce": "Foto removida",
  "sectionEditor.addedExamplesAnnounce_one": "{count} exemplo acrescentado",
  "sectionEditor.addedExamplesAnnounce_other": "{count} exemplos acrescentados",
  "sectionEditor.capHint": "É o máximo que podes acrescentar a uma secção.",
  // Capítulos de música com o Studio (Discografia, Mixes): StudioSectionPanel.
  "studioSection.upload.title": "Os lançamentos vêm do Studio",
  "studioSection.upload.body":
    "Carrega um lançamento no Studio e ele aparece nesta página sozinho.",
  "studioSection.upload.cta": "Carregar no Studio",
  "studioSection.noAccess.title": "Ainda não está disponível",
  "studioSection.noAccess.body":
    "Os lançamentos são carregados no Studio e a tua conta ainda não tem acesso ao Studio. Pede-o e a nossa equipa vai analisar o teu pedido.",

  // Painel de publicação (SubprofilePublishPanel)
  "publishPanel.successTitle": "Estás",
  "publishPanel.successEm": "no ar",
  "publishPanel.closeLabel": "Continuar a editar",
  "publishPanel.viewLive": "Ver ao vivo",
  "publishPanel.successLinked":
    "Esta persona já aparece no teu perfil principal como mais uma das tuas personas.",
  "publishPanel.successUnlinked":
    "Esta persona já existe por si só. As pessoas conseguem encontrá-la pelo identificador e no diretório.",
  "publishPanel.copyPublished":
    "Esta persona está no ar. As tuas edições ficam guardadas à medida que avanças.",
  "publishPanel.copyLinkedUnpublished":
    "Publica para mostrar esta persona no teu perfil principal.",
  "publishPanel.copyUnlinkedUnpublished":
    "Publica para dar a esta persona o seu próprio identificador e uma entrada no diretório.",
  "publishPanel.moveToDraft": "Voltar a rascunho",
  "publishPanel.working": "A processar…",
  "publishPanel.publish": "Publicar",
  "publishPanel.publishing": "A publicar…",
  "publishPanel.recheck": "Verificar e publicar",
  "publishPanel.toastLive": "A tua persona está no ar",
  "publishPanel.toastPublishError":
    "Não conseguimos publicar. Vê os requisitos abaixo.",
  "publishPanel.toastUnpublished":
    "De volta a rascunho. Só tu consegues vê-la agora.",
  "publishPanel.toastError":
    "Não conseguimos fazer isso agora. Tenta outra vez.",

  // Assistente de nova persona, dois passos (NewSideModal + NewSideStepCraft
  // + NewSideStepIdentity). Passo 1 escolhe o ofício; passo 2 dá-lhe nome e
  // escolhe ligada-vs-autónoma.
  "newModal.stepCraftTitle": "Começar uma nova <em>persona</em>",
  "newModal.sub":
    "Cada uma é uma persona profissional tua. Escolhe para que serve.",
  "newModal.stepIdentityTitle": "Dá-lhe um <em>nome</em>",
  "newModal.stepIdentitySub": "Como é conhecida, e se dá para ver que és tu.",
  "newModal.stepOf": "Passo {step} de {total}",
  "newModal.cancel": "Cancelar",
  "newModal.back": "Voltar",
  "newModal.continue": "Continuar",
  "newModal.create": "Criar rascunho",
  "newModal.creating": "A criar…",
  "newModal.craftSummary":
    "Uma persona de {kind} tem uma página {skin} com {sections}.",
  "newModal.displayNameLabel": "Nome apresentado",
  "newModal.displayNameHelper":
    "Opcional. Deixa em branco para a persona ser conhecida pelo ofício.",
  "newModal.displayNamePlaceholderDefault": "Como esta persona é conhecida",
  "newModal.displayNamePlaceholderExample": "por ex. {kind}",
  "newModal.linkChoiceLabel": "Ligada ao teu perfil, ou com endereço próprio?",
  "newModal.linkedAddressNote":
    "Começa por @{creator} e pelo nome desta persona. Podes mudá-lo abaixo.",
  "newModal.linkedAddressNoteCreate":
    "Começa por @{creator} e pelo nome desta persona. Podes mudá-lo depois em Endereço.",
  "newModal.standaloneNote":
    "Endereço próprio, sem nada a apontar de volta para ti. Tua para manteres à parte.",
  "newModal.handleStateClaim":
    "É teu se publicares primeiro. Os identificadores são por ordem de chegada.",
  "newModal.handleStateIsKind":
    "Dá um nome a esta persona acima. O endereço não pode ser só o ofício.",
  "newModal.toastError": "Não conseguimos começar essa agora. Tenta outra vez.",
  // Pesquisa de ofícios acima do seletor de famílias (KindFamilyPicker).
  "newModal.searchPlaceholder":
    "Pesquisa ofícios, por ex. tatuagem, DJ, terapia",
  "newModal.searchAria": "Pesquisar ofícios",
  "newModal.searchResultCount_one": "{count} ofício encontrado",
  "newModal.searchResultCount_other": "{count} ofícios encontrados",
  "newModal.searchEmptyTitle": "Ainda nada com o nome “{query}”",
  "newModal.searchEmptyDescription":
    "Escolhe o ofício mais próximo do teu. Depois de entrares, podes mudar o nome da persona e moldar cada secção.",
  "newModal.searchEmptyClear": "Limpar pesquisa",
  "newModal.suggestedLabel": "Do teu trabalho",
  "newModal.suggestedNote":
    "Escolhidos a partir do trabalho no teu perfil. Qualquer ofício abaixo também serve.",

  // Duplicar uma persona — seletor de método inicial (StartMethodPicker) e
  // seletor de fonte/modo de cópia (CopySourcePicker, CopyModePreview),
  // usados no fluxo de criação quando já existem outras personas.
  "start.label": "Como queres começar?",
  "start.helper": "Escolhe um ponto de partida. Depois podes mudar tudo.",
  "start.copyDisabledHelper":
    "Cria primeiro uma persona para depois a poderes copiar aqui.",
  "start.template": "Por ofício",
  "start.copy": "Copiar uma",
  "copy.noSources": "Ainda não tens nenhuma persona para copiar.",
  "copy.sourceLabel": "Escolhe uma persona para copiar",
  "copy.modeLabel": "O que copiar",
  "copy.modeFull": "Tudo",
  "copy.modeContent": "Só o conteúdo",
  "copy.summaryCounts": "{items} itens · {links} links",
  "copy.summaryAffiliations": "{affiliations} afiliações",
  "copy.summaryIdentity": "· mais nome, biografia e estilo",
  "copy.summaryNoIdentity": "· identidade em branco",

  // Ofícios agrupados por família (kindFamilies.data.ts) — o passo "Por
  // ofício" agrupa os 17 ofícios sob estas seis famílias de página.
  "family.stage.label": "Palco",
  "family.stage.note": "Para ofícios que acontecem à frente de um público.",
  "family.studio.label": "Estúdio",
  "family.studio.note": "O trabalho primeiro, as legendas depois.",
  "family.page.label": "Página",
  "family.page.note": "Uma coluna de livro. As palavras é que contam.",
  "family.workshop.label": "Oficina",
  "family.workshop.note": "Coisas feitas, listadas sem rodeios.",
  "family.practice.label": "Consultório",
  "family.practice.note": "Calmo, credível, sem tipografia de destaque.",
  "family.table.label": "Mesa",
  "family.table.note": "Uma ementa para o que fazes e serves.",
  "family.chart.label": "Mapa",
  "family.chart.note": "Uma página de efemérides, lida pelo céu.",
  // Expanded craft families (personas expansion — 6 new page families)
  "family.chair.label": "Cadeira",
  "family.chair.note":
    "Um espelho iluminado e uma tabela de preços que nunca te pergunta o género.",
  "family.runway.label": "Passerelle",
  "family.runway.note":
    "Uma folha de lookbook: nome enorme, créditos minúsculos, imagens altas.",
  "family.gallery.label": "Galeria",
  "family.gallery.note": "Ar de museu. Cada item é uma legenda de parede.",
  "family.history.label": "Registo",
  "family.history.note":
    "Papel envelhecido e uma cronologia: datas à margem, fontes nomeadas.",
  "family.collective.label": "Cartaz",
  "family.collective.note":
    "Tinta riso em papel barato: um apelo no topo, datas que se leem à distância.",
  "family.classroom.label": "Sala de aula",
  "family.classroom.note":
    "Um quadro e um enunciado: semanas numeradas, preços ditos antes de perguntares.",
  "family.quest.label": "Aventura",
  "family.quest.note":
    "Jogos de mesa, streaming e fandom: as mesas que orientas e os mundos que constróis.",
  "quest.format.online": "Online",
  "quest.format.in_person": "Presencial",
  "quest.format.both": "Online e presencial",
  "quest.vibe.queer_led": "Liderança queer",
  "quest.vibe.trans_led": "Liderança trans",
  "quest.vibe.beginner_friendly": "Boa para aprender",
  "quest.vibe.adults_only": "18+",
  "quest.vibe.neurodivergent_friendly": "Amiga da neurodivergência",
  "quest.vibe.accessible_venue": "Espaço acessível",
  "quest.safety.session_zero": "Sessão zero",
  "quest.safety.lines_and_veils": "Linhas e véus",
  "quest.safety.x_card": "Carta X",
  "quest.safety.open_door": "Porta aberta",
  "quest.safety.check_ins": "Check-ins",
  "quest.safety.content_warnings": "Avisos de conteúdo",

  // Modelos iniciais (Fase 4a) — seletor no momento de criação
  // (NewSideModal) e o botão "Inserir exemplos" no editor
  // (SubprofileSectionEditor). O texto dos exemplos lê-se como um
  // preenchimento simpático e editável — a ideia é que a pessoa o substitua
  // pelo seu próprio trabalho, não que o mantenha tal como está.
  "template.insertExamples": "Inserir exemplos",

  // Frases de apresentação sugeridas por ofício — aplicadas junto com os
  // modelos de secção, mas totalmente editáveis.
  "template.tagline.developer":
    "A construir coisas, sobretudo para quem eu amo.",
  "template.tagline.writer": "Palavras que não conseguia guardar só para mim.",
  "template.tagline.musician": "Som para noites queer e manhãs tranquilas.",
  "template.tagline.visual_artist":
    "Imagens que guardam o que as palavras não conseguem.",
  "template.tagline.filmmaker": "Histórias contadas fotograma a fotograma.",
  "template.tagline.designer":
    "A tornar as coisas mais fáceis, e um pouco mais bonitas.",
  "template.tagline.maker": "Feito à mão, feito com cuidado.",
  "template.tagline.drag": "Glamour com uma mensagem para dar.",
  "template.tagline.dj": "Sets feitos para a pista de dança.",
  "template.tagline.dancer": "Movimento como outra forma de falar.",
  "template.tagline.performer": "Em palco, para quem precisar.",
  "template.tagline.photographer":
    "A guardar parado o que normalmente passa depressa demais.",
  "template.tagline.videomaker": "Imagens em movimento, feitas com intenção.",
  "template.tagline.chef": "A cozinhar para mesas queer, um prato de cada vez.",
  "template.tagline.mixologist": "Bebidas preparadas para a noite que vem aí.",
  "template.tagline.therapist":
    "Um espaço afirmativo para pensar as coisas com calma.",
  "template.tagline.astrologer":
    "Mapas lidos com calma, para a vida que estás a viver.",
  "template.tagline.pole_dancer": "No varão e na sala: atuo e ensino.",
  "template.tagline.generic": "Umas quantas coisas que fiz, reunidas aqui.",
  "template.tagline.architect": "Edifícios e lugares feitos para quem os vive.",

  // Exemplos por secção (usados tanto pelo modelo inicial como pelo botão
  // "Inserir exemplos") — um ou dois itens por secção, de acordo com os
  // campos que essa secção realmente mostra.
  "template.section.projects.item1.title": "O meu projeto em destaque",
  "template.section.projects.item1.desc":
    "Uma ou duas linhas sobre o que construíste e porque é importante.",
  "template.section.projects.item2.title":
    "Outro projeto que vale a pena mostrar",
  "template.section.projects.item2.desc":
    "O que faz, para quem é, e o que aprendeste ao construí-lo.",
  "template.section.open_source.item1.title":
    "Um projeto para o qual contribuo",
  "template.section.open_source.item1.desc":
    "O que faz e como estás envolvido: mantenedor, colaborador, ou a começar agora.",
  "template.section.publications.item1.title": "Algo que escrevi",
  "template.section.publications.item1.subtitle": "Onde foi publicado",
  "template.section.publications.item1.desc":
    "Uma linha sobre do que trata e porque o escreveste.",
  "template.section.readings.item1.title": "Uma leitura ou evento",
  "template.section.readings.item1.subtitle": "Onde aconteceu",
  "template.section.discography.item1.title": "Um lançamento",
  "template.section.discography.item1.subtitle": "Faixa, EP ou álbum",
  "template.section.gigs.item1.title": "Um concerto",
  "template.section.gigs.item1.subtitle": "Onde tocaste",
  "template.section.portfolio.item1.title": "Uma peça que fiz",
  "template.section.portfolio.item1.desc": "O que é e o que envolveu criá-la.",
  "template.section.portfolio.item2.title": "Outra peça",
  "template.section.portfolio.item2.desc":
    "Um segundo exemplo. Troca por aquilo que melhor mostra o teu trabalho.",
  "template.section.exhibitions.item1.title": "Uma exposição",
  "template.section.exhibitions.item1.subtitle": "Onde esteve patente",
  "template.section.filmography.item1.title": "Um filme que fiz",
  "template.section.filmography.item1.subtitle": "O teu papel nele",
  "template.section.filmography.item1.desc":
    "Sobre o que é, numa ou duas frases.",
  "template.section.screenings.item1.title": "Uma exibição",
  "template.section.screenings.item1.subtitle": "Onde passou",
  "template.section.selected_work.item1.title": "Um projeto de que me orgulho",
  "template.section.selected_work.item1.subtitle": "O cliente ou o briefing",
  "template.section.selected_work.item1.desc":
    "O que fizeste e o problema que resolveu.",
  "template.section.clients.item1.title":
    "Um cliente ou marca com quem trabalhaste",
  "template.section.collections.item1.title": "Uma coleção",
  "template.section.collections.item1.desc":
    "Do que é feita e o que a inspirou.",
  "template.section.workshops.item1.title": "Uma oficina que dei",
  "template.section.workshops.item1.subtitle": "Onde aconteceu",
  "template.section.shows.item1.title": "Um espetáculo",
  "template.section.shows.item1.subtitle": "Onde atuaste",
  "template.section.looks.item1.title": "Um look",
  "template.section.looks.item1.desc": "O que o inspirou e como o construíste.",
  "template.section.mixes.item1.title": "Um set",
  "template.section.mixes.item1.subtitle": "Onde o tocaste",
  "template.section.mixes.item2.title": "Outro set",
  "template.section.mixes.item2.subtitle": "Um segundo exemplo para trocares",
  "template.section.performances.item1.title": "Uma atuação",
  "template.section.performances.item1.subtitle": "Onde aconteceu",
  "template.section.classes.item1.title": "Uma aula que dou",
  "template.section.classes.item1.subtitle": "Nível · estúdio",
  "template.section.classes.item1.desc": "O que cobre e para quem é.",
  "template.section.reel.item1.title": "O meu reel",
  "template.section.reel.item1.desc": "O que mostra e de onde é.",
  "template.section.appearances.item1.title": "Uma aparição",
  "template.section.appearances.item1.subtitle":
    "O espetáculo, evento ou palco",
  "template.section.series.item1.title": "Uma série",
  "template.section.series.item1.desc": "Sobre o que é e o que liga tudo.",
  "template.section.videos.item1.title": "Um vídeo",
  "template.section.videos.item1.subtitle": "De onde é",
  "template.section.videos.item1.desc": "O que mostra, numa ou duas linhas.",
  "template.section.showcase.item1.title": "Algo que fiz",
  "template.section.showcase.item1.subtitle": "Uma etiqueta curta para isto",
  "template.section.showcase.item1.desc": "O que é e porque está aqui.",
  "template.section.built_work.item1.title": "Um edifício que projetei",
  "template.section.built_work.item1.subtitle": "Onde fica",
  "template.section.built_work.item1.desc":
    "O que é, quem o usa e o que te pedia o programa.",
  "template.section.competitions.item1.title": "Um concurso a que concorri",
  "template.section.competitions.item1.subtitle": "Quem o promoveu",
  "template.section.competitions.item1.desc":
    "O que pedia o programa e o que propuseste.",
  // Exemplos próprios da arquitetura para a secção partilhada Projetos.
  "template.kindSection.architect.projects.item1.title":
    "Proposta de concurso para uma biblioteca em Marvila",
  "template.kindSection.architect.projects.item1.desc":
    "Ficou por construir e foi o projeto com que mais aprendi: um jardim de leitura debaixo de uma cobertura de madeira.",
  "template.kindSection.architect.projects.item2.title":
    "Estudo para um pátio partilhado na Mouraria",
  "template.kindSection.architect.projects.item2.desc":
    "Em curso com a vizinhança: sombra, bancos e um sítio para estender a roupa.",
  "template.section.menus.item1.title": "Um menu ou prato de assinatura",
  "template.section.menus.item1.subtitle": "O evento ou o espaço",
  "template.section.menus.item1.desc":
    "O que leva e a história por trás do prato.",
  "template.section.residencies.item1.title": "Uma residência ou pop-up",
  "template.section.residencies.item1.subtitle": "Onde aconteceu",
  "template.section.cocktails.item1.title": "Um cocktail de assinatura",
  "template.section.cocktails.item1.subtitle": "O destilado base",
  "template.section.cocktails.item1.desc": "O que leva e o que o inspirou.",
  "template.section.specialisms.item1.title": "Uma área com que trabalho",
  "template.section.specialisms.item1.desc": "Para quem é e como a abordas.",
  "template.section.credentials.item1.title": "Uma qualificação ou formação",
  "template.section.credentials.item1.subtitle": "A entidade que a atribui",
  "template.section.charts.item1.title": "Uma leitura que ofereces",
  "template.section.charts.item1.subtitle": "Duração · preço",
  "template.section.charts.item1.desc": "O que abrange, e para quem é.",
  "template.section.sky.item1.title": "Um círculo ou workshop",
  "template.section.sky.item1.subtitle": "Onde acontece",
  "template.section.sky.item1.desc":
    "O que esperar. Sem conhecimento prévio assumido.",

  // Campo de imagem (ImageUploadField)
  "imageUpload.defaultPlaceholder": "Imagem",
  "imageUpload.change": "Alterar",
  "imageUpload.add": "Adicionar imagem",
  "imageUpload.remove": "Remover imagem",
  "imageUpload.removeConfirm.title": "Remover esta imagem?",
  "imageUpload.removeConfirm.body":
    "Ela será limpa deste campo. Podes adicionar outra quando quiseres.",
  "imageUpload.removeConfirm.confirm": "Remover",
  "imageUpload.removeConfirm.cancel": "Manter",

  // Foto do certificado num item de credenciais/formações: placeholder e nota
  // de privacidade no editor (SubprofileItemDrawerFields), e a miniatura na
  // linha pública com o visualizador em tamanho real (CredentialProofThumb).
  "credentialPhoto.placeholder": "Foto do teu certificado",
  "credentialPhoto.privacyNote":
    "Quem visitar esta página pode ver esta foto. Antes de a carregares, tapa os números de identificação e qualquer nome que não queiras mostrar.",
  "credentialPhoto.alt": "Certificado de {title}",
  "credentialPhoto.openAria": "Abrir o certificado de {title} em ecrã inteiro",

  // Cabeçalho da persona (SubprofileHero)
  "hero.message": "Mensagem",
  "hero.edit": "Editar persona",
  "hero.viewAsVisitor": "Ver como visitante",
  "hero.openStudioPage": "Abrir página no Studio",
  // Reposicionamento do banner (PersonaCoverReposition).
  "cover.reposition.cta": "Reposicionar",
  "cover.reposition.hint": "Arrasta o banner para cima ou para baixo",
  "cover.reposition.save": "Guardar posição",
  "cover.reposition.saving": "A guardar…",
  "cover.reposition.cancel": "Cancelar",
  "cover.reposition.saved": "Posição do banner guardada",
  "cover.reposition.error":
    "Não conseguimos guardar a posição do banner. Tenta outra vez daqui a pouco.",
  "cover.reposition.noRoomAria":
    "Reposicionar banner. Esta imagem já encaixa exatamente no banner, por isso não há nada para mover.",
  "cover.reposition.sliderAria":
    "Posição do banner. Arrasta, ou usa as setas do teclado. Enter guarda, Escape cancela.",
  "cover.reposition.valueText": "{percent}% a contar do topo da imagem",

  "hero.report.cta": "Denunciar esta persona",
  "hero.more.ariaLabel": "Mais ações para {name}",
  "hero.viewPhotoAria": "Ver foto de {name}",
  "hero.standalone": "Independente · {address}",
  "hero.noAddressYet": "Ainda sem endereço: define um handle para lhe dar um",

  // Bloco de título do skin oficina (SubprofileTitleBlock) — dl decorativo
  // mostrado apenas no skin oficina (controlado por CSS); "state" mostra
  // "Rascunho" no modo de pré-visualização (editor da Fase 3), "Publicada"
  // em todos os outros casos — a página de uma persona só é acessível depois
  // de publicada.
  "hero.titleblock.craft": "Ofício",
  "hero.titleblock.address": "Endereço",
  "hero.titleblock.sections": "Secções",
  "hero.titleblock.state": "Estado",

  // Controlo de recomendação (SubprofileEndorse)
  "hero.endorse.cta": "Recomendar",
  "hero.endorse.endorsed": "Recomendaste",
  "hero.endorse.count_one": "{count} recomendação",
  "hero.endorse.count_other": "{count} recomendações",
  "hero.endorse.error": "Não conseguimos guardar isso agora. Tenta outra vez.",
  "hero.endorse.errorOwnPersona":
    "Não podes recomendar uma persona que é tua ou que tens em co-propriedade.",
  "hero.endorse.errorGone":
    "Esta persona já não está disponível para receber recomendações. Recarrega a página para veres o estado atual.",
  "hero.endorse.endorsedByNames": "Com recomendação de {names}",

  // Endorse-with-note modal (EndorseSubprofileModal, EndorseSubprofileModalParts)
  "hero.endorse.modal.ariaLabel": "Recomendar {name}",
  "hero.endorse.modal.eyebrow": "Adiciona a tua recomendação",
  "hero.endorse.modal.title": "Recomendar <em>{name}</em>",
  "hero.endorse.modal.sub":
    "Uma recomendação és tu, publicamente, a apoiar o trabalho de {name}. Se quiseres, deixa uma nota: uma palavra sobre o que fazem bem vale mais do que o número sozinho.",
  "hero.endorse.modal.noteLabel": "A tua nota",
  "hero.endorse.modal.optional": "opcional",
  "hero.endorse.modal.notePlaceholder":
    "Porque vale a pena recomendar {name}? O que devem os outros saber?",
  "hero.endorse.modal.noteOptional": "Opcional, mas uma nota diz mais",
  "hero.endorse.modal.charsCount_one": "{count} caráter",
  "hero.endorse.modal.charsCount_other": "{count} carateres",
  "hero.endorse.modal.cancel": "Cancelar",
  "hero.endorse.modal.save": "Guardar nota",
  "hero.endorse.modal.withdraw": "Retirar a recomendação",
  "hero.endorse.modal.sending": "A guardar…",
  "hero.endorse.modal.you": "Tu",
  "hero.endorse.modal.savedToast": "A tua nota foi guardada.",
  "hero.endorse.modal.withdrawnToast": "A tua recomendação foi retirada.",
  "hero.endorse.modal.success.title":
    "Obrigade pela tua <em>recomendação</em>.",
  "hero.endorse.modal.success.body":
    "A tua cara acabou de se juntar a quem recomenda <b>{name}</b>. É assim que o bom trabalho viaja por aqui. Pessoa a pessoa, nome a nome.",
  "hero.endorse.modal.success.doneCta": "Concluído",

  // Controlo de seguir (SubprofileFollow)
  "hero.follow.cta": "Seguir",
  "hero.follow.following": "A seguir",
  "hero.follow.count_one": "{count} seguidor",
  "hero.follow.count_other": "{count} seguidores",
  "hero.follow.error": "Não conseguimos guardar isso agora. Tenta outra vez.",

  // Controlo de partilha (SubprofileShare, MySubprofilesPage)
  "share.cta": "Partilhar",
  "share.ariaLabel": "Partilhar esta persona",
  // Aviso de último recurso quando o endereço de partilha é nulo, e o nome
  // acessivel do botao Partilhar DESATIVADO numa persona sem endereco.
  // PRD-206.
  "share.noAddressYet":
    "Esta persona ainda não tem endereço, por isso não há nada para partilhar.",
  "share.noAddressAria":
    "Partilhar esta persona. Indisponível até ter um endereço.",
  "share.draftAria": "Partilhar esta persona. Indisponível até ser publicada.",
  "share.draftNotLive":
    "Esta persona ainda é um rascunho, por isso o link ainda não abre para mais ninguém. Publica-a para a partilhares.",
  "share.copied": "Link copiado",
  "share.copyFailed":
    "O teu navegador não nos deixou copiar. O link está aqui, seleciona-o e copia-o à mão.",
  "share.copyFailedWithUrl":
    "O teu navegador não nos deixou copiar. Aqui fica o link: {url}",
  "share.resolvingAddress":
    "Um momento, estamos a procurar o endereço desta persona.",

  // Modal de cartão de partilha (SubprofileShareCard) + código QR
  // (SubprofileQR) — pontos de entrada no SubprofileHero (público) e no
  // MySubprofilesPage (responsável).
  "shareCard.title": "Leva contigo",
  "shareCard.subtitle":
    "Digitaliza para abrir a página de {name} noutro dispositivo, ou guarda os detalhes abaixo.",
  "shareCard.download": "Transferir cartão de contacto",
  "shareCard.qrAria": "Código QR que liga à página da persona de {name}",
  "shareCard.copyLink": "Copiar link",
  "qr.error":
    "Não conseguimos gerar o código QR. Aqui tens o link em alternativa.",

  // Destaque do item em foco (SubprofileSpotlight)
  "spotlight.eyebrow": "Começa aqui",
  "spotlight.open": "Abrir",
  "spotlight.nextEvent": "Próximo evento",
  "spotlight.fromArchive": "Do arquivo",
  "spotlight.comingUp": "Em breve",
  "spotlight.eventDetails": "Ver o evento",

  // Créditos de colaboração num item público (ItemCollaborators, em
  // SubprofileSections; também os créditos do item em destaque no
  // SubprofileSpotlight)
  "collab.with": "com",

  // Linhas de item de secção (SubprofileItemRow) — detalhes de concerto do
  // skin palco.
  "row.doors": "Portas {doors}",
  "row.ticketAria": "Comprar bilhetes para {title}",
  "row.played": "Já realizados",

  // Blocos de item de secção (SubprofileItemTile) — grelha de secção visual;
  // o número de "prancha" é decoração do skin estúdio (escondido por CSS
  // nos outros skins).
  "tile.plate": "Nº {number}",

  // Secção de galeria sem legendas (SubprofileSections) — texto alternativo
  // por foto, já que estes blocos não têm título/subtítulo próprio.
  galleryPhotoAlt: "{name}, foto {number} da galeria",
  // Célula de galeria clicável + a lightbox de galeria em ecrã inteiro
  // (GalleryLightbox).
  galleryPhotoOpen: "Abrir a foto {number} de {name} em ecrã inteiro",
  galleryLightboxLabel: "Fotos de {name}",

  // Limite da secção de galeria no editor (SubprofileSectionEditor) — mostrado
  // no lugar do botão de acrescentar quando a galeria universal atinge o
  // máximo de 6 fotos.
  galleryFull: "Máximo de 6 fotos",

  // Modal de adicionar fotos à galeria (várias de uma vez) — carregamento do
  // dispositivo + seletor de fotos anteriores, aberto pelo botão de acrescentar
  // da secção de galeria.
  "gallery.addTitle": "Adicionar fotos",
  "gallery.remaining": "Adiciona até mais {count}",
  "gallery.fromDevice": "Carregar do dispositivo",
  "gallery.uploading": "A carregar… {percent}%",
  "gallery.pastUploads": "As tuas fotos anteriores",
  "gallery.empty":
    "Ainda não carregaste nada. Adiciona do teu dispositivo aqui em cima.",
  "gallery.loadError": "Não conseguimos carregar as tuas fotos.",
  "gallery.retry": "Tentar novamente",
  "gallery.selectPhoto": "Adicionar esta foto",
  "gallery.deselectPhoto": "Remover esta foto",
  "gallery.inUse": "Em uso",
  "gallery.addCta": "Adicionar {count} à galeria",
  "gallery.someSkipped":
    "Só {count} puderam ser adicionadas. A galeria comporta 6.",

  // Página pública da persona (SubprofilePage.tsx)
  "page.loading": "A carregar persona…",
  "page.ownerTie": "Outra persona de <em>{name}</em>",
  "page.notFoundTitle": "Esta persona não está aqui",
  "page.notFoundMetaTitle": "Persona não encontrada · QueerPulse",
  "page.notFoundDescription":
    "Pode ter sido despublicada, mantida privada, ou este link pode estar desatualizado. Não há nada de errado do teu lado.",
  "page.notFoundAction": "Explorar personas",
  "page.previewBanner":
    "Estás a ver esta persona como um <strong>visitante</strong> a vê.",
  "page.exitPreview": "Sair da pré-visualização",

  // As outras três páginas de "não podemos mostrar isto" (SubprofilePageStates)
  // — já construídas, ainda não alcançáveis pelos dados atuais (ver
  // subprofilePageStates.data.ts para o porquê).
  "pageState.private.title": "Esta persona é privada",
  "pageState.private.description":
    "A pessoa responsável guarda esta persona só para si, por agora. Não há nada de errado do teu lado.",
  "pageState.private.action": "Explorar o diretório",
  "pageState.membersOnly.title": "Só para membros",
  "pageState.membersOnly.description":
    "Esta persona é visível para membros da comunidade com sessão iniciada.",
  "pageState.membersOnly.action": "Iniciar sessão",
  "pageState.removed.title": "Esta persona foi retirada",
  "pageState.removed.description":
    "Já não cumpre as nossas diretrizes de comunidade e deixou de estar visível.",
  "pageState.removed.action": "Ler as diretrizes",

  // Barra de rascunho quando a pessoa responsável vê a sua própria persona por
  // publicar (SubprofileDraftBanner) — construída, ainda não ligada (ver o
  // comentário do próprio componente para o porquê).
  "draftBanner.message":
    "Rascunho. Mais ninguém consegue abrir este endereço ainda.",
  "draftBanner.readiness": "{ready} de {total} prontos para publicar",
  "draftBanner.edit": "Editar",
  "draftBanner.publish": "Publicar",
  // CreatorDraftNotice no editor de personas enquanto a persona é rascunho
  "creatorDraftNote.body":
    "A nossa equipa pode ver esta persona enquanto está em rascunho e dar-te uma mão se precisares",

  // Anel de progresso de publicação do painel (SideReadinessRing, Fase 2) —
  // nome acessível do `.ring`; o `<i>` visível mostra só o número, isto
  // explica o que ele significa.
  "ring.ariaLabel": "{pct}% completo",

  // Cartão do painel (SideCard, Fase 2 Tarefa 5) — textos ainda não cobertos
  // por `mine.*` (nome por defeito, contagens de recomendações/seguidores,
  // Editar/Eliminar), `share.*` (Partilhar), `status.*` (Rascunho), ou
  // `link.*`/`availability.*` (as legendas dos pills de ligação/disponibilidade).
  "side.noTagline": "Ainda sem linha",
  "side.statusLive": "Ativo",
  "side.viewCta": "Ver",
  // Por cima da linha de acoes quando Ver e Partilhar estao desativados, e
  // alvo do `aria-describedby` de ambos. PRD-206.
  "side.noAddressNote":
    "Ainda sem endereço. Dá-lhe um handle e publica-a, e Ver e Partilhar ganham vida.",
  "side.thingsLeft_one": "Falta {count} coisa",
  "side.thingsLeft_other": "Faltam {count} coisas",
  "side.readyToPublish": "Pronto para publicar",
  "side.coOwners": "{count} coproprietários",

  // Afiliações ("Parte de") — secção pública (SubprofileAffiliations) e editor
  // do responsável (SubprofileAffiliationsEditor, SubprofileAffiliationRow).
  // `role` é um campo predefinido e PERSISTIDO (AFFILIATION_ROLE_KEYS em
  // affiliations.data.ts) — indireção por chave, tal como em `kind`.
  // Pré-visualização de citações de recomendação no rodapé (SubprofileAffiliations)
  // — "Ver todas N" abre o SubprofilePeopleModal no modo de recomendações.
  "foot.seeAllEndorsements_one": "Ver a {count} recomendação",
  "foot.seeAllEndorsements_other": "Ver todas as {count} recomendações",

  "affiliation.heading": "Parte de",
  "affiliation.type.event": "Evento",
  "affiliation.type.community": "Comunidade",
  "affiliation.role.performing": "A atuar",
  "affiliation.role.attending": "A participar",
  "affiliation.role.hosting": "A receber",
  "affiliation.role.member": "Pessoa membro",
  "affiliation.role.mod": "Mod",
  "affiliation.role.founder": "Pessoa fundadora",

  "affiliationsEditor.title": "Parte de",
  "affiliationsEditor.note":
    "Liga esta persona às comunidades de que fazes parte e aos eventos a que vais.",
  "affiliationsEditor.empty":
    "Ainda nada ligado. Acrescenta um evento ou uma comunidade abaixo.",
  "affiliationsEditor.typeLabel": "Tipo",
  "affiliationsEditor.roleLabel": "Função",
  "affiliationsEditor.targetLabel.event": "Evento",
  "affiliationsEditor.targetLabel.community": "Comunidade",
  "affiliationsEditor.targetPlaceholder.event": "Escolhe um evento",
  "affiliationsEditor.targetPlaceholder.community": "Escolhe uma comunidade",
  "affiliationsEditor.optionsLoading":
    "A carregar os teus eventos e comunidades…",
  "affiliationsEditor.optionsError":
    "Não conseguimos carregar os teus eventos e comunidades.",
  "affiliationsEditor.optionsUnavailable": "Indisponível de momento",
  "affiliationsEditor.retry": "Tentar de novo",
  "affiliationsEditor.noOptions.community":
    "Ainda não fazes parte de nenhuma comunidade.",
  "affiliationsEditor.noOptions.event": "Ainda não vais a nenhum evento.",
  "affiliationsEditor.allLinked.community":
    "Já ligaste todas as comunidades de que fazes parte.",
  "affiliationsEditor.allLinked.event":
    "Já ligaste todos os eventos a que vais.",
  "affiliationsEditor.browse.community": "Explorar comunidades",
  "affiliationsEditor.browse.event": "Explorar eventos",
  "affiliationsEditor.eventOptionLabel": "{name} ({date})",
  "affiliationsEditor.add": "Adicionar um link",
  "affiliationsEditor.capHint": "É o máximo de links que podes acrescentar.",

  // Painel de responsáveis conjuntos (SubprofileOwnersPanel, no editor)
  "owners.title": "Responsáveis conjuntos",
  "owners.note": "Todas as pessoas aqui podem editar esta persona em conjunto.",
  "owners.creatorTag": "Responsável principal",
  "owners.youTag": "Tu",
  "owners.pendingHeading": "Convites pendentes",
  "owners.inviteCta": "Convidar um responsável",
  "owners.revokeAria": "Revogar o convite a {name}",
  "owners.toastRevoked": "Convite revogado",
  "owners.toastRevokeError":
    "Não conseguimos revogar isso agora. Tenta outra vez.",
  "owners.leaveCta": "Sair da persona",
  "owners.leaveModalTitle": "Sair desta persona?",
  "owners.leaveModalBody":
    "Vais perder a capacidade de a editar. Os outros responsáveis mantêm tudo como está.",
  "owners.leaveModalBodyCreator":
    "Deixas de a poder editar. Quem partilha a persona há mais tempo passa a ser responsável por ela e pode mudar o endereço ou a visibilidade, ou eliminá-la.",
  "owners.leaveModalBodyCreatorHandleNamed":
    "Deixas de a poder editar. Quem partilha a persona há mais tempo passa a ser responsável por ela. Como /p/{handle} inclui @{creator}, a persona passa para um endereço com o nome dessa pessoa, e os links para /p/{handle} deixam de funcionar.",
  "owners.leaveModalKeep": "Ficar",
  "owners.leaveModalConfirm": "Sair",
  "owners.leaveModalLeaving": "A sair…",
  "owners.toastLeft": "Saíste desta persona",
  "owners.toastLeaveError":
    "Não conseguimos fazer isso agora. Tenta outra vez.",
  "owners.removeAria": "Remover {name} da co-propriedade",
  "owners.removeConfirmTitle": "Remover {name}?",
  "owners.removeConfirmBody":
    "{name} perde todo o acesso a esta persona: edição, publicação, convites. Não fica com nada. Podes voltar a convidar essa pessoa mais tarde, se quiseres.",
  "owners.removeConfirmAction": "Remover",
  "owners.toastRemoved": "{name} já não faz parte desta persona",
  "owners.toastRemoveError":
    "Não conseguimos remover essa pessoa agora. Tenta outra vez.",

  // Modal de convite a um responsável (InviteCoOwnerModal)
  "invite.title": "Convidar um responsável",
  "invite.sub":
    "A pessoa vai precisar de aceitar antes de poder gerir esta persona.",
  "invite.searchPlaceholder": "Procura nas tuas conexões",
  "invite.allListedTaken":
    "Quem corresponde à pesquisa já é responsável ou já tem convite.",
  "invite.inviting": "A convidar…",
  "invite.toastSent":
    "Convite enviado. A pessoa vai precisar de aceitar antes de poder gerir esta persona.",
  "invite.toastError": "Não conseguimos enviar esse convite. Tenta outra vez.",
  "invite.toastBlocked": "Não podes convidar este membro. Tenta outra pessoa.",

  // Modal de convite a um responsável — etapa de confirmação/aviso (IDN-2):
  // aparece antes de o convite ser mesmo enviado, para que aceitar um convite
  // de responsável conjunto nunca seja uma surpresa quanto ao acesso que dá
  // ou, no caso de uma persona autónoma, ao que revela.
  "invite.confirmTitle": "Antes de enviares este convite",
  "invite.confirmBack": "Voltar",
  "invite.confirmSend": "Enviar convite",
  "invite.disclosureAccessTitle": "Acesso total de gestão",
  "invite.disclosureAccessBody":
    "Assim que {name} aceitar, vai poder editar, publicar e gerir todas as partes desta persona, tal como tu. É o único nível de acesso que os responsáveis conjuntos têm.",
  "invite.disclosureIdentityTitle": "Isto revela a tua identidade",
  "invite.disclosureIdentityBody":
    "Esta persona é autónoma, por isso quem a segue não consegue saber que é tua. Aceitar este convite muda isso: {name} vai poder ver a tua conta real assim que aceitar.",
  "invite.acknowledgeLinked":
    "Percebo que {name} vai ter acesso total de gestão a esta persona.",
  "invite.acknowledgeUnlinked":
    "Percebo que {name} vai ter acesso total de gestão a esta persona, e vai poder ver a minha identidade real.",

  // Painel de convites recebidos (PersonaInvitesBanner, em MySubprofilesPage)
  "invites.regionLabel":
    "Convites para seres responsável conjunta de uma persona",
  "invites.message":
    "{inviter} convidou-te para seres responsável conjunta de <em>{persona}</em>",
  "invites.accept": "Aceitar",
  "invites.accepting": "A aceitar…",
  "invites.decline": "Recusar",
  "invites.declining": "A recusar…",
  "invites.toastAccepted": "Agora és responsável conjunta de {name}",
  "invites.toastAcceptError":
    "Não conseguimos aceitar esse convite. Tenta outra vez.",
  "invites.toastAcceptBlocked": "Este convite já não está disponível.",
  "invites.toastDeclined": "Convite recusado",
  "invites.toastDeclineError":
    "Não conseguimos recusar esse convite. Tenta outra vez.",

  // Etapa de confirmação/aviso antes de aceitar um convite recebido (IDN-2):
  // o par, do lado de quem recebe, da etapa de confirmação do modal de
  // convite acima. Aceitar nunca deve ser uma surpresa quanto ao acesso que
  // dá ou, no caso de uma persona autónoma, ao que revela sobre quem aceita.
  "invites.confirmTitle": "Antes de aceitares",
  "invites.confirmSub": "Sobre seres responsável conjunta de {name}",
  "invites.confirmCancel": "Ainda não",
  "invites.confirmAccept": "Aceitar convite",
  "invites.disclosureAccessTitle": "Acesso total de gestão",
  "invites.disclosureAccessBody":
    "Aceitar dá-te o mesmo acesso total que os outros responsáveis conjuntos de {name}: vais poder editar, publicar e gerir todas as partes da persona. É o único nível de acesso que os responsáveis conjuntos têm, não há um nível só de visualização.",
  "invites.disclosureIdentityTitle": "Isto revela a tua identidade",
  "invites.disclosureIdentityBody":
    "{name} é autónoma, por isso quem a segue não consegue saber quem a gere. Aceitar este convite muda isso: a tua conta real fica visível para os outros responsáveis conjuntos assim que aceitares, e a deles fica visível para ti.",
  "invites.acknowledgeLinked":
    "Percebo que aceitar me dá acesso total de gestão a {name}.",
  "invites.acknowledgeUnlinked":
    "Percebo que aceitar me dá acesso total de gestão a {name}, e revela a minha identidade real aos outros responsáveis conjuntos.",

  // Modal de denúncia (SubprofileReportModal) + motivos específicos de
  // persona (subprofileReportModal.data.ts) — cada motivo continua a mapear
  // para um ReasonCode estável e já existente (ver o comentário do próprio
  // ficheiro), portanto isto é só texto sobre a mesma taxonomia partilhada
  // de /reports.
  "reportModal.title": "Denunciar {name}?",
  "reportModal.lead":
    "As denúncias são revistas pela nossa equipa de moderação. O teu nome nunca é partilhado com a pessoa que denuncias.",
  "reportModal.reasonLabel": "Qual é o problema?",
  "reportModal.reasons.impersonating": "A fingir ser outra pessoa",
  "reportModal.reasons.paymentNeverConfirmed":
    "Recebeu o meu pagamento e não o confirmou",
  "reportModal.reasons.hateOrHarassment": "Discurso de ódio ou assédio",
  "reportModal.reasons.discrimination": "Discriminação ou uso do género errado",
  "reportModal.reasons.notReal": "Não é uma prática ou serviço real",
  "reportModal.reasons.sexualContent": "Conteúdo sexual sem aviso",
  "reportModal.reasons.spam": "Spam",
  "reportModal.reasons.somethingElse": "Outra coisa",
  "reportModal.noteLabel": "Mais alguma coisa? (opcional)",
  "reportModal.notePlaceholder":
    "Acrescenta qualquer detalhe que possa ajudar quem modera a rever isto.",
  "reportModal.cancelCta": "Cancelar",
  "reportModal.submitCta": "Enviar denúncia",
  "reportModal.submitting": "A enviar…",
  "reportModal.error": "Não conseguimos enviar essa denúncia. Tenta outra vez.",
  "reportModal.success.title": "Denúncia enviada",
  "reportModal.success.body":
    "Obrigade. Uma pessoa moderadora vai rever esta persona. Podemos contactar-te para mais detalhes, mas nunca partilhamos a tua denúncia com quem denunciaste.",
  "reportModal.success.doneCta": "Concluído",

  // Modal de pessoas (SubprofilePeopleModal) — lista de seguidores/recomendações,
  // aberta a partir dos botões ".pp-meta" do cabeçalho e do "Ver todos N" do
  // rodapé.
  "peopleModal.followersTitle_one": "{count} seguidor",
  "peopleModal.followersTitle_other": "{count} seguidores",
  "peopleModal.endorsementsTitle_one": "{count} recomendação",
  "peopleModal.endorsementsTitle_other": "{count} recomendações",
  "peopleModal.loading": "A carregar…",
  "peopleModal.noEndorsements": "Ainda sem recomendações",
  "peopleModal.noFollowers": "Ainda sem seguidores",
  "peopleModal.noNote": "Recomendou sem deixar nota",
  "peopleModal.removeAriaLabel": "Remover a tua recomendação a {name}",
  "peopleModal.removeError":
    "Não conseguimos remover isso agora. Tenta outra vez.",
  "peopleModal.followersPrivateTitle": "Seguidores são privados",
  "peopleModal.followersPrivateBody":
    "Só a pessoa responsável por {name} vê quem a segue. Para toda a gente, seguir é anónimo. O teu nome nunca aparece aqui.",

  // Extras específicos de cada skin (SubprofileSkinExtras + skins/*.tsx) —
  // os blocos por família que a árvore de design da Fase 1 chama SkinExtras.
  "skinExtras.stage.nextUpLabel": "A seguir",
  "skinExtras.stage.bookerTitle": "Para quem contrata",
  "skinExtras.stage.bookerFee": "Cachê",
  "skinExtras.stage.bookerRider": "Rider técnico",
  "skinExtras.stage.bookerPress": "Imprensa",
  "skinExtras.stage.bookerContact": "Contacto",

  "skinExtras.studio.checklistTitle": "Checklist",
  "skinExtras.studio.plateLabel": "Prancha {n}",
  "skinExtras.studio.previous": "Trabalho anterior",
  "skinExtras.studio.next": "Trabalho seguinte",

  "skinExtras.page.excerptFrom": "De",

  "skinExtras.workshop.scaleLabel": "Sem escala",

  "skinExtras.practice.fee": "Valor",
  "skinExtras.practice.sliding": "Escala variável",
  "skinExtras.practice.length": "Duração da sessão",
  "skinExtras.practice.languages": "Idiomas",
  "skinExtras.practice.mode": "Formato",
  "skinExtras.practice.next": "Próxima disponibilidade",
  "skinExtras.practice.firstSessionTitle": "Como é uma primeira sessão",
  "skinExtras.practice.accessTitle": "O espaço em si",
  "skinExtras.practice.referralsNote":
    "Sem testemunhos públicos. A confidencialidade de quem é acompanhado vem primeiro. São apenas pessoas que já recomendaram este espaço a outras.",
  "skinExtras.practice.approachTitle": "Como trabalho",
  "skinExtras.practice.trainingTitle": "Formação e qualificações",
  "skinExtras.practice.feesTitle": "Valores",
  "skinExtras.practice.venueTitle": "Onde atendo",
  "skinExtras.practice.availabilityTitle": "Disponibilidade",
  "skinExtras.practice.availabilitySlot":
    "As sessões começam habitualmente às {time}",
  "skinExtras.practice.availabilityOpen": "Livre",
  "skinExtras.practice.availabilityFull": "Cheio",
  "skinExtras.practice.vouchesTitle": "Com votos de confiança da comunidade",

  "skinExtras.chart.skyNowLabel": "O céu hoje",
  "skinExtras.chart.birthDataTitle": "O que preciso de ti",
  "skinExtras.chart.birthDate": "Data",
  "skinExtras.chart.birthTime": "Hora",
  "skinExtras.chart.birthPlace": "Local",
  "skinExtras.chart.ethicsTitle": "O que uma leitura não é",
  // Expanded skin extras (personas expansion — chair/runway/gallery/history/collective/classroom render blocks)
  "skinExtras.chair.rate": "Preço",
  "skinExtras.chair.walkins": "Sem marcação",
  "skinExtras.chair.where": "Onde",
  "skinExtras.chair.quiet": "Horas calmas",
  "skinExtras.chair.beforeYouSitTitle": "Antes de te sentares",
  "skinExtras.runway.creditsTitle": "Créditos",
  "skinExtras.runway.press": "Imprensa",
  "skinExtras.runway.stockists": "À venda em",
  "skinExtras.runway.made": "Feito",
  "skinExtras.runway.contact": "Direto",
  "skinExtras.gallery.onViewLabel": "Em exposição",
  "skinExtras.gallery.visitTitle": "Visitar",
  "skinExtras.gallery.hours": "Horário",
  "skinExtras.gallery.address": "Morada",
  "skinExtras.gallery.access": "Acesso",
  "skinExtras.gallery.admission": "Entrada",
  "skinExtras.history.recordTitle": "O próprio registo",
  "skinExtras.history.held": "Guardado em",
  "skinExtras.history.access": "Acesso",
  "skinExtras.history.consent": "Consentimento",
  "skinExtras.history.gapsLabel": "Onde o registo é escasso",
  "skinExtras.collective.nextLabel": "A seguir",
  "skinExtras.collective.principlesTitle": "Como trabalhamos",
  "skinExtras.classroom.cost": "Custo",
  "skinExtras.classroom.materials": "Materiais",
  "skinExtras.classroom.where": "Onde e quando",
  "skinExtras.classroom.extras": "Também",
  "skinExtras.classroom.promisesTitle": "O que levas contigo",
  "skinExtras.quest.title": "À mesa",
  "skinExtras.quest.format": "Formato",
  "skinExtras.quest.where": "Onde",
  "skinExtras.quest.systems": "Sistemas",
  "skinExtras.quest.price": "Preço",
  "skinExtras.quest.safetyTitle": "Ferramentas de segurança",

  // Editor e leitor de poema com formatação (ofício poesia, skin página) —
  // blocos estruturados de estrofe/separador/nota com formatação em itálico/negrito.
  "poem.editor.label": "Poema",
  "poem.editor.stanzaPlaceholder":
    "Escreve uma estrofe. Enter para uma nova linha",
  "poem.editor.notePlaceholder": "Uma epígrafe ou dedicatória",
  "poem.editor.addStanza": "Estrofe",
  "poem.editor.addBreak": "Separador",
  "poem.editor.addNote": "Nota",
  "poem.editor.moveUp": "Mover bloco para cima",
  "poem.editor.moveDown": "Mover bloco para baixo",
  "poem.editor.remove": "Remover bloco",
  "poem.editor.dragToReorder": "Arrasta para reordenar",
  "poem.editor.blockLabel.stanza": "Estrofe {index} de {total}",
  "poem.editor.blockLabel.note": "Nota",
  "poem.editor.blockLabel.break": "Separador de secção",
  "poem.editor.italic": "Itálico",
  "poem.editor.bold": "Negrito",
  "poem.editor.toolbarAria": "Formatação de texto",
  "poem.editor.tabEdit": "Editar",
  "poem.editor.tabPreview": "Pré-visualização",
  "poem.editor.paneToggleAria": "Vista do editor",
  "poem.editor.resplit.title":
    "As quebras de linha deste poema podem ter-se perdido",
  "poem.editor.resplit.body":
    "Isto parece um poema mais antigo, guardado como uma única linha longa. Podemos sugerir novas quebras de linha a partir da pontuação. Depois poderás sempre editá-las.",
  "poem.editor.resplit.action": "Voltar a dividir em linhas",
  "poem.row.openAria": "Ler o poema “{title}”",
  "poem.row.openPrefix": "Ler o poema",
  "event.row.openPrefix": "Abrir evento",
  "poem.reader.withLabel": "Com {names}",
  "poem.reader.sectionBreak": "Separador de secção",
  "poem.reader.copyLinkAria": "Copiar link para o poema “{title}”",
  "poem.reader.copy": "Copiar poema",
  "poem.reader.copied": "Poema copiado",
  "poem.reader.previous": "Poema anterior",
  "poem.reader.next": "Próximo poema",
  "poem.reader.position": "{index} de {total}",
  "poem.reader.textSize": "Tamanho do texto",
  "poem.reader.textSmaller": "Diminuir o texto",
  "poem.reader.textLarger": "Aumentar o texto",
  "poem.reader.poemsBy": "Poemas de {name}",
  "poem.reader.allPoems": "Todos os poemas",
  "poem.reader.byName": "de {name}",
  // Event detail sheet (collective events/nights)
  "event.sheet.dialogLabel": "{title}, detalhes do evento",
  "event.sheet.close": "Fechar",
  "event.sheet.lineup": "Cartaz",
  "event.sheet.addToCalendar": "Adicionar ao calendário",
  "event.sheet.calendarBlocked":
    "O teu navegador não deixou guardar o ficheiro do calendário. Confirma que as transferências estão autorizadas para este site.",
  "event.sheet.eventPage": "Página do evento",
  "event.sheet.tickets": "Bilhetes",
  "event.sheet.previous": "Evento anterior",
  "event.sheet.next": "Evento seguinte",
  "event.sheet.position": "{index} de {total}",

  // Traduções/versões do poema — várias versões do mesmo poema (por ex.
  // original + traduções), percorridas por separadores no editor e no leitor.
  "poem.versions.add": "Adicionar uma tradução",
  "poem.versions.untitled": "Versão {index}",
  "poem.versions.namePlaceholder": "por ex. Português, English, Original",
  "poem.versions.nameAria": "Nome da tradução",
  "poem.versions.makeDefault": "Tornar predefinida",
  "poem.versions.remove": "Remover tradução",
  "poem.versions.tablistAria": "Traduções do poema",
  "poem.versions.readerAria": "Escolher uma tradução",

  // Rodapé público de direitos de autor + proveniência (WorkRightsFooter, protect-your-work Tarefa 3)
  "rights.copyright": "© {year}. Todos os direitos reservados.",
  "rights.firstPublished": "Publicado pela primeira vez na QueerPulse · {date}",
  // The Poster skin's page foot (PersonaPosterColophon)
  "colophon.poster.producingSince": "a produzir desde {year}",
  "colophon.poster.organisingSince": "a organizar desde {year}",
  "colophon.poster.eventCount_one": "{count} evento",
  "colophon.poster.eventCount_other": "{count} eventos",

  // Skin-blocks editor (personas expansion — page-block editor pane, rail entry & field labels)
  "editorRail.skinBlocks": "Blocos da página",
  "editorPane.skinBlocks.title": "Blocos da página",
  "editorPane.skinBlocks.lede":
    "Tudo o que está na tua página, pela ordem em que os visitantes a leem. Avança um capítulo de cada vez.",
  "pending.area.skin": "Blocos da página",
  "pending.skinEdited": "Atualização em {field}",
  "skinBlock.addItem": "Adicionar",
  "skinBlock.moveUp": "Mover para cima",
  "skinBlock.moveDown": "Mover para baixo",
  "skinBlock.lineLabel": "{label} {index}",
  "skinBlock.stage.booker.title": "Para quem contrata",
  "skinBlock.stage.booker.fee": "Cachê",
  "skinBlock.stage.booker.rider": "Rider técnico",
  "skinBlock.stage.booker.press": "Imprensa",
  "skinBlock.stage.booker.contact": "Contacto",
  "skinBlock.page.excerpt.title": "Excerto",
  "skinBlock.page.excerpt.from": "Atribuição",
  "skinBlock.page.excerpt.lines": "Linhas do excerto",
  "skinBlock.page.colophon.title": "Colofão",
  "skinBlock.table.menuMeta.title": "Detalhes do menu",
  "skinBlock.table.menuMeta.no": "Cabeçalho",
  "skinBlock.table.menuMeta.when": "Horário",
  "skinBlock.table.menuMeta.practical": "Notas práticas",
  "skinBlock.practice.practical.title": "Detalhes práticos",
  "skinBlock.practice.practical.fee": "Valor",
  "skinBlock.practice.practical.sliding": "Escala variável",
  "skinBlock.practice.practical.length": "Duração da sessão",
  "skinBlock.practice.practical.languages": "Idiomas",
  "skinBlock.practice.practical.mode": "Formato",
  "skinBlock.practice.practical.next": "Próxima disponibilidade",
  "skinBlock.practice.practical.feeRetiredHelper":
    "Campo antigo. Passa isto para Valores e depois limpa-o.",
  "skinBlock.practice.practical.slidingRetiredHelper":
    "Campo antigo. Passa isto para Valores e depois limpa-o.",
  "skinBlock.practice.practical.nextRetiredHelper":
    "Campo antigo. Passa isto para o calendário de disponibilidade e depois limpa-o.",
  "skinBlock.practice.training.retiredHelper":
    "Campo antigo. Passa isto para Credenciais e depois limpa-o.",
  "skinBlock.practice.training.retiredHelperTrainings":
    "Campo antigo. Passa isto para Formações e depois limpa-o.",
  "skinBlock.practice.firstSession.title": "Como é uma primeira sessão",
  "skinBlock.practice.firstSession.stepTitle": "Título do passo",
  "skinBlock.practice.firstSession.body": "O que acontece",
  "skinBlock.practice.access.title": "O espaço em si",
  "skinBlock.practice.referrals.title": "Recomendações",
  "skinBlock.practice.referrals.name": "Nome",
  "skinBlock.practice.referrals.note": "Nota",
  "skinBlock.practice.approach.title": "Como trabalho",
  "skinBlock.practice.training.title": "Formação e qualificações",
  "skinBlock.practice.feeSchedule.title": "Valores",
  "skinBlock.practice.feeSchedule.label": "Descrição",
  "skinBlock.practice.feeSchedule.value": "Valor",
  "skinBlock.practice.venue.title": "Onde atendo",
  "skinBlock.practice.venue.name": "Nome do espaço",
  "skinBlock.practice.venue.lines": "Morada",
  "skinBlock.practice.availability.title": "Disponibilidade",
  "skinBlock.practice.availability.startDate":
    "O calendário começa (uma segunda-feira)",
  "skinBlock.practice.availability.slotTime": "Hora de início da sessão",
  "skinBlock.practice.availability.help":
    "Toca num dia para alternar: livre, depois cheio, depois sem sessões.",
  "skinBlock.practice.availability.cellLabel": "Espaço {slot}: {state}",
  "skinBlock.practice.availability.state_open": "livre",
  "skinBlock.practice.availability.state_full": "cheio",
  "skinBlock.practice.availability.state_off": "sem sessões",
  "skinBlock.chart.sky.title": "O céu hoje",
  "skinBlock.chart.sky.moon": "Lua",
  "skinBlock.chart.sky.phase": "Fase",
  "skinBlock.chart.sky.note": "Nota",
  "skinBlock.chart.birthData.title": "O que preciso de ti",
  "skinBlock.chart.birthData.date": "Data",
  "skinBlock.chart.birthData.time": "Hora",
  "skinBlock.chart.birthData.place": "Local",
  "skinBlock.chart.birthData.note": "Nota",
  "skinBlock.chart.ethics.title": "O que uma leitura não é",
  "skinBlock.chair.chair.title": "Na cadeira",
  "skinBlock.chair.chair.rate": "Preço",
  "skinBlock.chair.chair.walkins": "Sem marcação",
  "skinBlock.chair.chair.where": "Onde",
  "skinBlock.chair.chair.quiet": "Horas calmas",
  "skinBlock.chair.beforeYouSit.title": "Antes de te sentares",
  "skinBlock.runway.credits.title": "Créditos",
  "skinBlock.runway.credits.press": "Imprensa",
  "skinBlock.runway.credits.stockists": "Pontos de venda",
  "skinBlock.runway.credits.made": "Feito com",
  "skinBlock.runway.credits.contact": "Direto",
  "skinBlock.gallery.onView.title": "Em exposição",
  "skinBlock.gallery.onView.showTitle": "Título",
  "skinBlock.gallery.onView.artist": "Artista",
  "skinBlock.gallery.onView.dates": "Datas",
  "skinBlock.gallery.onView.room": "Sala",
  "skinBlock.gallery.visit.title": "Visitar",
  "skinBlock.gallery.visit.hours": "Horário",
  "skinBlock.gallery.visit.address": "Morada",
  "skinBlock.gallery.visit.access": "Acesso",
  "skinBlock.gallery.visit.admission": "Entrada",
  "skinBlock.history.record.title": "O próprio registo",
  "skinBlock.history.record.held": "Guardado em",
  "skinBlock.history.record.access": "Acesso",
  "skinBlock.history.record.consent": "Consentimento",
  "skinBlock.history.record.gaps": "Lacunas",
  "skinBlock.collective.nextAction.title": "A seguir",
  "skinBlock.collective.nextAction.what": "O quê",
  "skinBlock.collective.nextAction.when": "Quando",
  "skinBlock.collective.nextAction.where": "Onde",
  "skinBlock.collective.principles.title": "Como trabalhamos",
  "skinBlock.classroom.fees.title": "Preços",
  "skinBlock.classroom.fees.cost": "Custo",
  "skinBlock.classroom.fees.materials": "Materiais",
  "skinBlock.classroom.fees.where": "Onde",
  "skinBlock.classroom.fees.extras": "Extras",
  "skinBlock.classroom.fees.note": "Nota",
  "skinBlock.classroom.promises.title": "O que levas contigo",

  // Navegação lateral do editor (EditorRail, editorRail.data.ts) — os grupos
  // Este lado / Conteúdo / Pessoas / Publicar.
  "editorRail.navLabel": "Navegação do editor de persona",
  "editorRail.backLink": "Voltar às tuas personas",
  "editorRail.collapse": "Recolher barra lateral",
  "editorRail.expand": "Expandir barra lateral",
  "editorRail.collapseShort": "Recolher",
  "editorRail.thisSide": "Esta persona",
  "editorRail.identity": "Identidade",
  "editorRail.presence": "Presença e contacto",
  "editorRail.address": "Endereço e alcance",
  "editorRail.content": "Conteúdo",
  "editorRail.people": "Pessoas",
  "editorRail.publishGroup": "Publicar",
  "editorRail.getItLive": "Pôr no ar",
  "editorRail.dangerGroup": "Zona de perigo",
  "editorRail.deletePersona": "Eliminar persona",

  // Mobile pane switcher (EditorPaneSwitcher, EditorPaneSheet) — a barra fixa
  // que substitui o menu lateral no telemóvel, e a folha com todas as secções.
  "editorSwitch.title": "Saltar para uma secção",
  "editorSwitch.previous": "Secção anterior",
  "editorSwitch.next": "Secção seguinte",

  // Cabeçalhos dos painéis do editor (EditorPaneRouter, editorPaneHeaders.data.ts)
  // — o h2 + subtítulo mostrados acima de cada painel, exceto os painéis de
  // Conteúdo por secção, que usam o próprio rótulo `section.*` da secção.
  "editorPane.identity.title": "Identidade",
  "editorPane.identity.lede":
    "O nome, avatar, frase de apresentação e biografia que apresentam esta persona.",
  "editorPane.presence.title": "Presença",
  "editorPane.presence.lede":
    "Imagem de capa, cor de destaque, disponibilidade e links sociais.",
  "editorPane.address.title": "Endereço",
  "editorPane.address.lede":
    "Escolhe como as pessoas encontram esta persona, e quem a pode ver.",
  "editorPane.content.lede":
    "Acrescenta as peças de trabalho que compõem esta secção.",
  "editorPane.publish.title": "Publicar",
  "editorPane.publish.lede": "Vê o que falta e depois publica esta persona.",
  "editorPane.danger.title": "Eliminar persona",
  "editorPane.danger.lede":
    "As ações aqui não se podem desfazer. Nada muda nesta página até confirmares.",

  // Pré-visualização ao vivo (EditorPreview) — mostra a página pública da
  // persona dentro do próprio editor.
  "editorPreview.label": "Pré-visualização ao vivo",
  "editorPreview.chapterEmpty":
    "{title} ainda não aparece na tua página. Adiciona algo e surge aqui.",
  "editorPreview.chapterEmptyStudio":
    "{title} ainda não aparece na tua página. Carrega um lançamento no Studio e surge aqui.",
  "editorPreview.openLive": "Abrir ao vivo",
  "editorPreview.openDraftPage": "Abrir página do rascunho",
  // Mobile / Desktop switch in the preview bar (PreviewDeviceToggle).
  "editorPreview.device.label": "Tamanho da pré-visualização",
  "editorPreview.device.mobile": "Telemóvel",
  "editorPreview.device.desktop": "Computador",

  // Barra fixa de guardar (EditorSavebar) — só é dona do interruptor de
  // pré-visualização; cada painel continua a guardar-se com o seu próprio
  // botão (ver o comentário do componente).
  "editorSavebar.status": "Sem alterações por guardar",
  "editorSavebar.hidePreview": "Esconder pré-visualização",
  "editorSavebar.showPreview": "Mostrar pré-visualização",

  // Lista global de alterações por guardar, "Guardar tudo" (EditorSavebar) —
  // substitui os botões de guardar por secção por uma única lista do que
  // está por guardar em todo o editor, agrupada por área da barra lateral,
  // mais um único par guardar/descartar.
  "pending.area.meta": "Este lado",
  "pending.area.socials": "Links sociais",
  "pending.area.affiliations": "Parte de",
  "pending.metaEdited": "Alteração em {field}",
  "pending.metaImage": "Atualização em {field}",
  "pending.metaImageRemoved": "Remoção de {field}",
  "pending.rowSummary": "{area}: {summary}",
  "pending.count.added": "{count} adicionados",
  "pending.count.removed": "{count} removidos",
  "pending.count.edited": "{count} editados",
  "pending.count.reordered": "reordenado",
  "pending.more": "+{count} mais",
  "pending.savedToast": "Guardadas {count} alterações",
  "pending.saveAll": "Guardar todas as alterações ({count})",
  "pending.saving": "A guardar…",
  "pending.discardAll": "Descartar tudo",
  "pending.saveError": "Não conseguimos guardar {areas}",
  "pending.heading": "Alterações por guardar",
  "pending.compactSummary": "{count} por guardar",
  "pending.compactSave": "Guardar",
  "pending.compactDiscard": "Descartar",
  "pending.field.displayName": "Nome",
  "pending.field.tagline": "Frase de apresentação",
  "pending.field.bio": "Biografia",
  "pending.field.avatarUrl": "Avatar",
  "pending.field.coverUrl": "Imagem de capa",
  "pending.field.slug": "Endereço",
  "pending.field.handle": "Identificador",
  "pending.field.link": "Visibilidade (ligada)",
  "pending.field.visibility": "Quem pode ver",
  "pending.field.accent": "Cor de destaque",
  "pending.field.availability": "Disponibilidade",
  "pending.field.ctaLabel": "Texto do botão",
  "pending.field.ctaUrl": "Link do botão",
  "pending.field.coverBleed": "Borda do banner",
  "pending.field.studioHero": "Layout da página no Studio",

  // Gaveta de itens (SubprofileItemDrawer, EditorItemRow) — a lista de linhas
  // fechadas + a gaveta lateral que substituiu os antigos cartões de item
  // sempre abertos (antes `SubprofileItemEditor`, agora descontinuado).
  "itemDrawer.addTitle": "Acrescentar a {section}",
  "itemDrawer.editTitle": "Editar este item de {section}",
  "itemDrawer.cancel": "Cancelar",
  "itemDrawer.discardTitle": "Deitar isto fora?",
  "itemDrawer.discardBody":
    "Escreveste aqui alguma coisa e ainda não foi guardada. Se fechares, desaparece.",
  "itemDrawer.discardConfirm": "Deitar fora",
  "itemDrawer.discardKeep": "Continuar a editar",
  "itemDrawer.saveNew": "Acrescentar",
  "itemDrawer.saveChanges": "Guardar alterações",
  "itemDrawer.settingsLabel": "Como aparece e quem é creditade",
  // Linha de estado no rodapé da gaveta (ItemDrawerFooter)
  "itemDrawer.status.new": "Ainda não acrescentado",
  "itemDrawer.status.dirty": "Alterações por guardar",
  "itemDrawer.status.clean": "Sem alterações",
  "itemDrawer.status.needsTitle": "Dá-lhe um título para guardar",
  "itemDrawer.status.needsPhoto": "Acrescenta uma foto para guardar",
  "itemRow.edit": "Editar",

  // Proteja este trabalho (ProtectWorkSection): descarregar/copiar/enviar
  // por email o registo de autoria do item, apenas para o dono, mostrado na
  // gaveta assim que o item está guardado (ver `authorshipRecord.ts` para o
  // conteúdo do registo em si).
  "protect.heading": "Protege este trabalho",
  "protect.blurb":
    "Descarrega um registo datado do teu trabalho e envia-o para ti. É uma prova independente que podes guardar.",
  "protect.download": "Descarregar registo de autoria",
  "protect.copy": "Copiar registo",
  "protect.copied": "Copiado para a área de transferência",
  "protect.email": "Enviar para o meu email",
  "protect.failed": "Não foi possível gerar o registo. Tenta novamente.",
  "protect.failedBuild":
    "O teu navegador não consegue criar o registo nesta página, porque precisa de uma ligação segura (https). Abre o site por https e tenta outra vez.",
  "protect.failedAction":
    "O teu navegador bloqueou isso. Permite o acesso à área de transferência ou às transferências neste site e tenta outra vez.",
  "protect.emailSubject": "Registo de autoria: {title}",
  // O texto do próprio registo (rights/authorshipRecord.ts). Só as etiquetas
  // são traduzidas; os valores ao lado (título, autoria, data, hash) são dados,
  // e o hash cobre a obra em si, por isso um registo traduzido verifica-se
  // exatamente como um em inglês.
  "protect.record.heading": "REGISTO DE AUTORIA: QueerPulse",
  "protect.record.work": "Obra",
  "protect.record.author": "Autoria",
  "protect.record.firstPublished": "Primeira publicação",
  "protect.record.contentHash": "SHA-256 do conteúdo",
  "protect.record.canonicalForm":
    "Forma canónica: título + corpo em texto simples, com quebras LF, sem espaços nas pontas",

  // Histórico de versões (ItemRevisionHistoryModal): lista de revisões
  // guardadas + ver + restaurar, aberto pelo botão "Histórico" na gaveta do
  // editor de item assim que um item está guardado (hooks `useItemRevisions`/
  // `useRestoreItemRevision` da Tarefa 9).
  "history.button": "Histórico",
  "history.heading": "Histórico de versões",
  "history.view": "Ver",
  "history.restore": "Restaurar",
  "history.empty":
    "Ainda não há versões anteriores. As edições guardadas aparecem aqui.",
  "history.restored": "Versão restaurada",
  "history.restoreFailed":
    "Não foi possível restaurar esta versão. Tenta novamente.",
  "history.restoreGone":
    "Essa versão já não existe, por isso não pode ser restaurada. Fecha esta janela e abre o histórico outra vez.",

  // Campos ricos por secção (richFields.data.ts, mostrados por
  // SubprofileItemDrawerFields) — detalhes de concertos, suporte/edição de
  // trabalho visual, e estado/trecho de código de projetos, sobre o conjunto
  // base `field.*`.
  "richField.gigState.label": "Estado",
  "richField.gigState.option.none": "Normal",
  "richField.gigState.option.sold_out": "Esgotado",
  "richField.gigState.option.cancelled": "Cancelado",
  "richField.gigState.option.guest": "Set convidado",
  "richField.venue.label": "Local",
  "richField.venue.placeholder": "por ex. O Pátio",
  "richField.doors.label": "Abertura de portas",
  "richField.doors.placeholder": "por ex. 21h",
  "richField.ticketUrl.label": "Link de bilhetes",
  "richField.ticketUrl.placeholder": "https://",
  "itemField.quickPicks": "Respostas rápidas para {label}",
  "itemField.ownWords": "{label}, por palavras tuas",
  "itemField.ownWordsPlaceholder": "Ou escreve à tua maneira",
  "itemField.gameMaster.campaigns.title.placeholder":
    "ex. A Dívida de Thornwood",
  "itemField.gameMaster.campaigns.subtitle.label": "Estado da mesa",
  "itemField.gameMaster.campaigns.subtitle.placeholder":
    "por ex. 2 lugares livres",
  "itemField.gameMaster.campaigns.subtitle.pick.recruiting": "A recrutar",
  "itemField.gameMaster.campaigns.subtitle.pick.oneSeat": "1 lugar livre",
  "itemField.gameMaster.campaigns.subtitle.pick.twoSeats": "2 lugares livres",
  "itemField.gameMaster.campaigns.subtitle.pick.full": "Mesa cheia",
  "itemField.gameMaster.campaigns.subtitle.pick.waitlist":
    "Lista de espera aberta",
  "itemField.gameMaster.campaigns.subtitle.pick.break": "Em pausa",
  "itemField.gameMaster.campaigns.date.label": "Quando jogas",
  "itemField.gameMaster.campaigns.date.placeholder":
    "ex. Domingos, de 15 em 15 dias",
  "itemField.gameMaster.campaigns.description.placeholder":
    "A premissa, o sistema e para quem é indicada.",
  "itemField.gameMaster.sessions.title.placeholder":
    "ex. Noite de one-shot: Thirsty Sword Lesbians",
  "itemField.gameMaster.sessions.url.label": "Página da sessão",
  "itemField.gameMaster.sessions.url.helper":
    "Opcional. Onde quem joga lê mais. O link de inscrição vai mais abaixo.",
  "itemField.gameMaster.sessions.description.placeholder":
    "O que vão jogar, quanto tempo dura e se as personagens já vêm feitas.",
  "itemDrawer.section.campaigns.add": "Adicionar campanha",
  "itemDrawer.section.campaigns.edit": "Editar campanha",
  "itemDrawer.section.sessions.add": "Adicionar sessão",
  "itemDrawer.section.sessions.edit": "Editar sessão",
  "richField.session.state.label": "Lugares",
  "richField.session.state.open": "Há lugares",
  "richField.session.state.full": "Mesa cheia",
  "richField.session.venue.label": "Onde",
  "richField.session.venue.placeholder":
    "ex. Biblioteca dos Anjos, ou Foundry VTT",
  "richField.session.doors.label": "Começa às",
  "richField.session.ticketUrl.label": "Link de inscrição",
  "gigState.tableFull": "Mesa cheia",
  "richField.medium.label": "Suporte",
  "richField.medium.placeholder": "por ex. Óleo sobre tela",
  "richField.dimensions.label": "Dimensões",
  "richField.dimensions.placeholder": "por ex. 40 × 60 cm",
  "richField.edition.label": "Edição",
  "richField.edition.placeholder": "por ex. 3 de 10",
  "richField.workState.label": "Estado",
  "richField.workState.option.none": "Normal",
  "richField.workState.option.shipped": "Lançado",
  "richField.workState.option.archived": "Arquivado",
  "richField.workState.option.in_progress": "Em curso",
  "richField.snippet.label": "Trecho de código",
  "richField.snippet.placeholder": "Uma linha por trecho",

  // Aviso de mudança de endereço (AddressChangeWarningModal) — mostrado antes
  // de o endereço de uma persona PUBLICADA mudar mesmo: ao trocar entre
  // ligada/autónoma, ou ao editar um slug/identificador já ao vivo.
  "addressWarning.switchTitle": "Mudar onde esta persona é encontrada?",
  "addressWarning.editTitle": "Mudar o endereço desta persona?",
  "addressWarning.noticeTitle": "Este endereço está no ar",
  "addressWarning.noticeBody":
    "Já há pessoas com links para {from}. Depois de confirmares, esta persona passa a {to}.",
  "addressWarning.noticeBodyNewHandle":
    "Esta persona sai de {from}. Recebe o novo endereço assim que escolheres um identificador.",
  "addressWarning.oldLinksDie":
    "Os links antigos para {path} deixam de funcionar",
  "addressWarning.renameOldLinksForward":
    "Os links para {path} reencaminham para o novo endereço durante 30 dias, depois deixam de funcionar",
  "addressWarning.handleReleased":
    "O teu identificador fica reservado durante 30 dias, até para ti, e depois qualquer pessoa o pode reclamar",
  "addressWarning.followersKept":
    "Os teus seguidores e as tuas recomendações mantêm-se exatamente como estão",
  "addressWarning.cancel": "Manter o endereço atual",
  "addressWarning.confirm": "Mudar endereço",
  "addressWarning.unlinkLossTitle":
    "Os teus seguidores e as tuas recomendações são removidos de vez",
  "addressWarning.unlinkLossTitleCounts":
    "{followers} e {endorsements} são removidos de vez",
  "addressWarning.unlinkLossBody":
    "Assim, nada liga o novo endereço a ti. Isto não pode ser desfeito.",
  "addressWarning.unlinkBackToDraft":
    "Volta a ser rascunho até escolheres um novo identificador e a publicares outra vez",
  "addressWarning.confirmUnlink": "Mudar e remover seguidores",
  "addressWarning.renameNoticeTitle":
    "A tua página passa para {to} assim que confirmares",
  "editConflict.title": "Esta persona mudou enquanto editavas",
  "editConflict.body":
    "Recarregar apaga o que não guardaste aqui. Copia antes o que queres manter.",
  "editConflict.reload": "Recarregar",
  "editConflict.reloading": "A recarregar…",
  "editConflict.reloadedToast": "Carregámos a versão guardada mais recente.",
  "editConflict.reloadFailed":
    "Não deu para recarregar. Verifica a ligação e tenta outra vez.",

  // Painel de publicação — extras (SubprofilePublishPanel) — a linha de
  // eliminar na zona de perigo. A estimativa que aqui estava desapareceu: o
  // painel mostra agora a própria lista `checklist.*`, ao vivo, que é também
  // o que decide se o botão fica ativo.
  "publishPanel.deleteCopy":
    "Eliminar esta persona remove-a, e tudo o que está nela, para sempre.",
  "publishPanel.deleteCta": "Eliminar esta persona",
  // Zona de perigo. Quem copossui recebe leaveCopy; quem criou recebe deleteCopy, e também creatorLeaveCopy quando outras pessoas partilham a persona.
  "publishPanel.leaveCopy":
    "Partilhas esta persona. Eliminá-la fica a cargo de quem a criou, e podes sair quando quiseres: os outros mantêm tudo como está.",
  "publishPanel.creatorLeaveCopy":
    "Preferes que continue? Ao sair, a persona passa para quem a partilha há mais tempo, que pode mudar o endereço ou a visibilidade, ou eliminá-la.",

  // Medidor da lista de verificação (PublishChecklist) — a barra `.meter`
  // ao lado das linhas de passa/falha acima.
  "checklist.meterAria": "{passed} de {total} requisitos cumpridos",
  "checklist.meterLabel": "{passed}/{total}",

  // Eliminar com confirmação escrita (SubprofileDeleteModal, zona de perigo
  // do editor) — a lista "o que vais perder" mais a confirmação por nome
  // escrito.
  "deleteConfirm.losingItems_one": "{count} item nas tuas secções",
  "deleteConfirm.losingItems_other": "{count} itens nas tuas secções",
  "deleteConfirm.losingEndorsements_one": "{count} recomendação",
  "deleteConfirm.losingEndorsements_other": "{count} recomendações",
  "deleteConfirm.losingFollowers_one": "{count} seguidor",
  "deleteConfirm.losingFollowers_other": "{count} seguidores",
  "deleteConfirm.losingHandle":
    "O teu identificador, @{handle}, volta a ficar disponível",
  "deleteConfirm.typeLabel": 'Escreve "{name}" para confirmar',
  "deleteConfirm.typeHelper": "Isto garante que tens mesmo a certeza.",

  // Persona audit remediation (2026-08-11)
  "section.countLabel_one": "{count} item",
  "section.countLabel_other": "{count} itens",
  "section.poemsCaption_one": "{count} poema · {span}",
  "section.poemsCaption_other": "{count} poemas · {span}",
  "section.yearSpan": "{from} a {to}",
  "section.poemsUndated": "Sem data",
  "section.poemsEmptyOwner": "Os teus poemas vão aparecer aqui",
  "section.poemsAdd": "Adicionar um poema",
  // Eventos, noites, clientes e cartaz do Poster (coletivo)
  "section.eventsPast": "Eventos passados",
  "section.nightsPast": "Noites passadas",
  "section.eventsUpcomingCount_one": "{count} a seguir",
  "section.eventsUpcomingCount_other": "{count} a seguir",
  "section.eventsPastCount_one": "{count} passado",
  "section.eventsPastCount_other": "{count} passados",
  "section.eventsSince": "desde {year}",
  "section.clientsCount_one": "{count} cliente",
  "section.clientsCount_other": "{count} clientes",
  "section.rosterCount_one": "{count} artista",
  "section.rosterCount_other": "{count} artistas",
  "section.eventsEmptyOwner": "O teu primeiro evento aparece aqui",
  "section.eventsAdd": "Adicionar um evento",
  "page.ogImageAlt": "{name}, {craft} na QueerPulse",
  "peopleModal.followersCountOnlyTitle": "Os seguidores ficam privados",
  "peopleModal.followersCountOnlyBody":
    "{name} tem {count} seguidores, mas seguir é anónimo. Mostramos o número e mantemos todos os nomes privados.",
  "publishPanel.saveFirstHint":
    "Guarda as alterações primeiro. A publicação verifica o perfil guardado.",
  // Porque é que Publicar está desativado enquanto falta algo acima. Aponta
  // para a lista em vez de a repetir: cada linha lá em cima é clicável.
  "publishPanel.blockedHint_one":
    "Falta uma coisa aí em cima. Escolhe-a para ires diretamente lá.",
  "publishPanel.blockedHint_other":
    "Faltam {count} coisas aí em cima. Escolhe uma para ires diretamente lá.",
  "editor.errorTitle": "Não foi possível carregar esta persona",
  "editor.errorDescription":
    "Algo correu mal ao contactar o servidor. Nada se perdeu. Verifica a ligação e tenta novamente.",
  "editor.errorRetry": "Tentar novamente",
  "metaForm.ctaLabelError":
    "Adiciona um rótulo para as pessoas saberem o que este botão faz.",
  "metaForm.ctaUrlError": "Adiciona um link para onde este botão aponta.",
  "metaForm.bioMinRemaining_one": "Falta {count} caráter para publicar",
  "metaForm.bioMinRemaining_other": "Faltam {count} carateres para publicar",
  "metaForm.bioMinMet": "Já dá para publicar",
  "pending.blockedName":
    "Esta persona precisa de um nome. Adiciona-o no separador Identidade.",
  "pending.blockedHandle":
    "Esse endereço já está em uso. Escolhe outro no separador Endereço.",
  "pending.blockedHandleMissing":
    "Esta persona precisa de um endereço. Adiciona-o no separador Endereço.",
  "pending.blockedHandleKind":
    "O endereço precisa de um nome próprio. Muda-o no separador Endereço.",
  "pending.blockedHandleMissingHere":
    "Esta persona precisa de um endereço. Escreve um no campo do endereço.",
  "pending.blockedHandleKindHere":
    "O endereço precisa de um nome próprio. Muda-o no campo do endereço.",
  "pending.blockedHandleHere":
    "Esse endereço já está em uso. Escolhe outro no campo do endereço.",
  "newModal.toastHandleClaimFailed":
    "Esse identificador foi reservado agora mesmo. Mantivemos esta persona associada ao teu perfil por enquanto. Podes reclamar um novo endereço no editor.",
  "newModal.toastAffiliationsDropped_one":
    '1 link de "Parte de" não passou para a cópia. Só passam as tuas comunidades e os teus eventos.',
  "newModal.toastAffiliationsDropped_other":
    '{count} links de "Parte de" não passaram para a cópia. Só passam as tuas comunidades e os teus eventos.',
  "newModal.toastAffiliationsSaveFailed":
    'Não conseguimos copiar os links de "Parte de". Acrescenta-os a partir do editor.',

  "editorSavebar.mobilePreview": "Pré-visualizar",
  "mobilePreview.ariaLabel": "Pré-visualização da tua página de persona",

  // Therapist profile (t1)
  "therapist.completeness.portrait": "Retrato",
  "therapist.completeness.quote": "Citação de destaque",
  "therapist.completeness.approach": "Abordagem",
  "therapist.completeness.specialties": "Especialidades",
  "therapist.completeness.fees": "Preços",
  "therapist.completeness.availability": "Disponibilidade",
  "therapist.completeness.faq": "Perguntas frequentes",
  "therapist.completeness.firstSession": "Primeira sessão",
  "therapist.completeness.access": "Acessibilidade",
  // Therapist profile (t3)
  "therapist.approach.label": "Como {name} trabalha",
  "therapist.approach.heading": "Abordagem",
  "therapist.approach.styleLabel": "Estilo de trabalho, nas palavras de {name}",
  "therapist.approach.notForLabel": "Provavelmente não é para ti se",
  "therapist.approach.notForNote":
    "Escrito por {name}. Uma autoexclusão honesta poupa a toda a gente uma primeira sessão.",
  "therapist.approach.boundariesLabel": "O que {name} não faz",
  "therapist.specialties.label": "Em que {name} pode ajudar",
  "therapist.specialties.heading":
    "Especialidades, e *para quem* a porta está aberta",
  "therapist.specialties.contextsLabel": "Também fala a linguagem de",
  "therapist.specialties.contextsNote":
    "Assinalado por {name}. Contextos que {name} conhece por dentro ou onde trabalha há anos.",
  "therapist.firstSession.labelFifty": "Os primeiros 50 minutos",
  "therapist.firstSession.label": "A primeira sessão",
  "therapist.firstSession.heading": "O que *realmente* acontece",
  "therapist.vouches.label": "Votos de confiança da comunidade",
  "therapist.vouches.heading": "Pessoas que *realmente* trabalharam com {name}",
  "therapist.vouches.headingHidden":
    "Quem deu votos de confiança fica em privado",
  "therapist.vouches.count_one": "Com o voto de confiança de {count} membro",
  "therapist.vouches.count_other": "Com votos de confiança de {count} membros",
  "therapist.vouches.quiet_one":
    "{count} deu um voto de confiança sem deixar nota",
  "therapist.vouches.quiet_other":
    "{count} deram um voto de confiança sem deixar nota",
  "therapist.vouches.notes_one": "{count} deixou uma nota",
  "therapist.vouches.notes_other": "{count} deixaram uma nota",
  "therapist.vouches.breakdown": "{quiet}, {notes}.",
  "therapist.vouches.empty":
    "Ainda sem votos de confiança. Quem já trabalhou com {name} pode dar o primeiro.",
  "therapist.vouches.footer":
    "Já trabalhaste com {name}? O teu voto de confiança mostra o teu nome e a nota fica ao teu critério. Os votos de confiança nunca são pagos.",
  "therapist.vouches.cta": "Dar um voto de confiança a {name}",
  "therapist.vouches.vouched": "Deste um voto de confiança",
  "therapist.faq.label": "Perguntas que fazem a {name}",
  "therapist.faq.heading": "Respondido *antes* de teres de perguntar",
  "therapist.referrals.label": "Cuidado para além de uma pessoa",
  "therapist.referrals.heading": "Quem mais *faz parte do percurso*",
  "therapist.referrals.recommendsLabel":
    "Se {name} não tiver vagas, {name} recomenda",
  "therapist.referrals.note":
    "Escolhas de {name}. Ninguém paga para estar aqui.",
  "therapist.referrals.alongsideLabel": "Trabalha em conjunto com",
  "therapist.referrals.kind.psychiatrist": "Psiquiatra",
  "therapist.referrals.kind.group": "Grupo",
  "therapist.referrals.kind.community": "Comunidade",
  "therapist.referrals.kind.clinic": "Clínica",
  "therapist.referrals.kind.therapist": "Terapeuta",
  // Therapist profile (t4)
  "therapist.practical.label": "O lado prático",
  "therapist.practical.heading":
    "Dinheiro, tempo e *como dar o primeiro passo*",
  "therapist.practical.amount": "{amount}€",
  "therapist.practical.range": "{low} a {high}€",
  "therapist.practical.sessions.title": "Sessões",
  "therapist.practical.sessions.modeBoth": "presencial ou online",
  "therapist.practical.sessions.modeOnline": "só online",
  "therapist.practical.sessions.modeInPerson": "presencial",
  "therapist.practical.sessions.frequency": "Frequência",
  "therapist.practical.sessions.inPerson": "Presencial",
  "therapist.practical.sessions.online": "Online",
  "therapist.practical.sessions.onlineVideo": "Videochamada",
  "therapist.practical.sessions.onlineNo": "Não disponível",
  "therapist.practical.sessions.onlineUnknown": "Não indicado",
  "therapist.practical.fees.title": "Preços",
  "therapist.practical.fees.perSession": "por sessão",
  "therapist.practical.fees.sliding": "Escala variável",
  "therapist.practical.fees.placesOpen_one":
    "{open} de {places} lugares na escala variável está livre",
  "therapist.practical.fees.placesOpen_other":
    "{open} de {places} lugares na escala variável estão livres",
  "therapist.practical.fees.placesFull":
    "Os lugares na escala variável estão todos ocupados neste momento",
  "therapist.practical.fees.rulesLabel": "Como funciona a escala variável:",
  "therapist.practical.fees.missing": "Ainda não partilhado.",
  "therapist.practical.smallPrint.title": "Seguros, recibos e letras pequenas",
  "therapist.practical.smallPrint.receiptTime": "Recibos",
  "therapist.practical.smallPrint.payment": "Pagamento",
  "therapist.practical.smallPrint.cancellation": "Cancelamentos",
  "therapist.practical.smallPrint.unknown":
    "Desconhecido. Pergunta quando entrares em contacto.",
  "therapist.practical.availability.title": "Disponibilidade",
  "therapist.practical.availability.untilFirst": "até uma primeira sessão",
  "therapist.practical.availability.slotsLabel": "Próximos horários livres",
  "therapist.practical.availability.slotsNote":
    "{name} atualiza estes horários à mão. Menciona um na tua mensagem.",
  "therapist.practical.availability.waitlistLabel":
    "Lista de espera neste momento",
  "therapist.practical.availability.waiting": "à espera",
  "therapist.practical.availability.position":
    "Serias mais ou menos a pessoa número {position} na fila",
  "therapist.practical.availability.positionMoves":
    "Serias mais ou menos a pessoa número {position} na fila · avança {moves}",
  "therapist.practical.availability.waitNote":
    "Uma estimativa de {name}. Podes continuar noutras listas de espera.",
  "therapist.practical.availability.missing": "Ainda não partilhada.",
  "therapist.practical.calculator.title": "Quanto pagarias na prática",
  "therapist.practical.calculator.sessionsLabel": "Sessões por mês",
  "therapist.practical.calculator.insurerLabel": "Reembolso de",
  "therapist.practical.calculator.noInsurance": "Sem seguro",
  "therapist.practical.calculator.perMonth": "Por mês",
  "therapist.practical.calculator.gross": "{sessions} × {fee}€ = {gross}€",
  "therapist.practical.calculator.reimbursed":
    "− {sessions} × ~{amount}€ de reembolso ({insurer})",
  "therapist.practical.calculator.noReimbursement": "Sem reembolso",
  "therapist.practical.calculator.sliding":
    "Com a escala variável ficaria entre {low}€ e {net}€",
  "therapist.practical.calculator.hint":
    'Os valores de reembolso são típicos e dependem do teu plano. Confirma na tabela do teu seguro ou subsistema o valor para "psicologia clínica".',
  "therapist.practical.travel.title": "Como chegar",
  "therapist.practical.travel.metro": "Metro:",
  "therapist.practical.travel.bus": "Autocarro:",
  "therapist.practical.travel.bike": "Bicicleta:",
  "therapist.practical.travel.entrance": "Entrada:",
  "therapist.practical.access.title": "Acessibilidade",
  "therapist.practical.access.offered": "Disponível:",
  "therapist.practical.access.missing": "Não disponível:",
  // Therapist profile (t5)
  "therapist.side.contact.label": "Entrar em contacto",
  "therapist.side.contact.title.open": "Entra em contacto",
  "therapist.side.contact.title.wait": "Lista de espera, {waitNote}",
  "therapist.side.contact.title.waitBare": "Lista de espera",
  "therapist.side.contact.title.closed":
    "Sem vagas para novas pessoas de momento",
  "therapist.side.contact.body.open":
    "Uma chamada curta para ver se faz sentido, sem compromisso. A maioria das pessoas marca uma primeira sessão a partir daí.",
  "therapist.side.contact.body.wait":
    "Envia uma mensagem a {name} para entrares na lista de espera. Entretanto, podes ficar noutras listas de espera.",
  "therapist.side.contact.body.closed":
    "{name} continua a poder responder a uma pergunta, e as indicações nesta página aceitam pessoas novas.",
  "therapist.side.contact.body.closedBare":
    "{name} continua a poder responder a uma pergunta.",
  "therapist.side.contact.message": "Enviar mensagem a {name}",
  "therapist.side.contact.introCall":
    "Marcar a chamada gratuita de apresentação",
  "therapist.side.contact.emailAria": "Enviar email a {name} para {email}",
  "therapist.side.contact.websiteAria":
    "Site de {name}, {website} (abre num novo separador)",
  "therapist.side.contact.crisis": "Numa crise, <a>procura ajuda aqui</a>.",
  "therapist.side.goodToKnow.label": "Convém saber",
  "therapist.side.similar.label": "Também vale a pena ver",
  "therapist.side.similar.open": "Com vagas",
  "therapist.side.similar.full": "Sem vagas",
  "therapist.side.similar.note":
    "Outras pessoas terapeutas na QueerPulse. Ninguém paga para aparecer aqui.",
  "therapist.side.links.report": "Comunicar uma preocupação",
  "therapist.side.links.reportHint": "Privado",
  "therapist.side.links.share": "Partilhar esta página",
  // Therapist profile (t6)
  "skinBlock.therapist.therapist.title": "Dados principais",
  "skinBlock.therapist.therapist.status": "Estado",
  "skinBlock.therapist.therapist.status_open": "A aceitar novos clientes",
  "skinBlock.therapist.therapist.status_wait": "Lista de espera",
  "skinBlock.therapist.therapist.status_closed":
    "Sem vagas para novos clientes",
  "skinBlock.therapist.therapist.waitNote": "Nota da lista de espera",
  "skinBlock.therapist.therapist.waitNotePlaceholder": "Cerca de 6 semanas",
  "skinBlock.therapist.therapist.waitNoteHelper":
    "Aparece enquanto o teu estado for Lista de espera.",
  "skinBlock.therapist.therapist.jobTitle": "Título profissional",
  "skinBlock.therapist.therapist.jobTitlePlaceholder":
    "Psicóloga clínica e psicoterapeuta",
  "skinBlock.therapist.therapist.registration": "Número de cédula profissional",
  "skinBlock.therapist.therapist.registrationPlaceholder": "OPP 21044",
  "skinBlock.therapist.therapist.quote": "Citação",
  "skinBlock.therapist.therapist.quotePlaceholder":
    "Também já estive do outro lado do divã, e sei o que custa entrar.",
  "skinBlock.therapist.therapist.quoteHelper":
    "Envolve uma palavra em *asteriscos* para a destacar em itálico coral.",
  "skinBlock.therapist.therapist.languages": "Idiomas",
  "skinBlock.therapist.therapist.languagesPlaceholder": "Escolhe as línguas",
  "skinBlock.therapist.therapist.where": "Onde",
  "skinBlock.therapist.therapist.wherePlaceholder":
    "Arroios, Lisboa · e online",
  "skinBlock.therapist.therapist.online": "Sessões online",
  "skinBlock.therapist.therapist.online_yes": "Sim",
  "skinBlock.therapist.therapist.online_no": "Não",
  "skinBlock.therapist.therapist.online_unsaid": "Não indicado",
  "skinBlock.therapist.therapist.timezone": "Nota sobre o fuso horário",
  "skinBlock.therapist.therapist.timezonePlaceholder":
    "Hora de Portugal (WET/WEST)",
  "skinBlock.therapist.therapist.email": "Email",
  "skinBlock.therapist.therapist.website": "Site",
  "skinBlock.therapist.therapist.goodToKnow": "Convém saber",
  "skinBlock.therapist.therapist.goodToKnowHelper":
    "Algo que um cliente deva saber antes de marcar, como um conflito de interesses.",
  "skinBlock.therapist.lived.title": "Experiência vivida",
  "skinBlock.therapist.lived.helper":
    "Escolhe da lista ou acrescenta nas tuas palavras. Partilha só o que queres na página.",
  "skinBlock.therapist.contexts.title": "Também fala a linguagem de",
  "skinBlock.therapist.modalities.title": "Abordagens terapêuticas",
  "skinBlock.therapist.workingStyle.title": "Estilo de trabalho",
  "skinBlock.therapist.notFor.title": "Provavelmente não é para ti se",
  "skinBlock.therapist.boundaries.title": "Limites",
  "skinBlock.therapist.whoFor.title": "Com quem trabalhas",
  "skinBlock.therapist.therapyFees.title": "Valores",
  "skinBlock.therapist.therapyFees.standard": "Valor normal (euros)",
  "skinBlock.therapist.therapyFees.standardPlaceholder": "65",
  "skinBlock.therapist.therapyFees.slidingMin": "Escala variável desde (euros)",
  "skinBlock.therapist.therapyFees.slidingMinPlaceholder": "40",
  "skinBlock.therapist.therapyFees.slidingMax": "Escala variável até (euros)",
  "skinBlock.therapist.therapyFees.slidingMaxPlaceholder": "65",
  "skinBlock.therapist.therapyFees.slidingPlaces": "Vagas na escala variável",
  "skinBlock.therapist.therapyFees.slidingPlacesPlaceholder": "4",
  "skinBlock.therapist.therapyFees.slidingOpen": "Vagas abertas agora",
  "skinBlock.therapist.therapyFees.slidingOpenPlaceholder": "2",
  "skinBlock.therapist.therapyFees.slidingRules":
    "Como funciona a escala variável",
  "skinBlock.therapist.therapyFees.slidingRulesPlaceholder":
    "Pedes e, se houver vaga, digo que sim.",
  "skinBlock.therapist.therapyFees.firstContact": "Primeiro contacto",
  "skinBlock.therapist.therapyFees.firstContactPlaceholder":
    "A primeira chamada de 20 minutos é gratuita",
  "skinBlock.therapist.therapyFees.frequency": "Frequência",
  "skinBlock.therapist.therapyFees.frequencyPlaceholder":
    "Semanal ou quinzenal, como preferires",
  "skinBlock.therapist.therapyFees.receipts": "Recibos",
  "skinBlock.therapist.therapyFees.receiptsPlaceholder":
    "Recibos para reembolso da ADSE, Médis e Multicare",
  "skinBlock.therapist.therapyFees.receiptTime": "Quando chegam os recibos",
  "skinBlock.therapist.therapyFees.receiptTimePlaceholder":
    "Recibo por email em 48 horas",
  "skinBlock.therapist.therapyFees.payment": "Pagamento",
  "skinBlock.therapist.therapyFees.paymentPlaceholder":
    "MB Way, transferência ou cartão",
  "skinBlock.therapist.therapyFees.cancellation":
    "Mais alguma coisa sobre cancelamentos",
  "skinBlock.therapist.therapyFees.cancellationPlaceholder":
    "Se faltares por doença, a sessão nunca é cobrada.",
  "skinBlock.therapist.therapyFees.legacyChoiceHelper":
    "A primeira opção é a tua resposta anterior, tal como a escreveste. Escolhe outra para a substituir.",
  "skinBlock.therapist.therapyFees.legacyTextHelper":
    "A tua resposta anterior: “{text}”. Marca os métodos que aceitas para a substituir.",
  "skinBlock.therapist.therapyFees.paymentMethods": "Métodos de pagamento",
  "skinBlock.therapist.therapyFees.paymentMethodsHelper":
    "Marca todos os métodos que aceitas.",
  "skinBlock.therapist.therapyFees.cancellationNotice":
    "Antecedência para cancelar",
  "skinBlock.therapist.therapyFees.frequency_weekly": "Semanal",
  "skinBlock.therapist.therapyFees.frequency_fortnightly": "Quinzenal",
  "skinBlock.therapist.therapyFees.frequency_weeklyOrFortnightly":
    "Semanal ou quinzenal",
  "skinBlock.therapist.therapyFees.frequency_monthly": "Mensal",
  "skinBlock.therapist.therapyFees.frequency_flexible": "Flexível, a combinar",
  "skinBlock.therapist.therapyFees.paymentMethods_mbway": "MB WAY",
  "skinBlock.therapist.therapyFees.paymentMethods_transfer":
    "Transferência bancária",
  "skinBlock.therapist.therapyFees.paymentMethods_multibanco":
    "Referência Multibanco",
  "skinBlock.therapist.therapyFees.paymentMethods_card": "Cartão",
  "skinBlock.therapist.therapyFees.paymentMethods_cash": "Dinheiro",
  "skinBlock.therapist.therapyFees.paymentMethods_paypal": "PayPal",
  "skinBlock.therapist.therapyFees.paymentMethods_wise": "Wise",
  "skinBlock.therapist.therapyFees.paymentMethods_revolut": "Revolut",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_mbway": "MB WAY",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_transfer":
    "transferência bancária",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_multibanco":
    "referência Multibanco",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_card": "cartão",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_cash": "dinheiro",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_paypal": "PayPal",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_wise": "Wise",
  "skinBlock.therapist.therapyFees.paymentMethodsInList_revolut": "Revolut",
  "skinBlock.therapist.therapyFees.receiptTime_atSession": "Na sessão",
  "skinBlock.therapist.therapyFees.receiptTime_sameDay": "No próprio dia",
  "skinBlock.therapist.therapyFees.receiptTime_within48h":
    "No prazo de 48 horas",
  "skinBlock.therapist.therapyFees.receiptTime_endOfMonth": "No fim do mês",
  "skinBlock.therapist.therapyFees.receiptTime_onRequest": "A pedido",
  "skinBlock.therapist.therapyFees.cancellationNotice_24h":
    "24 horas de antecedência",
  "skinBlock.therapist.therapyFees.cancellationNotice_48h":
    "48 horas de antecedência",
  "skinBlock.therapist.therapyFees.cancellationNotice_72h":
    "72 horas de antecedência",
  "skinBlock.therapist.therapyFees.cancellationNotice_none":
    "A qualquer momento, sem custos",
  "skinBlock.choiceClearHint":
    "Escolhe outra vez a opção marcada para a limpar.",
  "skinBlock.therapist.feeSchedule.title": "Duração das sessões",
  "skinBlock.therapist.feeSchedule.labelPlaceholder": "50 min",
  "skinBlock.therapist.feeSchedule.valuePlaceholder": "65€",
  "skinBlock.therapist.reimbursement.title": "Reembolso",
  "skinBlock.therapist.reimbursement.helper":
    "Escolhe a tua seguradora da lista ou escreve outra, e mais ou menos quantos euros são devolvidos por sessão.",
  "skinBlock.therapist.reimbursement.label": "Seguradora",
  "skinBlock.therapist.reimbursement.labelPlaceholder": "ADSE",
  "skinBlock.therapist.reimbursement.value": "Euros devolvidos por sessão",
  "skinBlock.therapist.reimbursement.valuePlaceholder": "25",
  "skinBlock.therapist.availabilitySummary.title": "Resumo da disponibilidade",
  "skinBlock.therapist.availabilitySummary.headline":
    "Tempo até uma primeira sessão",
  "skinBlock.therapist.availabilitySummary.headlinePlaceholder":
    "Dentro de 2 semanas",
  "skinBlock.therapist.availabilitySummary.waiting":
    "Pessoas na tua lista de espera (deixa vazio se não tiveres lista)",
  "skinBlock.therapist.availabilitySummary.waitingPlaceholder": "11",
  "skinBlock.therapist.availabilitySummary.waitMoves":
    "A que ritmo anda a lista de espera",
  "skinBlock.therapist.availabilitySummary.waitMovesPlaceholder":
    "Cerca de 2 pessoas por quinzena",
  "skinBlock.therapist.hours.title": "Horário",
  "skinBlock.therapist.hours.label": "Dias",
  "skinBlock.therapist.hours.labelPlaceholder": "Dias úteis",
  "skinBlock.therapist.hours.value": "Horas",
  "skinBlock.therapist.hours.valuePlaceholder": "17:00-21:00",
  "skinBlock.therapist.openSlots.title": "Vagas abertas",
  "skinBlock.therapist.openSlots.helper":
    "Uma vaga por linha, escrita como queres que apareça, por exemplo Ter 30 set, 18:00.",
  "skinBlock.therapist.travel.title": "Como chegar",
  "skinBlock.therapist.travel.metro": "Metro",
  "skinBlock.therapist.travel.metroPlaceholder":
    "Anjos (linha verde), 4 min, sem degraus",
  "skinBlock.therapist.travel.bus": "Autocarro",
  "skinBlock.therapist.travel.busPlaceholder":
    "O 708, 730 e 735 param no Largo do Intendente",
  "skinBlock.therapist.travel.bike": "Bicicleta",
  "skinBlock.therapist.travel.bikePlaceholder":
    "Suportes à porta da farmácia ao lado",
  "skinBlock.therapist.travel.entrance": "Como encontrar a porta",
  "skinBlock.therapist.travel.entrancePlaceholder":
    "Porta azul numa rua lateral tranquila",
  "skinBlock.therapist.access.title": "Acessibilidade disponível",
  "skinBlock.therapist.accessMissing.title": "Acessibilidade indisponível",
  "skinBlock.therapist.faq.title": "Perguntas frequentes",
  "skinBlock.therapist.faq.question": "Pergunta",
  "skinBlock.therapist.faq.answer": "Resposta",
  "skinBlock.therapist.worksAlongside.title": "Trabalha em conjunto com",
  "skinBlock.therapist.worksAlongside.kind": "Tipo",
  "skinBlock.therapist.worksAlongside.kindPlaceholder": "Escolhe um tipo",
  "skinBlock.therapist.worksAlongside.kind_psychiatrist": "Psiquiatra",
  "skinBlock.therapist.worksAlongside.kind_group": "Grupo",
  "skinBlock.therapist.worksAlongside.kind_community": "Comunidade",
  "skinBlock.therapist.worksAlongside.kind_clinic": "Clínica",
  "skinBlock.therapist.worksAlongside.kind_therapist": "Terapeuta",
  "skinBlock.therapist.worksAlongside.name": "Nome",
  "skinBlock.therapist.worksAlongside.note": "Nota",

  // Therapist profile (t2)
  "therapist.body.skipToContact": "Saltar para as opções de contacto",
  "therapist.body.back": "Todos os terapeutas",
  "therapist.body.sideLabel": "Contacto e mais sobre {name}",
  "therapist.hero.status.open": "A aceitar novos clientes",
  "therapist.hero.status.wait": "Lista de espera · {note}",
  "therapist.hero.status.waitPlain": "Lista de espera",
  "therapist.hero.status.closed": "Sem vagas para novos clientes",
  "therapist.hero.lived": "Experiência vivida, nas palavras de {name}",
  "therapist.hero.facts.languages": "Idiomas",
  "therapist.hero.facts.where": "Onde",
  "therapist.hero.facts.fees": "Preços",
  "therapist.hero.facts.insurance": "Seguros",
  "therapist.hero.facts.feesSliding":
    "{standard}€ · escala variável {min} a {max}€",
  "therapist.hero.facts.feesStandard": "{standard}€",
  "therapist.hero.facts.notShared": "Ainda não partilhado",
  "therapist.hero.facts.unknown": "Desconhecido",
  "therapist.hero.message": "Enviar mensagem a {name}",
  "therapist.hero.bookCall": "Marcar a chamada gratuita",
  "therapist.hero.email": "Email",
  "therapist.hero.hint":
    "As mensagens passam primeiro pela QueerPulse. {name} só vê o nome do teu perfil até decidires contar mais.",
  "therapist.owner.label": "A tua página, {name}",
  "therapist.owner.heading":
    "É isto que os membros veem. *Só tu* vês esta barra.",
  "therapist.owner.capacityLabel": "A aceitar novos clientes",
  "therapist.owner.capacitySaved.open":
    "Os membros veem agora: A aceitar novos clientes",
  "therapist.owner.capacitySaved.wait":
    "Os membros veem agora: Lista de espera",
  "therapist.owner.capacitySaved.closed":
    "Os membros veem agora: Sem vagas para novos clientes",
  "therapist.owner.capacityError":
    "Não foi possível guardar. Tenta outra vez daqui a pouco.",
  "therapist.owner.completeness": "Perfil preenchido",
  "therapist.owner.percent": "{percent}%",
  "therapist.owner.complete": "Está tudo preenchido.",
  "therapist.owner.edit": "Editar a tua página",
  "therapist.owner.draftLabel": "Rascunho",
  "therapist.owner.draftBody":
    "Mais ninguém consegue abrir este endereço ainda.",
  "therapist.owner.visitorLabel": "Ver como visitante",
  "therapist.owner.visitorBody":
    "Lê a tua página como um membro a encontra, sem esta barra.",

  // Therapist profile (f2a)
  "therapist.mobile.message": "Mensagem",
  "therapist.mobile.label": "Contactar {name}",
  // Therapist profile (f3)
  "therapist.vouches.breakdownOne": "{clause}.",
  // Therapist profile (f4)
  "therapist.practical.availability.closed":
    "Sem vagas para novas pessoas neste momento",
  // Therapist profile (f5)
  "therapist.side.contact.body.openNoCall":
    "Envia uma mensagem a {name} com uma pergunta, ou para encontrar um horário para a primeira sessão.",
  "therapist.side.similar.wait": "Lista de espera",
  "therapist.side.similar.updated": "Atualizado {when}",
  "therapist.side.similar.unconfirmed": "Por confirmar",

  // Therapist profile (g2b)
  "therapist.hero.facts.feesFrom": "a partir de {amount}€",
  // Therapist profile (g4)
  "therapist.practical.fees.from": "a partir de {amount}€",
  "therapist.practical.fees.scheduleHint":
    "Cada duração de sessão tem o seu preço, indicado em Sessões.",
  "therapist.practical.availability.waitOnly":
    "Com lista de espera neste momento",

  // Therapist profile (h1)
  "therapist.hero.facts.feesFromSliding":
    "a partir de {lowest}€ · escala variável {min} a {max}€",
  "therapist.hero.facts.feesSlidingOnly": "Escala variável {min} a {max}€",
  "therapist.hero.registration": "{number} (autodeclarado)",
  "therapist.hero.registrationNote":
    "A QueerPulse não verifica números de cédula profissional. Podes confirmá-lo junto da entidade que o emitiu.",
  // Therapist editor chapters (pass 1)
  "skinBlock.therapist.chapter.basics.title": "O essencial",
  "skinBlock.therapist.chapter.basics.lede":
    "O que as pessoas veem primeiro, no topo da tua página.",
  "skinBlock.therapist.chapter.approach.title": "Como trabalhas",
  "skinBlock.therapist.chapter.approach.lede":
    "Ajuda as pessoas a perceber se és a pessoa certa para elas.",
  "skinBlock.therapist.chapter.fees.title": "Valores e seguros",
  "skinBlock.therapist.chapter.fees.lede":
    "Quanto custa uma sessão e quanto o seguro devolve.",
  "skinBlock.therapist.chapter.availability.title": "Disponibilidade",
  "skinBlock.therapist.chapter.availability.lede":
    "Quando é que alguém pode começar contigo.",
  "skinBlock.therapist.chapter.where.title": "Onde e acessibilidade",
  "skinBlock.therapist.chapter.where.lede":
    "Como te encontram e o que o espaço oferece.",
  "skinBlock.therapist.chapter.contact.title": "Contacto e recomendações",
  "skinBlock.therapist.chapter.contact.lede":
    "Como chegar a ti, e a quem recorrer quando não tens vaga.",
  "skinBlock.therapist.group.introduce": "Como te apresentas",
  "skinBlock.therapist.group.approach": "Abordagem",
  "skinBlock.therapist.group.methods": "Métodos e estilo",
  "skinBlock.therapist.group.helpsWith": "Em que ajudas",
  "skinBlock.therapist.group.helpsWithHelper":
    "Cada tema aparece como um pequeno título na tua página, com as linhas listadas por baixo. Linhas curtas leem-se melhor.",
  "skinBlock.therapist.group.credentials": "Formação e registo",
  "skinBlock.therapist.group.credentialsHelper":
    "Cursos, registos e formações. A página mostra-os por esta ordem.",
  "skinBlock.therapist.group.gallery": "Espreita lá dentro",
  "skinBlock.therapist.group.galleryHelper":
    "Até seis fotos do teu consultório e do edifício.",
  "skinBlock.therapist.group.whoFor": "Para quem é",
  "skinBlock.therapist.group.expectations": "Expectativas claras",
  "skinBlock.therapist.group.fee": "O teu valor",
  "skinBlock.therapist.group.sliding": "Escala variável",
  "skinBlock.therapist.group.insurance": "Seguros e recibos",
  "skinBlock.therapist.group.policies": "Pagamento e regras",
  "skinBlock.therapist.group.rightNow": "Neste momento",
  "skinBlock.therapist.group.firstSession": "A primeira sessão",
  "skinBlock.therapist.group.whereYouWork": "Onde trabalhas",
  "skinBlock.therapist.group.room": "O consultório",
  "skinBlock.therapist.group.accessibility": "Acessibilidade",
  "skinBlock.therapist.group.contact": "Contacto",
  "skinBlock.therapist.joiner.of": "de",
  "skinBlock.therapist.joiner.to": "a",
  "skinBlock.therapist.check.ascending":
    "O valor mais baixo está acima do mais alto",
  "skinBlock.therapist.check.partOfWhole":
    "Mais vagas abertas do que as que ofereces",
  "skinBlock.therapist.approach.placeholder":
    "Trabalho de forma relacional e ao teu ritmo. As primeiras sessões são sobre o que te traz cá e o que esperas que mude.",
  "skinBlock.therapist.feeSchedule.add": "Adicionar uma duração",
  "skinBlock.therapist.firstSession.add": "Adicionar um passo",
  "skinBlock.therapist.faq.add": "Adicionar uma pergunta",
  "skinBlock.therapist.lived.placeholder": "Escolhe da lista",
  "skinBlock.therapist.modalities.placeholder": "Escolhe as tuas abordagens",
  "skinBlock.therapist.workingStyle.placeholder": "Escolhe como trabalhas",
  "skinBlock.therapist.whoFor.placeholder": "Escolhe com quem trabalhas",
  "skinBlock.therapist.contexts.placeholder": "Escolhe o que conheces bem",
  "skinBlock.therapist.modalities.customPlaceholder": "Outra abordagem",
  "skinBlock.therapist.workingStyle.customPlaceholder":
    "Outra forma de trabalhar",
  "skinBlock.therapist.whoFor.customPlaceholder":
    "Outro grupo com quem trabalhas",
  "skinBlock.therapist.contexts.customPlaceholder": "Outro contexto",
  "skinBlock.therapist.notFor.placeholder": "Procuras uma solução rápida",
  "skinBlock.therapist.boundaries.placeholder": "Não atendo menores de 18",
  "skinBlock.therapist.openSlots.placeholder": "Ter 30 set, 18:00",
  "skinBlock.therapist.access.placeholder": "Entrada sem degraus",
  "skinBlock.therapist.accessMissing.placeholder": "Língua gestual (LGP)",
  // Therapist lived experience and languages multi-selects
  "skinBlock.therapist.lived.customPlaceholder": "Algo que não está na lista",
  "skinBlock.therapist.therapist.languagesCustomPlaceholder": "Outra língua",
  "skinControl.multiSelect.addOwn": "Acrescenta nas tuas palavras",
  "skinControl.multiSelect.add": "Acrescentar",
  "skinControl.multiSelect.added": "Acrescentaste {label}",
  "skinControl.multiSelect.removed": "Removeste {label}",
  "skinControl.multiSelect.alreadyChosen": "Já escolheste {label}",
  "skinControl.multiSelect.done": "Concluído",
  "therapist.livedOption.trans": "Trans",
  "therapist.livedOption.nonBinary": "Não binárie",
  "therapist.livedOption.lesbian": "Lésbica",
  "therapist.livedOption.gay": "Gay",
  "therapist.livedOption.bisexual": "Bissexual",
  "therapist.livedOption.queer": "Queer",
  "therapist.livedOption.aceAro": "Assexual ou arromântique",
  "therapist.livedOption.intersex": "Intersexo",
  "therapist.livedOption.migrant": "Migrante ou refugiade",
  "therapist.livedOption.racialised": "Racializade",
  "therapist.livedOption.neurodivergent": "Neurodivergente",
  "therapist.livedOption.disabled": "Pessoa com deficiência",
  "therapist.livedOption.chronicIllness": "Doença crónica",
  "therapist.livedOption.sexWork": "Trabalho sexual",
  "therapist.livedOption.nonMonogamy": "Poliamor ou não monogamia",
  "therapist.livedOption.recovery": "Recuperação de adição",
  "therapist.livedOption.comingOutLater": "Sair do armário mais tarde na vida",
  "therapist.livedOption.parenting": "Parentalidade LGBTQIA+",
  "therapist.languageOption.pt": "Português",
  "therapist.languageOption.en": "Inglês",
  "therapist.languageOption.es": "Espanhol",
  "therapist.languageOption.fr": "Francês",
  "therapist.languageOption.de": "Alemão",
  "therapist.languageOption.it": "Italiano",
  "therapist.languageOption.nl": "Neerlandês",
  "therapist.languageOption.ca": "Catalão",
  "therapist.languageOption.ro": "Romeno",
  "therapist.languageOption.pl": "Polaco",
  "therapist.languageOption.uk": "Ucraniano",
  "therapist.languageOption.ru": "Russo",
  "therapist.languageOption.ar": "Árabe",
  "therapist.languageOption.fa": "Persa",
  "therapist.languageOption.tr": "Turco",
  "therapist.languageOption.el": "Grego",
  "therapist.languageOption.hi": "Hindi",
  "therapist.languageOption.ne": "Nepalês",
  "therapist.languageOption.bn": "Bengali",
  "therapist.languageOption.zh": "Chinês mandarim",
  "therapist.languageOption.ja": "Japonês",
  "therapist.languageOption.ko": "Coreano",
  "therapist.languageOption.kea": "Crioulo cabo-verdiano",
  "therapist.languageOption.sv": "Sueco",
  "therapist.languageOption.lgp": "Língua Gestual Portuguesa (LGP)",
  // Therapist modality, working style, who-for and context multi-selects
  "therapist.modalityOption.personCentred": "Centrada na pessoa",
  "therapist.modalityOption.cbt": "TCC",
  "therapist.modalityOption.act": "ACT",
  "therapist.modalityOption.dbt": "DBT",
  "therapist.modalityOption.emdr": "EMDR",
  "therapist.modalityOption.psychodynamic": "Psicodinâmica",
  "therapist.modalityOption.psychoanalytic": "Psicanalítica",
  "therapist.modalityOption.systemic": "Sistémica e familiar",
  "therapist.modalityOption.gestalt": "Gestalt",
  "therapist.modalityOption.existential": "Existencial",
  "therapist.modalityOption.narrative": "Narrativa",
  "therapist.modalityOption.compassionFocused": "Focada na compaixão",
  "therapist.modalityOption.schema": "Terapia dos esquemas",
  "therapist.modalityOption.emotionallyFocused": "Focada nas emoções (EFT)",
  "therapist.modalityOption.ifs": "Sistemas Familiares Internos (IFS)",
  "therapist.modalityOption.somatic": "Somática",
  "therapist.modalityOption.mindfulness": "Baseada em mindfulness",
  "therapist.modalityOption.integrative": "Integrativa",
  "therapist.modalityOption.artTherapy": "Arteterapia",
  "therapist.modalityOption.sexTherapy": "Terapia sexual",
  "therapist.modalityOption.affirmative": "Prática afirmativa",
  "therapist.modalityOption.traumaInformed": "Informada pelo trauma",
  "therapist.workingStyleOption.structured": "Mais estruturada",
  "therapist.workingStyleOption.exploratory": "Mais exploratória",
  "therapist.workingStyleOption.talkBased": "Sobretudo pela conversa",
  "therapist.workingStyleOption.bodyBased": "Inclui trabalho com o corpo",
  "therapist.workingStyleOption.creative": "Usa ferramentas criativas",
  "therapist.workingStyleOption.gentleDirect":
    "Gentileza e franqueza em igual medida",
  "therapist.workingStyleOption.collaborative": "Ritmo definido em conjunto",
  "therapist.workingStyleOption.betweenSessions": "Exercícios entre sessões",
  "therapist.workingStyleOption.shortTerm": "Mais de curta duração",
  "therapist.workingStyleOption.longTerm": "Mais de longa duração",
  "therapist.whoForOption.adults": "Pessoas adultas (18+)",
  "therapist.whoForOption.youngAdults": "Jovens adultos",
  "therapist.whoForOption.teens": "Adolescentes",
  "therapist.whoForOption.olderAdults": "Pessoas mais velhas",
  "therapist.whoForOption.individuals": "Individual",
  "therapist.whoForOption.couples": "Casais",
  "therapist.whoForOption.relationships": "Relações de qualquer formato",
  "therapist.whoForOption.families": "Famílias",
  "therapist.whoForOption.parents": "Mães, pais e cuidadores",
  "therapist.whoForOption.groups": "Grupos",
  "therapist.contextOption.kink": "Kink e BDSM",
  "therapist.contextOption.sexWork": "Trabalho sexual",
  "therapist.contextOption.nonMonogamy": "Não-monogamia consensual",
  "therapist.contextOption.polyFamilies": "Famílias poliamorosas",
  "therapist.contextOption.chemsex": "Chemsex",
  "therapist.contextOption.hiv": "Viver com VIH",
  "therapist.contextOption.transition": "Transição de género",
  "therapist.contextOption.comingOut": "Sair do armário",
  "therapist.contextOption.aceAro": "Assexualidade e arromanticidade",
  "therapist.contextOption.intersex": "Experiência intersexo",
  "therapist.contextOption.exReligious": "Sair da religião",
  "therapist.contextOption.migration": "Migração e asilo",
  "therapist.contextOption.neurodivergence": "Neurodivergência",
  "therapist.contextOption.disability": "Deficiência",
  "therapist.contextOption.chronicIllness": "Doença crónica",
  "therapist.contextOption.recovery": "Dependências e recuperação",
  "therapist.contextOption.bodyImage": "Imagem corporal e alimentação",
  "therapist.contextOption.queerParenthood":
    "Parentalidade queer e fertilidade",
  "skinControl.money.ariaLabel": "{label} (euros)",
  "skinControl.money.currency": "Valor em euros",
  // Therapist editor controls (pass 2)
  "skinList.reorderHint":
    "Arrasta para reordenar, ou clica para ver opções. Alt ou Option + seta também move.",
  "skinList.paragraphsHint":
    "Deixa uma linha em branco para começar um novo parágrafo. **Negrito**, *itálico*, listas e links funcionam.",
  "skinChips.addAnother": "Adicionar outro",
  "skinChips.addHint":
    "Enter para adicionar. Arrasta ou carrega em Alt ou Option + seta para reordenar.",
  "skinChips.chipHint":
    "Enter para editar. Delete para remover. Alt ou Option + seta para mover.",
  "skinChips.editHint": "Enter para guardar. Escape para cancelar.",
  "skinChips.editLabel": "Editar {text}",
  "skinChips.remove": "Remover {text}",
  "skinChips.added": "Adicionado: {text}",
  "skinChips.addedMany_one": "{count} item adicionado",
  "skinChips.addedMany_other": "{count} itens adicionados",
  "skinChips.removed": "Removido: {text}",
  "skinChips.moved": "{text} passou para a posição {position} de {total}",
  "skinChips.duplicate": "{text} já está na lista",
  "editorPane.skinBlocks.ledeTherapist":
    "Tudo o que está na tua página de terapeuta, pela ordem em que os visitantes a leem. Avança um capítulo de cada vez.",
  "skinChapter.navLabel": "Capítulos",
  "skinChapter.position": "Capítulo {index} de {total}",
  "skinChapter.chipLabel": "{title}, {status}",
  "skinChapter.fillComplete": "tudo preenchido",
  "skinChapter.back": "Voltar",
  "skinChapter.next": "Seguinte: {title}",
  // Therapist editor labels and checks (pass 3)
  "skinControl.validate.email":
    "Isto não parece um endereço de email. A tua página deixa-o de fora até parecer.",
  "skinControl.validate.url":
    "Isto não parece um endereço web. A tua página deixa-o de fora até parecer.",
  "skinBlock.therapist.feeSchedule.label": "Duração",
  "skinBlock.therapist.feeSchedule.value": "Preço",
  "skinBlock.therapist.therapyFees.standardPerSession":
    "Valor normal por sessão",
  "skinBlock.therapist.therapyFees.standardHelper":
    "A tua página precisa disto para a calculadora de custos e o reembolso.",
  "skinBlock.therapist.therapyFees.insuranceNote": "Nota sobre seguros",
  "skinBlock.therapist.therapyFees.insuranceNoteHelper":
    "Aparece como Seguros no topo da tua página.",
  "skinBlock.therapist.therapyFees.firstContactHelper":
    "É também o título do teu cartão de contacto enquanto aceitas novos clientes.",
  "skinBlock.therapist.boundaries.label": "O que não fazes",
  "skinBlock.therapist.group.referrals": "Se não tiveres vaga, quem recomendas",
  "skinBlock.therapist.travel.entranceLabel": "Entrada",
  "skinBlock.therapist.venue.name": "Presencial",
  "skinBlock.therapist.venue.namePlaceholder": "Clínica do Intendente",
  "skinBlock.therapist.venue.linesPlaceholder": "Rua de Angola 12, 2.º andar",
  "skinBlock.therapist.therapist.timezoneHelper":
    "Aparece quando não tens um espaço presencial.",
  "skinBlock.therapist.faq.questionPlaceholder": "Trabalhas com casais?",
  "skinBlock.therapist.referrals.namePlaceholder": "Dra. Ana Sousa",

  // Therapist profile (m1)
  "therapist.edit.link": "Editar",
  "therapist.edit.portrait": "Editar retrato",
  "therapist.edit.whoFor": "Editar com quem trabalhas",
  "therapist.edit.bookButton": "Editar botão de marcação",
  "therapist.edit.contactLinks": "Editar email e site",
  "therapist.edit.aria.portrait": "Editar retrato",
  "therapist.edit.aria.name": "Editar nome e frase de apresentação",
  "therapist.edit.aria.bio": "Editar biografia",
  "therapist.edit.aria.bookButton": "Editar botão de marcação",
  "therapist.edit.aria.status": "Editar estado",
  "therapist.edit.aria.role": "Editar título e registo profissional",
  "therapist.edit.aria.quote": "Editar citação",
  "therapist.edit.aria.lived": "Editar experiência vivida",
  "therapist.edit.aria.languages": "Editar línguas",
  "therapist.edit.aria.where": "Editar onde trabalhas",
  "therapist.edit.aria.contactLinks": "Editar email e site",
  "therapist.edit.aria.goodToKnow": "Editar convém saber",
  "therapist.edit.aria.fees": "Editar valores",
  "therapist.edit.aria.receipts": "Editar recibos e seguros",
  "therapist.edit.aria.firstContact": "Editar primeiro contacto",
  "therapist.edit.aria.approach": "Editar como trabalhas",
  "therapist.edit.aria.whoFor": "Editar com quem trabalhas",
  "therapist.edit.aria.firstSession": "Editar primeira sessão",
  "therapist.edit.aria.sessions": "Editar duração e preço das sessões",
  "therapist.edit.aria.calculator": "Editar comparticipações",
  "therapist.edit.aria.travel": "Editar como chegar",
  "therapist.edit.aria.access": "Editar acessibilidade",
  "therapist.edit.aria.faq": "Editar perguntas frequentes",
  "therapist.edit.aria.referrals": "Editar quem recomendas",
  "therapist.edit.aria.worksAlongside": "Editar com quem colaboras",
  "therapist.edit.aria.basics": "Editar o essencial",
  "therapist.edit.aria.availability": "Editar disponibilidade",
  "therapist.edit.aria.whereChapter": "Editar onde e acessibilidade",
  "therapist.edit.aria.contact": "Editar contacto e recomendações",
  "therapist.edit.aria.identity": "Editar nome, foto e biografia",
  "therapist.edit.aria.presence": "Editar botão, links e cor",
  "therapist.edit.aria.specialties": "Editar especialidades",
  "therapist.edit.aria.publish": "Editar publicação",
  "therapist.edit.aria.page": "Editar a tua página",
  "therapist.owner.missingLead": "Em falta:",
  "therapist.owner.missingItem": "Preencher: {item}",
  "therapist.owner.capacityShort.open": "A aceitar",
  "therapist.owner.capacityShort.closed": "Sem vagas",
  "therapist.owner.capacityShort.wait": "Em espera",
  "therapist.owner.statusUpdated": "Atualizado {when}",
  "therapist.owner.statusNotConfirmed": "Ainda não confirmado",
  "therapist.owner.statusStaleHint":
    "Confirma-o para os membros saberem que se mantém.",
  "therapist.owner.confirmStatus": "Confirmar estado",
  // Therapist profile (m2)
  "therapist.side.edit.waitNote": "Editar a nota da lista de espera",
  "therapist.side.edit.email": "Editar o endereço de email",
  "therapist.side.edit.website": "Editar o site",
  "therapist.side.edit.socialLinks": "Editar os links sociais",
  "therapist.side.add.booking": "Adiciona um link de marcação",
  "therapist.side.add.email": "Adiciona um endereço de email",
  "therapist.side.add.website": "Adiciona um site",
  "therapist.side.social.label": "Encontra {name} noutros sítios",
  "therapist.side.social.add": "Adiciona os teus links",
  "therapist.side.add.goodToKnow":
    "Adiciona uma nota que as pessoas devem saber",

  // Therapist profile (m3)
  "editorTherapist.taglineHelper":
    "Uma linha sobre com quem trabalhas e onde. Aparece ao lado do teu nome no topo da tua página.",
  "editorTherapist.taglinePlaceholder":
    "por ex. Terapia afirmativa queer em Lisboa e online",
  "editorTherapist.bioHelper":
    "O teu primeiro parágrafo aparece como a citação no topo da tua página até adicionares uma citação em Blocos da página. Pelo menos 80 carateres para publicares uma persona autónoma. Escreve @ para mencionar um membro, c/ uma comunidade, e/ um evento ou t/ um tópico do fórum, e fica uma ligação.",
  "editorTherapist.coverHelper":
    "Aparece como uma faixa fina no topo da tua página, por cima do teu perfil. Mantém o essencial no centro do enquadramento, porque a faixa corta em cima e em baixo.",
  "editorTherapist.availabilityHelper":
    "Segue o teu estado em Blocos da página: muda o estado lá e isto atualiza quando guardares.",
  "editorTherapist.ctaHelper":
    "É o botão de marcação no topo da tua página e no cartão de contacto, por exemplo «Marcar a chamada gratuita». Adiciona um texto e o link onde os clientes marcam.",
  "editorTherapist.ctaLabelPlaceholder": "Marcar a chamada gratuita",
  // Therapist "What you help with" topic editor (Page blocks, How you work)
  "therapistTopics.topicLabel": "Tema {index}",
  "therapistTopics.topicPlaceholder":
    "Dá um nome ao tema, ex.: Identidade e sair do armário",
  "therapistTopics.lineLabel": "Linha {index} de {topic}",
  "therapistTopics.linePlaceholder":
    "Algo com que ajudas, ex.: Sair do armário em qualquer idade",
  "therapistTopics.addLine": "Adicionar uma linha",
  "therapistTopics.addTopic": "Adicionar um tema",
  "therapistTopics.removeTopic": "Remover {name}",
  "therapistTopics.removeTopicFallback": "este tema",
  "therapistTopics.removeLine": "Remover a linha {index} de {topic}",
  "therapistTopics.emptyLead": "Dá nome à primeira coisa com que ajudas.",
  "therapistTopics.enterHint":
    "Enter adiciona uma linha. Arrasta uma pega ou clica nela para mover uma linha, ou carrega em Alt ou Option + seta.",
  "therapistTopics.enterHintTouch":
    "Arrasta uma pega, ou toca nela, para mover uma linha ou um tema.",
  "therapistTopics.gripTopicRow": "Tema",
  "therapistTopics.gripLineRow": "{topic}, linha",
  "therapistTopics.suggestion.identity": "Identidade e sair do armário",
  "therapistTopics.suggestion.gender": "Género e transição",
  "therapistTopics.suggestion.relationships": "Relações e intimidade",
  "therapistTopics.suggestion.anxiety": "Ansiedade e humor em baixo",
  "therapistTopics.suggestion.trauma": "Trauma e recuperação",
  "therapistTopics.suggestion.grief": "Luto e perda",
  "therapistTopics.suggestion.family": "Família e família escolhida",
  "therapistTopics.suggestion.work": "Trabalho e burnout",
  "therapistTopics.capHint": "É o máximo de temas que podes adicionar.",
  "therapistTopics.suggestionsLead": "Ou começa por um destes",
  "therapistTopics.moreSuggestionsLead": "Mais ideias",
  "therapistTopics.suggestionExample.identity":
    "ex.: Sair do armário em qualquer idade",
  "therapistTopics.suggestionExample.gender": "ex.: Transição social ou médica",
  "therapistTopics.suggestionExample.relationships":
    "ex.: Não-monogamia e relações abertas",
  "therapistTopics.suggestionExample.anxiety": "ex.: Ansiedade social",
  "therapistTopics.suggestionExample.trauma":
    "ex.: Recuperar de bullying ou abuso",
  "therapistTopics.suggestionExample.grief":
    "ex.: Perder um parceiro ou uma amizade",
  "therapistTopics.suggestionExample.family": "ex.: Família que não te aceita",
  "therapistTopics.suggestionExample.work": "ex.: Assumires-te no trabalho",
  // Therapist editor review fixes (pass 4)
  "skinBlock.therapist.venue.addLine": "Adicionar uma linha",
  "skinBlock.therapist.notFor.addLine": "Adicionar um motivo",
  "skinBlock.therapist.boundaries.addLine": "Adicionar um limite",
  "skinBlock.therapist.openSlots.addLine": "Adicionar uma vaga",
  "skinBlock.therapist.access.addLine": "Adicionar algo que ofereces",
  "skinBlock.therapist.accessMissing.addLine": "Adicionar algo em falta",
  "skinList.linesHint":
    "Enter adiciona uma linha. Arrasta uma pega ou clica nela para mover uma linha, ou carrega em Alt ou Option + seta.",
  "skinList.gripLabel": "Mover {label} {index}",
  "skinList.gripLabelNamed": "Mover {label}",
  "skinList.moveMenu.up": "Mover para cima",
  "skinList.moveMenu.down": "Mover para baixo",
  "skinList.moveMenu.top": "Mover para o início",
  "skinList.moveMenu.bottom": "Mover para o fim",
  "skinList.linesHintTouch":
    "Enter adiciona uma linha. Arrasta uma pega, ou toca nela, para mover uma linha.",
  // Page editor lists as reorderable rows
  "skinBlock.page.excerpt.linesPlaceholder":
    "uma fronteira dobrada em cada vogal.",
  "skinBlock.table.menuMeta.practicalPlaceholder": "14 lugares",
  "skinBlock.table.menuMeta.addPractical": "Adicionar uma nota",
  "skinBlock.practice.firstSession.add": "Adicionar um passo",
  "skinBlock.practice.firstSession.stepTitlePlaceholder": "A primeira chamada",
  "skinBlock.practice.firstSession.bodyPlaceholder":
    "Uma chamada gratuita de 20 minutos. Tu perguntas, eu respondo, ninguém se compromete.",
  "skinBlock.practice.access.placeholder": "Entrada sem degraus e elevador",
  "skinBlock.practice.access.add": "Adicionar algo que ofereces",
  "skinBlock.practice.referrals.add": "Adicionar uma recomendação",
  "skinBlock.practice.referrals.namePlaceholder": "Marta Reis",
  "skinBlock.practice.referrals.notePlaceholder":
    "A mesma abordagem, na Graça. Recebe quem eu não consigo receber.",
  "skinBlock.practice.approach.placeholder":
    "Centrado na pessoa. Definimos o ritmo em conjunto.",
  "skinBlock.practice.training.placeholder": "Formação de dois anos, Lisboa",
  "skinBlock.practice.training.add": "Adicionar uma qualificação",
  "skinBlock.practice.training.helper": "Da mais recente para a mais antiga.",
  "skinBlock.practice.feeSchedule.add": "Adicionar um valor",
  "skinBlock.practice.feeSchedule.labelPlaceholder": "50 min",
  "skinBlock.practice.feeSchedule.valuePlaceholder": "60€",
  "skinBlock.practice.venue.linesPlaceholder": "Rua de Álvaro Coutinho",
  "skinBlock.chart.ethics.placeholder":
    "Lê-o como um espelho de onde estás agora. O que vem a seguir fica contigo.",
  "skinBlock.chart.ethics.add": "Adicionar um limite",
  "skinBlock.chair.beforeYouSit.placeholder":
    "Podes trazer alguém, a tua própria máquina, ou nada.",
  "skinBlock.chair.beforeYouSit.add": "Adicionar uma nota",
  "skinBlock.collective.principles.placeholder":
    "Ninguém é entregue à polícia. Nunca.",
  "skinBlock.collective.principles.add": "Adicionar um princípio",
  "skinBlock.classroom.promises.placeholder":
    "Nunca tens de ler em voz alta antes de quereres.",
  "skinBlock.classroom.promises.add": "Adicionar uma promessa",
  "skinBlock.quest.atTheTable.title": "À mesa",
  "skinBlock.quest.atTheTable.helper":
    "Como corre a tua mesa, para quem joga a encontrar pelo formato e pelo ambiente.",
  "skinBlock.quest.atTheTable.format": "Formato",
  "skinBlock.quest.atTheTable.where": "Onde jogas",
  "skinBlock.quest.atTheTable.wherePlaceholder": "Lisboa, ou Foundry + Discord",
  "skinBlock.quest.atTheTable.systems": "Sistemas que orientas",
  "skinBlock.quest.atTheTable.systemsPlaceholder": "D&D 5e",
  "skinBlock.quest.atTheTable.safetyTools": "Ferramentas de segurança",
  "skinBlock.quest.atTheTable.vibe": "Ambiente da mesa",
  "skinBlock.quest.atTheTable.price": "Preço",
  "skinBlock.quest.atTheTable.pricePlaceholder": "Grátis, ou 15 € por sessão",
  "skinBlock.quest.atTheTable.note":
    "Mais alguma coisa que quem joga deva saber",
  "skinBlock.quest.atTheTable.howTitle": "Como e onde jogas",
  "skinBlock.quest.atTheTable.howHelper":
    "Quem joga filtra o diretório pelo formato, por isso escolhe um mesmo que os detalhes ainda estejam por fechar.",
  "skinBlock.quest.atTheTable.systemsHelper":
    "Os jogos que orientavas com gosto já na próxima semana. Toca num abaixo ou escreve o teu e carrega em Enter.",
  "skinBlock.quest.atTheTable.vibeHelper":
    "Para quem é a tua mesa. Quem joga também filtra por isto, por isso escolhe só o que é verdade em todas as sessões.",
  "skinBlock.quest.atTheTable.safetyHelper":
    "As ferramentas que usas mesmo. Quem está a decidir se se senta à mesa lê isto primeiro.",
  "skinBlock.quest.atTheTable.noteHelper":
    "Uma ou duas linhas: regras da casa, pronomes, comida, como pedir um lugar.",
  "skinBlock.quest.atTheTable.notePlaceholder":
    "Os pronomes vão na ficha de personagem. Os snacks são partilhados.",
  "quest.formatDescription.online": "Videochamada e uma mesa virtual",
  "quest.formatDescription.in_person": "Dados numa mesa a sério, num sítio",
  "quest.formatDescription.both": "Algumas sessões de cada",
  "quest.safetyDescription.session_zero":
    "Uma primeira conversa sobre tom, limites e expectativas, antes de se jogar.",
  "quest.safetyDescription.lines_and_veils":
    "As linhas nunca acontecem na história. Os véus acontecem fora de cena.",
  "quest.safetyDescription.x_card":
    "Qualquer pessoa pode tocar nele para saltar algo, sem explicar porquê.",
  "quest.safetyDescription.open_door":
    "Qualquer pessoa pode sair ou fazer uma pausa, a qualquer momento.",
  "quest.safetyDescription.check_ins":
    "Paras de vez em quando para perguntar como está toda a gente.",
  "quest.safetyDescription.content_warnings":
    "Os temas pesados são avisados antes de a sessão começar.",
  "skinChips.suggestionsLabel": "Populares",
  "skinChips.addSuggestion": "Adicionar {text}",
  "skinChips.moreSuggestions_one": "Mais {count}",
  "skinChips.moreSuggestions_other": "Mais {count}",
  "skinBlock.therapist.openSlots.chipHelper":
    "Escreve cada vaga como deve aparecer na tua página, por exemplo Ter 30 set · 18:00.",
  "skinBlock.therapist.hours.valueTimes": "Horário",
  "skinBlock.therapist.reimbursement.valueBack": "Devolvido por sessão",
  "skinBlock.therapist.therapist.whereArea": "Zona",
  "skinBlock.therapist.therapist.whereAreaPlaceholder": "Arroios, Lisboa",
  "skinBlock.therapist.therapyFees.placesHelperBoth":
    "Preenche os dois para mostrar as vagas da escala variável na tua página.",
  "skinBlock.therapist.therapyFees.placesOpen": "Vagas abertas",
  "skinBlock.therapist.therapyFees.placesTotal": "Total",
  "skinBlock.therapist.therapyFees.slidingLowest": "Mais baixo",
  "skinBlock.therapist.therapyFees.slidingHighest": "Mais alto",
  "skinBlock.therapist.hours.add": "Adicionar horário",
  "skinBlock.therapist.reimbursement.add": "Adicionar um seguro",
  "skinBlock.therapist.referrals.add": "Adicionar uma recomendação",
  "skinBlock.therapist.worksAlongside.add": "Adicionar uma ligação",
  "skinChapter.toFill_one": "{count} por preencher",
  "skinChapter.toFill_other": "{count} por preencher",
  "skinChapter.empty": "(vazio)",
  "skinChapter.cardCount": "{filled} de {total}",
  "skinChapter.cardDone": "Feito",
  "skinChapter.cardCountSpoken": "{filled} de {total} preenchidos",
  "skinRetired.clear": "Limpar",
  "skinRetired.clearLabel": "Limpar {field}",
  "skinRetired.moveTo": "Passar para {place}",
  "skinRetired.moved_one": "{count} item passou para {place}.",
  "skinRetired.moved_other": "{count} itens passaram para {place}.",
  "skinRetired.movedLeftOver_one": "{count} não coube, por isso fica aqui.",
  "skinRetired.movedLeftOver_other":
    "{count} não couberam, por isso ficam aqui.",
  "skinRetired.moveFull":
    "{place} já tem {max} itens, por isso nada foi movido.",
  "skinChapter.derived.fees.title": "Valores e horários",
  "skinChapter.derived.fees.lede":
    "Quanto custa uma sessão, como correm as sessões e quando alguém pode começar.",
  "skinChapter.derived.place.title": "Onde e acessibilidade",
  "skinChapter.derived.place.lede":
    "Onde atendes, como é o espaço e quem te recomenda a outras pessoas.",
  "skinChapter.listEmpty": "Vazio",
  "skinChapter.itemCount_one": "{count} item",
  "skinChapter.itemCount_other": "{count} itens",
  "skinChapter.photoCount_one": "{count} foto",
  "skinChapter.photoCount_other": "{count} fotos",
  "skinChapter.derived.section.lede":
    "Aparecem na tua página por esta ordem. Marca um com a estrela para ser o teu destaque.",
  "skinChapter.derived.gallery.lede":
    "Até seis fotos, mostradas em grelha na tua página.",
  "skinChapter.derived.top.title": "Topo da tua página",
  "skinChapter.derived.top.lede":
    "O que os visitantes leem primeiro, antes do teu trabalho.",
  "skinChapter.derived.end.title": "Fim da tua página",
  "skinChapter.derived.end.lede":
    "O que fecha a tua página, depois do teu trabalho.",
  "skinChapter.derived.howYouWork.title": "Como trabalhas",
  "skinChapter.derived.howYouWork.lede":
    "A tua abordagem, o teu percurso e como corre uma primeira sessão.",
  "skinControl.refined.example": "ex.: {example}",
  "skinControl.suggest.show": "Mostrar a lista",
  "skinControl.refined.multiSelect.more": "Mais",
  "skinControl.refined.multiSelect.choose": "Escolhe",
  "skinControl.refined.close": "Fechar",
  "skinControl.quote.helper":
    "Seleciona palavras e carrega em Destacar (Cmd+I) para as pores em itálico coral.",
  "skinControl.quote.emphasise": "Destacar",
  "skinControl.quote.removeEmphasis": "Tirar destaque",
  "skinControl.quote.lengthGuide":
    "As citações curtas resultam melhor: uma ou duas linhas.",
  "skinControl.quote.lengthOver":
    "Passa dos {limit} caracteres. As citações curtas resultam melhor: uma ou duas linhas.",
  "skinList.removeRow": "Remover {label} {index}",
  "skinList.removeRowNamed": "Remover {label}",
  "skinList.addLine": "Adicionar uma linha",
  "editorPane.presence.ledeTherapist":
    "Imagem de capa, cor de destaque, se estás a aceitar novos clientes e o botão que as pessoas usam para marcar contigo.",
  // Therapist page credentials and gallery
  "therapist.credentials.label": "Formação e registo",
  "therapist.credentials.heading": "Onde {name} se *formou*",
  "therapist.credentials.headingNameless": "De onde vem a *formação*",
  "therapist.gallery.label": "O espaço",
  "therapist.gallery.heading": "Espreita *lá dentro*",
  "therapist.gallery.alt": "Foto {number} do espaço de {name}",
  "therapist.gallery.openAria": "{photo}. Abrir em ecrã inteiro",
  "therapist.edit.aria.credentials": "Editar formação e registo",
  "therapist.edit.aria.gallery": "Editar fotos do espaço",

  // Importação de podcast (painel Importar do editor, aviso no painel). Um
  // bloco contínuo sob `feedImport.`.
  "feedImport.rail": "Importar",
  "feedImport.title": "Importar",
  "feedImport.lede":
    "Liga o feed do teu podcast. Os episódios novos chegam primeiro aqui, e nada fica no ar sem tu dizeres.",
  "feedImport.loading": "A carregar os teus feeds…",
  "feedImport.loadError": "Não conseguimos carregar os teus feeds.",
  "feedImport.connect.heading": "Traz o teu podcast para cá",
  "feedImport.connect.headingAnother": "Traz outro podcast",
  "feedImport.connect.intro":
    "Cola o link RSS do teu podcast e vamos buscar os teus episódios para rever.",
  "feedImport.connect.urlLabel": "Endereço do feed do podcast",
  "feedImport.connect.urlHelper":
    "O link RSS que o teu alojamento de podcast te dá. Costuma acabar em /rss ou /feed.xml.",
  "feedImport.connect.urlPlaceholder":
    "https://feeds.exemplo.com/o-teu-podcast",
  "feedImport.connect.urlInvalid":
    "Isto não parece um endereço web. Deve começar por https://",
  "feedImport.connect.lookUp": "Procurar o meu podcast",
  "feedImport.connect.lookingUp": "A procurar…",
  "feedImport.connect.changeFeed": "Usar outro feed",
  "feedImport.connect.submit": "Ligar",
  "feedImport.connect.connecting": "A ligar…",
  "feedImport.connect.atLimit":
    "Já ligaste {max} feeds, o máximo que uma persona pode ter. Desliga um para trazer outro.",
  "feedImport.preview.episodes_one": "{count} episódio",
  "feedImport.preview.episodes_other": "{count} episódios",
  "feedImport.preview.author": "de {author}",
  "feedImport.preview.newest": "Episódios mais recentes",
  "feedImport.preview.untitled": "Podcast sem título",
  "feedImport.preview.alreadyConnected":
    "Este feed já está ligado a esta persona.",
  "feedImport.options.section": "Para onde vão os episódios?",
  "feedImport.options.sectionOnly": "Os episódios são adicionados a {section}.",
  "feedImport.options.backfill": "O que devemos trazer?",
  "feedImport.options.backfillAll_one": "Trazer o episódio para rever",
  "feedImport.options.backfillAll_other":
    "Trazer todos os {count} episódios para rever",
  "feedImport.options.backfillAllBody":
    "Ficam aqui à espera, do mais recente para o mais antigo. Publica os que queres e descarta os outros.",
  "feedImport.options.backfillNone": "Só os episódios novos a partir de agora",
  "feedImport.options.backfillNoneBody":
    "Os episódios atuais ficam de parte. Podes repor qualquer um a partir de Descartados.",
  "feedImport.options.autoPublish":
    "Publicar os episódios novos automaticamente",
  "feedImport.options.autoPublishOff":
    "Desligado: os episódios novos ficam aqui à espera da tua revisão.",
  "feedImport.options.autoPublishOn":
    "Ligado: os episódios que encontrarmos a partir de agora vão diretamente para a tua página. Os que já estão no feed continuam à espera da tua revisão.",
  "feedImport.success.title": "O teu podcast está",
  "feedImport.success.em": "ligado",
  "feedImport.success.bodyAll_one":
    "{count} episódio está à espera da tua revisão. Nada fica no ar sem tu dizeres.",
  "feedImport.success.bodyAll_other":
    "{count} episódios estão à espera da tua revisão. Nada fica no ar sem tu dizeres.",
  "feedImport.success.bodyAllAuto_one":
    "{count} episódio está à espera da tua revisão. Os que encontrarmos a partir de agora vão diretamente para a tua página.",
  "feedImport.success.bodyAllAuto_other":
    "{count} episódios estão à espera da tua revisão. Os que encontrarmos a partir de agora vão diretamente para a tua página.",
  "feedImport.success.bodyNone":
    "A partir de agora vamos verificar se há episódios novos. Chegam aqui para a tua revisão, e nada fica no ar sem tu dizeres.",
  "feedImport.success.bodyAutoPublish":
    "A partir de agora vamos verificar se há episódios novos, e eles vão diretamente para a tua página.",
  "feedImport.success.done": "Rever episódios",
  "feedImport.feed.untitled": "O teu feed",
  "feedImport.feed.status.active": "Ligado",
  "feedImport.feed.status.failing": "Não chegamos ao teu feed",
  "feedImport.feed.lastSynced": "Última verificação {when}",
  "feedImport.feed.neverSynced": "Ainda não verificado",
  "feedImport.feed.published_one": "{count} episódio na tua página",
  "feedImport.feed.published_other": "{count} episódios na tua página",
  "feedImport.feed.checkNow": "Verificar agora",
  "feedImport.feed.checking": "A verificar…",
  "feedImport.feed.checkedNothing":
    "Verificado agora mesmo. Nada de novo por enquanto.",
  "feedImport.feed.checkedFound_one":
    "Encontrámos {count} episódio novo para rever.",
  "feedImport.feed.checkedFound_other":
    "Encontrámos {count} episódios novos para rever.",
  "feedImport.feed.settings": "Definições",
  "feedImport.feed.disconnect": "Desligar",
  "feedImport.feed.actionsLabel": "Ações para {feed}",
  "feedImport.lastError.unreachable":
    "Não conseguimos chegar ao teu feed. O endereço pode ter mudado ou o teu alojamento pode estar em baixo. Vamos continuar a tentar.",
  "feedImport.lastError.timeout":
    "O teu feed demorou demasiado a responder. Vamos continuar a tentar.",
  "feedImport.lastError.http_error":
    "O teu alojamento de podcast recusou-nos quando pedimos o feed. Vamos continuar a tentar.",
  "feedImport.lastError.too_large":
    "O teu feed é demasiado grande para o conseguirmos ler.",
  "feedImport.lastError.not_a_feed":
    "Esse endereço já não parece um feed de podcast. Confirma o link nas definições do teu alojamento.",
  "feedImport.lastError.unknown":
    "Não conseguimos ler o teu feed nas últimas vezes. Vamos continuar a tentar.",
  "feedImport.settings.section": "Publicar episódios em",
  "feedImport.settings.saved": "Definições guardadas.",
  "feedImport.disconnect.title": "Desligar este feed?",
  "feedImport.disconnect.body":
    "Os episódios que já publicaste ficam na tua página. O que ainda estiver à espera de revisão é apagado, e deixamos de verificar este feed.",
  "feedImport.disconnect.confirm": "Desligar",
  "feedImport.disconnect.done":
    "Feed desligado. Os episódios publicados continuam na tua página.",
  "feedImport.review.heading": "Episódios",
  "feedImport.review.viewLabel": "Que episódios mostrar",
  "feedImport.review.viewNew": "Novos",
  "feedImport.review.viewDismissed": "Descartados",
  "feedImport.review.selectAll": "Selecionar todos ({count})",
  "feedImport.review.selected_one": "{count} selecionado",
  "feedImport.review.selected_other": "{count} selecionados",
  "feedImport.review.publishSelected": "Publicar selecionados",
  "feedImport.review.publishAll": "Publicar todos",
  "feedImport.review.publishing": "A publicar…",
  "feedImport.review.dismiss": "Descartar",
  "feedImport.review.restore": "Repor",
  "feedImport.review.restoreAria": "Repor {title}",
  "feedImport.review.showMore": "Mostrar mais",
  "feedImport.review.empty":
    "Nada à espera de revisão. Os episódios novos chegam aqui quando os encontrarmos.",
  "feedImport.review.emptyDismissed": "Nada de parte.",
  "feedImport.review.loadError": "Não conseguimos carregar estes episódios.",
  "feedImport.review.room_one": "Há espaço para mais 1 item em {section}.",
  "feedImport.review.room_other":
    "Há espaço para mais {count} itens em {section}.",
  "feedImport.review.roomNone":
    "{section} está cheia. Uma secção tem espaço para {max} itens.",
  "feedImport.review.overRoom":
    "Só os {room} mais recentes vão para o ar. Os outros ficam aqui até haver espaço.",
  "feedImport.review.lock.dirty":
    "Guarda ou descarta primeiro as tuas alterações.",
  "feedImport.review.lock.conflict":
    "Esta persona mudou noutro sítio. Carrega primeiro a versão mais recente.",
  "feedImport.review.lock.saving": "Espera que a gravação termine.",
  "feedImport.review.result.published_one":
    "{count} episódio está na tua página.",
  "feedImport.review.result.published_other":
    "{count} episódios estão na tua página.",
  "feedImport.review.result.partial":
    "{published} na tua página, {skipped} não chegaram lá. Uma secção tem espaço para {max} itens, e o que não coube continua aqui à espera.",
  "feedImport.review.result.dismissed_one":
    "{count} episódio ficou de parte. Podes repô-lo a qualquer momento em Descartados.",
  "feedImport.review.result.dismissed_other":
    "{count} episódios ficaram de parte. Repõe qualquer um em Descartados.",
  "feedImport.review.result.restored_one":
    "{count} episódio voltou à tua lista de revisão.",
  "feedImport.review.result.restored_other":
    "{count} episódios voltaram à tua lista de revisão.",
  "feedImport.error.unreachable":
    "Não conseguimos chegar a esse endereço. Confirma o link e tenta outra vez.",
  "feedImport.error.timeout":
    "Esse feed demorou demasiado a responder. Tenta outra vez daqui a pouco.",
  "feedImport.error.http_error":
    "Esse endereço recusou-nos. Confirma o link, ou pede o endereço do feed ao teu alojamento de podcast.",
  "feedImport.error.too_large":
    "Esse feed é demasiado grande para o conseguirmos ler.",
  "feedImport.error.not_a_feed":
    "Esse endereço não parece um feed de podcast. Procura o link RSS nas definições do teu alojamento de podcast.",
  "feedImport.error.alreadyConnected":
    "Este feed já está ligado a esta persona.",
  "feedImport.error.limit":
    "Já ligaste {maxFeeds} feeds, o máximo que uma persona pode ter.",
  "feedImport.error.sectionFull":
    "Essa secção já tem {maxItems} itens. Remove alguns, ou escolhe outra secção nas definições do feed.",
  "feedImport.error.sectionNotAllowed":
    "Essa secção não pode receber episódios. Escolhe outra.",
  "feedImport.error.invalidAddress":
    "Esse endereço não é um que consigamos ler como feed. Confirma o link e tenta outra vez.",
  "feedImport.error.portNotAllowed":
    "Esse endereço usa uma porta de onde não conseguimos ler feeds. Usa o endereço normal do feed, sem número de porta.",
  "feedImport.error.connectRejected":
    "Não conseguimos ligar isso. Confirma o endereço e para onde vão os episódios, e tenta outra vez.",
  "feedImport.error.editConflict":
    "Esta persona mudou enquanto estavas aqui. Carrega a versão mais recente e publica outra vez.",
  "feedImport.error.tooSoon":
    "Acabaste de verificar. Espera uns minutos e tenta outra vez.",
  "feedImport.error.rateLimited":
    "Fizeste muitas pesquisas no último minuto. Espera um momento e tenta outra vez.",
  "feedImport.error.generic":
    "Os nossos servidores recusaram isso. Tenta outra vez daqui a pouco e escreve-nos se continuar a acontecer.",
  "feedImport.banner.region": "Episódios à espera de revisão",
  "feedImport.banner.message_one":
    "Há um episódio novo de <em>{show}</em> para rever",
  "feedImport.banner.message_other":
    "Há {count} episódios novos de <em>{show}</em> para rever",
  "feedImport.banner.review": "Rever episódios",
  "feedImport.listen": "Ouvir",
  "feedImport.listenAria": "Ouvir {title}",
  "feedImport.watch": "Ver",
  "feedImport.watchAria": "Ver {title}",
  // ── Studio v1 (2026-10-08) ─────────────────────────────────────────────────
  "studioReleases.label": "Lançamentos no Studio",
  "studioReleases.type.album": "Álbum",
  "studioReleases.type.ep": "EP",
  "studioReleases.type.single": "Single",
  "studioReleases.type.mix": "Mix",
  "studioPlaylists.heading": "Playlists",
  "studioPlaylists.label": "Playlists no Studio",
  "studioPlaylists.trackCount_one": "{count} faixa",
  "studioPlaylists.trackCount_other": "{count} faixas",
  // ── Studio v3 (2026-10-13): publicações de persona, o bloco "Novidades" ──
  "updates.heading": "Novidades",
  "updates.showMoreCta": "Mostrar mais novidades",
  "updates.loadingMore": "A carregar mais novidades",
  "updates.loadMoreError": "Não conseguimos carregar mais novidades",
  "updates.loadError": "Não conseguimos carregar as tuas novidades",
  "updates.retryCta": "Tentar outra vez",
  "updates.composer.bodyLabel": "A tua novidade",
  "updates.composer.bodyPlaceholder":
    "Um lançamento novo, um concerto, um obrigado",
  "updates.composer.count": "{count} de {max}",
  "updates.composer.bodyRequired": "Escreve primeiro alguma coisa",
  "updates.composer.bodyTooLong": "Mantém em 500 caracteres",
  "updates.composer.linkLabel": "Link",
  "updates.composer.linkInvalid":
    "Usa um endereço completo, começado por https://",
  "updates.composer.linkTooLong": "Mantém o link em 1000 caracteres",
  "updates.composer.photoPlaceholder": "Juntar uma foto",
  "updates.composer.addLinkCta": "Juntar link",
  "updates.composer.addPhotoCta": "Juntar foto",
  "updates.composer.removeLinkCta": "Tirar link",
  "updates.composer.removePhotoCta": "Tirar foto",
  "updates.post.reportSubject": "esta novidade",
  "updates.composer.postCta": "Publicar novidade",
  "updates.composer.saveCta": "Guardar novidade",
  "updates.composer.cancelCta": "Cancelar",
  "updates.composer.saving": "A guardar",
  "updates.composer.postedStatus": "Novidade publicada",
  "updates.composer.savedStatus": "Novidade guardada",
  "updates.post.menuLabel": "Ações da novidade",
  "updates.post.editCta": "Editar novidade",
  "updates.post.deleteCta": "Apagar novidade",
  "updates.post.reportCta": "Denunciar novidade",
  "updates.post.edited": "Editada",
  "updates.post.opensInNewTab": "(abre num separador novo)",
  "updates.post.deleteTitle": "Apagar esta novidade?",
  "updates.post.deleteBody": "Sai da página de {name} e do Studio de vez",
  "updates.errors.dailyLimit":
    "Já são 10 novidades num dia nesta persona. Publica outra vez amanhã",
  "updates.errors.notAvailable":
    "Só as personas de música e DJ publicam novidades",
  "updates.errors.imageNotAllowed":
    "Essa foto não pode ser usada aqui. Escolhe-a outra vez a partir dos carregamentos desta persona",
  "updates.errors.gone": "Essa novidade já não existe. Recarrega a página",
  "updates.errors.generic":
    "Os nossos servidores recusaram esta novidade. Tenta outra vez daqui a pouco e escreve-nos se continuar a acontecer",
  "updates.errors.deleteFailed":
    "Não conseguimos apagar essa novidade. Tenta outra vez",

  // ── Works at (2026-10-19) ──
  "worksAt.heading": "Trabalha em",
  "worksAtEditor.title": "Trabalha em",
  "worksAtEditor.note":
    "Liga os negócios onde trabalhas. Quando os dois lados concordam, apareces na página do negócio e ele aparece na tua",
  "worksAtEditor.ineligibleNotice":
    "Publica esta persona com um handle, visível para membros ou para toda a gente, para entrares numa equipa",
  "worksAtEditor.search.label": "Procura um negócio pelo nome",
  "worksAtEditor.search.placeholder": "Nome do negócio",
  "worksAtEditor.search.hint": "Escreve pelo menos 2 caracteres",
  "worksAtEditor.search.empty":
    "Nenhum negócio do diretório corresponde a isso",
  "worksAtEditor.search.loadError":
    "Não conseguimos pesquisar agora. Tenta outra vez",
  "worksAtEditor.search.resultCount_one": "{count} negócio encontrado",
  "worksAtEditor.search.resultCount_other": "{count} negócios encontrados",
  "worksAtEditor.candidate.pending": "À espera de resposta",
  "worksAtEditor.candidate.accepted": "Na equipa",
  "worksAtEditor.candidate.invitedYou": "Convidou-te",
  "worksAtEditor.askCta": "Pedir para entrar na equipa",
  "worksAtEditor.askAria": "Pedir para entrar na equipa: {listing}",
  "worksAtEditor.invites.heading": "Convites",
  "worksAtEditor.roleLine": "Como {role}",
  "worksAtEditor.acceptCta": "Aceitar",
  "worksAtEditor.acceptAria": "Aceitar o convite de {listing}",
  "worksAtEditor.declineCta": "Recusar",
  "worksAtEditor.declineAria": "Recusar o convite de {listing}",
  "worksAtEditor.requests.heading": "Pedidos enviados",
  "worksAtEditor.cancelRequestCta": "Cancelar pedido",
  "worksAtEditor.cancelRequestAria": "Cancelar pedido: {listing}",
  "worksAtEditor.accepted.heading": "Onde trabalhas",
  "worksAtEditor.accepted.empty":
    "Ainda nenhum negócio. Procura um acima ou aceita um convite",
  "worksAtEditor.listingHidden": "Escondido do diretório de momento",
  "worksAtEditor.leaveCta": "Sair da equipa",
  "worksAtEditor.leaveAria": "Sair da equipa: {listing}",
  "worksAtEditor.leaveConfirm.title": "Sair da equipa de {listing}?",
  "worksAtEditor.leaveConfirm.body":
    "Esta persona deixa de aparecer na página do negócio de imediato",
  "worksAtEditor.toast.requested": "Pedido enviado",
  "worksAtEditor.toast.added": "Adicionada à equipa",
  "worksAtEditor.toast.accepted": "Convite aceite",
  "worksAtEditor.toast.declined": "Convite recusado",
  "worksAtEditor.toast.cancelled": "Pedido cancelado",
  "worksAtEditor.toast.left": "Saíste da equipa",
  "editorRail.attentionCount_one": "{count} à espera da tua resposta",
  "editorRail.attentionCount_other": "{count} à espera da tua resposta",
  // Tattoo artist persona (2026-10-19)
  "section.wanna_dos": "Quero tatuar",
  "section.in_progress": "Projetos em curso",
  "section.cover_ups": "Coberturas e retrabalhos",
  "section.scar_work": "Afirmação de género e cicatrizes",
  "section.guest_spots": "Guest spots e convenções",
  "section.flash_days": "Flash days e angariações",
  "section.shop": "Loja",
  "itemDrawer.section.flash.add": "Adicionar flash",
  "itemDrawer.section.flash.edit": "Editar flash",
  "itemDrawer.section.healed.add": "Adicionar trabalho cicatrizado",
  "itemDrawer.section.healed.edit": "Editar trabalho cicatrizado",
  "itemDrawer.section.wanna_dos.add": "Adicionar desenho",
  "itemDrawer.section.wanna_dos.edit": "Editar desenho",
  "itemDrawer.section.in_progress.add": "Adicionar projeto",
  "itemDrawer.section.in_progress.edit": "Editar projeto",
  "itemDrawer.section.cover_ups.add": "Adicionar cobertura",
  "itemDrawer.section.cover_ups.edit": "Editar cobertura",
  "itemDrawer.section.scar_work.add": "Adicionar trabalho com cicatrizes",
  "itemDrawer.section.scar_work.edit": "Editar trabalho com cicatrizes",
  "itemDrawer.section.guest_spots.add": "Adicionar guest spot",
  "itemDrawer.section.guest_spots.edit": "Editar guest spot",
  "itemDrawer.section.flash_days.add": "Adicionar flash day",
  "itemDrawer.section.flash_days.edit": "Editar flash day",
  "itemDrawer.section.shop.add": "Adicionar artigo",
  "itemDrawer.section.shop.edit": "Editar artigo",
  "itemField.tattoo.guest_spots.title.label": "Estúdio ou convenção",
  "itemField.tattoo.guest_spots.title.placeholder": "Casa Tinta, Porto",
  "itemField.tattoo.guest_spots.subtitle.label": "Cidade",
  "itemField.tattoo.guest_spots.subtitle.placeholder": "Porto",
  "itemField.tattoo.guest_spots.date.label": "Primeiro dia",
  "itemField.tattoo.guest_spots.url.label": "Link",
  "itemField.tattoo.flash_days.subtitle.label": "Local",
  "itemField.tattoo.flash_days.subtitle.placeholder": "Casa Tinta",
  "itemField.tattoo.flash_days.url.label": "Link",
  "itemField.tattoo.shop.url.label": "Link de compra",
  "itemField.tattoo.shop.url.placeholder": "https://aminhaloja.com/print",
  "itemField.tattoo.shop.url.helper": "Começa por https://",
  // Persona de arquitetura (2026-10-20)
  "itemField.architect.built_work.title.placeholder": "por ex. Casa na Graça",
  "itemField.architect.built_work.subtitle.label": "Local",
  "itemField.architect.built_work.subtitle.placeholder":
    "por ex. Graça, Lisboa",
  "itemField.architect.built_work.date.label": "Concluída em",
  "itemField.architect.built_work.meta.label": "O teu papel",
  "itemField.architect.built_work.meta.placeholder":
    "por ex. Coordenação do projeto",
  "itemField.architect.competitions.title.placeholder":
    "por ex. Habitação acessível em Marvila",
  "itemField.architect.competitions.subtitle.label": "Promotor ou prémio",
  "itemField.architect.competitions.subtitle.placeholder":
    "por ex. Câmara Municipal de Lisboa",
  "itemField.architect.competitions.meta.label": "Resultado",
  "itemField.architect.competitions.meta.placeholder": "por ex. Menção honrosa",
  "itemField.lineUp.label": "Cartaz",
  "itemField.lineUp.placeholder": "com Odete, Nídia",
  "skinControl.listFull": "Máximo de {count}",
  "skinControl.validate.httpsUrl": "Usa um link que comece por https://",
  "skinControl.validate.year": "Usa um ano entre 1900 e este ano",
  "duplicate.leftOutBodyPhotos_one":
    "{count} foto de cliente sem consentimento confirmado fica nesta persona",
  "duplicate.leftOutBodyPhotos_other":
    "{count} fotos de clientes sem consentimento confirmado ficam nesta persona",
  "tattoo.edit.link": "Editar",
  "tattoo.status.open": "Agenda aberta",
  "tattoo.status.waitlist": "Lista de espera",
  "tattoo.status.closed": "Agenda fechada",
  "tattoo.status.nextOpening": "A agenda volta a abrir a {date}",
  "tattoo.owner.saved.open": "Quem visita já vê Agenda aberta",
  "tattoo.owner.saved.waitlist": "Quem visita já vê Lista de espera",
  "tattoo.owner.saved.closed": "Quem visita já vê Agenda fechada",
  "tattoo.owner.label": "A tua agenda",
  "tattoo.owner.editPage": "Editar página",
  "tattoo.owner.viewAsVisitor": "Ver como visitante",
  "tattoo.owner.error":
    "O estado da tua agenda não ficou guardado. Tenta outra vez.",
  "tattoo.hero.howToBook": "Como marcar",
  "tattoo.hero.city": "Tatuagens em {city}",
  "tattoo.side.label": "Marcar com {name}",
  "tattoo.side.from": "Desde {amount} €",
  "tattoo.side.deposit": "Sinal de {amount} €",
  "tattoo.side.depositRefundable": "Sinal de {amount} €, reembolsável",
  "tattoo.side.nextSpot": "Próximo guest spot",
  "tattoo.side.nowSpot": "Guest spot agora",
  "tattoo.side.studio": "Estúdio",
  "tattoo.side.privateStudio": "Estúdio privado",
  "tattoo.side.byAppointment": "Só por marcação",
  "tattoo.mobile.label": "Marcar com {name}",
  "tattoo.body.spotlightLabel": "Peça em destaque",
  "tattoo.presence.setByStatus": "Definido pelo estado da tua agenda: {status}",
  "tattoo.presence.notSet": "Ainda não definido",
  "tattoo.presence.change": "Mudar o estado da agenda",
  "tattoo.photo.show": "Mostrar foto",
  "tattoo.photo.hide": "Esconder foto",
  "tattoo.photo.blurredNote": "Desfocada por quem tatuou",
  "tattoo.photo.open": "Abrir {title}",
  "tattoo.refusal.consent":
    "{section}, item {number}: marca a caixa de consentimento desta foto e guarda outra vez.",
  "tattoo.refusal.item":
    "{section}, item {number}: há algo neste item para corrigir. Abre-o para veres e guarda outra vez.",
  "tattoo.refusal.eventUnlinked":
    "{section}, item {number}: liga esta persona ao teu perfil antes de ligares um flash day a um evento.",
  "tattoo.refusal.eventNotEligible":
    "{section}, item {number}: escolhe um evento público e publicado que tu ou um co-responsável organizem, co-organizem ou em que atuem.",
  "tattoo.refusal.skin":
    "Verifica {field} nos Blocos da página e guarda outra vez.",
  "tattoo.refusal.skinUnknown":
    "Um dos teus Blocos da página tem um valor que não conseguimos guardar. Verifica-o e guarda outra vez.",
  "tattoo.flash.claimed": "Reservado",
  "tattoo.flash.price": "{amount} €",
  "tattoo.flash.size": "{size}",
  "tattoo.healed.healedFor": "Cicatrizada há {time}",
  "tattoo.healed.skinTone.light": "Pele clara",
  "tattoo.healed.skinTone.medium": "Pele média",
  "tattoo.healed.skinTone.deep": "Pele escura",
  "tattoo.scar.freeConsult": "Consulta grátis",
  "tattoo.scar.reducedPrice": "Preço reduzido",
  "tattoo.coverUp.before": "Antes",
  "tattoo.coverUp.after": "Depois",
  "tattoo.project.session": "Sessão {number}",
  "tattoo.style.fine_line": "Traço fino",
  "tattoo.style.blackwork": "Blackwork",
  "tattoo.style.neo_traditional": "Neotradicional",
  "tattoo.style.american_traditional": "Tradicional americano",
  "tattoo.style.japanese": "Japonês",
  "tattoo.style.realism": "Realismo",
  "tattoo.style.dotwork": "Dotwork",
  "tattoo.style.ornamental": "Ornamental",
  "tattoo.style.geometric": "Geométrico",
  "tattoo.style.lettering": "Lettering",
  "tattoo.style.illustrative": "Ilustrativo",
  "tattoo.style.watercolour": "Aguarela",
  "tattoo.style.handpoke": "Handpoke",
  "tattoo.style.stick_and_poke": "Stick and poke",
  "tattoo.colour.colour": "Cor",
  "tattoo.colour.black_grey": "Preto e cinzento",
  "tattoo.colour.both": "Cor, preto e cinzento",
  "tattoo.styles.colourLabel": "Cor",
  "tattoo.styles.minSizeLabel": "Tamanho mínimo",
  "tattoo.styles.doesNotDo": "O que não tatuo",
  "tattoo.route.message": "Mensagem",
  "tattoo.route.email": "Email",
  "tattoo.route.form_link": "Formulário de marcação",
  "tattoo.route.instagram": "Instagram",
  "tattoo.booking.email": "Marcar por email",
  "tattoo.booking.form": "Abrir formulário de marcação",
  "tattoo.booking.instagram": "Enviar mensagem no Instagram",
  "tattoo.booking.whatToSend": "O que enviar",
  "tattoo.booking.replyTime": "Respondo {time}",
  "tattoo.whatToSend.idea": "A tua ideia",
  "tattoo.whatToSend.placement": "Local no corpo",
  "tattoo.whatToSend.size": "Tamanho",
  "tattoo.whatToSend.references": "Imagens de referência",
  "tattoo.whatToSend.budget": "Orçamento",
  "tattoo.whatToSend.dates": "Datas que te dão jeito",
  "tattoo.consultation.in_person": "Consultas presenciais",
  "tattoo.consultation.video": "Consultas por vídeo",
  "tattoo.consultation.both": "Consultas presenciais ou por vídeo",
  "tattoo.consultation.none": "Sem necessidade de consulta",
  "tattoo.prices.minimum": "Mínimo {amount} €",
  "tattoo.prices.hourly": "{amount} € por hora",
  "tattoo.prices.dayRate": "{amount} € por dia",
  "tattoo.prices.deposit": "Sinal de {amount} €",
  "tattoo.prices.refundable": "Reembolsável",
  "tattoo.prices.nonRefundable": "Não reembolsável",
  "tattoo.prices.cancellation": "Reagendamento e cancelamento",
  "tattoo.prices.touchUps_one": "Retoques grátis até {count} mês",
  "tattoo.prices.touchUps_other": "Retoques grátis até {count} meses",
  "tattoo.comfort.chosen_name_pronouns":
    "Nome e pronomes escolhidos nos formulários",
  "tattoo.comfort.private_room": "Sala privada",
  "tattoo.comfort.breaks_any_time": "Pausas sempre que precisares",
  "tattoo.comfort.numbing_cream_welcome": "Creme anestésico bem-vindo",
  "tattoo.comfort.bring_someone": "Podes trazer alguém contigo",
  "tattoo.comfort.trauma_informed": "Atenção ao trauma",
  "tattoo.comfort.sensory_friendly":
    "Sessões adaptadas a sensibilidades sensoriais",
  "tattoo.comfort.body_neutral_size_inclusive":
    "Neutro quanto ao corpo e inclusivo de todos os tamanhos",
  "tattoo.comfort.step_free_access": "Acesso sem degraus",
  "tattoo.comfort.gender_neutral_toilet":
    "Casa de banho neutra em termos de género",
  "tattoo.hygiene.single_use_needles": "Agulhas descartáveis",
  "tattoo.hygiene.licensed_studio": "Estúdio licenciado",
  "tattoo.hygiene.autoclave_sterilisation": "Esterilização em autoclave",
  "tattoo.hygiene.vegan_inks": "Tintas veganas",
  "tattoo.hygiene.bloodborne_pathogens_training":
    "Formação em agentes patogénicos transmitidos pelo sangue",
  "tattoo.spots.showPast": "Mostrar anteriores",
  "tattoo.spots.hidePast": "Esconder anteriores",
  "tattoo.spots.range": "{start} a {end}",
  "tattoo.spots.type.guest_spot": "Guest spot",
  "tattoo.spots.type.convention": "Convenção",
  "tattoo.flashDays.seeEvent": "Ver o evento",
  "tattoo.flashDays.moreDetails": "Mais detalhes",
  "tattoo.shop.buyOn": "Comprar em {domain}",
  "tattoo.shop.type.print": "Estampa",
  "tattoo.shop.type.flash_sheet": "Folha de flash",
  "tattoo.shop.type.sticker": "Autocolante",
  "tattoo.shop.type.merch": "Merchandising",
  "tattoo.shop.type.other": "Outro",
  "tattoo.lineage.since": "A tatuar desde {year}",
  "tattoo.lineage.apprentices": "Aceita aprendizes",
  "tattoo.lineage.teaches": "Ensina",
  "tattoo.gallery.photoFallback": "Foto do estúdio",
  "tattoo.project.sessionsLabel": "Sessões de {title}",
  "tattoo.lineage.trainedWith": "Formação com",
  "tattoo.block.flash.heading": "Flash",
  "tattoo.block.flash.empty":
    "Adiciona os desenhos que as pessoas podem marcar.",
  "tattoo.block.flash.action": "Adicionar flash",
  "tattoo.block.healed.heading": "Trabalhos cicatrizados",
  "tattoo.block.healed.empty": "Mostra como as tuas tatuagens assentam.",
  "tattoo.block.healed.action": "Adicionar trabalho cicatrizado",
  "tattoo.block.scarWork.heading": "Afirmação de género e cicatrizes",
  "tattoo.block.scarWork.empty":
    "Diz o que ofereces para cicatrizes, com ou sem fotos.",
  "tattoo.block.scarWork.action": "Descrever o trabalho com cicatrizes",
  "tattoo.block.coverUps.heading": "Coberturas e retrabalhos",
  "tattoo.block.coverUps.empty": "Mostra um antes e depois.",
  "tattoo.block.coverUps.action": "Adicionar cobertura",
  "tattoo.block.projects.heading": "Projetos em curso",
  "tattoo.block.projects.empty":
    "Acompanha uma manga ou umas costas sessão a sessão.",
  "tattoo.block.projects.action": "Adicionar projeto",
  "tattoo.block.wannaDos.heading": "Quero tatuar",
  "tattoo.block.wannaDos.empty": "Desenhos que adorarias tatuar.",
  "tattoo.block.wannaDos.action": "Adicionar desenho",
  "tattoo.block.styles.heading": "Estilos",
  "tattoo.block.styles.empty": "Indica os teus estilos e o que não tatuas.",
  "tattoo.block.styles.action": "Adicionar estilos",
  "tattoo.block.booking.heading": "Como marcar",
  "tattoo.block.booking.empty": "Diz como te contactar e o que enviar.",
  "tattoo.block.booking.action": "Definir como marcar",
  "tattoo.block.prices.heading": "Preços e políticas",
  "tattoo.block.prices.empty": "Partilha o teu mínimo, o sinal e as regras.",
  "tattoo.block.prices.action": "Adicionar preços",
  "tattoo.block.comfort.heading": "Conforto e acessibilidade",
  "tattoo.block.comfort.empty": "Diz o que torna uma sessão mais fácil.",
  "tattoo.block.comfort.action": "Adicionar opções de conforto",
  "tattoo.block.hygiene.heading": "Higiene e credenciais",
  "tattoo.block.hygiene.empty": "Mostra as tuas práticas e licenças.",
  "tattoo.block.hygiene.action": "Adicionar detalhes de higiene",
  "tattoo.block.aftercare.heading": "Cuidados depois",
  "tattoo.block.aftercare.empty":
    "Guia as pessoas na cicatrização, passo a passo.",
  "tattoo.block.aftercare.action": "Adicionar um passo de cuidados",
  "tattoo.block.guestSpots.heading": "Guest spots e convenções",
  "tattoo.block.guestSpots.empty": "Diz onde vais estar a seguir.",
  "tattoo.block.guestSpots.action": "Adicionar guest spot",
  "tattoo.block.flashDays.heading": "Flash days e angariações",
  "tattoo.block.flashDays.empty": "Lista flash days e causas para que tatuas.",
  "tattoo.block.flashDays.action": "Adicionar flash day",
  "tattoo.block.shop.heading": "Loja",
  "tattoo.block.shop.empty": "Liga estampas e folhas de flash da tua loja.",
  "tattoo.block.shop.action": "Adicionar artigo",
  "tattoo.block.gallery.heading": "Galeria de fotos",
  "tattoo.block.gallery.empty": "Mostra o teu estúdio e como trabalhas.",
  "tattoo.block.gallery.action": "Adicionar fotos",
  "tattoo.block.lineage.heading": "Aprendizagem e ensino",
  "tattoo.block.lineage.empty": "Diz com quem aprendeste e o que ensinas.",
  "tattoo.block.lineage.action": "Adicionar a tua história",
  "tattoo.block.faq.heading": "Perguntas frequentes",
  "tattoo.block.faq.empty": "Responde ao que as pessoas perguntam sempre.",
  "tattoo.block.faq.action": "Adicionar uma pergunta",
  "tattooItem.flashAvailability.label": "Disponibilidade",
  "tattooItem.flashAvailability.available": "Disponível",
  "tattooItem.flashAvailability.claimed": "Reservado",
  "tattooItem.flashAvailability.repeatable": "Repetível",
  "tattooItem.size.label": "Tamanho",
  "tattooItem.size.placeholder": "8 cm",
  "tattooItem.price.label": "Preço",
  "tattooItem.price.placeholder": "120",
  "tattooItem.placements.label": "Locais no corpo",
  "tattooItem.placements.placeholder": "antebraço, gémeo",
  "tattooItem.placements.helper": "Separa com vírgulas",
  "tattooItem.healedFor.label": "Cicatrizada há",
  "tattooItem.healedFor.placeholder": "2 anos",
  "tattooItem.placement.label": "Local no corpo",
  "tattooItem.placement.placeholder": "Parte superior do braço",
  "tattooItem.skinTone.label": "Tom de pele",
  "tattooItem.skinTone.helper":
    "Aparece como uma pequena etiqueta para as pessoas verem a tua gama",
  "tattooItem.skinTone.notSaid": "Não indicado",
  "tattooItem.skinTone.light": "Claro",
  "tattooItem.skinTone.medium": "Médio",
  "tattooItem.skinTone.deep": "Escuro",
  "tattooItem.coverUpType.label": "Tipo",
  "tattooItem.coverUpType.cover_up": "Cobertura",
  "tattooItem.coverUpType.rework": "Retrabalho",
  "tattooItem.beforePhoto.label": "Foto de antes",
  "tattooItem.afterPhoto.placeholder": "Adicionar a foto de depois",
  "tattooItem.scarWorkType.label": "Tipo",
  "tattooItem.scarWorkType.top_surgery": "Cicatrizes de cirurgia de topo",
  "tattooItem.scarWorkType.areola": "Aréola",
  "tattooItem.scarWorkType.self_harm": "Cicatrizes de autolesão",
  "tattooItem.scarWorkType.stretch_marks": "Estrias",
  "tattooItem.scarWorkType.other": "Outro",
  "tattooItem.spotType.label": "Tipo",
  "tattooItem.spotType.guest_spot": "Guest spot",
  "tattooItem.spotType.convention": "Convenção",
  "tattooItem.endDate.label": "Último dia",
  "tattooItem.cause.label": "Causa",
  "tattooItem.cause.placeholder": "Receitas para a ILGA Portugal",
  "tattooItem.shopType.label": "Tipo",
  "tattooItem.shopType.print": "Estampa",
  "tattooItem.shopType.flash_sheet": "Folha de flash",
  "tattooItem.shopType.sticker": "Autocolante",
  "tattooItem.shopType.merch": "Merchandising",
  "tattooItem.shopType.other": "Outro",
  "tattooItem.consent.label":
    "A pessoa que tatuei aceitou que esta foto seja partilhada no QueerPulse",
  "tattooItem.consent.helper":
    "Corta as caras e tudo o que possa identificar a pessoa.",
  "tattooItem.consent.legacy":
    "Guardada antes de existirem as marcas de consentimento. Marca para confirmar.",
  "tattooItem.blur.label": "Desfocar até tocares",
  "tattooItem.blur.helper": "Quem visita toca em Mostrar foto para a ver.",
  "tattooItem.galleryHelper":
    "Para tatuagens em clientes, usa Trabalhos cicatrizados para poderes confirmar o consentimento.",
  "tattooItem.nudge.beforePhotoMissing":
    "Adiciona outra vez a foto de antes para quem visita ver a mudança",
  "tattooItem.nudge.confirmConsent": "Confirmar consentimento",
  "tattooItem.nudge.confirmConsentHint":
    "Abre esta foto para confirmares que a pessoa aceitou",
  "tattooItem.sessions.label": "Sessões",
  "tattooItem.sessions.add": "Adicionar sessão",
  "tattooItem.sessions.remove": "Remover sessão",
  "tattooItem.sessions.full": "Máximo de 12 sessões",
  "tattooItem.sessions.number": "Sessão {number}",
  "tattooItem.sessions.date": "Dia",
  "tattooItem.sessions.note": "Nota",
  "tattooItem.sessions.notePlaceholder": "Linhas feitas, sombreado a seguir",
  "tattooItem.event.label": "Ligar a um evento",
  "tattooItem.event.none": "Sem evento",
  "tattooItem.event.option": "{title} · {date}",
  "tattooItem.event.linkedFallback": "Ligado a um evento",
  "tattooItem.event.remove": "Remover ligação",
  "tattooItem.event.loading": "A carregar os teus eventos",
  "tattooItem.event.empty":
    "Ainda não há eventos para ligar. Aqui aparecem os eventos que organizas, co-organizas ou em que atuas.",
  "tattooItem.event.error":
    "Os teus eventos não carregaram. Podes na mesma indicar a data e o local.",
  "tattooItem.event.helper": "Escolher um evento preenche a data e o local.",
  "tattooItem.status.needsAfterPhoto": "Adiciona a foto de depois para guardar",
  "tattooItem.status.needsBeforePhoto": "Adiciona a foto de antes para guardar",
  "tattooItem.status.needsSession":
    "Adiciona a foto de uma sessão para guardar",
  "tattooItem.status.tooManySessions": "Fica pelas 12 sessões para guardar",
  "tattooItem.status.needsDate": "Escolhe uma data para guardar",
  "tattooItem.status.needsType": "Escolhe um tipo para guardar",
  "tattooItem.status.endBeforeStart": "Termina no primeiro dia ou depois",
  "tattooItem.status.needsBuyLink":
    "Adiciona um link de compra que comece por https://",
  "tattooItem.status.priceInvalid": "Usa um preço como 120 ou 32,50",
  "tattooItem.status.needsConsent":
    "Marca a caixa de consentimento para guardar",
  "skinBlock.tattoo.chapter.booking.title": "Marcações",
  "skinBlock.tattoo.chapter.booking.lede":
    "Estado da agenda, como marcar, os teus estilos e onde tatuas.",
  "skinBlock.tattoo.chapter.flash.title": "Flash",
  "skinBlock.tattoo.chapter.flash.lede":
    "Desenhos que ofereces e os que adorarias tatuar.",
  "skinBlock.tattoo.chapter.healed.title": "Trabalhos cicatrizados",
  "skinBlock.tattoo.chapter.healed.lede":
    "Como o teu trabalho cicatriza e peças que levam várias sessões.",
  "skinBlock.tattoo.chapter.scarCoverUps.title": "Cicatrizes e coberturas",
  "skinBlock.tattoo.chapter.scarCoverUps.lede":
    "O trabalho que clientes queer procuram e raramente encontram.",
  "skinBlock.tattoo.chapter.prices.title": "Preços e políticas",
  "skinBlock.tattoo.chapter.prices.lede":
    "Quanto custa e as regras à volta disso.",
  "skinBlock.tattoo.chapter.care.title": "Cuidados",
  "skinBlock.tattoo.chapter.care.lede": "Conforto, higiene e cuidados depois.",
  "skinBlock.tattoo.chapter.outAndAbout.title": "Fora do estúdio",
  "skinBlock.tattoo.chapter.outAndAbout.lede":
    "Guest spots, convenções, flash days e a tua loja.",
  "skinBlock.tattoo.chapter.about.title": "Sobre",
  "skinBlock.tattoo.chapter.about.lede":
    "Com quem aprendeste, perguntas frequentes e o teu espaço.",
  "skinBlock.tattoo.group.booksStatus": "Estado da agenda",
  "skinBlock.tattoo.group.howToBook": "Como marcar",
  "skinBlock.tattoo.group.styles": "Estilos e especialidades",
  "skinBlock.tattoo.group.whereITattoo": "Onde tatuo",
  "skinBlock.tattoo.group.scarIntro": "O que ofereces para cicatrizes",
  "skinBlock.tattoo.group.rates": "Tarifas",
  "skinBlock.tattoo.group.deposit": "Sinal",
  "skinBlock.tattoo.group.cancellation": "Reagendamento e cancelamento",
  "skinBlock.tattoo.group.touchUps": "Retoques",
  "skinBlock.tattoo.group.comfort": "Conforto e acessibilidade",
  "skinBlock.tattoo.group.hygiene": "Higiene e credenciais",
  "skinBlock.tattoo.group.lineage": "Aprendizagem e ensino",
  "skinBlock.tattoo.group.faq": "Perguntas frequentes",
  "skinBlock.tattoo.group.gallery": "Galeria de fotos",
  "skinBlock.tattoo.group.galleryHelper":
    "Fotos do estúdio, do processo e do espaço. Para tatuagens em clientes, usa Trabalhos cicatrizados para poderes confirmar o consentimento.",
  "skinBlock.tattoo.tattoo.title": "Estado da agenda",
  "skinBlock.tattoo.tattooBooking.title": "Como marcar",
  "skinBlock.tattoo.tattooStyles.title": "Estilos e especialidades",
  "skinBlock.tattoo.venue.title": "Onde tatuo",
  "skinBlock.tattoo.tattooStudio.title": "Detalhes do estúdio",
  "skinBlock.tattoo.tattooScarWork.title": "Trabalho com cicatrizes",
  "skinBlock.tattoo.tattooPrices.title": "Preços e políticas",
  "skinBlock.tattoo.tattooComfort.title": "Conforto e acessibilidade",
  "skinBlock.tattoo.tattooHygiene.title": "Higiene e credenciais",
  "skinBlock.tattoo.tattooLineage.title": "Aprendizagem e ensino",
  "skinBlock.tattoo.faq.title": "Perguntas frequentes",
  "skinBlock.tattoo.tattoo.status": "Estado",
  "skinBlock.tattoo.tattoo.nextOpening": "Próxima abertura",
  "skinBlock.tattoo.tattoo.waitNote":
    "O que as pessoas veem enquanto tens lista de espera",
  "skinBlock.tattoo.tattoo.waitNotePlaceholder":
    "Cerca de seis semanas neste momento",
  "skinBlock.tattoo.tattooBooking.route": "Como as pessoas marcam",
  "skinBlock.tattoo.tattooBooking.email": "Email para marcações",
  "skinBlock.tattoo.tattooBooking.formUrl": "Link do formulário de marcação",
  "skinBlock.tattoo.tattooBooking.whatToSend": "O que enviar",
  "skinBlock.tattoo.tattooBooking.consultation": "Consulta",
  "skinBlock.tattoo.tattooBooking.replyTime": "Tempo de resposta",
  "skinBlock.tattoo.tattooBooking.replyTimePlaceholder": "Numa semana",
  "skinBlock.tattoo.tattooStyles.styles": "Estilos",
  "skinBlock.tattoo.tattooStyles.customPlaceholder": "Adiciona um estilo teu",
  "skinBlock.tattoo.tattooStyles.colour": "Cor",
  "skinBlock.tattoo.tattooStyles.minSize": "Tamanho mínimo",
  "skinBlock.tattoo.tattooStyles.minSizePlaceholder": "5 cm",
  "skinBlock.tattoo.tattooStyles.doesNotDo": "O que não tatuo",
  "skinBlock.tattoo.tattooStyles.doesNotDoPlaceholder": "Sem mãos nem pescoços",
  "skinBlock.tattoo.venue.name": "Nome do estúdio",
  "skinBlock.tattoo.venue.lines": "Morada",
  "skinBlock.tattoo.tattooStudio.city": "Cidade",
  "skinBlock.tattoo.tattooStudio.cityPlaceholder": "Lisboa",
  "skinBlock.tattoo.tattooStudio.isPrivateStudio": "Estúdio privado",
  "skinBlock.tattoo.tattooStudio.isByAppointmentOnly": "Só por marcação",
  "skinBlock.tattoo.tattooScarWork.intro":
    "O que ofereço e como trabalho com cicatrizes",
  "skinBlock.tattoo.tattooScarWork.hasFreeConsult": "Consulta grátis",
  "skinBlock.tattoo.tattooScarWork.hasReducedPrice":
    "Preço reduzido para coberturas de cicatrizes",
  "skinBlock.tattoo.tattooScarWork.reducedPriceNote": "Sobre o preço reduzido",
  "skinBlock.tattoo.tattooPrices.minimum": "Mínimo",
  "skinBlock.tattoo.tattooPrices.hourly": "Por hora",
  "skinBlock.tattoo.tattooPrices.dayRate": "Por dia",
  "skinBlock.tattoo.tattooPrices.deposit.amount": "Sinal",
  "skinBlock.tattoo.tattooPrices.deposit.isRefundable": "Reembolsável",
  "skinBlock.tattoo.tattooPrices.deposit.note": "Sobre o sinal",
  "skinBlock.tattoo.tattooPrices.cancellation": "Reagendamento e cancelamento",
  "skinBlock.tattoo.tattooPrices.touchUps.isFree": "Retoques grátis",
  "skinBlock.tattoo.tattooPrices.touchUps.months": "Durante",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_1": "Durante 1 mês",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_2": "Durante 2 meses",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_3": "Durante 3 meses",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_6": "Durante 6 meses",
  "skinBlock.tattoo.tattooPrices.touchUpMonths_12": "Durante 12 meses",
  "skinBlock.tattoo.tattooComfort.options": "Opções de conforto",
  "skinBlock.tattoo.tattooComfort.note": "Sobre o conforto",
  "skinBlock.tattoo.tattooHygiene.practices": "Práticas",
  "skinBlock.tattoo.tattooLineage.trainedWith": "Formação com",
  "skinBlock.tattoo.tattooLineage.trainedWithPlaceholder":
    "Aprendiz na Casa Tinta com o Rui M.",
  "skinBlock.tattoo.tattooLineage.tattooingSince": "A tatuar desde",
  "skinBlock.tattoo.tattooLineage.tattooingSincePlaceholder": "2016",
  "skinBlock.tattoo.tattooLineage.isTakingApprentices": "Aceito aprendizes",
  "skinBlock.tattoo.tattooLineage.apprenticeNote": "Sobre aprendizagens",
  "skinBlock.tattoo.tattooLineage.teaches": "Ensino",
  "skinBlock.tattoo.tattooLineage.teachesPlaceholder":
    "Seminário de linhas num estúdio convidado",
  "skinBlock.tattoo.faq.add": "Adicionar uma pergunta",
  "skinBlock.tattoo.faq.question": "Pergunta",
  "skinBlock.tattoo.faq.questionPlaceholder": "Tatuas mãos?",
  "skinBlock.tattoo.faq.answer": "Resposta",
  "tattooItem.flashAvailability.notSet": "Por definir",
  "tattooItem.sessions.removeNumbered": "Remover sessão {number}",
  "tattoo.project.previousSessions": "Sessões anteriores",
  "tattoo.project.nextSessions": "Sessões seguintes",
  // Studio landing v2 (2026-10-28)
  "foundingArtist.badge": "Artista da fundação",
  // Editor de concertos (GigRowGroup, GigRow, GigItemDrawer, GigLivePreview).
  // As etiquetas de estado reutilizam `richField.gigState.option.*`.
  "gigEditor.group.upcoming": "Próximos",
  "gigEditor.group.past": "Passados",
  "gigEditor.upcoming.empty":
    "Ainda não tens concertos marcados. Acrescenta o próximo quando estiver confirmado.",
  "gigEditor.past.show_one": "Mostrar {count} concerto passado",
  "gigEditor.past.show_other": "Mostrar {count} concertos passados",
  "gigEditor.past.hide": "Esconder concertos passados",
  "gigEditor.add": "Acrescentar concerto",
  "gigEditor.save": "Guardar concerto",
  "gigEditor.drawer.addTitle": "Acrescentar concerto",
  "gigEditor.drawer.editTitle": "Editar concerto",
  "gigEditor.row.doors": "Portas {time}",
  "gigEditor.row.tickets": "Bilhetes",
  "gigEditor.row.ticketInvalid": "O link de bilhetes precisa de https://",
  "gigEditor.row.noDate": "Sem data",
  "gigEditor.row.spotlight": "Destaque",
  "gigEditor.row.today": "Hoje",
  "gigEditor.field.name.label": "Nome do concerto",
  "gigEditor.field.name.placeholder": "Sessão tardia no Pátio",
  "gigEditor.field.city.label": "Cidade",
  "gigEditor.field.city.placeholder": "Lisboa",
  "gigEditor.field.date.label": "Data",
  "gigEditor.field.doors.label": "Abertura de portas",
  "gigEditor.field.venue.label": "Local",
  "gigEditor.field.venue.placeholder": "O Pátio",
  "gigEditor.field.status.label": "Estado",
  "gigEditor.field.ticket.label": "Link de bilhetes",
  "gigEditor.field.ticket.helper":
    "Quem toca no concerto na tua página compra os bilhetes aqui.",
  "gigEditor.field.ticket.error":
    "O link de bilhetes tem de começar por https://",
  "gigEditor.field.eventLink.label": "Link da página do evento",
  "gigEditor.field.eventLink.helper":
    "Opcional. A faixa de Destaque da tua página liga a esta página.",
  "gigEditor.field.poster.label": "Cartaz",
  "gigEditor.field.poster.add": "Acrescentar cartaz",
  "gigEditor.field.poster.change": "Mudar cartaz",
  "gigEditor.field.poster.helper":
    "Aparece ao lado deste concerto no teu editor. Uma imagem vertical fica melhor.",
  "gigEditor.preview.title": "Pré-visualização em direto",
  "gigEditor.preview.editor": "No teu editor",
  "gigEditor.preview.page": "Na tua página",
  "gigEditor.preview.venueNote":
    "O local aparece na barra Próximo concerto da tua página. O cartaz aparece só na linha do teu editor.",
  "gigEditor.preview.show": "Mostrar pré-visualização",
  "gigEditor.preview.hide": "Esconder pré-visualização",
  "gigEditor.preview.untitled": "Concerto sem nome",
  "gigEditor.preview.emptyHint":
    "O teu concerto aparece aqui à medida que preenches",
  "gigEditor.status.needsDate": "Escolhe a data do concerto para guardar",
  "gigEditor.status.badTicketLink":
    "O link de bilhetes tem de começar por https://",

  // Persona type change
  "kindChange.label": "Tipo",
  "kindChange.help":
    "Escolhe outro tipo do grupo {family}. O identificador, os seguidores, os créditos e as publicações ficam com esta persona.",
  "kindChange.helpGeneric":
    "Escolhe o tipo que descreve esta persona. Depois disso, podes mudá-lo para outro tipo do mesmo grupo.",
  "kindChange.onlyType":
    "{kind} é o único tipo do grupo {family}, por isso esta persona mantém-no.",
  "kindChange.open": "Mudar tipo",
  "kindChange.close": "Fechar lista de tipos",
  "kindChange.saveFirst":
    "Guarda ou descarta as tuas alterações primeiro e depois muda o tipo.",
  "kindChange.confirm.title": "Mudar o tipo para {kind}?",
  "kindChange.confirm.action": "Mudar tipo",
  "kindChange.confirm.hidden_one": "{sections} deixa de aparecer.",
  "kindChange.confirm.hidden_other": "{sections} deixam de aparecer.",
  "kindChange.confirm.appearing_one": "{sections} passa a aparecer.",
  "kindChange.confirm.appearing_other": "{sections} passam a aparecer.",
  "kindChange.confirm.staying_one": "{sections} continua.",
  "kindChange.confirm.staying_other": "{sections} continuam.",
  "kindChange.confirm.noSectionChange": "Todas as secções ficam como estão.",
  "kindChange.confirm.keepsContent":
    "Nada é apagado. Se voltares a {currentKind}, as secções escondidas regressam tal como estavam.",
  "kindChange.successToast": "Tipo mudado para {kind}.",
  "kindChange.error.action": "Não foi possível mudar o tipo",
  "kindChange.error.unchanged": "Esta persona já é do tipo {kind}.",
  "kindChange.error.otherFamily":
    "{kind} pertence ao grupo {requestedFamily} e esta persona está no grupo {currentFamily}. Escolhe um tipo do grupo {currentFamily}.",
  "kindChange.error.studioNoFormat_one":
    "Esta persona tem 1 lançamento no Studio e o tipo {kind} não publica no Studio. Desagenda-o, despublica-o ou apaga-o primeiro.",
  "kindChange.error.studioNoFormat_other":
    "Esta persona tem {count} lançamentos no Studio e o tipo {kind} não publica no Studio. Desagenda-os, despublica-os ou apaga-os primeiro.",
  "kindChange.error.studioOtherFormat_one":
    "Esta persona tem 1 lançamento no Studio e o tipo {kind} publica outro formato no Studio. Desagenda-o, despublica-o ou apaga-o primeiro.",
  "kindChange.error.studioOtherFormat_other":
    "Esta persona tem {count} lançamentos no Studio e o tipo {kind} publica outro formato no Studio. Desagenda-os, despublica-os ou apaga-os primeiro.",
  "kindChange.error.studioTakenDown_one":
    "A nossa equipa retirou um lançamento desta persona do Studio. Fala com a nossa equipa antes de mudares o tipo.",
  "kindChange.error.studioTakenDown_other":
    "A nossa equipa retirou {count} lançamentos desta persona do Studio. Fala com a nossa equipa antes de mudares o tipo.",
  "itemEditor.collaboratorsUnlinkedNote":
    "Esta persona é autónoma, por isso as pessoas que creditas aqui ficam fora da página pública. As personas creditadas continuam a aparecer.",
  "itemEditor.collaboratorsOwnerCreditRefused":
    "Uma persona autónoma não pode creditar-te a ti nem a quem a gere contigo pelo nome de membro. Tira esse crédito e guarda outra vez.",
  // Cinema follow-ups: films on persona pages
  "section.cinemaFilms": "Filmes",
  "hero.openCinemaPage": "Abrir a página de realizador no Cinema",
  "cinema.filmMeta": "{year} · {roles}",
  "cinema.filmsAria": "Filmes no Cinema",
  "cinema.panelTitle": "Os teus filmes do Cinema aparecem aqui automaticamente",
  "cinema.panelBody":
    "Os filmes do Cinema que creditam esta persona aparecem por cima dos itens que adicionas aqui.",
  "cinema.panelCta": "Abrir os meus créditos no Cinema",
};
