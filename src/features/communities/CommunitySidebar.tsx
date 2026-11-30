import { Link, useSearchParams } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Avatar, Button, Collapse } from "../../shared/components/ui";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { routes, communityHref } from "../../app/routeMap";
import { gatheringPath } from "../gatherings/data";
import { MemberStaffBadge } from "../../shared/staff/MemberStaffBadge";
import { useMemberContact } from "../connect/useMemberContact";
import type { Community } from "../homepage/data/types";
import type { CommunityDetail, Tint } from "./communityDetails";
import { photoOf } from "./communityPeople";
import { AV_CLASS } from "./communityAvatar";
import { leadingInitials } from "../../shared/lib/initials";
import type { CommunityPulseResult } from "./api/useCommunityPulse";
import { CommunityPulseSidebarCards } from "./CommunityPulseSidebarCards";
import { CommunityGivingSidebarCard } from "./giving/CommunityGivingSidebarCard";
import { GIVING_TAB_ID } from "./giving/givingConstants";
import { CommunityBadgesSidebarCard } from "./badges/CommunityBadgesSidebarCard";
import { useCommunityCopy } from "./useCommunityCopy";
import styles from "./CommunityDetailPage.module.css";

const GATHERING = routes.gatherings;

const relTint = (t: string): Tint =>
  t === "sports" || t === "social" || t === "support"
    ? "jade"
    : t === "arts" || t === "professional"
      ? "coral"
      : "plum";

