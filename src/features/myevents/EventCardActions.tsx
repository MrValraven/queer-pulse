import { useState, type MouseEvent, type ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { linkToPath } from "../../app/routeMap";
import { AddToCalendarModal } from "./AddToCalendarModal";
import { sx } from "./myEvents.styles";
import { useMyEvents } from "./MyEventsContext";
import { Icons } from "./MyEventsIcons";
import { shouldShowDayOf } from "./myEvents.helpers";
import {
  GENERIC_EVENT_PATH,
  detailPath,
  managePath,
  photosPath,
} from "./myEvents.paths";
import type { MyEvent } from "./myEvents.types";

const RECEIPT = linkToPath("QueerPulse Receipt.html");

/** Right-hand action column, varying by category. An ended card drops the
 *  ticket and quiets Manage to a ghost button. */
export function EventSide({
  ev,
  isEnded = false,
}: {
  ev: MyEvent;
  isEnded?: boolean;
}) {
  const { t } = useTranslation();
  const {
    rsvpSaved,
    openAcceptDetails,
    declineInvite,
    softRemove,
    toast,
    openTicket,
  } = useMyEvents();
  return (
    <div className={sx("ev-actions")}>
      {ev.category === "going" &&
        (ev.cancelled ? (
          <Button variant="ghost" to={GENERIC_EVENT_PATH}>
            {t("myevents:side.findSimilar")}
          </Button>
        ) : (
          <>
            {ev.ticket && !isEnded && (
              <Button variant="ghost" onClick={() => openTicket(ev.id)}>
                {t("myevents:side.viewTicket")}
              </Button>
            )}
            <Link className={sx("ev-link details-link")} to={detailPath(ev)}>
              {t("myevents:side.eventDetailsCta")} <FiArrowRight aria-hidden />
            </Link>
          </>
        ))}

      {ev.category === "hosting" && (
        <>
          <Button
            variant={isEnded || ev.cancelled ? "ghost" : "primary"}
            to={managePath(ev)}
          >
            {t("myevents:side.manageCta")}
          </Button>
          <Link className={sx("ev-link details-link")} to={detailPath(ev)}>
            {t("myevents:side.viewListingCta")} <FiArrowRight aria-hidden />
          </Link>
        </>
      )}

      {ev.category === "waitlisted" && (
        <Link className={sx("ev-link details-link")} to={detailPath(ev)}>
          {t("myevents:side.eventDetailsCta")} <FiArrowRight aria-hidden />
        </Link>
      )}

      {ev.category === "past" && (
        <>
          {ev.photos ? (
            <Link className={sx("ev-link")} to={photosPath(ev)}>
              {t("myevents:side.seePhotosCta")} <FiArrowRight aria-hidden />
            </Link>
          ) : (
            <button
              type="button"
              className={sx("ev-link quiet")}
              onClick={() => toast(t("myevents:side.leaveNoteToast"))}
            >
              {t("myevents:side.leaveNoteCta")} <FiArrowRight aria-hidden />
            </button>
          )}
          {ev.receipt && (
            <Link className={sx("ev-link quiet")} to={RECEIPT}>
              {t("myevents:side.receiptCta")} <FiArrowRight aria-hidden />
            </Link>
          )}
        </>
      )}

      {ev.category === "saved" && (
        <>
          {ev.cancelled ? null : ev.soldOut ? (
            <Button
              variant="ghost"
              onClick={() =>
                toast(t("myevents:side.joinWaitlistToast"), "success")
              }
            >
              {t("myevents:side.joinWaitlistCta")}
            </Button>
          ) : (
            <Button variant="jade" onClick={() => rsvpSaved(ev.id)}>
              {t("myevents:side.rsvpCta")}
            </Button>
          )}
          <button
            type="button"
            className={sx("ev-link quiet")}
            onClick={() =>
              softRemove(ev.id, t("myevents:side.removedFromSavedToast"))
            }
          >
            {t("myevents:side.removeCta")} <FiArrowRight aria-hidden />
          </button>
        </>
      )}

      {ev.category === "invite" && (
        <div className={sx("invite-row")}>
          {!ev.cancelled && (
            <Button variant="jade" onClick={() => openAcceptDetails(ev.id)}>
              {t("myevents:side.acceptCta")}
            </Button>
          )}
          <Button variant="ghost" onClick={() => declineInvite(ev.id)}>
            {t("myevents:side.declineCta")}
          </Button>
        </div>
      )}

      {ev.category === "sent" && (
        <Link className={sx("ev-link")} to={managePath(ev)}>
          {t("myevents:side.manageInviteCta")} <FiArrowRight aria-hidden />
        </Link>
      )}
    </div>
  );
}

function ToolBtn({
  on,
  danger,
  isInPhoneMenu = false,
  onClick,
  children,
}: {
  on?: boolean;
  danger?: boolean;
  /** Hidden on a phone (CSS), where the More menu offers it instead, so the
   *  card keeps two tools and the More button on one row. */
  isInPhoneMenu?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={sx(
        `tool-btn${on ? " on" : ""}${danger ? " danger" : ""}${isInPhoneMenu ? " tool-phone-menu" : ""}`,
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/**
 * A tool's label, with a shorter wording for screens under 360px (CSS swaps
 * them), where two tools and the More button share one row and the full
 * wording took two lines. The shown one is the button's name either way.
 */
function ToolLabel({ full, short }: { full: string; short: string }) {
  return (
    <>
      <span className={sx("label-full")}>{full}</span>
      <span className={sx("label-short")}>{short}</span>
    </>
  );
}

/**
 * Purely informational — NOT a per-event toggle. The real reminder cron
 * (`EventRemindersService`) reminds every going/maybe attendee
 * unconditionally, on a lead time the server owns; there is no per-event
 * opt-out to flip and no member-facing setting for the lead time. A
 * clickable on/off bell here would imply control this app doesn't have, so
 * it renders as a static `<span>` (never a `<button>`) with a title
 * explaining what actually governs it. Shown only for the "going" category
 * — that's the one place `MyEvent.category` reliably means an active
 * going/maybe RSVP, the exact condition the cron reminds on.
 */
function ReminderIndicator() {
  const { t } = useTranslation();
  return (
    <span
      className={sx("tool-btn on")}
      title={t("myevents:tools.reminderInfoTooltip")}
    >
      {Icons.bell}
      <ToolLabel
        full={t("myevents:tools.reminderOn")}
        short={t("myevents:tools.reminderOnShort")}
      />
    </span>
  );
}

/** The card-tools row, varying by category. */
export function EventTools({
  ev,
  isEnded = false,
  dayofShown,
  onToggleDayof,
}: {
  ev: MyEvent;
  isEnded?: boolean;
  dayofShown: boolean;
  onToggleDayof: () => void;
}) {
  const { t } = useTranslation();
  const c = useMyEvents();
  const [calOpen, setCalOpen] = useState(false);
  const hasDayOf = !isEnded && shouldShowDayOf(ev) && !!ev.dayof;
  const hasRsvpTools = !isEnded && ev.category === "going" && !ev.cancelled;
  // On a phone the More sheet carries Day-of details, Your details and Can't
  // make it, so it is handed this card's own day-of panel state.
  const onMore = (e: MouseEvent<HTMLButtonElement>) => {
    c.openMore(ev.id, e.currentTarget, {
      dayOf: hasDayOf
        ? { isShown: dayofShown, onToggle: onToggleDayof }
        : undefined,
      hasRsvpTools,
    });
  };
  const Cal = (
    <ToolBtn onClick={() => setCalOpen(true)}>
      {Icons.cal}
      <ToolLabel
        full={t("myevents:tools.addToCalendar")}
        short={t("myevents:tools.addToCalendarShort")}
      />
    </ToolBtn>
  );
  const CalModal = calOpen && (
    <AddToCalendarModal ev={ev} onClose={() => setCalOpen(false)} />
  );
  // Icon-only on a phone (CSS hides the label; the aria-label names it).
  const MoreBtn = (
    <button
      type="button"
      className={sx("tool-btn tool-more")}
      aria-label={t("myevents:tools.moreOptionsAria", { title: ev.title })}
      onClick={onMore}
    >
      {Icons.more}
      <span className={sx("tool-label")}>{t("myevents:tools.more")}</span>
    </button>
  );
  // Once it is over, only the menu stays: every other tool looks ahead.
  if (isEnded) {
    if (ev.category === "going" && ev.cancelled) return null;
    return <div className={sx("card-tools")}>{MoreBtn}</div>;
  }
  // A called-off event keeps only the menu too (share, report and the
  // like); a going card's "Find similar" answers it instead.
  if (ev.cancelled && ev.category !== "sent") {
    if (ev.category === "going") return null;
    return <div className={sx("card-tools")}>{MoreBtn}</div>;
  }
  const DayofBtn = hasDayOf ? (
    <ToolBtn on={dayofShown} isInPhoneMenu onClick={onToggleDayof}>
      {Icons.info}
      {t("myevents:tools.dayOfDetails")}
    </ToolBtn>
  ) : null;

  if (ev.category === "going") {
    if (ev.cancelled) return null;
    return (
      <>
        <div className={sx("card-tools")}>
          <ReminderIndicator />
          {DayofBtn}
          {ev.maybe && (
            <ToolBtn onClick={() => c.setGoing(ev.id)}>
              {Icons.check}
              {t("myevents:tools.switchToGoing")}
            </ToolBtn>
          )}
          {Cal}
          <ToolBtn isInPhoneMenu onClick={() => c.openDetails(ev.id)}>
            {Icons.edit}
            {t("myevents:tools.yourDetails")}
          </ToolBtn>
          <ToolBtn danger isInPhoneMenu onClick={() => c.cantGo(ev.id)}>
            {Icons.x}
            {t("myevents:tools.cantMakeIt")}
          </ToolBtn>
          {MoreBtn}
        </div>
        {CalModal}
      </>
    );
  }
  if (ev.category === "hosting") {
    return (
      <>
        <div className={sx("card-tools")}>
          {Cal}
          {!ev.cohost && (
            <Link className={sx("tool-btn")} to={managePath(ev)}>
              {Icons.plus}
              <ToolLabel
                full={t("myevents:tools.inviteCoHost")}
                short={t("myevents:tools.inviteCoHostShort")}
              />
            </Link>
          )}
          {MoreBtn}
        </div>
        {CalModal}
      </>
    );
  }
  if (ev.category === "waitlisted") {
    return (
      <div className={sx("card-tools")}>
        <ToolBtn danger onClick={() => c.leaveWaitlist(ev.id)}>
          {Icons.leave}
          {t("myevents:tools.leaveWaitlist")}
        </ToolBtn>
        {MoreBtn}
      </div>
    );
  }
  if (ev.category === "past") {
    return (
      <div className={sx("card-tools")}>
        {ev.noShow ? (
          <ToolBtn onClick={() => c.toast(t("myevents:tools.tellHostToast"))}>
            {Icons.info}
            {t("myevents:tools.tellHostWhy")}
          </ToolBtn>
        ) : (
          <ToolBtn
            onClick={() => c.toast(t("myevents:tools.thankedToast"), "success")}
          >
            {Icons.heart}
            {t("myevents:tools.thankHost")}
          </ToolBtn>
        )}
        {ev.connect && (
          <ToolBtn
            onClick={() => c.toast(t("myevents:tools.connectWithMetToast"))}
          >
            {Icons.connect}
            {t("myevents:tools.connectWithMet")}
          </ToolBtn>
        )}
        {MoreBtn}
      </div>
    );
  }
  if (ev.category === "saved") {
    return <div className={sx("card-tools")}>{MoreBtn}</div>;
  }
  if (ev.category === "invite") {
    return (
      <div className={sx("card-tools")}>
        <ToolBtn onClick={() => c.toast(t("myevents:tools.askQuestionToast"))}>
          {Icons.message}
          {t("myevents:tools.askQuestion")}
        </ToolBtn>
        {MoreBtn}
      </div>
    );
  }
  if (ev.category === "sent") {
    return (
      <div className={sx("card-tools")}>
        <ToolBtn
          onClick={() =>
            c.toast(
              t("myevents:tools.nudgeSentToast", { invitee: ev.invitee }),
              "success",
            )
          }
        >
          {Icons.bell}
          {t("myevents:tools.sendNudge")}
        </ToolBtn>
        <ToolBtn
          danger
          onClick={() =>
            c.softRemove(ev.id, t("myevents:tools.withdrawnToast"))
          }
        >
          {Icons.x}
          {t("myevents:tools.withdraw")}
        </ToolBtn>
      </div>
    );
  }
  return null;
}
