import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { FiEyeOff } from "react-icons/fi";
import { FadeIn, Tabs } from "../../shared/components/ui";
import type { Community } from "../homepage/data/types";
import type { CommunityDetail, Thread as ThreadData } from "./communityDetails";
import type { LivingCommunity } from "./community.model";
import type { CommunityRole } from "./membership.types";
import type { PulsePaging } from "./api/useCommunityPosts";
import type { CommunityPulseResult } from "./api/useCommunityPulse";
import { PulseTab } from "./PulseTab";
import { DiscussionTab } from "./DiscussionTab";
import { RosterTab } from "./RosterTab";
import { EventsTab } from "./EventsTab";
import { AboutResourcesTab } from "./AboutResourcesTab";
import { ModToolsTab } from "./ModToolsTab";
import { SpacesTab } from "./SpacesTab";
import { VolunteeringTab } from "./VolunteeringTab";
import { CommunityGivingTab } from "./giving/CommunityGivingTab";
import { useGivingTab } from "./giving/useGivingTab";
import { isCommunityStaff } from "./communityStaff";
import { useActiveTabInView } from "./useActiveTabInView";
import { useTabStripEdgeFade } from "./useTabStripEdgeFade";
import { isBookClub } from "./communityKind";
import { useCommunityCopy } from "./useCommunityCopy";
import {
  useVolunteeringTab,
  type VolunteeringTabState,
} from "./useVolunteeringTab";
import styles from "./CommunityDetailPage.module.css";

type Tab =
  | "pulse"
  | "discussion"
  | "members"
  | "events"
  | "volunteering"
  | "spaces"
  | "about"
  | "giving"
  | "modtools";

const TABS: Tab[] = [
  "pulse",
  "discussion",
  "members",
  "events",
  "volunteering",
  "spaces",
  "about",
  "giving",
  "modtools",
];
const isTab = (value: string | null): value is Tab =>
  value != null && (TABS as string[]).includes(value);

/** The search params with `?tab=` pointing at `next`, every other param
 *  kept. Pulse is the default tab, so it drops the param. `?mod=` addresses
 *  a pane inside Mod tools and means nothing anywhere else, so it leaves
 *  with the tab and stays out of the URL of every tab a mod visits later. */
function paramsWithTab(previous: URLSearchParams, next: Tab): URLSearchParams {
  const params = new URLSearchParams(previous);
  if (next === "pulse") params.delete("tab");
  else params.set("tab", next);
  if (next !== "modtools") params.delete("mod");
  return params;
}

/** A founder/edit-modal feature id is "on" when the community's `features`
 *  array includes it, or when the array itself is absent (demo mock data
 *  seeded before this field existed defaults every feature on, matching the
 *  hub's behaviour before tabs were gated). */
function featureOn(features: string[] | undefined, id: string): boolean {
  return features == null || features.includes(id);
}