export function CommunitySidebar({
  detail,
  related,
  communityPulse,
  slug,
  communityName = "",
  givingMethodCount = 0,
  isSpace,
  isMember = false,
}: {
  detail: CommunityDetail;
  related: Community[];
  /** Recent discussion threads + open volunteer opportunities filed to this
   *  community — renders as two compact cards below "Next gathering" (own
   *  loading/error/empty handling; see `CommunityPulseSidebarCards`). */
  communityPulse: CommunityPulseResult;
  /** The community's slug, for the support card's own fetch. */
  slug?: string;
  communityName?: string;
  /** How many ways to support the community lists. The support card shows
   *  only above zero; the page passes 0 without a living hub (D4), since the
   *  card's button opens a tab only that hub renders. */
  givingMethodCount?: number;
  /** A space has no badges, so the Badges card stays off its sidebar. */
  isSpace: boolean;
  /** Picks the Badges card's member or visitor line. */
  isMember?: boolean;
}) {
  const { t } = useCommunityCopy();
  const { demoMode } = useDemoMode();
  // The support card points at the Support tab, so it folds away while that
  // tab is open and comes back when the viewer moves to another one.
  const [searchParams] = useSearchParams();
  const isGivingTabOpen = searchParams.get("tab") === GIVING_TAB_ID;
  const org = detail.organiser;
  const { connected: isOrganiserConnected, contact: contactOrganiser } =
    useMemberContact(org.slug ?? "");
  // `Community.slug` is typed optional for sources that genuinely have none
  // yet (a founding draft); every related community here comes from either
  // the demo registry or a live card DTO, both of which always carry one.
  // Filtered defensively anyway, so a malformed entry with no slug is simply
  // skipped and never turns into a `/community/undefined` link.
  const relatedWithSlug = related.filter(
    (c): c is Community & { slug: string } => Boolean(c.slug),
  );
  // `detail.nextEvent` is a placeholder the detail adapter always fills with
  // "to be announced", because GET /communities/:slug carries no events. The
  // real upcoming gatherings arrive on the pulse query, so when one exists it
  // is the card, RSVP button and all. Demo mode keeps the mock nextEvent
  // (`communityPulse` is deliberately empty there).
  const upcoming = communityPulse.events[0];
  const nextEvent = upcoming
    ? {
        dd: upcoming.dd,
        mm: upcoming.mm,
        title: upcoming.title,
        meta: upcoming.meta,
        spots: upcoming.spots,
        slug: upcoming.slug,
        tba: false,
      }
    : detail.nextEvent;
  const orgAvatar = (
    <Avatar
      initials={org.initials}
      tint={org.tint}
      src={photoOf(org, demoMode)}
      size={48}
      alt={org.name}
    />
  );
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sbC}>
        <div className={styles.sbLbl}>
          {t("communities:detail.sidebar.organiser")}
        </div>
        <div className={styles.sbOrgAv}>
          {org.slug ? (
            <Link to={`/members/${org.slug}`} title={org.name}>
              {orgAvatar}
            </Link>
          ) : (
            orgAvatar
          )}
        </div>
        <div className={styles.sbOrgName}>
          <span className={styles.nameRow}>
            {org.slug ? (
              <Link to={`/members/${org.slug}`} style={{ color: "inherit" }}>
                {org.name}
              </Link>
            ) : (
              org.name
            )}
            <MemberStaffBadge slug={org.slug} />
          </span>
        </div>
        <div className={styles.sbBadge}>{org.role}</div>
        <p className={styles.sbOrgBio}>{detail.organiser.bio}</p>
        {/* Only when the organiser resolves to a real member. The avatar and
            name links above already guard on this; without the same guard here
            the Message button opened a Connect modal with no recipient. */}
        {org.slug && (
          <Button
            variant="ghost"
            className={styles.sbFull}
            onClick={() =>
              contactOrganiser({ slug: org.slug!, name: org.name })
            }
          >
            {isOrganiserConnected
              ? t("connect:contact.message")
              : t("communities:detail.sidebar.connectCta")}
          </Button>
        )}
      </div>

      <div className={styles.sbC}>
        <div className={styles.sbLbl}>
          {t("communities:detail.sidebar.nextGathering")}
        </div>
        <div className={styles.sbEvDate}>
          <div className={styles.sbEDd}>{nextEvent.dd}</div>
          <div className={styles.sbEDm}>{nextEvent.mm}</div>
        </div>
        <div className={styles.sbETitle}>{nextEvent.title}</div>
        <div className={styles.sbEMeta}>{nextEvent.meta}</div>
        {nextEvent.spots && (
          <div className={styles.sbESpots}>
            <span className={styles.sbESdot} />
            {nextEvent.spots}
          </div>
        )}
        {!nextEvent.tba && (
          <Button
            variant="primary"
            to={nextEvent.slug ? gatheringPath(nextEvent.slug) : GATHERING}
            className={styles.sbFull}
            style={{ marginTop: 14 }}
          >
            {t("communities:detail.sidebar.rsvpCta")}{" "}
            <FiArrowRight aria-hidden />
          </Button>
        )}
      </div>

      <Collapse
        isOpen={givingMethodCount > 0 && Boolean(slug) && !isGivingTabOpen}
      >
        <CommunityGivingSidebarCard
          slug={slug ?? ""}
          communityName={communityName}
        />
      </Collapse>

      {slug && !isSpace && (
        <CommunityBadgesSidebarCard
          communityName={communityName}
          isMember={isMember}
        />
      )}

      <CommunityPulseSidebarCards pulse={communityPulse} />

      {relatedWithSlug.length > 0 && (
        <div className={styles.sbC}>
          <div className={styles.sbLbl}>
            {t("communities:detail.sidebar.relatedCommunities")}
          </div>
          {relatedWithSlug.map((c) => (
            <Link
              key={c.slug}
              to={communityHref(c)}
              className={styles.sbRelItem}
            >
              <div
                className={[styles.sbRelIc, AV_CLASS[relTint(c.type)]].join(
                  " ",
                )}
              >
                {leadingInitials(c.name, { shouldSkipConnectors: true })}
              </div>
              <div>
                <div className={styles.sbRelName}>{c.name}</div>
                <div className={styles.sbRelCt}>{c.count}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </aside>
  );
}
