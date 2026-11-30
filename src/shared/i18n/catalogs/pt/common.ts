import type { Catalog } from "../../types";

/**
 * European Portuguese (pt-PT), inclusive/gender-neutral per spec 13.
 * Strategy: neutral rephrasing first, warm second person, and -e/elu neutral
 * forms where the member is addressed directly (e.g. "bem-vinde"). We avoid
 * masculine-default "neutrals" — e.g. "Members" → "Pessoas", "member" →
 * "pessoa" — see docs glossary. Reviewed-authoring workflow: see README.
 */
export const common: Catalog = {
  // Brand

  // Primary CTAs (imperativo na segunda pessoa — evita marcação de género)
  "cta.backHome": "Voltar ao início",
  "cta.signIn": "Entrar",
  "cta.search": "Pesquisar",

  // CTA partilhado "Pedir para entrar" (JoinCta): uma etiqueta por origem do pedido
  "joinCta.label": "Pedir para entrar",
  "joinCta.nextStep":
    "Umas perguntas, lidas pela nossa equipa, resposta em poucos dias",
  "joinCta.label.members": "Pedir para entrar e conhecer membros",
  "joinCta.label.personas": "Pedir para entrar e explorar personas",
  "joinCta.label.housing": "Pedir para entrar e ver o quadro de habitação",
  "joinCta.label.network": "Pedir para entrar na rede",
  "joinCta.label.employerReviews":
    "Pedir para entrar e ler avaliações de empregadores",
  "joinCta.label.events": "Pedir para entrar e ver todos os eventos",
  "joinCta.label.communities":
    "Pedir para entrar e encontrar as tuas comunidades",
  "joinCta.label.care":
    "Pedir para entrar e encontrar cuidados com preços ajustados",
  "joinCta.label.peerSupport":
    "Pedir para entrar e encontrar apoio entre pares",
  "joinCta.label.forum": "Pedir para entrar e ler o fórum",
  "joinCta.label.rsvp": "Pedir para entrar e confirmar presença",
  "joinCta.label.fullProfile": "Pedir para entrar e ver o perfil completo",
  "joinCta.label.seeEvent": "Pedir para entrar e ver este evento",
  "joinCta.label.messageMember": "Pedir para entrar e escrever a {name}",
  "joinCta.inlineStart.label": "Como te devemos chamar?",
  "joinCta.inlineStart.placeholder": "O teu nome",
  "joinCta.inlineStart.cta": "Começar o meu pedido",

  // Seletor de idioma
  "language.label": "Idioma",
  "language.en": "English",
  "language.pt": "Português",

  // Falhas de escrita otimista — mostradas quando um guardar/remover é revertido
  // porque a chamada à API falhou (SavedProvider, DraftsProvider).
  "toast.saveFailed":
    "Não foi possível guardar. Verifica a ligação e tenta de novo.",
  "toast.removeFailed":
    "Não foi possível atualizar. Verifica a ligação e tenta de novo.",

  // Estado de erro de carregamento (falha de fetch em modo live) — reutilizável
  // por páginas que trocam todo o conteúdo por um erro com repetição, em vez de
  // um vazio-falso ou um esqueleto eterno (eventos, comunidade, moderação).
  "error.title": "Algo correu mal",
  "error.description":
    "Não foi possível carregar isto agora. Verifica a ligação e tenta de novo.",
  "error.retry": "Tentar de novo",
  // ENG-501: a linha no rodapé quando só a PRÓXIMA página de uma lista falhou.
  "error.loadMore": "Não conseguimos carregar mais agora.",

  // Exemplos de interpolação + pluralização ("bem-vinde": forma neutra -e)
  "greeting.welcome": "Bem-vinde de volta, {name}",
  "members.count_one": "{count} pessoa",
  "members.count_other": "{count} pessoas",

  // Ligação real da inspeção da Rede de Confiança para a fila de moderação
  // (substitui dois botões de falso sucesso que só mostravam uma notificação).
  // Fica aqui, não em admin.ts, que outra alteração desta ronda já ocupa.
  "cta.openModerationQueue": "Abrir na fila de moderação",
  "toast.openedModerationQueue":
    "Abrimos as denúncias de {name} na fila de moderação.",
  "member.inactiveLabel": "[membro desativado]",
};
