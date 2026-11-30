import { useId } from "react";
import { FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { GatheringDetail } from "./data";
import { ExternalRsvpButton } from "./ExternalRsvpButton";
import { externalRsvpLinkHost } from "./externalRsvpLink";
import { manageGatheringPath } from "./gatheringPaths";
import type { GatheringRsvpState } from "./useGatheringRsvp";
import styles from "./GatheringPage.module.css";

/**
 * The hero's one decision: the state banner when the gathering cannot take a
 * seat, and the single RSVP button when it can.
 *
 * WHY THE STATE BANNER IS HERE. A cancelled gathering and one that has already
 * happened both used to render an ordinary, enabled RSVP button on this page.
 * The server refuses both (a cancelled event is "not open for RSVPs"; a past
 * one now is too), so the member pressed a button and got an error about a
 * fact the page had never told them (PRD-181, PRD-183). The banner states it,
 * and the actions that no longer make sense are gone rather than disabled.
 *
 * Save, "Add to calendar" and Share used to sit in this row as buttons of the
 * same weight as the RSVP. They moved up to the header toolbar
 * (`GatheringHeaderToolbar`) as icons, so the RSVP stands alone here. Once the
 * member holds a seat, the button turns to a quieter ghost "Cancel RSVP": the
 * page's headline action is done, and undoing it should not shout.
 *
 * THE HOST gets "Manage gathering" in this slot. They are going by
 * definition and the server refuses their cancel, so an RSVP or "Cancel RSVP"
 * button here would be an offer they cannot take. The slot still carries the
 * page's one next step, the same one the sidebar's hosting panel offers, which
 * matters on a phone: the sidebar stacks below the whole main column there.
 * The RSVP-cutoff banner is a guest's fact, so the host does not see it; a
 * cancelled or finished gathering still says so.
 *
 * WITH AN EXTERNAL RSVP LINK the row carries the link and a ghost "Mark me
 * going" side by side at equal height, with the sidebar's "Already RSVP'd on
 * {host}?" caption beneath it, tied to the ghost button with aria-describedby.
 * On a phone every hero button goes full width and stacks, where the sidebar
 * sits far below. Past the cutoff the banner says only marking yourself going
 * here closed, and the link stays alone in the row.
 */
export function GatheringHeroActions({
  gathering,
  rsvp,
  isViewerHost,
}: {
  gathering: GatheringDetail;
  /** Shared with the sidebar's RSVP panel. See `GatheringDetailBody`. */
  rsvp: GatheringRsvpState;
  /** The viewer is this gathering's own host (co-hosts RSVP like guests). */
  isViewerHost: boolean;
}) {
  const { t } = useTranslation();
  const stateBannerId = useId();
  const markGoingCaptionId = useId();
  // Past the host's RSVP cutoff, a member already holding a seat can still
  // cancel it. Everyone else meets a disabled button, with the banner above
  // it as the reason (Create Gathering v2).
  const isJoinClosed = !isViewerHost && rsvp.isRsvpClosed && !rsvp.isConfirmed;
  // Guests RSVP on another site: the link takes the RSVP button's place for
  // everyone not yet going, a "maybe" included (they have not RSVP'd over
  // there yet, and "Reserve a seat" would be the wrong label). It stays up
  // past the cutoff because only marking yourself going here closed. A
  // confirmed viewer keeps the ghost "Cancel RSVP".
  const externalRsvpUrl = gathering.externalRsvpUrl || null;
  const shouldShowExternalRsvp = Boolean(externalRsvpUrl) && !rsvp.isConfirmed;
  const stateBannerText = rsvp.isCancelled
    ? t("gatherings:gathering.cancelledBanner")
    : rsvp.hasEnded
      ? t("gatherings:gathering.endedBanner")
      : externalRsvpUrl
        ? t("gatherings:gathering.rsvpClosedBannerExternal", {
            host: externalRsvpLinkHost(externalRsvpUrl) ?? externalRsvpUrl,
          })
        : t("gatherings:gathering.rsvpClosedBanner");

  return (
    <>
      {(!rsvp.canRsvp || isJoinClosed) && (
        <div id={stateBannerId} className={styles.stateBanner} role="status">
          <span className={styles.stateBannerIcon} aria-hidden>
            <FiAlertCircle />
          </span>
          <span>{stateBannerText}</span>
        </div>
      )}
      {rsvp.canRsvp && isViewerHost && (
        <div className={styles.cta}>
          <Button size="lg" to={manageGatheringPath(gathering.slug)}>
            {t("gatherings:rsvpControl.hostingManageCta")}{" "}
            <FiArrowRight aria-hidden />
          </Button>
        </div>
      )}
      {rsvp.canRsvp &&
        !isViewerHost &&
        shouldShowExternalRsvp &&
        externalRsvpUrl && (
          <div
            className={
              isJoinClosed ? styles.cta : `${styles.cta} ${styles.ctaPair}`
            }
          >
            <ExternalRsvpButton url={externalRsvpUrl} size="lg" />
            {!isJoinClosed && (
              <>
                <Button
                  size="lg"
                  variant="ghost"
                  disabled={rsvp.isPending}
                  aria-describedby={markGoingCaptionId}
                  onClick={rsvp.goOrWaitlist}
                >
                  {rsvp.isPending
                    ? t("gatherings:rsvpControl.pendingCta")
                    : t("gatherings:rsvpControl.markGoingCta")}
                </Button>
                <p id={markGoingCaptionId} className={styles.ctaCaption}>
                  {t("gatherings:rsvpControl.markGoingCaption", {
                    host:
                      externalRsvpLinkHost(externalRsvpUrl) ?? externalRsvpUrl,
                  })}
                </p>
              </>
            )}
          </div>
        )}
      {rsvp.canRsvp && !isViewerHost && !shouldShowExternalRsvp && (
        <div className={styles.cta}>
          <Button
            size="lg"
            variant={rsvp.isConfirmed ? "ghost" : "primary"}
            disabled={rsvp.isPending || isJoinClosed}
            aria-describedby={isJoinClosed ? stateBannerId : undefined}
            onClick={rsvp.isConfirmed ? rsvp.cancelRsvp : rsvp.goOrWaitlist}
          >
            {rsvp.isConfirmed ? (
              t("gatherings:rsvpControl.cancelCta")
            ) : (
              <>
                {rsvp.isPending
                  ? t("gatherings:rsvpControl.pendingCta")
                  : t(
                      gathering.isFull
                        ? "gatherings:rsvpControl.waitlistCta"
                        : gathering.ctaKey,
                    )}{" "}
                <FiArrowRight aria-hidden />
              </>
            )}
          </Button>
        </div>
      )}
    </>
  );
}
