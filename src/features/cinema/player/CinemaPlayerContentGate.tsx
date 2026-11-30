import { useEffect, useId, useMemo, useRef } from "react";
import { FiPlay, FiZap } from "react-icons/fi";
import { Button } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import type { CinemaContentNote } from "../api/cinema.types";
import { cinemaNoteRangeOf } from "./cinemaPlayerTime";
import styles from "./CinemaPlayer.module.css";

/** One note: its topic, the timecodes it covers when it has them, its detail. */
function CinemaPlayerGateNote({ note }: { note: CinemaContentNote }) {
  const range = cinemaNoteRangeOf(note);
  return (
    <li className={styles.gateNote}>
      <span className={styles.gateTopic}>{note.topic}</span>
      {range && (
        <span className={styles.gateRange}>
          {range.end === null ? (
            <Translation
              i18nKey="cinema:player.gate.at"
              values={{ start: range.start }}
              slots={{ start: <span>{range.start}</span> }}
            />
          ) : (
            <Translation
              i18nKey="cinema:player.gate.range"
              values={{ start: range.start, end: range.end }}
              slots={{
                start: <span>{range.start}</span>,
                end: <span>{range.end}</span>,
              }}
            />
          )}
        </span>
      )}
      {note.detail && <p className={styles.gateDetail}>{note.detail}</p>}
    </li>
  );
}

/**
 * The content-note gate, drawn inside the stage before the stream attaches:
 * the photosensitivity line first when the film carries it, then each note in
 * `position` order. Focus lands on the start action so a keyboard viewer can
 * read back up or press play at once.
 */
export function CinemaPlayerContentGate({
  notes,
  hasPhotosensitivityWarning,
  isPreview = false,
  onStart,
  onLeave,
}: {
  notes: readonly CinemaContentNote[];
  hasPhotosensitivityWarning: boolean;
  /** A preview session: the start action says "Start the preview". */
  isPreview?: boolean;
  onStart: () => void;
  onLeave?: () => void;
}) {
  const { t } = useTranslation();
  const headingId = useId();
  const startButtonRef = useRef<HTMLButtonElement>(null);
  const orderedNotes = useMemo(
    () => [...notes].sort((first, second) => first.position - second.position),
    [notes],
  );

  useEffect(() => {
    startButtonRef.current?.focus();
  }, []);

  return (
    <div className={styles.gate} role="group" aria-labelledby={headingId}>
      <div className={styles.gateInner}>
        <h2 id={headingId} className={styles.gateHeading}>
          <Translation
            i18nKey="cinema:player.gate.heading"
            components={{ em: <em /> }}
          />
        </h2>
        {orderedNotes.length > 0 && (
          <p className={styles.gateSub}>
            {t("cinema:player.gate.sub", { count: orderedNotes.length })}
          </p>
        )}
        {hasPhotosensitivityWarning && (
          <p className={styles.gateWarning}>
            <FiZap className={styles.gateWarningIcon} aria-hidden="true" />
            <span>{t("cinema:player.gate.photosensitivity")}</span>
          </p>
        )}
        {orderedNotes.length > 0 && (
          <ul className={styles.gateNotes}>
            {orderedNotes.map((note) => (
              <CinemaPlayerGateNote key={note.id} note={note} />
            ))}
          </ul>
        )}
        <div className={styles.gateActions}>
          <Button ref={startButtonRef} onClick={onStart}>
            <FiPlay aria-hidden="true" />
            {t(
              isPreview
                ? "cinema:player.gate.startPreviewCta"
                : "cinema:player.gate.startCta",
            )}
          </Button>
          {onLeave && (
            <Button variant="ghost-dark" onClick={onLeave}>
              {t("cinema:player.gate.leaveCta")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
