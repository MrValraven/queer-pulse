import { useState } from "react";
import { Tabs } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { EventHostDTO } from "./api/events.api";
import type { GatheringDetailsDraft } from "./editDetailsDraft";
import {
  manageGatheringTabOrder,
  MANAGE_TAB_PANEL_ID,
  type ManageGatheringTab,
} from "./gatheringPaths";
import { OverviewTab } from "./ManageOverviewTab";
import type { GatheringDetail } from "./ManageOverviewTab";
import type { OverviewStats } from "./manageGatheringState";
import { AttendeesTab } from "./ManageAttendeesTab";
import { useInviteRequests } from "./api/useInviteRequests";
import { MessagesTab } from "./ManageMessagesTab";
import { SettingsTab } from "./ManageSettingsTab";
import { CheckinTab } from "./checkin/CheckinTab";
import { QuizshowBuilderTab } from "../quizshow/builder/QuizshowBuilderTab";
import type { VenueSelection } from "./VenuePicker";
import type { RunByListingView, RunBySelection } from "./runByListing";
import type { RunBySaveOutcome } from "./useGatheringEditSave";
import styles from "./ManageGatheringPage.module.css";

export { ManageGatheringSidebar } from "./ManageGatheringSidebar";
type Tab = ManageGatheringTab;

interface ManageGatheringTabsProps {
  /** The tab on show, read off the URL (`?tab=`) by the page. */
  activeTab: Tab;
  /** Asks the page to switch tabs (it writes the URL). */
  onTabChange: (tab: Tab) => void;
  /** The door window is open now, so the Check-in tab wears a live dot. */
  isCheckinLive: boolean;
  /** The gathering's schedule, for the Check-in tab's meter and door state. */
  startAt: Date;
  endAt: Date | null;
  /** Event slug the attendee list is fetched for. */
  slug: string;
  onCancel: () => void;
  /** Opens the delete confirm; see `SettingsTab`. Left out (a house
   *  event), Settings shows no delete block. */
  onDelete?: () => void;
  isDeletePending?: boolean;
  details: GatheringDetail[];
  description: string;
  /** The overview chips' going/waitlist/spots-left, or where their read
   *  stands. Demo hands in the prototype's own counted trio. */
  overviewStats: OverviewStats;
  /** When the gathering was last edited, from the API. Demo omits it and the
   *  overview falls back to its mock constant (PRD-191). */
  updatedAt?: Date;
  venueListingId: string | null;
  venueListing: { slug: string; name: string } | null;
  /** The overview's field editors open on this draft and save through
   *  `onSaveEdit`. See `OverviewTab`. */
  buildEditDraft: () => GatheringDetailsDraft;
  onSaveEdit: (draft: GatheringDetailsDraft) => void;
  onUpdateVenue: (value: VenueSelection) => void;
  runByListing?: RunByListingView | null;
  onUpdateRunBy?: (selection: RunBySelection) => Promise<RunBySaveOutcome>;
  /** The event's real accepted co-hosts. See `CohostManager`. */
  cohosts?: EventHostDTO[];
  /** The "Options" toggles' real current values + persist callback. See
   *  `SettingsTab`. `undefined` in demo mode (the tab keeps its own local
   *  starting state). */
  allowWaitlist?: boolean;
  showAttendeeCount?: boolean;
  /** Guests RSVP on another site; see `SettingsTab`. */
  isExternalRsvp?: boolean;
  /** The host's own RSVP question, which labels each attendee's answer in the
   *  Attendees tab. Absent in demo, where a generic label stands in. */
  customRsvpQuestion?: string | null;
  /** The host's own slug, so the Attendees tab can mark the host's row and
   *  keep Remove and Bar off it. Absent in demo, whose roster is all guests. */
  hostSlug?: string;
  /** The event is a quiz night, so Live game sits second in the tab bar. */
  isQuizFormat?: boolean;
  /** Pulse Live is on for this build; Live game hides while it is not. */
  isQuizshowVisible?: boolean;
  onUpdateSettings?: (patch: {
    allowWaitlist?: boolean;
    showAttendeeCount?: boolean;
  }) => void;
}

const TAB_LABEL_KEYS: Record<Tab, string> = {
  overview: "gatherings:manage.tabs.overview",
  checkin: "gatherings:manage.tabs.checkin",
  attendees: "gatherings:manage.tabs.attendees",
  messages: "gatherings:manage.tabs.messages",
  quizshow: "gatherings:manage.tabs.quizshow",
  settings: "gatherings:manage.tabs.settings",
};

