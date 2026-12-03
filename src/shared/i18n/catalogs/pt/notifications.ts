import type { Catalog } from "../../types";

/**
 * Cópia das notificações, indexada pelo valor do `notifications_type_enum` do
 * backend. A API envia `type` + `payload` e nenhum texto — é esta cópia que a
 * pessoa lê. Ver `en/notifications.ts` para as notas de contrato.
 *
 * Registo: tu (nunca você). Formas inclusivas por reformulação neutra primeiro
 * — nenhuma destas frases concorda em género com a pessoa destinatária. Ver
 * `docs/i18n/glossary-pt.md`: Gatherings → Convívios, Vouch → dar um voto de confiança,
 * "bem-vinde" como forma neutra.
 */
export const notifications: Catalog = {
  "type.connection_request.text": "Alguém quer conectar-se a ti.",
  "type.connection_request.textNamed":
    "<profile>{name}</profile> quer conectar-se a ti.",
  "type.connection_request.meta": "Pedido de conexão",

  "type.connection_accepted.text": "O teu pedido de conexão foi aceite.",
  "type.connection_accepted.textNamed":
    "<profile>{name}</profile> aceitou o teu pedido de conexão.",
  "type.connection_accepted.meta": "Conexão",

  "type.vouch_received.text": "Alguém te deu um voto de confiança.",
  "type.vouch_received.textNamed":
    "<profile>{name}</profile> deu-te um voto de confiança.",
  "type.vouch_received.meta": "Voto de confiança",

  // Enviada a quem gere o espaço quando alguém lhe dá um voto de confiança. Um
  // voto de confiança anónimo não resolve autor e mantém o `.text` genérico
  // (nunca o nomeia).
  "type.safe_space_vouch.text":
    "Alguém deu um voto de confiança ao teu espaço seguro.",
  "type.safe_space_vouch.textNamed":
    "<profile>{name}</profile> deu um voto de confiança ao teu espaço seguro.",
  "type.safe_space_vouch.meta": "Espaço seguro",
  "type.safe_space_review.text":
    "Há novidades sobre uma revisão de espaço seguro.",
  "type.safe_space_review.meta": "Revisão de espaço seguro",
  "type.safe_space_review.nomination_acknowledged.text":
    "A tua nomeação de {placeName} já está com a equipa de revisão.",
  "type.safe_space_review.nomination_acknowledged.meta":
    "Nomeação de espaço seguro",
  "type.safe_space_review.nomination_declined.text":
    "Revimos {placeName} e, por agora, não vamos atribuir o selo.",
  "type.safe_space_review.nomination_declined.meta":
    "Nomeação de espaço seguro",
  "type.safe_space_review.nomination_awarded.text":
    "{placeName} é agora um espaço seguro verificado. Agradecemos a tua nomeação.",
  "type.safe_space_review.nomination_awarded.meta": "Nomeação de espaço seguro",
  "type.safe_space_review.nomination_awarded.owner.text":
    "{placeName} tem agora o selo de espaço seguro da QueerPulse.",
  "type.safe_space_review.nomination_awarded.owner.meta":
    "Selo de espaço seguro",
  "type.safe_space_review.badge_suspended.text":
    "O selo de espaço seguro de {placeName} está em pausa enquanto o revemos. Alguém da equipa de revisão vai entrar em contacto.",
  "type.safe_space_review.badge_suspended.meta": "Selo de espaço seguro",
  "type.safe_space_review.badge_restored.text":
    "A revisão de {placeName} terminou. Agradecemos o teu aviso.",
  "type.safe_space_review.badge_restored.meta": "Revisão de espaço seguro",
  "type.safe_space_review.badge_restored.owner.text":
    "A revisão terminou e o selo de espaço seguro de {placeName} voltou a estar ativo.",
  "type.safe_space_review.badge_restored.owner.meta": "Selo de espaço seguro",
  "type.safe_space_review.flag_review_opened.text":
    "O selo de espaço seguro de {placeName} está em pausa enquanto analisamos o que levantaste.",
  "type.safe_space_review.flag_review_opened.meta": "Revisão de espaço seguro",
  "type.safe_space_review.flag_resolved.text":
    "A equipa de revisão terminou de analisar o que levantaste sobre {placeName}.",
  "type.safe_space_review.flag_resolved.meta": "Revisão de espaço seguro",
  "type.safe_space_review.queue_overdue.text":
    "A fila de revisão de espaços seguros tem itens à espera para lá do prazo.",
  "type.safe_space_review.queue_overdue.meta": "Fila de espaços seguros",
  "type.safe_space_review.placeNameFallback": "este sítio",

  // Enviada quando uma nova casa fica disponível e corresponde a uma procura
  // guardada com alertas ativos. Do sistema (sem autor); `title`/`area` vêm do payload.
  "type.housing_listing_match.text":
    "Uma nova casa em {area} corresponde à tua procura guardada: {title}.",
  "type.housing_listing_match.meta": "Alerta de casa",

  // PRD-240. O ciclo das visitas, que antes disto não gerava notificação
  // nenhuma. Ver as notas no ficheiro EN: estas linhas mostram o avatar de quem
  // agiu, por isso o texto nomeia a casa e não a pessoa.
  "type.housing_viewing_requested.text": "Novo pedido de visita a {title}.",
  "type.housing_viewing_requested.meta": "Pedido de visita",

  // Neutras quanto à direção de propósito: qualquer um dos lados pode aceitar,
  // recusar ou propor outra hora, por isso "o teu pedido" estaria errado
  // metade das vezes.
  "type.housing_viewing_decided.accepted.text":
    "A visita a {title} foi aceite.",
  "type.housing_viewing_decided.declined.text":
    "A visita a {title} foi recusada.",
  "type.housing_viewing_decided.proposed.text":
    "Foi proposta outra hora para a visita a {title}.",
  "type.housing_viewing_decided.text":
    "Há uma atualização sobre a visita a {title}.",
  "type.housing_viewing_decided.meta": "Visita",

  "type.housing_viewing_cancelled.text": "A visita a {title} foi cancelada.",
  "type.housing_viewing_cancelled.meta": "Visita",

  // PRD-242. O resultado de um pedido de entrada numa cooperativa ou num grupo
  // de habitação. `{name}` já nomeia um ou outro.
  "type.housing_join_decided.accepted.text":
    "O teu pedido para entrar em {name} foi aceite.",
  "type.housing_join_decided.declined.text":
    "O teu pedido para entrar em {name} foi recusado.",
  "type.housing_join_decided.text":
    "Há uma decisão sobre o teu pedido para entrar em {name}.",
  "type.housing_join_decided.meta": "Habitação",

  // PRD-244. Sem token de data: `expiresAt` viaja como texto ISO em bruto.
  "type.housing_listing_expiring.text":
    "O teu anúncio {title} está prestes a expirar. Prolonga-o para o manteres no quadro.",
  "type.housing_listing_expiring.meta": "Habitação",

  "type.funding_deadline_soon.text": "{threadTitle} fecha em breve ({date}).",
  "type.funding_deadline_soon.meta": "Financiamento",
  "type.funding_deadline_soon.7d.text":
    "{threadTitle} fecha daqui a 7 dias ({date}).",
  "type.funding_deadline_soon.7d.meta": "Financiamento",
  "type.funding_deadline_soon.1d.text": "{threadTitle} fecha amanhã ({date}).",
  "type.funding_deadline_soon.1d.meta": "Financiamento",
  "type.funding_deadline_soon.threadTitleFallback": "Um concurso que guardaste",
  "type.funding_deadline_soon.dateFallback": "data por confirmar",
  "type.funding_deadline_changed.text":
    "{threadTitle}: o prazo mudou para {date}.",
  "type.funding_deadline_changed.meta": "Financiamento",
  "type.funding_deadline_changed.threadTitleFallback":
    "Um concurso que guardaste",
  "type.funding_deadline_changed.dateFallback": "uma nova data",

  "type.promoted_to_member.text": "Já fazes parte da comunidade. Bem-vinde.",
  "type.promoted_to_member.meta": "Adesão",

  // `new_message` (linha "Tens uma nova mensagem" no centro de notificações) foi
  // descontinuado: os avisos de MD só aparecem no distintivo do ícone de
  // mensagens e nas notificações push, nunca aqui.

  "type.introduction_made.text":
    "Uma apresentação que fizeste foi concretizada.",
  "type.introduction_made.textNamed":
    "Uma apresentação que fizeste a <profile>{name}</profile> foi concretizada.",
  "type.introduction_made.meta": "Apresentação",

  "type.mention.text": "Foste mencionado numa discussão.",
  "type.mention.textNamed":
    "<profile>{name}</profile> mencionou-te numa discussão.",
  "type.mention.meta": "Menção",
  "type.mention.gathering.text": "Foste mencionado num evento.",
  "type.mention.gathering.textNamed":
    "<profile>{name}</profile> mencionou-te num evento.",
  "type.mention.gathering.meta": "Menção",

  // As notificações "mention" ramificam consoante `payload.entityKind` — o
  // que foi mencionado, não quem. O "type.mention.*" acima cobre uma pessoa
  // (e qualquer registo antigo de antes de existir `entityKind`); estas
  // cobrem o resto.
  "type.mention.community.text":
    "A tua comunidade c/{entityRef} foi mencionada numa discussão.",
  "type.mention.community.textNamed":
    "<profile>{name}</profile> mencionou a tua comunidade c/{entityRef}.",
  "type.mention.community.meta": "Menção de comunidade",

  "type.mention.business.text":
    "O teu negócio b/{entityRef} foi mencionado numa discussão.",
  "type.mention.business.textNamed":
    "<profile>{name}</profile> mencionou o teu negócio b/{entityRef}.",
  "type.mention.business.meta": "Menção de negócio",

  "type.mention.event.text":
    "O teu evento e/{entityRef} foi mencionado numa discussão.",
  "type.mention.event.textNamed":
    "<profile>{name}</profile> mencionou o teu evento e/{entityRef}.",
  "type.mention.event.meta": "Menção de evento",

  "type.mention.thread.text":
    "O teu tópico t/{entityRef} foi mencionado numa discussão.",
  "type.mention.thread.textNamed":
    "<profile>{name}</profile> mencionou o teu tópico t/{entityRef}.",
  "type.mention.thread.meta": "Menção de tópico",

  "type.forum_reply.text": "Alguém respondeu ao teu comentário.",
  "type.forum_reply.textNamed":
    "<profile>{name}</profile> respondeu ao teu comentário.",
  "type.forum_reply.meta": "Resposta",

  "type.event_invite.text": "Tens um convite para um evento.",
  "type.event_invite.textNamed":
    "<profile>{name}</profile> convidou-te para um evento.",
  "type.event_invite.meta": "Convite para evento",

  // Uma pessoa pediu para trazer uma conexão; quem organiza aprova ou recusa.
  "type.event_invite_request.text":
    "Alguém pediu para trazer uma conexão a {eventTitle}.",
  "type.event_invite_request.textNamed":
    "<profile>{name}</profile> pediu para trazer uma conexão a {eventTitle}.",
  "type.event_invite_request.meta": "Pedido de convite",
  "type.event_invite_request_declined.text":
    "Quem organiza {eventTitle} não aprovou o teu convite.",
  "type.event_invite_request_declined.meta": "Pedido de convite",
  "type.event_invite_accepted.text":
    "Alguém aceitou o teu convite para {eventTitle}.",
  "type.event_invite_accepted.textNamed":
    "<profile>{name}</profile> aceitou o teu convite para {eventTitle}.",
  "type.event_invite_accepted.meta": "Convite aceite",

  "type.event_cohost_invite.text":
    "Tens um convite para coanfitriar um evento.",
  "type.event_cohost_invite.textNamed":
    "<profile>{name}</profile> convidou-te para coanfitriar um evento.",
  "type.event_cohost_invite.meta": "Convite para coanfitriar",

  "type.event_lineup_invite.text":
    "Tens um convite para o lineup de um evento.",
  "type.event_lineup_invite.textNamed":
    "<profile>{name}</profile> convidou-te para o lineup de um evento.",
  "type.event_lineup_invite.meta": "Convite para o lineup",
  "type.event_lineup_accepted.text": "Alguém entrou no lineup do teu evento.",
  "type.event_lineup_accepted.textNamed":
    "<profile>{name}</profile> entrou no lineup do teu evento.",
  "type.event_lineup_accepted.meta": "Lineup",
  "type.event_lineup_declined.text":
    "Alguém recusou o teu convite para o lineup.",
  "type.event_lineup_declined.textNamed":
    "<profile>{name}</profile> recusou o teu convite para o lineup.",
  "type.event_lineup_declined.meta": "Lineup",

  // PRD-18. Chega a quem guardou o convívio ou respondeu talvez, nunca a quem
  // já tem lugar. Plural em `count`, espelhado de `seatsRemaining`.
  // Forma simples para uma linha sem contagem de lugares: tem de continuar a
  // ler-se como uma frase em vez de deixar "{seatsRemaining}" no ecrã.
  "type.event_nearly_full.text":
    "Um evento que estavas a ponderar está quase cheio.",
  "type.event_nearly_full.text_one":
    "Um evento que estavas a ponderar tem 1 lugar livre.",
  "type.event_nearly_full.text_other":
    "Um evento que estavas a ponderar tem {seatsRemaining} lugares livres.",
  "type.event_nearly_full.meta": "Últimos lugares",

  "type.event_reminder.text":
    "Está a aproximar-se um evento em que vais estar.",
  "type.event_reminder.meta": "Lembrete de evento",
  "type.event_reminder.titled.text":
    "Está a aproximar-se um evento em que vais estar: {eventTitle}.",
  "type.event_reminder.titled.meta": "Lembrete de evento",

  "type.waitlist_promoted.text":
    "Abriu uma vaga. Já não estás em lista de espera.",
  "type.waitlist_promoted.meta": "Lista de espera",

  "type.event_cancelled.text": "Um evento em que vais estar foi cancelado.",
  "type.event_cancelled.meta": "Atualização de evento",

  "type.event_updated.text": "Mudaram detalhes de um evento em que vais estar.",
  "type.event_updated.meta": "Atualização de evento",
  "type.event_updated.time.text":
    "Mudou a hora de início de um evento em que vais estar.",
  "type.event_updated.time.meta": "Atualização de evento",
  "type.event_updated.location.text":
    "Mudou o local de um evento em que vais estar.",
  "type.event_updated.location.meta": "Atualização de evento",

  // Cobertura alargada de notificações. As personalizadas têm o campo
  // `<profile>{name}</profile>` em `textNamed`; as geradas pelo sistema
  // (pedido aprovado/recusado, registo aprovado, denúncia/recurso/roteiro) não
  // têm autor e por isso só têm `.text` genérico.
  "type.event_rsvp.text": "Alguém confirmou presença no teu evento.",
  "type.event_rsvp.textNamed":
    "<profile>{name}</profile> confirmou presença no teu evento.",
  "type.event_rsvp.meta": "Presença em evento",
  "type.event_rsvp.titled.text": "Alguém confirmou presença em {eventTitle}.",
  "type.event_rsvp.titled.textNamed":
    "<profile>{name}</profile> confirmou presença em {eventTitle}.",
  "type.event_rsvp.titled.meta": "Presença em evento",

  "type.community_reply.text": "Alguém respondeu à tua publicação.",
  "type.community_reply.textNamed":
    "<profile>{name}</profile> respondeu à tua publicação.",
  "type.community_reply.meta": "Resposta",

  "type.forum_thread_reply.text": "Alguém respondeu ao teu tópico.",
  "type.forum_thread_reply.textNamed":
    "<profile>{name}</profile> respondeu ao teu tópico.",
  "type.forum_thread_reply.meta": "Resposta",

  // Enviada a quem segue um tópico quando aparece uma nova publicação nele
  // (uma conversa do fórum com essa etiqueta). {topicLabel} vem do payload.
  "type.topic_new_post.text":
    "Alguém publicou num tópico que segues: {topicLabel}.",
  "type.topic_new_post.textNamed":
    "<profile>{name}</profile> publicou num tópico que segues: {topicLabel}.",
  "type.topic_new_post.meta": "Atualização de tópico",
  "type.topic_new_post.openCallsLabel": "Concursos de financiamento abertos",

  "type.join_request_received.text":
    "Alguém pediu para entrar na tua comunidade.",
  "type.join_request_received.textNamed":
    "<profile>{name}</profile> pediu para entrar na tua comunidade.",
  "type.join_request_received.meta": "Pedido de entrada",

  "type.join_request_approved.text":
    "Estás dentro. O teu pedido para entrar foi aprovado.",
  "type.join_request_approved.meta": "Pedido de entrada",

  "type.join_request_declined.text":
    "O teu pedido para entrar não foi aceite desta vez.",
  "type.join_request_declined.meta": "Pedido de entrada",

  "type.job_application.text": "Alguém candidatou-se à tua oferta de trabalho.",
  "type.job_application.textNamed":
    "<profile>{name}</profile> candidatou-se à tua oferta de trabalho.",
  "type.job_application.meta": "Candidatura",

  "type.listing_approved.text": "O teu registo de negócio já está no ar.",
  "type.listing_approved.meta": "Registo aprovado",

  "type.report_resolved.text": "Demos seguimento a uma denúncia que fizeste.",
  "type.report_resolved.meta": "Atualização de denúncia",
  // PRD-289. Ver a nota em en/notifications.ts.
  "type.report_received.text": "A tua denúncia está com a equipa de segurança.",
  "type.report_received.meta": "Denúncia enviada",

  // Aviso de serviço para quem pode agir sobre uma nova denúncia. O sino nunca
  // identifica quem a apresentou, por isso esta copy também não o faz. As
  // variantes `.emergency.*` são exposição e divulgação de dados pessoais, os
  // dois motivos com prazo de uma hora.
  "type.report_filed.text":
    "Há uma nova denúncia à espera na fila de moderação.",
  "type.report_filed.meta": "Denúncia apresentada",
  "type.report_filed.emergency.text":
    "Uma denúncia urgente precisa de uma decisão dentro de uma hora.",
  "type.report_filed.emergency.meta": "Denúncia urgente",

  "type.community_report_filed.text": "Algo em {communityName} foi denunciado.",
  "type.community_report_filed.meta": "Denúncia na tua comunidade",
  // OPS-05. Chega a quem tem a comunidade a seu cargo quando a equipa da
  // plataforma oferece ajuda. Só na aplicação e por push: a QueerPulse não
  // envia e-mail nenhum.
  "type.community_support_offered.text":
    "Alguém da QueerPulse ofereceu ajuda a {communityName}.",
  "type.community_support_offered.meta": "Uma oferta de apoio",
  // Task 6. Fecham o ciclo de volta para a comunidade que pediu espaços.
  "type.community_space_request_approved.text":
    "{communityName} já tem espaços ativos. Podes abrir o primeiro nas ferramentas de moderação.",
  "type.community_space_request_approved.meta": "Pedido de espaços aprovado",
  "type.community_space_request_approved.communityFallback": "A tua comunidade",
  "type.community_space_request_declined.text":
    "A equipa do QueerPulse recusou o pedido de espaços para {communityName}.",
  "type.community_space_request_declined.meta": "Pedido de espaços recusado",
  "type.community_space_request_declined.communityFallback": "a tua comunidade",
  "type.ambassador_granted.text":
    "Agora és pessoa embaixadora da QueerPulse. Boas-vindas ao círculo.",
  "type.ambassador_granted.meta": "Pessoa embaixadora · {focus}",
  "type.ambassador_granted.metaFallback": "Pessoa embaixadora",
  "type.ambassador_revoked.text":
    "O teu estatuto de pessoa embaixadora da QueerPulse terminou. Agradecemos tudo o que trouxeste.",
  "type.ambassador_revoked.meta": "Pessoa embaixadora",
  "type.community_report_filed.emergency.text":
    "Uma denúncia urgente em {communityName} precisa de uma decisão dentro de uma hora.",
  "type.community_report_filed.emergency.meta": "Denúncia urgente",

  // ── Encaminhamentos por fuga a bloqueio (PRD-31) ─────────────────────────
  // As duas linhas que fecham o ciclo de quem modera uma comunidade a pedir à
  // equipa da plataforma para ver um pedido para entrar. VALE PARA AS DUAS A
  // MESMA REGRA QUE VALE PARA O SINAL: nenhuma pode dizer mais do que sabe.
  //
  // A linha da equipa é trabalho. Nomeia a comunidade e diz que alguém pediu.
  // Nunca nomeia quem pediu para entrar nem sugere uma resposta, porque ainda
  // ninguém olhou.
  //
  // A linha de quem modera diz que o encaminhamento foi fechado e para por
  // aí. O que a equipa encontrou é o juízo entre comunidades que o sinal de um
  // só bit existe para não revelar, e o payload não traz nota, nem quem
  // fechou, nem veredito. A segunda frase existe para dizer o óbvio em voz
  // alta: fechar o encaminhamento não decidiu nada sobre o pedido.
  //
  // As duas vivem só na aplicação. A QueerPulse não envia e-mail nenhum.
  "type.ban_evasion_escalation_raised.text":
    "Quem modera {communityName} pediu à equipa da plataforma para ver um pedido para entrar.",
  "type.ban_evasion_escalation_raised.meta":
    "Encaminhamento por fuga a bloqueio",
  "type.ban_evasion_escalation_raised.communityFallback": "uma comunidade",
  "type.ban_evasion_escalation_resolved.text":
    "A equipa da plataforma fechou o encaminhamento que fizeste na comunidade {communityName}. A decisão sobre o pedido continua a ser tua.",
  "type.ban_evasion_escalation_resolved.meta": "Encaminhamento fechado",
  "type.ban_evasion_escalation_resolved.communityFallback": "que moderas",

  // ── Remoção de uma comunidade (TS-10) ────────────────────────────────────
  // O payload não nomeia nenhum moderador, por isso esta cópia também não o
  // faz. Traz os termos, porque o sino é o único sítio onde a pessoa os pode
  // ler: a QueerPulse não envia email e não há forma de contactar a moderação
  // de uma comunidade. Uma pausa com prazo e uma remoção definitiva têm frases
  // separadas. Reformulação neutra: nenhuma concorda em género.
  // Ver o comentario na versao EN.
  "type.community_post_removed.post.meta": "Publicação removida",
  "type.community_post_removed.post.reason.meta": "Publicação removida",
  "type.community_post_removed.post.reason.text":
    "A moderação de {communityName} removeu a tua publicação. O motivo indicado: {reason}",
  "type.community_post_removed.post.reasonRule.meta": "Publicação removida",
  "type.community_post_removed.post.reasonRule.text":
    "A moderação de {communityName} removeu a tua publicação, ao abrigo da regra “{ruleText}”. O motivo indicado: {reason}",
  "type.community_post_removed.post.rule.meta": "Publicação removida",
  "type.community_post_removed.post.rule.text":
    "A moderação de {communityName} removeu a tua publicação, ao abrigo da regra “{ruleText}”.",
  "type.community_post_removed.post.text":
    "A moderação de {communityName} removeu a tua publicação. Não ficou registado nenhum motivo.",
  "type.community_post_removed.reply.meta": "Resposta removida",
  "type.community_post_removed.reply.reason.meta": "Resposta removida",
  "type.community_post_removed.reply.reason.text":
    "A moderação de {communityName} removeu a tua resposta. O motivo indicado: {reason}",
  "type.community_post_removed.reply.reasonRule.meta": "Resposta removida",
  "type.community_post_removed.reply.reasonRule.text":
    "A moderação de {communityName} removeu a tua resposta, ao abrigo da regra “{ruleText}”. O motivo indicado: {reason}",
  "type.community_post_removed.reply.rule.meta": "Resposta removida",
  "type.community_post_removed.reply.rule.text":
    "A moderação de {communityName} removeu a tua resposta, ao abrigo da regra “{ruleText}”.",
  "type.community_post_removed.reply.text":
    "A moderação de {communityName} removeu a tua resposta. Não ficou registado nenhum motivo.",
  "type.community_banned.permanent.text":
    "Já não fazes parte de {communityName}. O motivo indicado: {reason}",
  "type.community_banned.permanent.meta": "Remoção de uma comunidade",
  "type.community_banned.permanent.rule.text":
    "Já não fazes parte de {communityName}, ao abrigo da regra \u201c{ruleText}\u201d. O motivo indicado: {reason}",
  "type.community_banned.permanent.rule.meta": "Remoção de uma comunidade",
  "type.community_banned.timed.text":
    "Não podes publicar em {communityName} até {expiresAt}. O motivo indicado: {reason}",
  "type.community_banned.timed.meta": "Pausa numa comunidade",
  "type.community_banned.timed.rule.text":
    "Não podes publicar em {communityName} até {expiresAt}, ao abrigo da regra \u201c{ruleText}\u201d. O motivo indicado: {reason}",
  "type.community_banned.timed.rule.meta": "Pausa numa comunidade",
  "type.community_banned.whenFallback": "uma data que não ficou registada",

  // ── Conta e segurança (ID-06) ────────────────────────────────────────────
  // As únicas linhas deste catálogo sobre a CONTA e não sobre a comunidade.
  //
  // Duas regras mandam na redação, ambas sobre o que se lê num ecrã bloqueado
  // antes sequer de decidir desbloquear o telemóvel:
  //  - Nada aqui nomeia o tema da QueerPulse, outra pessoa, ou qualquer
  //    conteúdo. Uma pré-visualização de push que exponha alguém seria um dano
  //    criado por esta funcionalidade, não evitado por ela.
  //  - Nada aqui promete email. A QueerPulse não envia nenhum. Os canais são
  //    este sino e as notificações push.
  //
  // `{deviceLabel}` é o nome grosso guardado no servidor ("Chrome on macOS") e
  // `{when}` é resolvido por `signInTimeToken` na língua de quem lê.
  "type.security_new_sign_in.text":
    "A tua conta iniciou sessão em {deviceLabel}, {when}. Se foste tu, não tens de fazer nada.",
  "type.security_new_sign_in.deviceFallback":
    "um dispositivo que não reconhecemos",
  "type.security_new_sign_in.meta": "Novo dispositivo com sessão iniciada",
  // Usado quando não se consegue ler a hora do início de sessão. Vago de
  // propósito: uma hora errada num alerta de segurança é pior do que hora
  // nenhuma.
  "type.security_new_sign_in.whenFallback": "há pouco",
  // A linha de ecrã bloqueado para o mesmo alerta. De propósito mais curta e
  // mais vaga do que o texto do sino: uma pré-visualização de push é lida por
  // quem tiver o telemóvel na mão, por isso não nomeia dispositivo nem hora,
  // apenas que há algo para abrir.

  "type.account_export_ready.text":
    "A exportação dos teus dados terminou e está pronta para transferir.",
  "type.account_export_ready.meta": "Exportação pronta",

  // `{daysRemaining}` vem diretamente do payload. Redigido à volta do que
  // ainda se pode fazer, porque durante estes dias ainda se pode.
  // Flat form, for a row whose payload carries no readable day count. The
  // plural forms below win whenever it does.
  "type.account_deletion_final_warning.text":
    "A tua conta está agendada para eliminação em breve. Até lá ainda podes cancelar.",
  "type.account_deletion_final_warning.text_one":
    "A tua conta é eliminada dentro de {daysRemaining} dia. Até lá ainda podes cancelar.",
  "type.account_deletion_final_warning.text_other":
    "A tua conta é eliminada dentro de {daysRemaining} dias. Até lá ainda podes cancelar.",
  "type.account_deletion_final_warning.meta": "Eliminação agendada",

  // Cartão de sócie a trinta dias de caducar (SUS-07). `{communityName}` e
  // `{daysRemaining}` vêm diretamente do payload; `daysRemaining` também é
  // espelhado em `count` para o CLDR escolher o plural.
  //
  // Dois conjuntos, porque cada um pede uma coisa diferente. O par
  // `.renewable` é usado quando o programa deixa a pessoa renovar o próprio
  // cartão, e aponta para o botão que está à espera dela. O par simples é
  // usado quando não deixa, e aponta para a comunidade.
  "type.card_expiring.text":
    "O teu cartão de sócie caduca em breve. É a comunidade que emite o novo.",
  "type.card_expiring.text_one":
    "O teu cartão de {communityName} caduca dentro de {daysRemaining} dia. É a comunidade que emite o novo.",
  "type.card_expiring.text_other":
    "O teu cartão de {communityName} caduca dentro de {daysRemaining} dias. É a comunidade que emite o novo.",
  "type.card_expiring.meta": "Cartão a caducar",
  "type.card_expiring.renewable.text":
    "O teu cartão de sócie caduca em breve. Podes renová-lo tu.",
  "type.card_expiring.renewable.text_one":
    "O teu cartão de {communityName} caduca dentro de {daysRemaining} dia. Podes renová-lo tu.",
  "type.card_expiring.renewable.text_other":
    "O teu cartão de {communityName} caduca dentro de {daysRemaining} dias. Podes renová-lo tu.",
  "type.card_expiring.renewable.meta": "Cartão a caducar",

  "type.appeal_resolved.text": "Há uma decisão sobre o teu recurso.",
  "type.appeal_resolved.meta": "Atualização de recurso",

  // PRD-140. Ver o comentário na versão EN.
  "type.community_invite_received.text":
    "Foste convidade para {communityName}.",
  "type.community_invite_received.textNamed":
    "<profile>{name}</profile> convidou-te para {communityName}.",
  "type.community_invite_received.meta": "Convite de comunidade",
  "type.invite_accepted.text": "Alguém que convidaste acabou de entrar.",
  "type.invite_accepted.textNamed":
    "<profile>{name}</profile> entrou com o teu convite.",
  "type.invite_accepted.meta": "Convite aceite",

  "type.listing_review.text": "Alguém avaliou o teu negócio.",
  "type.listing_review.textNamed":
    "<profile>{name}</profile> avaliou o teu negócio.",
  "type.listing_review.meta": "Nova avaliação",

  "type.roadmap_status.text": "Há novidades sobre uma ideia que partilhaste.",
  "type.roadmap_status.meta": "Atualização do roteiro",

  // Uma edição da revista publicada (CON-05). `{issueNumber}` e `{issueTitle}`
  // vêm diretamente do payload. Isto substituiu um digest por email, por isso o
  // texto nomeia a página e mais nada: não vai nada a caminho.
  "type.magazine_issue_published.text":
    "A edição {issueNumber} saiu: {issueTitle}. Vê o que traz.",
  "type.magazine_issue_published.meta": "Nova edição",

  // A redação da revista a falar com QUEM ESCREVE uma peça (PRD-121), mais o
  // tipo `magazine_piece_message` que já existia e não tinha texto nenhum, por
  // isso mostrava o recurso alternativo de tipo desconhecido durante meses.
  //
  // O `titleFallback` é partilhado pelas três linhas da PRD-121 através do
  // `pieceTitleToken`, tal como o Q&A dos anúncios partilha um único recurso
  // alternativo para o assunto: é lido dentro de aspas em todas as frases, por
  // isso tem de se ler como um título.
  "type.magazine_piece_commissioned.text":
    "Tens uma nova peça para escrever: \u201C{title}\u201D.",
  "type.magazine_piece_commissioned.meta": "Nova peça atribuída",
  "type.magazine_piece_commissioned.titleFallback": "Sem título",

  // As oito fases espelham os valores de máquina do `PieceStage` do backend,
  // que é o que vem no payload. Traduzidas aqui em vez de emprestadas do
  // espaço `magazine`: esse catálogo é um pacote carregado à parte que quem lê
  // as notificações não tem razão para ter carregado, e as etiquetas de fase da
  // própria redação são vocabulário editorial deixado de propósito em inglês,
  // enquanto uma linha de notificação é texto para quem é membro. A mesma
  // decisão que `type.verification_update.level.*` já tinha tomado. O recurso
  // alternativo cobre uma fase acrescentada no backend antes de este catálogo a
  // conhecer, para que ninguém leia `sensitivity_read` no ecrã.
  "type.magazine_piece_stage_changed.text":
    "A tua peça \u201C{title}\u201D mudou de fase: {stage}.",
  "type.magazine_piece_stage_changed.meta": "Atualização da peça",
  "type.magazine_piece_stage_changed.stage.commissioned": "Encomendada",
  "type.magazine_piece_stage_changed.stage.drafting": "Em escrita",
  "type.magazine_piece_stage_changed.stage.in_review": "Em revisão",
  "type.magazine_piece_stage_changed.stage.edit": "Em edição",
  "type.magazine_piece_stage_changed.stage.sensitivity_read":
    "Leitura de sensibilidade",
  "type.magazine_piece_stage_changed.stage.layout": "Paginação",
  "type.magazine_piece_stage_changed.stage.ready": "Pronta a publicar",
  "type.magazine_piece_stage_changed.stage.published": "Publicada",
  "type.magazine_piece_stage_changed.stageFallback": "Uma nova fase",

  "type.magazine_piece_published.text":
    "A tua peça \u201C{title}\u201D já está publicada na revista.",
  "type.magazine_piece_published.meta": "Publicada",
  "type.magazine_pitch_passed.text":
    "A redação recusou a tua proposta \u201C{title}\u201D. Abre as tuas propostas para leres a nota.",
  "type.magazine_pitch_passed.meta": "Proposta respondida",

  // O `textNamed` traz a marca `<profile>`, como todas as outras entradas em
  // `PERSONALIZED_KINDS`. Esta linha não nomeia nenhuma peça porque a
  // `PAYLOAD_ALLOWLIST` do backend não tem entrada para
  // `magazine_piece_message`, por isso `pieceId`/`messageId` são retirados antes
  // de chegarem ao cliente. O corpo da mensagem nunca chega às notificações e
  // nenhum texto aqui o pode citar.
  "type.magazine_piece_message.text":
    "Tens uma nova mensagem sobre uma peça na redação da revista.",
  "type.magazine_piece_message.textNamed":
    "<profile>{name}</profile> enviou-te uma mensagem sobre uma peça na redação.",
  "type.magazine_piece_message.meta": "Mensagem da redação",

  // PRD-334: alguém adicionou a pessoa a uma conversa de grupo. Ver a nota EN.
  "type.group_added.text": "{name} adicionou-te a {groupTitle}.",
  "type.group_added.meta": "Conversa de grupo",
  "type.group_added.groupFallback": "um grupo",
  "type.group_added.nameFallback": "Alguém",

  // PRD-353: um dono/admin convidou a pessoa para um grupo em vez de a
  // colocar diretamente (a preferência `invite_only`, ou uma linha anterior
  // de saída/remoção). Reutiliza os recursos alternativos de título/nome de
  // `group_added` acima, resolvidos pelo mesmo `groupTitleToken`
  // (formatNotification.ts).
  "type.group_invite.text": "{name} convidou-te para {groupTitle}.",
  "type.group_invite.meta": "Convite de grupo",

  // Desfecho de uma preocupação — título por estado terminal
  // (resolvida/descartada); as chaves simples são o recurso alternativo.
  "type.concern_update.text":
    "Há novidades sobre uma preocupação que levantaste.",
  "type.concern_update.meta": "Atualização de preocupação",
  "type.concern_update.resolved.text":
    "A preocupação que levantaste foi analisada e resolvida.",
  "type.concern_update.resolved.meta": "Atualização de preocupação",
  "type.concern_update.dismissed.text":
    "A preocupação que levantaste foi analisada e encerrada.",
  "type.concern_update.dismissed.meta": "Atualização de preocupação",
  // PRD-261: ver a nota no catálogo EN. Chaves construídas em tempo de
  // execução por `concernUpdateKeyFor`, por isso não aparecem como literais.
  "type.concern_update.reviewing.text":
    "Alguém está a analisar a preocupação que levantaste.",
  "type.concern_update.reviewing.meta": "Atualização de preocupação",

  // ── Desfecho de formulários enviados ─────────────────────────────────────
  // Todos os formulários da tabela `intake_submissions` EXCETO uma preocupação
  // de governação, que mantém o texto de `concern_update` acima. Estes andavam
  // a usá-lo emprestado, por isso quem enviava uma playlist à Cultura lia que a
  // sua "preocupação" tinha sido analisada. `{form}` é resolvido por
  // `intakeFormToken` a partir do `kind` do payload, para a linha nomear o
  // formulário que a pessoa preencheu mesmo.
  "type.intake_reviewed.text": "Analisámos o que nos enviaste.",
  "type.intake_reviewed.meta": "Submissão analisada",
  "type.intake_reviewed.resolved.text":
    "Analisámos {form} e vamos avançar com isso.",
  "type.intake_reviewed.resolved.meta": "Submissão analisada",
  "type.intake_reviewed.dismissed.text":
    "Analisámos {form}. Desta vez não vamos avançar.",
  "type.intake_reviewed.dismissed.meta": "Submissão analisada",
  // Um por cada tipo de formulário do backend. Cada um funciona como
  // complemento de "Analisámos …", por isso ficam em minúsculas.
  "type.intake_reviewed.form.grant": "a tua candidatura a microfinanciamento",
  "type.intake_reviewed.form.suggest_edit": "a tua sugestão de correção",
  "type.intake_reviewed.form.sober_host": "a tua listagem sem álcool",
  "type.intake_reviewed.form.panel_signup": "a tua inscrição no painel",
  "type.intake_reviewed.form.incubator_cohort":
    "a tua candidatura à coorte da incubadora",
  "type.intake_reviewed.form.incubator_mentor":
    "a tua inscrição como pessoa mentora",
  "type.intake_reviewed.form.incubator_session": "o teu pedido de sessão",
  "type.intake_reviewed.form.culture_suggest_pick": "a tua sugestão",
  "type.intake_reviewed.form.culture_post_project":
    "a publicação do teu projeto",
  "type.intake_reviewed.form.culture_submit_work": "o trabalho que enviaste",
  "type.intake_reviewed.form.culture_submit_playlist": "a tua playlist",
  // Usado quando o payload nomeia um formulário que este catálogo ainda não
  // conhece.
  "type.intake_reviewed.formFallback": "o que nos enviaste",

  // ── Desfecho de um pedido de acesso a dados ──────────────────────────────
  // Um direito legal sobre dados, comunicado como tal. Também andava a usar
  // `concern_update` emprestado. `{reference}` é o número do processo da própria
  // pessoa, o mesmo que a página de pedido de dados lista no histórico, que é
  // para onde a linha liga. Nada aqui promete email: a QueerPulse não envia
  // nenhum.
  "type.dsar_resolved.text":
    "Há uma decisão sobre o pedido de dados que fizeste.",
  "type.dsar_resolved.meta": "Pedido de dados",
  "type.dsar_resolved.resolved.text":
    "O teu pedido de dados está concluído. Referência: {reference}.",
  "type.dsar_resolved.resolved.meta": "Pedido de dados",
  "type.dsar_resolved.rejected.text":
    "O teu pedido de dados foi analisado e não pôde ser satisfeito. Referência: {reference}.",
  "type.dsar_resolved.rejected.meta": "Pedido de dados",
  // Usado quando não se consegue ler o número do processo do payload, para a
  // frase não acabar em "Referência: .".
  "type.dsar_resolved.referenceFallback": "não registada",

  // Um admin ajustou manualmente o estado de verificação do membro. Nomeia
  // apenas o nível para o qual foi movido; {level} é uma das quatro etiquetas
  // logo abaixo.
  "type.verification_update.text":
    "O teu nível de verificação foi atualizado para {level}.",
  "type.verification_update.meta": "Atualização de verificação",
  "type.verification_update.level.none": "Nenhum",
  "type.verification_update.level.email": "Email",
  "type.verification_update.level.phone": "Telefone",
  "type.verification_update.level.id_verified": "Identidade verificada",
  // Recurso alternativo para um `toLevel` que esta versão não reconhece.
  "type.verification_update.levelFallback": "um novo nível",

  // O pedido de verificação do próprio membro foi aprovado. Reutiliza as
  // mesmas etiquetas de {level} da cópia acima, a partir de `requestedLevel`,
  // já que uma aprovação concede sempre o nível que foi pedido.
  "type.verification_update.approved.text":
    "O teu pedido de verificação foi aprovado. O teu nível de verificação é agora {level}.",
  "type.verification_update.approved.meta": "Atualização de verificação",

  // O pedido de verificação do próprio membro foi recusado. Nenhum nível
  // mudou, por isso a cópia nunca nomeia um. O motivo do admin segue no
  // campo `reason` da própria linha.
  "type.verification_update.rejected.text":
    "O teu pedido de verificação foi recusado.",
  "type.verification_update.rejected.meta": "Atualização de verificação",

  // Resultado de moderação: título por ação; a nota da equipa dirigida ao
  // membro ("a razão que o membro lê") segue no campo `reason` da linha. Ao tocar, abre a
  // página de recurso. As chaves simples são o fallback para uma ação
  // desconhecida.
  "type.moderation_outcome.text": "Há uma decisão da equipa de moderação.",
  "type.moderation_outcome.meta": "Decisão da moderação",
  "type.moderation_outcome.warn.text":
    "Recebeste um aviso da equipa de moderação.",
  "type.moderation_outcome.warn.meta": "Decisão da moderação",
  "type.moderation_outcome.suspend.text": "A tua conta foi suspensa.",
  "type.moderation_outcome.suspend.meta": "Decisão da moderação",
  "type.moderation_outcome.ban.text":
    "A tua conta foi suspensa permanentemente.",
  "type.moderation_outcome.ban.meta": "Decisão da moderação",
  "type.moderation_outcome.hide_content.text":
    "A equipa de moderação ocultou algo que partilhaste.",
  "type.moderation_outcome.hide_content.meta": "Decisão da moderação",
  "type.moderation_outcome.remove_content.text":
    "A equipa de moderação removeu algo que partilhaste.",
  "type.moderation_outcome.remove_content.meta": "Decisão da moderação",
  "type.moderation_outcome.restrict.text":
    "A tua conta foi restringida por algum tempo.",
  "type.moderation_outcome.restrict.meta": "Decisão da moderação",
  // Uma restrição levantada é boa notícia, e a frase genérica sobre "uma
  // decisão da equipa de moderação" soa a mais uma má notícia a chegar. Por
  // isso tem uma frase própria.
  "type.moderation_outcome.restriction_lifted.text":
    "A tua restrição foi levantada.",
  "type.moderation_outcome.restriction_lifted.meta": "Decisão da moderação",
  "type.moderation_outcome.safe_space.text":
    "Há novidades sobre uma revisão de espaço seguro.",
  "type.moderation_outcome.safe_space.meta": "Revisão de espaço seguro",

  // Outro membro creditou uma persona tua como colaboradora num item dele
  // (descoberta de personas, Fase 5, Momento 6). O primeiro tipo ao vivo cujo
  // `.actions` o adaptador preenche — ver `notificationDtoToView`.
  "type.subprofile_credit.text": "{subprofileName} creditou-te em {itemTitle}.",
  "type.subprofile_credit.meta": "Crédito de persona",

  // PRD-208. Trabalho novo de uma persona que este membro segue. Nomeia a
  // PERSONA e nunca a pessoa por trás dela: o payload não traz qualquer chave
  // de autor, por isso uma persona não associada mantém-se pseudónima.
  // `{subprofileName}` é o nome do campo no payload, o mesmo que o
  // `subprofile_credit` acima interpola. Com plural CLDR: o
  // `formatNotification` espelha o `newItemCount` do payload em `count`, e o
  // `.text` simples cobre uma linha que chegou sem esse número.
  "type.persona_update.text": "{subprofileName} publicou algo novo.",
  "type.persona_update.text_one": "{subprofileName} publicou um trabalho novo.",
  "type.persona_update.text_other":
    "{subprofileName} publicou {count} trabalhos novos.",
  "type.persona_update.meta": "Persona que segues",
  // Importação de podcast: episódios novos de um feed ligado à espera de
  // revisão. Com plural CLDR: o `formatNotification` espelha `newItemCount` em
  // `count`. Nomeia a persona, que o payload traz sempre.
  "type.persona_import_ready.text":
    "Há episódios novos para rever em {subprofileName}.",
  "type.persona_import_ready.text_one":
    "Há um episódio novo para rever em {subprofileName}.",
  "type.persona_import_ready.text_other":
    "Há {count} episódios novos para rever em {subprofileName}.",
  "type.persona_import_ready.meta": "Importação de podcast",
  "type.subprofile_creator_changed.text":
    "{newCreatorName} passou a ser responsável por {subprofileName}.",
  "type.subprofile_creator_changed.textYou":
    "Passaste a ser responsável por {subprofileName}.",
  "type.subprofile_creator_changed.meta": "Responsável pela persona",

  // Enviada quando o motor de XP/crachás credita um membro ao ultrapassar um
  // nível. Do sistema (sem autor); {level}/{name} vêm do payload.
  "type.xp_level_up.text": "Chegaste ao Nível {level}, {name}.",
  "type.xp_level_up.meta": "Subida de nível",

  // Enviada quando o motor de XP/crachás atribui um crachá a um membro. Do
  // sistema (sem autor); {badgeName} vem do payload.
  "type.badge_earned.text": "Ganhaste o crachá {badgeName}.",
  "type.badge_earned.meta": "Crachá ganho",
  "type.badge_earned.quizText": "Ganhaste o crachá {badgeName} em {eventName}.",
  "type.community_badge_earned.text":
    "Ganhaste o crachá {badgeName} em {communityName}.",
  "type.community_badge_earned.meta": "Crachá da comunidade",
  "type.community_badge_earned.communityFallback": "a tua comunidade",
  "type.community_badge_earned.badgeNameFallback": "novo",
  "type.community_gift_received.text":
    "Recebeste o presente {giftName} em {communityName}.",
  "type.community_gift_received.textNamed":
    "<profile>{name}</profile> enviou-te o presente {giftName} em {communityName}.",
  "type.community_gift_received.meta": "Presente da comunidade",
  "type.community_gift_received.communityFallback": "a tua comunidade",

  "type.writer_application_approved.text":
    "A tua candidatura a escritor foi aprovada. Já podes submeter histórias.",
  "type.writer_application_approved.meta": "Candidatura a escritor",
  "type.writer_application_declined.text":
    "A tua candidatura a escritor não foi aceite desta vez.",
  "type.writer_application_declined.meta": "Candidatura a escritor",

  "type.story_submission_decided.accepted.text":
    "A revista aceitou \u201C{workingTitle}\u201D. Abre as tuas submissões para ler a resposta da redação.",
  "type.story_submission_decided.accepted.meta": "Submissão de história",
  "type.story_submission_decided.commissioned.text":
    "\u201C{workingTitle}\u201D foi encomendada. Abre as tuas submissões para ler a resposta da redação.",
  "type.story_submission_decided.commissioned.meta": "Submissão de história",
  "type.story_submission_decided.declined.text":
    "\u201C{workingTitle}\u201D não foi aceite desta vez. Abre as tuas submissões para ler a resposta da redação.",
  "type.story_submission_decided.declined.meta": "Submissão de história",
  "type.story_submission_decided.text":
    "A revista decidiu sobre \u201C{workingTitle}\u201D.",
  "type.story_submission_decided.meta": "Submissão de história",

  "type.volunteer_application_received.text":
    "Alguém candidatou-se a uma das tuas oportunidades de voluntariado.",
  "type.volunteer_application_received.meta": "Candidatura de voluntariado",
  "type.volunteer_application_decided.accepted.text":
    "A tua candidatura de voluntariado foi aceite.",
  "type.volunteer_application_decided.accepted.meta":
    "Candidatura de voluntariado",
  "type.volunteer_application_decided.declined.text":
    "A tua candidatura de voluntariado não foi aceite desta vez.",
  "type.volunteer_application_decided.declined.meta":
    "Candidatura de voluntariado",
  "type.volunteer_application_decided.text":
    "Há uma novidade sobre a tua candidatura de voluntariado.",
  "type.volunteer_application_decided.meta": "Candidatura de voluntariado",

  "type.changemaker_nomination_approved.text":
    "A tua nomeação de {nomineeName} foi aprovada. Vamos começar a contar a história.",
  "type.changemaker_nomination_approved.meta": "Nomeação de changemaker",
  "type.changemaker_nomination_dismissed.text":
    "A tua nomeação de {nomineeName} não avançou desta vez.",
  "type.changemaker_nomination_dismissed.meta": "Nomeação de changemaker",

  // Proposta de troca numa das tuas publicações na bolsa de competências. O
  // payload só traz o id da publicação e a linha da oferta, por isso é o meta
  // que diz qual a troca e a linha encaminha para a caixa de propostas. A
  // oferta vai no `meta` e não no `textNamed`, cujo único token é `{name}`
  // (ver `NotificationItem`).
  "type.barter_proposal_received.text":
    "Alguém propôs uma troca numa das tuas publicações.",
  "type.barter_proposal_received.textNamed":
    "<profile>{name}</profile> propôs uma troca numa das tuas publicações.",
  "type.barter_proposal_received.meta":
    "Bolsa de competências · {listingOffer}",
  "type.barter_proposal_received.offerFallback": "uma troca que publicaste",

  "type.community_new_post.text":
    "Nova publicação na comunidade {communityName}.",
  "type.community_new_post.meta": "Publicação na comunidade",
  "type.community_new_post.communityNameFallback": "onde estás",
  "type.community_announcement.text":
    "Novo aviso na comunidade {communityName}.",
  "type.community_announcement.meta": "Aviso",
  "type.community_announcement.communityNameFallback": "onde estás",
  "type.community_resource_added.text":
    "Foi adicionado um recurso novo à comunidade {communityName}: {title}.",
  "type.community_resource_added.meta": "Recurso novo",
  "type.community_resource_added.communityNameFallback": "onde estás",
  "type.community_resource_added.untitled.text":
    "Foi adicionado um recurso novo à comunidade {communityName}.",
  "type.community_resource_added.untitled.meta": "Recurso novo",
  "type.community_member_removed.text": "Foste removide de {communityName}.",
  "type.community_member_removed.meta": "Remoção de uma comunidade",
  "type.community_member_removed.communityNameFallback": "uma comunidade",
  "type.community_archived.text": "A comunidade {communityName} foi arquivada.",
  "type.community_archived.meta": "Comunidade arquivada",
  "type.community_archived.communityNameFallback": "onde estás",
  "type.community_frozen.text": "A comunidade {communityName} foi congelada.",
  "type.community_frozen.meta": "Comunidade congelada",
  "type.community_frozen.communityNameFallback": "que geres",
  "type.community_unfrozen.text":
    "A comunidade {communityName} já não está congelada.",
  "type.community_unfrozen.meta": "Comunidade descongelada",
  "type.community_unfrozen.communityNameFallback": "que geres",
  "type.community_role_changed.text":
    "O teu papel na comunidade {communityName} mudou.",
  "type.community_role_changed.meta": "Papel na comunidade",
  "type.community_role_changed.owner.text":
    "Passaste a ser responsável pela comunidade {communityName}.",
  "type.community_role_changed.owner.meta": "Papel na comunidade",
  "type.community_role_changed.co_owner.text":
    "Passaste a ser cotitular da comunidade {communityName}.",
  "type.community_role_changed.co_owner.meta": "Papel na comunidade",
  "type.community_role_changed.mod.text":
    "Passaste a fazer parte da moderação da comunidade {communityName}.",
  "type.community_role_changed.mod.meta": "Papel na comunidade",
  "type.community_role_changed.member.text":
    "Já não tens um papel de gestão na comunidade {communityName}.",
  "type.community_role_changed.member.meta": "Papel na comunidade",
  "type.community_role_changed.communityNameFallback": "onde estás",
  "type.community_ownership_transferred.text":
    "A responsabilidade pela comunidade {communityName} mudou de mãos.",
  "type.community_ownership_transferred.meta": "Responsável pela comunidade",
  "type.community_ownership_transferred.communityNameFallback":
    "de que fazes parte",
  "type.community_ownership_transferred.you.text":
    "A responsabilidade pela comunidade {communityName} passou para ti.",
  "type.community_ownership_transferred.you.meta":
    "Responsável pela comunidade",
  "type.community_owner_review_requested.text":
    "Alguém de {communityName} pediu uma revisão de quem é responsável pela comunidade.",
  "type.community_owner_review_requested.meta": "Revisão de responsável",
  "type.community_owner_review_requested.communityNameFallback":
    "uma comunidade",
  "type.community_tag_request_resolved.text":
    "A equipa do QueerPulse reviu a tua sugestão de etiqueta: {label}.",
  "type.community_tag_request_resolved.meta": "Sugestão de etiqueta",
  "type.community_tag_request_resolved.unlabelled.text":
    "A equipa do QueerPulse reviu a tua sugestão de etiqueta.",
  "type.community_tag_request_resolved.unlabelled.meta": "Sugestão de etiqueta",
  "type.event_announcement.text":
    "Quem organiza publicou uma atualização sobre {title}.",
  "type.event_announcement.textNamed":
    "<profile>{name}</profile> publicou uma atualização sobre {title}.",
  "type.event_announcement.meta": "Mensagem de quem organiza",
  "type.event_announcement.titleFallback": "um dos teus eventos",
  "type.forum_thread_reviewed.text": "O teu tópico “{title}” foi revisto.",
  "type.forum_thread_reviewed.meta": "Revisão de tópico",
  "type.forum_thread_reviewed.approved.text":
    "O teu tópico “{title}” foi aprovado e já está publicado.",
  "type.forum_thread_reviewed.approved.meta": "Revisão de tópico",
  "type.forum_thread_reviewed.rejected.text":
    "O teu tópico “{title}” não foi aprovado para publicação.",
  "type.forum_thread_reviewed.rejected.meta": "Revisão de tópico",
  "type.forum_thread_reviewed.titleFallback": "Sem título",
  "type.governance_motion_approved.text":
    "A tua moção foi aprovada e já está aberta a votação.",
  "type.governance_motion_approved.meta": "Moção da comunidade",
  "type.governance_motion_approved.titled.text":
    "A tua moção “{title}” foi aprovada e já está aberta a votação.",
  "type.governance_motion_approved.titled.meta": "Moção da comunidade",
  "type.governance_motion_rejected.text":
    "A tua moção não foi posta a votação desta vez.",
  "type.governance_motion_rejected.meta": "Moção da comunidade",
  "type.governance_motion_rejected.titled.text":
    "A tua moção “{title}” não foi posta a votação desta vez.",
  "type.governance_motion_rejected.titled.meta": "Moção da comunidade",
  "type.governance_motion_ready_for_review.text":
    "Uma moção tem coassinaturas suficientes e está pronta para revisão.",
  "type.governance_motion_ready_for_review.meta": "Moção por rever",
  "type.governance_motion_ready_for_review.titled.text":
    "A moção “{title}” tem coassinaturas suficientes e está pronta para revisão.",
  "type.governance_motion_ready_for_review.titled.meta": "Moção por rever",
  "type.group_listing_decided.text": "O anúncio {listingTitle} foi revisto.",
  "type.group_listing_decided.meta": "Anúncio no grupo",
  "type.group_listing_decided.live.text":
    "O anúncio {listingTitle} já está no ar no grupo {groupName}.",
  "type.group_listing_decided.live.meta": "Anúncio no grupo",
  "type.group_listing_decided.question.text":
    "O anúncio {listingTitle} precisa de uma resposta tua antes de ir para o ar.",
  "type.group_listing_decided.question.meta": "Anúncio no grupo",
  "type.group_listing_decided.hidden.text":
    "A moderação escondeu o anúncio {listingTitle} no grupo {groupName}.",
  "type.group_listing_decided.hidden.meta": "Anúncio no grupo",
  "type.group_listing_decided.declined.text":
    "O anúncio {listingTitle} não vai ser publicado no grupo {groupName}.",
  "type.group_listing_decided.declined.meta": "Anúncio no grupo",
  "type.group_listing_decided.listingTitleFallback": "que publicaste",
  "type.group_listing_decided.groupNameFallback": "onde o publicaste",
  "type.landlord_suggestion_decided.text":
    "A tua sugestão de senhorio foi revista.",
  "type.landlord_suggestion_decided.meta": "Sugestão de senhorio",
  "type.landlord_suggestion_decided.live.text":
    "O senhorio {landlordName} já está no diretório de senhorios. Agradecemos a sugestão.",
  "type.landlord_suggestion_decided.live.meta": "Sugestão de senhorio",
  "type.landlord_suggestion_decided.review.text":
    "O senhorio {landlordName} fica fora do diretório de senhorios, por agora.",
  "type.landlord_suggestion_decided.review.meta": "Sugestão de senhorio",
  "type.landlord_suggestion_decided.removed.text":
    "O senhorio {landlordName} foi retirado do diretório de senhorios.",
  "type.landlord_suggestion_decided.removed.meta": "Sugestão de senhorio",
  "type.landlord_suggestion_decided.landlordNameFallback": "que sugeriste",
  "type.listing_suggestion_live.text":
    "O lugar {listingName} já está no ar no diretório. Agradecemos a sugestão.",
  "type.listing_suggestion_live.meta": "Lugar sugerido",
  "type.listing_suggestion_live.listingNameFallback": "que sugeriste",
  "type.listing_suggestion_needs_info.text":
    "O lugar {listingName} precisa de mais informação antes de ficar no ar. Envia-nos o que souberes sobre ele.",
  "type.listing_suggestion_needs_info.meta": "Lugar sugerido",
  "type.listing_suggestion_needs_info.listingNameFallback": "que sugeriste",
  "type.listing_suggestion_sent_back.text":
    "O lugar {listingName} voltou para revisão.",
  "type.listing_suggestion_sent_back.meta": "Lugar sugerido",
  "type.listing_suggestion_sent_back.listingNameFallback": "que sugeriste",
  "type.listing_suggestion_removed.text":
    "O lugar {listingName} foi retirado do diretório.",
  "type.listing_suggestion_removed.meta": "Lugar sugerido",
  "type.listing_suggestion_removed.listingNameFallback": "que sugeriste",
  "type.landlord_intro_request_decided.text":
    "Há uma decisão sobre o teu pedido de apresentação a {landlordName}.",
  "type.landlord_intro_request_decided.meta": "Pedido de apresentação",
  "type.landlord_intro_request_decided.accepted.text":
    "O teu pedido de apresentação a {landlordName} foi aceite.",
  "type.landlord_intro_request_decided.accepted.meta": "Pedido de apresentação",
  "type.landlord_intro_request_decided.declined.text":
    "O teu pedido de apresentação a {landlordName} não foi aceite.",
  "type.landlord_intro_request_decided.declined.meta": "Pedido de apresentação",
  "type.landlord_intro_request_decided.landlordNameFallback": "um senhorio",
  "type.reading_group_proposal_decided.text":
    "Há uma decisão sobre a tua proposta de clube de leitura para {book}.",
  "type.reading_group_proposal_decided.meta": "Proposta de clube de leitura",
  "type.reading_group_proposal_decided.approved.text":
    "O teu clube de leitura para {book} foi aprovado e já está pronto.",
  "type.reading_group_proposal_decided.approved.meta":
    "Proposta de clube de leitura",
  "type.reading_group_proposal_decided.declined.text":
    "A tua proposta de clube de leitura para {book} não foi aprovada.",
  "type.reading_group_proposal_decided.declined.meta":
    "Proposta de clube de leitura",
  "type.reading_group_proposal_decided.bookFallback": "o livro que propuseste",
  "type.housing_listing_decision.text": "O anúncio {title} foi revisto.",
  "type.housing_listing_decision.meta": "Habitação",
  "type.housing_listing_decision.approve.text":
    "O anúncio {title} já está no ar no quadro de habitação.",
  "type.housing_listing_decision.approve.meta": "Habitação",
  "type.housing_listing_decision.request_changes.text":
    "O anúncio {title} precisa de uma alteração antes de ir para o ar.",
  "type.housing_listing_decision.request_changes.meta": "Habitação",
  "type.housing_listing_decision.reject.text":
    "O anúncio {title} não vai ser publicado no quadro de habitação.",
  "type.housing_listing_decision.reject.meta": "Habitação",
  "type.housing_listing_decision.take_down.text":
    "O anúncio {title} foi retirado do quadro de habitação.",
  "type.housing_listing_decision.take_down.meta": "Habitação",
  "type.housing_listing_decision.titleFallback": "que publicaste",
  "type.listing_claim_approved.text":
    "A tua reivindicação foi aprovada. Passaste a gerir este registo.",
  "type.listing_claim_approved.meta": "Reivindicação de registo",
  "type.listing_claim_approved.named.text":
    "A tua reivindicação de {listingName} foi aprovada. Passaste a gerir este registo.",
  "type.listing_claim_approved.named.meta": "Reivindicação de registo",
  "type.listing_claim_declined.text":
    "A tua reivindicação de um registo não foi aprovada.",
  "type.listing_claim_declined.meta": "Reivindicação de registo",
  "type.listing_claim_declined.named.text":
    "A tua reivindicação de {listingName} não foi aprovada.",
  "type.listing_claim_declined.named.meta": "Reivindicação de registo",
  "type.listing_edit_suggestion_accepted.text":
    "Foi aceite uma correção sugerida para {field} do teu registo.",
  "type.listing_edit_suggestion_accepted.meta": "Correção de registo",
  "type.listing_edit_suggestion_accepted.field.hours": "o horário",
  "type.listing_edit_suggestion_accepted.field.address": "a morada",
  "type.listing_edit_suggestion_accepted.field.phone": "o número de telefone",
  "type.listing_edit_suggestion_accepted.field.website": "o site",
  "type.listing_edit_suggestion_accepted.field.description": "a descrição",
  "type.listing_edit_suggestion_accepted.fieldFallback": "os detalhes",
  "type.venue_event_attachment.text":
    "Há um evento marcado no espaço {listingName}: {eventTitle}.",
  "type.venue_event_attachment.meta": "Evento no teu espaço",
  "type.venue_event_attachment.untitled.text":
    "Há um evento novo marcado no espaço {listingName}.",
  "type.venue_event_attachment.untitled.meta": "Evento no teu espaço",
  "type.venue_event_attachment.listingNameFallback": "que geres",
  "type.persona_endorsed.text": "Alguém recomendou uma das tuas personas.",
  "type.persona_endorsed.meta": "Recomendação de persona",
  "type.persona_endorsed.named.text":
    "Alguém recomendou a tua persona {subprofileName}.",
  "type.persona_endorsed.named.meta": "Recomendação de persona",
  "type.persona_followed.text":
    "Alguém começou a seguir uma das tuas personas.",
  "type.persona_followed.meta": "Nova pessoa a seguir",
  "type.persona_followed.named.text":
    "Alguém começou a seguir a tua persona {subprofileName}.",
  "type.persona_followed.named.meta": "Nova pessoa a seguir",
  "type.subprofile_invite.text":
    "Foste convidade para gerir {subprofileName} em conjunto.",
  "type.subprofile_invite.textNamed":
    "<profile>{name}</profile> convidou-te para gerir {subprofileName} em conjunto.",
  "type.subprofile_invite.meta": "Convite de persona",
  "type.subprofile_invite.subprofileNameFallback": "uma persona",
  "type.subprofile_co_owner_joined.text":
    "Alguém passou a gerir {subprofileName} em conjunto contigo.",
  "type.subprofile_co_owner_joined.textNamed":
    "<profile>{name}</profile> passou a gerir {subprofileName} em conjunto contigo.",
  "type.subprofile_co_owner_joined.meta": "Gestão da persona",
  "type.subprofile_co_owner_joined.subprofileNameFallback":
    "uma das tuas personas",
  "type.subprofile_deleted.text":
    "A persona {subprofileName} foi apagada por quem a criou.",
  "type.subprofile_deleted.meta": "Persona apagada",
  "type.subprofile_deleted.subprofileNameFallback": "que partilhavas",
  "type.subprofile_member_removed.text":
    "Foste retirade da gestão de {subprofileName}.",
  "type.subprofile_member_removed.meta": "Gestão da persona",
  "type.subprofile_member_removed.subprofileNameFallback": "uma persona",
  "type.unknown.text": "Tens uma nova notificação.",
  "type.unknown.meta": "Notificação",

  // Chrome da página de notificações
  "page.title": "Notificações",
  "page.markAllRead": "Marcar tudo como lido",
  "page.markReadError":
    "Não conseguimos marcar como lido. Continua à tua espera. Tenta novamente daqui a pouco.",
  "page.markAllReadError":
    "Não conseguimos marcar como lido. Continuam à tua espera. Tenta novamente daqui a pouco.",
  // PRD-224: uma ação na linha (aceitar, recusar) apaga-a no servidor, por isso
  // desaparece em todos os teus dispositivos. Em caso de erro, a linha volta à
  // lista e dizemos isso.
  "page.dismissError":
    "Não conseguimos limpar essa notificação. Continua na tua lista. Tenta novamente daqui a pouco.",
  // O X do sino só esconde a linha do sino (continua na página, marcada como
  // lida). O X da página pergunta primeiro e depois apaga em todos os dispositivos.
  "page.hiddenFromBellToast":
    "Escondida deste menu. Continua na tua página de Notificações.",
  "page.hideError":
    "Não conseguimos esconder essa notificação. Tenta novamente daqui a pouco.",
  "page.deletedToast": "Notificação apagada",
  "page.deleteError":
    "Não conseguimos apagar essa notificação. Continua na tua lista. Tenta novamente daqui a pouco.",
  "page.deleteConfirm.title": "Apagar esta notificação?",
  "page.deleteConfirm.description":
    "Vai ser removida das tuas notificações em todos os teus dispositivos. Não dá para desfazer.",
  "page.deleteConfirm.confirm": "Apagar notificação",
  "page.deleteConfirm.cancel": "Manter",
  "page.dayRecent": "Hoje e recentes",
  "page.dayEarlier": "Anteriores",
  "page.empty.title": "Tudo em dia",
  "page.empty.description": "Sem notificações nesta categoria.",
  "page.error.title": "Não conseguimos carregar as tuas notificações",
  "page.error.description":
    "Algo correu mal ao contactar o servidor. Isto não é uma caixa vazia. Tenta novamente daqui a pouco.",
  "page.error.retry": "Tentar novamente",
  "page.loadMoreCta": "Carregar mais notificações",
  "page.loadingMore": "A carregar…",

  // O popover de notificações recentes do sino
  "popover.seeAll": "Ver todas as notificações",
  "popover.emptyDescription":
    "A nova atividade das tuas pessoas e comunidades aparece aqui.",

  // Separadores de filtro (notificationTabs em data.tsx + o separador Menções)
  // ── Linhas agrupadas (SOC-10) ─────────────────────────────────────────────
  // Acrescentado ao texto da própria linha, para que "Ana respondeu" passe a
  // "Ana respondeu e mais 39". Uma linha para uma conversa: quarenta respostas
  // eram quarenta linhas, quarenta por ler e quarenta toques para limpar.
  "bundle.others_one": "e mais 1",
  "bundle.others_other": "e mais {count}",

  "tabs.all": "Todas",
  "tabs.events": "Eventos",
  "tabs.community": "Comunidade",
  "tabs.platform": "Plataforma",
  "tabs.mentions": "Menções",

  // Rótulos de ação partilhados pela lista de notificações de demonstração
  // Nomes acessíveis do X só com ícone: o do sino esconde, o da página apaga.
  "actions.hideFromBell": "Esconder deste menu",
  "actions.delete": "Apagar notificação",
  "row.unread": "Não lida",
  "row.reasonLead": "Motivo indicado pela moderação:",
  "row.reasonLeadMember": "Motivo indicado por quem pediu:",
  "row.reasonLeadQuestion": "A pergunta da moderação:",
  "row.reasonLeadGiftNote": "A nota:",
  "actions.viewThread": "Ver conversa",
  "actions.viewEvent": "Ver evento",
  "actions.viewProfile": "Ver perfil",
  "actions.accept": "Aceitar",
  "actions.decline": "Recusar",
  // PRD-15. Confirmações das duas respostas que a linha "quer conectar-se" passa
  // a oferecer.
  "actions.acceptedToast": "Conectaste-te a {name}",
  "actions.declinedToast": "Recusado com delicadeza",
  "actions.readNow": "Ler agora",
  "actions.seeDetails": "Ver detalhes",
  "actions.wearBadge": "Usar este crachá",
  "actions.woreBadgeToast":
    "Agora estás a usar {badgeName} em {communityName}.",
  "actions.openBadges": "Abrir crachás",
  "actions.openGifts": "Abrir os teus presentes",
  "actions.reportGift": "Denunciar presente",
  // PRD-31: a linha de demonstração devolve quem modera à sua própria fila de
  // pedidos, que é onde a decisão sobre o pedido continua à espera.
  "actions.openRequestsQueue": "Abrir a fila de pedidos",
  "actions.seeBarterBoard": "Ver quadro de trocas",
  "actions.viewReplies": "Ver respostas",
  "actions.readReport": "Ler relatório",
  // Ações numa notificação subprofile_credit (descoberta de personas, Fase 5,
  // Momento 6) — o primeiro tipo ao vivo com ações.
  "actions.makePersona": "Cria uma persona para isto",
  "actions.seeTheWork": "Ver o trabalho",
  "actions.reviewEpisodes": "Rever episódios",

  // Lista de notificações de demonstração (notificationsList.data.tsx)
  "list.2.text":
    "A tua inscrição em <strong>{title}</strong> foi confirmada. O evento é no dia {date}, em {venue}.",
  "list.2.meta": "Evento",
  "list.3.text":
    "<strong>{name}</strong> convidou-te a juntares-te ao clube de leitura <strong>{group}</strong>.",
  "list.3.meta": "Clube de leitura · Convite",
  "list.3.joinedToast": "Juntaste-te ao clube de leitura {group}",
  "list.3.declinedToast": "Convite recusado",
  "list.4.text":
    "<strong>{name}</strong> mencionou-te no tópico do Fórum: “{quote}”",
  "list.4.meta": "Fórum · Menção",
  "list.5.text":
    "<strong>{title}</strong> já está disponível. Destaque de capa: {cover}",
  "list.5.meta": "Revista · junho de 2026",
  "list.6.text":
    "Lembrete: o grupo de leitura <strong>{group}</strong> reúne-se {when} às {time}, na Mouraria. {spots}",
  "list.6.meta": "Grupo de leitura · Lembrete",
  "list.6.spots_one": "Ainda há {count} vaga aberta.",
  "list.6.spots_other": "Ainda há {count} vagas abertas.",
  "list.7.text": "<strong>{name}</strong> aceitou o teu pedido de conexão.",
  "list.7.meta": "Conexão",
  "list.8.text":
    "Nova funcionalidade da plataforma: <strong>{feature}</strong> já suporta pacotes de serviços. Podes oferecer pacotes de várias sessões.",
  "list.8.meta": "Atualização da plataforma",
  "list.9.text":
    "O <strong>{event}</strong> a que foste tem uma conversa de continuação marcada para {date}.",
  "list.9.meta": "Evento · Continuação",
  "list.11.text_one":
    "O teu post no Fórum (“{postTitle}”) recebeu {count} resposta.",
  "list.11.text_other":
    "O teu post no Fórum (“{postTitle}”) recebeu {count} respostas.",
  "list.11.meta": "Fórum · Atividade",
  "list.12.text":
    "O <strong>{report}</strong> já foi publicado. As estatísticas de moderação e as contas já estão disponíveis.",
  "list.12.meta": "Governação · Relatório trimestral",
  "list.13.text":
    "<strong>{subprofileName}</strong> creditou-te em {itemTitle}.",
  "list.13.meta": "Crédito de persona",

  // Conversa de menções (MentionsPanel.tsx / mentions.data.tsx)
  "mentions.day.today": "Hoje",
  "mentions.day.yesterday": "Ontem",
  "mentions.day.thisWeek": "Esta semana",
  "mentions.tabs.all": "Todas",
  "mentions.tabs.unread": "Não lidas",
  "mentions.tabs.posts": "Em posts",
  "mentions.tabs.articles": "Em artigos",
  "mentions.tabs.events": "Em eventos",
  "mentions.unreadSummary_one": "{count} não lida",
  "mentions.unreadSummary_other": "{count} não lidas",
  "mentions.oldestFrom": "· a mais antiga de {when}",
  "mentions.ago.justNow": "agora mesmo",
  "mentions.ago.unknown": "há pouco",
  "mentions.allCaughtUp": "Tudo em dia",
  "mentions.markAllRead": "Marcar tudo como lido",
  "mentions.markAllReadToast": "Tudo marcado como lido",
  "mentions.empty.title": "Sem menções por aqui",
  "mentions.loadErrorBody":
    "Não conseguimos carregar as tuas menções. O que estiver à tua espera continua lá. Tenta outra vez daqui a pouco.",
  "mentions.empty.description":
    "Não há nada nesta vista por agora. Quando alguém te mencionar, aparece aqui. Não precisas de andar à procura.",
  // Live ainda não tem endpoint de caixa de menções — mostrado em vez de uma
  // lista vazia silenciosa, para ler como honestamente por terminar (MentionsPanel).
  "mentions.composer.placeholder": "Responder a {name}…",
  "mentions.row.read": "Lida",
  "mentions.row.going": "Vais",
  "mentions.row.rsvpGoingToast": "Vais · convite de {name}",
  "mentions.row.rsvpWithdrawnToast": "Presença retirada",
  "mentions.row.genericToast": "{label} · {name}",
  "mentions.row.unavailable": "O texto original já não está disponível.",
  "mentions.actions.reply": "Responder",
  "mentions.actions.openThread": "Abrir conversa",
  "mentions.actions.markRead": "Marcar como lida",
  "mentions.actions.openArticle": "Abrir artigo",
  "mentions.actions.rsvp": "Confirmar presença",
  "mentions.actions.openPost": "Abrir post",
  "mentions.where.prefix": "Em",
  "mentions.context.reply": "numa resposta",
  "mentions.context.articleComment": "num comentário a um artigo",
  "mentions.context.namedInvite": "num convite de {name}",
  "mentions.context.communityPost": "num post da comunidade {community}",
  "mentions.context.thread": "numa conversa",
  "mentions.context.gathering": "num evento",
  "mentions.context.eventInvite": "num convite para um evento",
  "mentions.context.communityReply": "numa resposta na comunidade {community}",
  // Caixa de menções em direto (GET /mentions) — grupo do dia + alternativas
  // quando a linha do backend não traz rótulo/autor resolvido (MentionsPanel).
  "mentions.day.earlier": "Mais antigas",
  "mentions.liveContext.community": "num post da comunidade",
  "mentions.liveContext.generic": "mencionou-te",
  "mentions.liveWhere.fallback": "a conversa",
  "mentions.liveWhere.gathering": "o evento",
  "mentions.liveActor.unknown": "Alguém",

  // Pré-visualização de notificação (NotificationDeepLinkPage.tsx / Cards.tsx)
  "deepLink.sentReply.you": "Tu",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // W0-NOTIF-B — PRD-47 - the personalised variant of the review-reply row. `review_replied` is now in PERSONALIZED_KINDS in notifications.adapters.ts (the set W0-NOTIF's note called NAMED_KINDS; PERSONALIZED_KINDS is its real name), so an actor-bearing row can read as a sentence with the replier's name in it instead of saying 'Someone replied' next to their face and profile link. It DEGRADES CORRECTLY WITH NO ACTOR and needs no extra key for that: NotificationItem only reaches `actor.textKey` inside its `if (dto.actor)` branch, so a moderator-written reply, a co-manager's reply, and a reply from a business owner whose public page does not name them all keep the generic type.review_replied.text, which already carries {subjectLabel}. The named string does NOT carry the business name, and cannot: NotificationItem passes {name} and nothing else into a textNamed string, the same constraint type.barter_proposal_received.textNamed hit. The reviewed thing is still one click away through sourceHref, which resolves 'listing' + listingSlug to the business page the reply is published on. COORDINATOR NOTE: if you want the business name back on a named row, the place for it is type.review_replied.meta (currently 'Reply to your review'), which formatNotification does interpolate {subjectLabel} into. That key belongs to W0-NOTIF's manifest, so it is deliberately not redefined here rather than clobbered. Nothing here says anything is emailed or on its way: QueerPulse sends no email.
  // W0-NOTIF: PRD-48. The two shared rows behind the intake primitive. `submission_decided` branches on payload.kind AND payload.outcome, laid out exactly like type.volunteer_application_decided.* (a key set per outcome plus a flat fallback), with one extra step because it has two discriminators: `<kind>.<outcome>` when both are known, `<kind>` when only the kind is, and flat when neither is. Every .meta is the kind's short label, and the reviewer's note travels on the row's own `reason` field: these intakes have no member-facing tracker page and QueerPulse sends NO email, so the bell is the only place the reviewer's reason can be read at all. `submissionSubjectToken` falls `{subjectLabel}` back to the per-kind phrase the sentence is written around. A declined outcome is written plainly, with no apology and no hint that it might yet change. No string here says anything is on its way, is being emailed, or will arrive in an inbox. `review_replied` has no textNamed key on purpose: `review_replied` is not in NAMED_KINDS in notifications.adapters.ts (a file this agent does not own), so the personalised variant would be dead copy until that one-line edit lands.
  "type.review_replied.textNamed":
    "<profile>{name}</profile> respondeu à tua avaliação.",
  "type.submission_decided.text": "Há novidades sobre algo que enviaste.",
  "type.submission_decided.meta": "Envio",
  "type.submission_decided.subjectFallback": "algo que enviaste",
  "type.submission_decided.partner_application.subjectFallback":
    "a tua organização",
  "type.submission_decided.partner_application.text":
    "Há uma decisão sobre a tua candidatura de parceria para {subjectLabel}.",
  "type.submission_decided.partner_application.meta": "Candidatura de parceria",
  "type.submission_decided.partner_application.accepted.text":
    "A tua candidatura de parceria para {subjectLabel} foi aceite.",
  "type.submission_decided.partner_application.accepted.meta":
    "Candidatura de parceria",
  "type.submission_decided.partner_application.declined.text":
    "A tua candidatura de parceria para {subjectLabel} não foi aceite.",
  "type.submission_decided.partner_application.declined.meta":
    "Candidatura de parceria",
  "type.submission_decided.partner_application.archived.text":
    "A tua candidatura de parceria para {subjectLabel} foi encerrada sem decisão.",
  "type.submission_decided.partner_application.archived.meta":
    "Candidatura de parceria",
  "type.submission_decided.barter_proposal.subjectFallback": "um anúncio",
  "type.submission_decided.barter_proposal.text":
    "Há uma resposta à tua proposta de troca em {subjectLabel}.",
  "type.submission_decided.barter_proposal.meta": "Proposta de troca",
  "type.submission_decided.barter_proposal.accepted.text":
    "A tua proposta de troca em {subjectLabel} foi aceite.",
  "type.submission_decided.barter_proposal.accepted.meta": "Proposta de troca",
  "type.submission_decided.barter_proposal.declined.text":
    "A tua proposta de troca em {subjectLabel} foi recusada.",
  "type.submission_decided.barter_proposal.declined.meta": "Proposta de troca",
  "type.submission_decided.barter_proposal.archived.text":
    "A tua proposta de troca em {subjectLabel} foi encerrada. Esse anúncio já não está aberto.",
  "type.submission_decided.barter_proposal.archived.meta": "Proposta de troca",
  "type.submission_decided.resource_suggestion.subjectFallback": "um recurso",
  "type.submission_decided.resource_suggestion.text":
    "Há uma decisão sobre a tua sugestão de {subjectLabel}.",
  "type.submission_decided.resource_suggestion.meta": "Sugestão de recurso",
  "type.submission_decided.resource_suggestion.accepted.text":
    "A tua sugestão de {subjectLabel} já está no diretório de recursos.",
  "type.submission_decided.resource_suggestion.accepted.meta":
    "Sugestão de recurso",
  "type.submission_decided.resource_suggestion.declined.text":
    "A tua sugestão de {subjectLabel} não foi adicionada ao diretório.",
  "type.submission_decided.resource_suggestion.declined.meta":
    "Sugestão de recurso",
  "type.submission_decided.resource_suggestion.archived.text":
    "A tua sugestão de {subjectLabel} foi encerrada sem decisão.",
  "type.submission_decided.resource_suggestion.archived.meta":
    "Sugestão de recurso",
  "type.review_replied.text":
    "Alguém respondeu à tua avaliação de {subjectLabel}.",
  "type.review_replied.meta": "Resposta à tua avaliação",
  "type.review_replied.subjectFallback": "algo que avaliaste",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // W0-NOTIF-B — PRD-47 - the personalised variant of the review-reply row. `review_replied` is now in PERSONALIZED_KINDS in notifications.adapters.ts (the set W0-NOTIF's note called NAMED_KINDS; PERSONALIZED_KINDS is its real name), so an actor-bearing row can read as a sentence with the replier's name in it instead of saying 'Someone replied' next to their face and profile link. It DEGRADES CORRECTLY WITH NO ACTOR and needs no extra key for that: NotificationItem only reaches `actor.textKey` inside its `if (dto.actor)` branch, so a moderator-written reply, a co-manager's reply, and a reply from a business owner whose public page does not name them all keep the generic type.review_replied.text, which already carries {subjectLabel}. The named string does NOT carry the business name, and cannot: NotificationItem passes {name} and nothing else into a textNamed string, the same constraint type.barter_proposal_received.textNamed hit. The reviewed thing is still one click away through sourceHref, which resolves 'listing' + listingSlug to the business page the reply is published on. COORDINATOR NOTE: if you want the business name back on a named row, the place for it is type.review_replied.meta (currently 'Reply to your review'), which formatNotification does interpolate {subjectLabel} into. That key belongs to W0-NOTIF's manifest, so it is deliberately not redefined here rather than clobbered. Nothing here says anything is emailed or on its way: QueerPulse sends no email.
  // W0-NOTIF: PRD-48. The two shared rows behind the intake primitive. `submission_decided` branches on payload.kind AND payload.outcome, laid out exactly like type.volunteer_application_decided.* (a key set per outcome plus a flat fallback), with one extra step because it has two discriminators: `<kind>.<outcome>` when both are known, `<kind>` when only the kind is, and flat when neither is. Every .meta is the kind's short label, and the reviewer's note travels on the row's own `reason` field: these intakes have no member-facing tracker page and QueerPulse sends NO email, so the bell is the only place the reviewer's reason can be read at all. `submissionSubjectToken` falls `{subjectLabel}` back to the per-kind phrase the sentence is written around. A declined outcome is written plainly, with no apology and no hint that it might yet change. No string here says anything is on its way, is being emailed, or will arrive in an inbox. `review_replied` has no textNamed key on purpose: `review_replied` is not in NAMED_KINDS in notifications.adapters.ts (a file this agent does not own), so the personalised variant would be dead copy until that one-line edit lands.

  // ── Espaços escritos pela equipa: ofertas de propriedade e cogestão ───────
  // Quatro linhas da mesma funcionalidade. `listing_co_manager_invite` vai
  // para quem é convidado; `_accepted` e `_declined` voltam para quem
  // convidou; `listing_owner_offer` vai para o membro em cujo nome a equipa
  // pôs um espaço. As quatro interpolam {name} e {listingName}, e as quatro
  // partilham os dois valores de recurso abaixo (ver `listingNameToken` e
  // `listingActorNameToken` em formatNotification.ts), para que uma linha sem
  // pessoa ou sem negócio se leia na mesma como uma frase inteira e nunca
  // mostre um token entre chavetas. Nenhuma delas leva a resposta: a oferta é
  // aceite, e o compromisso afirmativo assinado, no painel de espaços do
  // próprio membro. Nada aqui diz que algo foi enviado por email ou está a
  // caminho: a QueerPulse não envia email.
  "type.listing_co_manager_invite.text":
    "{name} convidou-te para ajudar a gerir {listingName}.",
  "type.listing_co_manager_invite.meta": "Convite de cogestão",
  "type.listing_co_manager_invite_accepted.text":
    "{name} aceitou o teu convite para cogerir {listingName}.",
  "type.listing_co_manager_invite_accepted.meta": "Convite de cogestão aceite",
  "type.listing_co_manager_invite_declined.text":
    "{name} recusou o teu convite para cogerir {listingName}.",
  "type.listing_co_manager_invite_declined.meta":
    "Convite de cogestão recusado",
  "type.listing_owner_offer.text":
    "{name} ofereceu-te a propriedade de {listingName}.",
  "type.listing_owner_offer.meta": "Oferta de propriedade",
  "type.listing_co_manager_invite.listingNameFallback": "este espaço",
  "type.listing_co_manager_invite.nameFallback": "Alguém",
  // As mesmas quatro frases com a pessoa como ligação ao perfil, usadas
  // sempre que a linha resolve quem agiu (`PERSONALIZED_KINDS` em
  // notifications.adapters).
  "type.listing_co_manager_invite.textNamed":
    "<profile>{name}</profile> convidou-te para ajudar a gerir {listingName}.",
  "type.listing_co_manager_invite_accepted.textNamed":
    "<profile>{name}</profile> aceitou o teu convite para cogerir {listingName}.",
  "type.listing_co_manager_invite_declined.textNamed":
    "<profile>{name}</profile> recusou o teu convite para cogerir {listingName}.",
  "type.listing_owner_offer.textNamed":
    "<profile>{name}</profile> ofereceu-te a propriedade de {listingName}.",

  // Go together.
  "type.go_together_group_ready.meta": "Grupo do Vamos juntes",
  "type.go_together_group_ready.text":
    "O teu grupo para {eventTitle} está pronto",
  "type.go_together_meet_again.meta": "Feedback do Vamos juntes",
  "type.go_together_meet_again.text":
    "Queres voltar a encontrar o teu grupo de {eventTitle}?",
  "type.go_together_member_left.meta": "Grupo do Vamos juntes",
  "type.go_together_member_left.text":
    "Alguém saiu do teu grupo para {eventTitle}",
  "type.go_together_mutual.meta": "Nova conexão",
  "type.go_together_mutual.text":
    "Tu e outra pessoa do grupo de {eventTitle} querem voltar a encontrar-se",
  "type.go_together_mutual.textNamed":
    "Tu e <profile>{name}</profile> querem voltar a encontrar-se",
  "type.go_together_pair_invite.meta": "Convite para ir juntes",
  "type.go_together_pair_invite.text":
    "Alguém quer ir juntes contigo a {eventTitle}",
  "type.go_together_pair_invite.textNamed":
    "<profile>{name}</profile> quer ir juntes contigo a {eventTitle}",
  "type.go_together_pair_invite.textNamedEarlier":
    "<profile>{name}</profile> convidou-te há algum tempo para irem juntes a {eventTitle}",
  "type.go_together_pair_invite.textEarlier":
    "Alguém te convidou há algum tempo para irem juntes a {eventTitle}",
  "type.go_together_unmatched.meta": "Atualização do Vamos juntes",
  "type.go_together_unmatched.text":
    "Ainda não encontrámos um grupo para {eventTitle}. Vamos continuar a procurar",
  "type.go_together_unmatched.textFinal":
    "Não foi possível juntar-te a um grupo para {eventTitle}",
  "type.go_together_unmatched.textHostOff":
    "Quem organiza desligou o Vamos juntes para {eventTitle}",
  "type.forum_co_author_credit.text":
    "O teu nome está na coautoria de “{threadTitle}”.",
  "type.forum_co_author_credit.textNamed":
    "<profile>{name}</profile> pôs o teu nome na coautoria de “{threadTitle}”.",
  "type.forum_co_author_credit.meta": "Coautoria",
  "type.forum_co_author_credit.threadTitleFallback": "um tópico",

  // Comunidades convidadas (2026-10-08). O convite chega a quem gere a
  // comunidade convidada; a resposta chega à organização do convívio, com uma
  // frase por decisão (`collabResponseKey`).
  "type.event_community_invite.text":
    "{communityName} tem um convite para organizar um evento em conjunto.",
  "type.event_community_invite.textNamed":
    "<profile>{name}</profile> convidou {communityName} para organizar {eventTitle} em conjunto.",
  "type.event_community_invite.meta": "Convite para colaborar",
  "type.event_community_invite_response.text":
    "{communityName} respondeu ao teu convite para colaborar.",
  "type.event_community_invite_response.textNamed":
    "<profile>{name}</profile> respondeu, por {communityName}, ao teu convite para colaborar.",
  "type.event_community_invite_response.meta": "Colaboração",
  "type.event_community_invite_response.accepted.text":
    "{communityName} aceitou o teu convite para colaborar em {eventTitle}.",
  "type.event_community_invite_response.accepted.textNamed":
    "<profile>{name}</profile> aceitou, por {communityName}, o teu convite para colaborar.",
  "type.event_community_invite_response.accepted.meta": "Colaboração aceite",
  "type.event_community_invite_response.declined.text":
    "{communityName} recusou o teu convite para colaborar em {eventTitle}.",
  "type.event_community_invite_response.declined.textNamed":
    "<profile>{name}</profile> recusou, por {communityName}, o teu convite para colaborar.",
  "type.event_community_invite_response.declined.meta": "Colaboração recusada",
  // Studio v2: ver a nota no bloco EN. Nomeia só a persona.
  "type.studio_release_published.text":
    "{subprofileName} lançou {releaseTitle}.",
  "type.studio_release_published.text_one":
    "{subprofileName} lançou {releaseTitle}.",
  "type.studio_release_published.text_other":
    "{subprofileName} lançou {count} novos lançamentos.",
  "type.studio_release_published.meta": "Artista que segues",
  "type.studio_release_published.subprofileNameFallback": "Alguém que segues",
  "type.studio_release_published.releaseTitleFallback": "um lançamento novo",
  // Studio, tipos de artista: ver a nota no bloco EN.
  "type.studio_episode_published.text":
    "{subprofileName} publicou {trackTitle} em {releaseTitle}.",
  "type.studio_episode_published.text_one":
    "{subprofileName} publicou {trackTitle} em {releaseTitle}.",
  "type.studio_episode_published.text_other":
    "{subprofileName} publicou {count} episódios novos de {releaseTitle}.",
  "type.studio_episode_published.textSameName":
    "{subprofileName} publicou {trackTitle}.",
  "type.studio_episode_published.textSameName_one":
    "{subprofileName} publicou {trackTitle}.",
  "type.studio_episode_published.textSameName_other":
    "{subprofileName} publicou {count} episódios novos.",
  "type.studio_episode_published.meta": "Podcast que segues",
  "type.studio_episode_published.subprofileNameFallback": "Alguém que segues",
  "type.studio_episode_published.releaseTitleFallback": "um podcast que segues",
  "type.studio_episode_published.trackTitleFallback": "um episódio novo",
  // Studio v3: ver a nota no bloco EN.
  "type.persona_post.text": "{subprofileName} publicou uma novidade: {excerpt}",
  "type.persona_post.text_one":
    "{subprofileName} publicou uma novidade: {excerpt}",
  "type.persona_post.text_other":
    "{subprofileName} publicou {count} novidades.",
  "type.persona_post.meta": "Persona que segues",
  "type.persona_post.subprofileNameFallback": "Alguém que segues",
  "type.persona_post.excerptFallback": "abre para leres o resto",
  "actions.readUpdate": "Ler a novidade",
  // Studio, páginas abertas: ver a nota no bloco EN. Sem autor.
  "type.studio_release_taken_down.text":
    "{releaseTitle} foi retirado depois de uma denúncia.",
  "type.studio_release_taken_down.meta": "Lançamento no Studio",
  "type.studio_release_taken_down.releaseTitleFallback":
    "Um dos teus lançamentos",
  "type.studio_release_dispute_decided.text":
    "A nossa equipa decidiu sobre a tua contestação de {releaseTitle}.",
  "type.studio_release_dispute_decided.meta": "Contestação no Studio",
  "type.studio_release_dispute_decided.releaseTitleFallback":
    "o teu lançamento",
  // Studio safety: copyright claims and the marks our team puts on a track.
  // In-app only, no push copy.
  "type.studio_copyright_claim_accepted.text":
    "{trackTitle} está offline enquanto a nossa equipa analisa uma reivindicação de direitos de autor.",
  "type.studio_copyright_claim_accepted.meta": "Reivindicação no Studio",
  "type.studio_copyright_claim_accepted.trackTitleFallback":
    "Uma das tuas faixas",
  "type.studio_copyright_claim_declined.text":
    "A nossa equipa recusou a tua reivindicação relativa a {trackTitle}.",
  "type.studio_copyright_claim_declined.meta": "Reivindicação no Studio",
  "type.studio_copyright_claim_declined.trackTitleFallback":
    "uma faixa do Studio",
  "type.studio_copyright_claim_countered.text":
    "A pessoa artista enviou uma contranotificação à tua reivindicação relativa a {trackTitle}.",
  "type.studio_copyright_claim_countered.meta": "Reivindicação no Studio",
  "type.studio_copyright_claim_countered.trackTitleFallback":
    "uma faixa do Studio",
  "type.studio_copyright_claim_decided.text":
    "A nossa equipa decidiu a reivindicação relativa a {trackTitle}.",
  "type.studio_copyright_claim_decided.meta": "Reivindicação no Studio",
  "type.studio_copyright_claim_decided.trackTitleFallback":
    "uma faixa do Studio",
  "type.studio_copyright_claim_decided.owner.upheld.text":
    "A nossa equipa manteve a reivindicação relativa a {trackTitle}.",
  "type.studio_copyright_claim_decided.owner.upheld.meta":
    "Reivindicação no Studio",
  "type.studio_copyright_claim_decided.owner.rejected.text":
    "A nossa equipa rejeitou a reivindicação relativa a {trackTitle}. Voltou a estar online.",
  "type.studio_copyright_claim_decided.owner.rejected.meta":
    "Reivindicação no Studio",
  "type.studio_copyright_claim_decided.claimant.upheld.text":
    "A nossa equipa manteve a tua reivindicação relativa a {trackTitle}.",
  "type.studio_copyright_claim_decided.claimant.upheld.meta":
    "Reivindicação no Studio",
  "type.studio_copyright_claim_decided.claimant.rejected.text":
    "A nossa equipa rejeitou a tua reivindicação relativa a {trackTitle}.",
  "type.studio_copyright_claim_decided.claimant.rejected.meta":
    "Reivindicação no Studio",
  "type.studio_copyright_claim_withdrawn.text":
    "A reivindicação relativa a {trackTitle} foi retirada.",
  "type.studio_copyright_claim_withdrawn.meta": "Reivindicação no Studio",
  "type.studio_copyright_claim_withdrawn.trackTitleFallback": "a tua faixa",
  "type.studio_track_marked.text": "A nossa equipa atualizou {trackTitle}.",
  "type.studio_track_marked.meta": "Faixa do Studio",
  "type.studio_track_marked.trackTitleFallback": "a tua faixa",
  "type.studio_track_marked.explicit.text":
    "A nossa equipa marcou {trackTitle} como explícita.",
  "type.studio_track_marked.explicit.meta": "Faixa do Studio",
  "type.studio_track_marked.content_warning.text":
    "A nossa equipa adicionou um aviso de conteúdo a {trackTitle}.",
  "type.studio_track_marked.content_warning.meta": "Faixa do Studio",
  "actions.listenNow": "Ouvir agora",
  // Descoberta no Studio: créditos de personas. Ver a nota no bloco EN.
  "type.studio_credit_requested.text":
    "{requestingPersonaName} creditou {creditedPersonaName} como {role} em {trackTitle}.",
  "type.studio_credit_requested.text_one":
    "{requestingPersonaName} creditou {creditedPersonaName} como {role} em {trackTitle}.",
  "type.studio_credit_requested.text_other":
    "{creditedPersonaName} tem {count} pedidos de crédito novos.",
  "type.studio_credit_requested.meta": "Pedido de crédito",
  "type.studio_credit_requested.requestingPersonaNameFallback": "Uma persona",
  "type.studio_credit_requested.creditedPersonaNameFallback": "a tua persona",
  "type.studio_credit_requested.trackTitleFallback": "uma faixa",
  "type.studio_credit_requested.roleFallback": "colaboração",
  "type.studio_credit_accepted.text":
    "{creditedPersonaName} aceitou o crédito como {role} em {trackTitle}.",
  "type.studio_credit_accepted.meta": "Crédito aceite",
  "type.studio_credit_accepted.creditedPersonaNameFallback": "Uma persona",
  "type.studio_credit_accepted.trackTitleFallback": "a tua faixa",
  "type.studio_credit_accepted.roleFallback": "colaboração",
  // Studio landing v2 (2026-10-28)
  "type.studio_access_granted.text":
    "O Studio já está aberto para ti. Vem ouvir.",
  "type.studio_access_granted.meta": "Acesso ao Studio",
  "type.studio_landing_preview_requested.text":
    "A nossa equipa gostava de tocar {trackTitle} de {personaName} na página do Studio.",
  "type.studio_landing_preview_requested.text_one":
    "A nossa equipa gostava de tocar {trackTitle} de {personaName} na página do Studio.",
  "type.studio_landing_preview_requested.text_other":
    "A nossa equipa gostava de tocar {count} faixas de {personaName} na página do Studio.",
  "type.studio_landing_preview_requested.meta": "Pedido da página do Studio",
  "type.studio_landing_preview_requested.personaNameFallback":
    "uma persona tua",
  "type.studio_landing_preview_requested.trackTitleFallback": "uma faixa",
  "type.studio_landing_preview_live.text":
    "{trackTitle} de {mainPersonaName} está aprovada para a página do Studio.",
  "type.studio_landing_preview_live.text_one":
    "{trackTitle} de {mainPersonaName} está aprovada para a página do Studio.",
  "type.studio_landing_preview_live.text_other":
    "{count} faixas tuas estão aprovadas para a página do Studio.",
  "type.studio_landing_preview_live.meta": "Aprovação para a página do Studio",
  "type.studio_landing_preview_live.mainPersonaNameFallback": "uma persona",
  "type.studio_landing_preview_live.trackTitleFallback": "Uma faixa",
  // Studio purchases
  "type.studio_purchase_claimed.text":
    "Alguém diz que pagou {itemTitle} a {artistName}. Verifica e confirma.",
  "type.studio_purchase_claimed.text_one":
    "Alguém diz que pagou {itemTitle} a {artistName}. Verifica e confirma.",
  "type.studio_purchase_claimed.text_other":
    "Tens {count} pagamentos por confirmar de {artistName}.",
  "type.studio_purchase_claimed.meta": "Pagamento por confirmar",
  "type.studio_purchase_claimed.artistNameFallback":
    "uma das tuas páginas de artista",
  "type.studio_purchase_claimed.itemTitleFallback": "a tua música",
  "type.studio_purchase_confirmed.text":
    "{artistName} confirmou o teu pagamento por {itemTitle}. Já podes transferir.",
  "type.studio_purchase_confirmed.meta": "Compra confirmada",
  "type.studio_purchase_confirmed.artistNameFallback": "Uma pessoa artista",
  "type.studio_purchase_confirmed.itemTitleFallback": "esta música",
  "type.studio_purchase_declined.text":
    "{artistName} recusou o teu pagamento por {itemTitle}: {reason}.",
  "type.studio_purchase_declined.meta": "Compra recusada",
  "type.studio_purchase_declined.artistNameFallback": "Uma pessoa artista",
  "type.studio_purchase_declined.itemTitleFallback": "esta música",
  "type.studio_purchase_declined.reasonFallback":
    "vê o motivo nas tuas compras",
  "type.studio_purchase_expired.text":
    "O teu pedido por {itemTitle} de {artistName} expirou ao fim de 30 dias sem resposta.",
  "type.studio_purchase_expired.meta": "Compra expirada",
  "type.studio_purchase_expired.artistNameFallback": "uma pessoa artista",
  "type.studio_purchase_expired.itemTitleFallback": "esta música",
  "purchaseDeclineReason.payment_not_found": "o pagamento não foi encontrado",
  "purchaseDeclineReason.amount_different": "o valor era diferente",
  "purchaseDeclineReason.other": "outro motivo",
  "actions.openPurchases": "Abrir as tuas compras",
  "actions.reviewPayments": "Ver pagamentos",
  "studioCreditRole.featured": "Participação",
  "studioCreditRole.producer": "Produção",
  "studioCreditRole.coWriter": "Coautoria",
  "studioCreditRole.mixing": "Mistura",
  "studioCreditRole.mastering": "Masterização",
  "studioCreditRole.remix": "Remistura",
  "studioCreditRole.coverArt": "Capa",
  "studioCreditRole.other": "Outro papel",
  "actions.reviewCredit": "Ver crédito",
  "actions.answerLandingPreview": "Responder ao pedido",
  "actions.openStudio": "Abrir o Studio",
  // Playlists colaborativas do Studio. A pessoa que age é a outra parte: quem
  // criou a playlist num convite ou numa escolha, quem foi convidade numa
  // resposta. `{name}` vem dessa pessoa; `{playlistName}` e `{personaName}` do
  // payload.
  "type.studio_playlist_editor_invite.text":
    "Foste convidade para editar a playlist {playlistName}.",
  "type.studio_playlist_editor_invite.textNamed":
    "<profile>{name}</profile> convidou-te para editar a playlist {playlistName}.",
  "type.studio_playlist_editor_invite.meta": "Convite para playlist",
  "type.studio_playlist_editor_invite.playlistNameFallback": "uma playlist",
  "type.studio_playlist_editor_invite_accepted.text":
    "Alguém aceitou o teu convite para editar {playlistName}.",
  "type.studio_playlist_editor_invite_accepted.textNamed":
    "<profile>{name}</profile> aceitou o teu convite para editar {playlistName}.",
  "type.studio_playlist_editor_invite_accepted.meta":
    "Convite para playlist aceite",
  "type.studio_playlist_editor_invite_accepted.playlistNameFallback":
    "a tua playlist",
  "type.studio_playlist_editor_invite_declined.text":
    "Alguém recusou o teu convite para editar {playlistName}.",
  "type.studio_playlist_editor_invite_declined.textNamed":
    "<profile>{name}</profile> recusou o teu convite para editar {playlistName}.",
  "type.studio_playlist_editor_invite_declined.meta":
    "Convite para playlist recusado",
  "type.studio_playlist_editor_invite_declined.playlistNameFallback":
    "a tua playlist",
  "type.studio_playlist_editor_added.text":
    "Agora podes editar {playlistName}, uma playlist de {personaName}.",
  "type.studio_playlist_editor_added.textNamed":
    "<profile>{name}</profile> deu-te acesso para editar {playlistName}, de {personaName}.",
  "type.studio_playlist_editor_added.meta": "Edição de playlist",
  "type.studio_playlist_editor_added.playlistNameFallback": "uma playlist",
  "type.studio_playlist_editor_added.personaNameFallback": "a tua persona",

  // ── Meet the team (2026-10-19) ──
  "type.listing_team_invite.text":
    "{listingName} convidou {personaName} para a equipa.",
  "type.listing_team_invite.meta": "Convite para a equipa",
  "type.listing_team_invite.listingNameFallback": "Um negócio",
  "type.listing_team_invite.personaNameFallback": "a tua persona",
  "type.listing_team_request.text":
    "{personaName} pediu para entrar na equipa de {listingName}.",
  "type.listing_team_request.meta": "Pedido para a equipa",
  "type.listing_team_request.personaNameFallback": "Uma persona",
  "type.listing_team_request.listingNameFallback": "o teu negócio",
  "type.listing_team_accepted.text":
    "{personaName} já faz parte da equipa de {listingName}.",
  "type.listing_team_accepted.meta": "Na equipa",
  "type.listing_team_accepted.personaNameFallback": "Uma persona",
  "type.listing_team_accepted.listingNameFallback": "um negócio",
  "type.listing_team_member_invite.text":
    "{listingName} convidou-te para a equipa.",
  "type.listing_team_member_invite.meta": "Convite de equipa para ti",
  "type.listing_team_member_invite.listingNameFallback": "Um negócio",
  "type.listing_team_member_accepted.text":
    "{memberName} aceitou o convite para a equipa de {listingName}.",
  "type.listing_team_member_accepted.meta": "Convite aceite",
  "type.listing_team_member_accepted.memberNameFallback": "Um membro",
  "type.listing_team_member_accepted.listingNameFallback": "o teu negócio",
  "type.lead_assigned.text": "Ficaste responsável por um contacto.",
  "type.lead_assigned.textNamed":
    "<profile>{name}</profile> pôs-te como responsável por um contacto.",
  "type.lead_assigned.meta": "Contactos",
  "type.cultural_task_assigned.text":
    "Foi-te atribuída uma tarefa: {taskTitle}.",
  "type.cultural_task_assigned.textNamed":
    "<profile>{name}</profile> atribuiu-te uma tarefa: {taskTitle}.",
  "type.cultural_task_assigned.meta": "Produção cultural",
  "type.cultural_task_assigned.taskTitleFallback": "abre-a para veres o título",
  "type.cultural_task_batch_assigned.text":
    "Foram-te atribuídas as tarefas do guia {guideTitle}.",
  "type.cultural_task_batch_assigned.textNamed":
    "<profile>{name}</profile> atribuiu-te as tarefas do guia {guideTitle}.",
  "type.cultural_task_batch_assigned.meta": "Produção cultural",
  "type.cultural_task_batch_assigned.guideTitleFallback": "do evento",
  "actions.reviewTeamInvite": "Ver convite",
  "actions.reviewTeamRequest": "Ver pedido",
  "type.community_ownership_offered.text":
    "{name} ofereceu-te a gestão de {communityName}. Abre para aceitar ou recusar.",
  "type.community_ownership_offered.meta": "Oferta de gestão",
  "type.community_ownership_offered.communityNameFallback":
    "uma comunidade de que fazes parte",
  "type.community_ownership_offer_declined.text":
    "{name} recusou a tua oferta de {communityName}. Continuas a ser a pessoa responsável.",
  "type.community_ownership_offer_declined.meta": "Oferta de gestão",
  "type.community_ownership_offer_declined.communityNameFallback":
    "a tua comunidade",
  "type.community_ownership_offered.textNamed":
    "<profile>{name}</profile> ofereceu-te a gestão de {communityName}. Abre para aceitar ou recusar.",
  "type.community_ownership_offered.nameFallback": "A pessoa responsável",
  "type.community_ownership_offer_declined.textNamed":
    "<profile>{name}</profile> recusou a tua oferta de {communityName}. Continuas a ser a pessoa responsável.",
  "type.community_ownership_offer_declined.nameFallback":
    "A pessoa a quem a ofereceste",
  // Book club variants (communityKindCopy.ts picks these on a book club)
  "bookClub.type.mention.community.text":
    "O teu clube de leitura c/{entityRef} foi mencionado numa discussão.",
  "bookClub.type.mention.community.textNamed":
    "<profile>{name}</profile> mencionou o teu clube de leitura c/{entityRef}.",
  "bookClub.type.mention.community.meta": "Menção de clube de leitura",
  "bookClub.type.join_request_received.text":
    "Alguém pediu para entrar no teu clube de leitura.",
  "bookClub.type.join_request_received.textNamed":
    "<profile>{name}</profile> pediu para entrar no teu clube de leitura.",
  "bookClub.type.community_report_filed.meta":
    "Denúncia no teu clube de leitura",
  "bookClub.type.community_banned.permanent.meta":
    "Remoção de um clube de leitura",
  "bookClub.type.community_banned.permanent.rule.meta":
    "Remoção de um clube de leitura",
  "bookClub.type.community_banned.timed.meta": "Pausa num clube de leitura",
  "bookClub.type.community_banned.timed.rule.meta":
    "Pausa num clube de leitura",
  "bookClub.type.card_expiring.text":
    "O teu cartão de sócie caduca em breve. É o clube de leitura que emite o novo.",
  "bookClub.type.card_expiring.text_one":
    "O teu cartão de {communityName} caduca dentro de {daysRemaining} dia. É o clube de leitura que emite o novo.",
  "bookClub.type.card_expiring.text_other":
    "O teu cartão de {communityName} caduca dentro de {daysRemaining} dias. É o clube de leitura que emite o novo.",
  "bookClub.type.community_invite_received.meta": "Convite de clube de leitura",
  "bookClub.type.community_badge_earned.meta": "Crachá do clube de leitura",
  "bookClub.type.community_badge_earned.communityFallback":
    "o teu clube de leitura",
  "bookClub.type.community_gift_received.meta": "Presente do clube de leitura",
  "bookClub.type.community_gift_received.communityFallback":
    "o teu clube de leitura",
  "bookClub.type.community_new_post.text":
    "Nova publicação no clube de leitura {communityName}.",
  "bookClub.type.community_new_post.meta": "Publicação no clube de leitura",
  "bookClub.type.community_new_post.communityNameFallback": "onde estás",
  "bookClub.type.community_announcement.text":
    "Novo aviso no clube de leitura {communityName}.",
  "bookClub.type.community_announcement.communityNameFallback": "onde estás",
  "bookClub.type.community_resource_added.text":
    "Foi adicionado um recurso novo ao clube de leitura {communityName}: {title}.",
  "bookClub.type.community_resource_added.communityNameFallback": "onde estás",
  "bookClub.type.community_resource_added.untitled.text":
    "Foi adicionado um recurso novo ao clube de leitura {communityName}.",
  "bookClub.type.community_member_removed.meta":
    "Remoção de um clube de leitura",
  "bookClub.type.community_member_removed.communityNameFallback":
    "um clube de leitura",
  "bookClub.type.community_archived.text":
    "O clube de leitura {communityName} foi arquivado.",
  "bookClub.type.community_archived.meta": "Clube de leitura arquivado",
  "bookClub.type.community_archived.communityNameFallback": "onde estás",
  "bookClub.type.community_frozen.text":
    "O clube de leitura {communityName} foi congelado.",
  "bookClub.type.community_frozen.meta": "Clube de leitura congelado",
  "bookClub.type.community_frozen.communityNameFallback": "que geres",
  "bookClub.type.community_unfrozen.text":
    "O clube de leitura {communityName} já não está congelado.",
  "bookClub.type.community_unfrozen.meta": "Clube de leitura descongelado",
  "bookClub.type.community_unfrozen.communityNameFallback": "que geres",
  "bookClub.type.community_role_changed.text":
    "O teu papel no clube de leitura {communityName} mudou.",
  "bookClub.type.community_role_changed.meta": "Papel no clube de leitura",
  "bookClub.type.community_role_changed.owner.text":
    "Passaste a ser responsável pelo clube de leitura {communityName}.",
  "bookClub.type.community_role_changed.owner.meta":
    "Papel no clube de leitura",
  "bookClub.type.community_role_changed.co_owner.text":
    "Passaste a ser cotitular do clube de leitura {communityName}.",
  "bookClub.type.community_role_changed.co_owner.meta":
    "Papel no clube de leitura",
  "bookClub.type.community_role_changed.mod.text":
    "Passaste a fazer parte da moderação do clube de leitura {communityName}.",
  "bookClub.type.community_role_changed.mod.meta": "Papel no clube de leitura",
  "bookClub.type.community_role_changed.member.text":
    "Já não tens um papel de gestão no clube de leitura {communityName}.",
  "bookClub.type.community_role_changed.member.meta":
    "Papel no clube de leitura",
  "bookClub.type.community_role_changed.communityNameFallback": "onde estás",
  "bookClub.type.community_ownership_transferred.text":
    "A responsabilidade pelo clube de leitura {communityName} mudou de mãos.",
  "bookClub.type.community_ownership_transferred.meta":
    "Responsável pelo clube de leitura",
  "bookClub.type.community_ownership_transferred.communityNameFallback":
    "de que fazes parte",
  "bookClub.type.community_ownership_transferred.you.text":
    "A responsabilidade pelo clube de leitura {communityName} passou para ti.",
  "bookClub.type.community_ownership_transferred.you.meta":
    "Responsável pelo clube de leitura",
  "bookClub.type.community_ownership_offered.communityNameFallback":
    "um clube de leitura de que fazes parte",
  "bookClub.type.community_ownership_offer_declined.communityNameFallback":
    "o teu clube de leitura",
  // Cinema v1: notifications
  "type.cinema_access_granted.text":
    "O Cinema já está aberto para ti. Vem ver.",
  "type.cinema_access_granted.meta": "Acesso ao Cinema",
  "type.cinema_submission_decided.text":
    "A nossa equipa já decidiu sobre a tua candidatura ao Cinema.",
  "type.cinema_submission_decided.meta": "Candidatura ao Cinema",
  "type.cinema_submission_decided.filmTitleFallback": "o teu filme",
  "type.cinema_submission_decided.accepted.text":
    "A nossa equipa aceitou {filmTitle} para o Cinema. A nota da equipa está à tua espera.",
  "type.cinema_submission_decided.accepted.meta": "Candidatura ao Cinema",
  "type.cinema_submission_decided.declined.text":
    "A nossa equipa já decidiu sobre {filmTitle}. A nota da equipa está à tua espera.",
  "type.cinema_submission_decided.declined.meta": "Candidatura ao Cinema",
  "type.cinema_credited.text":
    "{personaName} está nos créditos de {filmTitle}: {role}.",
  "type.cinema_credited.meta": "Crédito no Cinema",
  "type.cinema_credited.personaNameFallback": "A tua persona",
  "type.cinema_credited.filmTitleFallback": "um filme",
  "type.volunteer_team_invite.text":
    "Foste convidade para uma equipa de voluntariado.",
  "type.volunteer_team_invite.textNamed":
    "<profile>{name}</profile> convidou-te para a equipa de voluntariado.",
  "type.volunteer_team_invite.meta": "Convite para equipa",
  "type.volunteer_team_accepted.text":
    "Alguém entrou na tua equipa de voluntariado.",
  "type.volunteer_team_accepted.textNamed":
    "<profile>{name}</profile> entrou na tua equipa de voluntariado.",
  "type.volunteer_team_accepted.meta": "Equipa de voluntariado",
  "type.volunteer_team_declined.text":
    "Alguém recusou o teu convite para a equipa de voluntariado.",
  "type.volunteer_team_declined.textNamed":
    "<profile>{name}</profile> recusou o teu convite para a equipa de voluntariado.",
  "type.volunteer_team_declined.meta": "Equipa de voluntariado",
  "type.volunteer_team_left.text": "Alguém saiu da tua equipa de voluntariado.",
  "type.volunteer_team_left.textNamed":
    "<profile>{name}</profile> saiu da tua equipa de voluntariado.",
  "type.volunteer_team_left.meta": "Equipa de voluntariado",
  "cinemaCreditRole.director": "Realização",
  "cinemaCreditRole.coDirector": "Corealização",
  "cinemaCreditRole.writer": "Argumento",
  "cinemaCreditRole.producer": "Produção",
  "cinemaCreditRole.cinematographer": "Direção de fotografia",
  "cinemaCreditRole.editor": "Montagem",
  "cinemaCreditRole.composer": "Música",
  "cinemaCreditRole.cast": "Elenco",
  "cinemaCreditRole.other": "Colaboração",
  "actions.openCinema": "Abrir o Cinema",
  "actions.readCinemaDecision": "Ler a decisão",
  "actions.reviewCinemaCredit": "Ver o teu crédito",
};
