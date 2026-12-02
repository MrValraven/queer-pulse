import type { UseQueryResult } from "@tanstack/react-query";
import { Button, Spinner } from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { useSubprofiles } from "../../../subprofiles/api/useSubprofiles";
import type { CinemaTerms } from "../../api/cinema.types";
import { FORMAT_LABEL_KEYS, languageName } from "../../cinemaLabels";
import { cinemaErrorMessageKeyOf } from "../../cinemaErrors.data";
import { FbHead } from "../../CinemaSubmitParts";
import styles from "../../CinemaSubmitPage.module.css";
import liveStyles from "./LiveSubmit.module.css";
import {
  liveCountryLabel,
  liveLanguageLabel,
  type LiveSubmitDraft,
} from "./liveSubmitForm";
import { LiveTermsText } from "./LiveTermsText";

interface ReviewRowProps {
  fieldLabel: string;
  value: string;
  onEdit: () => void;
}

function ReviewRow({ fieldLabel, value, onEdit }: ReviewRowProps) {
  const { t } = useTranslation();
  const isEmpty = value.trim() === "";
  const editLabel = t("cinema:submit.review.editCta");
  return (
    <div className={styles.reviewRow}>
      <span className={styles.rvK}>{fieldLabel}</span>
      <span
        className={[styles.rvV, isEmpty && styles.rvEmpty]
          .filter(Boolean)
          .join(" ")}
      >
        {isEmpty ? t("cinema:submit.review.value.notAddedYet") : value}
      </span>
      <Button
        variant="quiet"
        size="sm"
        onClick={onEdit}
        aria-label={`${editLabel} ${fieldLabel}`}
      >
        {editLabel}
      </Button>
    </div>
  );
}

/** The current agreement, or the named reason it did not load with a retry. */
function ReviewTerms({ terms }: { terms: UseQueryResult<CinemaTerms> }) {
  const { t } = useTranslation();
  if (terms.data) return <LiveTermsText terms={terms.data} />;
  if (terms.isError) {
    const copy = cinemaErrorMessageKeyOf(terms.error);
    return (
      <p className={liveStyles.termsState}>
        {t(copy.key, copy.values)}{" "}
        <Button variant="ghost" size="sm" onClick={() => void terms.refetch()}>
          {t("cinema:live.error.retry")}
        </Button>
      </p>
    );
  }
  return <Spinner />;
}

interface LiveSubmitReviewProps {
  draft: LiveSubmitDraft;
  terms: UseQueryResult<CinemaTerms>;
  onEdit: (step: number) => void;
}

/** Step 4: every answer with a way back to change it, then the agreement the
 * member accepts by sending, shown verbatim from the server. */
export function LiveSubmitReview({
  draft,
  terms,
  onEdit,
}: LiveSubmitReviewProps) {
  const { t, language } = useTranslation();
  const personas = useSubprofiles();
  const persona = personas.data?.find(
    (candidate) => candidate.id === draft.personaId,
  );
  const runtimeLabel = draft.runtimeMinutes.trim()
    ? t("cinema:submit.review.value.runtimeMinutes", {
        minutes: draft.runtimeMinutes.trim(),
      })
    : "";
  const notesCount = draft.contentNotes.filter(
    (note) => note.topic.trim() !== "",
  ).length;
  const captionsValue = [
    t(`cinema:live.submit.captions.${draft.captionAvailability}.label`),
    ...(draft.captionAvailability === "have"
      ? draft.captionLanguages.map((code) => languageName(code, language))
      : []),
  ].join(", ");
  const editFilm = () => onEdit(0);
  const rows: (ReviewRowProps & { rowId: string })[] = [
    {
      rowId: "persona",
      fieldLabel: t("cinema:live.submit.field.persona.label"),
      value: persona
        ? persona.displayName
        : t("cinema:live.submit.field.persona.none"),
      onEdit: editFilm,
    },
    {
      rowId: "title",
      fieldLabel: t("cinema:submit.review.field.title"),
      value: draft.title.trim(),
      onEdit: editFilm,
    },
    {
      rowId: "director",
      fieldLabel: t("cinema:live.submit.field.directorName.label"),
      value: draft.directorName.trim(),
      onEdit: editFilm,
    },
    {
      rowId: "yearRuntime",
      fieldLabel: t("cinema:submit.review.field.yearRuntime"),
      value: [draft.year.trim(), runtimeLabel].filter(Boolean).join(", "),
      onEdit: editFilm,
    },
    {
      rowId: "format",
      fieldLabel: t("cinema:submit.review.field.format"),
      value: draft.format ? t(FORMAT_LABEL_KEYS[draft.format]) : "",
      onEdit: editFilm,
    },
    {
      rowId: "origin",
      fieldLabel: t("cinema:submit.review.field.origin"),
      value: [
        liveCountryLabel(draft.country, language, t),
        liveLanguageLabel(draft.language, language, t),
      ].join(", "),
      onEdit: editFilm,
    },
    {
      rowId: "notes",
      fieldLabel: t("cinema:submit.review.field.contentNotes"),
      value: notesCount
        ? t("cinema:submit.review.value.notesAdded", { count: notesCount })
        : "",
      onEdit: editFilm,
    },
    {
      rowId: "poster",
      fieldLabel: t("cinema:submit.review.field.poster"),
      value: draft.posterKey ? t("cinema:submit.review.value.yes") : "",
      onEdit: editFilm,
    },
    draft.filmDelivery === "upload"
      ? {
          rowId: "filmFile",
          fieldLabel: t("cinema:live.submit.review.filmFile"),
          value: draft.filmFile?.name ?? "",
          onEdit: editFilm,
        }
      : {
          rowId: "screener",
          fieldLabel: t("cinema:submit.review.field.screener"),
          value: draft.screenerUrl.trim(),
          onEdit: editFilm,
        },
    {
      rowId: "captions",
      fieldLabel: t("cinema:submit.review.field.captions"),
      value: captionsValue,
      onEdit: () => onEdit(1),
    },
    {
      rowId: "rights",
      fieldLabel: t("cinema:submit.review.field.rightsConfirmed"),
      value: draft.rightsConfirmed ? t("cinema:submit.review.value.yes") : "",
      onEdit: () => onEdit(2),
    },
  ];

  return (
    <div className={styles.formBlock}>
      <FbHead
        num={4}
        heading={
          <Translation
            i18nKey="cinema:live.submit.review.heading"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.submit.review.sub")}
      />
      <div className={styles.reviewList}>
        {rows.map(({ rowId, ...row }) => (
          <ReviewRow key={rowId} {...row} />
        ))}
      </div>
      <section className={liveStyles.reviewTerms}>
        <h2 className={liveStyles.reviewTermsTitle}>
          {t("cinema:live.submit.review.termsTitle")}
        </h2>
        <ReviewTerms terms={terms} />
      </section>
    </div>
  );
}
