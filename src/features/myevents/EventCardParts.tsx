import { FiUsers } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { sx } from "./myEvents.styles";
import { useMyEvents } from "./MyEventsContext";
import { TINT_STYLE } from "./myEvents.data";
import {
  isOnline,
  isToday,
  soonLabel,
  timeStr,
  COMMITTED,
} from "./myEvents.helpers";
import {
  joinWhenParts,
  myEventSpanNote,
  myEventZoneLabel,
} from "./myEvents.when";
import { JoinLinkButton } from "./JoinLinkButton";
import type { AvatarSpec, MyEvent } from "./myEvents.types";

export function AvStack({ who }: { who?: AvatarSpec[] }) {
  if (!who?.length) return null;
  return (
    <div className={sx("av-stack")}>
      {who.map((a) => (
        <div
          key={a[0] + a[1]}
          className={sx("av")}
          style={TINT_STYLE[a[1]] || TINT_STYLE.plum}
        >
          {a[0]}
        </div>
      ))}
    </div>
  );
}

/** Time · venue · (directions / join) line. */
export function EventMeta({ ev, links }: { ev: MyEvent; links: boolean }) {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const { toast } = useMyEvents();
  // No date sits on this line (the date stamp at the card's edge carries it),
  // so the span has to be spelled out beside the clock: a bare "23:00 – 04:00"
  // reads as an evening that ended before it started.
  const timeLabel = joinWhenParts(
    timeStr(ev),
    myEventZoneLabel(ev, language),
    myEventSpanNote(ev, fmt, t),
  );
  return (
    // The dots between the parts are drawn by `.sep-list` in CSS, so a part
    // that wraps onto a new line starts clean instead of under a stray dot.
    <div className={sx("ev-meta sep-list")}>
      <span>{timeLabel}</span>
      <span>{ev.venue}</span>
      {links && (
        <>
          {isOnline(ev) ? (
            <JoinLinkButton ev={ev} className="meta-link" />
          ) : (
            <button
              type="button"
              className={sx("meta-link")}
              onClick={() =>
                toast(t("myevents:card.directionsToast", { venue: ev.venue }))
              }
            >
              {t("myevents:card.directionsCta")}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export function PriceChip({ ev }: { ev: MyEvent }) {
  if (!ev.paid) return null;
  return <span className={sx("ev-price")}>{ev.paid}</span>;
}

export function UrgencyChip({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  let text: string | null = null;
  if (ev.soldOut) text = t("myevents:card.soldOut");
  else if (ev.spotsLeft != null)
    text = t("myevents:card.spotsOpen", { count: ev.spotsLeft });
  else if (ev.deadline) text = ev.deadline;
  if (!text) return null;
  return (
    <span className={sx("urgent")}>
      <span className={sx("ud")} />
      {text}
    </span>
  );
}

/** The connections-going link. In the attendee footer it is the short form
 *  ("3 connections"), sharing one row with the names going. */
export function FriendsLine({
  ev,
  isInline = false,
}: {
  ev: MyEvent;
  isInline?: boolean;
}) {
  const { t } = useTranslation();
  const { toast } = useMyEvents();
  if (!ev.friends) return null;
  return (
    <button
      type="button"
      className={sx(`ev-friends${isInline ? " inline" : ""}`)}
      onClick={() => toast(t("myevents:card.friendsToast"))}
    >
      <FiUsers aria-hidden />
      {isInline
        ? t("myevents:card.friendsShort", { count: ev.friends })
        : t("myevents:card.friendsGoing", { count: ev.friends })}
    </button>
  );
}

/** Today's "starts in / happening now" bar with quick links. */
export function SoonBar({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  const { toast, openTicket } = useMyEvents();
  if (!isToday(ev) || !COMMITTED[ev.category] || ev.cancelled) return null;
  const lab = soonLabel(ev, t);
  if (!lab) return null;
  return (
    <div className={sx("soon-bar")}>
      <span className={sx("live")} />
      <div className={sx("soon-items sep-list")}>
        <span>{lab}</span>
        <button
          type="button"
          className={sx("soon-link")}
          onClick={() => toast(t("myevents:soon.checkedInToast"), "success")}
        >
          {t("myevents:soon.checkInCta")}
        </button>
        {isOnline(ev) ? (
          <JoinLinkButton ev={ev} className="soon-link" />
        ) : (
          <button
            type="button"
            className={sx("soon-link")}
            onClick={() =>
              toast(t("myevents:card.directionsToast", { venue: ev.venue }))
            }
          >
            {t("myevents:card.directionsCta")}
          </button>
        )}
        {ev.ticket && (
          <button
            type="button"
            className={sx("soon-link")}
            onClick={() => openTicket(ev.id)}
          >
            {t("myevents:soon.ticketCta")}
          </button>
        )}
      </div>
    </div>
  );
}
