import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import {
  FiInbox,
  FiUsers,
  FiUserCheck,
  FiCalendar,
  FiUserPlus,
  FiMessageCircle,
} from "react-icons/fi";
import { AppShell } from "../../shared/components/layout";
import {
  SkeletonAvatar,
  SkeletonLine,
  EmptyState,
  PullToRefresh,
  Tabs,
} from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat, type Formatters } from "../../shared/i18n/format";
import type { TFunction } from "../../shared/i18n/types";
import type { HubPost } from "../communities/HubPulseCard";
import {
  FEED_TABS,
  FEED_TAB_LABEL_KEY,
  type FeedTab,
  type FeedTabIcon,
} from "./feed.data";
import type { FeedItem } from "./api/feed.api";
import { feedItemToPost } from "./api/feed.adapters";
import {
  MemberCard,
  CommunityPostCard,
  GatheringCard,
  ForumThreadCard,
  ArticleCard,
  CinemaNewFilmsFeedCard,
} from "./FeedCards";
import { FeedBlockConfirmHost } from "./FeedBlockConfirmHost";
import { FeedMasonryGrid } from "./FeedMasonryGrid";
import { FeedPager } from "./FeedPager";
import { useFeedPage } from "./useFeedPage";
import { FeedSidebar } from "./FeedSidebar";
import { SuggestedPeopleStrip } from "./SuggestedPeopleStrip";
import {
  demoFeedRenderEntries,
  feedRenderEntryKey,
  liveFeedRenderEntries,
} from "./groupNewMembers";
import { LiveNewMembersGroupCard } from "./NewMembersGroupCard";
import styles from "./FeedPage.module.css";

/** react-icons glyph for each tab's empty/error panel. */
const TAB_ICONS: Record<FeedTabIcon, React.ReactElement> = {
  inbox: <FiInbox />,
  communities: <FiUsers />,
  connections: <FiUserCheck />,
  gatherings: <FiCalendar />,
  people: <FiUserPlus />,
  posts: <FiMessageCircle />,
};

function FeedSkeleton() {
  return (
    <div className={styles.card} aria-hidden>
      <div className={styles.pad} style={{ display: "flex", gap: 12 }}>
        <SkeletonAvatar size={44} />
        <div style={{ flex: 1 }}>
          <SkeletonLine width="40%" height={14} />
          <SkeletonLine width="80%" height={18} style={{ marginTop: 12 }} />
          <SkeletonLine width="60%" height={13} style={{ marginTop: 10 }} />
        </div>
      </div>
    </div>
  );
}

function FeedGreeting({
  greeting,
  dateLine,
  first,
}: {
  greeting: string;
  dateLine: string;
  first: string;
}) {
  return (
    <div className={styles.greetingRow}>
      <div>
        <div className={styles.greeting}>
          {greeting}, <em>{first}</em>
        </div>
        <div className={styles.greetingDate}>{dateLine}</div>
      </div>
    </div>
  );
}

/** The feed's tab row. Uses the shared `Tabs` primitive, which brings
 *  `role="tablist"`/`role="tab"`, `aria-selected`, a roving tabindex and
 *  Arrow/Home/End traversal to what a row of bare `<button>`s never had.
 *  Visually it is the same underline row; `.tabsScroll` keeps the
 *  horizontal overflow behaviour on a phone. */
function FeedTabs({
  activeTab,
  onSelect,
}: {
  activeTab: FeedTab;
  onSelect: (tab: FeedTab) => void;
}) {
  const { t } = useTranslation();
  const tabs = FEED_TABS.map((tab) => ({
    id: tab,
    label: t(FEED_TAB_LABEL_KEY[tab]),
  }));
  return (
    <Tabs
      className={styles.tabsScroll}
      variant="underline"
      label={t("feed:tab.listAria")}
      tabs={tabs}
      active={activeTab}
      onChange={(id) => onSelect(id as FeedTab)}
    />
  );
}

