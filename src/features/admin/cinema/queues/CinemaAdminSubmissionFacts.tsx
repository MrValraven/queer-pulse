import type { ReactNode } from "react";
import { FiExternalLink } from "react-icons/fi";
import { Link } from "react-router-dom";
import { routes } from "../../../../app/routeMap";
import {
  Button,
  DetailRows,
  ImageSlot,
  type DetailRow,
} from "../../../../shared/components/ui";
import { useFormat } from "../../../../shared/i18n/format";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type {
  AdminCinemaSubmission,
  CinemaMemberRef,
} from "../../../cinema/api/cinema.types";
import {
  CINEMA_CAPTION_AVAILABILITY_LABEL_KEY,
  CINEMA_FORMAT_LABEL_KEY,
} from "../cinemaAdmin.model";
import css from "./CinemaAdminQueues.module.css";

const SECONDS_PER_MINUTE = 60;

/** Literal catalog keys for the fact labels, so a grep finds each one. */
const FACT_LABEL_KEY = {
  submitter: "admin:cinema.submissions.facts.submitter",
  director: "admin:cinema.submissions.facts.director",
  persona: "admin:cinema.submissions.facts.persona",
  originalTitle: "admin:cinema.submissions.facts.originalTitle",
  year: "admin:cinema.submissions.facts.year",
  runtime: "admin:cinema.submissions.facts.runtime",
  country: "admin:cinema.submissions.facts.country",
  language: "admin:cinema.submissions.facts.language",
  format: "admin:cinema.submissions.facts.format",
  synopsis: "admin:cinema.submissions.facts.synopsis",
  statement: "admin:cinema.submissions.facts.statement",
  contentNotes: "admin:cinema.submissions.facts.contentNotes",
  captions: "admin:cinema.submissions.facts.captions",
  captionLanguages: "admin:cinema.submissions.facts.captionLanguages",
} as const;

/** One content note in one of four literal catalog lines, by which of its
 *  detail and time range it has. */
function contentNoteKey(hasDetail: boolean, isTimed: boolean): string {
  if (hasDetail && isTimed)
    return "admin:cinema.submissions.facts.contentNoteDetailTimed";
  if (hasDetail) return "admin:cinema.submissions.facts.contentNoteDetail";
  if (isTimed) return "admin:cinema.submissions.facts.contentNoteTimed";
  return "admin:cinema.submissions.facts.contentNoteBare";
}