export function ManageGatheringTabs({
  activeTab: tab,
  onTabChange,
  isCheckinLive,
  startAt,
  endAt,
  slug,
  onCancel,
  onDelete,
  isDeletePending,
  details,
  description,
  overviewStats,
  updatedAt,
  venueListingId,
  venueListing,
  buildEditDraft,
  onSaveEdit,
  onUpdateVenue,
  runByListing,
  onUpdateRunBy,
  cohosts,
  allowWaitlist,
  showAttendeeCount,
  isExternalRsvp,
  customRsvpQuestion,
  hostSlug,
  isQuizFormat,
  isQuizshowVisible,
  onUpdateSettings,
}: ManageGatheringTabsProps) {
  const { t } = useTranslation();
  // Requests waiting for a host's answer badge the Attendees tab in coral, so
  // a host on another tab still sees the queue and reads it as a to-do.
  const { requests } = useInviteRequests(slug);
  const tabOrder = manageGatheringTabOrder({
    isQuizFormat: isQuizFormat ?? false,
    isQuizshowVisible: isQuizshowVisible ?? false,
  });
  // Which way the last switch went, so the incoming panel drifts in from the
  // side its tab sits on (a later tab from the right). Null until the first
  // switch: the panel the page opens on just appears. The tab lives in the
  // URL, so a switch can come from the header's Check-in button or a link
  // too; comparing against the tab shown last render catches them all.
  const [shownTab, setShownTab] = useState<Tab>(tab);
  const [switchDirection, setSwitchDirection] = useState<
    "forward" | "backward" | null
  >(null);
  if (tab !== shownTab) {
    setShownTab(tab);
    setSwitchDirection(
      tabOrder.indexOf(tab) > tabOrder.indexOf(shownTab)
        ? "forward"
        : "backward",
    );
  }
  const changeTab = (nextTab: Tab) => {
    onTabChange(nextTab);
  };
  return (
    <div>
      <Tabs
        variant="underline"
        className={styles.tabBar}
        tabs={tabOrder.map((tabId) => ({
          id: tabId,
          label: t(TAB_LABEL_KEYS[tabId]),
          ...(tabId === "attendees" && {
            count: requests.length,
            countTone: "accent" as const,
            countLabel: t("gatherings:manage.requests.tabBadge", {
              count: requests.length,
            }),
          }),
          icon:
            tabId === "checkin" && isCheckinLive ? (
              <span className={styles.liveDot} aria-hidden />
            ) : undefined,
        }))}
        active={tab}
        onChange={(id) => changeTab(id as Tab)}
      />
      {/* Keyed by tab: each switch remounts it and replays the animation. */}
      <div
        key={tab}
        id={MANAGE_TAB_PANEL_ID}
        className={styles.tabPanel}
        tabIndex={-1}
        data-direction={switchDirection ?? undefined}
      >
        {tab === "overview" && (
          <OverviewTab
            slug={slug}
            details={details}
            description={description}
            stats={overviewStats}
            updatedAt={updatedAt}
            venueListingId={venueListingId}
            venueListing={venueListing}
            buildEditDraft={buildEditDraft}
            onSaveEdit={onSaveEdit}
            onUpdateVenue={onUpdateVenue}
            runByListing={runByListing}
            onUpdateRunBy={onUpdateRunBy}
            hostSlug={hostSlug}
          />
        )}
        {tab === "checkin" && (
          <CheckinTab
            slug={slug}
            startAt={startAt}
            endAt={endAt}
            customRsvpQuestion={customRsvpQuestion}
          />
        )}
        {tab === "attendees" && (
          <AttendeesTab
            slug={slug}
            customRsvpQuestion={customRsvpQuestion}
            hostSlug={hostSlug}
          />
        )}
        {tab === "messages" && <MessagesTab slug={slug} />}
        {tab === "quizshow" && (
          <QuizshowBuilderTab slug={slug} eventStartAt={startAt} />
        )}
        {tab === "settings" && (
          <SettingsTab
            slug={slug}
            onCancel={onCancel}
            onDelete={onDelete}
            isDeletePending={isDeletePending}
            cohosts={cohosts}
            allowWaitlist={allowWaitlist}
            showAttendeeCount={showAttendeeCount}
            isExternalRsvp={isExternalRsvp}
            onUpdateSettings={onUpdateSettings}
          />
        )}
      </div>
    </div>
  );
}
