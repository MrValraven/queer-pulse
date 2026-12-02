import type { Catalog } from "../../types";

/**
 * Autenticação — pt-PT ("palavra-passe", não "senha"; tu, não você; formas
 * neutras em -e — "bem-vinde", "convidade", "obrigade" — quando a cópia se
 * dirige diretamente à pessoa e uma reformulação neutra ficaria forçada).
 */
export const auth: Catalog = {
  // ── Chrome partilhado ──
  "common.backToProfile": "Voltar ao perfil",
  "common.copied": "Copiado",
  "common.copy": "Copiar",
  /** PRD-306. O caminho para `/auth/invite-code` a partir de todas as páginas
   *  onde pode cair quem tem só o código. */
  "common.haveAnInviteCode": "Tens um código de convite? Usa-o aqui",
  "common.notAMemberYet": "Ainda não fazes parte?",
  "common.optionalSuffix": "(opcional)",

  // ── Entrar ──
  "signIn.title": "Bem-vinde a <em>casa</em>",
  "signIn.lede":
    "Volta para junto das tuas pessoas e vamos descobrir o que é possível, em conjunto.",
  "signIn.newHere": "Primeira vez no QueerPulse?",
  "signIn.trust":
    "Cada pessoa entra com um voto de confiança. O teu feed, mensagens e comunidades ficam entre membros.",
  "signIn.artCaption": "Uma rede queer, <em>enraizada em Lisboa.</em>",
  "signIn.connecting": "A ligar…",
  "signIn.googleCta": "Continuar com o Google",
  "signIn.notice.inviteRequired.title": "Entra com alguém que conheças",
  "signIn.notice.inviteRequired.body":
    "Quem já é membro traz pessoas novas. Pede um convite a alguém que conheças, ou pede-nos um e tratamos do resto.",
  "signIn.notice.accountSuppressed.title": "Esta conta foi eliminada",
  "signIn.notice.accountSuppressed.body":
    "Pediste-nos para eliminar esta conta, por isso não a vamos recriar em silêncio. Se quiseres voltar, fala connosco aqui em baixo. Podemos levantar o bloqueio deste endereço e, a partir daí, o teu convite traz-te de volta, ou um novo, se já tiver expirado.",
  "signIn.notice.ageAttestationRequired.title": "Falta confirmar uma coisa",
  "signIn.notice.ageAttestationRequired.body":
    "A QueerPulse é para maiores de 18 anos. Volta ao teu link de convite e confirma que tens 18 anos ou mais para entrares.",
  "signIn.notice.inviteInvalid.title": "Esse convite não é válido",
  "signIn.notice.inviteInvalid.body":
    "Este link de convite expirou ou já foi usado. Pede um novo a quem te convidou, ou junta-te à QueerPulse através da nossa equipa.",
  "signIn.notice.inviteEmailMismatch.title":
    "Este convite era para outro email",
  "signIn.notice.inviteEmailMismatch.body":
    "Alguém reservou este convite para um endereço específico. Inicia sessão com esse email, ou pede um novo convite para o que estás a usar.",
  "signIn.notice.inviteInviterInactive.title":
    "Quem te convidou já não está por cá",
  "signIn.notice.inviteInviterInactive.body":
    "A pessoa que enviou este convite já não está ativa no QueerPulse, por isso não te consegue trazer para dentro. Pede um novo convite a outra pessoa que conheças, ou pede um diretamente.",
  "signIn.notice.accessDenied.title": "O início de sessão foi cancelado",
  "signIn.notice.accessDenied.body":
    "Parece que cancelaste o ecrã de consentimento da Google. Sem problema, tenta outra vez quando quiseres.",
  "signIn.notice.noEmail.title": "Não conseguimos obter o teu email",
  "signIn.notice.noEmail.body":
    "A Google não partilhou um endereço de email connosco, por isso não conseguimos iniciar a tua sessão. Verifica as definições de partilha da tua conta Google e tenta novamente.",
  "signIn.notice.emailUnverified.title":
    "Verifica primeiro o teu email da Google",
  "signIn.notice.emailUnverified.body":
    "O email da tua conta Google ainda não está verificado. Verifica-o junto da Google e volta a tentar.",
  "signIn.notice.emailInUse.title": "Esse email já tem uma conta",
  "signIn.notice.emailInUse.body":
    "Este endereço já está associado a uma conta QueerPulse, por isso não podemos abrir uma segunda. Entra com um código enviado para este endereço, ou com a conta Google com que entraste da primeira vez.",
  "signIn.notice.oauthFailed.title": "Algo correu mal",
  "signIn.notice.oauthFailed.body":
    "O início de sessão parou antes de terminar. Nada foi alterado. Tenta outra vez daqui a pouco.",
  "signIn.notice.offline.title": "Estás offline",
  "signIn.notice.offline.body":
    "Não conseguimos chegar ao QueerPulse sem ligação. Verifica o teu Wi-Fi ou dados móveis e tenta novamente.",
  "signIn.notice.serverError.title": "Algo correu mal do nosso lado",
  "signIn.notice.serverError.body":
    "O nosso servidor teve um problema{status}. A responsabilidade é nossa. Tenta novamente dentro de momentos.",
  "signIn.notice.unreachable.title": "Não conseguimos chegar ao QueerPulse",
  "signIn.notice.unreachable.body":
    "O servidor não respondeu. Pode estar a arrancar, espera um momento e tenta novamente.",

  // Mostrado por baixo de um aviso de porta fechada do OAuth acima (não nos
  // avisos de sonda de rede). Cobre membros bloqueados de forma permanente da
  // conta Google associada, sem outra via de recuperação aqui.
  "signIn.notice.support": "Continua preso? <a>Fala connosco</a>",

  // O registo está desligado em toda a plataforma (ou a plataforma está
  // bloqueada). Não é culpa de quem visita, e não há nada a repetir — a cópia
  // diz isso com clareza e não convida a tentar de novo em ciclo.
  "signIn.notice.registrationDisabled.title": "Novas contas em pausa",
  "signIn.notice.registrationDisabled.body":
    "Não estamos a criar contas novas neste momento. Se já tens uma conta, continuas a poder entrar normalmente.",

  // Estados antecipados, mostrados a partir de GET /platform-status ANTES do
  // envio, para ninguém passar pelo ecrã da Google só para ser rejeitade no
  // regresso.
  "signIn.closed.title": "Novas contas em pausa",
  "signIn.closed.body":
    "Podes continuar a entrar numa conta já existente, aqui em baixo.",

  // ── Convidar (painel de envio + compositor + email/link) ──
  "invite.eyebrow": "Convida alguém a entrar",
  "invite.title": "Traz alguém <em>para aqui</em>",
  "invite.sub":
    "Provavelmente conheces alguém que se sentiria em casa aqui. Convida essa pessoa a juntar-se ao QueerPulse e dá-lhe um voto de confiança pelo caminho.",
  "invite.quota.available_one": "{count} convite disponível este mês",
  "invite.quota.available_other": "{count} convites disponíveis este mês",
  "invite.quota.none": "Sem convites disponíveis este mês",
  "invite.quota.resets_one": "Renova amanhã",
  "invite.quota.resets_other": "Renova daqui a {count} dias",
  "invite.quota.resets_zero": "Renova hoje",
  "invite.paused.heading": "Os teus convites estão em pausa",
  "invite.paused.body":
    "A nossa equipa pôs em pausa os convites na tua conta. Podes continuar a usar tudo o resto.",
  "invite.paused.cta": "Escrever à nossa equipa",

  "invite.compose.recipientEmail.label": "Para quem é",
  "invite.compose.recipientEmail.placeholder": "pessoa@exemplo.com",
  "invite.compose.recipientEmail.help":
    "Quem usar este convite entra com o teu voto de confiança registado e fica ligade a ti desde o primeiro dia. Se preencheres um endereço, só quem iniciar sessão com esse endereço o pode usar, por isso um link reencaminhado ou fotografado não deixa entrar mais ninguém; se deixares em branco, qualquer pessoa com o link o pode usar.",
  "invite.compose.recipientEmail.noSend":
    "Preencher isto não envia nada para esse endereço. O link continua a ser partilhado por ti.",
  "invite.compose.recipientEmail.invalid":
    "Isto não parece um endereço de email. Verifica ou deixa o campo vazio.",
  "invite.compose.privateNote.label": "Nota privada",
  "invite.compose.privateNote.placeholder": "Ex.: a Sofia do clube de leitura",
  "invite.compose.privateNote.help": "Só tu e a nossa equipa veem isto.",
  "invite.compose.vouch.label": "O teu voto de confiança",
  "invite.compose.vouch.placeholder":
    "Porque é que devia entrar? Uma ou duas frases já ajudam bastante.",
  "invite.compose.note.label": "Nota pessoal",
  "invite.compose.note.placeholder": "Adiciona uma nota pessoal (opcional)",

  "invite.link.previewLabel": "Pré-visualização",
  "invite.link.generateCta": "Gerar link de convite",
  "invite.link.generating": "A gerar…",
  "invite.link.error.generic":
    "Algo correu mal ao gerar o teu link. Tenta outra vez.",
  "invite.link.error.quota":
    "Já usaste todos os convites da tua quota deste mês. Volta a encher quando o mês reiniciar.",
  "invite.link.error.invalid":
    "Não conseguimos aceitar esses dados. Verifica o email a que fixaste o convite e o tamanho das notas e tenta outra vez.",
  "invite.link.error.rateLimited":
    "Estás a criar convites mais depressa do que permitimos. Espera um minuto e gera o link outra vez.",
  "invite.link.formNote": "Este link funciona uma vez, para uma pessoa.",
  "invite.link.defaultVouch":
    "Alguém da comunidade acha que devias estar aqui. QueerPulse: uma rede queer em Lisboa, construída sobre votos de confiança.",
  "invite.link.shareMessage":
    "{senderFirst} convidou-te para o QueerPulse, uma comunidade queer discreta, construída sobre votos de confiança. O teu convite pessoal: {url}",

  "invite.ready.headline": "O teu convite está <em>pronto</em>",
  "invite.ready.sub":
    "Partilha da forma que fizer mais sentido. É válido para uma utilização.",
  "invite.ready.pinnedTo":
    "Reservado para {email}. Só quem iniciar sessão com esse endereço o pode usar.",
  "invite.ready.pinnedSend":
    "Não foi enviado nada a essa pessoa. O link é partilhado por ti, da forma que fizer mais sentido.",
  "invite.ready.linkCopied": "Link copiado",
  "invite.ready.copyFailed": "Não foi possível copiar. Tenta selecionar o link",
  "invite.ready.shareThrough": "Partilhar através de",
  "invite.ready.qrHint": "Ou deixa que o leiam",
  "invite.ready.qrLabel":
    "Código QR deste link de convite, lê-o para abrir o convite",
  "invite.ready.oneTimeLink": "Link de utilização única",
  "invite.ready.expiresIn7Days": "Expira em 7 dias",
  "invite.ready.expiresOn": "Expira a {date}",

  "invite.sentList.label": "Convites que enviaste",
  "invite.sentList.filter.all": "Todos",
  "invite.sentList.status.valid": "Pendente",
  "invite.sentList.status.used": "Aceite",
  "invite.sentList.status.expired": "Expirado",
  "invite.sentList.status.revoked": "Revogado",
  "invite.sentList.detail.joined": "Entrou. Bem-vinde {name}",
  "invite.sentList.detail.sentExpires": "Enviado {sent} · expira {expires}",
  "invite.sentList.detail.sentExpired": "Enviado {sent} · expirou {expires}",
  "invite.sentList.detail.sent": "Enviado {sent}",
  "invite.sentList.anyoneWithLink": "Qualquer pessoa com o link",
  "invite.sentList.pinnedNote": "Só este endereço o pode usar",
  "invite.sentList.copyLinkCta": "Copiar link",
  "invite.sentList.copyLinkAriaLabel": "Copiar link do convite para {invite}",
  "invite.sentList.linkCopied": "Link do convite copiado",
  "invite.sentList.copyFailed":
    "Não foi possível copiar o link. Tenta selecioná-lo.",
  "invite.sentList.revokeCta": "Revogar",
  "invite.sentList.revoking": "A revogar…",
  "invite.sentList.revokedToast":
    "Convite revogado. O link deixou de funcionar.",
  "invite.sentList.revokeConfirm.title": "Revogar este convite?",
  "invite.sentList.revokeConfirm.body":
    "O código {code} deixa de funcionar assim que o revogares e não há forma de o recuperar. Se já o entregaste a alguém, essa pessoa não vai conseguir entrar com ele.",
  "invite.sentList.revokeConfirm.confirm": "Revogar",
  "invite.sentList.revokeConfirm.cancel": "Manter ativo",
  "invite.sentList.revokeError":
    "Não conseguimos revogar esse convite agora. Continua ativo, por isso tenta novamente daqui a pouco.",
  "invite.sentList.revokeError.title": "Esse convite continua ativo",
  "invite.sentList.revokeError.notRevocable":
    "Este convite já foi usado ou expirou, por isso não há nada para revogar.",
  "invite.sentList.resendCta": "Enviar de novo",
  "invite.sentList.resending": "A enviar…",
  "invite.sentList.resentToast":
    "Convite enviado de novo: o mesmo link, válido por mais uma semana.",
  "invite.sentList.resendError.notYours":
    "Este convite não é teu para voltares a enviar.",
  "invite.sentList.resendError.notFound":
    "Não encontrámos esse convite. Pode já ter sido removido.",
  "invite.sentList.resendError.notResendable":
    "Só um convite expirado pode ser enviado de novo. Este já foi usado, foi retirado, ou ainda está válido.",
  "invite.sentList.resendError.generic":
    "Não foi possível voltar a enviar agora. Tenta outra vez daqui a pouco.",
  "invite.sentList.resendError.paused":
    "Os teus convites estão em pausa, por isso este não pode ser enviado de novo. Escreve à nossa equipa se quiseres falar sobre isso.",
  "invite.sentList.showMore": "Mostrar mais",
  "invite.sentList.loadingMore": "A carregar…",
  "invite.sentList.loadMoreError": "Não conseguimos carregar mais convites.",
  "invite.sentList.loadError": "Não conseguimos carregar os teus convites",
  "invite.sentList.loadErrorBody": "Verifica a tua ligação e tenta outra vez.",
  "invite.sentList.privateNote.srPrefix": "A tua nota privada:",
  "invite.sentList.privateNote.addCta": "Adicionar nota privada",
  "invite.sentList.privateNote.editCta": "Editar nota privada",
  "invite.sentList.privateNote.addAriaLabel":
    "Adicionar nota privada ao convite para {invite}",
  "invite.sentList.privateNote.editAriaLabel":
    "Editar nota privada do convite para {invite}",
  "invite.sentList.privateNote.saveCta": "Guardar nota privada",
  "invite.sentList.privateNote.cancelCta": "Cancelar",
  "invite.sentList.privateNote.deleteCta": "Apagar nota privada",
  "invite.sentList.privateNote.saving": "A guardar…",
  "invite.sentList.privateNote.deleting": "A apagar…",
  "invite.sentList.privateNote.savedToast": "Nota privada guardada",
  "invite.sentList.privateNote.deletedToast": "Nota privada apagada",
  "invite.sentList.privateNote.undoCta": "Anular",
  "invite.sentList.privateNote.errorToast":
    "Não conseguimos guardar a tua nota privada agora. Tenta outra vez daqui a pouco.",
  "invite.sentList.privateNote.deleteErrorToast":
    "Não conseguimos apagar a tua nota privada agora. Tenta outra vez daqui a pouco.",
  "invite.sentList.privateNote.error.tooLong":
    "Uma nota privada aceita até 120 caracteres. Encurta-a e guarda outra vez.",

  // ── Cartão de pré-visualização do convite (espelha as tags Open Graph) ──
  "sharePreview.heroTitle.line1": "Entra numa sala",
  "sharePreview.heroTitle.line2": "<em>onde já pertences</em>",
  "sharePreview.heroExplainer": "Uma rede queer com raízes em Lisboa.",
  "sharePreview.heroSub_one": "{count} pessoa com voto de confiança",
  "sharePreview.heroSub_other": "{count} pessoas, todas com voto de confiança",
  "sharePreview.title": "{senderName} convidou-te para a QueerPulse",

  // ── Autoatestação 18+ (partilhada por onboarding + pedir convite) ──
  "ageAttestation.confirmLabel": "Confirmo que tenho 18 anos ou mais.",
  "ageAttestation.helper":
    "A QueerPulse é uma comunidade só para adultos (<eligibility>vê porquê</eligibility>). Não precisas de identificação: confiamos em ti. <under18>Ainda não tens 18 anos?</under18>",
  "adultsOnly.eyebrow": "Adesão",
  "adultsOnly.ariaLabel": "Porque é que a QueerPulse é só para adultos",
  "adultsOnly.title": "Porque é que a QueerPulse é <em>só para adultos</em>",
  "adultsOnly.body1":
    "A QueerPulse está aberta a qualquer pessoa com 18 anos ou mais que receba um convite ou um voto de confiança da comunidade.",
  "adultsOnly.body2":
    "Mantemos o espaço só para adultos por uma razão. Muito do que acontece aqui são conversas francas sobre sexo e saúde sexual, encontros e vida noturna, e conversas sem filtros que só são seguras entre adultos. Não é um espaço para menores, e misturar as duas coisas poria em risco a segurança de toda a gente. Quem tem menos de 18 anos também merece comunidade queer; esta só ainda não é o sítio certo para isso.",
  "adultsOnly.reassure": "Não precisas de identificação. Confiamos em ti.",
  "adultsOnly.done": "Percebi",

  // ── Bloco humano para menores de 18 ──
  "under18.title": "Vamos estar aqui <em>quando chegar a tua altura</em>",
  "under18.body1":
    "Por agora, a parte da comunidade da QueerPulse é só para maiores de 18, por isso ainda não te podemos criar uma conta. Isto não tem nada a ver contigo. Quase tudo o que fazemos está aberto a toda a gente, sem teres de iniciar sessão. Fazes parte da comunidade queer, e há muito à tua espera aqui mesmo.",
  "under18.body2": "Espreita a biblioteca e tudo o resto que já podes usar:",
  "under18.link.library": "A biblioteca: explora à vontade, sem conta",
  "under18.link.queer101": "Queer 101: o essencial, sem barreiras",
  "under18.link.comingOut": "Sair do armário, ao teu ritmo",
  "under18.link.resources": "Recursos e apoio da comunidade",
  "under18.link.eligibility":
    "Porque é que somos só para maiores de 18 (os nossos Termos)",
  "under18.backDefault": "Voltar",
  "under18.link.contact": "Fala connosco se achares que há aqui um erro",

  // ── Voltar a concordar quando os Termos ou as Diretrizes mudam (ID-14) ──
  "policyReacceptance.eyebrow": "Antes de continuares",
  "policyReacceptance.title": "Atualizámos <em>as regras que partilhamos</em>",
  "policyReacceptance.lede":
    "Parte do que aceitaste quando entraste mudou. Preferimos perguntar a presumir, por isso lê com calma e diz-nos que estás de acordo.",
  "policyReacceptance.documents.terms": "Termos de Serviço",
  "policyReacceptance.documents.guidelines": "Diretrizes da Comunidade",
  "policyReacceptance.versionChanged":
    "Aceitaste a versão {previous}. Está agora em vigor a versão {current}.",
  "policyReacceptance.versionUnrecorded":
    "Não temos registo de nenhuma aceitação tua. Está agora em vigor a versão {current}.",
  "policyReacceptance.read": "Ler",
  "policyReacceptance.agree": "Li e concordo",
  "policyReacceptance.agreeing": "A guardar…",
  "policyReacceptance.error":
    "Não conseguimos registar isso agora. Verifica a ligação e tenta de novo.",
  "policyReacceptance.signOut": "Terminar sessão",

  // ── Entrar com um código por email ──
  "emailCode.or": "ou",
  "emailCode.emailLabel": "Email",
  "emailCode.emailPlaceholder": "tu@exemplo.com",
  "emailCode.emailHelper":
    "Enviamos-te um código de 6 dígitos por email. É o único email que a QueerPulse envia.",
  "emailCode.requestCta": "Enviar-me um código por email",
  "emailCode.requesting": "A enviar o código…",
  "emailCode.sentTo":
    "Enviámos um código para <strong>{email}</strong>. É válido durante 10 minutos.",
  "emailCode.codeLabel": "O teu código de 6 dígitos",
  "emailCode.spamHint":
    "Ainda nada? Vê a pasta de spam. O email vem de hello@queerpulse.com.",
  "emailCode.verifying": "A verificar o código…",
  "emailCode.verifyCta": "Verificar este código",
  "emailCode.resendCta": "Enviar um novo código",
  "emailCode.resending": "A enviar…",
  "emailCode.resendIn_one":
    "Podes enviar um novo código daqui a {count} segundo.",
  "emailCode.resendIn_other":
    "Podes enviar um novo código daqui a {count} segundos.",
  "emailCode.resent": "Enviámos um novo código para {email}.",
  "emailCode.differentEmailCta": "Usar outro email",
  "emailCode.error.emailInvalid":
    "Esse endereço de email não parece estar certo. Verifica-o e tenta outra vez.",
  "emailCode.error.tooManyCodes":
    "Já enviámos muitos códigos para este endereço hoje. Podes pedir outra vez às {time}.",
  "emailCode.error.networkBusy":
    "Foram pedidos muitos códigos a partir desta rede. Podes tentar outra vez às {time}.",
  "emailCode.error.resendTooSoon":
    "Enviámos um código há pouco. Podes pedir um novo às {time}.",
  "emailCode.error.emailSendFailed":
    "Não conseguimos enviar o email agora, por isso não vai nenhum código a caminho. Tenta outra vez daqui a um minuto.",
  "emailCode.error.codeIncorrect":
    "Esse código está errado. Vê o email mais recente que te enviámos e tenta outra vez.",
  "emailCode.error.codeIncorrectAttempts_one":
    "Esse código está errado. Tens mais {count} tentativa.",
  "emailCode.error.codeIncorrectAttempts_other":
    "Esse código está errado. Tens mais {count} tentativas.",
  "emailCode.error.codeExpired":
    "Este código expirou. Os códigos são válidos durante 10 minutos, por isso envia um novo.",
  "emailCode.error.codeUsedUp":
    "Essa foi a terceira tentativa errada, por isso este código deixou de funcionar. Envia um novo código para tentares outra vez.",
  "emailCode.error.codeReplaced":
    "Pediste um código mais recente, por isso este deixou de funcionar. Usa o código do email mais recente.",
  "emailCode.error.codeAlreadyUsed":
    "Este código já foi usado. Envia um novo código para voltares a entrar.",
  "emailCode.error.tooManyAttempts":
    "Houve demasiados códigos errados para este endereço hoje. Podes tentar outra vez às {time}.",
  "emailCode.error.accountRecoveryReview":
    "Esta conta precisa de uma verificação da nossa equipa antes de um código a poder abrir. <a>Escreve-nos</a> e tratamos disso.",
  "emailCode.error.nameRequired":
    "Escreve o teu nome próprio para podermos criar a tua conta.",
  "emailCode.error.emailCodeUnavailable":
    "Os códigos de entrada estão desligados neste momento. Usa a Google, ou <a>escreve-nos</a> se não conseguires.",
  "emailCode.error.throttled":
    "Chegaram demasiadas tentativas desta rede. Espera um minuto e tenta outra vez.",
  "emailCode.error.network":
    "Não conseguimos chegar à QueerPulse. Verifica a tua ligação e tenta outra vez.",
  "emailCode.error.unexpected":
    "A QueerPulse respondeu com um erro que não esperávamos ({status}). Tenta outra vez daqui a um minuto.",

  // ── Introduzir um código de convite (/auth/invite-code) ──
  // PRD-306. Um código sem o link à volta era um beco sem saída. As únicas
  // portas eram o URL completo do convite ou entrar com a Google, por isso
  // quem tinha um código perfeitamente válido tinha de pedir outra vez, gastar
  // um dos três pedidos por hora e ficar na fila de revisão à espera de um
  // convite que já existia. Esta página recebe o código e passa-o à página de
  // convite, que já responde a tudo: válido, expirado, usado, revogado.
  "inviteCode.eyebrow": "Tens um código?",
  "inviteCode.title": "Escreve o teu <em>código de convite.</em>",
  "inviteCode.sub":
    "Os códigos são ditos em voz alta e passados sem o link que os trazia. Escreve o teu aqui em baixo e levamos-te diretamente ao teu convite.",
  "inviteCode.field.label": "Código de convite",
  "inviteCode.field.placeholder": "QP-XXXX-XXXX",
  "inviteCode.field.helper":
    "Os códigos são assim: QP-XXXX-XXXX. Minúsculas e espaços a mais não fazem mal, nós tratamos disso.",
  "inviteCode.error.missing": "Escreve o código que recebeste.",
  "inviteCode.error.unusable":
    "Isto não parece um código de convite. Confirma-o e tenta outra vez.",
  "inviteCode.submit": "Abrir o meu convite",
  "inviteCode.requestInsteadLink": "Sem código? Pede um convite",
  "inviteCode.alreadyMemberLink": "Já fazes parte? Entrar",

  // ── Pedir um convite ──
  "requestInvite.eyebrow": "Junta-te à QueerPulse",
  "requestInvite.title": "Pede para <em>entrar.</em>",
  "requestInvite.sub":
    "O QueerPulse cresce através de confiança. A forma mais certa de entrar é receberes um voto de confiança de uma pessoa que já cá está, por isso se conheces alguém aqui, pede-lhe. Se não conheces, conta-nos um pouco sobre ti e tratamos do resto.",
  "requestInvite.alreadyMember": "Já fazes parte? Entrar",
  "requestInvite.checkStatusLink": "Já pediste? Consulta o teu pedido",
  "requestInvite.field.name.label": "O teu nome",
  "requestInvite.field.name.placeholder": "Alex",
  "requestInvite.field.name.error": "Diz-nos como te chamas.",
  "requestInvite.field.city.label": "Cidade",
  "requestInvite.field.city.placeholder": "Lisboa",
  "requestInvite.field.email.label": "Email",
  "requestInvite.field.email.placeholder": "tu@exemplo.com",
  "requestInvite.field.email.error":
    "Esse email não parece estar certo. Importas-te de verificar?",
  "requestInvite.field.email.errorRequired":
    "Precisamos de um email para te podermos responder.",
  "requestInvite.field.heardFrom.label": "Onde ouviste falar da QueerPulse?",
  "requestInvite.field.heardFrom.placeholder":
    "Um amigo, uma publicação, um evento, uma pesquisa...",
  "requestInvite.field.heardFrom.error":
    "Diz-nos onde ouviste falar de nós, nem que seja numa palavra ou duas.",
  "requestInvite.field.social.label":
    "Um perfil numa rede social <optional>(opcional)</optional>",
  "requestInvite.field.social.placeholder": "@oteunome ou um link",
  "requestInvite.field.social.helper":
    "Instagram, TikTok, Bluesky ou onde quer que andes online, para ficarmos com uma ideia de quem és. Só a nossa equipa de revisão o vê e ajuda-nos a manter toda a gente segura, e se preferires saltar este passo não faz mal nenhum, ficamos a conhecer-te pelo resto das tuas respostas.",
  "requestInvite.field.mutual.helper":
    "O email de um membro que te possa dar um voto de confiança. É como o encontramos, e a forma mais rápida de entrar.",
  "requestInvite.field.mutual.placeholder": "membro@exemplo.com",
  "requestInvite.field.why.label": "Porquê o QueerPulse",
  "requestInvite.field.why.placeholder":
    "O que procuras, e o que te traz aqui. Umas frases sinceras já chegam.",
  "requestInvite.field.why.error":
    "Conta-nos um pouco sobre o que te traz aqui.",
  "requestInvite.chooser.question": "Conheces alguém no QueerPulse?",
  "requestInvite.chooser.questionWithName":
    "Olá {name}, conheces alguém no QueerPulse?",
  "requestInvite.chooser.yes": "Sim, conheço um membro",
  "requestInvite.chooser.notYet": "Ainda não",
  "requestInvite.memberPath.title": "O caminho mais rápido",
  "requestInvite.memberPath.body":
    "Pede-lhe que te envie um convite a partir do QueerPulse. Dispensa a nossa análise, por isso podes entrar assim que o abrires.",
  "requestInvite.memberPath.haveCode": "Tenho um código de convite",
  "requestInvite.memberPath.askUs": "Ou pede-nos e diz-nos quem é",
  "requestInvite.memberPath.pausedTitle": "Conheces alguém cá",
  "requestInvite.memberPath.pausedBody":
    "Os convites de membros estão em pausa por agora. Podes na mesma pedir-nos e dizer-nos quem é, e a nossa equipa vai ler o teu pedido.",
  "requestInvite.memberPath.askUsPrimary": "Pedir-nos e dizer quem é",
  "requestInvite.memberPath.back": "Voltar",
  "requestInvite.steps.progress": "Passo {current} de {total}",
  "requestInvite.steps.about": "Sobre ti",
  "requestInvite.steps.found": "Como nos encontraste",
  "requestInvite.steps.guidelines": "Diretrizes",
  "requestInvite.steps.next": "Seguinte",
  "requestInvite.steps.back": "Voltar",
  "requestInvite.field.mutualRequired.label": "O email do membro que conheces",
  "requestInvite.field.mutualRequired.errorMissing":
    "Indica o email do membro que conheces, para o podermos encontrar.",
  "requestInvite.field.mutualRequired.errorInvalid":
    "Esse email não parece estar certo. Importas-te de verificar?",
  "requestInvite.agree":
    "Li as <guidelines>diretrizes da comunidade</guidelines> e estou aqui de boa-fé.",
  "requestInvite.readHint":
    "Abre as diretrizes e lê até ao fim para continuar.",
  // 429: o formulário público tem um limite de 3 pedidos/hora por IP. Tentar
  // de imediato não vai resultar, por isso a mensagem define a expectativa
  // com clareza em vez de convidar a essa tentativa.
  "requestInvite.rateLimitedError":
    "Atingiste o limite por agora. Espera um pouco e tenta novamente.",
  "requestInvite.under18BackLabel": "Voltar ao formulário",
  "requestInvite.sent.title": "Estás na <em>lista.</em>",
  "requestInvite.sent.sub_withName":
    "Obrigade, {name}. O teu pedido para entrar no QueerPulse foi enviado. Guarda o código aqui em baixo num sítio seguro, é assim que voltas a saber dele.",
  "requestInvite.sent.sub_noName":
    "Obrigade. O teu pedido para entrar no QueerPulse foi enviado. Guarda o código aqui em baixo num sítio seguro, é assim que voltas a saber dele.",
  "requestInvite.sent.backHome": "Voltar ao início",
  // O caso 409: já existe um pedido em aberto para este email. Não correu nada
  // mal, por isso isto lê-se como confirmação e nunca como falha.
  "requestInvite.already.title": "Já <em>o temos.</em>",
  "requestInvite.already.sub_withName":
    "Já nos tinhas pedido, {name}. O teu pedido continua connosco e continua a ser lido. Não é preciso enviar outro.",
  "requestInvite.already.sub_noName":
    "Já nos tinhas pedido. O teu pedido continua connosco e continua a ser lido. Não é preciso enviar outro.",
  "requestInvite.whatNext.readsIt.title": "A nossa equipa lê-o",
  "requestInvite.whatNext.readsIt.body":
    "A nossa equipa vê cada pedido, à mão. É por isso que pode demorar alguns dias.",
  "requestInvite.whatNext.connection.title":
    "Procuramos quem te dê um voto de confiança",
  "requestInvite.whatNext.connection.body":
    "Se já houver alguém aqui que te possa dar um voto de confiança, essa é a forma mais certa de entrar. Partilhar o email dessa pessoa ajuda-nos a encontrá-la.",
  // Substitui o antigo passo `hearBack`, que prometia uma mensagem que nenhum
  // serviço de email existe para enviar e depois dizia a quem não tem contactos
  // cá dentro que o silêncio significava desistir. Agora o mecanismo é real:
  // ficam com um código, e a resposta espera por elas na página de estado.
  "requestInvite.whatNext.checkBack.title": "Consultas com o teu código",
  "requestInvite.whatNext.checkBack.body":
    "Não enviamos nada por email, por isso o teu código de referência é a forma de saberes. Abre a tua página de estado quando quiseres, e se for que sim, o teu link de convite está lá à espera.",

  // ── O código de referência, entregue no ecrã de confirmação ──
  // O backend guarda apenas um hash deste código e nada o reenvia, por isso
  // este bloco é todo o mecanismo de entrega. Calmo, e claro sobre a razão:
  // assustar alguém que acabou de pedir para entrar seria pouco simpático e
  // ainda menos eficaz.
  "requestInvite.reference.title": "O teu código de referência",
  "requestInvite.reference.fieldLabel": "Código de referência",
  "requestInvite.reference.copy": "Copiar",
  "requestInvite.reference.copied": "Copiado",
  "requestInvite.reference.copiedToast": "Código de referência copiado.",
  "requestInvite.reference.copyErrorToast":
    "Não conseguimos copiar. Seleciona o código e copia à mão.",
  "requestInvite.reference.body":
    "Este código é a forma de consultares o teu pedido. Guarda-o num sítio onde o voltes a encontrar: não enviamos nada por email, e não conseguimos emitir o código uma segunda vez.",
  "requestInvite.reference.checkCta": "Consultar o meu pedido",
  // O caso 409: já existe um pedido em aberto, por isso não há linha nova nem
  // código novo. Nunca mostrar um espaço vazio; mostrar os dois caminhos de
  // volta. Não há aqui nenhum "escreve o teu email e nós procuramos": sem
  // serviço de email, esse formulário teria de responder a quem escreve, o que
  // significa dizer a qualquer estranho se uma dada morada já se candidatou.
  "requestInvite.reference.backTitle": "Voltar ao teu pedido",
  "requestInvite.reference.noCode":
    "O teu primeiro pedido já tem um código, do dia em que o enviaste. Não há um novo aqui, porque não há um pedido novo.",
  "requestInvite.reference.enterCodeCta":
    "Consultar o meu pedido com esse código",
  "requestInvite.reference.signInBody":
    "Perdeste o código? Entra com o endereço que usaste no pedido, com a Google ou com um código que te enviamos por email. É provares que o endereço é teu que nos permite levar-te de volta ao teu pedido.",
  "requestInvite.reference.signInCta": "Ir para o início de sessão",

  // Estados antecipados, mostrados a partir de GET /platform-status ANTES do
  // envio, para ninguém preencher o formulário todo só para ser rejeitade ao
  // submeter.
  "requestInvite.closed.title": "Pedidos de convite em pausa",
  "requestInvite.closed.body":
    "Não estamos a receber novos pedidos de convite neste momento. Volta a passar por aqui em breve.",
  "requestInvite.closedError":
    "Os pedidos de convite ficaram em pausa enquanto preenchias isto. Tenta novamente mais tarde.",
  "requestInvite.cooldownError":
    "A nossa equipa analisou há pouco um pedido deste email. Podes enviar um novo quando passarem 30 dias desde então.",
  "requestInvite.error.invalid":
    "Não conseguimos aceitar alguns dos teus dados. Verifica o email e os outros campos e envia o pedido outra vez.",

  // ── Estado do pedido de entrada (/auth/request-invite/status) ──
  // A vista que a própria pessoa tem do seu pedido. Pública: quem precisa desta
  // página não tem conta, por definição. Seis estados, uma moldura calma. Nunca
  // escrever nada que sugira uma lista de espera: o backend reporta de propósito
  // um pedido em lista de espera como "em análise", porque dizer a alguém que
  // está numa lista é uma decisão que ainda não tomámos.
  "joinRequestStatus.eyebrow": "O teu pedido",
  "joinRequestStatus.backHome": "Voltar ao início",
  "joinRequestStatus.contactCta": "Falar connosco",
  "joinRequestStatus.loading": "A consultar o teu pedido…",

  // O caminho de recuperação: guardaram o código e perderam o link.
  "joinRequestStatus.form.title": "Consulta o teu <em>pedido.</em>",
  "joinRequestStatus.form.lead":
    "Introduz o código de referência que recebeste quando enviaste o pedido, e dizemos-te em que ponto está.",
  "joinRequestStatus.form.label": "Código de referência",
  "joinRequestStatus.form.placeholder": "Cola aqui o teu código",
  "joinRequestStatus.form.helper":
    "É o código comprido do ecrã que viste logo depois de enviares o pedido.",
  "joinRequestStatus.form.error":
    "Introduz o código de referência que recebeste.",
  "joinRequestStatus.form.submit": "Consultar o meu pedido",

  // Ainda com quem revê. Sem data prometida, porque não temos nenhuma.
  "joinRequestStatus.underReview.eyebrow": "Ainda connosco",
  "joinRequestStatus.underReview.title":
    "O teu pedido está a <em>ser lido.</em>",
  "joinRequestStatus.underReview.lead":
    "Enviaste-o {ago}, a {date}. A nossa equipa lê cada pedido à mão, e isso pode demorar alguns dias.",
  "joinRequestStatus.underReview.leadNoDate":
    "O teu pedido está com a nossa equipa. Lemos cada pedido à mão, e isso pode demorar alguns dias.",
  "joinRequestStatus.underReview.leadDateOnly":
    "Enviaste-o a {date}. A nossa equipa lê cada pedido à mão, e isso pode demorar alguns dias.",
  "joinRequestStatus.underReview.note":
    "Não tens de fazer nada enquanto esperas. Volta a esta página quando quiseres, o teu código continua a funcionar.",
  "joinRequestStatus.underReview.foot":
    "Mudou alguma coisa, ou queres acrescentar algo ao teu pedido? <a>Falar connosco</a>",
  // PRD-304. O prazo a que a plataforma se obriga, dito a quem está mesmo à
  // espera. A fila de revisão sempre marcou cada pedido com uma data de
  // resposta a três dias e sempre assinalou os pedidos que a ultrapassam; a
  // pessoa que espera não sabia nada disso, por isso o quarto dia era igual ao
  // primeiro e quem escrevia não tinha nada a que se agarrar. Mais nada leva
  // esta data: não se envia email nenhum, e quem pede não tem conta onde
  // receber notificações.
  "joinRequestStatus.underReview.dueBy": "Queremos responder-te até {date}.",
  "joinRequestStatus.underReview.overdue":
    "Dissemos que respondíamos até {date}, e já passámos essa data. Pedimos desculpa.",
  "joinRequestStatus.underReview.overdueFoot":
    "Estás à espera há mais tempo do que prometemos? <a>Falar connosco</a> e vamos descobrir onde é que o teu pedido ficou.",

  // Aprovado, convite ainda válido. A boa notícia.
  "joinRequestStatus.approved.eyebrow": "Estás dentro",
  "joinRequestStatus.approved.title": "És <em>bem-vinde aqui.</em>",
  "joinRequestStatus.approved.lead":
    "O teu pedido foi aprovado a {date}. O teu convite está aqui em baixo. Abre-o para criares a tua conta.",
  "joinRequestStatus.approved.leadNoDate":
    "O teu pedido foi aprovado. O teu convite está aqui em baixo. Abre-o para criares a tua conta.",
  "joinRequestStatus.approved.linkLabel": "O teu link de convite",
  "joinRequestStatus.approved.copy": "Copiar",
  "joinRequestStatus.approved.copied": "Copiado",
  "joinRequestStatus.approved.copiedToast": "Link de convite copiado.",
  "joinRequestStatus.approved.copyErrorToast":
    "Não conseguimos copiar. Seleciona o link e copia à mão.",
  // PRD-02. O prazo do convite, no ecrã que entrega o convite. Nada vai
  // lembrar a pessoa: não se envia email nenhum, e ela não tem conta onde
  // receber notificações. O relógio destas linhas começa na primeira vez que
  // abre esta página, por isso a data é sempre uma que já lhe foi mostrada.
  "joinRequestStatus.approved.deadline": "Este link funciona até {date}.",
  "joinRequestStatus.approved.deadlineDays_one":
    "Este link funciona mais {count} dia, até {date}.",
  "joinRequestStatus.approved.deadlineDays_other":
    "Este link funciona mais {count} dias, até {date}.",
  "joinRequestStatus.approved.deadlineToday":
    "Este link deixa de funcionar hoje. Abre-o agora.",
  "joinRequestStatus.approved.cta": "Abrir o meu convite",
  "joinRequestStatus.approved.note":
    "Este convite traz uma pessoa, e essa pessoa és tu. Guarda o link só para ti.",
  "joinRequestStatus.approved.foot":
    "Problemas a abri-lo? <a>Falar connosco</a>",

  // Aprovado, mas o convite já não está lá. TRÊS situações diferentes, que
  // antes partilhavam um só ecrã sem saída. Só a que expirou é que a pessoa
  // pode resolver sozinha, por isso só essa tem botão.
  "joinRequestStatus.approvedSpent.signInCta": "Já criei a minha conta",

  // Expirado. O caso recuperável: o botão abre uma nova janela no mesmo
  // convite, para que uma aprovação não possa expirar para o nada.
  "joinRequestStatus.approvedSpent.expired.eyebrow": "Aprovado",
  "joinRequestStatus.approvedSpent.expired.title":
    "O teu link <em>precisa de ser renovado.</em>",
  "joinRequestStatus.approvedSpent.expired.lead":
    "Foste aprovade a {date}, e o sim mantém-se. O link é que ficou sem uso tempo suficiente para expirar, e isso resolve-se aqui mesmo.",
  "joinRequestStatus.approvedSpent.expired.leadNoDate":
    "Foste aprovade, e o sim mantém-se. O link é que ficou sem uso tempo suficiente para expirar, e isso resolve-se aqui mesmo.",
  "joinRequestStatus.approvedSpent.expired.cta": "Dá-me um link novo",
  "joinRequestStatus.approvedSpent.expired.refreshing": "A obter o teu link",
  "joinRequestStatus.approvedSpent.expired.foot":
    "O sim mantém-se. Só o link é que expirou.",

  // Já usado. Alguém criou uma conta com este convite, por isso não há nada
  // para reemitir e oferecê-lo seria mentira.
  "joinRequestStatus.approvedSpent.used.eyebrow": "Aprovado",
  "joinRequestStatus.approvedSpent.used.title":
    "Este convite <em>já foi usado.</em>",
  "joinRequestStatus.approvedSpent.used.lead":
    "Foste aprovade a {date}, e entretanto foi criada uma conta com este convite. Se foste tu, entra. Se não foste, diz-nos já.",
  "joinRequestStatus.approvedSpent.used.leadNoDate":
    "Foste aprovade, e entretanto foi criada uma conta com este convite. Se foste tu, entra. Se não foste, diz-nos já.",
  "joinRequestStatus.approvedSpent.used.foot":
    "Um convite traz uma pessoa, e este já foi usado.",

  // Retirado por moderação. Não é a pessoa que o pode desfazer, e nenhum botão
  // finge o contrário. Fica antes alguém com quem falar.
  "joinRequestStatus.approvedSpent.revoked.eyebrow": "Aprovado",
  "joinRequestStatus.approvedSpent.revoked.title":
    "Este convite <em>já não está aberto.</em>",
  "joinRequestStatus.approvedSpent.revoked.lead":
    "Foste aprovade a {date}, mas este convite foi entretanto retirado. Não conseguimos reativá-lo daqui, e preferimos que ouças o motivo de alguém da nossa equipa.",
  "joinRequestStatus.approvedSpent.revoked.leadNoDate":
    "Foste aprovade, mas este convite foi entretanto retirado. Não conseguimos reativá-lo daqui, e preferimos que ouças o motivo de alguém da nossa equipa.",
  "joinRequestStatus.approvedSpent.revoked.foot":
    "Escreve-nos e alguém vai ler.",

  // Porque é que uma renovação foi recusada. Uma frase para cada caso, nunca
  // um código em bruto.
  "joinRequestStatus.approvedSpent.refusal.INVITE_ALREADY_USED":
    "Já foi criada uma conta com este convite, por isso não há nada para renovar.",
  "joinRequestStatus.approvedSpent.refusal.INVITE_REVOKED":
    "Este convite foi retirado, por isso não o conseguimos renovar daqui.",
  "joinRequestStatus.approvedSpent.refusal.INVITE_REFRESH_LIMIT":
    "Este link já foi renovado as vezes que podia. Fala connosco e alguém da nossa equipa trata disto.",
  "joinRequestStatus.approvedSpent.refusal.INVITE_REFRESH_UNAVAILABLE":
    "Não há nenhum convite neste pedido para renovar. Fala connosco e alguém da nossa equipa trata disto.",
  "joinRequestStatus.approvedSpent.refusal.unknown":
    "Isso não passou. Tenta mais uma vez, e fala connosco se continuar a não dar.",

  // Recusado. O estado que exige mais cuidado: dizer o que aconteceu, manter a
  // limitação do nosso lado sempre que isso for honesto, e deixar sempre uma
  // pessoa com quem falar.
  "joinRequestStatus.declined.eyebrow": "Já o lemos",
  "joinRequestStatus.declined.title": "Desta vez <em>não.</em>",
  "joinRequestStatus.declined.lead":
    "A nossa equipa leu o teu pedido a {date}, e desta vez não conseguimos receber-te.",
  "joinRequestStatus.declined.leadNoDate":
    "A nossa equipa leu o teu pedido, e desta vez não conseguimos receber-te.",
  // `underage` tem título e entrada próprios, e mostra o aviso 18+ de apoio que
  // a plataforma já tem em vez de um motivo: uma pessoa jovem tem de encontrar
  // uma porta aberta com uma data, nunca um veredicto sobre quem é.
  "joinRequestStatus.declined.titleUnderage":
    "Estamos cá <em>quando fizeres 18.</em>",
  "joinRequestStatus.declined.leadUnderage":
    "A nossa equipa leu o teu pedido a {date}. O QueerPulse é 18+ por agora, por isso ainda não te podemos receber.",
  "joinRequestStatus.declined.leadUnderageNoDate":
    "A nossa equipa leu o teu pedido. O QueerPulse é 18+ por agora, por isso ainda não te podemos receber.",
  "joinRequestStatus.declined.reasonTitle": "O que te podemos dizer",
  "joinRequestStatus.declined.contactCta": "Falar connosco",

  // Formulação virada para a pessoa que pediu, sobre as mesmas chaves fechadas
  // que a fila de moderação usa (`joinRequestDeclineReason.ts`). As etiquetas de
  // admin são notação de quem revê e aqui soariam a acusação, por isso estas
  // dizem o que aconteceu, de quem foi a limitação, e o que fazer a seguir.
  "joinRequestStatus.declineReason.spam_pattern":
    "O teu pedido chegou com um formato que quem revê vê sobretudo em envios automáticos, por isso não teve a leitura que merecia. Se foste tu a escrevê-lo, fala connosco e voltamos a olhar para ele.",
  "joinRequestStatus.declineReason.underage":
    "O QueerPulse é 18+ por agora. Isso tem que ver com a lei e com manter espaços de adultos como espaços de adultos, e não diz nada sobre ti.",
  "joinRequestStatus.declineReason.implausible":
    "Quem reviu não conseguiu situar o suficiente do que escreveste para ficar segure, e um formulário curto dá muito pouco por onde pegar. Se alguém que já cá está te conhece, pede-lhe que te dê um voto de confiança, e podes escrever-nos entretanto.",
  "joinRequestStatus.declineReason.safety_concern":
    "Algo no pedido levantou uma questão de segurança para as pessoas que já cá estão, por isso travámos. Se quiseres falar sobre isso, escreve-nos e alguém da nossa equipa vai ler.",
  "joinRequestStatus.declineReason.other":
    "Quem reviu não deixou um motivo que possamos mostrar aqui. Se quiseres perceber, escreve-nos e alguém da nossa equipa responde.",

  // Uma só resposta para o 400 (código malformado) e para o 404 (pedido
  // inexistente), para que testar códigos não revele quais existem.
  "joinRequestStatus.notFound.eyebrow": "Sem correspondência",
  "joinRequestStatus.notFound.title": "Não <em>encontrámos isso.</em>",
  "joinRequestStatus.notFound.lead":
    "Não encontrámos nenhum pedido para esse código. Vê se falta um carácter ou se ficou um espaço a mais e tenta outra vez. Se mesmo assim não resultar, fala connosco e alguém da nossa equipa ajuda-te.",
  "joinRequestStatus.notFound.retryCta": "Tentar outro código",

  // O servidor não respondeu. Diferente de "sem correspondência": não se sabe
  // nada em nenhum sentido, e vale a pena tentar de novo.
  "joinRequestStatus.unavailable.eyebrow": "Sem resposta",
  "joinRequestStatus.unavailable.title":
    "Não <em>conseguimos chegar ao QueerPulse.</em>",
  "joinRequestStatus.unavailable.lead":
    "O servidor não respondeu, por isso não te podemos dizer nada neste momento. O teu pedido está intacto. Espera um pouco e tenta novamente.",
  "joinRequestStatus.unavailable.retryCta": "Tentar novamente",
  "joinRequestStatus.unavailable.foot":
    "Continua sem resposta? <a>Falar connosco</a>",

  // ── Onboarding (fluxo de 7 passos após o registo, em /onboarding) ──
  "onboarding.stepLabel": "Passo {current} de {total}",
  "onboarding.welcomeToQueerPulse": "Bem-vinde à QueerPulse",
  "onboarding.stepIntro.heading": "Vamos pôr-te <em>à vontade</em>",
  "onboarding.stepIntro.body":
    "São só uns passos rápidos para criares o teu perfil e começares a conhecer pessoas. Demora poucos minutos, e podes mudar tudo mais tarde.",
  "onboarding.stepIntro.cta": "Vamos começar",
  "onboarding.preview.makeItYours.title": "Cria o teu perfil",
  "onboarding.preview.makeItYours.desc":
    "Junta uma foto e alguns detalhes para as pessoas te conhecerem.",
  "onboarding.preview.setIntentions.title": "O que te traz aqui?",
  "onboarding.preview.setIntentions.desc":
    "Diz-nos o que procuras e em que gostavas de participar.",
  "onboarding.preview.findCommunities.title": "Encontra as tuas comunidades",
  "onboarding.preview.findCommunities.desc":
    "Escolhe os grupos que te interessam e junta-te a eles.",

  "onboarding.stepWelcome.eyebrowSuffix": "Já entraste",
  "onboarding.stepWelcome.invitedByAmbassador": "Pessoa embaixadora QueerPulse",
  "onboarding.stepWelcome.heading": "Bem-vinde, <em>{firstName}</em>",
  "onboarding.stepWelcome.memberSince": "Aqui desde {since}",
  "onboarding.stepWelcome.invitedYou": "Convidou-te",
  "onboarding.stepWelcome.memberSinceRole": "Aqui desde {since} · {role}",
  "onboarding.stepWelcome.vouchFallback":
    "{firstName} é uma pessoa atenciosa e criativa, exatamente quem esperávamos ver por aqui.",
  "onboarding.stepWelcome.body1":
    "Estás aqui porque alguém achou que devias estar.",
  "onboarding.stepWelcome.body2":
    "A QueerPulse é uma comunidade em Lisboa para pessoas LGBTQ+ e para quem cria, trabalha e faz acontecer ao lado delas.",
  "onboarding.stepWelcome.body3":
    "Quem te convidou conhece-te. Agora é contigo: faz deste espaço também o teu.",
  "onboarding.stepWelcome.cta": "Vamos a isto",
  "onboarding.stepWelcome.back": "Voltar",

  "onboarding.stepPhoto.heading": "Mostra <em>quem és</em>",
  "onboarding.stepPhoto.body":
    "Com uma foto e alguns detalhes, as pessoas sentem-se mais à vontade para falar contigo. Podes acrescentar ou mudar isto mais tarde.",
  "onboarding.stepPhoto.captionPreview":
    "Ficou ótima. Toca na foto para a mudar",
  "onboarding.stepPhoto.captionGoogle":
    "Vem da tua conta Google. Toca na foto para a mudar",
  "onboarding.stepPhoto.captionUpload": "Toca para carregar uma foto",
  "onboarding.stepPhoto.uploadAriaLabel": "Carregar uma foto de perfil",
  "onboarding.stepPhoto.photoAlt": "A tua foto de perfil",
  "onboarding.stepPhoto.placeholder": "a tua foto",
  "onboarding.stepPhoto.continue": "Continuar",
  "onboarding.stepPhoto.skip": "Saltar este passo",
  "onboarding.stepPhoto.back": "Voltar",
  "onboarding.stepPhoto.uploadError":
    "Não conseguimos adicionar essa foto. Tenta novamente.",
  "onboarding.stepPhoto.saveError":
    "Não conseguimos guardar isso agora. Tenta novamente.",
  "onboarding.stepPhoto.firstName.label": "Nome próprio",
  "onboarding.stepPhoto.lastName.label": "Apelido",
  "onboarding.stepPhoto.name.helper":
    "É o nome que as outras pessoas vão ver no teu perfil. Veio da tua conta Google, mas podes mudá-lo.",
  "onboarding.stepPhoto.name.helperEmail":
    "É o nome que as outras pessoas vão ver no teu perfil. Podes mudá-lo quando quiseres.",
  "onboarding.stepPhoto.preview.caption":
    "Assim vai ficar o teu cartão de perfil",
  "onboarding.stepPhoto.pronouns.label": "Pronomes",
  "onboarding.stepPhoto.pronouns.helper":
    "Como queres que as pessoas se refiram a ti. É opcional.",
  "onboarding.stepPhoto.pronouns.placeholder": "ex.: they/them",
  "onboarding.stepPhoto.pronouns.quickPickLabel": "Pronomes sugeridos",
  "onboarding.stepPhoto.bio.label": "Uma linha sobre ti",
  "onboarding.stepPhoto.bio.helper":
    "Aparece no teu perfil. Podes mudá-la quando quiseres nas Definições.",
  "onboarding.stepPhoto.bio.placeholder": "Conta um pouco sobre ti",

  "onboarding.stepNorms.heading": "Aqui <em>cuidamos</em> de toda a gente",
  "onboarding.stepNorms.norm.bePresent.title": "Participa com atenção",
  "onboarding.stepNorms.norm.bePresent.desc":
    "Quando entras numa conversa, dá-lhe a tua atenção a sério. Se não te apetecer participar, podes simplesmente seguir em frente.",
  "onboarding.stepNorms.norm.namesPronouns.title": "Respeita nomes e pronomes",
  "onboarding.stepNorms.norm.namesPronouns.desc":
    "Usa o nome e os pronomes que cada pessoa indica. Na dúvida, pergunta: ninguém leva a mal.",
  "onboarding.stepNorms.norm.staysHere.title":
    "O que se partilha aqui, fica aqui",
  "onboarding.stepNorms.norm.staysHere.desc":
    "Há quem partilhe aqui coisas que não conta em mais lado nenhum. Respeita essa confiança.",
  "onboarding.stepNorms.norm.askBeforePhoto.title":
    "Pergunta antes de tirares fotos",
  "onboarding.stepNorms.norm.askBeforePhoto.desc":
    "Nos eventos, pede sempre autorização antes de fotografares alguém, mesmo em zonas comuns.",
  "onboarding.stepNorms.agree":
    "Li e concordo com as <guidelines>Diretrizes da Comunidade</guidelines>",
  "onboarding.stepNorms.readHint":
    "Para continuar, abre as diretrizes e lê-as até ao fim.",
  "onboarding.stepNorms.continue": "Concordar e continuar",
  "onboarding.stepNorms.back": "Voltar",
  "onboarding.stepNorms.control.title": "Tens sempre o controlo",
  "onboarding.stepNorms.control.desc":
    "Podes bloquear, silenciar ou denunciar qualquer pessoa, quando quiseres. <a>Vê como funciona bloquear e silenciar</a>.",

  "onboarding.stepIntents.heading": "O que te traz <em>aqui?</em>",
  "onboarding.stepIntents.hint":
    "Escolhe pelo menos uma opção. Podes escolher várias.",
  "onboarding.stepIntents.continue": "Continuar",
  "onboarding.stepIntents.skip": "Saltar este passo",
  "onboarding.stepIntents.back": "Voltar",
  "onboarding.stepIntents.saveError":
    "Não conseguimos guardar isso agora. Tenta novamente.",
  "onboarding.stepIntents.loadError.title":
    "Não conseguimos carregar <em>as tuas respostas</em>",
  "onboarding.stepIntents.loadError.body":
    "Não conseguimos carregar o que escolheste antes, nem se o querias mostrar no perfil. Tenta novamente, ou salta este passo e trata disso mais tarde nas Definições.",
  "onboarding.stepIntents.visibility.title": "Mostrar isto no meu perfil",
  "onboarding.stepIntents.visibility.descPublic":
    "As outras pessoas vão ver no teu perfil o que procuras.",
  "onboarding.stepIntents.visibility.descPrivate":
    "Só tu vês isto. Podes mostrá-lo quando quiseres nas Definições.",
  // ── Passo 6: o que fazes (StepWork) ─────────────────────────────────────────
  // Guarda a área e a função no próprio perfil, que é o que os filtros do
  // diretório procuram. Opcional: saltar não guarda nada.
  "onboarding.stepWork.heading": "O que <em>fazes?</em>",
  "onboarding.stepWork.hint":
    "Pesquisa a tua profissão ou procura por área. Esta informação é pública e ajuda as pessoas a encontrarem-te no diretório de membros.",
  "onboarding.stepWork.continue": "Continuar",
  "onboarding.stepWork.skip": "Saltar este passo",
  "onboarding.stepWork.back": "Voltar",
  "onboarding.stepWork.saveError":
    "Não conseguimos guardar isso agora. Tenta novamente.",
  "onboarding.saveError.noProfile":
    "Não encontrámos o teu perfil para guardar isto. Atualiza a página e tenta outra vez, e escreve-nos se continuar a acontecer.",
  "onboarding.intent.community": "Comunidade",
  "onboarding.intent.gatherings": "Eventos",
  "onboarding.intent.professional": "Contactos profissionais",
  "onboarding.intent.dating": "Namoro",
  "onboarding.intent.friendship": "Amizade",
  "onboarding.intent.resources": "Recursos e apoio",
  "onboarding.intent.contributing": "Contribuir",
  "onboarding.intent.housing": "Habitação",
  "onboarding.intent.flatmates": "Encontrar colegas de casa",
  "onboarding.intent.activism": "Ativismo",
  "onboarding.intent.creative": "Projetos criativos",
  "onboarding.intent.media": "Media e cultura",
  "onboarding.intent.discussions": "Conversas e debates",
  "onboarding.intent.mentorship": "Mentoria",

  "onboarding.stepCommunities.heading": "Encontra as tuas <em>comunidades</em>",
  "onboarding.stepCommunities.body":
    "Grupos de que podes gostar, com base nos teus interesses.",
  "onboarding.stepCommunities.join": "Entrar",
  "onboarding.stepCommunities.joined": "Já entraste",
  "onboarding.stepCommunities.leave": "Sair da comunidade",
  "onboarding.stepCommunities.requested": "Pedido enviado",
  "onboarding.stepCommunities.joining": "A entrar…",
  "onboarding.stepCommunities.joinedAnnouncement": "Entraste em {name}",
  "onboarding.stepCommunities.leftAnnouncement": "Saíste de {name}",
  "onboarding.stepCommunities.requestedNotice":
    "O teu pedido para entrar em {name} foi enviado à moderação.",
  "onboarding.stepCommunities.continue": "Continuar",
  "onboarding.stepCommunities.skip": "Saltar este passo",
  "onboarding.stepCommunities.back": "Voltar",
  "onboarding.stepCommunities.empty":
    "Ainda não temos sugestões para ti. Podes procurar comunidades e entrar nelas quando quiseres.",

  "onboarding.stepDone.heading": "Agora já fazes <em>parte da comunidade</em>",
  "onboarding.stepDone.cta": "Ir para o Início",
  "onboarding.stepDone.notifications.title": "Fica a par de tudo",
  "onboarding.stepDone.notifications.desc":
    "Recebe no telemóvel notificações de mensagens, convites e lembretes de eventos. Podes mudar isto quando quiseres nas Definições.",
  "onboarding.stepDone.stampFailed.title":
    "Não conseguimos registar que terminaste",
  "onboarding.stepDone.stampFailed.desc":
    "A tua conta está pronta na mesma. Mas, se isto não ficar registado, podemos voltar a mostrar-te estes passos da próxima vez.",
  "onboarding.stepDone.stampFailed.retry": "Tentar de novo",
  "onboarding.quickStart.communities.title": "Descobre comunidades e coletivos",
  "onboarding.quickStart.communities.desc":
    "Grupos organizados à volta de interesses em comum",
  "onboarding.quickStart.businessDirectory.title":
    "Explora o diretório de negócios locais",
  "onboarding.quickStart.businessDirectory.desc":
    "Espaços queer e inclusivos em toda a Lisboa",
  "onboarding.quickStart.forum.title": "Espreita o fórum",
  "onboarding.quickStart.forum.desc": "Perguntas, conselhos e conversas",
  "onboarding.quickStart.gettingStarted.title":
    "Vê a tua lista de primeiros passos",
  "onboarding.quickStart.gettingStarted.desc":
    "Pequenos passos para te sentires em casa",

  // ── `tour.neighbourhood.elsewhere` é o único sobrevivente do Tour de
  //    boas-vindas removido (antigo /welcome-tour, uma superfície morta
  //    "porte fiel"): o `hoodLabel()` de listBusiness.data.ts continua a
  //    resolver a opção "outro sítio" do dropdown de bairro através desta
  //    string partilhada do catálogo. ──
  "tour.neighbourhood.elsewhere": "Outro sítio em Lisboa",

  // ── Primeiros passos — a lista em /account/getting-started. Cada passo é
  //    detetado a partir de dados reais da conta (ver useGettingStarted). ──
  "gettingStarted.eyebrow": "Acabaste de chegar",
  "gettingStarted.title": "Primeiros <em>passos</em>",
  "gettingStarted.lede":
    "Alguns passos para conheceres pessoas e te sentires em casa. Sem pressa: faz pela ordem que quiseres, quando quiseres.",
  "gettingStarted.ledeProgress":
    "Estás a ir bem: já fizeste {done} de {total}. Faltam só alguns para te sentires em casa.",
  "gettingStarted.progress": "{done} de {total} feitos",
  "gettingStarted.levelStrip.eyebrow": "O teu nível",
  "gettingStarted.levelStrip.progress": "{xp} de {xpMax} XP",
  "gettingStarted.levelStrip.hint":
    "Cada passo que fazes dá-te XP para subires de nível.",
  "gettingStarted.levelStrip.hintDone":
    "Continua a explorar a QueerPulse para ganhares mais XP.",
  "gettingStarted.xpSources.eyebrow": "Onde já ganhaste XP",
  "gettingStarted.xpSources.amount": "+{xp} XP",
  "gettingStarted.xpSources.seeAll": "Ver tudo em detalhe",
  "gettingStarted.xpSources.seeBadgesPage": "Ir para a página de Emblemas",
  "gettingStarted.stepXp": "+{xp} XP",
  "gettingStarted.stepXpEarned": "+{xp} XP ganhos",
  // O NOME do emblema e interpolado a partir do catalogo, para nao poder
  // divergir. "emblema" e a palavra da pagina de Emblemas (members:badges),
  // por isso usamo-la aqui em vez de "distintivo" ou "cracha". DES-143.
  "gettingStarted.success.badge": "Ganhaste o emblema {badge}.",
  "gettingStarted.meterAria": "{done} de {total} primeiros passos feitos",
  "gettingStarted.checking": "A verificar o teu progresso…",
  "gettingStarted.doneLabel": "Feito",
  "gettingStarted.steps.profile.title": "Preenche o teu perfil",
  "gettingStarted.steps.profile.desc":
    "Uma foto e umas palavras ajudam as pessoas a reconhecer-te e a meter conversa contigo.",
  "gettingStarted.steps.profile.done": "O teu perfil já tem a tua cara.",
  "gettingStarted.steps.profile.cta": "Editar perfil",
  "gettingStarted.steps.community.title": "Entra numa comunidade",
  "gettingStarted.steps.community.desc":
    "Encontra grupos à tua medida, de clubes de leitura a ativismo ou vida noturna, e junta-te.",
  "gettingStarted.steps.community.done": "Já entraste. Bem-vinde ao grupo.",
  "gettingStarted.steps.community.cta": "Ver comunidades",
  "gettingStarted.steps.persona.title": "Cria uma persona",
  "gettingStarted.steps.persona.desc":
    "Dá um espaço próprio a outro lado de ti: o teu nome de DJ, a tua arte, a tua escrita.",
  "gettingStarted.steps.persona.done": "A tua persona já tem o seu cantinho.",
  "gettingStarted.steps.persona.cta": "Criar uma persona",
  "gettingStarted.steps.vouch.title": "Dá um voto de confiança a alguém",
  "gettingStarted.steps.vouch.desc":
    "Escolhe alguém que conheces e em quem confias. É assim que a rede se mantém próxima e verdadeira.",
  "gettingStarted.steps.vouch.done":
    "Deste um voto de confiança. Obrigade por ajudares a manter a rede verdadeira.",
  "gettingStarted.steps.vouch.cta": "Dar um voto de confiança",
  "gettingStarted.steps.connect.title": "Faz uma conexão",
  "gettingStarted.steps.connect.desc":
    "Fala com alguém que gostavas de conhecer. Depois de criarem uma conexão, podem trocar mensagens.",
  "gettingStarted.steps.connect.done": "Fizeste a tua primeira conexão.",
  "gettingStarted.steps.connect.cta": "Ver membros",
  "gettingStarted.steps.post.title": "Publica pela primeira vez",
  "gettingStarted.steps.post.desc":
    "Diz olá numa comunidade onde entraste. Sem pressão: uma frase chega.",
  "gettingStarted.steps.post.done": "Já disseste o teu primeiro olá.",
  "gettingStarted.steps.post.cta": "Abrir uma comunidade",
  "gettingStarted.allDone.title": "Está tudo",
  "gettingStarted.allDone.em": "pronto",
  "gettingStarted.allDone.body":
    "Já fizeste o essencial. Agora explora o resto da QueerPulse com calma.",
  "gettingStarted.allDone.cta": "Explorar a QueerPulse",
  "gettingStarted.sideQuests.eyebrow": "A seguir",
  "gettingStarted.sideQuests.title": "Mais <em>desafios</em>",
  "gettingStarted.sideQuests.lede":
    "Agora que já estás à vontade, há mais coisas para experimentares. Cada uma dá-te um emblema ou uma vantagem no fim.",
  "gettingStarted.sideQuests.cta": "Começar",
  "gettingStarted.sideQuests.showMore": "Mostrar mais {count}",
  "requestInvite.codeStep.lead":
    "Antes de o teu pedido chegar à nossa equipa, confirma que este email é teu.",
  "requestInvite.codeStep.verifyCta":
    "Verificar o código e enviar o meu pedido",
  "requestInvite.codesOff.title":
    "Os pedidos de convite estão em pausa por agora",
  "requestInvite.codesOff.body":
    "Confirmamos cada pedido com um código enviado para o teu email, e neste momento não conseguimos enviar esses códigos. Volta a tentar daqui a pouco.",
  "requestInvite.codeError.emailCodeUnavailable":
    "Neste momento não conseguimos enviar códigos de confirmação, por isso o teu pedido ainda não pode seguir. Tenta outra vez daqui a pouco.",
  "requestInvite.codeError.codeAlreadyUsed":
    "Este código já foi usado. Pede um código novo para enviares o teu pedido.",
  "requestInvite.codeError.networkBusy":
    "Foram pedidos muitos códigos a partir desta rede. Podes tentar outra vez às {time}.",
  "signIn.notice.invalidState.title": "Este início de sessão expirou",
  "signIn.notice.invalidState.body":
    "O início de sessão começou há mais de 10 minutos ou noutro navegador, por isso parámos para proteger a tua conta. Começa outra vez a partir desta página.",
  "signIn.notice.adminPolicy.title": "A tua organização bloqueia esta app",
  "signIn.notice.adminPolicy.body":
    "O administrador do teu Google Workspace não permite o QueerPulse nesta conta. Pede-lhe para o autorizar ou inicia sessão com uma conta Google pessoal.",
  "signIn.notice.googleServerError.title": "A Google teve um erro",
  "signIn.notice.googleServerError.body":
    "A Google reportou um problema do lado dela enquanto iniciava a tua sessão. Nada foi alterado. Tenta outra vez daqui a pouco.",
  "signIn.notice.googleUnavailable.title":
    "O início de sessão com Google está ocupado",
  "signIn.notice.googleUnavailable.body":
    "A Google pediu-nos para tentar mais tarde. Espera uns minutos e tenta outra vez.",
  "signIn.notice.googleSetup.title":
    "O início de sessão com Google precisa de uma correção do nosso lado",
  "signIn.notice.googleSetup.body":
    "A Google recusou a forma como lhe pedimos para iniciar a tua sessão. Isso é connosco. Tenta outra vez mais tarde.",
  "signIn.notice.rateLimited.title": "Demasiadas tentativas de entrar",
  "signIn.notice.rateLimited.body":
    "Chegaram demasiadas tentativas de entrar a partir desta ligação em pouco tempo. Espera uns minutos e tenta outra vez.",
  "signIn.notice.platformLocked.title":
    "A QueerPulse está em pausa para manutenção",
  "signIn.notice.platformLocked.body":
    "A nossa equipa pôs a QueerPulse em pausa para manutenção, por isso não dá para entrar por agora. Tenta mais tarde.",
  "signIn.notice.internalError.title": "A entrada falhou do nosso lado",
  "signIn.notice.internalError.body":
    "O nosso servidor falhou ao concluir a tua entrada. Nada foi alterado. Tenta outra vez daqui a pouco.",
  "requestInvite.codesOffSub":
    "O QueerPulse cresce através de confiança. A forma mais certa de entrar é receberes um voto de confiança de uma pessoa que já cá está, por isso se conheces alguém aqui, pede-lhe um convite.",
};
