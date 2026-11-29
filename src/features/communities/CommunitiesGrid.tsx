import { useRef } from "react";
import {
  FadeIn,
  LoadErrorState,
  LoadMoreFooter,
  SectionHead,
  SkeletonLine,
} from "../../shared/components/ui";
import { useCommunityMembership } from "../../app/providers/useCommunityMembership";
import { CommunityJoinFlowModal } from "./CommunityJoinFlowModal";
import { CommunityCard } from "./CommunityCard";
import { FeaturedCommunityCard } from "./FeaturedCommunityCard";
import { SuggestedCommunitiesSection } from "./SuggestedCommunitiesSection";
import { CommunitiesDiscoverEmptyState } from "./CommunitiesDiscoverEmptyState";
import type { DiscoverCommunities } from "./useDiscoverCommunities";
import { useSuggestedBand } from "./useSuggestedBand";
import { useJoinLandingSpot } from "./useJoinLandingSpot";
import type { Community } from "../homepage/data/types";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CommunitiesPage.module.css";

function CommunityCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden>
      <SkeletonLine width={84} height={20} style={{ borderRadius: 6 }} />
      <SkeletonLine width="70%" height={21} />
      <SkeletonLine width="100%" height={14} />
      <SkeletonLine width="85%" height={14} />
      <div className={styles.foot}>
        <SkeletonLine width={90} height={13} />
        <SkeletonLine width={64} height={13} />
      </div>
    </div>
  );
}

/**
 * The `/communities` directory's card grid, the results body of
 * `CommunitiesFilterLayout`. The `discover` state driving it is owned by
 * `CommunitiesHubPage`; its `membership` (the Membership control's pick) is
 * the only thing that changes which pool it draws from. Renders bare inside
 * the layout's results column.
 *
 * `isPending` lets the host hold the grid on its skeletons past its own
 * fetch. Joined needs it: the membership map (a separate query) decides
 * whether that pick stands at all, so if the list endpoint lands first the
 * grid would otherwise flash "no communities match" before the host knows
 * whether the member has any.
 */
