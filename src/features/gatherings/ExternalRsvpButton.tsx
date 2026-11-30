import { FiExternalLink } from "react-icons/fi";
import { Button, type ButtonVariant } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { externalRsvpLinkHost } from "./externalRsvpLink";

/**
 * "RSVP on shotgun.live": the way in when guests RSVP on another site. It
 * opens the host's own page in a new tab and says where it goes, so the
 * member knows they are leaving QueerPulse. The new tab is announced to
 * screen readers the same way the payment link does it.
 *
 * DISPLAY ONLY. QueerPulse never learns whether the guest finished RSVPing
 * over there, so this button claims nothing about the outcome.
 */
export function ExternalRsvpButton({
  url,
  size,
  variant = "primary",
  className,
}: {
  url: string;
  size?: "lg";
  /** `ghost-dark` inside the plum "you're in" panel. */
  variant?: ButtonVariant;
  className?: string;
}) {
  const { t } = useTranslation();
  // An unparseable link cannot be shortened, so the button shows it whole.
  const host = externalRsvpLinkHost(url) ?? url;

  return (
    <Button
      href={url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      size={size}
      variant={variant}
      className={className}
    >
      {t("gatherings:rsvpControl.externalCta", { host })}{" "}
      <FiExternalLink aria-hidden />
      <span className="visuallyHidden">
        {t("gatherings:gathering.where.opensInNewTab")}
      </span>
    </Button>
  );
}
