import { FiExternalLink } from "react-icons/fi";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { externalRsvpLinkHost } from "./externalRsvpLink";
import styles from "./ExternalRsvpReminder.module.css";

/**
 * The host name of an external RSVP page as a link, opening in a new tab. It
 * carries the same new-tab treatment as `ExternalRsvpButton`: the icon, the
 * spoken "(opens in a new tab)" and `rel` without a referrer.
 *
 * Shared by the going member's reminder and the host's note, so both point
 * at the same place.
 */
export function ExternalRsvpHostLink({ url }: { url: string }) {
  const { t } = useTranslation();
  // An unparseable link cannot be shortened, so the link shows it whole.
  const host = externalRsvpLinkHost(url) ?? url;

  return (
    <a
      className={styles.hostLink}
      href={url}
      target="_blank"
      rel="noopener noreferrer nofollow"
    >
      {host} <FiExternalLink aria-hidden className={styles.hostLinkIcon} />
      <span className="visuallyHidden">
        {t("gatherings:gathering.where.opensInNewTab")}
      </span>
    </a>
  );
}

/**
 * "Find your RSVP on shotgun.live", the note line inside the plum "you're
 * in" panel of an event whose guests RSVP on another site. The host name
 * links to the page so a member can find their ticket again.
 *
 * It points at the site and says nothing about whether the guest finished
 * there: QueerPulse never learns that. The caller passes the panel's note
 * class, so the line reads as one of the panel's own notes.
 */
export function ExternalRsvpReminder({
  url,
  className,
}: {
  url: string;
  className?: string;
}) {
  return (
    <p className={className}>
      <Translation
        i18nKey="gatherings:rsvpControl.externalReminder"
        slots={{ host: <ExternalRsvpHostLink url={url} /> }}
      />
    </p>
  );
}