/** `1:05` for 65 seconds. */
function clockOf(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/** The display name of a region or language code in the staff member's
 *  language; the code itself when `Intl` does not know it. */
function displayNameOf(
  type: "region" | "language",
  code: string,
  language: string,
): string {
  try {
    return new Intl.DisplayNames([language], { type }).of(code) ?? code;
  } catch {
    return code;
  }
}

/** Only an https address becomes a link. Anything else shows as text, so a
 *  `javascript:` or `http:` address never gets a clickable control. */
function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/** A submitter's name, linked to the profile only when the member still has a
 *  slug. An empty slug or name (an account that is gone) shows "Member" and
 *  links nowhere. */
export function CinemaAdminSubmitter({
  submitter,
}: {
  submitter: CinemaMemberRef;
}) {
  const { t } = useTranslation();
  const name =
    submitter.displayName.trim() ||
    t("admin:cinema.submissions.memberFallback");
  const slug = submitter.slug.trim();
  if (slug === "") return <>{name}</>;
  return (
    <Link to={`${routes.members}/${encodeURIComponent(slug)}`}>{name}</Link>
  );
}

/** Every field of a submission, the screener link and the filmmaker's notes.
 *  The screener address and the notes only render here: they go to no toast,
 *  log or analytics call. */
export function CinemaAdminSubmissionFacts({
  submission,
}: {
  submission: AdminCinemaSubmission;
}) {
  const { t, language } = useTranslation();
  const formatters = useFormat();
  const label = (key: keyof typeof FACT_LABEL_KEY) => t(FACT_LABEL_KEY[key]);
  const rows: DetailRow[] = [
    {
      label: label("submitter"),
      value: <CinemaAdminSubmitter submitter={submission.submitter} />,
    },
    { label: label("director"), value: submission.directorName },
  ];
  const addRow = (rowLabel: string, value: ReactNode, isShown: boolean) => {
    if (isShown) rows.push({ label: rowLabel, value });
  };
  addRow(
    label("persona"),
    submission.persona?.name,
    submission.persona !== null,
  );
  addRow(
    label("originalTitle"),
    submission.originalTitle,
    submission.originalTitle !== null,
  );
  addRow(label("year"), submission.year, submission.year !== null);
  rows.push({
    label: label("runtime"),
    value: formatters.unit(submission.runtimeMinutes, "minute"),
  });
  addRow(
    label("country"),
    submission.country && displayNameOf("region", submission.country, language),
    submission.country !== null,
  );
  addRow(
    label("language"),
    submission.language &&
      displayNameOf("language", submission.language, language),
    submission.language !== null,
  );
  rows.push(
    {
      label: label("format"),
      value: t(CINEMA_FORMAT_LABEL_KEY[submission.format]),
    },
    { label: label("synopsis"), value: submission.synopsis },
  );
  addRow(
    label("statement"),
    submission.statement,
    submission.statement !== null,
  );
  addRow(
    label("contentNotes"),
    <ul className={css.factList}>
      {submission.contentNotes.map((note, index) => (
        <li key={`${note.topic}-${index}`}>
          {t(
            contentNoteKey(
              Boolean(note.detail),
              note.startSeconds !== null && note.endSeconds !== null,
            ),
            {
              topic: note.topic,
              detail: note.detail ?? "",
              range: t("admin:cinema.submissions.facts.contentNoteRange", {
                start: clockOf(note.startSeconds ?? 0),
                end: clockOf(note.endSeconds ?? 0),
              }),
            },
          )}
        </li>
      ))}
    </ul>,
    submission.contentNotes.length > 0,
  );
  rows.push({
    label: label("captions"),
    value: t(
      CINEMA_CAPTION_AVAILABILITY_LABEL_KEY[submission.captionAvailability],
    ),
  });
  addRow(
    label("captionLanguages"),
    new Intl.ListFormat(language, { type: "conjunction" }).format(
      submission.captionLanguages.map((code) =>
        displayNameOf("language", code, language),
      ),
    ),
    submission.captionLanguages.length > 0,
  );
  const sentOn = formatters.date(new Date(submission.createdAt), {
    dateStyle: "medium",
  });
  const rightsOn = formatters.date(new Date(submission.rightsConfirmedAt), {
    dateStyle: "medium",
  });
  return (
    <div className={css.facts}>
      <div className={css.factsHead}>
        {submission.posterUrl && (
          <div className={css.poster}>
            <ImageSlot
              src={submission.posterUrl}
              alt=""
              width="100%"
              height="100%"
              radius={0}
            />
          </div>
        )}
        <div className={css.factsHeadText}>
          <p className={css.factsMeta}>
            {t("admin:cinema.submissions.received", { date: sentOn })}
          </p>
          {submission.openCall && (
            <p className={css.factsMeta}>
              {t("admin:cinema.submissions.viaCall", {
                call: submission.openCall.title,
              })}
            </p>
          )}
        </div>
      </div>
      <DetailRows rows={rows} />
      <div className={css.screener}>
        {isHttpsUrl(submission.screenerUrl) ? (
          <Button
            variant="ghost"
            size="sm"
            href={submission.screenerUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiExternalLink aria-hidden />{" "}
            {t("admin:cinema.submissions.openScreener")}
          </Button>
        ) : (
          <p className={css.factsMeta}>{submission.screenerUrl}</p>
        )}
      </div>
      {submission.notes !== null && submission.notes !== "" && (
        <div>
          <h3 className={css.factHeading}>
            {t("admin:cinema.submissions.notes")}
          </h3>
          <p className={css.factText}>{submission.notes}</p>
        </div>
      )}
      <p className={css.factsMeta}>
        {t("admin:cinema.submissions.rights", {
          date: rightsOn,
          version: submission.termsVersion,
        })}
      </p>
    </div>
  );
}
