import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useMotionPrefs } from "../../app/providers/motionPrefs";
import { AppShell } from "../../shared/components/layout";
import {
  FilterPageFrame,
  useFilterPageState,
} from "../../shared/components/filterPage";
import { PageMeta } from "../../shared/seo";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { CommunitiesHubHeader } from "./CommunitiesHubHeader";
import { CommunitiesYourBand } from "./CommunitiesYourBand";
import { CommunitiesFilterLayout } from "./CommunitiesFilterLayout";
import { CommunitiesGrid } from "./CommunitiesGrid";
import {
  CommunitiesMembershipControl,
  type MembershipControlHandle,
} from "./CommunitiesMembershipControl";
import { CommunitiesYourActivity } from "./CommunitiesYourActivity";
import { CommunitiesDiscoverOutro } from "./CommunitiesDiscoverOutro";
import { CommunityGateModal } from "./CommunityGateModal";
import {
  COMMUNITIES_FILTER_SECTION_KEYS,
  COMMUNITIES_PANEL_STORAGE_KEY,
  COMMUNITIES_SECTIONS_STORAGE_KEY,
} from "./communitiesFilterSections";
import { useCommunitiesHomeData } from "./useCommunitiesHomeData";
import { useCommunitiesMembershipParam } from "./useCommunitiesMembershipParam";
import { useDiscoverCommunities } from "./useDiscoverCommunities";
import { focusAfterScroll } from "./focusAfterScroll";
import styles from "./CommunitiesHubPage.module.css";

/**
 * The `/communities` page, on the members directory's filter-page layout,
 * top to bottom: the header, the "Your communities" band (quick links and
 * moderator to-dos), the directory with its Membership control (All /
 * Joined / Not joined, in `?membership=`), the weekly digest, pulse and rail
 * for a viewer with memberships, then the outro. Auth-gated, so there is no
 * signed-out case.
 *
 * The band and the Membership control hold their place while the membership
 * map resolves, so the directory never moves when it lands, and fold away
 * for a viewer who belongs to no community. Everything below the directory
 * folds open once the map lands with at least one community.
 */
export function CommunitiesHubPage() {
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const { membership, setMembership, hasMemberships, isMembershipsResolving } =
    useCommunitiesMembershipParam();
  const discover = useDiscoverCommunities(membership);
  const homeData = useCommunitiesHomeData();
  const filterPage = useFilterPageState({
    panelStorageKey: COMMUNITIES_PANEL_STORAGE_KEY,
    sectionsStorageKey: COMMUNITIES_SECTIONS_STORAGE_KEY,
    sectionKeys: COMMUNITIES_FILTER_SECTION_KEYS,
  });
  const directoryAnchorRef = useRef<HTMLDivElement>(null);
  const membershipControlRef = useRef<MembershipControlHandle>(null);
  // The band and the control keep their room while the map is in flight.
  const isMembershipUiShown = isMembershipsResolving || hasMemberships;
  // Joined waits on the membership map: it decides whether that pick stands.
  const isGridPending = membership === "joined" && isMembershipsResolving;
  const [searchParams, setSearchParams] = useSearchParams();
  // `/community/:slug` redirects here with `?gate=<slug>` for a community the
  // viewer is not on the roster of and whose tier is not `public`. The grid
  // renders underneath as it always does, so dismissing the card leaves them
  // somewhere they can act, with a door still open.
  const gateSlug = searchParams.get("gate");

  // Focus follows the pick to the control, so a keyboard or screen reader
  // user lands on the scope they just chose. `preventScroll` leaves the page
  // where the scroll put it.
  const showOnlyJoined = () => {
    setMembership("joined");
    directoryAnchorRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
    focusAfterScroll(
      () => membershipControlRef.current?.focusOption("joined"),
      reducedMotion,
    );
  };

  const showAll = () => {
    setMembership("all");
    membershipControlRef.current?.focusOption("all");
  };

  return (
    <AppShell>
      <PageMeta
        title={t("communities:seo.hub.title")}
        description={t("communities:seo.hub.description")}
      />
      <FilterPageFrame>
        <CommunitiesHubHeader />
        <CommunitiesYourBand
          homeData={homeData}
          isResolving={isMembershipsResolving}
          isShown={hasMemberships}
          onShowOnlyJoined={showOnlyJoined}
        />
        <div ref={directoryAnchorRef} className={styles.directoryAnchor}>
          <h2 className="visuallyHidden">
            {t("communities:discover.directoryHeading")}
          </h2>
        </div>
        <CommunitiesFilterLayout
          discover={discover}
          filterPage={filterPage}
          isPending={isGridPending}
          membershipControl={
            <CommunitiesMembershipControl
              ref={membershipControlRef}
              membership={membership}
              onChange={setMembership}
              isShown={isMembershipUiShown}
            />
          }
        >
          <CommunitiesGrid
            discover={discover}
            isPending={isGridPending}
            onShowAll={showAll}
          />
        </CommunitiesFilterLayout>
        <CommunitiesYourActivity homeData={homeData} isShown={hasMemberships} />
        <CommunitiesDiscoverOutro />
      </FilterPageFrame>

      {gateSlug && (
        <CommunityGateModal
          slug={gateSlug}
          hostKind="community"
          onClose={() =>
            setSearchParams(
              (previous) => {
                const nextParams = new URLSearchParams(previous);
                nextParams.delete("gate");
                return nextParams;
              },
              { replace: true },
            )
          }
        />
      )}
    </AppShell>
  );
}
