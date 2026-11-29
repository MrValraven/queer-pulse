import { useMemo } from "react";
import { AnimatePresence } from "motion/react";
import { FiArrowRight } from "react-icons/fi";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { Button, Collapse, Reveal } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { routes } from "../../../app/routeMap";
import type { CalendarEvent } from "../data";
import { pickHighlights } from "./pickHighlights";
import { EventCellPresence } from "./EventCellPresence";
import { EventPosterCard } from "./EventPosterCard";
import { EventPosterSkeleton } from "./EventPosterSkeleton";
import { HostCtaBanner } from "./HostCtaBanner";
import { HubEmptyState, HubLoadingLine } from "./HubEmptyState";
import { useEventsHubView } from "./useEventsHubView";
import styles from "./HighlightsView.module.css";

const SKELETON_COUNT = 6;

interface HighlightsViewProps {
  events: CalendarEvent[];
  now: Date;
  isLoading: boolean;
  /** Every upcoming event the server knows of, for the "Browse all" button. */
  totalCount: number;
}

/**
 * Composite React key for a `CalendarEvent`. `to` alone isn't unique — a few
 * demo events still share a placeholder `/event` link (see `data.ts`).
 */
function eventKey(event: CalendarEvent): string {
  return `${event.title}-${event.date.toISOString()}`;
}

/**
 * Default "Highlights" tab of the Events Hub. `pickHighlights` curates the
 * same 7 events the hub's hero draws its lead poster from — index 0 is
 * already shown there, so this grid renders indices 1–6 (`.slice(1)`) to
 * avoid a duplicate card. The pick weighs soonness and popularity, but the
 * grid itself reads in date order, so a reader never meets Dec 25 before
 * Dec 21. Under the grid one button opens the Browse view with everything
 * that's on, then the full-bleed plum host CTA, which renders outside
 * `.wrap` (see `HostCtaBanner`) and stays mounted even with zero upcoming
 * events so a visitor always has somewhere to go next. The highlights
 * section folds away when there are no highlights beyond the hero, as when
 * the member hides the communities behind the last of them.
 *
 * Only the heading takes the scroll reveal: the section is several screens
 * tall, so a reveal on the whole of it waited for 12% of it to be in view and
 * left the first screen blank under the hero. Each poster reveals itself.
 */
export function HighlightsView({
  events,
  now,
  isLoading,
  totalCount,
}: HighlightsViewProps) {
  const { t } = useTranslation();
  const { setView } = useEventsHubView();
  const { reducedMotion } = useMotionPrefs();
  const isEmpty = !isLoading && events.length === 0;
  const highlightEvents = useMemo(
    () =>
      pickHighlights(events, now, { count: 7 })
        .slice(1)
        .sort((first, second) => first.date.getTime() - second.date.getTime()),
    [events, now],
  );
  const featuredEvents = isLoading || isEmpty ? [] : highlightEvents;
  const shouldShowHighlights =
    isLoading || isEmpty || highlightEvents.length > 0;
  const shouldShowBrowseAll = !isLoading && totalCount > 0;

  const openBrowse = () => {
    setView("browse");
    // The tabs sit at the top of the page; the Browse list starts there.
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="wrap">
        <Collapse isOpen={shouldShowHighlights}>
          <section className={styles.section}>
            {isEmpty ? (
              <HubEmptyState
                titleKey="gatherings:hub.empty.title"
                bodyKey="gatherings:hub.empty.body"
                ctaLabelKey="gatherings:hub.host.cta"
                ctaTo={routes.host}
              />
            ) : (
              <>
                <Reveal>
                  <h2 className={styles.heading}>
                    {t("gatherings:hub.highlights.heading")}
                  </h2>
                </Reveal>
                {isLoading && (
                  <HubLoadingLine labelKey="gatherings:hub.loading" />
                )}
                <div className={styles.grid}>
                  {isLoading ? (
                    Array.from({ length: SKELETON_COUNT }).map(
                      (_, skeletonIndex) => (
                        <EventPosterSkeleton
                          key={skeletonIndex}
                          variant="featured"
                        />
                      ),
                    )
                  ) : (
                    // Mounted with the first loaded posters, so they arrive
                    // through `Reveal` alone. A poster whose community the
                    // member hides fades away, and its neighbours glide into
                    // the gap.
                    <AnimatePresence initial={false}>
                      {featuredEvents.map((event, eventIndex) => (
                        <EventCellPresence key={eventKey(event)}>
                          <Reveal delay={Math.min(eventIndex, 8) * 55}>
                            <EventPosterCard
                              event={event}
                              variant="featured"
                              now={now}
                            />
                          </Reveal>
                        </EventCellPresence>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </>
            )}
          </section>
        </Collapse>

        <Collapse isOpen={shouldShowBrowseAll}>
          <div className={styles.browseAll}>
            <Button variant="ghost" size="lg" onClick={openBrowse}>
              {t("gatherings:hub.highlights.browseAll", { count: totalCount })}
              <FiArrowRight aria-hidden />
            </Button>
          </div>
        </Collapse>
      </div>

      <HostCtaBanner />
    </>
  );
}
