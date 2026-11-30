import { FiFilm } from "react-icons/fi";
import { useParams } from "react-router-dom";
import { routes } from "../../../../app/routeMap";
import { AdminShell } from "../../../../shared/components/layout/AdminShell";
import {
  Button,
  FadeIn,
  LoadErrorState,
  SkeletonBlock,
} from "../../../../shared/components/ui";
import { RollingNumber } from "../../../../shared/components/ui/RollingNumber";
import { useFormat } from "../../../../shared/i18n/format";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { cinemaErrorCodeOf } from "../../../cinema/cinemaErrors.data";
import { adminCinemaPath } from "../../../cinema/cinemaPaths";
import { AdminEmptyState, AdminPageHeader } from "../../ui";
import { CinemaAdminStateChip } from "../CinemaAdminStateChip";
import {
  cinemaAdminTitleStateOf,
  cinemaFailureCopyOf,
} from "../cinemaAdmin.model";
import { useCinemaAdminTitle } from "../hooks/useCinemaAdminTitles";
import { CinemaAdminCaptionTracks } from "./CinemaAdminCaptionTracks";
import { CinemaAdminContentNotes } from "./CinemaAdminContentNotes";
import { CinemaAdminFilmCover } from "./CinemaAdminFilmCover";
import { CinemaAdminFilmCredits } from "./CinemaAdminFilmCredits";
import { CinemaAdminFilmMetadataForm } from "./CinemaAdminFilmMetadataForm";
import { CinemaAdminFilmStatusBar } from "./CinemaAdminFilmStatusBar";
import { CinemaAdminVideoUpload } from "./CinemaAdminVideoUpload";
import styles from "./CinemaAdminFilmEditor.module.css";

/** The film editor's header: title, state, address and view count. */
function FilmEditorHeader({ title }: { title: AdminCinemaTitle }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <AdminPageHeader
      eyebrow={t("admin:cinema.editor.breadcrumb")}
      title={title.title}
      sub={t("admin:cinema.editor.slugLine", { slug: title.slug })}
      meta={
        <Translation
          i18nKey="admin:cinema.films.viewCount"
          values={{ count: title.viewCount }}
          slots={{
            count: (
              <RollingNumber
                value={fmt.number(title.viewCount)}
                numericValue={title.viewCount}
              />
            ),
          }}
        />
      }
      actions={<CinemaAdminStateChip state={cinemaAdminTitleStateOf(title)} />}
    />
  );
}

/** The sections in the order staff work through a film. */
function FilmEditorSections({ title }: { title: AdminCinemaTitle }) {
  return (
    <div className={styles.sections}>
      <CinemaAdminFilmStatusBar title={title} />
      <CinemaAdminVideoUpload title={title} />
      <CinemaAdminFilmMetadataForm key={title.id} title={title} />
      <CinemaAdminFilmCover title={title} />
      <CinemaAdminFilmCredits title={title} />
      <CinemaAdminContentNotes title={title} />
      <CinemaAdminCaptionTracks title={title} />
    </div>
  );
}

function FilmEditorSkeleton() {
  return (
    <div className={styles.sections} aria-busy="true">
      <SkeletonBlock className={styles.skeletonTitle} />
      <SkeletonBlock className={styles.skeletonPanel} />
      <SkeletonBlock className={styles.skeletonPanel} />
    </div>
  );
}

/**
 * `/admin/cinema/films/:id`: one film in the Cinema console. A film someone
 * deleted shows a way back to the films; any other failed read names its
 * cause with Retry.
 */
export function CinemaAdminFilmEditorPage() {
  const { t } = useTranslation();
  const { id: titleId = "" } = useParams<{ id: string }>();
  const titleQuery = useCinemaAdminTitle(titleId);
  const film = titleQuery.data;
  const isNotFound =
    cinemaErrorCodeOf(titleQuery.error) === "cinema_title_not_found";
  const breadcrumb = [
    { label: t("admin:common.adminBreadcrumb"), to: routes.admin },
    {
      label: t("admin:cinema.editor.breadcrumb"),
      to: adminCinemaPath("films"),
    },
  ];
  const backToFilms = (
    <Button variant="ghost" to={adminCinemaPath("films")}>
      {t("admin:cinema.editor.backToFilms")}
    </Button>
  );

  let body;
  if (film) {
    body = (
      <FadeIn>
        <FilmEditorHeader title={film} />
        <FilmEditorSections title={film} />
      </FadeIn>
    );
  } else if (isNotFound) {
    body = (
      <AdminEmptyState
        icon={FiFilm}
        title={t("admin:cinema.editor.notFound")}
        action={backToFilms}
      />
    );
  } else if (titleQuery.isError) {
    const cause = cinemaFailureCopyOf(titleQuery.error);
    body = (
      <LoadErrorState
        headingLevel={2}
        title={t("admin:cinema.editor.loadFailed")}
        description={t(cause.key, cause.values)}
        isRetrying={titleQuery.isFetching}
        onRetry={() => void titleQuery.refetch()}
      />
    );
  } else {
    body = <FilmEditorSkeleton />;
  }

  return (
    <AdminShell
      title={film?.title ?? t("admin:cinema.editor.breadcrumb")}
      breadcrumb={breadcrumb}
    >
      {body}
    </AdminShell>
  );
}
