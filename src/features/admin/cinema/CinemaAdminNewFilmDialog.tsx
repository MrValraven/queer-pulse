import { useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Collapse,
  FormField,
  Modal,
  RadioCardGroup,
  Select,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  CINEMA_FORMATS,
  CINEMA_LIMITS,
  CINEMA_TITLE_KINDS,
  type CinemaFormat,
  type CinemaTitleKind,
} from "../../cinema/api/cinema.types";
import { adminCinemaFilmPath } from "../../cinema/cinemaPaths";
import {
  CINEMA_FORMAT_LABEL_KEY,
  CINEMA_TITLE_KIND_LABEL_KEY,
  cinemaFailureLine,
} from "./cinemaAdmin.model";
import { useCreateCinemaAdminTitle } from "./hooks/useCinemaAdminTitleMutations";
import css from "./CinemaAdminPage.module.css";

function isCinemaFormat(value: string | null): value is CinemaFormat {
  return (CINEMA_FORMATS as readonly string[]).includes(value ?? "");
}

/** Adds a film: kind, title (1 to 200) and an optional format. The film starts
 *  as a draft; staff land on its editor. A refusal names its cause inline. */
export function CinemaAdminNewFilmDialog({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const create = useCreateCinemaAdminTitle();
  const kindLabelId = useId();
  const titleInputRef = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<CinemaTitleKind>("film");
  const [titleText, setTitleText] = useState("");
  const [format, setFormat] = useState<CinemaFormat | null>(null);
  const [isTitleMissing, setIsTitleMissing] = useState(false);
  const [failureLine, setFailureLine] = useState<string | null>(null);

  function submit() {
    if (create.isPending) return;
    const trimmedTitle = titleText.trim();
    setIsTitleMissing(trimmedTitle === "");
    if (trimmedTitle === "") {
      titleInputRef.current?.focus();
      return;
    }
    setFailureLine(null);
    create.mutate(
      {
        kind,
        title: trimmedTitle,
        ...(format === null ? {} : { format }),
      },
      {
        onSuccess: (created) => {
          onClose();
          void navigate(adminCinemaFilmPath(created.id));
        },
        onError: (cause) =>
          setFailureLine(
            cinemaFailureLine(t, "admin:cinema.newFilm.createFailed", cause),
          ),
      },
    );
  }

  return (
    <Modal
      title={t("admin:cinema.newFilm.title")}
      onClose={onClose}
      initialFocusRef={titleInputRef}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {t("admin:common.cancel")}
          </Button>
          <Button
            variant="primary"
            aria-disabled={create.isPending || undefined}
            aria-busy={create.isPending || undefined}
            onClick={submit}
          >
            {t("admin:cinema.newFilm.createCta")}
          </Button>
        </>
      }
    >
      <form
        className={css.dialogForm}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <div>
          <p id={kindLabelId} className={css.fieldLabel}>
            {t("admin:cinema.newFilm.kindLabel")}
          </p>
          <RadioCardGroup
            value={kind}
            onChange={setKind}
            ariaLabelledBy={kindLabelId}
            ariaLabel={t("admin:cinema.newFilm.kindLabel")}
            className={css.kindGroup}
            optionClassName={css.kindOption}
            checkedClassName={css.kindOptionOn}
            options={CINEMA_TITLE_KINDS.map((option) => ({
              id: option,
              render: t(CINEMA_TITLE_KIND_LABEL_KEY[option]),
            }))}
          />
        </div>
        <FormField
          label={t("admin:cinema.newFilm.titleLabel")}
          required
          error={
            isTitleMissing ? t("admin:cinema.newFilm.titleRequired") : null
          }
        >
          <input
            ref={titleInputRef}
            className={css.textInput}
            type="text"
            value={titleText}
            maxLength={CINEMA_LIMITS.titleMax}
            onChange={(event) => setTitleText(event.target.value)}
          />
        </FormField>
        <FormField label={t("admin:cinema.newFilm.formatLabel")}>
          <Select
            value={format}
            clearable
            placeholder={t("admin:cinema.newFilm.formatNone")}
            options={CINEMA_FORMATS.map((option) => ({
              value: option,
              label: t(CINEMA_FORMAT_LABEL_KEY[option]),
            }))}
            onChange={(next) => setFormat(isCinemaFormat(next) ? next : null)}
          />
        </FormField>
        <Collapse isOpen={failureLine !== null}>
          <p className={css.error} role="alert">
            {failureLine}
          </p>
        </Collapse>
      </form>
    </Modal>
  );
}
