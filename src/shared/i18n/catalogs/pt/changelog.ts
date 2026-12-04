import type { Catalog } from "../../types";

/**
 * Changelog: pt-PT inclusivo. Mesmas chaves que `en/changelog.ts`: a estrutura
 * da página, os títulos das versões, as etiquetas "Ver X" e as entradas com data
 * de 1 de outubro de 2026 em diante.
 */
export const changelog: Catalog = {
  // ── Registo de alterações — chrome da página. As 18 entradas datadas
  //    (título/corpo/tag) são notas de lançamento históricas — ficam em
  //    inglês por causa do volume; sinalizado no relatório em vez de feito
  //    à pressa.
  "changelog.hero.backLabel": "Roteiro",
  "changelog.meta.title":
    "Registo de alterações da QueerPulse: o que mudou, e quando",
  "changelog.meta.description":
    "Todas as atualizações da QueerPulse, da mais recente para a mais antiga, das novidades às pequenas correções, para saberes sempre o que é diferente e porquê.",
  "changelog.hero.eyebrow": "Registo de alterações da plataforma",
  "changelog.hero.title": "O que <em>mudou,</em>",
  "changelog.hero.titleLine2": "e quando.",
  "changelog.hero.sub":
    "Todas as atualizações da QueerPulse, da mais recente para a mais antiga. Publicamos as alterações aqui para saberes sempre o que é diferente e porquê. Nada acontece sem ficar registado.",
  "changelog.hero.backText": "Voltar ao Roteiro",
  "changelog.filterAria": "Filtrar atualizações por tipo",
  "changelog.filter.all": "Tudo",
  "changelog.filter.feature": "Funcionalidades",
  "changelog.filter.improvement": "Melhorias",
  "changelog.filter.infrastructure": "Infraestrutura",
  "changelog.filter.fix": "Correções",
  "changelog.controls.expandAll": "Abrir tudo",
  "changelog.controls.collapseAll": "Fechar tudo",
  "changelog.release.highlights": "Destaques",
  "changelog.release.count.feature_one": "{count} funcionalidade",
  "changelog.release.count.feature_other": "{count} funcionalidades",
  "changelog.release.count.improvement_one": "{count} melhoria",
  "changelog.release.count.improvement_other": "{count} melhorias",
  "changelog.release.count.fix_one": "{count} correção",
  "changelog.release.count.fix_other": "{count} correções",
  "changelog.release.count.infrastructure_one":
    "{count} alteração de infraestrutura",
  "changelog.release.count.infrastructure_other":
    "{count} alterações de infraestrutura",
  // Release headlines, one per shipping day (see changelogReleases.ts).
  "changelog.releases.2026-12-04.headline":
    "As listas de espera ficam no espaço e as ações só para a equipa da comunidade dizem porquê.",
  "changelog.entries.community-states-answer-the-same.title":
    "Comunidades arquivadas e em pausa respondem da mesma forma em todo o lado",
  "changelog.entries.community-states-answer-the-same.body":
    "Qualquer alteração numa comunidade arquivada recebe agora a mesma resposta de só leitura, uma comunidade em pausa também suspende aprovações de entrada e publicações no fórum, e o chat recusa contas suspensas logo ao ligar.",
  "changelog.entries.staff-only-community-actions-say-why.title":
    "Ações só para a equipa da comunidade dizem porquê",
  "changelog.entries.staff-only-community-actions-say-why.body":
    "Quando uma ação precisa de um dono ou moderador da comunidade, a mensagem agora diz isso e já não mostra um erro genérico.",
  "changelog.entries.waitlists-follow-spaces.title":
    "As listas de espera ficam no espaço",
  "changelog.entries.waitlists-follow-spaces.body":
    "Quem saiu de um espaço mantém o lugar na lista de espera, e as páginas de persona escondem eventos removidos.",
  "changelog.releases.2026-12-03.headline":
    "A página inicial mostra todas as secções depois de cada atualização, mesmo sem sessão.",
  "changelog.entries.space-events-stay-inside.title":
    "Os eventos de um espaço ficam no espaço",
  "changelog.entries.space-events-stay-inside.body":
    "Lembretes, avisos de alteração ou cancelamento e as presenças no perfil chegam só a quem está no espaço.",
  "changelog.entries.removed-events-stay-hidden.title":
    "Eventos removidos ficam escondidos e links de filmes ganham cartão",
  "changelog.entries.removed-events-stay-hidden.body":
    "Os eventos que a moderação removeu saem das listas de guardados, de presenças e passados, das caixas de entrada dos locais e dos cartões de comunidade, os eventos de um espaço chegam só a quem lá está, os links de filmes mostram o cartão nos fóruns e nas pré-visualizações de partilha, e os envios parados terminam ao fim de um minuto.",
  "changelog.entries.persona-film-cards-steadier-vj.title":
    "Cartões de filmes nos posts de personas e ecrãs de VJ mais estáveis",
  "changelog.entries.persona-film-cards-steadier-vj.body":
    "Um post de persona com um link de filme mostra agora o cartão, e os ecrãs de VJ voltam a ligar-se quando o servidor falha.",
  "changelog.entries.small-fixes-events-quizzes-pushes.title":
    "Linhas de eventos e quizzes mais arrumados",
  "changelog.entries.small-fixes-events-quizzes-pushes.body":
    "Os eventos perdem um espaço a mais, os quizzes guardados deixam de parecer por guardar e o Vamos juntes vem em português.",
  "changelog.entries.event-hosts-see-real-counts.title":
    "Números reais de convidados para quem organiza",
  "changelog.entries.event-hosts-see-real-counts.body":
    "Quem organiza vê o número real de convidados ou o motivo de faltar, as notificações de tópicos e de casas seguem os teus interruptores, e a exportação dos teus dados inclui agora as mensagens que fixaste e as versões dos teus artigos.",
  "changelog.entries.featured-member-pronouns.title":
    "Pronomes ao lado dos membros em destaque",
  "changelog.entries.featured-member-pronouns.body":
    "Na página inicial, o membro em destaque mostra agora os pronomes ao lado do nome, como no perfil.",
  "changelog.entries.homepage-faces-load-every-time.title":
    "Os rostos da Lisboa queer aparecem em todas as visitas",
  "changelog.entries.homepage-faces-load-every-time.body":
    "Sem sessão iniciada, as secções em destaque da página inicial ficam visíveis depois de atualizares.",
  "changelog.releases.2026-12-02.headline":
    "O Cinema em toda a QueerPulse, bloqueios que valem em todo o lado e personas autónomas privadas.",
  "changelog.entries.member-photos-members-only.title":
    "As fotos dos membros agora são só para membros",
  "changelog.entries.member-photos-members-only.body":
    "Fotos e imagens do chat só abrem para membros com sessão iniciada, e as páginas públicas mostram cópias próprias.",
  "changelog.entries.place-photos-hold-on-first-load.title":
    "As fotos dos locais aparecem junto com a página",
  "changelog.entries.place-photos-hold-on-first-load.body":
    "Quando abres a página de um local por um link ou depois de recarregar, as fotos aparecem logo junto com o resto.",
  "changelog.entries.loading-screen-shows-the-new-logo.title":
    "Os ecrãs de carregamento mostram o novo logótipo",
  "changelog.entries.loading-screen-shows-the-new-logo.body":
    "Enquanto uma página carrega, o logótipo da QueerPulse brilha suavemente e os seus anéis pulsam a partir do centro.",
  "changelog.entries.event-stories-cleaner-layout.title":
    "As stories de eventos no Instagram ficam mais limpas",
  "changelog.entries.event-stories-cleaner-layout.body":
    "O logótipo sai, vês mais da foto do evento, e os detalhes por baixo ganham espaço e ajustam-se ao título.",
  "changelog.entries.marketing-messages-library.title":
    "O admin guarda as nossas mensagens de divulgação num só sítio",
  "changelog.entries.marketing-messages-library.body":
    "Uma secção de Marketing guarda o pitch, as apresentações e os convites a artistas em inglês e português, prontos a copiar.",
  "changelog.entries.upright-type-everywhere.title":
    "O texto da QueerPulse fica direito",
  "changelog.entries.upright-type-everywhere.body":
    "Títulos, legendas e citações deixam o itálico, e o logótipo e o itálico que aplicas mantêm-no.",
  "changelog.entries.landing-add-panel-roomier.title":
    "Adicionar alguém à página inicial tem mais espaço",
  "changelog.entries.landing-add-panel-roomier.body":
    "No Admin, o painel abre largo sobre a pré-visualização e a caixa da citação cresce enquanto escreves.",
  "changelog.entries.landing-rail-drag-stays-in-the-list.title":
    "Reordenar os destaques da página inicial fica dentro da lista",
  "changelog.entries.landing-rail-drag-stays-in-the-list.body":
    "Uma linha arrastada no editor da página inicial para no fim da lista, e a página deixa de rolar com ela.",
  "changelog.entries.safe-spaces-move-to-the-directory.title":
    "Os espaços seguros vivem agora no diretório local",
  "changelog.entries.safe-spaces-move-to-the-directory.body":
    "A página própria dos espaços seguros e o formulário de nomeação saíram, e os links antigos abrem a página inicial.",
  "changelog.entries.anonymous-post-photos-stay-unlinked.title":
    "As fotos do fórum deixam o teu perfil de fora",
  "changelog.entries.anonymous-post-photos-stay-unlinked.body":
    "Uma foto do fórum que reutilizava a tua foto de perfil passa a ter a sua própria ligação, por isso uma publicação anónima já não pode ser associada ao teu perfil.",
  "changelog.entries.group-chats-say-why-an-action-failed.title":
    "As conversas de grupo dizem porque é que uma ação falhou",
  "changelog.entries.group-chats-say-why-an-action-failed.body":
    "Depois de saíres de um grupo, as reações e o Guardar deixam de aparecer lá, e um fixar ou uma reação recusados dizem-te o motivo.",
  "changelog.entries.pin-errors-say-why.title":
    "Os erros ao fixar dizem porquê",
  "changelog.entries.pin-errors-say-why.body":
    "Quando uma mensagem não pode ser fixada ou desafixada, vês agora a razão em português e em inglês.",
  "changelog.entries.space-staff-see-gated-feed.title":
    "A equipa de uma comunidade vê os seus espaços no feed",
  "changelog.entries.space-staff-see-gated-feed.body":
    "Se ajudas a gerir uma comunidade, as publicações e os tópicos só para membros dos seus espaços chegam agora também ao teu feed.",
  "changelog.entries.event-reminders-show-the-event-photo.title":
    "Os lembretes de eventos mostram a foto do evento",
  "changelog.entries.event-reminders-show-the-event-photo.body":
    "O lembrete de um evento a que vais abre com a capa dele, com um pequeno relógio no canto.",
  "changelog.entries.message-links-say-why-a-chat-wont-open.title":
    "Os links de mensagens dizem porque é que uma conversa não abre",
  "changelog.entries.message-links-say-why-a-chat-wont-open.body":
    "Uma notificação ou link para uma conversa que não podes abrir diz agora que ela não está disponível, e se a ligação falhar, tenta outra vez sozinho.",
  "changelog.entries.mailbox-team-exits-say-why.title":
    "As conversas das caixas de mensagens dizem quando saíste da equipa",
  "changelog.entries.mailbox-team-exits-say-why.body":
    "Se te tirarem da equipa da caixa de mensagens de um negócio, persona ou empresa, as conversas dela dizem-te agora que já não fazes parte da equipa.",
  "changelog.entries.held-threads-tell-their-author.title":
    "Os tópicos em espera dizem a quem os escreveu porquê",
  "changelog.entries.held-threads-tell-their-author.body":
    "Se o teu tópico está à espera que a comunidade deixe de estar arquivada, a página dele diz-te isso e lembra-te que ainda o podes apagar.",
  "changelog.entries.community-mentions-follow-the-community-page.title":
    "As menções a comunidades seguem a página da comunidade",
  "changelog.entries.community-mentions-follow-the-community-page.body":
    "Uma menção a uma comunidade num post, tópico ou mensagem só mostra o nome da comunidade se conseguires abrir a página dela.",
  "changelog.entries.scheduled-threads-wait-while-archived.title":
    "Os tópicos agendados esperam enquanto a comunidade está arquivada",
  "changelog.entries.scheduled-threads-wait-while-archived.body":
    "Um tópico agendado para depois de a comunidade ser arquivada fica escondido até ela deixar de estar arquivada, e quem o escreveu ainda o pode cancelar.",
  "changelog.entries.message-edits-say-why-they-failed.title":
    "As edições de mensagens dizem porque não ficaram guardadas",
  "changelog.entries.message-edits-say-why-they-failed.body":
    "Quando uma edição é recusada, por exemplo depois de fecharem os 15 minutos para editar, vês o motivo na tua língua.",
  "changelog.entries.who-reacted-removes-only-where-you-can-react.title":
    "A lista de quem reagiu só te deixa remover onde podes reagir",
  "changelog.entries.who-reacted-removes-only-where-you-can-react.body":
    "Se já não estás num grupo, a lista de quem reagiu deixa de te oferecer a opção de remover a tua reação lá.",
  "changelog.entries.mentions-name-only-what-you-can-open.title":
    "As tuas menções só mostram o nome do que consegues abrir",
  "changelog.entries.mentions-name-only-what-you-can-open.body":
    "Se um tópico ou uma comunidade foi arquivado ou retirado, ou há um bloqueio entre ti e quem o escreveu, as tuas menções mostram-no sem o nome.",
  "changelog.entries.older-photos-keep-uploader-private.title":
    "As fotos antigas mantêm privado quem as carregou",
  "changelog.entries.older-photos-keep-uploader-private.body":
    "As fotos guardadas num formato de link antigo carregam agora como as outras, sem o id de nenhuma conta no endereço.",
  "changelog.entries.mentions-keep-closed-threads-private.title":
    "As menções mantêm privados os tópicos fechados",
  "changelog.entries.mentions-keep-closed-threads-private.body":
    "Uma menção a um tópico de uma comunidade arquivada ou escondida só mostra o título a quem ainda consegue abrir esse tópico.",
  "changelog.entries.sign-in-shows-the-constellation.title":
    "As estrelas da entrada aparecem na app instalada",
  "changelog.entries.sign-in-shows-the-constellation.body":
    "Ao voltares da Google na app instalada, vais direto para a constelação, sem o ecrã de arranque.",
  "changelog.entries.sign-in-loader-ends-with-a-check.title":
    "Um visto quando o teu feed está pronto",
  "changelog.entries.sign-in-loader-ends-with-a-check.body":
    "Depois de entrares, o ponto laranja ao centro deixa de pulsar e mostra um visto quando tudo está pronto.",
  "changelog.entries.tidier-homepage-on-phones.title":
    "Uma página inicial mais arrumada no telemóvel",
  "changelog.entries.tidier-homepage-on-phones.body":
    "A barra de topo e os filtros das comunidades ficam alinhados e cabem bem em qualquer telemóvel, no modo claro e no escuro.",
  "changelog.entries.one-clear-button-on-faces.title":
    "Um só botão em destaque junto a cada membro",
  "changelog.entries.one-clear-button-on-faces.body":
    "Cada pessoa em destaque tem agora o botão Junta-te à QueerPulse em qualquer ecrã; Explorar pessoas fica contornado.",
  "changelog.entries.closed-community-threads-stay-off-feed.title":
    "Os tópicos de comunidades fechadas ficam fora do teu feed",
  "changelog.entries.closed-community-threads-stay-off-feed.body":
    "Os tópicos e publicações de uma comunidade arquivada ou escondida já não chegam ao teu feed, aos guardados, às fotos nem às notificações quando estás fora dela.",
  "changelog.entries.archived-threads-stay-as-they-are.title":
    "Os tópicos arquivados ficam como estão",
  "changelog.entries.archived-threads-stay-as-they-are.body":
    "Numa comunidade arquivada, nada se pode apagar, os tópicos mantêm os votos, as edições e as respostas aceites como estavam, e continuas a poder ler tudo.",
  "changelog.entries.profile-photo-change-keeps-reused-ones.title":
    "Mudar a foto de perfil mantém-na onde a reutilizaste",
  "changelog.entries.profile-photo-change-keeps-reused-ones.body":
    "Se também usaste a tua foto de perfil antiga numa publicação, evento ou comunidade, mudar a foto de perfil já não a remove de lá.",
  "changelog.entries.more-group-messages-say-why.title":
    "Mais mensagens de grupo dizem porquê",
  "changelog.entries.more-group-messages-say-why.body":
    "As ações de grupo que não podem avançar dizem-te agora a razão, e os grupos do Vamos juntes já não mostram definições que não podes mudar.",
  "changelog.entries.volunteer-decisions-save-cleanly.title":
    "As decisões sobre voluntariado guardam-se sem erro",
  "changelog.entries.volunteer-decisions-save-cleanly.body":
    "Aceitar ou recusar uma pessoa voluntária que entretanto saiu da QueerPulse já não mostra um erro depois de a decisão ficar guardada.",
  "changelog.entries.reused-photos-stay-put.title":
    "As fotos que reutilizas ficam no sítio",
  "changelog.entries.reused-photos-stay-put.body":
    "Trocar a foto de uma publicação, anúncio ou avaliação já não a remove dos outros sítios onde usaste a mesma imagem.",
  "changelog.entries.archived-communities-close-threads.title":
    "Comunidades arquivadas fecham os tópicos do fórum",
  "changelog.entries.archived-communities-close-threads.body":
    "Os tópicos de uma comunidade arquivada ou escondida ficam só para quem é membro, e os de uma comunidade arquivada já não aceitam novas respostas.",
  "changelog.entries.mutual-counts-respect-privacy.title":
    "As contagens em comum respeitam a privacidade",
  "changelog.entries.mutual-counts-respect-privacy.body":
    "As contagens de conexões em comum nos cartões, sugestões e convites deixam de fora quem está escondido de ti.",
  "changelog.entries.group-errors-name-the-reason.title":
    "Os erros dos grupos dizem o que aconteceu",
  "changelog.entries.group-errors-name-the-reason.body":
    "Quando não dá para remover alguém ou mudar um papel num grupo, a mensagem diz-te porquê.",
  "changelog.entries.late-go-together-invites-say-so.title":
    "Convites do Vamos juntes que chegam tarde avisam",
  "changelog.entries.late-go-together-invites-say-so.body":
    "Um convite do Vamos juntes que te chega mais tarde diz agora que foi enviado há algum tempo.",
  "changelog.entries.moved-listings-link-ahead.title":
    "Negócios que mudaram de sítio ligam ao novo anúncio",
  "changelog.entries.moved-listings-link-ahead.body":
    "Ao marcar um anúncio como mudado, podes escolher o teu novo anúncio e a página antiga passa a levar diretamente até lá.",
  "changelog.entries.team-answers-reach-you.title":
    "Sabe quando respondem aos teus convites de equipa",
  "changelog.entries.team-answers-reach-you.body":
    "Agora sabes quando alguém entra, recusa ou sai da tua equipa de voluntariado, e um convite do Go together chega ao teu amigo assim que pode participar.",
  "changelog.entries.cohost-invites-wait.title":
    "Os convites para coanfitriã esperam pela resposta",
  "changelog.entries.cohost-invites-wait.body":
    "Aceitar ou recusar um convite para coanfitriã espera agora pelo servidor, e um aceite recusado fica na página e diz-te porquê.",
  "changelog.entries.private-community-photos-stay-private.title":
    "As fotos das comunidades privadas ficam privadas",
  "changelog.entries.private-community-photos-stay-private.body":
    "As fotos do fórum em comunidades privadas, e as fotos da tua biblioteca usadas em publicações e anúncios, seguem as mesmas regras de acesso da página onde estão.",
  "changelog.entries.hidden-members-leave-counts.title":
    "Quem se escondeu também sai das contagens",
  "changelog.entries.hidden-members-leave-counts.body":
    "As ligações em comum e as contagens de recomendações e seguidores deixam de fora quem se escondeu de ti, te bloqueou ou mantém a rede privada.",
  "changelog.entries.sign-in-stays-signed-in.title":
    "Iniciar sessão mantém a tua sessão iniciada",
  "changelog.entries.sign-in-stays-signed-in.body":
    "Um fim de sessão que não tinha terminado já não pode terminar uma sessão que iniciaste depois.",
  "changelog.entries.blocks-hold-everywhere.title":
    "Os bloqueios valem em eventos, voluntariado e comunidades",
  "changelog.entries.blocks-hold-everywhere.body":
    "Os bloqueios contam agora nas reservas, inscrições de voluntariado e publicações, e quem bloqueaste já não te alcança.",
  "changelog.entries.standalone-personas-stay-private.title":
    "As personas autónomas ficam separadas de ti",
  "changelog.entries.standalone-personas-stay-private.body":
    "As páginas do Studio, o Cinema e os dados de pagamento já não revelam quem gere uma persona autónoma.",
  "changelog.entries.volunteer-teams-ask-first.title":
    "As equipas de voluntariado pedem antes de te juntar",
  "changelog.entries.volunteer-teams-ask-first.body":
    "Quando alguém te põe numa equipa recebes um convite, e só apareces nela depois de aceitares.",
  "changelog.entries.sign-out-signs-you-out.title":
    "Terminar sessão termina mesmo a sessão",
  "changelog.entries.sign-out-signs-you-out.body":
    "Terminar sessão e a saída rápida limpam este dispositivo por completo, e terminar em todo o lado avisa se falhar.",
  "changelog.entries.removed-photos-stop-loading.title":
    "As fotos removidas deixam de carregar de imediato",
  "changelog.entries.removed-photos-stop-loading.body":
    "As fotos de comunidade retiradas deixam logo de aparecer, e os novos links de avatar já não incluem o id da tua conta.",
  "changelog.entries.staff-cant-review-themselves.title":
    "A equipa não pode aprovar os próprios pedidos",
  "changelog.entries.staff-cant-review-themselves.body":
    "Moderação e admins precisam de outra pessoa da equipa para rever a própria verificação, anúncio ou restrição.",
  "changelog.entries.patched-crash-libraries.title":
    "Corrigimos bibliotecas que podiam derrubar o servidor",
  "changelog.entries.patched-crash-libraries.body":
    "Atualizámos as bibliotecas de pedidos, websockets e HTTP, e os relatórios de erro já não levam cookies nem corpos de pedidos.",
  "changelog.entries.pick-a-time-beside-the-calendar.title":
    "Escolhe a hora e os minutos no calendário",
  "changelog.entries.pick-a-time-beside-the-calendar.body":
    "Os seletores de data e hora, como o início e o fim de um evento, abrem uma lista de horas ao lado dos dias.",
  "changelog.entries.persona-editorial-index.title":
    "As personas leem-se como o índice de uma revista",
  "changelog.entries.persona-editorial-index.body":
    "Uma lista numerada fica ao lado de uma pré-visualização da capa com o avatar, dos detalhes e do Visitar de cada persona.",
  "changelog.entries.cinema-film-file-checked-on-pick.title":
    "O Cinema avisa logo quando um ficheiro não é um filme",
  "changelog.entries.cinema-film-file-checked-on-pick.body":
    "Um ficheiro escolhido para o Cinema é verificado no teu dispositivo assim que o escolhes, e um ficheiro com som e sem imagem é recusado depois de enviado.",
  "changelog.entries.cinema-submit-needs-film-persona.title":
    "Envia um filme a partir da tua persona de cinema ou vídeo",
  "changelog.entries.cinema-submit-needs-film-persona.body":
    "O formulário de envio do Cinema abre quando tens uma persona de realização, vídeo ou outra ligada ao cinema, e podes criá-la ali mesmo.",
  "changelog.entries.cinema-across-queerpulse.title":
    "Envia o teu filme para o Cinema e encontra filmes em toda a QueerPulse",
  "changelog.entries.cinema-across-queerpulse.body":
    "Quem realiza pode enviar o filme para a nossa equipa rever, e os filmes aparecem na pesquisa, no feed, nas páginas de persona e como cartões em publicações e conversas.",
  "changelog.entries.cinema-back-to-queerpulse.title":
    "O Cinema tem um caminho de volta à QueerPulse",
  "changelog.entries.cinema-back-to-queerpulse.body":
    "Uma seta no início do menu do Cinema leva-te de volta ao teu feed.",
  "changelog.releases.2026-12-01.headline":
    "A QueerPulse abre mais depressa, e as páginas para comunidades e artistas ficam alinhadas.",
  "changelog.entries.smaller-app-download.title":
    "A QueerPulse abre mais depressa",
  "changelog.entries.smaller-app-download.body":
    "O primeiro download tem metade do tamanho; o Studio, o Cinema, a Magazine e o Admin carregam quando os abres.",
  "changelog.entries.communities-page-polish.title":
    "A página para comunidades mostra as ferramentas reais",
  "changelog.entries.communities-page-polish.body":
    "A moderação, o registo de governação e as denúncias de fotos aparecem como funcionam, e o Experimenta mantém um tamanho fixo.",
  "changelog.entries.landing-preview-editor.title":
    "Edita a página inicial na própria pré-visualização",
  "changelog.entries.landing-preview-editor.body":
    "No Admin, clica numa linha da pré-visualização da página inicial para a reescrever, e arrasta, amplia ou substitui a foto de uma pessoa na página inicial.",
  "changelog.entries.audience-pages-straightened.title":
    "As páginas para comunidades, artistas e profissionais ficaram mais arrumadas",
  "changelog.entries.audience-pages-straightened.body":
    "Os cartões alinham-se numa grelha certa e cada exemplo parece a coisa real.",
  "changelog.releases.2026-11-30.headline":
    "Os clubes de leitura ganham casa própria, e os eventos aceitam confirmações noutro site.",
  "changelog.entries.cinema-reads-well-everywhere.title":
    "O Cinema lê-se bem em qualquer ecrã",
  "changelog.entries.cinema-reads-well-everywhere.body":
    "Todas as páginas do Cinema ficam escuras e legíveis no modo claro e cabem no telemóvel, do catálogo ao leitor.",
  "changelog.entries.cinema-credits-film-personas.title":
    "Os filmes creditam as tuas personas de cinema e vídeo",
  "changelog.entries.cinema-credits-film-personas.body":
    "Ao enviar um filme, a lista mostra só as tuas personas de cinema e vídeo e podes criar uma ali mesmo.",
  "changelog.entries.filter-chips-with-results-first.title":
    "Os filtros mostram primeiro o que tem resultados",
  "changelog.entries.filter-chips-with-results-first.body":
    "Em cada filtro de etiquetas, as opções que ainda encontram alguém ficam em cima e as que estão a 0 passam para baixo.",
  "changelog.entries.feed-posts-in-plain-type.title":
    "As publicações do feed leem-se melhor",
  "changelog.entries.feed-posts-in-plain-type.body":
    "O texto das publicações, as descrições de eventos e as bios no feed usam agora a letra simples e direita da app.",
  "changelog.entries.ask-to-join.title": "Pedir para entrar ficou mais claro",
  "changelog.entries.ask-to-join.body":
    "Cada botão de convite diz agora o que abre, e o pedido começa por saber se conheces um membro.",
  "changelog.entries.cinema-instagram-posts.title":
    "Posts e carrosséis de Instagram do Cinema no Marketing do admin",
  "changelog.entries.cinema-instagram-posts.body":
    "Quem administra pode descarregar três posts de feed do Cinema, em inglês e português, com as imagens de cada carrossel num só ZIP.",
  "changelog.entries.cinema-open-call-story.title":
    "Uma story de convocatória do Cinema no Marketing do admin",
  "changelog.entries.cinema-open-call-story.body":
    "Quem administra pode descarregar uma story de Instagram, em inglês e português, a convidar cineastas queer a mostrar os seus filmes no Cinema.",
  "changelog.entries.cinema-for-invited-members.title":
    "O Cinema abre para membros convidados",
  "changelog.entries.cinema-for-invited-members.body":
    "Vê filmes queer gratuitamente com acesso ao Cinema, pede acesso na página do Cinema e envia o teu filme à nossa equipa através de Submeter.",
  "changelog.entries.member-photo-reposition.title":
    "Reposiciona a tua foto nos cartões de membro",
  "changelog.entries.member-photo-reposition.body":
    "Arrasta e aproxima a tua foto na pré-visualização do cartão, e os membros veem-na assim enquadrada.",
  "changelog.entries.poem-reader-contents.title":
    "Os poemas abrem ao lado da coleção inteira",
  "changelog.entries.poem-reader-contents.body":
    "O leitor mostra todos os poemas ao lado do que estás a ler, com tamanho do texto e botões de copiar numa barra discreta.",
  "changelog.entries.studio-readable-links.title":
    "Os links do Studio dizem o que abrem",
  "changelog.entries.studio-readable-links.body":
    "Os links de playlists, álbuns e faixas trazem agora o nome e um código curto, e os links antigos continuam a abrir.",
  "changelog.entries.landing-preview-device-sizes.title":
    "A pré-visualização da página inicial mostra telemóvel, tablet e computador",
  "changelog.entries.landing-preview-device-sizes.body":
    "No Admin, a pré-visualização dos membros em destaque desenha a página na largura real de cada aparelho.",
  "changelog.entries.homepage-faces-mosaic.title":
    "A página inicial mostra os membros num mosaico de fotos",
  "changelog.entries.homepage-faces-mosaic.body":
    "Escolhe uma cara para veres quem é e porque está cá; no telemóvel, passa de uma pessoa para a seguinte com o dedo.",
  "changelog.entries.homepage-manifesto-statement.title":
    "O manifesto da página inicial lê-se melhor",
  "changelog.entries.homepage-manifesto-statement.body":
    "Uma frase grande sobre duas colunas curtas, e as cinco promessas de segurança abrem uma de cada vez.",
  "changelog.entries.homepage-vouch-tree-hero.title":
    "A página inicial abre com a árvore de confiança",
  "changelog.entries.homepage-vouch-tree-hero.body":
    "Ao lado do título, a árvore cresce cara a cara para mostrar como cada membro entra com um voto de confiança.",
  "changelog.entries.businesses-page-polish.title":
    "A página para pequenos negócios ficou mais cuidada",
  "changelog.entries.businesses-page-polish.body":
    "Tudo fica direito, as pessoas têm caras ilustradas e um mapa real mostra onde estás.",
  "changelog.entries.code-forms-back-and-smooth-errors.title":
    "As páginas de código de convite e de pedido ficaram mais simples",
  "changelog.entries.code-forms-back-and-smooth-errors.body":
    "As duas páginas têm um link para voltar, o botão espera pelo código e os erros dos formulários aparecem com suavidade.",
  "changelog.entries.external-rsvp-links.title":
    "Os eventos aceitam confirmações noutro site",
  "changelog.entries.external-rsvp-links.body":
    "Quem organiza junta um link do Shotgun ou Eventbrite, e quem vem pode marcar presença aqui na mesma.",
  "changelog.entries.event-links-follow-renames.title":
    "Mudar o nome de um evento muda o link",
  "changelog.entries.event-links-follow-renames.body":
    "O link passa a seguir o novo nome, e os links antigos continuam a abrir o evento.",
  "changelog.releases.2026-11-29.headline":
    "Stories do Instagram para eventos e música do Studio, e instalar a app mostra o progresso.",
  "changelog.releases.2026-11-24.headline":
    "O Pulse Live liga-se à TV, ganha lobbies de treino e crachás de vitória, e os anúncios carregam no lugar.",
  "changelog.releases.2026-11-23.headline":
    "Crachás nas comunidades, saída rápida em todas as páginas e mais privacidade para todas as pessoas.",
  "changelog.releases.2026-11-22.headline":
    "A lista de tarefas da Produção Cultural agrupa o trabalho por estado e filtra sem cintilar.",
  "changelog.releases.2026-11-20.headline":
    "As comunidades nascem no telemóvel e a equipa ganha a produção cultural para planear eventos.",
  "changelog.releases.2026-11-16.headline":
    "Os contactos ganham responsáveis, os rascunhos esperam num cartão Continuar e a administração renova-se.",
  "changelog.releases.2026-11-14.headline":
    "Os contactos ganham uma lista mais limpa, um formulário por secções e uma página que abre para ler.",
  "changelog.releases.2026-11-13.headline":
    "Cria sequências VJ de clips e cenas que tocam e repetem sozinhas.",
  "changelog.releases.2026-11-09.headline":
    "Para todos os ecrãs VJ ativos de uma vez, ou passa-os para um renderizador simples no comando.",
  "changelog.releases.2026-11-08.headline":
    "O sino e a página de notificações no computador abrem agora com a foto e a mensagem.",
  "changelog.releases.2026-11-07.headline":
    "Nova função Operação VJ, as ações que falham dizem porquê, e os editores despublicam com Desfazer.",
  "changelog.releases.2026-11-06.headline":
    "O ecrã VJ ganha um motor de efeitos ao vivo e o comando toca cenas, alinhamentos e MIDI.",
  "changelog.releases.2026-11-05.headline":
    "As personas ganham um diretório renovado e um mural de caras escolhido pela equipa.",
  "changelog.releases.2026-11-04.headline":
    "Organizar um evento oferece o guia ou o formulário, e a página Eventos cabe no telemóvel.",
  "changelog.releases.2026-11-03.headline":
    "As linhas da equipa numa página de negócio cabem no ecrã do telemóvel.",
  "changelog.releases.2026-11-02.headline":
    "Os concertos ganham um editor novo, e os admins já escolhem negócios parceiros para o diretório.",
  "changelog.releases.2026-11-01.headline":
    "A Discografia e os Mixes numa página de persona apontam para o Studio para carregar lançamentos.",
  "changelog.releases.2026-10-30.headline":
    "Os negócios podem juntar membros à equipa, e as listas longas de votos de confiança nos perfis passam a caber numa legenda curta.",
  "changelog.releases.2026-10-29.headline":
    "O Studio ganha as secções Artista do mês e Novas estrelas, e a gestão musical ganha uma nova função.",
  "changelog.releases.2026-10-28.headline":
    "O Studio ganha um modo claro, os álbuns de que gostas vão para a barra lateral e a página toca artistas.",
  "changelog.releases.2026-10-27.headline":
    "Painel A tocar agora e o que ouves no Studio, mais páginas para cada público.",
  "changelog.releases.2026-10-26.headline":
    "Renovar e revogar convites em lote, retomar no Studio, nova página do Studio e barra nítida no iPhone.",
  "changelog.releases.2026-10-21.headline":
    "Convida conexões para eventos onde vais, mosaicos de géneros no Studio e barra de progresso mais suave.",
  "changelog.releases.2026-10-20.headline":
    "Persona de arquitetura, eventos do feed em calendário e menus do telemóvel que fecham ao mudar de página.",
  "changelog.releases.2026-10-19.headline":
    "Tatuadores ganham páginas para marcar, música do Studio nos chats e reclamações de direitos.",
  "changelog.releases.2026-10-14.headline":
    "O Studio ganha podcasts, spoken word e áudio de performance, ambientes, cenas, escolhas da equipa, rádio de género ou ambiente, créditos de personas, um leitor completo, lançamentos agendados e kits de imprensa.",
  "changelog.releases.2026-10-13.headline":
    "O Studio ganha playlists, artistas para seguir e géneros, o Marketing do admin ganha flyers, e encontras o teu trabalho escrevendo o nome.",
  "changelog.releases.2026-10-12.headline":
    "Organiza com comunidades convidadas, filtra anúncios pelo que oferecem e ouve música no Studio.",
  "changelog.releases.2026-10-08.headline":
    "Negócios sem loja já se podem listar, e editar um evento ganhou um editor amplo e guiado.",
  "changelog.releases.2026-10-07.headline":
    "Os negócios online têm o seu próprio formulário, e fazes o check-in das pessoas na gestão.",
  "changelog.releases.2026-10-06.headline":
    "Concursos de financiamento e angariações, eventos reais para quem visita e o teu idioma contigo.",
  "changelog.releases.2026-10-05.headline":
    "As conversas que leste ficam lidas, etiquetas BIPOC nos espaços e um registo de cada ação da equipa.",
  "changelog.releases.2026-10-02.headline":
    "O diretório ganha um separador Online e etiquetas sobre quem gere um negócio, e as personas podem importar o feed de um podcast.",
  "changelog.releases.2026-09-30.headline":
    "Um novo início de sessão com um Q vivo, e a exportação dos teus dados cobre quase toda a tua conta.",
  "changelog.releases.2026-09-29.headline":
    "Uma redação de editores redesenhada, stickers do Blip e do Chá, e avisos de remoção com recurso.",
  "changelog.releases.2026-09-28.headline":
    "Vamos juntes para quem vai a sós, pessoas embaixadoras QueerPulse e personas para mestres de jogo.",
  "changelog.releases.2026-09-25.headline":
    "Quatro categorias novas no fórum, links da QueerPulse na app e histórico de alterações nos anúncios.",
  "changelog.releases.2026-09-24.headline":
    "As personas de terapeuta ganham página completa e o mapa do diretório cresce até ecrã inteiro.",
  "changelog.releases.2026-09-23.headline":
    "Quem é dono já pode pedir espaços nas ferramentas de moderação, e o mapa do diretório passa a ecrã inteiro.",
  "changelog.releases.2026-09-22.headline":
    "Já podes responder como o teu negócio, e as comunidades podem abrir espaços.",
  "changelog.releases.2026-09-20.headline":
    "A equipa pode pôr um espaço em teu nome, e as mensagens levam stickers.",
  "changelog.releases.2026-09-18.headline":
    "As fotos do chat vão da câmara à legenda num só ecrã, e voltar de uma conversa leva-te às conversas.",
  "changelog.releases.2026-09-16.headline":
    "Grupos ganham convites com consentimento, bloqueio e denúncia, e forma de terminar ou entregar a posse.",
  "changelog.releases.2026-09-15.headline":
    "As conversas chegam a todo o histórico, escolhes o que revelam e as denúncias levam contexto.",
  "changelog.releases.2026-09-14.headline":
    "As fotos do chat abrem em ecrã inteiro com zoom e deslize, e as comunidades fechadas ficam fechadas.",
  "changelog.releases.2026-09-12.headline":
    "O teu cartão Agora mostra o que a tua disponibilidade faz, e as fotos da ficha vêm dos teus ficheiros.",
  "changelog.releases.2026-09-11.headline":
    "Quem organiza cria eventos em cinco capítulos curtos, e os guias ganham um editor completo.",
  "changelog.releases.2026-09-10.headline":
    "Cada conversa pode ter o seu papel de parede, na cor que escolheres.",
  "changelog.releases.2026-09-09.headline":
    "Os anfitriões gerem um evento a partir da página dele, e o registo de alterações lê-se como lançamentos.",
  "changelog.releases.2026-09-08.headline":
    "A biografia liga pessoas e lugares, e o menu de conta troca idioma e tema.",
  "changelog.releases.2026-09-06.headline":
    "Habitação, mensagens, fórum, revista e eventos levam todos uma volta completa.",
  "changelog.releases.2026-09-03.headline":
    "A app instalada abre com um batimento direto no teu feed, e as páginas de comunidade cabem no telemóvel.",
  "changelog.releases.2026-09-01.headline":
    "O que envias chega a uma pessoa, os filtros dizem o que deixam, e a app segue o tamanho do teu texto.",
  "changelog.releases.2026-08-31.headline":
    "Tudo o que enviaste num só sítio, podes escrever a um negócio, e a segurança leva uma volta a fundo.",
  "changelog.releases.2026-08-30.headline":
    "Vê a tua persona como um visitante a vê, e cada bairro diz quantas pessoas lá estão.",
  "changelog.releases.2026-08-29.headline":
    "As páginas abrem assim que clicas, eventos e comunidades arrumam as barras, e os filtros mostram quantos.",
  "changelog.releases.2026-08-28.headline":
    "As comunidades e o diretório recolhem os filtros, e as páginas vão direitas ao assunto.",
  "changelog.releases.2026-08-27.headline":
    "Os guias aparecem depois de um editor os verificar, e as regras abrem sem saíres da fila.",
  "changelog.releases.2026-08-26.headline":
    "O quadro de habitação abre, os anfitriões gerem a própria porta, e podes pôr algo a votação.",
  "changelog.releases.2026-08-25.headline":
    "As páginas de negócios foram refeitas, o perfil diz o que fazes, e as edições comandam a redação.",
  "changelog.releases.2026-08-24.headline":
    "Vê o cartão da comunidade enquanto o editas, e os banners de persona guardam o teu enquadramento.",
  "changelog.releases.2026-08-23.headline":
    "As comunidades ganham co-donos, avisos que chegam, e escolhes quanto cada uma te contacta.",
  "changelog.releases.2026-08-22.headline":
    "As comunidades podem dar-te um cartão de membro, com ferramenta de design, duas faces e impressão.",
  "changelog.releases.2026-08-21.headline":
    "As notificações escondem-se no ecrã bloqueado, há etiquetas nas comunidades, e o menu instala a app.",
  "changelog.releases.2026-08-20.headline":
    "Escreve a alguém novo da caixa de entrada, subscreve o teu calendário, e os membros votam.",
  "changelog.releases.2026-08-19.headline":
    "Os distintivos e níveis foram redesenhados, e os XP de Primeiros passos voltam a aparecer.",
  "changelog.releases.2026-08-18.headline":
    "Escolhe quem vê o quê no teu perfil, reclama um anúncio do diretório, e adiciona eventos ao calendário.",
  "changelog.releases.2026-08-14.headline":
    "Ganha XP, níveis e distintivos, reenquadra as tuas fotos, e acrescenta traduções a um poema.",
  "changelog.releases.2026-08-13.headline":
    "A habitação ganha mapa e visitas, a verificação tem um caminho, e os primeiros passos têm uma lista.",
  "changelog.releases.2026-08-12.headline":
    "Grupos de habitação verificados, matching explicado, e mensagens mais seguras com bloqueio e denúncia.",
  "changelog.releases.2026-08-11.headline":
    "As personas levam uma volta enorme com galerias e arrastar para ordenar, e os poemas leem-se por inteiro.",
  "changelog.releases.2026-08-10.headline":
    "As páginas de persona e a redação foram redesenhadas, e podes gerir tudo o que carregaste.",
  "changelog.releases.2026-08-09.headline":
    "Dá o teu voto de confiança a um espaço seguro, e as definições e a edição do perfil ficam mais fáceis no telemóvel.",
  "changelog.releases.2026-08-05.headline":
    "Guarda eventos em coleções, segue os temas que te importam, e vê todas as menções num só sítio.",
  "changelog.releases.2026-08-04.headline":
    "O teu feed mostra as tuas comunidades, o fórum cresce e o teu perfil cabe no telemóvel.",
  "changelog.releases.2026-08-03.headline":
    "A pesquisa abrange toda a plataforma, as notificações obedecem-te e as histórias chegam em slides.",
  "changelog.releases.2026-07-31.headline":
    "As páginas de espaços ganham um novo desenho, e as avaliações mostram quem as escreveu.",
  "changelog.releases.2026-07-30.headline":
    "Chega a pesquisa, os espaços seguros verificados entram no diretório e o cinema transmite filmes reais.",
  "changelog.releases.2026-07-29.headline":
    "Conversas de grupo, pesquisa de mensagens e GIFs chegam ao chat, e os eventos ganham uma casa só.",
  "changelog.releases.2026-07-28.headline":
    "Os eventos ganham galerias de fotos, chegam as menções e as mensagens avisam-te no telemóvel.",
  "changelog.releases.2026-07-25.headline":
    "Os subperfis ficam mais ricos, e as mensagens ganham edição, resposta e ações por toque longo.",
  "changelog.releases.2026-07-23.headline":
    "Os diretórios de habitação e colegas de casa abrem aos membros, e as rotas ficam arrumadas.",
  "changelog.releases.2026-07-22.headline":
    "O diretório local e os seus espaços abrem-se num mapa interativo.",
  "changelog.releases.2026-07-21.headline":
    "Um fluxo Genesis único configura a primeira pessoa administradora da plataforma.",
  "changelog.releases.2026-07-20.headline":
    "A QueerPulse instala-se como aplicação, e as implementações saem com fiabilidade.",
  "changelog.releases.2026-07-19.headline":
    "As páginas carregam mais depressa, e as contas oficiais usam um crachá de equipa.",
  "changelog.releases.2026-07-18.headline":
    "Correções de acessibilidade e refinamentos da interface chegam a toda a app.",
  "changelog.releases.2026-07-17.headline":
    "Toda a interface fala português, com troca a partir da navegação.",
  "changelog.releases.2026-07-16.headline":
    "Os subperfis permitem-te ter várias presenças públicas numa só conta.",
  "changelog.releases.2026-07-15.headline":
    "A app corre no seu backend real, com o modo demo ao lado.",
  "changelog.releases.2026-07-06.headline":
    "Uma página inicial redesenhada dá as boas-vindas a quem chega.",
  "changelog.releases.2026-07-05.headline":
    "O Cinema e o Estúdio juntam-se à plataforma.",
  "changelog.releases.2026-07-03.headline":
    "Os bilhetes para eventos compram-se diretamente na plataforma.",
  "changelog.releases.2026-07-01.headline":
    "Abre um diretório de negócios locais queer-friendly, e quem os gere pode adicionar o seu.",
  "changelog.releases.2026-06-30.headline":
    "O registo passa a funcionar por convite, com uma integração renovada a acompanhar.",
  "changelog.releases.2026-06-29.headline":
    "Chegam as ferramentas de moderação, a gestão de eventos e a rede de confiança.",
  "changelog.releases.2026-06-28.headline":
    "As comunidades geridas por membros e o fórum de discussão lançam-se juntos.",
  "changelog.releases.2026-06-20.headline":
    "Os novos membros têm uma integração guiada e um início de sessão mais suave.",
  "changelog.releases.2026-06-10.headline":
    "A QueerPulse arranca com as suas páginas principais e a navegação da comunidade.",
  "changelog.tag.report": "Abrir o formulário de denúncia",
  "changelog.tag.changelog": "Ver o registo de alterações",
  "changelog.entries.architect-personas.title":
    "Arquitetura ganha uma persona própria",
  "changelog.entries.architect-personas.body":
    "Mostra obra construída, projetos, concursos e prémios, para arquitetura de edifícios, interiores, paisagem e cidade.",
  "changelog.entries.feed-upcoming-calendar-tiles.title":
    "Os próximos eventos no feed parecem um calendário",
  "changelog.entries.feed-upcoming-calendar-tiles.body":
    "Cada evento tem um bloco com a data, o de hoje destaca-se a roxo e a linha de baixo mostra o dia, a hora e o sítio.",
  "changelog.entries.feed-event-cards-show-date.title":
    "Os eventos no feed mostram quando acontecem",
  "changelog.entries.feed-event-cards-show-date.body":
    "O dia e a hora substituem a data de publicação, e os eventos passados dizem quando aconteceram.",
  "changelog.entries.events-hide-empty-highlights.title":
    "Eventos esconde os destaques quando não há nada para mostrar",
  "changelog.entries.events-hide-empty-highlights.body":
    "Com só um evento a seguir, o título Vale a pena aparecer já não fica por cima de uma grelha vazia.",
  "changelog.entries.studio-creator-phone-layout.title":
    "As páginas de criador do Studio cabem no telemóvel",
  "changelog.entries.studio-creator-phone-layout.body":
    "A barra de cima sai ao fazer scroll, os cartões usam a largura toda e o botão do lançamento fica dentro do cartão.",
  "changelog.entries.studio-resume-fades-in.title":
    "As músicas voltam suavemente quando carregas no play",
  "changelog.entries.studio-resume-fades-in.body":
    "Ao retomar depois de uma pausa, o som sobe do silêncio em menos de meio segundo e nunca entra logo no volume todo.",
  "changelog.entries.studio-player-go-to-track.title":
    "Volta num toque à música que estás a ouvir",
  "changelog.entries.studio-player-go-to-track.body":
    "Em qualquer parte do QueerPulse, a seta do leitor ou o painel de definições levam-te à página da faixa no Studio.",
  "changelog.entries.hide-community-events.title":
    "Esconde eventos das comunidades que escolheres",
  "changelog.entries.hide-community-events.body":
    "Escolhe-as em Explorar, num cartão de evento ou nas Definições, e os eventos delas deixam de te aparecer.",
  "changelog.entries.event-payment-details.title":
    "Diz a quem vem como pagar o teu evento",
  "changelog.entries.event-payment-details.body":
    "Eventos pagos podem ter um link de pagamento e instruções, como MB WAY ou dinheiro à porta.",
  "changelog.entries.finance-ledger-breakdown-bar.title":
    "Cartões de receita e despesa mais claros",
  "changelog.entries.finance-ledger-breakdown-bar.body":
    "Uma barra mostra a fatia de cada linha no total, e o valor ainda sem linha aparece numa linha própria.",
  "changelog.entries.landing-visitor-preview-links.title":
    "Vê as páginas de entrada como visitante",
  "changelog.entries.landing-visitor-preview-links.body":
    "Atalhos no admin abrem a página inicial e o Studio tal como os visitantes não autenticados os veem, sem saíres.",
  "changelog.entries.spending-total-from-lines.title":
    "O total de despesas soma-se sozinho",
  "changelog.entries.spending-total-from-lines.body":
    "O editor de finanças soma as linhas de despesa visíveis no total, e cada despesa aparece como valor negativo.",
  "changelog.entries.studio-leftovers-sweep.title":
    "Pontas soltas do Studio resolvidas",
  "changelog.entries.studio-leftovers-sweep.body":
    "O Studio segue o tema claro na entrada e no início de sessão, mostra cartões partilhados com opção de tentar de novo e envia um aviso de lançamento por artista por dia.",
  "changelog.entries.profile-hosted-events.title":
    "Vê os eventos que um membro organiza",
  "changelog.entries.profile-hosted-events.body":
    "Os perfis mostram os eventos que cada membro organiza ou coorganiza, primeiro os próximos e os passados à parte.",
  "changelog.entries.choose-your-studio-page-header.title":
    "Escolhe o que aparece no topo da tua página no Studio",
  "changelog.entries.choose-your-studio-page-header.body":
    "Artistas escolhem um banner, o avatar redondo ou os dois, e veem cada opção ao vivo em Editar página no Studio.",
  "changelog.entries.more-ambassador-focus-areas.title":
    "A equipa pode dar mais áreas de foco às pessoas embaixadoras",
  "changelog.entries.more-ambassador-focus-areas.body":
    "As novas incluem deficiência, redução de riscos, fé e segurança online, e podes filtrar o diretório por cada uma.",
  "changelog.entries.one-player-menu-at-a-time.title":
    "O leitor abre um menu de cada vez",
  "changelog.entries.one-player-menu-at-a-time.body":
    "Abrir a fila fecha as opções do leitor, e abrir as opções fecha a fila.",
  "changelog.entries.genesis-closes-after-use.title":
    "O Genesis fecha de vez depois de usado",
  "changelog.entries.genesis-closes-after-use.body":
    "A página de arranque verifica primeiro e mostra que está fechada, sem botão de reivindicar ou convidar.",
  "changelog.entries.landing-page-visit-counts.title":
    "Vê as visitas à página inicial no painel de admin",
  "changelog.entries.landing-page-visit-counts.body":
    "Contagens diárias anónimas por origem mostram que publicações e links trazem pessoas à página inicial.",
  "changelog.entries.sign-in-with-an-email-code.title":
    "Entra com um código enviado para o teu email",
  "changelog.entries.sign-in-with-an-email-code.body":
    "Quem usa Proton ou outro email pode entrar com um código de 6 dígitos, e quem recebe um convite pode juntar-se da mesma forma.",
  "changelog.entries.pause-member-invites.title":
    "Quem administra pode pôr em pausa os convites de uma pessoa",
  "changelog.entries.pause-member-invites.body":
    "Quem tiver os convites em pausa vê porquê em cada ecrã de convites e mantém o resto da conta.",
  "changelog.entries.invite-quotas-search.title":
    "Pesquisa membros ao definir limites de convites",
  "changelog.entries.invite-quotas-search.body":
    "Quem administra vê os convites de cada membro este mês face ao limite, e muda-o ali mesmo.",
  "changelog.entries.more-menu-clears-studio-player.title":
    "A Pesquisa no menu Mais já não fica escondida atrás do leitor do Studio",
  "changelog.entries.more-menu-clears-studio-player.body":
    "No telemóvel, o menu deixa espaço acima do leitor, por isso a última ligação fica à vista.",
  "changelog.entries.listing-bands-fit-phones.title":
    "Ajusta as faixas de dono e moderação ao telemóvel",
  "changelog.entries.listing-bands-fit-phones.body":
    "O cartão do dono perde o espaço vazio, e os botões de moderação ficam numa só linha com o olho no topo.",
  "changelog.entries.audience-links-move-to-admin.title":
    "Abre as páginas por público no painel de admin",
  "changelog.entries.audience-links-move-to-admin.body":
    "Os atalhos no admin abrem agora as quatro, e a página inicial deixa a faixa de quatro cartões.",
  "changelog.entries.welcome-email-send-count.title":
    "Os emails de boas-vindas mostram quantas vezes foram enviados",
  "changelog.entries.welcome-email-send-count.body":
    "O cartão do convite conta cada email de boas-vindas enviado e pergunta antes de mandar outra cópia.",
  "changelog.entries.community-filters-show-counts.title":
    "Os filtros da Comunidade mostram quantos resultados correspondem",
  "changelog.entries.community-filters-show-counts.body":
    "Cada filtro nas páginas da Comunidade mostra quantos resultados tem, e uma opção sem nenhum deixa de dar para clicar.",
  "changelog.entries.directory-filters-show-counts.title":
    "Os filtros do diretório mostram quantos sítios correspondem",
  "changelog.entries.directory-filters-show-counts.body":
    "Cada filtro na barra lateral mostra quantos sítios tem, e um filtro sem nenhum deixa de dar para clicar.",
  "changelog.entries.queue-health-at-a-glance.title":
    "Lê o estado das filas de moderação num relance",
  "changelog.entries.queue-health-at-a-glance.body":
    "Cada fila mostra barras face aos seus níveis de alerta, com totais e um botão para atualizar no topo.",
  "changelog.entries.safe-space-card-stops-floating.title":
    "Mantém os cartões do espaço seguro no lugar no telemóvel",
  "changelog.entries.safe-space-card-stops-floating.body":
    "O cartão de partilha de um espaço verificado acompanha agora a página e deixa à vista as promessas abaixo dele.",
  "changelog.entries.studio-always-dark.title": "O Studio fica sempre escuro",
  "changelog.entries.studio-always-dark.body":
    "Todas as páginas do Studio abrem agora em modo escuro, e o resto da QueerPulse mantém o tema que escolheste.",
  "changelog.entries.event-producer-page-revamp.title":
    "Vê o que vem a seguir e as noites que ficaram para trás",
  "changelog.entries.event-producer-page-revamp.body":
    "As páginas de produção de eventos mostram o que vem a seguir e os eventos passados por ano, com datas de cartaz, e cada evento abre com o cartaz, o local e um botão para adicionar ao calendário.",
  "changelog.entries.poet-page-revamp.title":
    "Lê a obra de um poeta como um livro, poema a poema",
  "changelog.entries.poet-page-revamp.body":
    "Os poemas agrupam-se por ano, o leitor alinha o verso como num livro e Próximo poema percorre a coleção.",
  "changelog.entries.persona-professions-by-work-area.title":
    "Encontra personas pelas mesmas áreas de trabalho que escolhes ao entrar",
  "changelog.entries.persona-professions-by-work-area.body":
    "O filtro de profissão agrupa as opções em áreas como Música ou Restauração e gastronomia, com títulos mais claros.",
  "changelog.entries.official-replies-reach-team-mailbox.title":
    "Respostas antigas chegam à caixa da QueerPulse Team",
  "changelog.entries.official-replies-reach-team-mailbox.body":
    "Quem respondeu às nossas mensagens antes de a caixa abrir aparece agora lá para a equipa.",
  "changelog.entries.persona-photo-on-every-layout.title":
    "As páginas de persona mostram a foto de perfil em todos os estilos",
  "changelog.entries.persona-photo-on-every-layout.body":
    "Produtoras de eventos, estúdios, designers e galerias sem banner ficavam sem imagem na própria página.",
  "changelog.entries.rsvp-notice-names-event.title":
    "O aviso de presença diz qual é o evento",
  "changelog.entries.rsvp-notice-names-event.body":
    "Quando alguém confirma presença, o sino mostra agora em qual dos teus eventos.",
  "changelog.entries.more-sheet-professional-card.title":
    "O diretório profissional abre o menu Mais no telemóvel",
  "changelog.entries.more-sheet-professional-card.body":
    "Fica agora com o cartão coral da Comunidade, e Comunidades saiu do menu porque já está na barra de baixo.",
  "changelog.entries.notifications-content-first-on-desktop.title":
    "As notificações também abrem com a foto no computador",
  "changelog.entries.notifications-content-first-on-desktop.body":
    "O sino e a página de notificações mostram agora a foto ao alto e a mensagem primeiro, com o tipo e a hora por baixo.",
  "changelog.entries.notifications-page-on-phones.title":
    "Uma página de notificações mais limpa no telemóvel",
  "changelog.entries.notifications-page-on-phones.body":
    "Fotos maiores ao alto, a mensagem primeiro com o tipo e a hora por baixo, e os filtros numa só linha.",
  "changelog.entries.studio-payment-methods-save.title":
    "Os métodos de pagamento do Studio voltam a guardar",
  "changelog.entries.studio-payment-methods-save.body":
    "Adicionar as formas como te podem pagar no Studio falhava sempre, e agora fica guardado.",
  "changelog.entries.studio-purchase-notices.title":
    "Avisos de compras do Studio na tua língua",
  "changelog.entries.studio-purchase-notices.body":
    "Os avisos de compra chegam em português, e uma denúncia a uma persona pode indicar um pagamento nunca confirmado.",
  "changelog.entries.invite-pickers-keep-unticked-picks.title":
    "Os seletores de convite guardam quem desmarcas",
  "changelog.entries.invite-pickers-keep-unticked-picks.body":
    "Depois de uma nova pesquisa, desmarcar alguém que escolheste mantém essa pessoa na lista para a voltares a marcar.",
  "changelog.entries.failed-actions-say-why.title":
    "As ações que falham dizem porquê",
  "changelog.entries.failed-actions-say-why.body":
    "Formulários, carregamentos e respostas indicam a causa real, como uma ligação perdida ou um evento cheio.",
  "changelog.entries.vj-remote-descriptions.title":
    "Vê o que faz cada controlo VJ e que efeitos estão ligados",
  "changelog.entries.vj-remote-descriptions.body":
    "Um botão ? explica cada controlo do dock, e uma faixa sobre os pads mostra os efeitos ligados para os desligares num toque.",
  "changelog.entries.partner-cards-redesign.title":
    "Cartões de parceiros mais ricos no diretório",
  "changelog.entries.partner-cards-redesign.body":
    "Os negócios parceiros têm um cartão largo com a foto, uma etiqueta de parceria e a nota da nossa equipa.",
  "changelog.entries.quick-start-community.title":
    "Cria uma comunidade no telemóvel em três passos",
  "changelog.entries.quick-start-community.body":
    "Dás-lhe um nome, dizes para quem é e abres, e uma lista na página mostra o que juntar a seguir.",
  "changelog.entries.own-profile-preview-inert.title":
    "Ver o teu perfil como visitante já não te contacta a ti",
  "changelog.entries.own-profile-preview-inert.body":
    "Os botões de Disponível para e do quadro de trocas ficam inativos, e nenhum pedido chega à tua conta.",
  "changelog.entries.studio-persona-owner-names.title":
    "Artistas do Studio com o nome da área mostram quem são",
  "changelog.entries.studio-persona-owner-names.body":
    "Uma persona ainda chamada Poet ou Musician aparece agora com o nome de quem a liga, ao lado da área.",
  "changelog.entries.chat-event-link-cards.title":
    "Os links de eventos no chat mostram o evento",
  "changelog.entries.chat-event-link-cards.body":
    "Um evento partilhado mostra a capa, a data e o local, e um evento que não podes abrir avisa-te disso.",
  "changelog.entries.chat-back-keeps-conversation.title":
    "Voltar atrás no telemóvel leva-te de volta à conversa",
  "changelog.entries.chat-back-keeps-conversation.body":
    "Abre um evento a partir de uma conversa, volta atrás e ficas nessa mesma conversa.",
  "changelog.entries.sign-in-loader-vouch-tree.title":
    "Entrar agora faz crescer a tua árvore de recomendações",
  "changelog.entries.sign-in-loader-vouch-tree.body":
    "As caras ramificam-se a partir de ti como no nosso filme de lançamento enquanto o feed se prepara.",
  "changelog.entries.community-discussion-tidier.title":
    "As discussões das comunidades estão mais fáceis de ler e responder",
  "changelog.entries.community-discussion-tidier.body":
    "Começa uma discussão no topo do separador, vê quando cada resposta foi publicada e responde à vontade no telemóvel.",
  "changelog.entries.members-tab-cards-fit-any-screen.title":
    "Os cartões no separador Membros alinham em qualquer ecrã",
  "changelog.entries.members-tab-cards-fit-any-screen.body":
    "Os botões ficam todos em baixo, os distintivos partilham uma linha e no telemóvel vês uma lista arrumada.",
  "changelog.entries.studio-share-submenu.title":
    "Os menus do Studio juntam todas as formas de partilhar em Partilhar",
  "changelog.entries.studio-share-submenu.body":
    "No telemóvel abre no mesmo sítio com um botão para voltar, e no computador abre ao lado.",
  "changelog.entries.dialog-close-easier-to-tap.title":
    "Fechar uma janela ficou mais fácil de tocar",
  "changelog.entries.dialog-close-easier-to-tap.body":
    "O botão de fechar de cada janela e painel tem uma área de toque completa em qualquer ecrã.",
  "changelog.entries.book-clubs-own-home.title":
    "Os clubes de leitura têm casa própria",
  "changelog.entries.book-clubs-own-home.body":
    "Cria um clube de leitura num formulário curto e encontra-o em Clubes de leitura, à parte das tuas comunidades.",
  "changelog.entries.instagram-story-studio.title":
    "Partilha música do Studio na tua story do Instagram",
  "changelog.entries.instagram-story-studio.body":
    "Faixas, lançamentos, playlists e versos criam uma imagem para story, e no telemóvel a partilha abre logo.",
  "changelog.entries.instagram-story-events.title":
    "Partilha eventos na tua story do Instagram",
  "changelog.entries.instagram-story-events.body":
    "Os eventos públicos, e qualquer evento que organizes, criam uma imagem para story com a foto de capa e o link copiado.",
  "changelog.entries.admin-members-sort.title":
    "Ordena a lista de pessoas na administração",
  "changelog.entries.admin-members-sort.body":
    "Ordena por nome nos dois sentidos, ou por quem entrou há menos ou há mais tempo.",
  "changelog.entries.notifications-celebrate-good-news.title":
    "As notificações celebram as tuas boas notícias",
  "changelog.entries.notifications-celebrate-good-news.body":
    "Cada tipo tem o seu ícone e cor, e aprovações ou conquistas ganham uma estrela e umas faíscas.",
  "changelog.entries.page-endings-for-members.title":
    "As páginas públicas deixam de pedir aos membros para entrar",
  "changelog.entries.page-endings-for-members.body":
    "Com sessão iniciada, o fim de 14 páginas tem agora um botão para uma parte relacionada da QueerPulse.",
  "changelog.entries.community-reply-threads.title":
    "As respostas nas comunidades abrem em conversa",
  "changelog.entries.community-reply-threads.body":
    "As respostas mostram a foto de cada membro, podes editar ou eliminar as tuas e mais respostas carregam ali mesmo.",
  "changelog.entries.sign-in-constellation-loader.title":
    "Entrar junta agora a tua gente no ecrã",
  "changelog.entries.sign-in-constellation-loader.body":
    "Pontos coloridos juntam-se à tua volta e ligam-se enquanto o feed fica pronto, e depois abrem-se para ele.",
  "changelog.entries.communities-header-spotlight.title":
    "A página de comunidades abre com uma comunidade em destaque",
  "changelog.entries.communities-header-spotlight.body":
    "O topo mostra a comunidade em destaque ao lado do título, com foto, próximo evento e um caminho para entrares.",
  "changelog.entries.feed-newest-joined-week-first.title":
    "Quem chegou há menos tempo aparece primeiro no feed",
  "changelog.entries.feed-newest-joined-week-first.body":
    "Quem se juntou esta semana aparece acima de quem se juntou na semana passada, mesmo que já conheças alguém.",
  "changelog.entries.communities-on-one-page.title":
    "Comunidades numa só página",
  "changelog.entries.communities-on-one-page.body":
    "As tuas comunidades ficam no topo para voltares depressa, e um seletor As minhas / Outras filtra o diretório.",
  "changelog.entries.feed-cards-fit-phones-and-tablets.title":
    "Cartões do feed arrumados para telemóveis e tablets",
  "changelog.entries.feed-cards-fit-phones-and-tablets.body":
    "Conta comigo e Responder numa só linha, o Conectar vira ícone nas listas e a comunidade aparece só uma vez.",
  "changelog.entries.events-page-on-phones.title":
    "Página de eventos refeita para telemóveis e modo escuro",
  "changelog.entries.events-page-on-phones.body":
    "Os filtros abrem numa folha, tocar num dia do calendário mostra logo os eventos desse dia e os cartões mostram primeiro o essencial.",
  "changelog.entries.watch-the-app-install.title":
    "Acompanha a instalação da app",
  "changelog.entries.watch-the-app-install.body":
    "Depois de aceitares a instalação, um ecrã acompanha-a e podes continuar a navegar até um aviso dizer que está pronta.",
  "changelog.entries.quiz-win-badges.title":
    "Quem vence as noites de quiz oficiais ganha crachás",
  "changelog.entries.quiz-win-badges.body":
    "A nossa equipa associa crachás aos quizzes de um evento, e quem vence encontra-os na página de crachás.",
  "changelog.entries.pulse-live-tv-pairing.title":
    "Emparelha o ecrã grande com um código",
  "changelog.entries.pulse-live-tv-pairing.body":
    "Abre /play/tv em qualquer TV e escreve o código no comando; quem ajuda apresenta a partir do telemóvel.",
  "changelog.entries.pulse-live-studio-tools.title":
    "Cria quizzes mais depressa no estúdio",
  "changelog.entries.pulse-live-studio-tools.body":
    "Cola perguntas ou importa um CSV, experimenta uma ronda sozinha e imprime as folhas de quem apresenta e de respostas.",
  "changelog.entries.pulse-live-practice-and-teams.title":
    "Ensaia num lobby de treino",
  "changelog.entries.pulse-live-practice-and-teams.body":
    "Os jogos de treino não guardam resultados, as equipas têm tempo para conversar e um aquecimento pode abrir a noite.",
  "changelog.entries.pulse-live-giving-link.title":
    "Convida quem joga a contribuir no fim",
  "changelog.entries.pulse-live-giving-link.body":
    "Quando a comunidade do evento aceita donativos, o ecrã final leva toda a gente à página de contribuições.",
  "changelog.entries.pulse-live-steadier-nights.title":
    "Jogos ao vivo estáveis em Wi-Fi cheio",
  "changelog.entries.pulse-live-steadier-nights.body":
    "Os telemóveis voltam a ligar sozinhos depois de uma falha ou atualização, e cada recusa diz o motivo.",
  "changelog.entries.pulse-live-join-from-link.title":
    "Entra num jogo direto pelo link",
  "changelog.entries.pulse-live-join-from-link.body":
    "Sem sessão iniciada, o link mostra o nome e o estado do jogo, com um toque para entrar e jogar.",
  "changelog.entries.community-insights-load-again.title":
    "O painel da comunidade volta a abrir",
  "changelog.entries.community-insights-load-again.body":
    "As contagens de membros e as tendências semanais voltam a carregar para quem gere uma comunidade.",
  "changelog.entries.iphone-install-screenshots.title":
    "Os passos para instalar no iPhone têm capturas de ecrã",
  "changelog.entries.iphone-install-screenshots.body":
    "Cada passo mostra os ecrãs do Safari na tua língua, com o sítio onde tens de tocar assinalado.",
  "changelog.entries.back-keeps-your-place.title":
    "Voltar atrás guarda o teu sítio",
  "changelog.entries.back-keeps-your-place.body":
    "Ao voltares atrás, ficas onde deixaste a página, mesmo em listas longas que demoram a encher.",
  "changelog.entries.listing-page-skeleton.title":
    "Vê os anúncios a ganhar forma ao carregar",
  "changelog.entries.listing-page-skeleton.body":
    "Ao abrires um anúncio, vês o contorno da página enquanto carrega, e ele aparece com as fotografias todas prontas.",
  "changelog.entries.vj-default-cut.title": "Os ecrãs VJ cortam por defeito",
  "changelog.entries.vj-default-cut.body":
    "Um espetáculo novo troca de clip na hora, e os fades e outras transições ficam a um toque no comando.",
  "changelog.entries.community-composer-formatting.title":
    "Escreve publicações nas comunidades com formatação",
  "changelog.entries.community-composer-formatting.body":
    "O Pulse e a Discussão ganham a barra do fórum, um campo que cresce e pré-visualização, para textos longos se lerem bem.",
  "changelog.entries.quicker-app-install.title":
    "Instala a app diretamente a partir da página inicial",
  "changelog.entries.quicker-app-install.body":
    "No telemóvel, um toque abre o instalador do Android ou os passos para o teu browser, incluindo o Instagram.",
  "changelog.entries.community-badges.title":
    "As comunidades celebram as pessoas com crachás e presentes",
  "changelog.entries.community-badges.body":
    "As pessoas ganham crachás ao participar e usam um junto ao nome, e a equipa pode enviar presentes.",
  "changelog.entries.quick-exit-everywhere.title":
    "A saída rápida funciona em todas as páginas",
  "changelog.entries.quick-exit-everywhere.body":
    "Termina a sessão e limpa o que este dispositivo guardou, seja no feed, numa conversa ou num perfil.",
  "changelog.entries.community-ownership-offers.title":
    "A titularidade de uma comunidade passa por proposta",
  "changelog.entries.community-ownership-offers.body":
    "Quem recebe a proposta aceita ou recusa, e um indicador avisa quando há uma à espera.",
  "changelog.entries.invite-request-email-code.title":
    "Pedir um convite confirma primeiro o teu email",
  "changelog.entries.invite-request-email-code.body":
    "Introduzes um código enviado para o teu email antes de o pedido seguir para a nossa equipa.",
  "changelog.entries.private-members-stay-private.title":
    "Os perfis privados ficam fora da lista de membros e da pesquisa",
  "changelog.entries.private-members-stay-private.body":
    "Quem escolhe Só a rede aparece apenas às suas ligações diretas.",
  "changelog.entries.hide-profile-from-them.title":
    "Esconde o teu perfil de uma pessoa",
  "changelog.entries.hide-profile-from-them.body":
    "Escolhe Esconder o meu perfil em qualquer perfil e essa pessoa deixa de ver o teu.",
  "changelog.entries.security-privacy-hardening.title":
    "Mais proteção de segurança e privacidade",
  "changelog.entries.security-privacy-hardening.body":
    "Publicações e personas anónimas ficam anónimas, as fotos já não revelam quem as publicou, e entrar é mais seguro.",
  "changelog.entries.cultural-production-task-list.title":
    "Uma lista de tarefas mais clara na Produção Cultural",
  "changelog.entries.cultural-production-task-list.body":
    "As tarefas agrupam-se por estado com uma coluna de prazo própria, e o menu de estado abre por cima de todas as linhas.",
  "changelog.entries.cultural-production.title":
    "Produção cultural para a equipa que organiza os eventos do QueerPulse",
  "changelog.entries.cultural-production.body":
    "Ideias de eventos, uma lista de tarefas partilhada com responsáveis e prazos, e guias que se tornam as tarefas de um evento.",
  "changelog.entries.vj-custom-speed.title":
    "Escreve qualquer velocidade VJ, como 0,85x ou 1,15x",
  "changelog.entries.vj-custom-speed.body":
    "Debaixo das velocidades predefinidas do comando, um campo numérico põe o clip ao vivo entre 0,25x e 4x.",
  "changelog.entries.vj-fallback-transitions-cut.title":
    "Os ecrãs VJ cortam direto para o próximo clip quando uma transição não pode correr",
  "changelog.entries.vj-fallback-transitions-cut.body":
    "Zoom blur, glitch e luma fade no renderizador de reserva, ou um flash que o ecrã retém, passam a cortar a seco.",
  "changelog.entries.admin-console-redesign.title":
    "Todas as páginas de administração partilham agora um design calmo e compacto",
  "changelog.entries.admin-console-redesign.body":
    "Uma nova barra lateral, pesquisa de páginas com Cmd+K, uma lista de alertas real e os mesmos separadores, tabelas e avisos.",
  "changelog.entries.staff-leads-assignees.title":
    "A equipa pode pôr colegas como responsáveis por um contacto",
  "changelog.entries.staff-leads-assignees.body":
    "Cada contacto mostra quem o acompanha, a lista filtra os teus e o número em Contactos conta os teus ou sem responsável.",
  "changelog.entries.listing-draft-continue.title":
    "Os anúncios por acabar ficam à tua espera",
  "changelog.entries.listing-draft-continue.body":
    "Sair do formulário do negócio no telemóvel guarda tudo, e ao voltar tens um cartão Continuar no teu passo.",
  "changelog.entries.leads-list-and-add-lead-tidied.title":
    "Lista de contactos e formulário mais limpos",
  "changelog.entries.leads-list-and-add-lead-tidied.body":
    "As linhas mostram seguimentos em atraso e a última atividade, e Adicionar contacto agrupa os campos em secções.",
  "changelog.entries.lead-page-opens-to-read.title":
    "A página de um contacto abre como uma ficha para ler",
  "changelog.entries.lead-page-opens-to-read.body":
    "Os detalhes ficam num só cartão, o formulário só abre em Editar detalhes e Voltar aos contactos guarda os teus filtros.",
  "changelog.entries.lead-stage-moves-undo-cleanly.title":
    "Muda a fase de um contacto na lista e desfaz sem rasto",
  "changelog.entries.lead-stage-moves-undo-cleanly.body":
    "A mudança grava logo, e Desfazer anula-a durante 10 minutos sem deixar uma segunda linha no histórico do contacto.",
  "changelog.entries.vj-sequences.title": "Sequências VJ que tocam sozinhas",
  "changelog.entries.vj-sequences.body":
    "Alinha clips e cenas com a duração de cada passo, carrega em Tocar e deixa-as correr e repetir.",
  "changelog.entries.vj-simple-renderer.title":
    "Renderizador simples para os ecrãs VJ",
  "changelog.entries.vj-simple-renderer.body":
    "Um interruptor no comando passa todos os ecrãs para fades simples entre clips e de volta, sem recarregar.",
  "changelog.entries.vj-live-connections.title":
    "Vê e para os ecrãs e comandos VJ ativos",
  "changelog.entries.vj-live-connections.body":
    "A biblioteca VJ mostra cada ecrã e comando ligado, e Parar tudo desliga-os de uma vez.",
  "changelog.entries.vj-smooth-fades-and-pack-switch.title":
    "Fades VJ e trocas de pack suaves",
  "changelog.entries.vj-smooth-fades-and-pack-switch.body":
    "Os fades entre vídeos mantêm a fluidez total do ecrã, e a grelha do comando faz crossfade entre packs.",
  "changelog.entries.vj-ping-pong-no-flash.title":
    "Clips em ping-pong viram sem piscar",
  "changelog.entries.vj-ping-pong-no-flash.body":
    "Um vídeo em ping-pong segura o frame enquanto salta para trás, e a outra ponta já não pisca no ecrã.",
  "changelog.entries.bulk-actions-skip-unchanged-listings.title":
    "As ações em massa nas listagens só oferecem mudanças reais",
  "changelog.entries.bulk-actions-skip-unchanged-listings.body":
    "Publicar e Voltar a revisão desligam-se quando todas as listagens selecionadas já lá estão, e uma seleção mista diz quantas vão mudar.",
  "changelog.entries.vj-gifs-load-on-projector.title":
    "Os GIFs voltam a carregar no projetor VJ",
  "changelog.entries.vj-gifs-load-on-projector.body":
    "As regras de segurança do site impediam o ecrã de ler os GIFs guardados, e cada clipe GIF falhava.",
  "changelog.entries.vj-operator-role.title":
    "Dá acesso ao VJ à equipa sem a consola de admin",
  "changelog.entries.vj-operator-role.body":
    "A nova função Operação VJ abre a biblioteca de clips, o ecrã do projetor e o comando no telemóvel, e mais nada.",
  "changelog.entries.vj-clip-load-reasons.title":
    "Vê porque é que um clipe VJ não carrega no ecrã",
  "changelog.entries.vj-clip-load-reasons.body":
    "O comando diz-te o que tentar a seguir, e os GIFs que o descodificador recusa passam a tocar pelo navegador.",
  "changelog.entries.unpublish-pieces-from-the-desk.title":
    "Despublica peças a partir da mesa de edição",
  "changelog.entries.unpublish-pieces-from-the-desk.body":
    "Um só botão Despublicar no quadro ou no menu da linha, escolhes rascunho ou análise ao confirmar, e há Desfazer.",
  "changelog.entries.vj-effects-engine.title":
    "Os ecrãs VJ ganham um motor de efeitos ao vivo",
  "changelog.entries.vj-effects-engine.body":
    "34 efeitos, cortes no tempo da batida, uma camada de mistura e um limite de flashes que protege cada ecrã",
  "changelog.entries.vj-playable-remote.title":
    "O comando VJ toca-se como um instrumento",
  "changelog.entries.vj-playable-remote.body":
    "Pads de efeitos, tap tempo, teclado e MIDI, e a batida lida pelo microfone do ecrã",
  "changelog.entries.vj-scenes-and-set-lists.title":
    "Guarda looks VJ como cenas e toca-as em alinhamentos",
  "changelog.entries.vj-scenes-and-set-lists.body":
    "Chama um look num toque, avança pelo alinhamento e mostra o cartão do evento ligado com o QR",
  "changelog.entries.persona-type-change.title":
    "Muda o tipo de uma persona e mantém tudo o que lá está",
  "changelog.entries.persona-type-change.body":
    "Muda uma persona para outro tipo do mesmo grupo. O identificador, os seguidores, os créditos e as publicações ficam, e as secções que o novo tipo não usa ficam escondidas até voltares atrás.",
  "changelog.entries.admin-vj-screen-and-remote.title":
    "Controla os visuais dos sets de DJ a partir do telemóvel",
  "changelog.entries.admin-vj-screen-and-remote.body":
    "Clips e GIFs ficam em packs, mudam com fade ou corte num ecrã de projetor e continuam sem wifi",
  "changelog.entries.staff-leads-directory.title":
    "A equipa mantém uma lista partilhada das pessoas que contacta",
  "changelog.entries.staff-leads-directory.body":
    "Cada contacto guarda os links, notas com data, uma fase e uma data de seguimento, e a persona quando a pessoa entra.",
  "changelog.entries.lyric-timing-keeps-page-scrolling.title":
    "Fecha Marcar os tempos da letra e a página volta a deslizar",
  "changelog.entries.lyric-timing-keeps-page-scrolling.body":
    "Alternar entre Marcar a ouvir e Colar LRC deixava a página presa até a recarregares.",
  "changelog.entries.studio-track-rows-open-smoothly.title":
    "Abre um lançamento em Os teus números e as faixas deslizam",
  "changelog.entries.studio-track-rows-open-smoothly.body":
    "Todas as faixas abrem e fecham juntas num só movimento suave, com a seta a rodar ao mesmo ritmo.",
  "changelog.entries.business-event-public-address.title":
    "Organiza um evento pelo teu negócio e a morada fica preenchida",
  "changelog.entries.business-event-public-address.body":
    "A morada pública do negócio aparece a toda a gente na página do evento, sem precisar de confirmar presença.",
  "changelog.entries.persona-wall-curation.title":
    "Vê no topo do diretório de pessoas as personas escolhidas pela nossa equipa",
  "changelog.entries.persona-wall-curation.body":
    "A nossa equipa escolhe as primeiras caras, e as restantes entram por recomendações, seguidores, novidade ou mistura diária.",
  "changelog.entries.persona-following-grid.title":
    "Vê as personas que segues em cartões de retrato",
  "changelog.entries.persona-following-grid.body":
    "Cada cartão diz desde quando segues, e deixar de seguir mantém o cartão no lugar para poderes desfazer.",
  "changelog.entries.persona-directory-credits.title":
    "Explora as personas num diretório renovado",
  "changelog.entries.persona-directory-credits.body":
    "Os cartões mostram com quem cada persona foi creditada, e a faixa Feito em conjunto reúne trabalhos recentes.",
  "changelog.entries.profile-theme-removed.title":
    "O tema do perfil saiu das Definições",
  "changelog.entries.profile-theme-removed.body":
    "O seletor de bandeira para a capa nunca apareceu no teu perfil público, por isso tirámo-lo das Definições.",
  "changelog.entries.footer-evenly-balanced.title": "O rodapé fica equilibrado",
  "changelog.entries.footer-evenly-balanced.body":
    "As colunas de links espalham-se ao lado da marca e o seletor de língua fica em frente ao copyright.",
  "changelog.entries.browse-pages-share-members-layout.title":
    "Personas, comunidades, voluntariado e casas seguem os Membros",
  "changelog.entries.browse-pages-share-members-layout.body":
    "Cada uma abre agora com o cabeçalho dos Membros e filtra na mesma barra lateral, numa folha no telemóvel.",
  "changelog.entries.housing-dark-badges-pt-counts.title":
    "As etiquetas das casas aparecem no modo escuro",
  "changelog.entries.housing-dark-badges-pt-counts.body":
    "O tipo de anúncio lê-se nos cartões escuros, a lista do mapa encaixa em baixo e as contagens seguem a tua língua.",
  "changelog.entries.directory-fits-phones.title":
    "O diretório de negócios cabe no telemóvel",
  "changelog.entries.directory-fits-phones.body":
    "Uma barra de ferramentas arrumada, a contagem ao lado de Usar a minha localização e o primeiro sítio logo no primeiro ecrã.",
  "changelog.entries.events-page-fits-phones.title":
    "A página Eventos cabe no telemóvel",
  "changelog.entries.events-page-fits-phones.body":
    "Cartões, separadores e calendário ficam compactos em ecrãs pequenos, e o Explorar mostra uns cinco eventos de cada vez.",
  "changelog.entries.host-event-choice-modal.title":
    "Escolhe como começar a organizar um evento",
  "changelog.entries.host-event-choice-modal.body":
    "Organizar um evento, na página Eventos, pergunta agora se queres o guia para organizar ou o formulário do evento.",
  "changelog.entries.team-rows-fit-a-phone.title":
    "As linhas da equipa cabem no telemóvel",
  "changelog.entries.team-rows-fit-a-phone.body":
    "Num ecrã estreito, as setas de ordem ficam ao lado do nome e Editar função e Remover da equipa partilham uma linha.",
  "changelog.entries.add-a-month-of-events.title":
    "Adiciona um mês de eventos de uma vez",
  "changelog.entries.add-a-month-of-events.body":
    "Quem organiza com acesso antecipado escolhe datas num calendário e publica um evento por data a partir de um evento seu.",
  "changelog.entries.past-events-sit-at-their-date.title":
    "Eventos passados ficam na sua data no feed",
  "changelog.entries.past-events-sit-at-their-date.body":
    "Um evento publicado depois de acontecer fica agora no feed na data em que aconteceu.",
  "changelog.entries.local-directory-filters-sidebar.title":
    "Filtros do diretório local numa barra lateral",
  "changelog.entries.local-directory-filters-sidebar.body":
    "Como em Membros, os filtros ficam em secções ao lado dos lugares, e a lista, o mapa e as lojas começam mais acima.",
  "changelog.entries.chat-composer-above-iphone-keyboard.title":
    "Caixa de mensagem acima do teclado do iPhone",
  "changelog.entries.chat-composer-above-iphone-keyboard.body":
    "No iOS 26 a conversa ajusta-se ao ecrã visível, vês o que escreves e já não fica uma faixa vazia em baixo.",
  "changelog.entries.read-ticks-on-every-message.title":
    "Vistos em todas as mensagens",
  "changelog.entries.read-ticks-on-every-message.body":
    "Quando alguém lê várias mensagens seguidas, cada uma que enviaste mostra agora os vistos.",
  "changelog.entries.photo-uploads-say-to-wait.title":
    "Os carregamentos de fotos pedem para esperar",
  "changelog.entries.photo-uploads-say-to-wait.body":
    "Enquanto uma foto carrega, avisamos que pode demorar até um minuto, para ninguém a adicionar duas vezes.",
  "changelog.entries.admin-member-drawer-see-profile.title":
    "As administradoras abrem o perfil de uma pessoa a partir do painel",
  "changelog.entries.admin-member-drawer-see-profile.body":
    "Um botão Ver perfil está logo no início do rodapé do painel e vai direto à página dessa pessoa.",
  "changelog.entries.persona-long-names-fit.title":
    "Os nomes longos de persona cabem no primeiro ecrã",
  "changelog.entries.persona-long-names-fit.body":
    "As páginas em estilo cartaz encolhem um nome longo para duas ou três linhas, e os botões ficam à vista.",
  "changelog.entries.studio-playlist-save-waits-for-a-change.title":
    "Guardar os detalhes da playlist espera por uma alteração",
  "changelog.entries.studio-playlist-save-waits-for-a-change.body":
    "Guardar detalhes fica desativado até mudares o nome, a descrição ou como aparece.",
  "changelog.entries.studio-top-listeners-on-by-default.title":
    "Quem mais ouve aparece por defeito",
  "changelog.entries.studio-top-listeners-on-by-default.body":
    "Quem ouves vê-te entre quem mais o ouve com a tua conta, e podes desligar isso na página de cada artista.",
  "changelog.entries.studio-new-album-opens-at-top.title":
    "Abrir outro álbum começa no topo",
  "changelog.entries.studio-new-album-opens-at-top.body":
    "Escolher um lançamento em Mais de, num álbum ou artista, leva-te agora direto à capa.",
  "changelog.entries.studio-long-titles-fit.title":
    "Os títulos longos de lançamentos cabem no Studio",
  "changelog.entries.studio-long-titles-fit.body":
    "Álbuns, singles e faixas com um título muito longo encolhem para três linhas, e a capa e o Play ficam à vista.",
  "changelog.entries.chat-photos-swipe-smoothly.title":
    "As fotos no chat deslizam suavemente quando passas o dedo",
  "changelog.entries.chat-photos-swipe-smoothly.body":
    "A foto seguinte entra ao lado da que estás a arrastar, e basta um gesto rápido para avançar.",
  "changelog.entries.more-menu-icon-grid.title":
    "O menu Mais no telemóvel está mais calmo e com as cores da marca",
  "changelog.entries.more-menu-icon-grid.body":
    "Comunidades e negócios locais abrem em cartões coral e ameixa, e as restantes páginas ficam numa lista tranquila.",
  "changelog.entries.gigs-editor-redo.title":
    "Gere os teus concertos numa secção renovada do editor de persona",
  "changelog.entries.gigs-editor-redo.body":
    "Cada concerto mostra data, local, hora de abertura e estado, e o formulário traz cartaz, link de bilhetes e pré-visualização.",
  "changelog.entries.directory-partners.title":
    "Vê os negócios parceiros no topo do diretório",
  "changelog.entries.directory-partners.body":
    "Admins escolhem até 12 negócios parceiros, com uma nota opcional, mostrados numa fila acima dos resultados do diretório.",
  "changelog.entries.listing-editor-tabs-under-top-bar.title":
    "Os separadores do editor de espaços ficam presos à barra de topo no telemóvel",
  "changelog.entries.listing-editor-tabs-under-top-bar.body":
    "Ficam logo abaixo da barra e sobem com ela quando fazes scroll, e o formulário já não aparece por cima.",
  "changelog.entries.poster-persona-banners.title":
    "Mostra o teu banner nas páginas de persona Cartaz",
  "changelog.entries.poster-persona-banners.body":
    "Agora ocupa toda a largura no topo da página, e a opção Borda do banner também funciona aí.",
  "changelog.entries.chat-reaches-screen-edge.title":
    "As conversas no iPhone chegam ao fundo do ecrã",
  "changelog.entries.chat-reaches-screen-edge.body":
    "A app instalada perde a faixa vazia que ficava por baixo da caixa de mensagem.",
  "changelog.entries.musician-page-name-higher.title":
    "As páginas de músico põem o nome mais acima",
  "changelog.entries.musician-page-name-higher.body":
    "O nome passa a ficar sobre a foto de capa, e as etiquetas Música e Artista da fundação ficam na mesma linha.",
  "changelog.entries.persona-studio-music-chapters.title":
    "Carrega lançamentos a partir dos capítulos da tua persona",
  "changelog.entries.persona-studio-music-chapters.body":
    "A Discografia e os Mixes passam a ligar ao carregamento no Studio, ou deixam-te pedir acesso ao Studio no editor.",
  "changelog.entries.business-team-members.title":
    "Junta membros à equipa do teu negócio",
  "changelog.entries.business-team-members.body":
    "Um negócio pode convidar as suas conexões para a equipa, e elas aparecem na página dele quando aceitarem.",
  "changelog.entries.compact-voucher-roster.title":
    "Mantém curtas as listas longas de votos de confiança nos perfis",
  "changelog.entries.compact-voucher-roster.body":
    "Primeiro aparecem alguns rostos e nomes, e a lista completa abre por baixo da linha.",
  "changelog.entries.studio-tiled-layout.title":
    "As páginas do Studio ficam em blocos separados no computador",
  "changelog.entries.studio-tiled-layout.body":
    "A barra lateral, a página e o painel A tocar agora são blocos arredondados com um espaço entre eles.",
  "changelog.entries.studio-your-profile.title":
    "Abre o teu perfil do Studio a partir do menu da conta",
  "changelog.entries.studio-your-profile.body":
    "As tuas playlists, artistas mais ouvidos, artistas que segues e ouvidos recentes estão numa só página privada.",
  "changelog.entries.send-welcome-email-from-approvals.title":
    "Envia o email de boas-vindas a partir da fila de aprovações",
  "changelog.entries.send-welcome-email-from-approvals.body":
    "Quem revê envia o email do convite num clique a partir do pedido aprovado, em inglês ou português.",
  "changelog.entries.bulk-refresh-and-revoke-invites.title":
    "Renova ou revoga vários convites de uma vez",
  "changelog.entries.bulk-refresh-and-revoke-invites.body":
    "Quem administra escolhe convites para renovar ou revogar em conjunto, ou reativa todos os expirados de uma vez.",
  "changelog.entries.coverless-personas-skip-the-banner.title":
    "Páginas de persona sem banner abrem no nome",
  "changelog.entries.coverless-personas-skip-the-banner.body":
    "A faixa vazia às riscas desapareceu: o avatar e o nome ficam logo abaixo da navegação até juntares uma capa.",
  "changelog.entries.profile-activity-timeline.title":
    "Lê a atividade recente de um perfil numa linha do tempo",
  "changelog.entries.profile-activity-timeline.body":
    "Os momentos ficam agrupados por semana com a altura de cada um, e uma persona republicada aparece só uma vez.",
  "changelog.entries.studio-track-byline-links.title":
    "Salta de uma faixa para o álbum ou artista",
  "changelog.entries.studio-track-byline-links.body":
    "Toca no nome do artista ou do álbum por baixo do título da faixa e a página desliza até lá, capa incluída.",
  "changelog.entries.studio-sliders-easier-to-grab.title":
    "Arrasta os controlos do leitor do Studio com mais facilidade",
  "changelog.entries.studio-sliders-easier-to-grab.body":
    "As pegas são maiores, as bandas do equalizador são mais longas e a transição e o equalizador têm agora o mesmo aspeto.",
  "changelog.entries.member-growth-shows-real-total.title":
    "O crescimento mostra o total real de pessoas",
  "changelog.entries.member-growth-shows-real-total.body":
    "O gráfico de admin mostra agora o total de pessoas semana a semana e a etiqueta do Orgulho que sobrou desapareceu.",
  "changelog.entries.event-map-pins-your-address.title":
    "O mapa do evento marca a morada quando confirmas",
  "changelog.entries.event-map-pins-your-address.body":
    "Quando confirmas presença, o Como chegar marca a morada exata no mapa, para veres a porta antes de saíres.",
  "changelog.entries.feature-usage-reach-over-time.title":
    "Vê o alcance dia a dia na utilização de funcionalidades",
  "changelog.entries.feature-usage-reach-over-time.body":
    "Cada funcionalidade mostra barras diárias face ao período anterior, com as datas, e abre num gráfico completo.",
  "changelog.entries.member-growth-range-and-hover.title":
    "Escolhe o período no gráfico de crescimento",
  "changelog.entries.member-growth-range-and-hover.body":
    "Muda entre 4 semanas e um ano inteiro e passa o rato em qualquer ponto da linha para ler essa semana.",
  "changelog.entries.crisp-app-bar-on-iphone.title":
    "Os ícones da barra de cima ficam nítidos no iPhone",
  "changelog.entries.crisp-app-bar-on-iphone.body":
    "Os ícones e contadores de não lidas da barra de cima ficam nítidos no iPhone, agora que a barra é sólida como a de baixo.",
  "changelog.entries.trust-network-ties-in-full-colour.title":
    "Ligações da rede de confiança com cor plena",
  "changelog.entries.trust-network-ties-in-full-colour.body":
    "Votos de confiança mútuos, convites e votos retirados têm agora as cores da legenda e os anéis leem-se num relance.",
  "changelog.entries.studio-account-menu-clears-the-player.title":
    "O Sair já não fica tapado pelo leitor de música",
  "changelog.entries.studio-account-menu-clears-the-player.body":
    "O menu da conta no Studio acaba agora acima da barra do leitor, por isso as últimas linhas estão sempre à mão.",
  "changelog.entries.studio-resume-where-you-left-off.title":
    "Retoma o Studio onde ficaste",
  "changelog.entries.studio-resume-where-you-left-off.body":
    "Liga Retomar e a tua fila volta depois de fechares o separador, com Tocado recentemente neste dispositivo.",
  "changelog.entries.staff-pdf-page-tool.title":
    "Uma ferramenta de páginas de PDF para a equipa",
  "changelog.entries.staff-pdf-page-tool.body":
    "A equipa pode remover, rodar, reordenar, juntar e dividir páginas de PDF no navegador, e os ficheiros ficam no dispositivo.",
  "changelog.entries.listing-menu-subsections.title":
    "Os menus ganham subsecções, com preços ao copo e à garrafa",
  "changelog.entries.listing-menu-subsections.body":
    "Põe Tinto, Branco e Rosé dentro de Vinhos, e cada vinho pode ter um preço ao copo e outro à garrafa.",
  "changelog.entries.directory-menu-peek.title":
    "O menu de um anúncio mostra só um avanço e abre a pedido",
  "changelog.entries.directory-menu-peek.body":
    "A secção do menu começa recolhida nos primeiros itens e abre com um clique; os atalhos já não cortam ao passar o rato.",
  "changelog.entries.listing-view-as-visitor.title":
    "Vê um anúncio como um visitante o vê",
  "changelog.entries.listing-view-as-visitor.body":
    "Moderadores e proprietários pré-visualizam a página do anúncio sem os controlos de moderação, de admin ou de proprietário.",
  "changelog.entries.listing-photo-reposition.title":
    "Reposiciona as fotos na página do teu anúncio",
  "changelog.entries.listing-photo-reposition.body":
    "Se geres um anúncio, podes arrastar e aproximar cada foto da galeria na própria página e ver como fica no telemóvel.",
  "changelog.entries.listing-public-questions-removed.title":
    "As perguntas públicas nos anúncios deixaram de existir",
  "changelog.entries.listing-public-questions-removed.body":
    "As páginas dos anúncios já não têm uma secção de perguntas públicas. Usa Enviar mensagem a este negócio para falares diretamente com quem gere.",
  "changelog.entries.calendar-location-is-the-street-address.title":
    "As entradas de calendário usam agora a morada",
  "changelog.entries.calendar-location-is-the-street-address.body":
    "Quem vai e quem organiza recebe a morada exata, e o Google, a Apple e o Outlook mostram o evento no mapa.",
  "changelog.entries.listing-whats-here-rows.title":
    "As páginas dos anúncios agrupam “O que há aqui” em linhas",
  "changelog.entries.listing-whats-here-rows.body":
    "Cada grupo mostra um ícone e o nome ao lado das suas etiquetas, e até uma lista longa fica compacta.",
  "changelog.entries.studio-artist-spotlight.title":
    "Conhece as novas secções Artista do mês e Novas estrelas no Studio",
  "changelog.entries.studio-artist-spotlight.body":
    "A gestão musical passa a organizar toda a página inicial do Studio no admin, incluindo as duas secções novas.",
  "changelog.entries.music-manager-producer.title":
    "Organiza eventos de música do QueerPulse com uma nova função",
  "changelog.entries.music-manager-producer.body":
    "A gestão musical marca artistas do Studio, gere a lista de pessoas e a entrada, e Música passa a ser uma família de eventos.",
  "changelog.entries.now-playing-no-side-scroll.title":
    "A coluna A tocar agora já não desliza para o lado",
  "changelog.entries.now-playing-no-side-scroll.body":
    "A etiqueta Mais ações no painel lateral do Studio deixou de fazer a coluna deslizar para os lados.",
  "changelog.entries.notifications-show-their-text.title":
    "As notificações mostram sempre o texto",
  "changelog.entries.notifications-show-their-text.body":
    "As linhas do sino e da página de notificações já não aparecem em branco enquanto o teu idioma ainda está a carregar.",
  "changelog.entries.bandcamp-artist-links.title":
    "Os links do Bandcamp abrem a página da pessoa artista",
  "changelog.entries.bandcamp-artist-links.body":
    "Um nome do Bandcamp num perfil passa a levar a nome.bandcamp.com, onde a música está mesmo.",
  "changelog.entries.studio-buy-music.title":
    "Compra música diretamente a artistas do Studio",
  "changelog.entries.studio-buy-music.body":
    "Pagas diretamente à pessoa artista, que confirma, e depois descarregas e podes aparecer no mural Com o apoio de.",
  "changelog.entries.menu-currency.title": "Moeda para o teu menu todo",
  "changelog.entries.menu-currency.body":
    "Escolhe uma moeda para o teu menu todo, no topo do editor. Cada campo de preço aceita um número e mostra a tua moeda ao lado, e a tua página mostra os valores nessa moeda.",
  "changelog.entries.studio-gapless-badge.title":
    "Vê quando um lançamento toca sem pausas",
  "changelog.entries.studio-gapless-badge.body":
    "Um pequeno ícone junto ao título explica porque é que a transição fica em pausa entre as faixas desse lançamento",
  "changelog.entries.studio-shelves-console.title":
    "Cura as prateleiras do Studio com as capas à frente",
  "changelog.entries.studio-shelves-console.body":
    "O destaque é agora um cartão grande, as prateleiras mostram capas e a escolha lista primeiro os lançamentos novos",
  "changelog.entries.studio-landing-v2.title":
    "Ouve artistas do Studio antes de entrares",
  "changelog.entries.studio-landing-v2.body":
    "A página do Studio toca faixas dos seus artistas, convence quem faz música e deixa pedir acesso.",
  "changelog.entries.studio-several-genres.title":
    "Escolhe vários géneros para um lançamento",
  "changelog.entries.studio-several-genres.body":
    "Álbuns, EPs e singles podem ter até cinco géneros, e o primeiro fica em destaque.",
  "changelog.entries.studio-daylight-light-mode.title":
    "O Studio ganha um novo modo claro",
  "changelog.entries.studio-daylight-light-mode.body":
    "Páginas brancas, cinzentos suaves e um só coral para ouvir e gostar, com o topo de cada lançamento tingido pela capa.",
  "changelog.entries.large-photos-upload.title":
    "Carrega fotos grandes do telemóvel sem erro",
  "changelog.entries.large-photos-upload.body":
    "As fotos grandes do telemóvel são reduzidas antes do envio e ficam tão nítidas como antes na plataforma.",
  "changelog.entries.library-folders-open-smoothly.title":
    "Abre e fecha pastas da Biblioteca com suavidade",
  "changelog.entries.library-folders-open-smoothly.body":
    "Os cartões de uma pasta entram e recolhem com calma, e tudo o que está por baixo desliza sem saltos.",
  "changelog.entries.studio-liked-genre-filter.title":
    "Filtra as tuas músicas de que gostas por género",
  "changelog.entries.studio-liked-genre-filter.body":
    "Por cima das músicas de que gostas há um botão por género, com quantas tens de cada um, e um toque mostra só esse género.",
  "changelog.entries.studio-welcome-once-per-account.title":
    "A boas-vindas do Studio aparece uma vez por conta",
  "changelog.entries.studio-welcome-once-per-account.body":
    "Acabas as boas-vindas uma vez e todos os teus dispositivos saltam-nas e guardam as tuas escolhas de género e humor.",
  "changelog.entries.studio-sidebar-covers.title":
    "Capas na barra lateral aberta do Studio",
  "changelog.entries.studio-sidebar-covers.body":
    "Com a barra lateral aberta, cada playlist, álbum e programa aparece ao lado da sua capa e reconheces cada uma num relance.",
  "changelog.entries.studio-menus-stay-below-header.title":
    "Os menus do Studio já não tapam a barra de cima",
  "changelog.entries.studio-menus-stay-below-header.body":
    'Um menu "..." fecha quando o botão dele passa por baixo da barra de cima, e a pesquisa fica sempre à vista.',
  "changelog.entries.studio-folded-sidebar.title":
    "Uma barra lateral recolhida mais limpa no Studio",
  "changelog.entries.studio-folded-sidebar.body":
    "Cada ícone e capa alinha numa só coluna ao centro, e a página onde estás acende num quadrado suave.",
  "changelog.entries.toasts-paper-slip.title":
    "Um novo visual para as mensagens de confirmação",
  "changelog.entries.toasts-paper-slip.body":
    "Um sinal de estado que se desenha sozinho, espaço para uma linha de contexto e várias juntam-se numa pilha.",
  "changelog.entries.studio-hero-fits-now-playing.title":
    "As páginas do Studio cabem ao lado de A tocar agora",
  "changelog.entries.studio-hero-fits-now-playing.body":
    "Com A tocar agora aberto, os botões passam a ícones para caberem numa linha e a cor da capa estende-se por baixo do painel.",
  "changelog.entries.studio-like-albums.title":
    "Dá gosto a álbuns, podcasts e playlists",
  "changelog.entries.studio-like-albums.body":
    "Álbuns, podcasts e playlists ganham um coração no lugar de Guardar, e o que gostas fica junto às tuas playlists.",
  "changelog.entries.badge-drawer-layout.title":
    "Uma folha de detalhe do emblema mais arrumada",
  "changelog.entries.badge-drawer-layout.body":
    "Espaço uniforme entre secções, uma faixa de dados mais limpa e um interruptor de perfil legível no telemóvel.",
  "changelog.entries.persona-open-studio-page.title":
    "Da persona para a sua página no Studio",
  "changelog.entries.persona-open-studio-page.body":
    "As personas de artista têm agora um botão Abrir página no Studio para quem tem acesso ao Studio.",
  "changelog.entries.studio-view-as-visitor.title":
    "Vê a tua página do Studio como um visitante",
  "changelog.entries.studio-view-as-visitor.body":
    "Os artistas podem pré-visualizar a sua página do Studio sem as ferramentas de dono e voltar à edição.",
  "changelog.entries.studio-link-previews.title":
    "Os links do Studio mostram pré-visualização quando os partilhas",
  "changelog.entries.studio-link-previews.body":
    "Um link do Studio enviado no WhatsApp, Instagram ou iMessage mostra o título, a descrição e uma imagem do Studio.",
  "changelog.entries.studio-now-playing-panel.title":
    "Painel A tocar agora no Studio",
  "changelog.entries.studio-now-playing-panel.body":
    "Quem faz cada faixa aparece ao lado de qualquer página do Studio, com a bio, Seguir, eventos e links de apoio.",
  "changelog.entries.studio-your-listening.title":
    "O que ouves, contagem de audições e apoiantes no Studio",
  "changelog.entries.studio-your-listening.body":
    "Audições anónimas para quem faz a música, os teus artistas de topo, um histórico para pausar ou limpar e apoio opcional.",
  "changelog.entries.audience-landing-pages.title":
    "Páginas para negócios, comunidades, artistas e profissionais",
  "changelog.entries.audience-landing-pages.body":
    "Quatro páginas novas mostram a cada grupo o que o QueerPulse lhes oferece, com listagens, eventos e páginas de persona de exemplo.",
  "changelog.entries.studio-dashboard-extras.title":
    "Crescimento, playlists e marcos no teu painel do Studio",
  "changelog.entries.studio-dashboard-extras.body":
    "Vê as pessoas novas por semana, as playlists públicas com as tuas faixas, uma lista por lançamento e marcos para partilhar.",
  "changelog.entries.studio-landing-page.title":
    "Nova página de entrada do Studio com ecrãs reais",
  "changelog.entries.studio-landing-page.body":
    "Quem visita vê o Studio em capturas, como se compara às grandes apps de streaming e como pedir um convite.",
  "changelog.entries.studio-playlist-folders.title":
    "Arruma as tuas playlists em pastas",
  "changelog.entries.studio-playlist-folders.body":
    "Junta playlists em pastas na tua biblioteca e na barra lateral, e só tu vês como as arrumas.",
  "changelog.entries.studio-artist-banner-hero.title":
    "Dá uma foto larga à tua página no Studio",
  "changelog.entries.studio-artist-banner-hero.body":
    "Põe uma foto de capa na tua página de artista e escolhe o layout de ponta a ponta ou o teu avatar sobre a foto.",
  "changelog.entries.studio-select-many-tracks.title":
    "Escolhe várias faixas de uma vez",
  "changelog.entries.studio-select-many-tracks.body":
    "Mantém premido ou marca as linhas e põe na fila, guarda ou tira o lote todo na barra que aparece.",
  "changelog.entries.studio-menus-everywhere.title":
    "Clique direito ou toque longo em tudo no Studio",
  "changelog.entries.studio-menus-everywhere.body":
    "Cartões, linhas e playlists abrem o mesmo menu de ações, e ele fica aberto quando levantas o dedo.",
  "changelog.entries.studio-one-button-look.title":
    "Um só estilo de botão em todo o Studio",
  "changelog.entries.studio-one-button-look.body":
    "Os botões do Studio têm agora um só aspeto, com mais contraste e uma área de toque inteira no telemóvel.",
  "changelog.entries.studio-calmer-now-playing.title":
    "Um ecrã A tocar mais calmo",
  "changelog.entries.studio-calmer-now-playing.body":
    "Capa e controlos cabem em qualquer ecrã, deslizar salta sem piscar e o Mais abre como folha no telemóvel.",
  "changelog.entries.studio-single-key-shortcuts-switch.title":
    "Desliga os atalhos de uma só tecla",
  "changelog.entries.studio-single-key-shortcuts-switch.body":
    "Um novo interruptor nas Definições desliga os atalhos de letras do leitor do Studio se te atrapalharem.",
  "changelog.entries.toasts-clear-the-notch.title":
    "As notificações ficam abaixo do entalhe do iPhone",
  "changelog.entries.toasts-clear-the-notch.body":
    "Na app instalada no iPhone, as notificações aparecem agora abaixo da barra de estado, nítidas e legíveis.",
  "changelog.entries.rsvp-connection-invites.title":
    "Leva conexões a um evento, cada uma com o seu convite",
  "changelog.entries.rsvp-connection-invites.body":
    "Escolhe conexões na tua confirmação. Cada pessoa aceita com os seus dados e, em eventos só por convite, quem organiza aprova.",
  "changelog.entries.trust-network-filters-redesigned.title":
    "Filtros da rede de confiança mais claros",
  "changelog.entries.trust-network-filters-redesigned.body":
    "Estado e tipo de conexão são chips com cor, e as datas têm atalhos como os últimos 3 meses.",
  "changelog.entries.studio-genre-mood-tiles.title":
    "Explora géneros e ambientes do Studio em mosaicos de cor",
  "changelog.entries.studio-genre-mood-tiles.body":
    "Cada género e ambiente tem a sua cor, um desenho próprio e a capa do lançamento mais recente.",
  "changelog.entries.studio-rail-exit.title":
    "Sai do Studio pelo fundo da barra lateral",
  "changelog.entries.studio-rail-exit.body":
    "Uma linha Voltar ao QueerPulse fica no fundo da barra, e o logótipo passa a abrir o início do Studio.",
  "changelog.entries.cleaner-playlist-owner-view.title":
    "Gere as tuas playlists numa página mais limpa",
  "changelog.entries.cleaner-playlist-owner-view.body":
    "Apagar e Sair ficam à parte a vermelho num menu calmo, e no computador os botões de cada faixa só surgem ao passar o rato.",
  "changelog.entries.studio-open-call-story.title":
    "Uma story da chamada aberta do Studio no Marketing do admin",
  "changelog.entries.studio-open-call-story.body":
    "Os admins podem descarregar uma story de Instagram, em inglês e português, a convidar artistas e DJs queer de Lisboa a juntar a sua música ao Studio.",
  "changelog.entries.playlist-invite-refusal-reasons.title":
    "Um convite recusado para uma playlist já diz porquê",
  "changelog.entries.playlist-invite-refusal-reasons.body":
    "Ao convidar quem edita, vês porque é que cada pessoa não pode entrar, como ainda não ter acesso ao Studio.",
  "changelog.entries.studio-seek-bar.title":
    "Percorre as faixas do Studio com uma barra de progresso mais suave",
  "changelog.entries.studio-seek-bar.body":
    "Ao passar o rato vês para onde saltas, arrastar só salta ao largar, e um toque na duração mostra o que falta.",
  "changelog.entries.rsvp-guest-stepper.title":
    "Escolhe quantas pessoas trazes com botões de mais e menos",
  "changelog.entries.rsvp-guest-stepper.body":
    "Ícones mostram o teu grupo num relance, e tudo cabe numa linha no telemóvel, seja qual for o tamanho.",
  "changelog.entries.team-portrait-cards.title":
    "Conhece a equipa mostra cada membro num cartão com retrato",
  "changelog.entries.team-portrait-cards.body":
    "Foto maior sobre uma faixa colorida, o @handle, a função numa etiqueta coral e quatro cartões por linha no computador.",
  "changelog.entries.team-shows-persona-owner.title":
    "As equipas dos negócios mostram quem está por trás de cada persona",
  "changelog.entries.team-shows-persona-owner.body":
    'Uma persona ligada chamada só "Poesia" ou "Programação" mostra agora o nome e as iniciais de quem a tem.',
  "changelog.entries.studio-headers-fit.title":
    "Os cabeçalhos do Studio voltam a caber",
  "changelog.entries.studio-headers-fit.body":
    "Nos álbuns e playlists, os botões de ouvir ficam numa só linha em tablets, e o logótipo QueerPulse já não tem espaço a meio.",
  "changelog.entries.studio-keeps-playing-when-locked.title":
    "O Studio continua a tocar com o Android bloqueado",
  "changelog.entries.studio-keeps-playing-when-locked.body":
    "Mudar de música com o ecrã desligado parava tudo poucos segundos depois de começar a faixa seguinte.",
  "changelog.entries.studio-listening-sidebar.title":
    "A barra lateral do Studio é para ouvir",
  "changelog.entries.studio-listening-sidebar.body":
    "As tuas playlists estão na barra lateral, e as ferramentas de criação passaram para o menu do teu perfil.",
  "changelog.entries.studio-play-without-gaps.title":
    "Os lançamentos podem tocar sem pausas",
  "changelog.entries.studio-play-without-gaps.body":
    "A transição junta agora as faixas de um álbum com volume estável, e álbuns ao vivo e mixes marcados seguem direto.",
  "changelog.entries.studio-waveform-shows-loud-songs.title":
    "As músicas altas ganham uma onda a sério no Studio",
  "changelog.entries.studio-waveform-shows-loud-songs.body":
    "A onda segue a energia de cada momento da música, por isso as faixas masterizadas mostram as partes calmas e intensas.",
  "changelog.entries.nav-closes-on-page-change.title":
    "Os menus do telemóvel fecham quando mudas de página",
  "changelog.entries.nav-closes-on-page-change.body":
    "Com o menu Você ou Mais aberto, toca num separador ou no sino e o menu fecha ao abrir a nova página.",
  "changelog.entries.community-giving.title":
    "As comunidades ganham um separador Apoiar",
  "changelog.entries.community-giving.body":
    "Quem gere a comunidade lista links de donativos, números MB WAY e IBANs, e qualquer pessoa os abre ou copia num toque.",
  "changelog.entries.mobile-profile-trust.title":
    "Perfis no telemóvel mostram quem deu voto de confiança e quem conheces em comum",
  "changelog.entries.mobile-profile-trust.body":
    "Por baixo da bio vês agora as caras e os nomes de cada voto de confiança e as vossas conexões em comum.",
  "changelog.entries.studio-safety-moderation.title":
    "O Studio ganha avisos de conteúdo e reivindicações de direitos",
  "changelog.entries.studio-safety-moderation.body":
    "As faixas podem levar um aviso que pergunta antes de tocar, e a nossa equipa analisa cada reivindicação de direitos.",
  "changelog.entries.community-volunteering-tab.title":
    "Encontra funções de voluntariado em cada comunidade",
  "changelog.entries.community-volunteering-tab.body":
    "O separador Voluntariado mostra as funções abertas de uma comunidade, e quem a gere pode publicar uma ali.",
  "changelog.entries.volunteer-closed-signups.title":
    "As funções de voluntariado fechadas deixam de aceitar inscrições",
  "changelog.entries.volunteer-closed-signups.body":
    "As funções publicadas por comunidades privadas também ficam fora do quadro público de voluntariado.",
  "changelog.entries.admin-creator-drafts.title":
    "Rascunhos em curso no painel de administração",
  "changelog.entries.admin-creator-drafts.body":
    "Quem administra pré-visualiza rascunhos por acabar de comunidades, personas e negócios e pode escrever a quem os criou.",
  "changelog.entries.drafts-saved-to-your-account.title":
    "Os rascunhos seguem-te entre dispositivos",
  "changelog.entries.drafts-saved-to-your-account.body":
    "Rascunhos de eventos, comunidades e alterações de anúncios ficam na tua conta e abrem noutro dispositivo.",
  "changelog.entries.trust-network-rebuilt-for-admins.title":
    "Rede de confiança refeita para a moderação",
  "changelog.entries.trust-network-rebuilt-for-admins.body":
    "Casos para rever com motivos, árvore de convites, filtros, vista em lista, ligações para partilhar e versão para telemóvel.",
  "changelog.entries.tattoo-artist-pages.title":
    "Tatuadores ganham uma página para marcarem sessões",
  "changelog.entries.tattoo-artist-pages.body":
    "Estado da agenda, preços, trabalho cicatrizado e de cicatrizes, guest spots e loja, com fotos desfocadas até tocares.",
  "changelog.entries.business-team.title":
    "Conhece a equipa nas páginas de negócios",
  "changelog.entries.business-team.body":
    "Os negócios mostram as personas que lá trabalham, e cada persona mostra onde trabalha.",
  "changelog.entries.studio-wav-aiff-uploads.title":
    "Envia masters WAV e AIFF para o Studio",
  "changelog.entries.studio-wav-aiff-uploads.body":
    "Larga masters WAV ou AIFF no Studio e o teu navegador converte-os em MP3 antes do envio.",
  "changelog.entries.studio-rich-cards.title":
    "Partilha música do Studio em conversas e publicações",
  "changelog.entries.studio-rich-cards.body":
    "Faixas, lançamentos e playlists tocam dentro das mensagens, grupos, publicações, feed, fórum e páginas de personas.",
  "changelog.entries.studio-collaborative-playlists.title":
    "Edita playlists do Studio em conjunto",
  "changelog.entries.studio-collaborative-playlists.body":
    "Convida conexões ou quem gere a tua persona contigo para editarem uma playlist do Studio.",
  "changelog.entries.event-cover-posters.title":
    "As capas dos eventos aceitam cartazes verticais",
  "changelog.entries.event-cover-posters.body":
    "Carrega o cartaz do teu evento como capa e ele aparece inteiro, rodeado por uma versão desfocada de si.",
  "changelog.entries.event-description-limit.title":
    "As descrições de eventos param nos 1200 caracteres",
  "changelog.entries.event-description-limit.body":
    "O contador e o servidor usam o mesmo limite, por isso o que escreves cabe no cartão do quadro.",
  "changelog.entries.feed-connect-shows-pending.title":
    "Os cartões do feed mostram Pendente depois de pedires para conectar",
  "changelog.entries.feed-connect-shows-pending.body":
    "Atualizar a página já não volta a pôr o botão em Conectar, e ao tocá-lo vês o pedido que já está à espera.",
  "changelog.entries.chat-stays-with-the-newest-message.title":
    "As mensagens ficam no ecrã enquanto escreves no iPhone",
  "changelog.entries.chat-stays-with-the-newest-message.body":
    "Ao escrever, a mensagem mais recente fica à vista, o cabeçalho no ecrã e a caixa de mensagem assente no teclado.",
  "changelog.entries.manifesto-links-open-in-place.title":
    "Lê onde nos posicionamos sem sair da página inicial",
  "changelog.entries.manifesto-links-open-in-place.body":
    "Onde nos posicionamos e Como mantemos isto seguro abrem agora como resumos, cada um com ligação à página completa.",
  "changelog.entries.unread-count-in-browser-tab.title":
    "Contagem de não lidas no separador do browser",
  "changelog.entries.unread-count-in-browser-tab.body":
    "O título do separador mostra algo como (3) QueerPulse, somando as tuas conversas e notificações por ler.",
  "changelog.entries.tags-and-snippets-type-normally.title":
    "As tags de um item aceitam vírgulas, e os trechos de código uma nova linha",
  "changelog.entries.tags-and-snippets-type-normally.body":
    "Uma vírgula ou um Enter que acabaste de escrever já não desaparece, por isso podes escrever várias tags e trechos com várias linhas, não só colá-los.",
  "changelog.entries.directory-online-tab.title":
    "O diretório ganha um separador Online",
  "changelog.entries.directory-online-tab.body":
    "Os negócios queer e queer-friendly que só existem online têm agora a sua própria vista, ao lado de Lista e Mapa.",
  "changelog.entries.online-only-businesses-no-blank-location.title":
    "Os negócios só online já não mostram uma localização em branco",
  "changelog.entries.online-only-businesses-no-blank-location.body":
    "O cabeçalho da página diz Só online em vez de dois pontos soltos, e nunca recebem um pin no mapa.",
  "changelog.entries.item-editor-drawer-redesign.title":
    "Uma gaveta mais clara para editar os itens da persona",
  "changelog.entries.item-editor-drawer-redesign.body":
    "O conteúdo fica numa coluna e as definições numa barra lateral, e o rodapé diz porque é que Guardar está ou não pronto.",
  "changelog.entries.collaborators-from-your-connections.title":
    "Credita colaborações a partir das tuas conexões",
  "changelog.entries.collaborators-from-your-connections.body":
    "O seletor de colaborações procura agora só entre as pessoas com quem estás conectade. Os créditos que já deste a outras pessoas ficam, e podes removê-los.",
  "changelog.entries.new-sections-show-in-preview.title":
    "As secções novas aparecem na pré-visualização ao vivo",
  "changelog.entries.new-sections-show-in-preview.body":
    "O primeiro item acrescentado a uma secção vazia, ou um novo Destaque, já não fica invisível na pré-visualização.",
  "changelog.entries.product-manager-and-cultural-producer-roles.title":
    "Duas novas funções na equipa: Gestão de produto e Produção cultural",
  "changelog.entries.product-manager-and-cultural-producer-roles.body":
    "Gestão de produto cuida do roadmap, do uso das funcionalidades e da fila de ideias; Produção cultural, da página inicial, do kit de imprensa e dos filmes.",
  "changelog.entries.persona-preview-shows-every-edit.title":
    "A pré-visualização da persona mostra cada alteração enquanto a fazes",
  "changelog.entries.persona-preview-shows-every-edit.body":
    "As redes sociais e os links de Parte de aparecem antes de guardares, e a pré-visualização vai até ao bloco que estás a preencher.",
  "changelog.entries.descriptions-keep-line-breaks.title":
    "As descrições dos itens mantêm as mudanças de linha",
  "changelog.entries.descriptions-keep-line-breaks.body":
    "Na tua página de persona, na pré-visualização e na vista ampliada do Studio, as linhas e os parágrafos leem-se como os escreveste.",
  "changelog.entries.game-master-page-blocks.title":
    "As páginas de mestre de jogo são mais fáceis de preencher",
  "changelog.entries.game-master-page-blocks.body":
    "À mesa divide-se em cartões com título, os formatos e as ferramentas de segurança explicam cada opção, e os sistemas trazem sugestões a um toque.",
  "changelog.entries.campaigns-and-sessions-in-your-words.title":
    "Campanhas e sessões à medida de como as mesas funcionam",
  "changelog.entries.campaigns-and-sessions-in-your-words.body":
    "Uma campanha diz quando jogas por palavras tuas, como Domingos, de 15 em 15 dias. As sessões têm seletores de dia e hora e dizem Mesa cheia quando enchem.",
  "changelog.entries.second-starred-item-stays.title":
    "Um segundo item com estrela já não desaparece",
  "changelog.entries.second-starred-item-stays.body":
    "Só o item em Destaque sai da sua secção. Qualquer outro item com estrela fica na tua página.",
  "changelog.entries.gathering-names-its-community.title":
    "A página de um evento diz com que comunidade é organizado",
  "changelog.entries.gathering-names-its-community.body":
    "Aparece no cabeçalho e por baixo de quem organiza, com link. O nome de uma comunidade privada só aparece a quem é membro e a quem organiza.",
  "changelog.entries.hosting-with-a-community-is-for-its-team.title":
    "Só quem é dono, co-dono ou modera uma comunidade pode organizar com ela",
  "changelog.entries.hosting-with-a-community-is-for-its-team.body":
    "Organizar com uma comunidade põe o nome dela no evento, por isso o seletor só mostra comunidades que ajudas a gerir.",
  "changelog.entries.host-with-a-community-is-not-visibility.title":
    "Organizar com uma comunidade já não parece uma definição de visibilidade",
  "changelog.entries.host-with-a-community-is-not-visibility.body":
    "O seletor diz agora Organizar com uma comunidade, e que isso não muda quem o pode ver. Um evento Público também pode ter uma.",
  "changelog.entries.launch-films-and-marketing-videos.title":
    "Filmes de lançamento, feitos a partir da própria QueerPulse",
  "changelog.entries.launch-films-and-marketing-videos.body":
    "Três filmes curtos feitos com o design e as palavras da app, com uma banda sonora gerada em código, que a equipa vê na administração.",
  "changelog.entries.podcast-feed-import.title":
    "Importa os episódios de um podcast a partir do feed",
  "changelog.entries.podcast-feed-import.body":
    "Cola o teu feed no editor da persona. Os episódios novos esperam que os publiques, ou publicam-se sozinhos se ligares essa opção.",
  "changelog.entries.video-and-audio-persona-kinds.title":
    "Personas para criação de vídeo, produção de podcast e rádio",
  "changelog.entries.video-and-audio-persona-kinds.body":
    "Quatro tipos novos, e o seletor de criação sugere agora os tipos que encaixam no trabalho do teu perfil.",
  "changelog.entries.who-owns-and-runs-it-tags.title":
    "Mostra quem é dono e gere um negócio",
  "changelog.entries.who-owns-and-runs-it-tags.body":
    "Quem é dono pode marcar um espaço como gerido por mulheres, pessoas trans ou pessoas não binárias, e o diretório pode filtrar por isso.",
  "changelog.entries.listing-photos-use-the-photo-picker.title":
    "Fotos de listagens, avaliações e espaços usam o seletor",
  "changelog.entries.listing-photos-use-the-photo-picker.body":
    "Escolhe entre os teus carregamentos ou carrega uma nova, confirma antes de remover e vê a capa recortada como no cartão.",
  "changelog.entries.persona-next-saves-chapter.title":
    "Seguinte guarda os blocos da página da persona",
  "changelog.entries.persona-next-saves-chapter.body":
    "Passar ao capítulo seguinte, ou a Pôr no ar, guarda o que acabaste de mudar.",
  "changelog.entries.publish-listing-confirm.title":
    "Confirma um espaço antes de ficar público",
  "changelog.entries.publish-listing-confirm.body":
    "Publicar pede agora confirmação, na fila, na pré-visualização ou numa seleção em massa, antes de chegar aos membros.",
  "changelog.entries.every-sent-invite-shows.title":
    "Todos os convites que enviaste aparecem na lista",
  "changelog.entries.every-sent-invite-shows.body":
    "Mostrar mais carrega os teus convites enviados mais antigos de 20 em 20, e cada separador conta todos os seus.",
  "changelog.entries.forum-replies-read-as-a-tree.title":
    "As respostas do fórum ligam-se como uma árvore de conversa",
  "changelog.entries.forum-replies-read-as-a-tree.body":
    "Linhas ligam cada resposta àquela a que responde. Toca numa linha para recolher o ramo; conversas longas abrem ali mesmo.",
  "changelog.entries.persona-chats-name-the-person.title":
    "Conversas com uma persona com o nome do ofício mostram quem está por trás",
  "changelog.entries.persona-chats-name-the-person.body":
    'Uma persona ligada com o nome do ofício aparece como "Nome | Ofício" nas conversas, citações e notificações.',
  "changelog.entries.listing-wizard-phone-and-dark-fixes.title":
    "Os formulários de espaços cabem em telemóveis pequenos e leem-se no modo escuro",
  "changelog.entries.listing-wizard-phone-and-dark-fixes.body":
    "A barra de passos vê-se no modo escuro e a 375px, e a barra de gravar do editor fica acima dos separadores.",
  "changelog.entries.admin-listing-edits-save-anywhere.title":
    "Editar um espaço na administração guarda a partir de qualquer passo",
  "changelog.entries.admin-listing-edits-save-anywhere.body":
    "Espaços publicados ganham Guardar e publicar, e a página mostra o espaço e o estado dele.",
  "changelog.entries.listing-languages-asked-once.title":
    "Os idiomas são pedidos uma só vez ao listar um espaço",
  "changelog.entries.listing-languages-asked-once.body":
    "Os idiomas falados ficam só no campo próprio, por isso as seis etiquetas ficam livres para o resto.",
  "changelog.entries.flat-success-in-dialogs.title":
    "As confirmações dentro de uma janela ficam lisas",
  "changelog.entries.flat-success-in-dialogs.body":
    "Enviar uma mensagem ou sinalizar um espaço seguro acaba agora num ecrã de conclusão desenhado na própria janela.",
  "changelog.entries.listing-queue-row-edit.title":
    "Edita um espaço diretamente na fila de revisão",
  "changelog.entries.listing-queue-row-edit.body":
    "Quem é admin tem um botão Editar em cada espaço que ainda não tem dono, ao lado de Ver página.",
  "changelog.entries.admin-listing-full-editor.title":
    "A equipa edita espaços com todos os campos de quem os gere",
  "changelog.entries.admin-listing-full-editor.body":
    "A edição de espaços da equipa passa a ter menu, serviços e loja, acessibilidade e horários de dias especiais.",
  "changelog.entries.admin-listing-edit-jump-ahead.title":
    "A equipa salta direto para qualquer passo ao editar um espaço",
  "changelog.entries.admin-listing-edit-jump-ahead.body":
    "Cada passo no topo da edição abre-se com um toque, desde que os passos anteriores estejam completos.",
  "changelog.entries.notes-on-declined-invite-requests.title":
    "A equipa pode anotar os pedidos de convite recusados",
  "changelog.entries.notes-on-declined-invite-requests.body":
    "Uma nota privada em cada pedido recusado guarda o porquê e quem a editou por último. Quem pediu nunca a vê.",
  "changelog.entries.member-cards-full-photo.title":
    "Os cartões de membros abrem com uma foto em altura total",
  "changelog.entries.member-cards-full-photo.body":
    "No computador, os cartões do feed e do diretório mostram a foto ao lado dos detalhes, ou as iniciais quando não há.",
  "changelog.entries.online-listings-drop-place-fields.title":
    "Os negócios só online têm uma página à medida",
  "changelog.entries.online-listings-drop-place-fields.body":
    "Sem direções, bairro, horário nem perguntas de acesso físico; a opção só online aparece logo no início do registo.",
  "changelog.entries.community-invite-search-every-connection.title":
    "Os convites de comunidade procuram em todas as tuas conexões",
  "changelog.entries.community-invite-search-every-connection.body":
    "Quem fica além das primeiras vinte também aparece, e só podes convidar pessoas com quem tens conexão.",
  "changelog.entries.draft-history-compact-timeline.title":
    "Um histórico de versões mais arrumado no editor de artigos",
  "changelog.entries.draft-history-compact-timeline.body":
    "Cada versão guardada cabe numa linha, a mais recente fica marcada e os históricos longos recolhem-se.",
  "changelog.entries.decided-requests-show-what-they-sent.title":
    "Os pedidos decididos guardam o que a pessoa enviou",
  "changelog.entries.decided-requests-show-what-they-sent.body":
    "Abre um pedido decidido para reler a mensagem, a cidade, como soube de nós e quem a recomendou.",
  "changelog.entries.iphone-push-keeps-arriving.title":
    "As notificações no iPhone continuam a chegar",
  "changelog.entries.iphone-push-keeps-arriving.body":
    "As notificações no iPhone continuam a chegar mesmo depois de dias sem abrir a app, nas mensagens e no resto.",
  "changelog.entries.lists-survive-failed-page.title":
    "As listas guardam o que já carregaram",
  "changelog.entries.lists-survive-failed-page.body":
    "Quando falha carregar mais, o que já tens fica no ecrã e aparece um Tentar de novo por baixo.",
  "changelog.entries.errors-follow-your-language.title":
    "As mensagens de erro seguem a tua língua",
  "changelog.entries.errors-follow-your-language.body":
    "Quem lê em português vê as recusas em português, e os limites diários dizem claramente o que aconteceu.",
  "changelog.entries.update-always-finishes.title":
    "A atualização já não fica presa",
  "changelog.entries.update-always-finishes.body":
    "O cartão de atualização mostra uma linha de progresso e recarrega sempre, mesmo num separador aberto com recarga forçada.",
  // 6 Oct 2026: linhas transitadas das análises (PRD-320, PRD-323, PRD-325, PRD-327, PRD-329, ENG-190).
  "changelog.entries.gathering-links-from-feed-open.title":
    "As ligações para eventos no feed já abrem",
  "changelog.entries.gathering-links-from-feed-open.body":
    "As ligações no feed e nas notificações abrem o evento certo, incluindo os que já passaram, marcados como terminados.",
  "changelog.entries.new-member-cards-show-what-you-share.title":
    "Os cartões de novas pessoas mostram o que têm em comum",
  "changelog.entries.new-member-cards-show-what-you-share.body":
    "O que a pessoa escreveu vem primeiro, os interesses em comum à frente e várias chegadas num só cartão.",
  "changelog.entries.connect-request-note-when-answering.title":
    "Vê o que te escreveram antes de responder ao pedido",
  "changelog.entries.connect-request-note-when-answering.body":
    'O painel "pediu-te primeiro" mostra a mensagem e o motivo, com as três respostas na mesma linha.',
  "changelog.entries.message-arrival-chime.title":
    "Um som suave quando chega uma mensagem",
  "changelog.entries.message-arrival-chime.body":
    "Toca com o aviso de nova mensagem, ignora conversas silenciadas e desliga-se em Definições, Notificações.",
  "changelog.entries.new-members-grouped-by-week.title":
    "Quem chegou, agrupado pela semana em que se juntou",
  "changelog.entries.new-members-grouped-by-week.body":
    "Cada semana tem o seu cartão no separador Tudo, e Ver todas abre-se com suavidade.",
  "changelog.entries.gathering-venue-fills-address.title":
    "Escolher um espaço preenche a morada",
  "changelog.entries.gathering-venue-fills-address.body":
    "Escolhe um sítio do diretório e a morada vem com ele, só tens de dizer como se entra.",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.title":
    "A coorganização tem etiqueta e o local ganha destaque num evento",
  "changelog.entries.gathering-cohosts-and-venue-stand-out.body":
    "Em Quem vai, a coorganização aparece marcada ao lado de quem organiza, e o nome do local abre o Como chegar em letra grande.",
  "changelog.entries.checkin-tab.title": "Faz o check-in a partir da gestão",
  "changelog.entries.checkin-tab.body":
    "Lê cartões seguidos, procura na lista toda e mantém o ecrã ligado no modo foco à porta.",
  "changelog.entries.manage-field-editors.title":
    "Edita cada detalhe do evento no seu próprio editor",
  "changelog.entries.manage-field-editors.body":
    "Data, hora, capacidade e descrição abrem cada uma o seu editor, e mudar a data agora fica mesmo guardado.",
  "changelog.entries.film-preview-sound-at-once.title":
    "As pré-visualizações dos filmes de marketing tocam a música logo",
  "changelog.entries.film-preview-sound-at-once.body":
    "Cada filme traz a banda sonora já gravada, e a pré-visualização deixa de esperar que a música seja composta.",
  "changelog.entries.film-full-screen-fills-the-window.title":
    "Os filmes de marketing expandem num só movimento",
  "changelog.entries.film-full-screen-fills-the-window.body":
    "O ecrã inteiro agora ocupa a janela no próprio sítio, e o filme cresce e encolhe sem o salto do navegador.",
  "changelog.entries.resize-keeps-your-place.title":
    "Redimensionar a janela mantém o teu lugar",
  "changelog.entries.resize-keeps-your-place.body":
    "Separadores e texto escrito sobrevivem à passagem para largura de telemóvel, e os de Gerir mostram o foco inteiro.",
  "changelog.entries.feed-holds-still-while-loading.title":
    "O feed fica quieto enquanto carregam mais cartões",
  "changelog.entries.feed-holds-still-while-loading.body":
    "Os cartões semanais de novos membros que já vês ficam iguais ao fazer scroll, e quem aparece depois tem cartão próprio.",
  "changelog.entries.tag-people-in-gathering-descriptions.title":
    "Marca membros e negócios na descrição dos eventos",
  "changelog.entries.tag-people-in-gathering-descriptions.body":
    "Usa @ ou b/ ao escrever, e os membros e donos de negócios marcados recebem uma notificação de menção.",
  "changelog.entries.edit-notified-count.title":
    "Vê quantas pessoas uma edição avisou mesmo",
  "changelog.entries.edit-notified-count.body":
    "Depois de guardares, o número mostra quem foi avisado de uma nova hora ou local, e não aparece nas outras edições.",
  "changelog.entries.empty-now-card-leads-with-doors.title":
    "Um cartão Agora sem estado abre com aquilo para que estás disponível",
  "changelog.entries.empty-now-card-leads-with-doors.body":
    "Quem visita vê as portas logo no topo sem um título vazio, e tu tens uma pergunta que abre o editor.",
  "changelog.entries.forum-post-menu-opens-smoothly.title":
    "O menu dos tópicos e respostas do fórum abre com suavidade",
  "changelog.entries.forum-post-menu-opens-smoothly.body":
    "Surge aos poucos a partir do botão de três pontos, e aparece logo com o movimento reduzido ligado.",
  "changelog.entries.social-profile-link-shows-destination.title":
    "Os links de quem pede para entrar mostram para onde vão",
  "changelog.entries.social-profile-link-shows-destination.body":
    "Na revisão, cada link de rede social tem um ícone de novo separador e mostra o endereço real sempre que a grafia parece estranha.",
  "changelog.entries.invite-social-profile.title":
    "Partilha um perfil numa rede social ao pedir para entrar",
  "changelog.entries.invite-social-profile.body":
    "É opcional e só a nossa equipa de revisão o vê, e ajuda-nos a receber novas pessoas mais depressa.",
  "changelog.entries.other-approval-note.title":
    "Explica por palavras tuas uma aprovação por Outro motivo",
  "changelog.entries.other-approval-note.body":
    "Escolher Outro ao acolher alguém pede agora uma nota curta, que aparece no pedido decidido.",
  "changelog.entries.tidier-applicant-card.title":
    "Um cabeçalho mais arrumado nos pedidos para entrar",
  "changelog.entries.tidier-applicant-card.body":
    "A caixa de seleção passa para o canto e um pedido só mostra um selo vermelho quando passa do prazo.",
  "changelog.entries.copy-applicant-email.title":
    "Copia o email de quem pediu para entrar num clique",
  "changelog.entries.copy-applicant-email.body":
    "Os pedidos decididos têm um botão de copiar ao lado do email, pronto a colar na mensagem com o convite.",
  "changelog.entries.out-and-about-access-questions.title":
    "Os negócios itinerantes têm as suas próprias perguntas de acesso",
  "changelog.entries.out-and-about-access-questions.body":
    "Visitas e serviços ao domicílio respondem sobre o percurso, e os cartões dos eventos mostram quem os dinamiza.",
  "changelog.entries.suggested-people-reasons-line-up.title":
    "Os motivos em Pessoas que talvez conheças ficam alinhados",
  "changelog.entries.suggested-people-reasons-line-up.body":
    "O motivo de cada sugestão fica logo acima de Conectar, à mesma altura em todos os cartões.",
  "changelog.entries.tab-unread-count-clears.title":
    "A contagem de não lidas no separador desaparece quando lês",
  "changelog.entries.tab-unread-count-clears.body":
    "Em algumas páginas o (1) ficava no título do separador depois de o sino esvaziar, até recarregares.",
  "changelog.entries.share-my-plans-in-the-header.title":
    "Partilhar os meus planos sobe para o topo do evento",
  "changelog.entries.share-my-plans-in-the-header.body":
    "Quando vais, um ícone de escudo ao lado de Adicionar ao calendário envia os teus planos a alguém de confiança.",
  "changelog.entries.studio-v2.title":
    "Playlists, artistas para seguir e géneros no Studio",
  "changelog.entries.studio-v2.body":
    "Cria e partilha playlists, segue artistas para saberes dos lançamentos, explora por género e vê os teus números.",
  "changelog.entries.studio-phone-tabs.title":
    "Separadores do Studio e menu lateral no telemóvel",
  "changelog.entries.studio-phone-tabs.body":
    "Início, Pesquisar, Biblioteca e Concursos ficam numa barra em baixo, e o teu avatar abre o resto do Studio.",
  "changelog.entries.readable-placeholder-initials.title":
    "Iniciais mais legíveis nos espaços de foto",
  "changelog.entries.readable-placeholder-initials.body":
    "As iniciais e legendas nos círculos de foto vazios cumprem agora as regras de contraste, no modo claro e escuro.",
  "changelog.entries.studio-light-mode-account-menu.title":
    "Studio em modo claro, com o seu menu de conta",
  "changelog.entries.studio-light-mode-account-menu.body":
    "O Studio segue o tema da app, e o teu avatar abre a biblioteca, as páginas de artista e o regresso ao QueerPulse.",
  "changelog.entries.studio-v2-fixes.title":
    "Studio mais legível e ordem das faixas estável",
  "changelog.entries.studio-v2-fixes.body":
    "As páginas do Studio leem-se bem no telemóvel e em português, e remover um carregamento falhado mantém a ordem das faixas.",
  "changelog.entries.studio-liked-songs.title":
    "Põe gosto numa música e guarda-a nas Músicas de que gostas",
  "changelog.entries.studio-liked-songs.body":
    "Toca no coração de qualquer faixa e ela vai para uma playlist privada que todos os membros têm desde o início.",
  "changelog.entries.studio-close-player.title":
    "Fecha o leitor do Studio quando acabares",
  "changelog.entries.studio-close-player.body":
    "Um botão de fechar para o som e esconde a barra até tocares algo novo.",
  "changelog.entries.studio-smooth-waveform.title":
    "A barra do player do Studio mexe-se com suavidade",
  "changelog.entries.studio-smooth-waveform.body":
    "A onda desliza a cada frame e o play, o volume, a troca de faixa e a própria barra entram no sítio com suavidade.",
  "changelog.entries.studio-queue-clears-nav.title":
    "A fila do Studio fica abaixo do menu do site",
  "changelog.entries.studio-queue-clears-nav.body":
    "Nas páginas fora do Studio, a fila aberta começa por baixo da barra do menu e o título e o botão de fechar ficam à vista.",
  "changelog.entries.studio-artist-kinds.title":
    "Podcasts, spoken word e áudio de performance no Studio",
  "changelog.entries.studio-artist-kinds.body":
    "Podcasts, poesia e performance chegam ao Studio: episódios, transcrições e fontes creditadas.",
  "changelog.entries.studio-listening.title": "Um leitor completo no Studio",
  "changelog.entries.studio-listening.body":
    "Fila, ecrã A tocar agora, letras sincronizadas, capítulos nas misturas, forma de onda, volume equilibrado, transição entre faixas, temporizador e atalhos de teclado.",
  "changelog.entries.studio-v3-artist-tools.title":
    "Lançamentos agendados, kits de imprensa e novidades no Studio",
  "changelog.entries.studio-v3-artist-tools.body":
    "Agenda lançamentos com Avisa-me, partilha pré-escutas privadas, junta links de compra, imprime a folha e publica novidades.",
  "changelog.entries.studio-discovery.title":
    "Descobre música do Studio por ambiente, cena e escolhas da equipa",
  "changelog.entries.studio-discovery.body":
    "Ouve rádio de género ou ambiente e credita personas nas tuas faixas depois de a pessoa artista creditada aceitar.",
  "changelog.entries.studio-open-pages.title":
    "Ajuda, direitos e definições do Studio abertos",
  "changelog.entries.studio-open-pages.body":
    "Ajuda, Direitos, Termos e Definições já funcionam para quem tem acesso ao Studio, um lançamento retirado explica-se e quem publica pode contestar uma retirada.",
  "changelog.entries.see-everyone-going.title":
    "Vê toda a gente que vai a um evento",
  "changelog.entries.see-everyone-going.body":
    'Toca em "+N mais" em Quem vai e a lista completa abre ali mesmo, sem quem escolheu ir em privado.',
  "changelog.entries.pending-ownership-claims-count.title":
    "As reivindicações à espera mostram um número",
  "changelog.entries.pending-ownership-claims-count.body":
    "O menu de administração e o separador de reivindicações contam as que esperam, e aprovar uma pede agora confirmação.",
  "changelog.entries.balanced-headline-wraps.title":
    "Os títulos já não deixam a última palavra sozinha",
  "changelog.entries.balanced-headline-wraps.body":
    "Os títulos dividem-se por igual entre linhas, por isso um destaque como o do guia para anfitriões mantém a frase junta.",
  "changelog.entries.host-guide-fits-phones.title":
    "O guia para anfitriões lê-se melhor no telemóvel",
  "changelog.entries.host-guide-fits-phones.body":
    "Os passos usam a largura toda do ecrã, os formatos ficam em linhas compactas e o botão de criar já não se repete.",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.title":
    "Posts do fórum cabem no telemóvel",
  "changelog.entries.forum-compose-fits-phones-unfollows-stick.body":
    "Escrever um post no fórum cabe no ecrã do telemóvel, e uma persona que deixas de seguir sai logo da tua lista.",
  "changelog.entries.calendar-entries-carry-description-and-host.title":
    "As entradas de calendário trazem a descrição do evento",
  "changelog.entries.calendar-entries-carry-description-and-host.body":
    "As notas trazem a descrição, quem organiza e para que comunidades, antes da ligação.",
  "changelog.entries.community-menu-local-places.title":
    "Os espaços locais passam para o menu Comunidade",
  "changelog.entries.community-menu-local-places.body":
    "O diretório e a Habitação estão em Eventos e lugares e os Parceiros em Pessoas, e a barra de topo tem menos um menu.",
  "changelog.entries.marketing-flyers.title":
    "Flyers de eventos e ficheiros da t-shirt da equipa no Marketing do admin",
  "changelog.entries.marketing-flyers.body":
    "A equipa admin pode ver e descarregar o flyer do primeiro evento e os ficheiros de impressão da t-shirt da equipa.",
  "changelog.entries.search-first-work-picker.title":
    "Encontra o teu trabalho escrevendo o nome",
  "changelog.entries.search-first-work-picker.body":
    '"O que fazes?" abre numa caixa de pesquisa, com todas as áreas arrumadas em 10 grupos para explorar.',
  "changelog.entries.taken-down-gatherings-off-venue-pages.title":
    "Eventos retirados saem das páginas dos espaços",
  "changelog.entries.taken-down-gatherings-off-venue-pages.body":
    "Também deixam de contar para o selo que diz que um espaço acolhe eventos.",
  "changelog.entries.settings-save-bar-on-phones.title":
    "A barra de guardar das Definições cabe no telemóvel",
  "changelog.entries.settings-save-bar-on-phones.body":
    "Fica longe do campo que acabaste de mudar, e os chips dos seletores têm a altura de um polegar no ecrã tátil.",
  "changelog.entries.guest-communities-on-gatherings.title":
    "Organiza um evento com outras comunidades",
  "changelog.entries.guest-communities-on-gatherings.body":
    "Convida outras comunidades como convidadas: quando a equipa aceita, aparece na página delas e chega a quem as integra.",
  "changelog.entries.studio-v1.title": "Ouve e carrega música no Studio",
  "changelog.entries.studio-v1.body":
    "Com acesso ao Studio, ouves lançamentos de personas de música e DJ em toda a app e carregas os teus.",
  "changelog.entries.private-notes-on-invites.title":
    "Notas privadas nos convites que envias",
  "changelog.entries.private-notes-on-invites.body":
    "Aponta para quem é cada convite, ao criá-lo ou mais tarde. Só tu e a nossa equipa veem a nota.",
  "changelog.entries.admin-refresh-expired-invites.title":
    "Os admins podem renovar o convite expirado de qualquer pessoa",
  "changelog.entries.admin-refresh-expired-invites.body":
    "A mesma ligação volta a funcionar durante 7 dias, e quem a enviou mantém os convites do mês.",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.title":
    "Os votos de confiança anónimos ficam anónimos nas notificações",
  "changelog.entries.anonymous-vouches-stay-anonymous-in-notifications.body":
    "O sino e os alertas do telemóvel dizem que alguém te deu um voto de confiança, e os antigos deixam de nomear quem o deu.",
  "changelog.entries.update-card-waits-for-member-pages.title":
    "O cartão de atualização espera que entres",
  "changelog.entries.update-card-waits-for-member-pages.body":
    "Aparece no teu feed e nas outras páginas de membro, para nunca interromper o registo ou o início de sessão.",
  "changelog.entries.calendar-entries-link-to-the-gathering.title":
    "Os eventos no calendário levam-te de volta ao evento",
  "changelog.entries.calendar-entries-link-to-the-gathering.body":
    "Ao adicionares um evento ao calendário, as notas do evento trazem o link dele no QueerPulse.",
  "changelog.entries.access-answers-lead-with-what-is-there.title":
    "A acessibilidade começa pelo que existe",
  "changelog.entries.access-answers-lead-with-what-is-there.body":
    "O que está confirmado forma uma lista leve, as falhas ficam numa linha discreta e um evento sem respostas esconde-a.",
  "changelog.entries.gathering-shows-community-avatar.title":
    "Um evento mostra o avatar da sua comunidade",
  "changelog.entries.gathering-shows-community-avatar.body":
    "Em Organizado com, a imagem da própria comunidade substitui o ícone genérico sempre que existe uma.",
  "changelog.entries.listing-photo-buttons-easier-to-tap.title":
    "Os botões das fotos são mais fáceis de tocar quando listas um negócio",
  "changelog.entries.listing-photo-buttons-easier-to-tap.body":
    "No telemóvel os botões de carregar têm o tamanho certo, e o Adicionar foto de capa da pré-visualização aparece quando os passos anteriores estão feitos.",
  "changelog.entries.listing-cover-photo.title":
    "Dá ao teu anúncio a sua própria foto de capa",
  "changelog.entries.listing-cover-photo.body":
    "Uma foto de capa pequena para o teu cartão no diretório, à parte da galeria; sem ela, o cartão mostra o teu plano geral.",
  "changelog.entries.no-fixed-premises-listings.title":
    "Lista um negócio sem loja",
  "changelog.entries.no-fixed-premises-listings.body":
    "Visitas guiadas e serviços ao domicílio dizem onde trabalham em Lisboa, e os eventos nomeiam o negócio que os dinamiza.",
  "changelog.entries.listing-attributes.title":
    "Os anúncios mostram o que oferecem, e podes filtrar por isso",
  "changelog.entries.listing-attributes.body":
    "Quem gere um negócio marca o que se aplica e escolhe três para o cartão, e filtras por entrada, pagamento ou idioma.",
  "changelog.entries.wider-gathering-editor.title":
    "Edita o teu evento num editor mais amplo e guiado",
  "changelog.entries.wider-gathering-editor.body":
    "Salta entre secções, vê o que mudou numa pré-visualização do cartão e recebe um aviso antes de perder alterações.",
  "changelog.entries.date-fields-keep-your-hour.title":
    "Os campos de data acertam as horas",
  "changelog.entries.date-fields-keep-your-hour.body":
    "As setas passam das 11 da manhã ao meio-dia, escrever 12 mantém os dois dígitos e o Escape fecha só o calendário.",
  "changelog.entries.more-gathering-themes.title":
    "Escolhe entre muitos mais temas para o teu evento",
  "changelog.entries.more-gathering-themes.body":
    "Os temas cobrem agora para quem é, a língua, o acesso e o ambiente, agrupados para encontrares os três certos.",
  "changelog.entries.checkin-guest-details.title":
    "Vê a foto e os detalhes de cada pessoa à porta",
  "changelog.entries.checkin-guest-details.body":
    "Toca numa pessoa para veres a foto e as respostas ao RSVP antes de registares a entrada.",
  "changelog.entries.listed-venue-address-open.title":
    "Vê a morada de um espaço listado antes de confirmares",
  "changelog.entries.listed-venue-address-open.body":
    "Os eventos num negócio do diretório mostram a morada a toda a gente, tal como a página do negócio.",
  "changelog.entries.smoother-checkin-moves.title":
    "Fazer ou desfazer um check-in mexe a pessoa com suavidade",
  "changelog.entries.smoother-checkin-moves.body":
    "A pessoa sai de uma lista e entra na outra a dobrar, sem linhas a passar por cima umas das outras.",
  "changelog.entries.smoother-focus-mode.title":
    "O modo foco abre e fecha com suavidade",
  "changelog.entries.smoother-focus-mode.body":
    "A lista de convidados desliza entre o seu lugar na página e o ecrã inteiro, enquanto a página se esbate atrás.",
  "changelog.entries.gathering-guest-preview.title":
    "Vê o teu evento como um convidado",
  "changelog.entries.gathering-guest-preview.body":
    "Os anfitriões podem ver a página do evento como um membro, alguém que vai ou alguém em lista de espera.",
  "changelog.entries.roomier-venue-editor.title":
    "Escolhe o local de um evento numa lista completa",
  "changelog.entries.roomier-venue-editor.body":
    "O editor de local abre largo, com os locais por perto à vista e uma linha para usares qualquer nome que escrevas.",
  "changelog.entries.bell-hide-keeps-notifications.title":
    "Esconde notificações do sino e mantém-nas na página",
  "changelog.entries.bell-hide-keeps-notifications.body":
    "Apagar uma na página de Notificações agora pede confirmação e remove-a em todos os teus dispositivos.",
  "changelog.entries.share-plans-side-by-side.title":
    "Partilhar planos com escolha e mensagem lado a lado",
  "changelog.entries.share-plans-side-by-side.body":
    "A lista de conexões e a tua mensagem ficam em duas colunas, e a pesquisa fica à vista enquanto deslizas.",
  "changelog.entries.forum-replies-read-as-one-conversation.title":
    "As respostas do fórum leem-se como uma conversa",
  "changelog.entries.forum-replies-read-as-one-conversation.body":
    "As respostas agrupam-se pelo espaço e pelas linhas, Denunciar fica no menu e o editado aparece junto à data.",
  "changelog.entries.gathering-where-map.title":
    "Os eventos mostram no mapa onde acontecem",
  "changelog.entries.gathering-where-map.body":
    "No computador, o local aparece num mapa ao lado dos detalhes, com um botão que abre o caminho no Google Maps.",
  "changelog.entries.thread-mentions-read-as-names.title":
    "As menções nos tópicos leem-se como nomes",
  "changelog.entries.thread-mentions-read-as-names.body":
    "Quem mencionas num tópico do fórum ou de uma comunidade aparece pelo nome, esteja onde estiver no diretório.",
  "changelog.entries.online-listings-own-fields.title":
    "Negócios online têm o seu próprio formulário",
  "changelog.entries.online-listings-own-fields.body":
    "As lojas online mostram como enviam, como recebem e como atendem, com categorias e artigos da loja próprios.",
  "changelog.entries.film-instagram-post-cut.title":
    "Renderiza o filme Pro como publicação de Instagram",
  "changelog.entries.film-instagram-post-cut.body":
    "Um corte vertical de 1080 por 1350 com layout próprio em cada cena, e a pré-visualização alterna entre 16:9 e 4:5.",
  "changelog.entries.online-card-shows-its-website.title":
    "Os cartões de negócios online mostram o próprio site",
  "changelog.entries.online-card-shows-its-website.body":
    "A pequena barra de browser em cada cartão do separador Online mostra o site da loja, ou o Instagram se não tiver site.",
  "changelog.entries.logo-concepts-from-the-q.title":
    "Compara conceitos de logótipo feitos a partir do Q",
  "changelog.entries.logo-concepts-from-the-q.body":
    "A equipa vê três marcas e cinco variantes do Fio em cada esquema de cores e tamanho de avatar, e descarrega-as.",
  "changelog.entries.smooth-tab-switching.title":
    "Mudar de separador desliza em vez de saltar",
  "changelog.entries.smooth-tab-switching.body":
    "O sublinhado desliza até ao separador que escolhes, e os painéis de Gerir um evento entram desse lado.",
  "changelog.entries.venue-change-opens-search.title":
    "Alterar um local ligado deixa-te escolher outro",
  "changelog.entries.venue-change-opens-search.body":
    "Carregar em Alterar em Editar local ou no assistente de criação abre a pesquisa no diretório, pronta a escrever.",
  "changelog.entries.manage-description-keeps-line-breaks.title":
    "As descrições dos eventos mantêm as quebras de linha na gestão e no feed",
  "changelog.entries.manage-description-keeps-line-breaks.body":
    "Os parágrafos e espaços aparecem no separador Visão geral e nos cartões do feed tal como os escreveste.",
  "changelog.entries.message-sound-plays-reliably.title":
    "O som de nova mensagem toca sempre que deve",
  "changelog.entries.message-sound-plays-reliably.body":
    "A primeira mensagem depois de abrires a app também toca, e o som volta depois de o telemóvel bloquear.",
  "changelog.entries.agenda-sections-spaced.title":
    "As secções de Os meus eventos ganham espaço",
  "changelog.entries.agenda-sections-spaced.body":
    '"Já aconteceram" deixa de ficar colado ao cartão de cima, e os cartões ganham mais margem interior.',
  "changelog.entries.event-menu-stays-anchored.title":
    "Os menus dos eventos ficam junto ao evento",
  "changelog.entries.event-menu-stays-anchored.body":
    "O menu Mais em Os meus eventos acompanha o cartão quando fazes scroll e abre para cima no fundo do ecrã.",
  "changelog.entries.lineup-invites.title":
    "Quem atua aceita o convite antes de aparecer no lineup",
  "changelog.entries.lineup-invites.body":
    "Convidas as tuas ligações ou quem vai ao evento, e a pessoa entra ou recusa a partir da notificação.",
  "changelog.entries.lineup-editor-in-manage.title":
    "Quem vai já vê a lineup do evento",
  "changelog.entries.lineup-editor-in-manage.body":
    "Marcas quem atua em Gerir evento, e a página do evento mostra essas pessoas quando há alguém marcado.",
  "changelog.entries.date-pickers-take-keyboard-focus.title":
    "Seletores de data e ferramentas de anfitrião funcionam com o teclado",
  "changelog.entries.date-pickers-take-keyboard-focus.body":
    "Ao abrir um seletor de data ou o menu de anfitrião, o foco entra logo nele e as setas funcionam de imediato.",
  "changelog.entries.gathering-share-menu.title":
    "Partilha eventos, comunidades, locais e artigos como quiseres",
  "changelog.entries.gathering-share-menu.body":
    "Um só menu Partilhar: envia numa mensagem, no WhatsApp ou para outra app, ou copia uma mensagem pronta com o link.",
  "changelog.entries.events-browse-poster-cards.title":
    "Explorar eventos parece uma parede de cartazes",
  "changelog.entries.events-browse-poster-cards.body":
    "O A seguir passa a ser um cartaz grande que podes guardar e cada evento ganha um cartão com a data e quem vai.",
  "changelog.entries.hidden-going-counts-stay-hidden.title":
    "Contagens escondidas ficam escondidas nas listas",
  "changelog.entries.hidden-going-counts-stay-hidden.body":
    "Quando quem organiza esconde quantas pessoas vão, as listas, a página inicial e a página do evento deixam de enviar o número.",
  "changelog.entries.calendar-fits-every-month.title":
    "O calendário dos teus eventos cabe em todos os meses",
  "changelog.entries.calendar-fits-every-month.body":
    "Os meses que começam a meio da semana já não fazem a grelha dos dias sair do cartão do calendário.",
  "changelog.entries.gathering-description-keeps-line-breaks.title":
    "As descrições dos eventos mantêm os parágrafos",
  "changelog.entries.gathering-description-keeps-line-breaks.body":
    "As quebras de linha e os espaços que quem organiza escreve aparecem agora na página tal como foram escritos.",
  "changelog.entries.my-events-ended-greyed-at-bottom.title":
    "Vê os eventos que já acabaram a cinzento, no fim de Os meus eventos",
  "changelog.entries.my-events-ended-greyed-at-bottom.body":
    "A página lê agora a data real, por isso um evento que já acabou deixa de aparecer como próximo.",
  "changelog.entries.gathering-live-card-sits-straight.title":
    "Pré-visualização direita quando o teu evento fica no ar",
  "changelog.entries.gathering-live-card-sits-straight.body":
    'O cartão ao lado de "O teu evento está no ar" fica agora direito, tal como aparece no quadro.',
  "changelog.entries.film-preview-full-screen.title":
    "Vê os filmes de marketing em ecrã inteiro",
  "changelog.entries.film-preview-full-screen.body":
    "O filme cresce suavemente a partir da pré-visualização e volta ao lugar, e os controlos saem da frente enquanto toca.",
  "changelog.entries.film-preview-closes-at-once.title":
    "Fechar a pré-visualização de um filme já não bloqueia a página",
  "changelog.entries.film-preview-closes-at-once.body":
    "A banda sonora é composta à parte e fica guardada, por isso reabrir um filme toca logo com som.",
  "changelog.entries.spending-lines-split-into-items.title":
    "As linhas de despesa dividem-se em itens",
  "changelog.entries.spending-lines-split-into-items.body":
    "Os admins listam o que cada linha de despesa cobre, como alojamento e ferramentas de IA, e a discriminação pública soma tudo.",
  "changelog.entries.feed-gatherings-show-their-photo.title":
    "Os eventos no feed mostram a foto",
  "changelog.entries.feed-gatherings-show-their-photo.body":
    "Um evento com foto de capa abre o cartão no feed com ela, e cada cartão tem um só botão de Detalhes.",
  "changelog.entries.feed-cards-keep-their-column.title":
    "Os cartões do feed ficam no lugar quando um se abre",
  "changelog.entries.feed-cards-keep-their-column.body":
    "Abrir um cartão só desliza os que estão por baixo, e os que já viste mantêm a coluna.",
  "changelog.entries.dropdown-escape-keeps-dialog-open.title":
    "Escape numa lista fecha só a lista",
  "changelog.entries.dropdown-escape-keeps-dialog-open.body":
    "O teu rascunho fica na janela, e Pedir conexão mantém o botão de fechar à mão enquanto fazes scroll.",
  "changelog.entries.connect-request-preview.title":
    "Vê o teu pedido de conexão antes de o enviares",
  "changelog.entries.connect-request-preview.body":
    "Em ecrãs largos, o cartão que a pessoa vai receber aparece ao lado do formulário e muda enquanto escreves.",
  "changelog.entries.connect-dialog-centred-on-desktop.title":
    "Pedir conexão abre a meio do ecrã no computador",
  "changelog.entries.connect-dialog-centred-on-desktop.body":
    "Em ecrãs largos aparece uma janela centrada com cantos redondos; no telemóvel fica a folha de baixo.",
  "changelog.entries.funding-grants-forum.title":
    "Partilha concursos abertos no novo fórum Financiamento e Apoios",
  "changelog.entries.funding-grants-forum.body":
    "Os concursos mostram financiador, valor e prazo à hora de Lisboa, fecham a horas e os guardados avisam 7 dias e 1 dia antes.",
  "changelog.entries.community-fundraisers.title":
    "Pede à comunidade que apoie a tua angariação",
  "changelog.entries.community-fundraisers.body":
    "Os moderadores verificam cada página de crowdfunding antes de ir ao ar e a QueerPulse nunca mexe no dinheiro.",
  "changelog.entries.online-listings-get-their-own-tags.title":
    "Negócios online ganham etiquetas à medida",
  "changelog.entries.online-listings-get-their-own-tags.body":
    "Envios, formas de pagamento e sessões substituem esplanadas e noites com DJ nas listagens só online.",
  "changelog.entries.governance-shows-entered-figures.title":
    "A governação mostra só números introduzidos pela equipa",
  "changelog.entries.governance-shows-entered-figures.body":
    "Os números de exemplo das finanças e da saúde da comunidade saíram até a equipa publicar um trimestre real.",

  "changelog.entries.sober-page-lists-what-exists.title":
    "A página Sóbrie mostra só o que existe",
  "changelog.entries.sober-page-lists-what-exists.body":
    "Os eventos de exemplo, as inscrições e as etiquetas de espaços saíram, e ainda podes propor organizar um.",

  "changelog.entries.sexual-health-guide-in-portuguese.title":
    "Guia de saúde sexual em português",
  "changelog.entries.sexual-health-guide-in-portuguese.body":
    "A informação sobre PrEP, testes e VIH está em português, com as regras atuais sobre onde levantar a PrEP.",

  "changelog.entries.safety-messages-reach-team-first.title":
    "As mensagens de segurança chegam primeiro à equipa",
  "changelog.entries.safety-messages-reach-team-first.body":
    "Uma preocupação de segurança enviada pela página de contacto avisa a equipa e fica no topo da caixa de entrada.",

  "changelog.entries.data-requests-work-signed-out.title":
    "Os pedidos de dados explicam o que fazer sem sessão",
  "changelog.entries.data-requests-work-signed-out.body":
    "Quem não tem sessão iniciada recebe um link para entrar e voltar ao formulário, ou o caminho de privacidade no Contacto.",

  "changelog.entries.volunteer-pages-in-portuguese.title":
    "Páginas de voluntariado em português",
  "changelog.entries.volunteer-pages-in-portuguese.body":
    "As páginas de oportunidades estão todas em português, e quem visita vê uma explicação antes dos links só para membros.",

  "changelog.entries.volunteer-teams-respect-blocks.title":
    "As páginas de voluntariado respeitam bloqueios",
  "changelog.entries.volunteer-teams-respect-blocks.body":
    "As páginas públicas não mostram membros a quem visita, e a lista da equipa deixa de fora quem bloqueaste.",

  "changelog.entries.roadmap-counts-the-board.title":
    "Os números do roteiro contam o quadro",
  "changelog.entries.roadmap-counts-the-board.body":
    "O topo do roteiro conta em direto o que foi entregue, está em curso ou planeado, e quem visita entra antes de votar.",

  "changelog.entries.newsletter-signup-removed.title":
    "Registo na newsletter sem uso retirado",
  "changelog.entries.newsletter-signup-removed.body":
    "O registo guardava endereços de email sem propósito, por isso o endpoint e todos os endereços guardados foram apagados.",

  "changelog.entries.changemaker-stories-members-only.title":
    "As histórias de quem faz a mudança ficam só para membros",
  "changelog.entries.changemaker-stories-members-only.body":
    "A API das histórias pede agora uma sessão de membro, tal como a página.",

  "changelog.entries.dates-follow-your-language.title":
    "As datas seguem o teu idioma",
  "changelog.entries.dates-follow-your-language.body":
    "As datas da Privacidade, dos Termos e do registo de alterações aparecem agora em português.",

  "changelog.entries.homepage-shows-real-gatherings.title":
    "Quem visita vê eventos e histórias reais",
  "changelog.entries.homepage-shows-real-gatherings.body":
    "A equipa pode destacar eventos públicos e histórias publicadas na página inicial para quem ainda não entrou.",
  "changelog.entries.group-join-shows-your-standing.title":
    "Os grupos de habitação mostram o estado do teu pedido",
  "changelog.entries.group-join-shows-your-standing.body":
    "Depois de pedires para entrar, o grupo mostra que o pedido está à espera, e Os teus quartos assinalam remoções.",
  "changelog.entries.expired-listings-come-back-right.title":
    "Anúncios expirados voltam da forma certa",
  "changelog.entries.expired-listings-come-back-right.body":
    "Prolongar vem primeiro quando volta a publicar, casas expiradas fecham pedidos de visita e os guardados respeitam bloqueios.",
  "changelog.entries.message-rooms-in-housing-groups.title":
    "Envia mensagem ou denuncia quartos em grupos de habitação",
  "changelog.entries.message-rooms-in-housing-groups.body":
    "Os quartos dos grupos de habitação mostram agora quem os publicou, com botões para enviar mensagem ou denunciar.",
  "changelog.entries.call-off-accepted-viewing.title":
    "Cancela uma visita já aceite",
  "changelog.entries.call-off-accepted-viewing.body":
    "Qualquer das partes pode cancelar uma visita confirmada, e bloquear, ocupar ou republicar uma casa fecha a morada.",
  "changelog.entries.housing-respects-blocks.title":
    "A habitação respeita bloqueios e guarda o histórico",
  "changelog.entries.housing-respects-blocks.body":
    "As casas de quem bloqueaste saem do teu quadro e dos alertas, e um anúncio apagado mantém as avaliações registadas.",
  "changelog.entries.safe-space-updates-read-right.title":
    "Novidades de espaços seguros com texto próprio",
  "changelog.entries.safe-space-updates-read-right.body":
    "As novidades de nomeações e selos chegam agora no teu idioma, escritas como notícias da revisão.",
  "changelog.entries.language-follows-you.title": "O teu idioma acompanha-te",
  "changelog.entries.language-follows-you.body":
    "Escolhe inglês ou português uma vez e cada telemóvel ou navegador novo abre nesse idioma, notificações incluídas.",
  "changelog.entries.search-speaks-your-language.title":
    "A pesquisa fala a tua língua",
  "changelog.entries.search-speaks-your-language.body":
    "Os atalhos de páginas estão traduzidos, uma pesquisa vazia sugere o próximo passo e os resultados tocados ficam nos recentes.",
  "changelog.entries.lighter-app-install.title": "Instalar a app pesa menos",
  "changelog.entries.lighter-app-install.body":
    "A primeira visita descarrega agora cerca de 3,7 MB a menos, por isso a app fica pronta mais cedo com dados móveis.",
  "changelog.entries.sign-in-keeps-your-link.title":
    "Iniciar sessão mantém o link que abriste",
  "changelog.entries.sign-in-keeps-your-link.body":
    "Links com separador, filtro ou pesquisa levam-te exatamente onde apontavam depois de iniciares sessão.",
  "changelog.entries.directory-cards-one-line.title":
    "Os cartões do diretório voltam a alinhar",
  "changelog.entries.directory-cards-one-line.body":
    "As etiquetas de acessibilidade ficam numa só linha; passa o rato no +N para veres o resto.",
  "changelog.entries.who-runs-it-bipoc-tag.title":
    "Os espaços podem mostrar que são geridos por pessoas BIPOC",
  "changelog.entries.who-runs-it-bipoc-tag.body":
    "Quem é dono pode agora marcar um espaço como gerido por pessoas BIPOC, e o filtro Quem gere do diretório encontra-o.",
  "changelog.entries.local-filters-skip-empty-results.title":
    "Os filtros do Local que não encontram nada ficam desativados",
  "changelog.entries.local-filters-skip-empty-results.body":
    "Com todos os locais carregados, um tipo, necessidade de acesso ou filtro rápido sem resultados deixa de dar para escolher.",
  "changelog.entries.approvals-record-who-and-why.title":
    "As aprovações registam quem e porquê",
  "changelog.entries.approvals-record-who-and-why.body":
    "Acolher alguém pede um motivo, e o separador Decididos mostra quem decidiu e porquê.",
  "changelog.entries.local-filter-chips-stop-flickering.title":
    "Os filtros do Local já não piscam ao escolher",
  "changelog.entries.local-filter-chips-stop-flickering.body":
    "Marcar ou desmarcar um filtro muda-o de uma vez, e o nome nunca se perde no fundo.",
  "changelog.entries.bigger-new-member-photos.title":
    "Vê fotos maiores nos cartões Nova pessoa",
  "changelog.entries.bigger-new-member-photos.body":
    "No telemóvel, o cartão Nova pessoa do feed mostra uma foto maior, com o nome e os pronomes ao lado, um por linha.",
  "changelog.entries.admin-platform-log.title":
    "Vê todas as ações da equipa num só registo",
  "changelog.entries.admin-platform-log.body":
    "Filtra por categoria, período ou membro, e os admins veem também os eventos públicos dos membros.",
  "changelog.entries.admin-platform-log.tag":
    "Ferramenta da equipa: o registo da plataforma",
  "changelog.entries.back-arrow-after-the-more-menu.title":
    "A seta para voltar aparece outra vez depois de abrires uma página pelo Mais",
  "changelog.entries.back-arrow-after-the-more-menu.body":
    "Abrir uma página pelo Mais escondia a seta o resto da visita, em todos os perfis que abrias a seguir.",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.title":
    "Dizer olá já não aumenta o zoom da página no iPhone",
  "changelog.entries.saying-hello-no-longer-zooms-iphone.body":
    "A caixa da mensagem usa texto de 16px, por isso a barra de baixo fica toda no ecrã quando a fechas.",
  "changelog.entries.dropdowns-reach-every-option-on-phones.title":
    "Os menus de escolha abrem mais altos e mostram todas as opções no telemóvel",
  "changelog.entries.dropdowns-reach-every-option-on-phones.body":
    "A última opção já não fica tapada no fundo do ecrã, e a lista mostra mais linhas antes de precisares de deslizar.",
  "changelog.entries.invite-pickers-search-every-connection.title":
    "Os convites procuram em todas as tuas conexões",
  "changelog.entries.invite-pickers-search-every-connection.body":
    "Grupos, eventos, personas, comunidades, listagens e posts no fórum procuram agora em todas as tuas conexões.",
  "changelog.entries.own-messages-stay-yours-after-rename.title":
    "As tuas mensagens ficam do teu lado depois de mudares o nome de utilizador",
  "changelog.entries.own-messages-stay-yours-after-rename.body":
    "As conversas leem logo o teu novo @username, para nada do que enviaste aparecer como da outra pessoa.",
  "changelog.entries.inbox-no-stale-selection-on-phones.title":
    "Os telemóveis já não destacam a última conversa que abriste",
  "changelog.entries.inbox-no-stale-selection-on-phones.body":
    "A caixa de entrada só marca a conversa aberta quando a lista e a conversa estão lado a lado, para nunca parecer por ler.",
  "changelog.entries.gathering-page-shows-cover.title":
    "As páginas dos eventos mostram a foto de capa",
  "changelog.entries.gathering-page-shows-cover.body":
    "A foto que quem organiza carregou abre agora a página como um banner largo por cima do título, também no telemóvel.",
  "changelog.entries.admin-listing-offers-search-members.title":
    "Oferece uma listagem procurando a pessoa pelo nome",
  "changelog.entries.admin-listing-offers-search-members.body":
    "As ofertas de propriedade e os convites para cogerir nas listagens do admin encontram pessoas pelo nome, sem slug.",
  "changelog.entries.dropdowns-clear-sticky-bars.title":
    "As listas abertas ficam por cima das barras fixas",
  "changelog.entries.dropdowns-clear-sticky-bars.body":
    "O seletor de zona do Go together já não esconde o campo de pesquisa por baixo da barra Voltar e Seguinte.",
  "changelog.entries.read-state-sticks.title":
    "As conversas que leste ficam lidas",
  "changelog.entries.read-state-sticks.body":
    "O contador de não lidas já não volta ao reabrir a app, e cada conversa abre onde paraste de ler.",
  "changelog.entries.staff-page-manage-in-place.title":
    "Página Equipa e papéis onde podes agir",
  "changelog.entries.staff-page-manage-in-place.body":
    "Fotos, pesquisa, filtros por nível, um painel que assinala permissões sem titular e gestão em cada linha.",
  "changelog.entries.communities-header-drops-explainer-link.title":
    "O cabeçalho das comunidades ficou mais curto",
  "changelog.entries.communities-header-drops-explainer-link.body":
    "A ligação Como funcionam as comunidades saiu de baixo da saudação, em Minhas comunidades e em Descobrir.",
  "changelog.entries.quest-banner-under-nav.title":
    "As capas das personas de aventura chegam ao topo da página",
  "changelog.entries.quest-banner-under-nav.body":
    "A narração de RPG e outras personas de aventura deixavam uma faixa escura acima da capa; agora sobe até atrás do menu.",
  "changelog.entries.admin-menu-clears-status-bar.title":
    "Os menus da consola de equipa e da redação já se tocam bem no iPhone",
  "changelog.entries.admin-menu-clears-status-bar.body":
    "Na app instalada, as barras de topo ficavam por baixo da hora e da bateria; agora começam abaixo delas.",
  "changelog.entries.hosts-are-going-to-their-own-gathering.title":
    "Quem organiza já vai ao próprio evento",
  "changelog.entries.hosts-are-going-to-their-own-gathering.body":
    "Criar um evento guarda o teu lugar, e a página mostra um painel de organização com acesso a Gerir.",
  "changelog.tag.about": "L\u00ea onde nos posicionamos",
  "changelog.tag.partners": "Vê os nossos parceiros",
  "changelog.tag.aboutCommunities": "Ver como funcionam as comunidades",
  "changelog.tag.work": "Abrir o teu Trabalho",
  "changelog.tag.settings": "Definições de notificações",
  "changelog.tag.privacySettings": "Abrir as tuas definições de privacidade",
  "changelog.tag.messages": "Abrir mensagens",
  "changelog.tag.createGathering": "Criar um evento",
  "changelog.tag.startCommunity": "Começar uma comunidade",
  "changelog.tag.communities": "Ver comunidades",
  "changelog.tag.bookClubs": "Clubes de leitura",
  "changelog.tag.subprofiles": "Ver subperfis",
  "changelog.tag.personas": "Ver personas",
  "changelog.tag.gettingStarted": "Primeiros passos",
  "changelog.tag.housing": "Ver habitação",
  "changelog.tag.housingViewings": "Ver as tuas visitas",
  "changelog.tag.directory": "Abrir o diretório",
  "changelog.tag.cinema": "Visitar o Cinema",
  "changelog.tag.forum": "Visitar o fórum",
  "changelog.tag.sessions": "Vê as tuas sessões ativas",
  "changelog.tag.profile": "Abrir o teu perfil",
  "changelog.tag.gatherings": "Ver eventos",
  "changelog.tag.members": "Conhecer os membros",
  "changelog.tag.events": "Abrir o Events Hub",
  "changelog.tag.roadmap": "Abrir o roteiro",
  "changelog.tag.magazine": "Abrir a revista",
  "changelog.tag.magazineSections": "Navegar por seção",
  "changelog.tag.magazineWriter": "Ferramenta da equipa: o espaço de escrita",
  "changelog.tag.badges": "Ver emblemas e níveis",
  "changelog.tag.safety": "Ver a nossa abordagem à segurança",
  "changelog.tag.editProfile": "Editar o teu perfil",
  "changelog.tag.employerReviews": "Ler avaliações de empregadores",
  "changelog.tag.studio": "Visitar o Studio",
  "changelog.tag.search": "Experimentar a pesquisa global",
  "changelog.tag.topics": "Ver os tópicos",
  "changelog.tag.perks": "Vê as tuas vantagens",
  "changelog.tag.volunteer": "Encontra o teu caminho",
  "changelog.tag.postVolunteer": "Publicar oportunidade",
  "changelog.tag.notifications": "Abrir as tuas notificações",
  "changelog.tag.connections": "Abrir as tuas conexões",
  "changelog.tag.trustNetwork": "Ferramenta da equipa: a rede de confiança",
  "changelog.tag.invite": "Convidar alguém",
  "changelog.tag.imprint": "Ler o aviso legal",
  "changelog.tag.terms": "Ler os termos",
  "changelog.tag.library": "Abrir a biblioteca",
  "changelog.tag.feed": "Abrir o teu feed",
  "changelog.tag.myEvents": "Abrir Meus Eventos",
  "changelog.tag.safeSpaces": "Encontrar um espaço seguro",
  "changelog.tag.cookies": "Ver a lista completa",
  "changelog.tag.pressKit": "Abrir o kit de imprensa",
  "changelog.tag.pushDevices": "Gerir os teus dispositivos",
  "changelog.tag.magazineDesk": "Ferramenta da equipa: a redação",
  "changelog.tag.comingOut": "Ler o guia de sair do armário",
  "changelog.tag.guidelines": "Ler as diretrizes da comunidade",
  "changelog.tag.guideIndex": "Ver todos os guias",
  "changelog.tag.requestInvite": "Juntar-me à QueerPulse",
  "changelog.tag.privacy": "Ler a política de privacidade",
  "changelog.tag.flatmates": "Ver o quadro de colegas de casa",
  "changelog.tag.tenantRights": "Conhece os teus direitos",
  "changelog.tag.workProfile": "Abrir o teu perfil de trabalho",
  "changelog.tag.help": "Abrir o centro de ajuda",
  "changelog.tag.glossary": "Abrir o glossário",
  "changelog.tag.governance": "Ver como o QueerPulse é gerido",
  "changelog.tag.appealOutcome": "Ver o estado do teu recurso",
  "changelog.tag.hateCrime": "Ler recursos sobre crimes de ódio",
  "changelog.tag.changemakers": "Ver os nossos Changemakers",
  "changelog.tag.vouch": "Dar um voto de confiança a alguém",
  "changelog.tag.culture": "Visitar a Cultura",
  "changelog.tag.myCards": "Ver os teus cartões",

  "changelog.tag.magazineSearch": "Pesquisar na revista",
  "changelog.tag.resources": "Ver os guias",
  "changelog.tag.readingGroups": "Encontrar um clube de leitura",

  "changelog.tag.arriving": "Acabaste de chegar a Lisboa?",
  "changelog.tag.housingGroups": "Ver grupos de habitação",
  "changelog.empty.title": "Ainda nada registado com este filtro",
  "changelog.empty.description":
    "Ainda não houve alterações deste tipo. Limpa o filtro para ver o histórico completo.",
  "changelog.empty.clearCta": "Limpar filtros",
  "changelog.tag.legal": "Ver Apoio Jurídico",

  "changelog.tag.guideRating": "Ver os guias de Legal",

  // Trust, safety and moderation (section 1 build).
  "changelog.tag.transparency": "Ler o relatório de transparência",
  "changelog.tag.constitution": "Ler a constituição",
  "changelog.tag.codeOfConduct": "Ler o código de conduta",
  // ACQ-01..04, ACQ-08, ACQ-11, ID-11, ID-12, ID-15: the applicant funnel,
  // account security and export depth.
  "changelog.tag.accountSecurity": "Abrir segurança da conta",
  "changelog.tag.dataExport": "Transferir os teus dados",
  "changelog.tag.contact": "Fala connosco",
  // Lote de 26 de agosto de 2026: o acompanhamento de reivindicações e a
  // declaração de acessibilidade.
  "changelog.tag.listingClaims": "Acompanhar o teu pedido",
  "changelog.tag.accessibility": "Ler a declaração de acessibilidade",
  // Segundo lote de 26 de agosto de 2026. `changelog.tag.safety` já aponta
  // para `routes.report` numa entrada antiga com o rótulo "A nossa abordagem
  // à segurança", que se lê como explicação e não como o próprio formulário.
  "changelog.tag.reportForm": "Abrir o formulário de denúncia",

  // Section 5 of the 2026-09-05 deep scan: forum, feed and saved items.
  "changelog.tag.saved": "Abrir as tuas coleções",
  "changelog.entries.co-author-credit-notice.title":
    "Coautores sabem quando os creditas",
  "changelog.entries.co-author-credit-notice.body":
    "Quem é creditado recebe um aviso e pode tirar o nome, e um bloqueio posterior retira o crédito.",
  "changelog.entries.unlinked-persona-fresh-start.title":
    "Desligar uma persona dá-lhe um novo começo",
  "changelog.entries.unlinked-persona-fresh-start.body":
    "Ganha um novo id, novos endereços de imagem e uma nova caixa de mensagens, por isso nada na página aponta para ti.",
  "changelog.entries.matched-chats-keep-surnames-private.title":
    "Os chats do Go together mantêm os apelidos privados",
  "changelog.entries.matched-chats-keep-surnames-private.body":
    "Cada membro aparece pelo primeiro nome em todo o chat combinado, incluindo menções, fotos e notificações.",
  "changelog.entries.invite-link-use-limit.title":
    "Limita quantas pessoas um link de convite deixa entrar",
  "changelog.entries.invite-link-use-limit.body":
    "Escolhe 1, 5, 25 ou utilizações ilimitadas ao criar ou repor o link de convite de um grupo.",
  "changelog.entries.your-suggested-places.title":
    "Vê os espaços que sugeriste",
  "changelog.entries.your-suggested-places.body":
    "O teu perfil mostra cada espaço que sugeriste e em que ponto está, com uma forma rápida de enviar uma correção.",
  "changelog.entries.therapist-status-confirmed.title":
    "A disponibilidade de terapeutas mostra quando foi confirmada",
  "changelog.entries.therapist-status-confirmed.body":
    "Estados com mais de 60 dias aparecem por confirmar, e cada terapeuta pode confirmar o seu com um toque.",
  "changelog.entries.housing-blocks-and-takedowns.title":
    "A habitação respeita bloqueios e explica retiradas",
  "changelog.entries.housing-blocks-and-takedowns.body":
    "Membros bloqueados veem o anúncio como indisponível, e um quarto retirado após denúncia explica porquê e como recorrer.",
  "changelog.entries.desk-scheduling-clarity.title":
    "A redação da revista é clara sobre peças agendadas",
  "changelog.entries.desk-scheduling-clarity.body":
    "Quem edita escolhe tradutores na equipa, e a redação diz quando quem escreve ou a comunidade vão ser avisados.",
  "changelog.entries.more-in-portuguese.title":
    "Mais partes do QueerPulse falam português",
  "changelog.entries.more-in-portuguese.body":
    "Notificações push, contagens de temas na pesquisa, detalhes de clínicas e fichas da biblioteca seguem o teu idioma.",
  "changelog.entries.retry-when-loading-fails.title":
    "Tenta outra vez quando uma página não carrega",
  "changelog.entries.retry-when-loading-fails.body":
    "Comentários, secções da revista, biblioteca e avaliações de empregadores oferecem Tentar de novo e mantêm o que já carregou.",
  "changelog.entries.finance-losses-in-red.title":
    "Despesas e perdas aparecem a vermelho",
  "changelog.entries.finance-losses-in-red.body":
    "No editor de finanças, as despesas e um saldo negativo passam a ler-se a vermelho num relance.",
  "changelog.entries.sharper-staff-tools.title":
    "Ferramentas mais afinadas para a equipa",
  "changelog.entries.sharper-staff-tools.body":
    "A moderação vê provas de habitação, pedidos de segurança têm fila própria e os guias editam-se secção a secção.",
};
