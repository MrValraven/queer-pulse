import { useEffect, useRef, type Ref } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import { PageShell } from "../../shared/components/layout";
import { EmptyState, SkeletonLine, Tag } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useSimulatedLoad } from "../../shared/hooks";
import { useMemberContact } from "../connect/useMemberContact";
import { ReportSubjectControl } from "../safety/ReportSubjectControl";
import { routes } from "../../app/routeMap";
import { MeetTheTable } from "./table/MeetTheTable";
import { GatheringSidebar } from "./GatheringSidebar";
import { GatheringHeroActions } from "./GatheringHeroActions";
import { GatheringHostBar } from "./GatheringHostBar";
import { GatheringHeaderToolbar } from "./GatheringHeaderToolbar";
import { GatheringCover } from "./GatheringCover";
import { GatheringMoreRail } from "./GatheringMoreRail";
import { GatheringLineup } from "./GatheringLineup";
import { GatheringPerformerNudge } from "./GatheringPerformerNudge";
import { GoingAttendeesPreview } from "./GoingAttendeesPreview";
import { QuizshowEventSection } from "../quizshow/event/QuizshowEventSection";
import { GoTogetherCard } from "../goTogether/card/GoTogetherCard";
import { GoTogetherCardPreview } from "../goTogether/card/GoTogetherCardPreview";
import { moveFocusTo } from "../goTogether/card/goTogetherCardFocus";
import { GatheringDetailPanels } from "./GatheringDetailPanels";
import { GatheringGoodToKnow } from "./GatheringGoodToKnow";
import { GatheringTakingCare } from "./GatheringTakingCare";
import { formatLabel } from "./gatheringCatalog";
import {
  gatheringDetails,
  gatheringHasEnded,
  gatheringKind,
  resolveGathering,
  type GatheringDetail,
} from "./data";
import { useGatheringRsvp } from "./useGatheringRsvp";
import { eventZoneFormat } from "./eventTimezone";
import { gatheringWhen } from "./gatheringSchedule";
import { useEvent } from "./api/useEvent";
import { useEventSlugRedirect } from "./useEventSlugRedirect";
import { GatheringHeroCommunity } from "./GatheringCommunity";
import { GatheringHeroRunBy } from "./GatheringRunBy";
import { GatheringDescriptionText } from "./GatheringDescriptionText";
import { GatheringGuestPreview } from "./guestPreview/GatheringGuestPreview";
import { GatheringPreviewBar } from "./guestPreview/GatheringPreviewBar";
import { useGatheringPreview } from "./guestPreview/gatheringPreviewContext";
import {
  GUEST_PREVIEW_PARAM,
  resolveGuestPreviewRole,
} from "./guestPreview/guestPreview";

import styles from "./GatheringPage.module.css";

/**
 * The gathering's loading / not-found frame. Live has no gathering until the
 * fetch resolves: a skeleton while loading, then a real "not found" state if
 * the slug resolves to nothing. Demo always resolves, so this is live-only.
 */
function GatheringUnavailable({ loading }: { loading: boolean }) {
  const { t } = useTranslation();
  return (
    <PageShell>
      <div className={styles.page}>
        <div className="wrap">
          <div className={styles.back}>
            <Link to={routes.calendar} className={styles.backLink}>
              <FiArrowLeft aria-hidden />{" "}
              {t("gatherings:common.backToGatherings")}
            </Link>
          </div>
          {loading ? (
            <>
              <SkeletonLine width="30%" height={18} />
              <SkeletonLine width="70%" height={40} style={{ marginTop: 16 }} />
              <SkeletonLine width="90%" height={16} style={{ marginTop: 16 }} />
            </>
          ) : (
            <EmptyState
              icon={<FiCalendar />}
              title={t("gatherings:gathering.notFoundTitle")}
              description={t("gatherings:gathering.notFoundDescription")}
              action={{
                label: (
                  <>
                    <FiArrowLeft aria-hidden />{" "}
                    {t("gatherings:common.backToGatherings")}
                  </>
                ),
                to: routes.calendar,
              }}
            />
          )}
        </div>
      </div>
    </PageShell>
  );
}

