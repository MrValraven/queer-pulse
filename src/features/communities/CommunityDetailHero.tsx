import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiMail } from "react-icons/fi";
import { Translation } from "../../shared/i18n/Translation";
import { communityDirectoryPath } from "../../app/routeMap";
import type { Community } from "../homepage/data/types";
import type { CommunityDetail, Person } from "./communityDetails";
import type { CommunityParentRef } from "./api/communities.api";
import { CommunityHeroActions } from "./CommunityHeroActions";
import { CommunityHeroSecondaryActions } from "./CommunityHeroSecondaryActions";
import { SpaceBreadcrumb } from "./SpaceBreadcrumb";
import { leadingInitials } from "../../shared/lib/initials";
import { isBookClub } from "./communityKind";
import { useCommunityCopy } from "./useCommunityCopy";
import styles from "./CommunityDetailPage.module.css";

/** Community detail hero: breadcrumb, title, meta row and the join/edit CTAs.
 *  The save/share/report icon row is `CommunityHeroSecondaryActions`, split
 *  out purely to keep this component under the repo's 200-line limit. */
export function CommunityDetailHero({
  community,
  detail,
  avatarImageUrl,
  joined,
  requested,
  isInvited,
  isInviteOnlyLocked,
  canDeclineInvite,
  canWithdrawRequest,
  joinLabel,
  canEdit,
  heroAvatars,
  memberNum,
  hasCount,
  saved,
  onToggleSave,
  onJoin,
  onLeave,
  onAcceptInvite,
  onDeclineInvite,
  onWithdrawRequest,
  onEdit,
  parent = null,
  isParentMembershipRequired = false,
}: {
  community: Community;
  detail: CommunityDetail;
  /** The community's own square identity mark, or "" when it has none (PRD-146).
   *  Empty falls back to the generated initial, exactly as the founding
   *  wizard's live card preview does. */
  avatarImageUrl: string;
  joined: boolean;
  requested: boolean;
  isInvited: boolean;
  isInviteOnlyLocked: boolean;
  canDeclineInvite: boolean;
  canWithdrawRequest: boolean;
  joinLabel: string;
  canEdit: boolean;
  heroAvatars: Person[];
  memberNum: number;
  hasCount: boolean;
  saved: boolean;
  onToggleSave: () => void;
  onJoin: () => void;
  onLeave: () => void;
  onAcceptInvite: () => void;
  onDeclineInvite: () => void;
  onWithdrawRequest: () => void;
  onEdit: () => void;
  /** Set on a space (subcommunity): its parent. Swaps the plain back link
   *  for `SpaceBreadcrumb` and drives `CommunityHeroActions`' parent gate. */
  parent?: CommunityParentRef | null;
  /** True until the viewer joins the space's parent. */
  isParentMembershipRequired?: boolean;
}) {
  const { t, kind, copyKey } = useCommunityCopy();
  const isBookClubHero = isBookClub(kind);
  // The report subject id for a `community` report IS the slug. Prefer the one
  // the card DTO carries; fall back to the route param, which this hero only
  // ever renders under (`/community/:slug` or `/book-club/:slug`), so a source
  // that does not carry a slug still gets a working report path.
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const communitySlug = community.slug ?? routeSlug;
  // A group named after its book (the backfill sets now_reading = name) would
  // repeat the H1, so the line shows only when the book adds something.
  // A book club leads with its book above the name whenever it names one.
  const nowReading = detail.nowReading?.trim() ?? "";
  const shouldShowNowReading =
    !isBookClubHero &&
    nowReading !== "" &&
    nowReading !== community.name.trim();
  const shouldShowReadingLead = isBookClubHero && nowReading !== "";
  const nowReadingLine = (
    <Translation
      i18nKey={copyKey("communities:detail.nowReading")}
      components={{ strong: <strong /> }}
      values={{ book: nowReading }}
    />
  );
  return (
    <header
      className={styles.hero}
      // Plain data attribute (not a CSS-module class) so base.css's
      // `main[data-page-main]:has(...)` can tint the reserved nav-band gap
      // plum too, instead of leaving a cream strip above the hero.
      data-plum
    >
      <div className={`wrap ${styles.heroInner}`}>
        <div className={styles.crumbRow}>
          {parent ? (
            <SpaceBreadcrumb parent={parent} spaceName={community.name} />
          ) : (
            <Link
              to={communityDirectoryPath(kind)}
              className={styles.breadcrumb}
              data-tap-target
            >
              <FiArrowLeft aria-hidden /> {t("communities:detail.breadcrumb")}
            </Link>
          )}
          <div className={styles.typeBadge}>
            <span className={styles.dot} />
            {isBookClubHero ? t("communities:kind.bookClub") : detail.badge}
          </div>
        </div>
        {shouldShowReadingLead && (
          <p className={styles.heroReadingLead}>{nowReadingLine}</p>
        )}
        <div className={styles.h1Row}>
          {/* The community's own mark. Decorative: its name is the heading
              right beside it, so naming the image would only repeat it to a
              screen reader. A community with no mark keeps the generated
              initial the founding wizard's card preview already shows. */}
          <span className={styles.heroMark} aria-hidden>
            {avatarImageUrl ? (
              <img
                className={styles.heroMarkImg}
                src={avatarImageUrl}
                alt=""
                referrerPolicy="no-referrer"
              />
            ) : (
              leadingInitials(community.name, {
                fallback: "•",
                shouldSkipConnectors: true,
              })
            )}
          </span>
          <h1 className={styles.h1}>{community.name}</h1>
        </div>
        <p className={styles.heroSub}>{community.description}</p>
        {shouldShowNowReading && (
          <p className={styles.heroReading}>{nowReadingLine}</p>
        )}
        {isInvited && (
          <p className={styles.inviteBanner}>
            <FiMail aria-hidden /> {t("communities:detail.invite.banner")}
          </p>
        )}
        <div className={styles.heroMeta}>
          <span>{community.count}</span>
          <span className={styles.metaSep} />
          <span>{detail.founded}</span>
          <span className={styles.metaSep} />
          <span>{detail.cadence}</span>
        </div>
        <div className={styles.actRow}>
          <CommunityHeroActions
            joined={joined}
            requested={requested}
            isInvited={isInvited}
            isInviteOnlyLocked={isInviteOnlyLocked}
            canDeclineInvite={canDeclineInvite}
            canWithdrawRequest={canWithdrawRequest}
            joinLabel={joinLabel}
            parent={parent}
            isParentMembershipRequired={isParentMembershipRequired}
            onJoin={onJoin}
            onLeave={onLeave}
            onAcceptInvite={onAcceptInvite}
            onDeclineInvite={onDeclineInvite}
            onWithdrawRequest={onWithdrawRequest}
          />
          <CommunityHeroSecondaryActions
            canEdit={canEdit}
            onEdit={onEdit}
            saved={saved}
            onToggleSave={onToggleSave}
            community={community}
            communitySlug={communitySlug}
            joined={joined}
            isSpace={parent != null}
            heroAvatars={heroAvatars}
            memberNum={memberNum}
            hasCount={hasCount}
          />
        </div>
      </div>
    </header>
  );
}
