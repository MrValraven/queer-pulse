import { useEffect, useState } from "react";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { useProfileData } from "../../app/providers/useProfile";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useMyCommunities } from "../communities/api/useMyCommunities";
import { communities } from "../homepage/data/communities";
import { getLiving } from "../communities/livingCommunities.data";
import type { HubPost } from "../communities/HubPulseCard";
import { membershipKind } from "../communities/membershipKind";
import { useSocial } from "../../app/providers/useSocial";
import {
  FEED_POST,
  FEED_TAB_COPY,
  NEW_THIS_WEEK,
  type FeedTab,
  type SidebarConnections,
  type SidebarMember,
  type SidebarGathering,
} from "./feed.data";
import { useConnectionsList } from "../connect/api/useConnectionsList";
import { useEvents } from "../gatherings/api/useEvents";
import { pickSidebarGatherings } from "./sidebarGatherings";
import { initials } from "./api/feed.adapters";
import { tintForSlug } from "../../shared/api/refs";
import {
  GatheringCard,
  MemberCard,
  CommunityCard,
  CommunityPostCard,
  SavedArticleCard,
  RecapCard,
} from "./FeedCards";
import { DEMO_BANNER } from "./feedCards.data";
import { DEMO_NEW_MEMBER_ITEMS } from "./demoNewMembers.data";
import { weekStartKey } from "./groupNewMembers";
import { useFeed } from "./api/useFeed";
import { useNewMembersThisWeek } from "./api/useNewMembersThisWeek";
import type { FeedItem } from "./api/feed.api";
import { useSequencedTabSwap } from "./useSequencedTabSwap";

interface DemoFeedItem {
  key: string;
  tab: FeedTab;
  Card: () => React.ReactElement;
  authorSlug?: string;
  /** New-member entries only: the `new_member` item the card renders, which
   *  the page folds into the group card exactly as it does live. */
  newMemberItem?: FeedItem;
}

/** One entry per demo new member, rendered from a live-shaped `FeedItem`, so
 *  the demo runs the same `MemberCard` path as live and block/mute filters
 *  each person on their own. */
function demoNewMemberEntry(newMemberItem: FeedItem): DemoFeedItem {
  const slug = newMemberItem.actor?.handle ?? newMemberItem.id;
  return {
    key: `new-member-${slug}`,
    tab: "People",
    Card: () => <MemberCard item={newMemberItem} />,
    authorSlug: slug,
    newMemberItem,
  };
}

/** The demo's new members newest first, as live sends them, cut into one run
 *  per calendar week (the same `weekStartKey` the grouping uses), the newest
 *  week first. */
function demoNewMemberWeekRuns(): DemoFeedItem[][] {
  const newestFirst = [...DEMO_NEW_MEMBER_ITEMS].sort(
    (first, second) =>
      Date.parse(second.createdAt) - Date.parse(first.createdAt),
  );
  const weekRuns: DemoFeedItem[][] = [];
  let previousWeekStart: string | null = null;
  for (const newMemberItem of newestFirst) {
    const weekStart = weekStartKey(new Date(newMemberItem.createdAt));
    const currentRun = weekRuns.at(-1);
    if (currentRun && weekStart === previousWeekStart) {
      currentRun.push(demoNewMemberEntry(newMemberItem));
    } else {
      weekRuns.push([demoNewMemberEntry(newMemberItem)]);
    }
    previousWeekStart = weekStart;
  }
  return weekRuns;
}

/** The scripted cards, in feed order, that the weeks of new members are
 *  spread between. */
const DEMO_STATIC_ITEMS: DemoFeedItem[] = [
  { key: "community", tab: "Communities", Card: CommunityCard },
  { key: "gathering", tab: "Gatherings", Card: GatheringCard },
  {
    key: "post",
    tab: "Posts",
    Card: () => <CommunityPostCard />,
    authorSlug: FEED_POST.slug,
  },
  { key: "saved-article", tab: "Posts", Card: SavedArticleCard },
  { key: "recap", tab: "Gatherings", Card: RecapCard },
];

