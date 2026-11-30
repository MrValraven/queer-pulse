import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { useAuth } from "../../../app/providers/authContext";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { PageShell } from "../../../shared/components/layout";
import { FadeIn, SkeletonLine } from "../../../shared/components/ui";
import { PageMeta } from "../../../shared/seo";
import { useCommunityCopy } from "../../communities/useCommunityCopy";
import { StartBookClubForm } from "./StartBookClubForm";
import styles from "./StartBookClub.module.css";

/** The id `AuthProvider` gives its demo mock member. */
const DEMO_SESSION_USER_ID = "demo";

/** Holds the form's place while the session settles. */
function StartBookClubLoading() {
  const { t } = useCommunityCopy();
  return (
    <div className={styles.loading} role="status" aria-busy="true">
      <span className="visuallyHidden">{t("communities:common.loading")}</span>
      <SkeletonLine height={48} />
      <SkeletonLine height={48} />
      <SkeletonLine height={44} width="70%" />
    </div>
  );
}

/** `/book-clubs/new`: the short form that opens a book club on one screen. */
export function StartBookClubPage() {
  const { t } = useCommunityCopy();
  const { demoMode } = useDemoMode();
  const { user, checking } = useAuth();
  const ownerSlug = user?.profile.slug ?? "";
  // Right after a demo switch the session can still hold the other mode's
  // member, whose draft slot this form must never read or write.
  const isSessionForThisMode =
    !checking &&
    (user === null || (user.id === DEMO_SESSION_USER_ID) === demoMode);

  return (
    <PageShell>
      <PageMeta
        title={t("communities:bookClub.start.seo.title")}
        description={t("communities:bookClub.start.seo.description")}
      />
      <div className={`${styles.page} wrap`}>
        <Link to={routes.bookClubs} className={styles.back}>
          <FiArrowLeft size={14} aria-hidden />
          {t("communities:bookClub.start.back")}
        </Link>
        <h1 className={styles.title}>
          {t("communities:bookClub.start.title")}
        </h1>
        <p className={styles.lead}>{t("communities:bookClub.start.lead")}</p>
        {isSessionForThisMode ? (
          // Keyed by mode and member, so each one reads only their own draft.
          <FadeIn key={`${demoMode ? "demo" : "live"}:${ownerSlug}`}>
            <StartBookClubForm />
          </FadeIn>
        ) : (
          <StartBookClubLoading />
        )}
      </div>
    </PageShell>
  );
}