export function GatheringPage() {
  const { slug: param } = useParams();
  const [searchParams] = useSearchParams();
  const { demoMode } = useDemoMode();
  const simLoading = useSimulatedLoad();
  const { data, isLoading } = useEvent(param);
  // An old link to a renamed event moves to its current slug.
  const isRedirecting = useEventSlugRedirect(data?.gathering.slug);
  // NEVER fall back to the mock registry in live: that leaked demo gatherings
  // into production. Demo resolves the route param against the mock; live uses
  // only the fetched event (null until it resolves, or if the slug 404s).
  const gathering = demoMode
    ? resolveGathering(param)
    : (data?.gathering ?? null);
  const loading = demoMode ? simLoading : isLoading;
  const previewRole = resolveGuestPreviewRole({
    isDemoMode: demoMode,
    isViewerOrganizer: gathering?.viewerIsOrganizer === true,
    requestedViewAs: searchParams.get(GUEST_PREVIEW_PARAM),
  });
  const titleRef = useRef<HTMLHeadingElement>(null);
  const previousPreviewRoleRef = useRef(previewRole);

  // Leaving a preview unmounts the bar whose Exit held focus. Focus lands on
  // the gathering's title instead, on that change only: a first page load
  // never moves it.
  useEffect(() => {
    const wasPreviewing = previousPreviewRoleRef.current !== null;
    previousPreviewRoleRef.current = previewRole;
    if (wasPreviewing && previewRole === null) moveFocusTo(titleRef.current);
  }, [previewRole]);

  if (isRedirecting) return <GatheringUnavailable loading />;
  if (!gathering) return <GatheringUnavailable loading={loading} />;
  if (previewRole) {
    return (
      <GatheringGuestPreview
        param={param}
        viewAs={previewRole}
        loadingFallback={<GatheringUnavailable loading />}
        renderBody={(previewGathering) => (
          <GatheringDetailBody
            gathering={previewGathering}
            routeParam={param}
          />
        )}
      />
    );
  }
  return (
    <GatheringDetailBody
      gathering={gathering}
      routeParam={param}
      titleRef={titleRef}
    />
  );
}

/**
 * The gathering itself, once it has resolved.
 *
 * Split from the loader above for one reason: the hero's RSVP button and the
 * sidebar's RSVP panel are two views of ONE decision, so they have to share one
 * `useGatheringRsvp`, and a hook cannot live above the loader's "not found"
 * early return, which has no gathering to give it. Two independent copies (what
 * this page shipped with) meant the hero could read "Cancel RSVP" while the
 * sidebar beside it still offered "Reserve a seat".
 */
