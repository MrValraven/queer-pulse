import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { sx } from "./myEvents.styles";
import { useMyEvents } from "./MyEventsContext";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { Icons } from "./MyEventsIcons";
import { EventDateStamp } from "../gatherings/hub/EventDateStamp";
import {
  parseDate,
  isToday,
  shouldShowDayOf,
  soonLabel,
  COMMITTED,
} from "./myEvents.helpers";
import { EventMeta, SoonBar } from "./EventCardParts";
import { StatusBadges, EventFoot } from "./EventCardBadges";
import { EventSide, EventTools } from "./EventCardActions";
import { detailPath } from "./myEvents.paths";
import {
  AccessRow,
  AlertStrip,
  ConflictNote,
  EdgeNote,
  SeriesLine,
  DayOfPanel,
} from "./EventCardExtras";
import type { MyEvent } from "./myEvents.types";

/**
 * One gathering on the agenda. `isEnded` marks a card in the trailing group of
 * gatherings that are already over: it renders greyed out and drops every
 * extra that looks ahead (the soon bar, the day-of panel, alerts and clashes,
 * directions, calendar exports), keeping the listing, Manage and the menu.
 */
export function EventCard({
  ev,
  isEnded = false,
}: {
  ev: MyEvent;
  isEnded?: boolean;
}) {
  const { t } = useTranslation();
  const { selected, toggleSelect, removingId, selectMode } = useMyEvents();
  const [dayofShown, setDayofShown] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // `ev.date` is the day the agenda groups this card under, already in the
  // reader's own clock (see `myEvents.adapters`), so the stamp reads it as a
  // plain local day with no zone of its own. A span across several days
  // stamps its first day, as every stamp does; the meta line names the rest.
  const stampEvent = { date: parseDate(ev.date) };
  const soon = !!(
    !isEnded &&
    isToday(ev) &&
    COMMITTED[ev.category] &&
    !ev.cancelled &&
    soonLabel(ev, t)
  );
  const showExtras = ev.category !== "past" && ev.category !== "sent";
  // The extras that look ahead (alerts, clashes, the day-of panel) drop once
  // the event is over or called off.
  const isLookingAhead = !isEnded && !ev.cancelled;
  const isOn = !!selected[ev.id];

  const cardCls = sx(
    `ev-card ${ev.category}${ev.cancelled ? " cancelled" : ""}${soon ? " soon" : ""}${isEnded ? " ended" : ""}${removingId === ev.id ? " removing" : ""}${selectMode && isOn ? " selected" : ""}`,
  );

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the checkbox below is the card's keyboard path in Select mode; this onClick only widens the pointer target to the whole card while selecting.
    <div
      ref={cardRef}
      className={cardCls}
      data-id={ev.id}
      onClick={selectMode ? () => toggleSelect(ev.id) : undefined}
    >
      <div
        className={sx(`ev-check${isOn ? " on" : ""}`)}
        role="checkbox"
        aria-checked={isOn}
        aria-label={t("myevents:card.selectAria", { title: ev.title })}
        tabIndex={0}
        onClick={(event) => {
          // The card itself toggles too while selecting; one toggle per tap.
          event.stopPropagation();
          toggleSelect(ev.id);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleSelect(ev.id);
          }
        }}
      >
        {Icons.check}
      </div>

      {/* The shared date stamp, so a card here reads like every other stamp
          on the events pages. Nothing else on the card names the day, so the
          stamp names it to assistive tech itself. */}
      <div className={sx("ev-tile")}>
        <EventDateStamp
          event={stampEvent}
          size="compact"
          surface="paper"
          orientation="inlineOnPhone"
          isDecorative={false}
        />
      </div>

      <div className={sx("ev-body")}>
        {/* The status pill leads, then the soon bar, so the pill and the
            title never sit apart (a phone draws the same order). */}
        <StatusBadges ev={ev} />
        {!isEnded && <SoonBar ev={ev} />}
        {/* The title is the card's link to the event page, so a phone card
            needs no separate "Event details" row under it. */}
        <div className={sx("ev-name")}>
          <Link className={sx("ev-name-link")} to={detailPath(ev)}>
            {ev.title}
          </Link>
        </div>
        {/* The soon bar already carries Directions (or the join link), so
            the meta line drops its own copy while the bar shows. A
            cancelled event offers no way there at all. */}
        <EventMeta
          ev={ev}
          links={ev.category !== "past" && !isEnded && !soon && !ev.cancelled}
        />
        {showExtras && (
          <>
            <AccessRow ev={ev} />
            {isLookingAhead && <AlertStrip ev={ev} />}
            {isLookingAhead && <ConflictNote ev={ev} />}
            <EdgeNote ev={ev} />
            <SeriesLine ev={ev} />
            {isLookingAhead && shouldShowDayOf(ev) && (
              <DayOfPanel ev={ev} show={dayofShown} />
            )}
          </>
        )}
        <EventFoot ev={ev} />
        <EventTools
          ev={ev}
          isEnded={isEnded}
          dayofShown={dayofShown}
          onToggleDayof={() => setDayofShown((s) => !s)}
        />
      </div>

      <div className={sx("ev-side")}>
        <EventSide ev={ev} isEnded={isEnded} />
      </div>
    </div>
  );
}
