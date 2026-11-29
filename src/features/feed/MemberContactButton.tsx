import type { JSX, ReactNode } from "react";
import { FiClock, FiMessageCircle, FiUserPlus } from "react-icons/fi";
import { useConnectionsHydrated } from "../../app/providers/useConnections";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMemberContact } from "../connect/useMemberContact";
import styles from "./MemberContactButton.module.css";

/**
 * The one action on a feed member card, in three states. A connection gets
 * "Say hi", which opens the message thread. A member you have already asked
 * gets "Pending" with a clock, read from the sent requests the server reports,
 * so it survives a refresh; it still opens the Connect modal, which shows the
 * "already reached out" notice. Anyone else gets "Connect", which opens the
 * Connect modal (or its accept/decline panel when this member has already
 * asked). The signed-in member's own card, and an actor with no slug to
 * address, get no button at all.
 *
 * Every accessible name carries the person, so a screen reader listing a page
 * of cards hears who each button is for.
 *
 * `tone` sets the weight, and every state of one card shares it:
 * - `solid` (the default) is for a card whose one action this is, the
 *   single-person member card: "Connect" is the flat coral primary and
 *   "Say hi" and "Pending" the tonal coral.
 * - `ghost` is for a list that holds a button per person, the "people
 *   joined" card: all three states are the outlined ink pill with an icon,
 *   the same button the "People you might know" strip uses, so no row reads
 *   as the card's primary action.
 *
 * `isCollapsible` lets the button fold to a 44px round icon when the nearest
 * `member-contact` container is too narrow for the label (see
 * MemberContactButton.module.css). The accessible name is the full
 * `aria-label` either way.
 */
export function MemberContactButton({
  slug,
  name,
  tone = "solid",
  isCollapsible = false,
}: {
  slug: string;
  name: string;
  tone?: "solid" | "ghost";
  isCollapsible?: boolean;
}): JSX.Element | null {
  const { t } = useTranslation();
  const { connected, isSelf, contact } = useMemberContact(slug);
  const { isPending } = useConnectionsHydrated();
  const hasSentRequest = !connected && isPending(slug);
  if (slug === "" || isSelf) return null;

  const isGhost = tone === "ghost";
  const hasIcon = isGhost || isCollapsible;
  const renderContent = (icon: ReactNode, label: string) =>
    hasIcon ? (
      <>
        {icon}
        <span className={styles.label}>{label}</span>
      </>
    ) : (
      label
    );

  const state = connected
    ? {
        variant: "soft" as const,
        ariaLabel: t("feed:memberCard.action.sayHiAria", { name }),
        content: renderContent(
          <FiMessageCircle aria-hidden />,
          t("feed:memberCard.action.sayHi"),
        ),
      }
    : hasSentRequest
      ? {
          variant: "soft" as const,
          ariaLabel: t("feed:memberCard.action.pendingAria", { name }),
          // The clock shows in every tone: it is what says "waiting".
          content: (
            <>
              <FiClock aria-hidden />
              <span className={styles.label}>
                {t("feed:memberCard.action.pending")}
              </span>
            </>
          ),
        }
      : {
          variant: "primary" as const,
          ariaLabel: t("feed:memberCard.action.connectAria", { name }),
          content: renderContent(
            <FiUserPlus aria-hidden />,
            t("feed:action.connect"),
          ),
        };

  const isFlatPrimary = !isGhost && state.variant === "primary";
  const className = [
    styles.contact,
    isFlatPrimary && styles.flat,
    isCollapsible && styles.collapsible,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Button
      variant={isGhost ? "ghost" : state.variant}
      size="sm"
      className={className}
      aria-label={state.ariaLabel}
      onClick={() => contact({ slug, name })}
    >
      {state.content}
    </Button>
  );
}