/** Scripted cards between two weeks of new members on the "All" tab. */
const STATIC_ITEMS_BETWEEN_WEEKS = 2;

/** Each feed item tagged with the tabs it belongs to (besides "All"). Cards with
 *  an identifiable author carry `authorSlug` so blocked/muted authors filter out.
 *
 *  The All tab folds each week's new members into one group card placed where
 *  the week's first member sits (`demoFeedRenderEntries`), so the weeks are
 *  spread out: one scripted card, the newest week, two more cards, the next
 *  week, and so on, with any cards left over at the end. Back to back, the
 *  groups would read as the run of near-identical cards they replace. The
 *  People tab keeps only the members, newest first.
 *  Built once, so every `Card` keeps its identity. */
const FEED_ITEMS: DemoFeedItem[] = (() => {
  const remainingStaticItems = [...DEMO_STATIC_ITEMS];
  const feedItems = remainingStaticItems.splice(0, 1);
  for (const weekRun of demoNewMemberWeekRuns()) {
    feedItems.push(
      ...weekRun,
      ...remainingStaticItems.splice(0, STATIC_ITEMS_BETWEEN_WEEKS),
    );
  }
  return [...feedItems, ...remainingStaticItems];
})();

/** Greeting + formatted date from the user's local machine clock. */
function useNowGreeting() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const now = new Date();
  const hour = now.getHours();
  const timeOfDay = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  return {
    greeting: t(`feed:greeting.${timeOfDay}`),
    dateLine: t("feed:greeting.dateLine", {
      weekday: fmt.date(now, { weekday: "long" }),
      city: t("feed:greeting.city"),
      date: fmt.date(now),
    }),
  };
}

/** All the feed page's data derivation and tab-swap/loading orchestration.
 *  Preserves the exact demo/live branching of the original page component;
 *  extracted purely so FeedPage stays a thin presentational shell under the
 *  200-line component limit. */