/** Render the right card for one live `FeedItem`, switching on `type`. The
 *  backend merges all five types into a single ordered `/feed` page (Task 7,
 *  plus `article` from PRD-107),
 *  so it is the render layer that adapts each item to its own card.
 *  `community_post` is the one type whose card still speaks the
 *  prototype's `FeedPost` shape, so it's the one adapted via
 *  `feedItemToPost`; the other four cards render straight off the raw
 *  `FeedItem`. `default` is a defensive no-op for a future item type the
 *  backend ships before this switch is updated for it. */
function renderLiveFeedCard(
  item: FeedItem,
  fmt: Formatters,
  t: TFunction,
): React.ReactNode {
  switch (item.type) {
    case "community_post":
      return (
        <CommunityPostCard
          post={feedItemToPost(item, fmt, t)}
          communityKind={item.communityKind}
          // SOC-04: ranking explanation + the counts that make the card
          // actable. SOC-18: the room this came from, so its menu can offer
          // "show me less of this" without ever touching membership.
          signals={{
            reason: item.reason,
            reasonSubject: item.reasonSubject,
            reactionCount: item.reactionCount,
            replyCount: item.replyCount,
            myReaction: item.myReaction,
          }}
          muteTarget={
            item.source
              ? {
                  sourceKind: item.source.kind,
                  sourceId: item.source.id,
                  name: item.source.name,
                }
              : undefined
          }
          // The source's parent, when it is a space (subcommunity), so the
          // card can read "Parent, Space" (`FeedItemSource.parentName`).
          parentName={item.source?.parentName ?? null}
        />
      );
    case "gathering":
      return <GatheringCard item={item} />;
    case "forum_thread":
      return <ForumThreadCard item={item} />;
    case "new_member":
      return <MemberCard item={item} />;
    case "article":
      return <ArticleCard item={item} />;
    case "cinema_new_films":
      return <CinemaNewFilmsFeedCard item={item} />;
    default:
      return null;
  }
}

/** The feed list items for the current tab/mode. Purely presentational: the
 *  page derives the arrays and the empty/error panels, this renders the right
 *  branch. Kept separate so the reveal wrappers and skeletons stay in one place
 *  and FeedPage itself stays small. */