export function CommunitiesGrid({
  discover,
  isPending = false,
  onShowAll,
}: {
  discover: DiscoverCommunities;
  isPending?: boolean;
  /** Switches the Membership control back to All, for the empty state a
   *  Not joined pick shows once the member has joined every community. */
  onShowAll: () => void;
}) {
  const { t } = useTranslation();
  const { isMember } = useCommunityMembership();
  const { demoMode, featured, membership } = discover;
  const isJoinedOnly = membership === "joined";
  const isShowingSkeletons = discover.isShowingSkeletons || isPending;
  const suggestedBand = useSuggestedBand(featured?.slug);
  const isShowingSuggested =
    !isJoinedOnly &&
    !discover.hasActiveRefinement &&
    suggestedBand.isShowingBand;
  const suggestedSlugs = new Set(
    suggestedBand.communities.map((community) => community.slug),
  );
  const browseItems = isShowingSuggested
    ? discover.gridItems.filter(
        (community) => !community.slug || !suggestedSlugs.has(community.slug),
      )
    : discover.gridItems;
  const isShowingBrowseHead =
    isShowingSuggested && !isShowingSkeletons && browseItems.length > 0;

  const gridRef = useRef<HTMLDivElement>(null);
  const { captureLandingSpot, focusLandingSpot } = useJoinLandingSpot(
    gridRef,
    browseItems.map((community) => community.slug),
  );
  const handleJoin = (community: Community) => {
    captureLandingSpot(community.slug);
    discover.setJoining(community);
  };
  const handleCloseJoin = () => {
    // Runs before the modal unmounts. On Not joined the joined card has left
    // the list, so its focus restore lands nowhere and this spot stands.
    focusLandingSpot();
    discover.setJoining(null);
  };

  /** Demo reads the session membership store; live trusts the card's own DTO. */
  const isJoined = (
    slug: string | undefined,
    myRole: string | null | undefined,
  ) => (demoMode ? (slug ? isMember(slug) : false) : myRole != null);

  return (
    <>
      {discover.isShowingFeatured && featured && (
        <div className={styles.featured}>
          <FeaturedCommunityCard
            community={featured}
            isJoined={isJoined(featured.slug, featured.myRole)}
          />
        </div>
      )}

      {/* "Suggested for you" sits between the featured hero and the browse
          grid, the same slot the featured card occupies in the discovery
          hierarchy. Hidden on Joined: every suggestion is by definition a
          community the viewer has not joined, which is a stranger in a list
          of your own. It also drops out the moment the member starts
          narrowing the directory, same rule as the featured card: a
          connection-ranked band is not an answer to a search they typed. The
          section renders nothing when the list is empty, so most viewers see
          no change here at all. While the band is showing, the browse grid
          drops every suggested community (`useSuggestedBand` is the shared
          list), so each community appears once on the page, and the grid
          gets its own heading so it reads as the rest of the directory. The
          section stays mounted even once the band empties, because its join
          modal outlives the card that opened it. */}
      {!isJoinedOnly && !discover.hasActiveRefinement && (
        <SuggestedCommunitiesSection excludeSlug={featured?.slug} />
      )}

      {!isShowingSkeletons && discover.hasListFailed ? (
        <LoadErrorState onRetry={discover.retryList} />
      ) : !isShowingSkeletons && discover.visible.length === 0 ? (
        <CommunitiesDiscoverEmptyState
          q={discover.q}
          filter={discover.filter}
          isOpenOnly={discover.isOpenOnly}
          isBusyOnly={discover.isBusyOnly}
          tagIds={discover.tagIds}
          membership={membership}
          onShowAll={onShowAll}
          setSearchInput={discover.setSearchInput}
          setFilter={discover.setFilter}
          setOpenOnly={discover.setIsOpenOnly}
          setBusyOnly={discover.setIsBusyOnly}
          setTagIds={discover.setTagIds}
        />
      ) : (
        <>
          {isShowingBrowseHead && (
            <SectionHead
              className={`${styles.browseHead} ${styles.compactSectionHead}`}
              title={t("communities:discover.browse.heading")}
            />
          )}
          <div ref={gridRef} className={styles.gridInLayout}>
            {isShowingSkeletons
              ? Array.from({ length: 6 }).map((_, index) => (
                  <CommunityCardSkeleton key={index} />
                ))
              : browseItems.map((community, index) => (
                  // Keyed by slug: two communities may legitimately share a
                  // name, and a name can be edited under React's feet.
                  <FadeIn
                    key={community.slug ?? community.href}
                    delay={Math.min(index, 8) * 60}
                  >
                    <CommunityCard
                      community={community}
                      joined={isJoined(community.slug, community.myRole)}
                      onJoin={handleJoin}
                    />
                  </FadeIn>
                ))}
          </div>
        </>
      )}

      {!isShowingSkeletons && discover.hasNextPage && (
        <LoadMoreFooter
          className={styles.loadMore}
          // Held while the cards on screen still belong to the previous sort
          // or filter: `hasNextPage` describes that run, so paging now would
          // append the incoming run's second page under rows it does not
          // continue. It frees itself as soon as the new first page lands.
          isFetchingNextPage={
            discover.isFetchingNextPage || discover.isShowingStaleResults
          }
          // ENG-501: a failed page keeps the loaded cards; this line says so
          // and the button retries that page.
          isFetchNextPageError={discover.isFetchNextPageError}
          onLoadMore={discover.fetchNextPage}
          errorMessage={t("common:error.loadMore")}
          label={t("communities:discover.loadMoreCta")}
          loadingLabel={t("communities:discover.loadingMore")}
        />
      )}

      {discover.joining && (
        <CommunityJoinFlowModal
          community={discover.joining}
          onClose={handleCloseJoin}
        />
      )}
    </>
  );
}