export function useFeedPage() {
  const {
    targetTab,
    displayTab,
    leaving,
    selectTab: swapTab,
    viewportRef,
    contentRef,
  } = useSequencedTabSwap("All");
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
  const { demoMode } = useDemoMode();
  const [demoLoading, setDemoLoading] = useState(demoMode);
  const [prevDemo, setPrevDemo] = useState(demoMode);
  const memberships = useMyCommunities();
  const { blocked, muted } = useSocial();
  // The signed-in member (real profile live, mock currentUser in demo mode).
  const { profile } = useProfileData();
  const { greeting, dateLine } = useNowGreeting();

  // Live feed source (inert in demo mode, which renders its scripted cards).
  const feed = useFeed(displayTab);
  // The sidebar's "New this week" widget is page-global: it must stay put no
  // matter which feed tab is active. Source it from a dedicated People-tab
  // query. The tab-scoped `feed` above carries no `new_member` entries on
  // tabs like Gatherings/Posts.
  //
  // PRD-168: that query is bounded to the last seven days, which is what the
  // widget's heading promises. It used to be a plain `useFeed("People")`,
  // sharing the People tab's query key, so on a quiet week the widget listed
  // members who joined months ago. `useNewMembersThisWeek` holds its own key,
  // so the People TAB keeps its unbounded behaviour and only the widget is
  // narrowed. An empty week now falls through to the widget's empty state.
  const sidebarFeed = useNewMembersThisWeek();
  // The sidebar's "Upcoming" widget shows the upcoming gatherings, independent of
  // the active feed tab (the same page-global rationale as the members widget).
  // `useEvents` branches demo/live internally; in demo the sidebar keeps its own
  // curated rows and ignores this.
  const upcomingFeed = useEvents({ filter: "upcoming" });
  // SOC-06: the sidebar's connections widget used to render its empty state
  // for every live member on every feed load, and a hardcoded "42" in demo.
  // `useConnectionsList` already branches demo/live internally and returns
  // both the true total and card views with avatars, so one hook serves both
  // modes and the widget can finally tell the truth.
  const connectionsList = useConnectionsList("all");

  // Defense-in-depth: hide any author I've blocked or muted from my feed. The
  // server is authoritative in live mode; this stops any flash of their content.
  const hidden = new Set([...blocked, ...muted]);

  // When the platform is (re)populated, snap straight into the skeleton during
  // this render. Adjusting state mid-render avoids a one-frame flash of data
  // before the load-in. Emptying the platform just clears the skeleton.
  if (demoMode !== prevDemo) {
    setPrevDemo(demoMode);
    setDemoLoading(demoMode);
  }

  // Simulate a fetch whenever the platform is populated (incl. toggling on),
  // so the feed skeletons out and then staggers its data back in.
  useEffect(() => {
    if (!demoMode) return;
    const t = setTimeout(() => setDemoLoading(false), 600);
    return () => clearTimeout(t);
  }, [demoMode]);

  // `feed.isPlaceholderData` is true while a freshly selected tab is still
  // fetching and `keepPreviousData` is handing back the PREVIOUS tab's items.
  // Rendering those re-played the old cards' entrance under the new tab before
  // the real ones replaced them, so the list skeletons out instead. The page
  // chrome (sidebar) keys off `feed.isLoading` alone and stays put.
  const feedListLoading = feed.isLoading || feed.isPlaceholderData;
  const loading = demoMode ? demoLoading : feedListLoading;
  const pageLoading = demoMode ? demoLoading : feed.isLoading;

  // Cross-community aggregation: the latest pulse from communities you're in.
  // `getLiving` reads the demo registry only, so it is gated on `demoMode`
  // here even though this whole aggregation is discarded below when live
  // (`pulse` only reads `communityPulse` in demo). Without the guard, a live
  // member's real community slug that happened to match a demo one would
  // resolve to that demo community's fake roster and posts, computed for no
  // reason on every render.
  const communityPulse: HubPost[] = Object.keys(memberships)
    .map((slug) => ({
      slug,
      kind: membershipKind(slug, memberships[slug]!, demoMode),
      living: demoMode ? getLiving(slug) : undefined,
      community: communities.find((x) => x.slug === slug),
    }))
    .filter((x) => x.living)
    .flatMap((x) =>
      [...x.living!.pinned, ...x.living!.pulse].slice(0, 2).map((post) => ({
        post,
        communityName: x.community?.name ?? x.slug,
        communitySlug: x.slug,
        communityKind: x.kind,
      })),
    )
    .slice(0, 5);

  const showCommunity = displayTab === "All" || displayTab === "Communities";
  // All feed content is mock data, gated behind the "Populate platform" toggle.
  const pulse = (demoMode && showCommunity ? communityPulse : []).filter(
    (item) => !item.post.author.slug || !hidden.has(item.post.author.slug),
  );
  const staticItems = demoMode
    ? FEED_ITEMS.filter(
        ({ tab, authorSlug }) =>
          (displayTab === "All" || tab === displayTab) &&
          !(authorSlug && hidden.has(authorSlug)),
      )
    : [];
  // Live feed items, merged newest-first exactly as the backend returned them
  // (community_post/forum_thread/gathering/new_member interleaved). `useFeed`
  // already applies the block/mute filter, so no re-filtering needed here.
  const liveItems: FeedItem[] = demoMode ? [] : feed.items;
  // The same items split by loaded page, which the "All" tab folds one page
  // at a time so a new page never reshapes cards already on screen.
  const liveItemPages: FeedItem[][] = demoMode ? [] : feed.itemPages;
  // Feed hero banner: the scripted DEMO copy only. It used to be derived in
  // live from the `new_member` items in whatever feed pages happened to be
  // loaded, so "N people joined near you this week" grew every time you hit
  // "Load more" and had no geographic or weekly basis whatsoever. There is no
  // `/feed/summary` endpoint to source a true number from, so live shows no
  // banner.
  const banner = demoMode ? DEMO_BANNER : null;
  const empty = demoMode
    ? pulse.length === 0 && staticItems.length === 0
    : liveItems.length === 0;

  // Sidebar "New this week" rows: the demo mock in demo mode, otherwise the live
  // recently-joined members from the tab-independent `sidebarFeed` (already
  // block/mute filtered by the hook, already scoped to `new_member` items by
  // the backend's People-tab filter, and bounded to the last seven days by
  // PRD-168) mapped to the widget's row shape and capped to a short list.
  // Items without a handle can't link to a profile, so they're dropped.
  // Sourcing this from `sidebarFeed` (not `liveItems`) keeps the widget
  // populated across every tab switch.
  const sidebarNewMembers = demoMode ? [] : sidebarFeed.items;
  const sidebarMembers: SidebarMember[] = demoMode
    ? NEW_THIS_WEEK
    : sidebarNewMembers
        .filter((item) => item.actor?.handle)
        .slice(0, 5)
        .map((item) => {
          const slug = item.actor!.handle;
          return {
            slug,
            name: item.title,
            initials: initials(item.title),
            tint: tintForSlug(slug),
            photo: item.actor?.avatarUrl ?? undefined,
          };
        });

  // Sidebar "Upcoming" rows: demo keeps its curated rows inside the sidebar;
  // live mode surfaces the viewer's own "going" gatherings through
  // `pickSidebarGatherings`, which keeps every gathering whose END is still
  // ahead. Each `CalendarEvent` carries a ready `to` link and a `Date` the
  // widget formats into a date pill.
  const nowInstant = new Date();
  const sidebarGatherings: SidebarGathering[] = demoMode
    ? []
    : pickSidebarGatherings(upcomingFeed.items, nowInstant);

  // A short avatar sample plus the true total. `total` is the server count in
  // live mode and the exact local count in demo, so the number under the
  // stack is never a guess.
  const sidebarConnections: SidebarConnections = {
    count: connectionsList.total ?? connectionsList.views.length,
    avatars: connectionsList.views.slice(0, 6).map((connection) => ({
      initials: connection.initials,
      tint: connection.tint,
      src: connection.photo,
    })),
    hasFailed: connectionsList.isError,
    onRetry: connectionsList.refetch,
  };

  const selectTab = (tab: FeedTab) => {
    setHasSwitchedTab(true);
    swapTab(tab);
  };

  // Card entrance timing. The first paint of the page is a load, so it earns the
  // slower, more generous stagger; a tab switch should feel instant, so the step
  // tightens and stops compounding after the sixth card.
  const revealDelay = (index: number) =>
    hasSwitchedTab ? `${Math.min(index, 5) * 40}ms` : `${index * 60}ms`;

  // Tab-specific empty/error copy, so each corner of the feed says what it's for.
  const tabCopy = FEED_TAB_COPY[displayTab];

  return {
    demoMode,
    greeting,
    dateLine,
    first: profile.first,
    targetTab,
    displayTab,
    leaving,
    selectTab,
    viewportRef,
    contentRef,
    hasSwitchedTab,
    loading,
    isError: feed.isError,
    refetch: feed.refetch,
    empty,
    liveItems,
    liveItemPages,
    pulse,
    staticItems,
    banner,
    revealDelay,
    // Cursor pagination for the live feed (inert in demo mode, where the hook is
    // disabled so `hasNextPage` is false and the pager never renders).
    hasNextPage: feed.hasNextPage,
    fetchNextPage: feed.fetchNextPage,
    isFetchingNextPage: feed.isFetchingNextPage,
    // True when only the NEXT page failed (react-query sets `isError` too).
    // The page keeps the loaded cards and retries that page from the pager.
    isFetchNextPageError: feed.isFetchNextPageError,
    sidebarLoading:
      pageLoading ||
      (!demoMode &&
        (sidebarFeed.isLoading ||
          upcomingFeed.isLoading ||
          connectionsList.loading)),
    sidebarMembers,
    sidebarGatherings,
    sidebarConnections,
    tabCopy,
  };
}