export function LivingHubTabs({
  community,
  info,
  living,
  threads,
  slug,
  isMember,
  role,
  pulsePaging,
  discussionPaging,
  rosterPaging,
  communityPulse,
  givingMethodCount,
}: {
  community: Community;
  info: CommunityDetail;
  living: LivingCommunity;
  threads: ThreadData[];
  slug: string;
  isMember: boolean;
  role: CommunityRole | null;
  pulsePaging: PulsePaging;
  discussionPaging: PulsePaging;
  rosterPaging: PulsePaging;
  /** Live-mode events source + loading/error state for the Events tab (inert
   *  in demo, where the tab reads `living.events` directly). */
  communityPulse: CommunityPulseResult;
  givingMethodCount: number;
}) {
  const { t, kind } = useCommunityCopy();
  // The active tab lives in the URL (?tab=), so a tab is deep-linkable,
  // survives a refresh, and the back button restores it. Falls back to Pulse
  // for a missing or unknown value.
  const [searchParams, setSearchParams] = useSearchParams();
  const tab: Tab = isTab(searchParams.get("tab"))
    ? (searchParams.get("tab") as Tab)
    : "pulse";
  const setTab = (next: Tab) =>
    setSearchParams((previous) => paramsWithTab(previous, next), {
      replace: true,
    });

  // Owner, co-owner and moderator all speak for the community: they get the
  // Mod tools tab, they see a tab the founder hid, and they may post an
  // announcement (the server refuses anybody else with a 403, so the
  // composer's switch is gated on the same set). Comparing against "owner"
  // and "mod" by hand here is what used to hide every moderation surface
  // from a co-owner.
  const isStaff = isCommunityStaff(role);
  // The founder's "events"/"roster" feature toggles (plus "show roster to
  // members" for roster specifically) decide whether each tab is really on.
  // An owner/mod who turned one off still sees it themselves, with a
  // "hidden from members" note below; everyone else just doesn't get the
  // tab. `living.features`/`rosterVisible` are `undefined` for demo mock data
  // seeded before these fields existed, which `featureOn`/the `?? true`
  // default treat as "on" (today's unchanged behaviour).
  const eventsOn = featureOn(living.features, "events");
  const rosterOn =
    featureOn(living.features, "roster") && (living.rosterVisible ?? true);
  const showEvents = eventsOn || isStaff;
  const showMembers = rosterOn || isStaff;
  // A top-level community offers this tab while platform staff let it host
  // spaces, and keeps it while spaces it already hosts still exist after the
  // switch goes off (the backend keeps them), so members keep a route to
  // them. A space's own page never does: `living.parent` is non-null there,
  // and spaces nest one level only (PRD community-subcommunities). A book
  // club never hosts spaces, so it never gets the tab.
  const showSpaces =
    !isBookClub(kind) &&
    living.parent === null &&
    (living.allowsSubcommunities || living.subcommunityCount > 0);
  // Open volunteer opportunities: staff always see the tab, everyone else
  // once there is one to sign up for. Spaces skip it (`useVolunteeringTab`).
  const volunteering = useVolunteeringTab({
    living,
    isMember,
    isStaff,
    isRequestedTab: tab === "volunteering",
  });
  // A `?tab=volunteering` link whose tab turns out hidden (nothing open, or
  // the viewer may not read it) drops the param once the answer settles. A
  // refresh then opens on Pulse without replaying the skeleton, and a later
  // refetch that finds an opportunity leaves the viewer where they are.
  const isStaleVolunteeringParam =
    tab === "volunteering" &&
    !volunteering.isLoading &&
    !volunteering.isVisible;
  const hasDroppedStaleParamRef = useRef(false);
  useEffect(() => {
    if (!isStaleVolunteeringParam) {
      hasDroppedStaleParamRef.current = false;
      return;
    }
    if (hasDroppedStaleParamRef.current) return;
    hasDroppedStaleParamRef.current = true;
    setSearchParams((previous) => paramsWithTab(previous, "pulse"), {
      replace: true,
    });
  }, [isStaleVolunteeringParam, setSearchParams]);
  const giving = useGivingTab({ role, givingMethodCount, living });

  const baseTabs: { id: Tab; label: string }[] = [
    { id: "pulse", label: t("communities:detail.tabs.pulse") },
    { id: "discussion", label: t("communities:detail.tabs.discussion") },
    ...(showMembers
      ? [{ id: "members" as Tab, label: t("communities:detail.tabs.members") }]
      : []),
    ...(showEvents
      ? [{ id: "events" as Tab, label: t("communities:detail.tabs.events") }]
      : []),
    ...(volunteering.isVisible
      ? [
          {
            id: "volunteering" as Tab,
            label: t("communities:detail.tabs.volunteering"),
          },
        ]
      : []),
    ...(showSpaces
      ? [{ id: "spaces" as Tab, label: t("communities:detail.tabs.spaces") }]
      : []),
    { id: "about", label: t("communities:detail.tabs.about") },
    ...(giving.isGivingVisible
      ? [{ id: "giving" as Tab, label: t("communities:detail.tabs.giving") }]
      : []),
  ];
  const tabs = isStaff
    ? [
        ...baseTabs,
        { id: "modtools" as Tab, label: t("communities:detail.tabs.modtools") },
      ]
    : baseTabs;
  // If the active tab is no longer offered (mod tools after a role drop, or a
  // tab the founder just hid), fall back to Pulse.
  const active: Tab =
    (tab === "modtools" && !isStaff) ||
    (tab === "events" && !showEvents) ||
    (tab === "volunteering" && !volunteering.isVisible) ||
    (tab === "giving" && !giving.isGivingVisible) ||
    (tab === "members" && !showMembers) ||
    (tab === "spaces" && !showSpaces)
      ? "pulse"
      : tab;
  // On a phone the strip scrolls sideways; keep the active tab on screen.
  const tabStripRef = useRef<HTMLDivElement>(null);
  useActiveTabInView(tabStripRef, active);
  useTabStripEdgeFade(tabStripRef);

  const count: Partial<Record<Tab, number>> = {
    pulse: living.pinned.length + living.pulse.length,
    discussion: threads.length,
    members: living.stats.members,
    events: living.events.filter((e) => !e.past).length,
    volunteering: volunteering.total,
    // No count on the Spaces tab: which spaces a viewer may see depends on
    // their standing in each private space, so the tab shows no number.
    modtools:
      (living.joinRequests?.length ?? 0) + (living.reports?.length ?? 0),
  };

  return (
    <div>
      {/* This wrapper does real layout work: at every width it turns the
          underline tabs into one horizontal scroll strip, so they keep to a
          single row. */}
      <div id="community-tabs" ref={tabStripRef} className={styles.tabScroller}>
        <Tabs
          className={styles.tabs}
          variant="underline"
          tabs={tabs.map((t) => ({
            id: t.id,
            label: t.label,
            count: count[t.id],
          }))}
          active={active}
          onChange={(id) => setTab(id as Tab)}
        />
      </div>

      <LivingHubTabContent
        active={active}
        isStaff={isStaff}
        eventsOn={eventsOn}
        rosterOn={rosterOn}
        community={community}
        info={info}
        living={living}
        threads={threads}
        slug={slug}
        isMember={isMember}
        role={role}
        pulsePaging={pulsePaging}
        discussionPaging={discussionPaging}
        rosterPaging={rosterPaging}
        communityPulse={communityPulse}
        volunteering={volunteering}
        canEditGiving={giving.canEditGiving}
      />
    </div>
  );
}

