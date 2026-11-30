import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { SkeletonLine } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo/PageMeta";
import { routes } from "../../../app/routeMap";
import { toFilmDetailView } from "../api/cinema.adapters";
import type { CinemaTitleDetail } from "../api/cinema.types";
import { useCinemaFilm } from "../api/useCinemaFilm";
import { CinemaShell } from "../CinemaShell";
import styles from "../FilmPage.module.css";
import { FilmBody } from "../FilmBody";
import { FilmCrumb } from "../FilmCrumb";
import { FilmHero } from "../FilmHero";
import { FilmRelated } from "../FilmRelated";
import { CinemaQueryState, type CinemaNotFoundCopy } from "./CinemaQueryState";
import {
  IdentityTagsDialog,
  RemoveCreditDialog,
} from "./credits/CreditOwnerDialogs";
import { LiveFilmActions } from "./film/LiveFilmActions";
import { buildLiveCrew, type OwnerAction } from "./film/LiveFilmCredits";
import { LiveFilmPoster } from "./film/LiveFilmPoster";
import { LiveFilmSidebar } from "./film/LiveFilmSidebar";
import { FilmReportDialog } from "./film/FilmReportDialog";

const NOT_FOUND_COPY: CinemaNotFoundCopy = {
  titleKey: "cinema:live.notFound.title",
  bodyKey: "cinema:live.notFound.description",
  ctaKey: "cinema:live.notFound.cta",
  to: routes.cinemaBrowse,
};

function FilmPageSkeleton() {
  return (
    <div className="wrap" aria-hidden>
      <SkeletonLine width="40%" height={14} />
      <SkeletonLine width="60%" height={44} />
      <SkeletonLine width="100%" height={320} />
    </div>
  );
}

function LoadedFilm({ detail }: { detail: CinemaTitleDetail }) {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const [ownerAction, setOwnerAction] = useState<OwnerAction | null>(null);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const view = useMemo(
    () => toFilmDetailView(detail, { t, language, fmt }),
    [detail, t, language, fmt],
  );
  const crew = useMemo(
    () => buildLiveCrew(view.credits, view.title, setOwnerAction, t),
    [view.credits, view.title, t],
  );
  const closeOwnerDialog = () => setOwnerAction(null);
  // A film with no content notes and no collections gets no side column.
  const hasSidebar = view.notes.length > 0 || view.collections.length > 0;

  return (
    <>
      <PageMeta
        title={`${view.title} · ${t("cinema:brand.tag")}`}
        description={t("cinema:live.film.metaDescription", {
          title: view.title,
        })}
        noIndex
      />
      <FilmCrumb
        trail={[
          { label: t("cinema:brand.tag"), to: routes.cinema },
          {
            label: t("cinema:mast.sectionNav.browseAll"),
            to: routes.cinemaBrowse,
          },
        ]}
        current={view.title}
        backTo={routes.cinemaBrowse}
        backLabel={t("cinema:live.film.crumbBackToBrowse")}
      />
      <FilmHero
        view={view.hero}
        poster={<LiveFilmPoster view={view} coverUrl={detail.coverImageUrl} />}
        actions={
          <LiveFilmActions view={view} onReport={() => setIsReportOpen(true)} />
        }
      />
      <FilmBody
        synopsis={view.synopsis}
        statement={
          view.statement.length > 0 ? { paragraphs: view.statement } : undefined
        }
        crew={crew}
        sidebar={hasSidebar ? <LiveFilmSidebar view={view} /> : undefined}
      />
      <FilmRelated films={view.related} />
      <FilmReportDialog
        isOpen={isReportOpen}
        titleId={view.id}
        filmTitle={view.title}
        onClose={() => setIsReportOpen(false)}
      />
      {ownerAction?.kind === "tags" && (
        <IdentityTagsDialog
          target={ownerAction.target}
          onClose={closeOwnerDialog}
        />
      )}
      {ownerAction?.kind === "remove" && (
        <RemoveCreditDialog
          target={ownerAction.target}
          onClose={closeOwnerDialog}
        />
      )}
    </>
  );
}

/** One film at /cinema/films/:slug, from the real title detail. A slug the
 *  member can no longer see reads as "This film isn't available". */
export function LiveCinemaFilmPage() {
  const { slug } = useParams<{ slug: string }>();
  const query = useCinemaFilm(slug);
  return (
    <CinemaShell>
      <div className={styles.page}>
        <CinemaQueryState
          query={query}
          skeleton={<FilmPageSkeleton />}
          errorTitleKey="cinema:live.film.errorTitle"
          notFound={NOT_FOUND_COPY}
        >
          {(detail) => <LoadedFilm detail={detail} />}
        </CinemaQueryState>
      </div>
    </CinemaShell>
  );
}
