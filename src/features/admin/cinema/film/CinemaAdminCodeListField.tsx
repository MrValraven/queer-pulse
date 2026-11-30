import { useId, useState, type KeyboardEvent } from "react";
import { FiX } from "react-icons/fi";
import { Button, Collapse, IconButton } from "../../../../shared/components/ui";
import { intlLocale } from "../../../../shared/i18n/locale";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { CINEMA_PATTERNS } from "../../../cinema/api/cinema.types";
import {
  codeDisplayNameOf,
  type CinemaCodeMode as CodeMode,
} from "./cinemaAdminFilmForm";
import styles from "./CinemaAdminFilmEditor.module.css";

const HINT_KEY: Record<CodeMode, string> = {
  region: "admin:cinema.metadata.countriesHint",
  language: "admin:cinema.metadata.spokenLanguagesHint",
};

const ADD_KEY: Record<CodeMode, string> = {
  region: "admin:cinema.codes.add",
  language: "admin:cinema.codes.addLanguage",
};

const INVALID_KEY: Record<CodeMode, string> = {
  region: "admin:cinema.codes.invalidRegion",
  language: "admin:cinema.codes.invalidLanguage",
};

const PATTERN: Record<CodeMode, RegExp> = {
  region: CINEMA_PATTERNS.country,
  language: CINEMA_PATTERNS.spokenLanguage,
};

/** A country code reads uppercase, a language code lowercase. */
function normalisedCodeOf(text: string, mode: CodeMode): string {
  const trimmedText = text.trim();
  return mode === "region"
    ? trimmedText.toUpperCase()
    : trimmedText.toLowerCase();
}

/** Names codes in the reader's language. */
function useCodeNames(mode: CodeMode): (code: string) => string {
  const { language } = useTranslation();
  const locale = intlLocale(language);
  return (code: string) => codeDisplayNameOf(code, mode, locale);
}

/**
 * A list of two-letter codes: type one, press Enter or Add, and it joins the
 * list as a named chip. An invalid code, a repeat or a full list names why
 * under the field and the list stays as it was.
 */
export function CinemaAdminCodeListField({
  label,
  mode,
  values,
  max,
  onChange,
  isInvalid,
  errorId,
}: {
  label: string;
  mode: CodeMode;
  values: string[];
  max: number;
  onChange: (values: string[]) => void;
  /** The form's own error for this list; marks the input so the form's
   *  focus-first-invalid step lands here. */
  isInvalid?: true;
  /** Id of the form's error line for this list. */
  errorId?: string;
}) {
  const { t } = useTranslation();
  const nameOf = useCodeNames(mode);
  const inputId = useId();
  const hintId = useId();
  const problemId = useId();
  const [draft, setDraft] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  function addDraft() {
    const code = normalisedCodeOf(draft, mode);
    if (code === "") return;
    if (!PATTERN[mode].test(code)) {
      setProblem(t(INVALID_KEY[mode], { code: draft.trim() }));
      return;
    }
    if (values.includes(code)) {
      setProblem(t("admin:cinema.codes.duplicate", { name: nameOf(code) }));
      return;
    }
    if (values.length >= max) {
      setProblem(t("admin:cinema.codes.full", { max }));
      return;
    }
    onChange([...values, code]);
    setDraft("");
    setProblem(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addDraft();
  }

  return (
    <div className={styles.codeField}>
      <label htmlFor={inputId} className={styles.fieldLabel}>
        {label}
      </label>
      <div className={styles.codeEntry}>
        <input
          id={inputId}
          type="text"
          className={styles.codeInput}
          value={draft}
          maxLength={2}
          autoComplete="off"
          aria-invalid={problem !== null || isInvalid ? true : undefined}
          aria-describedby={[
            hintId,
            problem !== null ? problemId : null,
            errorId,
          ]
            .filter(Boolean)
            .join(" ")}
          onChange={(event) => {
            setDraft(event.target.value);
            setProblem(null);
          }}
          onKeyDown={handleKeyDown}
        />
        <Button type="button" variant="ghost" size="sm" onClick={addDraft}>
          {t(ADD_KEY[mode])}
        </Button>
      </div>
      <p id={hintId} className={styles.fieldHint}>
        {t(HINT_KEY[mode])}
      </p>
      <Collapse isOpen={problem !== null}>
        <p id={problemId} className={styles.fieldError} role="alert">
          {problem}
        </p>
      </Collapse>
      <Collapse isOpen={values.length > 0}>
        <ul className={styles.codeChips} aria-label={label}>
          {values.map((code) => (
            <li key={code} className={styles.codeChip}>
              <span>{nameOf(code)}</span>
              <IconButton
                size="sm"
                aria-label={t("admin:cinema.codes.remove", {
                  name: nameOf(code),
                })}
                onClick={() =>
                  onChange(values.filter((entry) => entry !== code))
                }
              >
                <FiX aria-hidden />
              </IconButton>
            </li>
          ))}
        </ul>
      </Collapse>
    </div>
  );
}
