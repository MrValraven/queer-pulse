import { useMemo } from "react";
import { FiFilm } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { Button, EmptyState, Outro } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import type { CinemaOpenCall } from "../api/cinema.types";
import { toOpenCallCardView } from "../api/cinemaListings.adapters";
import { useCinemaOpenCalls } from "../api/useCinemaOpenCalls";
import { CinemaOpenCallsHero } from "../CinemaOpenCallsHero";
import { CinemaShell } from "../CinemaShell";
import sharedStyles from "../CinemaOpenCalls.module.css";
import { CinemaQueryState } from "./CinemaQueryState";
import {
  LiveOpenCallsHow,
  LiveOpenCallsList,
  LiveOpenCallsSkeleton,
} from "./openCalls/LiveOpenCallsSections";

/** The open calls page in live mode: open calls first, closed ones after,
 * three plain steps, and a submit link. Apply leads to the submit wizard with
 * the call chosen. No amounts, no season figures and no funded-films grid. */
export function LiveCinemaOpenCallsPage() {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const now = useMemo(() => new Date(), []);
  const query = useCinemaOpenCalls();

  const openCount = query.data
    ? query.data.filter((call: CinemaOpenCall) => call.isOpen).length
    : undefined;

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.openCalls.metaTitle")}
        description={t("cinema:live.openCalls.metaDescription")}
        noIndex
      />
      <CinemaOpenCallsHero
        count={openCount}
        subKey="cinema:live.openCalls.heroSub"
      />

      <section className={sharedStyles.body}>
        <div className="wrap">
          <CinemaQueryState
            query={query}
            skeleton={<LiveOpenCallsSkeleton />}
            errorTitleKey="cinema:live.openCalls.errorTitle"
          >
            {(calls) => {
              const openViews = calls
                .filter((call) => call.isOpen)
                .map((call) => toOpenCallCardView(call, labels, now));
              const closedViews = calls
                .filter((call) => !call.isOpen)
                .map((call) => toOpenCallCardView(call, labels, now));
              return (
                <>
                  {openViews.length > 0 ? (
                    <LiveOpenCallsList
                      calls={openViews}
                      titleKey="cinema:live.openCalls.openTitle"
                      shouldShowOpenCount
                    />
                  ) : (
                    <EmptyState
                      icon={<FiFilm />}
                      headingLevel={2}
                      title={t("cinema:live.openCalls.empty.title")}
                      description={t("cinema:live.openCalls.empty.body")}
                      action={{
                        label: t("cinema:live.openCalls.empty.cta"),
                        to: routes.cinemaSubmit,
                      }}
                    />
                  )}
                  {closedViews.length > 0 ? (
                    <LiveOpenCallsList
                      calls={closedViews}
                      titleKey="cinema:live.openCalls.closedTitle"
                    />
                  ) : null}
                </>
              );
            }}
          </CinemaQueryState>
        </div>
      </section>

      <LiveOpenCallsHow />

      <Outro
        title={
          <Translation
            i18nKey="cinema:live.openCalls.outro.title"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.openCalls.outro.sub")}
      >
        <Button size="lg" to={routes.cinemaSubmit}>
          {t("cinema:live.openCalls.outro.cta")}
        </Button>
      </Outro>
    </CinemaShell>
  );
}
