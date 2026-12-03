import { useMemo } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { SubprofileView } from "../../../subprofiles/api/subprofiles.adapters";
import { useSubprofiles } from "../../../subprofiles/api/useSubprofiles";
import { MAX_SUBPROFILES } from "../../../subprofiles/mySubprofiles.data";
import { isCinemaSubmissionPersonaKind } from "../../api/cinema.types";

export interface FilmPersonas {
  /** The member's own personas read, of every kind. */
  personas: UseQueryResult<SubprofileView[]>;
  /** The personas a film can credit: film and video kinds only. */
  filmPersonas: SubprofileView[];
  /** Every persona slot is taken, so a create would be refused. */
  isAtPersonaCap: boolean;
}

/** The member's film and video personas, the only ones a film can credit. */
export function useFilmPersonas(): FilmPersonas {
  const personas = useSubprofiles();
  const ownedPersonas = personas.data;
  const filmPersonas = useMemo(
    () =>
      (ownedPersonas ?? []).filter((persona) =>
        isCinemaSubmissionPersonaKind(persona.kind),
      ),
    [ownedPersonas],
  );
  const isAtPersonaCap = (ownedPersonas?.length ?? 0) >= MAX_SUBPROFILES;
  return { personas, filmPersonas, isAtPersonaCap };
}
