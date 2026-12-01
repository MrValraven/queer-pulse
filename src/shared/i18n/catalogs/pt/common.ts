import type { Catalog } from "../../types";

/**
 * European Portuguese (pt-PT), inclusive/gender-neutral per spec 13.
 * Strategy: neutral rephrasing first, warm second person, and -e/elu neutral
 * forms where the member is addressed directly (e.g. "bem-vinde"). We avoid
 * masculine-default "neutrals" (e.g. "Members" → "Pessoas", "member" →
 * "pessoa"); see docs glossary. Reviewed-authoring workflow: see README.
 */
export const common: Catalog = {
  // Brand

  // Primary CTAs (imperativo na segunda pessoa, evita marcação de género)
  "cta.back": "Voltar",
  "cta.backHome": "Voltar ao início",
  "cta.signIn": "Entrar",
  "cta.search": "Pesquisar",

  // CTA partilhado "Junta-te à QueerPulse" (JoinCta): uma etiqueta por origem do pedido
  "joinCta.label": "Junta-te à QueerPulse",
  "joinCta.label.navbar": "Pedir para entrar",
  "joinCta.label.members": "Junta-te à QueerPulse para conhecer membros",
  "joinCta.label.personas": "Junta-te à QueerPulse para explorar personas",
  "joinCta.label.housing":
    "Junta-te à QueerPulse para ver o quadro de habitação",
  "joinCta.label.network": "Junta-te à rede QueerPulse",
  "joinCta.label.employerReviews":
    "Junta-te à QueerPulse para ler avaliações de empregadores",
  "joinCta.label.events": "Junta-te à QueerPulse para ver todos os eventos",
  "joinCta.label.communities":
    "Junta-te à QueerPulse para encontrar as tuas comunidades",
  "joinCta.label.care":
    "Junta-te à QueerPulse para encontrar cuidados com preços ajustados",
  "joinCta.label.peerSupport":
    "Junta-te à QueerPulse para encontrar apoio entre pares",
  "joinCta.label.forum": "Junta-te à QueerPulse para ler o fórum",
  "joinCta.label.rsvp": "Junta-te à QueerPulse para confirmar presença",
  "joinCta.label.fullProfile":
    "Junta-te à QueerPulse para ver o perfil completo",
  "joinCta.label.seeEvent": "Junta-te à QueerPulse para ver este evento",
  "joinCta.label.messageMember": "Junta-te à QueerPulse para escrever a {name}",
  "joinCta.label.meetMember": "Junta-te à QueerPulse para conhecer {name}",

  // Seletor de idioma
  "language.label": "Idioma",
  "language.en": "English",
  "language.pt": "Português",

  // Falhas de escrita otimista, mostradas quando um guardar/remover é revertido
  // porque a chamada à API falhou (SavedProvider, DraftsProvider).
  "toast.saveFailed":
    "Não foi possível guardar. Verifica a ligação e tenta de novo.",
  "toast.removeFailed":
    "Não foi possível atualizar. Verifica a ligação e tenta de novo.",

  // Estado de erro de carregamento (falha de fetch em modo live), reutilizável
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
