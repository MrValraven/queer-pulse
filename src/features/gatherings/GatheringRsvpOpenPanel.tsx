import { Button } from "../../shared/components/ui";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { GatheringDetail } from "./data";
import { ExternalRsvpButton } from "./ExternalRsvpButton";
import { externalRsvpLinkHost } from "./externalRsvpLink";
import { RsvpClosesNote } from "./GatheringRsvpPanels";
import { rsvpClosesText } from "./rsvpCutoff";
import type { GatheringRsvpState } from "./useGatheringRsvp";
import reminderStyles from "./ExternalRsvpReminder.module.css";
import styles from "./GatheringPage.module.css";

/**
 * The sidebar's open state: the viewer holds no standing and RSVPs are still
 * being taken.
 *
 * With an external RSVP link, the primary action is the link (guests RSVP on
 * the other site). A quiet "Already RSVP'd on shotgun.live?" caption then
 * leads into a ghost "Mark me going", followed by Maybe and Message host.
 * Such an event has no capacity, so the waitlist label never shows.
 */
export function GatheringRsvpOpenPanel({
  gathering,
  rsvp,
  externalRsvpUrl,
  messageLabel,
  onMessageHost,
}: {
  gathering: GatheringDetail;
  rsvp: GatheringRsvpState;
  /** Set when guests RSVP on another site. */
  externalRsvpUrl?: string | null;
  messageLabel: string;
  /** Absent when the viewer is the host or the event has no member host. */
  onMessageHost?: () => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const hasExternalRsvp = Boolean(externalRsvpUrl);

  return (
    <div className={styles.rsvpPanel}>
      {rsvp.rsvpClosesAt && (
        <RsvpClosesNote
          text={rsvpClosesText(rsvp.rsvpClosesAt, fmt, t, gathering.timezone)}
        />
      )}
      {externalRsvpUrl && (
        <>
          <ExternalRsvpButton
            url={externalRsvpUrl}
            className={styles.fullBtn}
          />
          <p className={reminderStyles.caption}>
            {t("gatherings:rsvpControl.markGoingCaption", {
              host: externalRsvpLinkHost(externalRsvpUrl) ?? externalRsvpUrl,
            })}
          </p>
        </>
      )}
      <Button
        variant={hasExternalRsvp ? "ghost" : "primary"}
        className={styles.fullBtn}
        disabled={rsvp.isPending}
        onClick={rsvp.goOrWaitlist}
      >
        {rsvp.isPending
          ? t("gatherings:rsvpControl.pendingCta")
          : hasExternalRsvp
            ? t("gatherings:rsvpControl.markGoingCta")
            : gathering.isFull
              ? t("gatherings:rsvpControl.waitlistCta")
              : t(gathering.ctaKey)}
      </Button>
      {/* "Maybe" is not offered on a full gathering: there is no seat to be
          undecided about, and the honest next step there is the waitlist. */}
      {(hasExternalRsvp || !gathering.isFull) && (
        <Button
          variant="ghost"
          className={styles.fullBtn}
          disabled={rsvp.isPending}
          onClick={rsvp.markMaybe}
        >
          {t("gatherings:rsvpControl.maybeCta")}
        </Button>
      )}
      {onMessageHost && (
        <Button
          variant="ghost"
          className={styles.fullBtn}
          onClick={onMessageHost}
        >
          {messageLabel}
        </Button>
      )}
    </div>
  );
}
