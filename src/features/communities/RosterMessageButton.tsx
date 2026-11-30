import { FiMessageCircle, FiUserPlus } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMemberContact } from "../connect/useMemberContact";
import type { RosterMember } from "./community.model";
import styles from "./CommunityHubTabs.module.css";

/**
 * The roster card's "Connect" / "Message" affordance: a `span role="button"` (no `<button>`
 * inside the profile `<Link>`, per the design rule). Its own component so
 * `useMemberContact` runs at a component top level rather than inside
 * RosterTab's `shown.map`, where a hook call would be illegal. `className`
 * swaps in the caller's look; without one it keeps the small `.msgBtn` pill.
 */
export function RosterMessageButton({
  member,
  className = styles.msgBtn,
}: {
  member: RosterMember;
  className?: string;
}) {
  const { t } = useTranslation();
  const { connected, contact } = useMemberContact(member.slug ?? "");
  const reachOut = () =>
    contact({ slug: member.slug ?? "", name: member.name });
  return (
    <span
      role="button"
      tabIndex={0}
      className={className}
      onClick={reachOut}
      onKeyDown={(event) =>
        (event.key === "Enter" || event.key === " ") &&
        (event.preventDefault(), reachOut())
      }
    >
      {connected ? <FiMessageCircle aria-hidden /> : <FiUserPlus aria-hidden />}{" "}
      {connected
        ? t("connect:contact.message")
        : t("communities:detail.roster.connectCta")}
    </span>
  );
}