export function FeedListBody({
  loading,
  demoMode,
  isError,
  empty,
  emptyPanel,
  errorPanel,
  liveItems,
  liveItemPages,
  pulse,
  staticItems,
  revealDelay,
  isGroupingNewMembers = false,
}: {
  loading: boolean;
  demoMode: boolean;
  isError: boolean;
  empty: boolean;
  emptyPanel: React.ReactNode;
  errorPanel: React.ReactNode;
  liveItems: FeedItem[];
  /** `liveItems` split by loaded page, so the "All" tab groups new members
   *  page by page and a landing page leaves the cards above it alone. Without
   *  it, `liveItems` counts as one page. */
  liveItemPages?: FeedItem[][];
  pulse: HubPost[];
  staticItems: {
    key: string;
    Card: () => React.ReactElement;
    newMemberItem?: FeedItem;
  }[];
  revealDelay: (index: number) => string;
  /** The "All" tab: new members of one week share a group card. */
  isGroupingNewMembers?: boolean;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const livePages = liveItemPages ?? [liveItems];

  if (loading) {
    return (
      <>
        {Array.from({ length: 4 }).map((_, index) => (
          <FeedSkeleton key={index} />
        ))}
      </>
    );
  }

  if (!demoMode) {
    if (isError) return <div data-masonry-full>{errorPanel}</div>;
    if (empty) return <div data-masonry-full>{emptyPanel}</div>;
    return (
      <>
        {liveFeedRenderEntries(livePages, isGroupingNewMembers).map(
          (entry, index) => (
            <div
              key={feedRenderEntryKey(entry)}
              className={styles.cardReveal}
              style={{ animationDelay: revealDelay(index) }}
            >
              {entry.kind === "item" ? (
                renderLiveFeedCard(entry.item, fmt, t)
              ) : (
                <LiveNewMembersGroupCard
                  items={entry.members}
                  weekStart={entry.weekStart}
                  isContinuation={entry.isContinuation}
                />
              )}
            </div>
          ),
        )}
      </>
    );
  }

  if (empty) return <div data-masonry-full>{emptyPanel}</div>;
  return (
    <>
      {pulse.map((item, index) => (
        <div
          key={item.post.id}
          className={styles.cardReveal}
          style={{ animationDelay: revealDelay(index) }}
        >
          <CommunityPostCard hub={item} />
        </div>
      ))}
      {demoFeedRenderEntries(staticItems, isGroupingNewMembers).map(
        (entry, index) => (
          <div
            key={entry.key}
            className={styles.cardReveal}
            style={{ animationDelay: revealDelay(index + pulse.length) }}
          >
            {entry.kind === "static" ? (
              <entry.entry.Card />
            ) : (
              <LiveNewMembersGroupCard
                items={entry.members}
                weekStart={entry.weekStart}
              />
            )}
          </div>
        ),
      )}
    </>
  );
}

export function FeedPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const {
    demoMode,
    greeting,
    dateLine,
    first,
    targetTab,
    displayTab,
    leaving,
    selectTab,
    viewportRef,
    contentRef,
    hasSwitchedTab,
    loading,
    isError,
    refetch,
    empty,
    liveItems,
    liveItemPages,
    pulse,
    staticItems,
    banner,
    revealDelay,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    sidebarLoading,
    sidebarMembers,
    sidebarGatherings,
    sidebarConnections,
    tabCopy,
  } = useFeedPage();
  // ENG-501: react-query also sets `isError` when only a NEXT page failed. The
  // full error panel is for a feed with nothing loaded; once cards are on
  // screen they stay, and the pager below carries its own inline retry.
  const hasNothingLoadedError = isError && liveItems.length === 0;
  const isGroupingNewMembers = displayTab === "All";
  // Stable, because it reaches `FeedLoadMore`'s IntersectionObserver effect
  // deps; an inline arrow reconnected the observer on every render.
  const requestFeedNextPage = useCallback(() => {
    void fetchNextPage();
  }, [fetchNextPage]);

  const emptyPanel = (
    <div className={styles.cardReveal}>
      <EmptyState
        icon={TAB_ICONS[tabCopy.icon]}
        title={t(tabCopy.empty.titleKey)}
        description={t(tabCopy.empty.descriptionKey)}
        action={
          tabCopy.empty.action && {
            label: t(tabCopy.empty.action.labelKey),
            to: tabCopy.empty.action.to,
          }
        }
        secondaryAction={
          displayTab === "All"
            ? undefined
            : {
                label: t("feed:common.viewEverything"),
                onClick: () => selectTab("All"),
              }
        }
      />
    </div>
  );
  const errorPanel = (
    <EmptyState
      icon={TAB_ICONS[tabCopy.icon]}
      title={t(tabCopy.error.titleKey)}
      description={t(tabCopy.error.descriptionKey)}
      action={{
        label: t("feed:common.tryAgain"),
        onClick: () => void refetch(),
      }}
    />
  );

  return (
    <AppShell>
      <div className={styles.page}>
        <div className="wrap">
          <FeedGreeting greeting={greeting} dateLine={dateLine} first={first} />

          {banner && (
            <div className={styles.banner}>
              <span className={styles.bannerDot} aria-hidden />
              <span>
                {t("feed:banner.joined", { count: banner.joined })}
                {banner.sharing > 0 && (
                  <> · {t("feed:banner.sharing", { count: banner.sharing })}</>
                )}
              </span>
            </div>
          )}

          <div className={styles.layout}>
            <div>
              {/* SOC-05: people you might know. Sits ABOVE the tabs on
                  purpose, so it survives every tab switch with the list
                  re-mounting around it, and renders nothing at all when
                  there is no explainable suggestion to make. */}
              <SuggestedPeopleStrip />
              <FeedTabs activeTab={targetTab} onSelect={selectTab} />
              {/* useSequencedTabSwap fades the outgoing content (`.leaving`)
                  before committing the swap, then eases this viewport's height
                  across the change so it never snaps. */}
              <div ref={viewportRef} className={styles.viewport}>
                {/* Hosts the block-confirmation dialog above the cards, so the
                    dialog outlives whichever card asked for it once the block
                    optimistically removes that card from the list. Sits inside
                    the viewport, around the keyed list div below, so a tab
                    switch that remounts the list keeps the dialog open.
                    `contentRef` is a stable ref object that always points at
                    whichever list div is current. */}
                <FeedBlockConfirmHost fallbackFocusRef={contentRef}>
                  {/* Keyed on displayTab so every committed switch re-mounts
                      the panel and the card reveal replays. Without this,
                      cards shared between two tabs keep their DOM nodes and
                      silently jump into place. `tabIndex={-1}` and the named
                      region make it the host's fallback focus target once the
                      opening card is gone. */}
                  <div
                    ref={contentRef}
                    key={displayTab}
                    tabIndex={-1}
                    role="region"
                    aria-label={t("feed:list.regionAria", {
                      tab: t(FEED_TAB_LABEL_KEY[displayTab]),
                    })}
                    className={[
                      styles.list,
                      hasSwitchedTab && styles.listSwitch,
                      leaving && styles.leaving,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {/* `queryKey: ["feed"]` matches useFeed's `["feed", tab, demoMode]`
                        as a prefix: it invalidates every tab/mode variant, so a pull
                        refresh refetches whichever tab is currently displayed. */}
                    <PullToRefresh
                      onRefresh={() =>
                        queryClient.invalidateQueries({ queryKey: ["feed"] })
                      }
                    >
                      {/* Masonry card grid (FeedMasonryGrid + useMasonryLayout):
                          at desktop width each card drops into the shorter of two
                          columns, directly under the card above it, so a tall
                          card leaves no hole beside a short one, and a card the
                          reader has seen keeps its column when another one
                          folds; a phone gets a single column. The DOM stays in feed order, so Tab and
                          screen readers follow the feed. `data-masonry-full`
                          marks the empty/error panels and the pager row below,
                          which span the full width. */}
                      <FeedMasonryGrid>
                        <FeedListBody
                          loading={loading}
                          demoMode={demoMode}
                          isError={hasNothingLoadedError}
                          empty={empty}
                          emptyPanel={emptyPanel}
                          errorPanel={errorPanel}
                          liveItems={liveItems}
                          liveItemPages={liveItemPages}
                          pulse={pulse}
                          staticItems={staticItems}
                          revealDelay={revealDelay}
                          isGroupingNewMembers={isGroupingNewMembers}
                        />
                        {/* Live-only infinite-scroll pager. Self-guards on
                            `hasNextPage` (false in demo mode, where the feed hook is
                            disabled), so it renders nothing until there's a real
                            next cursor page to fetch. A failed next page turns it
                            into an inline retry under the cards already loaded. */}
                        {!demoMode &&
                          !loading &&
                          !hasNothingLoadedError &&
                          !empty && (
                            <div data-masonry-full>
                              <FeedPager
                                hasNextPage={hasNextPage}
                                fetchNextPage={requestFeedNextPage}
                                isFetchingNextPage={isFetchingNextPage}
                                isFetchNextPageError={isFetchNextPageError}
                              />
                            </div>
                          )}
                      </FeedMasonryGrid>
                    </PullToRefresh>
                  </div>
                </FeedBlockConfirmHost>
              </div>
            </div>
            <FeedSidebar
              loading={sidebarLoading}
              populated={demoMode}
              members={sidebarMembers}
              gatherings={sidebarGatherings}
              connections={sidebarConnections}
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
