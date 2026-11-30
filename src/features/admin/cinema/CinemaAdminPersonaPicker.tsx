import { useId, useState } from "react";
import { AnimatePresence } from "motion/react";
import {
  Button,
  Collapse,
  CollapseListItem,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { initialsFromName } from "../../../shared/lib/initials";
import {
  CINEMA_LIMITS,
  type CinemaPersonaRef,
} from "../../cinema/api/cinema.types";
import { KIND_LABEL_KEYS } from "../../subprofiles/subprofile-kinds";
import { AdminAvatar, AdminChip } from "../ui";
import { cinemaFailureLine } from "./cinemaAdmin.model";
import { useCinemaAdminPersonaSearch } from "./hooks/useCinemaAdminPersonaSearch";
import css from "./film/CinemaAdminFilmParts.module.css";

const KIND_LABEL_KEY_BY_KIND: Readonly<Record<string, string | undefined>> =
  KIND_LABEL_KEYS;

const alwaysPickable = () => true;

/** Search listenable personas by name or handle for a credit or a curator
 *  seat. `kind` narrows the search to one persona kind; `excludeIds` leaves
 *  personas already chosen out of the list. A persona `isPickable` refuses
 *  stays in the list, disabled, with the reason beside it. */
export function CinemaAdminPersonaPicker({
  kind,
  label,
  onPick,
  isPickable = alwaysPickable,
  excludeIds = [],
}: {
  kind: string | null;
  label: string;
  onPick: (persona: CinemaPersonaRef) => void;
  isPickable?: (persona: CinemaPersonaRef) => boolean;
  excludeIds?: readonly string[];
}) {
  const { t } = useTranslation();
  const fieldId = useId();
  const noteId = useId();
  const [query, setQuery] = useState("");
  const search = useCinemaAdminPersonaSearch(query, kind);
  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;
  const results = (search.data ?? []).filter(
    (persona) => !excludeIds.includes(persona.id),
  );
  const isEmpty =
    hasQuery && search.isSuccess && !search.isFetching && results.length === 0;
  const failureLine = search.isError
    ? cinemaFailureLine(
        t,
        "admin:cinema.personaPicker.searchFailed",
        search.error,
      )
    : null;

  return (
    <div className={css.picker}>
      <label htmlFor={fieldId} className={css.fieldLabel}>
        {label}
      </label>
      <input
        id={fieldId}
        type="search"
        className={css.textInput}
        value={query}
        maxLength={CINEMA_LIMITS.searchQueryMax}
        aria-describedby={noteId}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p id={noteId} className={css.fieldHint}>
        {t("admin:cinema.personaPicker.listenableNote")}
      </p>
      <div role="status">
        <Collapse isOpen={isEmpty}>
          <p className={css.fieldHint}>
            {t("admin:cinema.personaPicker.noResults", {
              query: trimmedQuery,
            })}
          </p>
        </Collapse>
      </div>
      <Collapse isOpen={hasQuery && failureLine !== null}>
        <p className={css.error} role="alert">
          {failureLine}
        </p>
      </Collapse>
      <Collapse isOpen={hasQuery && results.length > 0}>
        <ul className={css.results}>
          <AnimatePresence initial={false}>
            {results.map((persona) => (
              <CollapseListItem key={persona.id}>
                <PersonaResult
                  persona={persona}
                  isPickable={isPickable(persona)}
                  onPick={() => onPick(persona)}
                />
              </CollapseListItem>
            ))}
          </AnimatePresence>
        </ul>
      </Collapse>
    </div>
  );
}

/** One persona: avatar, name, handle and kind, and why it cannot be picked
 *  when it cannot. */
function PersonaResult({
  persona,
  isPickable,
  onPick,
}: {
  persona: CinemaPersonaRef;
  isPickable: boolean;
  onPick: () => void;
}) {
  const { t } = useTranslation();
  const reasonId = useId();
  const kindLabelKey = KIND_LABEL_KEY_BY_KIND[persona.kind];
  return (
    <Button
      variant="quiet"
      className={css.result}
      aria-disabled={!isPickable || undefined}
      aria-describedby={isPickable ? undefined : reasonId}
      onClick={() => {
        if (isPickable) onPick();
      }}
    >
      <AdminAvatar
        size="sm"
        initials={initialsFromName(persona.name, "?")}
        src={persona.avatarUrl ?? undefined}
        alt=""
      />
      <span className={css.resultText}>
        <span className={css.resultName}>{persona.name}</span>
        <span className={css.resultMeta}>
          @{persona.handle} · {kindLabelKey ? t(kindLabelKey) : persona.kind}
        </span>
      </span>
      {!isPickable && (
        <span id={reasonId}>
          <AdminChip tone="warn">
            {t("admin:cinema.personaPicker.notLinkable")}
          </AdminChip>
        </span>
      )}
    </Button>
  );
}
