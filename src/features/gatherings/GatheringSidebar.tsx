import { Link } from "react-router-dom";
import { FiLock, FiVideo } from "react-icons/fi";
import { Avatar } from "../../shared/components/ui";
import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { MemberStaffBadge } from "../../shared/staff/MemberStaffBadge";
import { useEventSource } from "./api/useEventSource";
import { GatheringRsvpControl } from "./GatheringRsvpControl";
import type { GatheringRsvpState } from "./useGatheringRsvp";
import { eventZoneFormat } from "./eventTimezone";
import { spotsText, type GatheringDetail } from "./data";
import { GatheringCommunityCard } from "./GatheringCommunity";
import styles from "./GatheringPage.module.css";

/** The contact affordance returned by `useMemberContact` (connect vs. message). */
type ContactAction = (
  member: { slug: string; name: string },
  reason?: string,
) => void;

/** The line under the neighbourhood: what the RSVP unlocks, said to a guest
 *  about themselves and to the host about their guests. */
function locationNoteKey(isOnline: boolean, isViewerHost: boolean): string {
  if (isOnline) {
    return isViewerHost
      ? "gatherings:gathering.joinLinkHostNote"
      : "gatherings:gathering.joinLinkNote";
  }
  return isViewerHost
    ? "gatherings:gathering.locationHostNote"
    : "gatherings:gathering.locationNote";
}

export function GatheringSidebar({
  gathering,
  connected,
  isViewerHost,
  contact,
  rsvp,
}: {
  gathering: GatheringDetail;
  connected: boolean;
  /** The viewer IS the host: the hosting panel in place of the RSVP control,
   *  and the location note speaks about their guests. */
  isViewerHost: boolean;
  contact: ContactAction;
  /** The page's single RSVP state machine, shared with the hero's button so
   *  the two can never disagree — see `GatheringDetailBody`. */
  rsvp: GatheringRsvpState;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const source = useEventSource();
  // The host avatar block comes from the source: the demo persona lookup
  // stays in the demo adapter, and live reads the DTO host fields alone.
  const host = source.hostCard(gathering);
  const spotsCount = gathering.spots.values?.count;
  // The calendar day the gathering falls on in ITS zone — a late-evening
  // gathering abroad can otherwise show tomorrow's date to the reader.
  const zone = eventZoneFormat(gathering.timezone, gathering.date);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.dateDisplay}>
        <div className={styles.dd}>
          {fmt.date(gathering.date, { day: "2-digit", ...zone.dateOptions })}
        </div>
        <div className={styles.dm}>
          {fmt.date(gathering.date, {
            month: "short",
            year: "numeric",
            ...zone.dateOptions,
          })}
        </div>
      </div>

      {spotsCount !== undefined ? (
        <div className={styles.spotsRow}>
          <div className={styles.spotsNum}>
            <RollingNumber
              value={fmt.number(spotsCount)}
              numericValue={spotsCount}
            />
          </div>
          <div className={styles.spotsLbl}>
            {t("gatherings:gathering.spotsRemainingLabel")}
            <br />
            <span>
              {t(
                isViewerHost
                  ? "gatherings:gathering.spotsHostNote"
                  : "gatherings:gathering.spotsUrgencyNote",
              )}
            </span>
          </div>
        </div>
      ) : (
        <div className={styles.spotsRow}>
          <div className={styles.hostName} style={{ color: "var(--ink-60)" }}>
            {spotsText(gathering.spots, t, fmt)}
          </div>
        </div>
      )}

      <div className={styles.sh}>{t("gatherings:common.hostedBy")}</div>
      {host ? (
        <div className={styles.hostRow}>
          <Avatar
            initials={host.initials}
            tint={host.tint}
            size={44}
            src={host.photo}
            alt={`${host.first} ${host.last}`}
          />
          <div>
            <div className={styles.hostName}>
              <span className={styles.nameRow}>
                <Link
                  to={`/members/${host.slug}`}
                  style={{ color: "var(--ink)" }}
                >
                  {host.first} {host.last}
                </Link>
                <MemberStaffBadge slug={host.slug} />
              </span>
            </div>
            <div className={styles.hostRole}>
              {host.role.split("·")[0]!.trim()}
            </div>
          </div>
        </div>
      ) : (
        // A house-hosted event has no member host: the label above already
        // says "Hosted by", so the row carries only the name.
        <div className={styles.hostRow}>
          <div className={styles.hostName}>
            {gathering.host || "QueerPulse"}
          </div>
        </div>
      )}

      <GatheringCommunityCard gathering={gathering} />

      <GatheringRsvpControl
        gathering={gathering}
        connected={connected}
        isViewerHost={isViewerHost}
        contact={contact}
        rsvp={rsvp}
      />

      {/* An online gathering has no door to reveal, so it says what it
          actually withholds: the join link, on the same gate (PRD-182). This
          row used to promise every reader "the exact location is shared once
          you RSVP" even when there was no location to share. The host has
          nothing to RSVP to, so they read what their guests will get. */}
      <div className={styles.locReveal}>
        <div className={styles.locHead}>
          <span className={styles.locIcon} aria-hidden>
            {gathering.isOnline ? <FiVideo /> : <FiLock />}
          </span>
          <div>
            <div className={styles.locHood}>{gathering.hood}</div>
            <div className={styles.locNote}>
              {t(locationNoteKey(gathering.isOnline === true, isViewerHost))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
