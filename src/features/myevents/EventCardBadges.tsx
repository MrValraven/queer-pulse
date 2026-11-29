import { FiBookmark } from "react-icons/fi";
import { sx } from "./myEvents.styles";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { TFunction } from "../../shared/i18n/types";
import { PriceChip, UrgencyChip, AvStack, FriendsLine } from "./EventCardParts";
import type { MyEvent } from "./myEvents.types";

/** The status-pill / count badge row, varying by category. */
export function StatusBadges({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  return <div className={sx("ev-badges")}>{badgeContent(ev, t)}</div>;
}

function badgeContent(ev: MyEvent, t: TFunction) {
  // A called-off event says so first, whatever the member's relation to it:
  // a green "Going" (or "Hosting", "Saved", a waitlist place) over a
  // cancelled event read as if it were still on.
  if (ev.cancelled && ev.category !== "sent") {
    return (
      <span className={sx("status-pill cancelled")}>
        <span className={sx("sd")} />
        {t("myevents:badges.cancelled")}
      </span>
    );
  }
  switch (ev.category) {
    case "going":
      return (
        <>
          {ev.maybe ? (
            <span className={sx("status-pill maybe")}>
              <span className={sx("sd")} />
              {t("myevents:badges.maybe")}
            </span>
          ) : (
            <span className={sx("status-pill going")}>
              <span className={sx("sd")} />
              {t("myevents:badges.going")}
            </span>
          )}
          <PriceChip ev={ev} />
        </>
      );
    case "hosting":
      return (
        <>
          <span className={sx("status-pill hosting")}>
            <span className={sx("sd")} />
            {ev.cohost
              ? t("myevents:badges.coHosting")
              : t("myevents:badges.hosting")}
          </span>
          {/* `going` is absent when the host hid the count (a co-host's list
              row): print no count line. */}
          {typeof ev.going === "number" && (
            <span className={sx("ev-count")}>
              {t("myevents:badges.goingCount", { count: ev.going })}
              {ev.waitlist
                ? t("myevents:badges.waitlistSuffix", { count: ev.waitlist })
                : ""}
            </span>
          )}
          <PriceChip ev={ev} />
        </>
      );
    case "waitlisted":
      return (
        <>
          <span className={sx("status-pill waitlisted")}>
            <span className={sx("sd")} />
            {t("myevents:badges.waitlistedPosition", { position: ev.position })}
          </span>
          {typeof ev.going === "number" && (
            <span className={sx("ev-count")}>
              {t("myevents:badges.goingFull", { count: ev.going })}
            </span>
          )}
          <PriceChip ev={ev} />
        </>
      );
    case "past":
      return (
        <>
          {ev.noShow ? (
            <span className={sx("status-pill missed")}>
              <span className={sx("sd")} />
              {t("myevents:badges.didntMakeIt")}
            </span>
          ) : (
            <span className={sx("status-pill attended")}>
              <span className={sx("sd")} />
              {t("myevents:badges.attended")}
            </span>
          )}
          <PriceChip ev={ev} />
          {ev.taggedPhotos ? (
            <span className={sx("ev-count")}>
              {t("myevents:badges.inPhotos", { count: ev.taggedPhotos })}
            </span>
          ) : null}
        </>
      );
    case "saved":
      return (
        <>
          <span className={sx("status-pill saved")}>
            <FiBookmark className={sx("saved-icon")} aria-hidden />
            {t("myevents:badges.saved")}
          </span>
          <UrgencyChip ev={ev} />
          <PriceChip ev={ev} />
        </>
      );
    case "invite":
      return (
        <>
          <span className={sx("status-pill pending")}>
            <span className={sx("sd")} />
            {t("myevents:badges.invitedTakeYourTime")}
          </span>
          <UrgencyChip ev={ev} />
          <PriceChip ev={ev} />
        </>
      );
    case "sent":
      return (
        <span className={sx("status-pill pending")}>
          <span className={sx("sd")} />
          {t("myevents:badges.youInvited", { invitee: ev.invitee })}
        </span>
      );
    default:
      return null;
  }
}

/** The attendee / status footer line, varying by category. */
export function EventFoot({ ev }: { ev: MyEvent }) {
  const { t } = useTranslation();
  // Who is going and where the member stands in a queue mean nothing once
  // the event is off; the edge note says what happened instead.
  if (ev.cancelled) return null;
  if (ev.category === "going") {
    // One row for who is going: the connections link and the names, dotted
    // apart by `.sep-list` (they used to be two lines saying the same).
    return (
      <div className={sx("ev-foot")}>
        <AvStack who={ev.who} />
        <span className={sx("ev-foot-text sep-list")}>
          {ev.friends ? <FriendsLine ev={ev} isInline /> : null}
          <span>{ev.whoText}</span>
        </span>
      </div>
    );
  }
  if (ev.category === "hosting") {
    const footWho =
      ev.cohost && ev.cohosts ? [...ev.cohosts, ...(ev.who || [])] : ev.who;
    const footText =
      ev.cohost && ev.cohostName
        ? t("myevents:foot.coHostingWith", { name: ev.cohostName })
        : ev.whoText;
    return (
      <div className={sx("ev-foot")}>
        <AvStack who={footWho} />
        <span className={sx("ev-foot-text")}>{footText}</span>
      </div>
    );
  }
  if (ev.category === "waitlisted") {
    return (
      <div className={sx("ev-foot")}>
        <span className={sx("ev-foot-text")}>
          <Translation
            i18nKey="myevents:foot.aheadOfYou"
            components={{ strong: <strong /> }}
            values={{ count: ev.ahead }}
          />
        </span>
      </div>
    );
  }
  if (ev.category === "invite") {
    return (
      <div className={sx("ev-foot")}>
        <span className={sx("ev-foot-text")}>
          <Translation
            i18nKey="myevents:foot.invitedYou"
            components={{ strong: <strong /> }}
            values={{ from: ev.from ?? "" }}
          />
        </span>
      </div>
    );
  }
  if (ev.category === "sent") {
    return (
      <div className={sx("ev-foot")}>
        <span className={sx("ev-foot-text")}>
          <Translation
            i18nKey="myevents:foot.waitingOnReply"
            components={{ strong: <strong /> }}
            values={{ invitee: ev.invitee ?? "" }}
          />
        </span>
      </div>
    );
  }
  return null;
}