/** The active tab's content. Split out of `LivingHubTabs` (which already owns
 *  the tab bar + all the visibility/gating logic) to keep each component
 *  under the repo's 200-line limit. */
function LivingHubTabContent({
  active,
  isStaff,
  eventsOn,
  rosterOn,
  community,
  info,
  living,
  threads,
  slug,
  isMember,
  role,
  pulsePaging,
  discussionPaging,
  rosterPaging,
  communityPulse,
  volunteering,
  canEditGiving,
}: {
  active: Tab;
  isStaff: boolean;
  eventsOn: boolean;
  rosterOn: boolean;
  community: Community;
  info: CommunityDetail;
  living: LivingCommunity;
  threads: ThreadData[];
  slug: string;
  isMember: boolean;
  role: CommunityRole | null;
  pulsePaging: PulsePaging;
  discussionPaging: PulsePaging;
  rosterPaging: PulsePaging;
  communityPulse: CommunityPulseResult;
  volunteering: VolunteeringTabState;
  canEditGiving: boolean;
}) {
  const { t } = useCommunityCopy();
  return (
    <FadeIn key={active}>
      {isStaff && active === "events" && !eventsOn && (
        <p className={styles.hiddenNote}>
          <FiEyeOff aria-hidden />
          {t("communities:detail.hiddenFromMembers")}
        </p>
      )}
      {isStaff && active === "members" && !rosterOn && (
        <p className={styles.hiddenNote}>
          <FiEyeOff aria-hidden />
          {t("communities:detail.hiddenFromMembers")}
        </p>
      )}
      {active === "pulse" && (
        <PulseTab
          community={living}
          name={community.name}
          isMember={isMember}
          canModerate={isStaff}
          canAnnounce={isStaff}
          frozen={!!living.frozen}
          paging={pulsePaging}
        />
      )}
      {active === "discussion" && (
        <DiscussionTab
          threads={threads}
          slug={slug}
          isMember={isMember}
          canModerate={isStaff}
          frozen={!!living.frozen}
          paging={discussionPaging}
        />
      )}
      {active === "members" && (
        <RosterTab
          roster={living.roster}
          total={living.stats.members}
          slug={living.slug}
          paging={rosterPaging}
          viewerRole={role}
          isSpace={living.parent !== null}
        />
      )}
      {active === "events" && (
        <EventsTab
          events={living.events}
          communitySlug={living.slug}
          isMember={isMember}
          isStaff={isStaff}
          isLoading={communityPulse.isLoading}
          isError={communityPulse.isError}
          onRetry={communityPulse.refetch}
        />
      )}
      {active === "volunteering" && (
        <VolunteeringTab
          slug={living.slug}
          name={community.name}
          isStaff={isStaff}
          volunteering={volunteering}
        />
      )}
      {active === "spaces" && (
        <SpacesTab
          living={living}
          name={community.name}
          isParentMember={role !== null}
        />
      )}
      {active === "about" && (
        <AboutResourcesTab
          info={info}
          living={living}
          role={role}
          isMember={isMember}
        />
      )}
      {active === "giving" && (
        <CommunityGivingTab
          slug={living.slug}
          communityName={community.name}
          canEdit={canEditGiving}
        />
      )}
      {active === "modtools" && (
        <ModToolsTab
          living={living}
          role={role}
          communityName={community.name}
          rosterPaging={rosterPaging}
        />
      )}
    </FadeIn>
  );
}
