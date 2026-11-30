import { useState } from "react";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { GatheringDetail } from "./data";
import { useAttendees } from "./api/useAttendees";
import type { GatheringRsvpState } from "./useGatheringRsvp";
import { GatheringRsvpDetailsModal } from "./GatheringRsvpDetailsModal";
import { ExternalRsvpButton } from "./ExternalRsvpButton";
import { externalRsvpLinkHost } from "./externalRsvpLink";
import { GatheringRsvpOpenPanel } from "./GatheringRsvpOpenPanel";
import { GatheringHostingPanel } from "./GatheringHostingPanel";
import { RsvpClosedPanel, RsvpConfirmedPanel } from "./GatheringRsvpPanels";
import { rsvpClosedText } from "./rsvpCutoff";
import styles from "./GatheringPage.module.css";

/** The contact affordance returned by `useMemberContact` (connect vs. message). */
type ContactAction = (
  member: { slug: string; name: string },
  reason?: string,
) => void;

/**
 * The in-event RSVP control: RSVP is an action *inside* the event page, with
 * no page of its own. It reflects the viewer's own `myRsvpStatus` from the event
 * DTO so a reload still shows "you're going".
 *
 * States:
 * - Cancelled or already over → a plain closed panel, no RSVP action at all.
 *   Both are server-enforced (each answers an RSVP with a 400), so a live
 *   button here would be a button that lies (PRD-181, PRD-183).
 * - No active RSVP → the flavored RSVP CTA (`gathering.ctaKey`, e.g. "Reserve
 *   a seat"), or "Join the waitlist" when full, plus "Maybe". The API and My
 *   Events both supported "maybe" while this surface offered only a seat, so a
 *   member browsing could not mark interest without committing one (PRD-188).
 * - Going / waitlisted / maybe → a plum-panel confirmed state with the live
 *   going count or the viewer's waitlist place, "Your details" (plus-one and
 *   access needs, PRD-187) and "Cancel RSVP".
 * - "Message/Connect with the host" stays available in every state, except
 *   when the viewer is the host: there is nobody to reach.
 * - The viewer IS the host → `GatheringHostingPanel` while the gathering is
 *   still on. The host is going by definition and the server refuses their
 *   maybe or cancel, so RSVP, Maybe and the cutoff note have nothing to offer
 *   them. A cancelled or finished gathering keeps the closed panel above.
 *
 * With an external RSVP link (`externalRsvpUrl`, guests RSVP on Shotgun or
 * similar) the open state leads with the link and a ghost "Mark me going".
 * Past the cutoff the closed panel says only marking yourself going here
 * closed, and carries the link as its first action. A going member finds a
 * "Find your RSVP on {host}" note in the plum panel; a maybe gets the link and
 * "Mark me going" there. A cancelled or finished event shows no link.
 *
 * The RSVP state machine itself lives in `useGatheringRsvp`, shared with the
 * page hero so the two affordances can never disagree.
 */