function GatheringDetailBody({
  gathering,
  routeParam,
  titleRef,
}: {
  gathering: GatheringDetail;
  routeParam: string | undefined;
  /** The title, for the focus move after leaving a guest preview. */
  titleRef?: Ref<HTMLHeadingElement>;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { demoMode } = useDemoMode();
  const { connected, isSelf, contact } = useMemberContact(gathering.hostSlug);
  const rsvp = useGatheringRsvp(gathering);
  const { viewAs } = useGatheringPreview();
  const isPreview = viewAs !== null;
  // In a preview the host reads the page as a stranger would: nobody's own
  // gathering, nobody they are connected to.
  const isViewerHost = !isPreview && isSelf;
  const isViewerConnected = !isPreview && connected;

  const kind = gatheringKind(gathering);
  // Date + start time read in the gathering's own zone, with the short zone
  // name appended when that zone differs from the reader's.
  const zone = eventZoneFormat(gathering.timezone, gathering.date);
  // One shared formatter owns the whole schedule, so an overnight or multi-day
  // gathering says so here in the same words as every other surface.
  const when = gatheringWhen(
    gathering.date,
    gathering.endAt,
    fmt,
    t,
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      ...zone.dateOptions,
    },
    zone.timeOptions,
  );

  // The "more gatherings" rail is mock-only; live has no list endpoint here, so
  // it stays empty rather than leaking demo gatherings into production. A
  // cancelled or finished event is no suggestion, so the rail leaves it out.
  const others = demoMode
    ? Object.values(gatheringDetails).filter(
        (other) =>
          other.slug !== gathering.slug &&
          other.cancelled !== true &&
          !gatheringHasEnded(other),
      )
    : [];

  return (
    <PageShell>
      <div className={styles.page}>
        <div className="wrap">
          <GatheringPreviewBar />
          <div className={styles.grid}>
            <div>
              {/* The main column's header bar: the way back on the left, the
                  icon toolbar on the right. It lives inside the column so the
                  icons stay over the content they act on, and on a phone they
                  share the back link's line instead of wrapping under the
                  type row. */}
              <div className={styles.headerBar}>
                <Link to={routes.calendar} className={styles.backLink}>
                  <FiArrowLeft aria-hidden />{" "}
                  {t("gatherings:common.backToGatherings")}
                </Link>
                <GatheringHeaderToolbar
                  gathering={gathering}
                  routeParam={routeParam}
                  isCalendarAvailable={rsvp.canRsvp}
                  hostMenu={
                    // Live-only by construction: `viewerIsOrganizer` comes
                    // from the server's `isOrganizer` and the demo registry
                    // never sets it, so no demo persona ever sees edit,
                    // cancel or delete. A guest preview is no exception: its
                    // detail reads `viewerIsOrganizer: false`, so no menu.
                    gathering.viewerIsOrganizer ? (
                      <GatheringHostBar
                        gathering={gathering}
                        routeParam={routeParam}
                      />
                    ) : undefined
                  }
                />
              </div>
              <GatheringCover gathering={gathering} />
              <div className={styles.typeRow}>
                {/* The stored value is a catalog key or the host's own words.
                    `formatLabel` resolves the first, leaves the
                    second alone, and gives an unset gathering the generic word
                    in the reader's own language. */}
                <span className={styles.type}>
                  {formatLabel(t, gathering.type)}
                </span>
                <Tag
                  className={
                    kind === "event" ? styles.badgeEvent : styles.badgeGathering
                  }
                >
                  {t(
                    kind === "event"
                      ? "gatherings:gathering.badge.event"
                      : "gatherings:gathering.badge.gathering",
                  )}
                </Tag>
              </div>
              <h1 ref={titleRef} className={styles.title} tabIndex={-1}>
                {gathering.title}
              </h1>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <span className={styles.metaDot} />
                  {when.dateText}
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaDot} />
                  {/* The next-day note rides inside the time chip as one
                      text node. It explains the clock range beside it, and
                      `metaItem` gaps its flex children apart. */}
                  {when.nextDayNote
                    ? `${when.timeText} ${when.nextDayNote}`
                    : when.timeText}
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaDot} />
                  {gathering.hood}
                </span>
                <span className={styles.metaItem}>
                  <span className={styles.metaDot} />
                  {t("gatherings:common.hostedBy")} {gathering.host}
                </span>
                <GatheringHeroCommunity gathering={gathering} />
                <GatheringHeroRunBy gathering={gathering} />
              </div>
              <p className={styles.body}>
                <GatheringDescriptionText text={gathering.body} />
              </p>
              <GatheringHeroActions
                gathering={gathering}
                rsvp={rsvp}
                isViewerHost={isViewerHost}
              />

              <QuizshowEventSection gathering={gathering} />
              <GoingAttendeesPreview gathering={gathering} />
              {/* Go together reads the optimistic RSVP, so the card shows the
                  moment a member says they're going (demo has no server). */}
              {isPreview ? (
                <GoTogetherCardPreview gathering={gathering} />
              ) : (
                <GoTogetherCard
                  gathering={{ ...gathering, myRsvpStatus: rsvp.status }}
                />
              )}

              {/* LOC-04/06/08: announcements, where it actually is, and the
                  six accessibility answers. "Share my plans" lives in the
                  header toolbar. Live only: the demo registry carries none of
                  that data. */}
              <GatheringDetailPanels
                gathering={gathering}
                demoMode={demoMode}
              />

              {/* The format's own answers, live only: the demo registry has no
                  details bag, and the component renders nothing without one. */}
              <GatheringGoodToKnow gathering={gathering} />

              {/* House rules, content notes and themes. Renders nothing
                  without them, which covers every demo gathering. */}
              <GatheringTakingCare gathering={gathering} />

              {/* "Meet the table" is demo-only: the backend exposes no seat /
                  attendee data yet, so live mode omits it rather than leak the
                  mock seats into production. It keys off the FAMILY now. The
                  old check compared against the demo registry's spelling
                  ("Supper Club"), which was not a value the wizard could ever
                  store, so the module could never fire on a real gathering. */}
              {demoMode && gathering.gatheringFamily === "eat" && (
                <MeetTheTable
                  title={gathering.title}
                  neighbourhood={gathering.hood}
                />
              )}

              {/* Who accepted an invite to the lineup, with each person's craft,
                  and the viewer's own invite or place on it. Renders nothing
                  while loading, for visitors, or when the lineup is empty. */}
              <GatheringLineup slug={gathering.slug} />

              {/* Post-gathering persona nudge for a member who accepted their
                  lineup invite. The host's lineup editor lives on the Manage
                  page's Attendees tab, so an empty lineup adds nothing here. */}
              {!isPreview && <GatheringPerformerNudge gathering={gathering} />}

              {/* PRD-284. Reporting a gathering used to live only in the
                  member's own "My events" list, so raising a suspicious event
                  meant RSVP'ing to it first, which puts the reporter on the
                  host's attendee list. This is the same `event` report, on the
                  page where a member first meets the gathering and where
                  everyone who has not RSVP'd is looking at it.

                  Deliberately quiet and deliberately ungated: the same
                  `ReportSubjectControl` the per-photo trigger uses a level
                  down, and `POST /reports` is public (PRD-280), so a visitor
                  reading a public gathering page can raise it too.

                  `subjectId` is the SLUG. The moderation console resolves an
                  `event` subject with `WHERE e.slug = ANY(...)`, and
                  `myEvents.adapters` already files these as `dto.slug`, so
                  both entry points name the same row. It reads no clock, so
                  the demo registry's past-dated gatherings keep it. */}
              <div className={styles.reportRow}>
                <ReportSubjectControl
                  subjectType="event"
                  subjectId={gathering.slug}
                  subjectName={gathering.title}
                  label={t("gatherings:gathering.reportCta")}
                  ariaLabel={t("gatherings:gathering.reportAriaLabel", {
                    title: gathering.title,
                  })}
                />
              </div>
            </div>

            <GatheringSidebar
              gathering={gathering}
              connected={isViewerConnected}
              isViewerHost={isViewerHost}
              contact={contact}
              rsvp={rsvp}
            />
          </div>

          {others.length > 0 && <GatheringMoreRail others={others} />}
        </div>
      </div>
    </PageShell>
  );
}
