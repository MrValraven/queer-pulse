import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiFilm } from "react-icons/fi";
import { EmptyState } from "../../shared/components/ui";
import { DialogThemeContext } from "../../shared/components/ui/dialogThemeContext";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./WatchPage.module.css";
import shellStyles from "./CinemaWatchShell.module.css";
import { routes } from "../../app/routeMap";
import { useCinemaCanvas } from "./useCinemaCanvas";

interface WatchShellProps {
  children: ReactNode;
  /** Where the back link leads: the film page when one is known, else browse. */
  backTo?: string;
  /** Catalog key for the back link's label. Defaults to the film label with
   *  a `backTo`, and to the browse label without one. */
  backLabelKey?: string;
}

/** Dark watch-page chrome (brand + back links) shared by the live player and
 *  its gating notices. */
export function WatchShell({
  children,
  backTo,
  backLabelKey,
}: WatchShellProps) {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  useCinemaCanvas(rootRef);
  const resolvedBackTo = backTo ?? routes.cinemaBrowse;
  const resolvedBackLabelKey =
    backLabelKey ??
    (backTo ? "cinema:watch.nav.backToFilm" : "cinema:live.watch.backToBrowse");
  // Dark in both app themes, like CinemaShell: the dark tokens apply to the
  // whole subtree so notices and buttons stay legible on the black page.
  return (
    <DialogThemeContext.Provider value="dark">
      <div ref={rootRef} className={styles.root} data-theme="dark">
        <nav className={`${styles.nav} ${shellStyles.nav}`}>
          <Link to={routes.cinemaBrowse} className={styles.brand}>
            <span className={styles.pulseDot} aria-hidden />
            <span>
              <Translation
                i18nKey="shared:brand.wordmark"
                components={{ em: <em style={{ fontStyle: "italic" }} /> }}
              />
            </span>
          </Link>
          <div className={`${styles.navLinks} ${shellStyles.navLinks}`}>
            <Link to={resolvedBackTo} className={shellStyles.backLink}>
              <FiArrowLeft aria-hidden /> {t(resolvedBackLabelKey)}
            </Link>
            <Link to={routes.cinema} className={shellStyles.homeLink}>
              {t("cinema:watch.nav.cinemaHome")}
            </Link>
          </div>
        </nav>
        <div className={shellStyles.body}>{children}</div>
      </div>
    </DialogThemeContext.Provider>
  );
}

/** A centered notice (sign-in / pick / not-found) inside the watch shell. */
export function WatchNotice({
  titleKey,
  descKey,
  ctaKey,
  to,
  backTo,
}: {
  titleKey: string;
  descKey: string;
  ctaKey?: string;
  to?: string;
  /** Where the nav's back link leads. Defaults to browse. */
  backTo?: string;
}) {
  const { t } = useTranslation();
  return (
    <WatchShell backTo={backTo}>
      <EmptyState
        icon={<FiFilm />}
        headingLevel={1}
        title={t(titleKey)}
        description={t(descKey)}
        action={ctaKey && to ? { label: t(ctaKey), to } : undefined}
      />
    </WatchShell>
  );
}