export function GatheringRsvpControl({
  gathering,
  connected,
  isViewerHost,
  contact,
  rsvp,
}: {
  gathering: GatheringDetail;
  connected: boolean;
  isViewerHost: boolean;
  contact: ContactAction;
  /** Shared with the hero's RSVP button. See `GatheringDetailBody`. */
  rsvp: GatheringRsvpState;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  // Set when guests RSVP on another site. Display only: QueerPulse never
  // learns who RSVP'd there.
  const externalRsvpUrl = gathering.externalRsvpUrl || null;
  const [isDetailsOpen, setDetailsOpen] = useState(false);

  // The host's "Show attendee count" toggle (ENG-140). With it off, the server
  // answers this route with an empty roster and zeroed counts for anyone but
  // an organiser, so asking at all is a wasted request AND its zero would read
  // as "nobody is going". Passing `undefined` disables the query outright and
  // the confirmed panel states the generic line instead.
  const isCountVisible =
    gathering.viewerIsOrganizer === true ||
    gathering.showAttendeeCount !== false;
  const { data: attendees } = useAttendees(
    isCountVisible ? gathering.slug : undefined,
  );
  const goingCount = attendees?.goingCount ?? gathering.goingCount ?? 0;

  // A house-hosted event has no member host (empty `hostSlug`), so there is
  // nobody to connect with or message: the control is left out.
  const messageHost =
    isViewerHost || gathering.hostSlug === ""
      ? undefined
      : () => contact({ slug: gathering.hostSlug, name: gathering.host });
  const messageLabel = connected
    ? t("connect:contact.message")
    : t("gatherings:common.connectCta");

  if (!rsvp.canRsvp) {
    return (
      <RsvpClosedPanel
        reason={rsvp.isCancelled ? "cancelled" : "ended"}
        wasAttending={rsvp.isConfirmed || rsvp.isMaybe}
        messageLabel={messageLabel}
        onMessageHost={messageHost}
      />
    );
  }

  if (isViewerHost) {
    return (
      <GatheringHostingPanel
        gatheringSlug={gathering.slug}
        capacity={gathering.capacity}
        goingCount={goingCount}
        isCountVisible={isCountVisible}
        externalRsvpUrl={externalRsvpUrl}
      />
    );
  }

  if (rsvp.isConfirmed || rsvp.isMaybe) {
    return (
      <>
        <RsvpConfirmedPanel
          status={rsvp.status}
          waitlistPosition={gathering.waitlistPosition ?? null}
          goingCount={goingCount}
          isCountVisible={isCountVisible}
          isPending={rsvp.isPending}
          canSwitchToGoing={!rsvp.isRsvpClosed}
          externalRsvpUrl={externalRsvpUrl}
          messageLabel={messageLabel}
          onGoing={rsvp.goOrWaitlist}
          onCancel={rsvp.cancelRsvp}
          onOpenDetails={() => setDetailsOpen(true)}
          onMessageHost={messageHost}
        />
        {/* The modal asks what THIS gathering asks (ruling R8), so it takes
            the questions off the detail the page already holds. */}
        {isDetailsOpen && (
          <GatheringRsvpDetailsModal
            slug={gathering.slug}
            rsvpQuestions={gathering.rsvpQuestions}
            customRsvpQuestion={gathering.customRsvpQuestion}
            rsvpClosesAt={gathering.rsvpClosesAt ?? null}
            isOrganizer={gathering.viewerIsOrganizer === true}
            canInviteConnections={
              rsvp.status === "going" || rsvp.status === "maybe"
            }
            onClose={() => setDetailsOpen(false)}
          />
        )}
      </>
    );
  }

  // Past the host's cutoff, with no standing to keep: the same closed panel a
  // cancelled or finished gathering shows, saying when RSVPs closed. With an
  // external RSVP link only marking yourself going here closed: the panel
  // says so in a short title, gives the hero banner's words as its note and
  // carries the link.
  if (rsvp.isRsvpClosed) {
    return (
      <RsvpClosedPanel
        reason="rsvpClosed"
        wasAttending={false}
        rsvpClosedNote={
          rsvp.rsvpClosesAt
            ? rsvpClosedText(rsvp.rsvpClosesAt, fmt, t, gathering.timezone)
            : undefined
        }
        titleOverride={
          externalRsvpUrl
            ? t("gatherings:rsvpControl.markGoingClosedTitle")
            : undefined
        }
        noteOverride={
          externalRsvpUrl
            ? t("gatherings:gathering.rsvpClosedBannerExternal", {
                host: externalRsvpLinkHost(externalRsvpUrl) ?? externalRsvpUrl,
              })
            : undefined
        }
        leadingAction={
          externalRsvpUrl ? (
            <ExternalRsvpButton
              url={externalRsvpUrl}
              className={styles.fullBtn}
            />
          ) : undefined
        }
        messageLabel={messageLabel}
        onMessageHost={messageHost}
      />
    );
  }

  return (
    <GatheringRsvpOpenPanel
      gathering={gathering}
      rsvp={rsvp}
      externalRsvpUrl={externalRsvpUrl}
      messageLabel={messageLabel}
      onMessageHost={messageHost}
    />
  );
}
