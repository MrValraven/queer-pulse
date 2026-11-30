import { Link } from "react-router-dom";
import { FiCalendar } from "react-icons/fi";
import { PosterAwareImageSlot } from "../../shared/components/ui";
import { useFormat, type Formatters } from "../../shared/i18n/format";
import type { TFunction } from "../../shared/i18n/types";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CalendarEvent, GatheringDetail } from "../gatherings/data";
import { eventZoneFormat } from "../gatherings/eventTimezone";
import { formatLabel } from "../gatherings/gatheringCatalog";
import { gatheringPath } from "../gatherings/gatheringPaths";
import { gatheringWhen } from "../gatherings/gatheringSchedule";
import { publicPlaceLine } from "../gatherings/gatheringShareMessage";
import { sizedCover } from "../gatherings/hub/coverUrl";
import { EventCoverFallback } from "../gatherings/hub/EventCoverFallback";
import { eventParamPath } from "./chatPlaceLink";
import {
  EVENT_CARD_COVER_WIDTH,
  EVENT_CARD_DATE_OPTIONS,
} from "./EventLinkCardBody.data";
import styles from "./EventLinkCardBody.module.css";

/** "Sat 6 Jun · 19:30" on the event's own clock, with the "(next day)" note
 *  when it runs past midnight: the share message's `whenLine`, with the
 *  short day a narrow card has room for. */
function eventCardWhen(
  event: GatheringDetail,
  t: TFunction,
  fmt: Formatters,
): string {
  const zone = eventZoneFormat(event.timezone, event.date);
  const when = gatheringWhen(
    event.date,
    event.endAt,
    fmt,
    t,
    { ...EVENT_CARD_DATE_OPTIONS, ...zone.dateOptions },
    zone.timeOptions,
  );
  const time = when.nextDayNote
    ? t("gatherings:headerToolbar.share.message.timeWithNote", {
        time: when.timeText,
        note: when.nextDayNote,
      })
    : when.timeText;
  return t("gatherings:headerToolbar.share.message.when", {
    date: when.dateText,
    time,
  });
}

/** The card shape the shared cover fallback reads. Only the family tints
 *  it, so every other field is a placeholder the fallback never shows. */
function coverFallbackEvent(event: GatheringDetail): CalendarEvent {
  const fallbackEvent: CalendarEvent = {
    date: event.date,
    org: "QueerPulse",
    orgColor: "",
    title: event.title,
    hood: "",
    to: gatheringPath(event.slug),
    kind: "gathering",
  };
  if (event.gatheringFamily) {
    fallbackEvent.gatheringFamily = event.gatheringFamily;
  }
  return fallbackEvent;
}

/** The 16:9 cover band: the host's photo, or the family-tinted field every
 *  coverless event wears on the board. Decorative, since the title sits in
 *  type right under it. */
function EventLinkCover({ event }: { event: GatheringDetail }) {
  const coverSrc = sizedCover(
    event.coverImageUrl ?? undefined,
    EVENT_CARD_COVER_WIDTH,
  );
  return (
    <span className={styles.media}>
      {coverSrc ? (
        <PosterAwareImageSlot
          src={coverSrc}
          alt=""
          tint="plum"
          width="100%"
          height="100%"
          radius={0}
          // The card's own hairline frames the cover, so the slot drops the
          // border it draws by default.
          style={{ position: "absolute", inset: 0, border: "none" }}
        />
      ) : (
        <EventCoverFallback event={coverFallbackEvent(event)} size="card" />
      )}
    </span>
  );
}

/**
 * The card a QueerPulse event link becomes inside a chat message, built from
 * the reader's own view of the event: cover, format, title, when (on the
 * event's own clock) and where in public terms. The street address and the
 * host never appear here; `publicPlaceLine` keeps the place to the venue and
 * neighbourhood, or "Online".
 *
 * It stands on its own solid `--paper` surface, the same width, radius and
 * border as the shared place card (`PlaceLinkCardBody`), so it reads the
 * same on a plum (sent) bubble and a paper (received) one, and flips with
 * the theme. The whole card is one router `<Link>` with no control inside it.
 * No entrance animation, for the reason the place card gives: a bubble
 * remounts as the thread scrolls.
 */
export function EventLinkCardBody({ event }: { event: GatheringDetail }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const isCancelled = event.cancelled ?? false;
  const when = eventCardWhen(event, t, fmt);
  // A cancelled event names its cancellation where the place would sit, so
  // the link's name carries what the tag shows.
  const place = isCancelled
    ? t("messages:linkPreview.eventCancelled")
    : publicPlaceLine(event, t);
  const ariaLabel = place
    ? t("messages:linkPreview.eventAria", { title: event.title, when, place })
    : t("messages:linkPreview.eventAriaNoPlace", { title: event.title, when });
  return (
    <Link
      to={gatheringPath(event.slug)}
      className={styles.card}
      aria-label={ariaLabel}
    >
      <EventLinkCover event={event} />
      <span className={styles.body}>
        <span className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{formatLabel(t, event.type)}</span>
          {isCancelled && (
            <span className={styles.cancelledTag}>
              {t("messages:linkPreview.eventCancelled")}
            </span>
          )}
        </span>
        <span className={styles.title} title={event.title}>
          {event.title}
        </span>
        <time className={styles.meta} dateTime={event.date.toISOString()}>
          {when}
        </time>
        {/* A cancelled event drops its place, as the share message does, so
            nobody turns up to it. */}
        {!isCancelled && place && <span className={styles.meta}>{place}</span>}
      </span>
    </Link>
  );
}

/**
 * The neutral card for an event link the reader can't open: an event the
 * host kept to a smaller circle, or one that no longer exists. The backend
 * answers both with the same 404, so the card names no details and its copy
 * covers both cases. It still links to the event page (an in-app path built
 * from the link's own `eventParam`) so that page can say more.
 */
export function EventLinkCardUnavailable({
  eventParam,
}: {
  eventParam: string;
}) {
  const { t } = useTranslation();
  return (
    <Link
      to={eventParamPath(eventParam)}
      className={`${styles.card} ${styles.unavailable}`}
    >
      <span className={styles.unavailableMark} aria-hidden>
        <FiCalendar aria-hidden />
      </span>
      <span className={styles.unavailableText}>
        <span className={styles.title}>
          {t("messages:linkPreview.eventUnavailableTitle")}
        </span>
        <span className={styles.meta}>
          {t("messages:linkPreview.eventUnavailableBody")}
        </span>
      </span>
    </Link>
  );
}
