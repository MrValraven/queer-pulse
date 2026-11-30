import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageShell } from "../../shared/components/layout";
import { FilterChips } from "../../shared/components/ui";
import { useSimulatedLoad } from "../../shared/hooks";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { PageMeta } from "../../shared/seo";
import { routes } from "../../app/routeMap";
import { CommunityGateModal } from "../communities/CommunityGateModal";
import { communityErrorText } from "../communities/communityErrors";
import { useBookClubs } from "./api/useBookClubs";
import { communityCardToReadingGroup } from "./readingGroups.adapters";
import {
  FORMAT_FILTERS,
  GENRE_FILTERS,
  GROUPS,
  matchesFormat,
  type Format,
  type Genre,
  type Group,
} from "./readingGroups.data";
import { BookClubsGrid } from "./BookClubsGrid";
import { BookClubsYourBand } from "./BookClubsYourBand";
import { ReadingGroupsCount } from "./ReadingGroupsCount";
import { ReadingGroupsHero } from "./ReadingGroupsHero";
import { ReadingGroupsOutro } from "./ReadingGroupsOutro";
import { StartBookClubStrip } from "./StartBookClubStrip";
import { WaitlistPanel } from "./WaitlistPanel";
import styles from "./ReadingGroupsPage.module.css";

export function ReadingGroupsPage() {
  const { t } = useTranslation();
  const { demoMode } = useDemoMode();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  // `/book-club/:slug` sends a viewer the club has not let in here with
  // `?gate=<slug>`; the directory stays underneath the gate card.
  const gateSlug = searchParams.get("gate");

  const [genre, setGenre] = useState<Genre | "all">("all");
  const [format, setFormat] = useState<Format | "all">("all");
  /** Map of group id → the user's position on that group's waitlist. */
  const [waitlist, setWaitlist] = useState<Record<string, number>>({});

  // LIVE: `GET /communities?kind=book_club`, paged, with the format chip
  // sent as its tag so the server counts what the member is looking at.
  const bookClubsQuery = useBookClubs(format);
  const liveGroups = useMemo(
    () => bookClubsQuery.items.map(communityCardToReadingGroup),
    [bookClubsQuery.items],
  );

  // The skeleton delay is the prototype's fake fetch; live has a real one.
  const isSimulatedLoading = useSimulatedLoad();
  const isLoading = demoMode ? isSimulatedLoading : bookClubsQuery.isLoading;
  // The prototype's curated groups carry no lister account, so its card points
  // at the inbox. A live card does not need this: it has a real owner and a
  // real join flow (see `ReadingGroupJoinButton`).
  const messagesPath = demoMode ? routes.messages : undefined;

  // Genre is a demo-only facet: the start form never asks for one, so every
  // live club has none, and offering the filter would only ever empty the grid.
  const isGenreFilterShown = demoMode;

  const demoItems = GROUPS.filter(
    (group) =>
      (genre === "all" || group.genre === genre) &&
      matchesFormat(group, format),
  );
  const items = demoMode ? demoItems : liveGroups;
  const count = demoMode ? demoItems.length : bookClubsQuery.total;
  const isFiltered =
    format !== "all" || (isGenreFilterShown && genre !== "all");

  function joinWaitlist(id: string, name: string) {
    // Waitlists have no backend yet (Phase 2). Only the prototype fabricates a
    // position + success toast; live never calls this (the card hides the
    // affordance), but we guard here too so a stray call can't fake success.
    if (!demoMode) return;
    setWaitlist((prev) => {
      if (prev[id]) return prev;
      // Deterministic-but-plausible position for this prototype.
      const position = 2 + (id.charCodeAt(id.length - 1) % 5);
      showToast(
        t("community:readingGroups.joinedWaitlistToast", { position, name }),
        "success",
      );
      return { ...prev, [id]: position };
    });
  }

  return (
    <PageShell>
      <PageMeta
        title={t("community:readingGroups.seo.title")}
        description={t("community:readingGroups.seo.description")}
      />
      <ReadingGroupsHero />

      <BookClubsYourBand />

      <div className={styles.filterBar}>
        <div className={styles.fbInner}>
          {isGenreFilterShown && (
            <>
              <span className={styles.fbLabel} id="rg-genre-label">
                {t("community:readingGroups.filterBar.genreLabel")}
              </span>
              <FilterChips
                labelledBy="rg-genre-label"
                options={GENRE_FILTERS.map((filter) => ({
                  value: filter.id,
                  label: t(`community:${filter.labelKey}`),
                }))}
                value={genre}
                onChange={(value) => setGenre(value as Genre | "all")}
                size="touch"
              />
              <div className={styles.fbSep} />
            </>
          )}
          <span className={styles.fbLabel} id="rg-format-label">
            {t("community:readingGroups.filterBar.formatLabel")}
          </span>
          <FilterChips
            labelledBy="rg-format-label"
            options={FORMAT_FILTERS.map((filter) => ({
              value: filter.id,
              label: t(`community:${filter.labelKey}`),
            }))}
            value={format}
            onChange={(value) => setFormat(value as Format | "all")}
            size="touch"
          />
          <div className={styles.fbSep} />
          <div className={styles.count}>
            <ReadingGroupsCount count={count} />
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <div className="wrap">
          <BookClubsGrid
            groups={items}
            isLoading={isLoading}
            isError={!demoMode && bookClubsQuery.isError}
            onRetry={bookClubsQuery.refetch}
            isFiltered={isFiltered}
            onClearFilters={() => {
              setGenre("all");
              setFormat("all");
            }}
            hasNextPage={!demoMode && bookClubsQuery.hasNextPage}
            isFetchingNextPage={bookClubsQuery.isFetchingNextPage}
            isFetchNextPageError={bookClubsQuery.isFetchNextPageError}
            onLoadMore={bookClubsQuery.fetchNextPage}
            errorMessage={communityErrorText(t, bookClubsQuery.error)}
            messagesPath={messagesPath}
            waitlist={waitlist}
            onWaitlist={(group: Group) =>
              joinWaitlist(group.id, group.name ?? group.book)
            }
            isWaitlistEnabled={demoMode}
          />

          <WaitlistPanel waitlist={waitlist} />

          <StartBookClubStrip />
        </div>
      </div>

      <ReadingGroupsOutro />

      {gateSlug && (
        <CommunityGateModal
          slug={gateSlug}
          hostKind="book_club"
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
    </PageShell>
  );
}
