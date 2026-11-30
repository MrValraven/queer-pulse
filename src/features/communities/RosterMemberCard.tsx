import { Link } from "react-router-dom";
import { FiCheck, FiGift } from "react-icons/fi";
import { Avatar, Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { MemberStaffBadge } from "../../shared/staff/MemberStaffBadge";
import type { RosterMember } from "./community.model";
import { photoOf } from "./communityPeople";
import { alsoIn } from "./communityConnections";
import { RoleBadge } from "./CommunityBadges";
import { RosterMessageButton } from "./RosterMessageButton";
import { CommunityMemberAvatarRing } from "./badges/CommunityMemberAvatarRing";
import { CommunityMemberFlair } from "./badges/CommunityMemberFlair";
import cardStyles from "./RosterMemberCard.module.css";
import inactiveStyles from "./inactiveMemberName.module.css";

interface RosterMemberCardProps {
  member: RosterMember;
  communitySlug: string;
  /** Staff viewing another member's card outside a space. */
  isGiftable: boolean;
  onSendGift: (member: RosterMember) => void;
}

/** One member card on the roster tab. The worn badge rings the avatar and
 *  chips in the one row under the name, beside the staff badge and the role
 *  pill; staff also get a "Send a gift" action beside the message action
 *  (a sibling of the name link and outside it). */
export function RosterMemberCard({
  member,
  communitySlug,
  isGiftable,
  onSendGift,
}: RosterMemberCardProps) {
  const { t } = useTranslation();
  const { demoMode } = useDemoMode();
  const others = alsoIn(member.slug, communitySlug, demoMode);

  const pronounsAndHood = [member.pronouns, member.hood]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={cardStyles.card}>
      <div className={cardStyles.avatar}>
        <CommunityMemberAvatarRing
          communitySlug={communitySlug}
          member={member}
        >
          <Avatar
            initials={member.initials}
            tint={member.tint}
            src={photoOf(member, demoMode)}
            size={48}
            // The member's name is rendered as visible text right beside
            // this avatar (see .name below), so the image is decorative:
            // omit `alt` (alt="") to avoid a screen reader double-reading
            // the name (axe image-redundant-alt).
            verified={member.verified}
          />
        </CommunityMemberAvatarRing>
      </div>
      <div className={cardStyles.body}>
        <div className={cardStyles.name}>
          {member.slug ? (
            <Link
              to={`/members/${member.slug}`}
              className={cardStyles.nameLink}
            >
              {member.name}
            </Link>
          ) : (
            <span
              className={
                member.isInactiveMember
                  ? inactiveStyles.inactiveName
                  : undefined
              }
            >
              {member.name}
            </span>
          )}
        </div>
        {/* One chip row for every card, staff badge first, so each card
            keeps the same shape under the name. */}
        <div className={cardStyles.chips}>
          <MemberStaffBadge slug={member.slug} />
          <RoleBadge role={member.role} />
          <CommunityMemberFlair communitySlug={communitySlug} member={member} />
          {member.verified && (
            <span className={cardStyles.verified}>
              <FiCheck aria-hidden /> {t("communities:detail.roster.verified")}
            </span>
          )}
        </div>
        {member.title && <div className={cardStyles.title}>{member.title}</div>}
        {pronounsAndHood && (
          <div className={cardStyles.meta}>{pronounsAndHood}</div>
        )}
        {others.length > 0 && (
          <div className={cardStyles.alsoIn}>
            {t("communities:detail.roster.alsoIn", {
              names: others.join(", "),
            })}
          </div>
        )}
      </div>
      {/* An inactive member's stand-in has no profile to message or gift. */}
      {member.slug && !member.isInactiveMember && (
        <div className={cardStyles.actions}>
          <RosterMessageButton
            member={member}
            className={`${cardStyles.action} ${cardStyles.actionOutlined}`}
          />
          {isGiftable && (
            <Button
              variant="quiet"
              size="sm"
              className={cardStyles.action}
              aria-label={t("communities:badges.sendGiftAria", {
                name: member.name,
              })}
              onClick={() => onSendGift(member)}
            >
              <FiGift aria-hidden /> {t("communities:badges.sendGift")}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
