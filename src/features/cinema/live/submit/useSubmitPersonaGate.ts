import { useState } from "react";
import type { LiveSubmitPersonaGateStatus } from "./LiveSubmitPersonaGate";
import type { LiveSubmitForm } from "./liveSubmitForm";
import { useFilmPersonas } from "./useFilmPersonas";

export interface SubmitPersonaGate {
  /** What stands in for the wizard, or null once the wizard can show. */
  gateStatus: LiveSubmitPersonaGateStatus | null;
  isAtPersonaCap: boolean;
  isRetrying: boolean;
  retry: () => void;
  /** Credits a persona just created from the gate and opens the wizard. */
  creditCreatedPersona: (personaId: string) => void;
}

/**
 * Whether the submit wizard can show, and which persona it credits. The
 * wizard needs a film or video persona: until the member's personas have
 * loaded and one exists, the gate holds its place. Once the wizard shows, a
 * draft with no persona, or with one that is no longer a film or video
 * persona, takes the first film persona. A persona created from the gate
 * counts straight away, before the personas read comes back with it.
 */
export function useSubmitPersonaGate(form: LiveSubmitForm): SubmitPersonaGate {
  const { personas, filmPersonas, isAtPersonaCap } = useFilmPersonas();
  const [createdPersonaId, setCreatedPersonaId] = useState<string | null>(null);
  const { draft, set } = form;

  const creditablePersonaIds = filmPersonas.map((persona) => persona.id);
  if (
    createdPersonaId !== null &&
    !creditablePersonaIds.includes(createdPersonaId)
  )
    creditablePersonaIds.push(createdPersonaId);

  const hasPersonas = personas.data !== undefined;
  const isDraftPersonaCreditable =
    draft.personaId !== null && creditablePersonaIds.includes(draft.personaId);
  const preselectedPersonaId = creditablePersonaIds[0] ?? null;
  // Adjusting state during render: React re-renders at once with the persona
  // set, and the comparison settles after that one pass.
  if (
    hasPersonas &&
    !isDraftPersonaCreditable &&
    draft.personaId !== preselectedPersonaId
  )
    set("personaId", preselectedPersonaId);

  let gateStatus: LiveSubmitPersonaGateStatus | null = null;
  if (!hasPersonas) gateStatus = personas.isError ? "error" : "loading";
  else if (creditablePersonaIds.length === 0) gateStatus = "none";

  return {
    gateStatus,
    isAtPersonaCap,
    isRetrying: personas.isFetching,
    retry: () => void personas.refetch(),
    creditCreatedPersona: (personaId) => {
      setCreatedPersonaId(personaId);
      set("personaId", personaId);
    },
  };
}
