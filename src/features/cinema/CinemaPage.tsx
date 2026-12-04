import { Navigate } from "react-router-dom";
import { PageMeta } from "../../shared/seo";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { lazyNamed } from "../../app/routeHelpers";
import { useCinemaAccess } from "./api/useCinemaAccess";
import { useCinemaSource } from "./api/useCinemaSource";
import { CinemaShell } from "./CinemaShell";
import {
  AboutStrip,
  AskStrip,
  CinemaOutro,
  DemoCinemaCover,
  DemoCinemaMast,
  DemoCollectionsSection,
  DemoMadeHereSection,
  DemoOpenCallsStrip,
  DemoProgrammeSection,
  LedgerSection,
  LiveSection,
} from "./CinemaSections";
import styles from "./CinemaPage.module.css";

const CinemaComingSoon = lazyNamed(
  () => import("./CinemaComingSoon"),
  "CinemaComingSoon",
);

/** The demo "This week" hub. In demo every member is granted unless
 *  `?cinemaAccess=off` is on, which shows the teaser a member without a
 *  grant sees, as StudioPage does with `?studioAccess=off`. */
export function CinemaPage() {
  const { t } = useTranslation();
  const { capabilities } = useCinemaSource();
  // Before the early returns below, so the hook order never changes.
  const { hasAccess } = useCinemaAccess();

  // The "This week" hub is a fabricated featured-films page. In live mode there
  // is no real programme to show, so land people on the working catalogue at
  // `/cinema/browse`, which renders the live `CinemaLiveCatalog`.
  if (!capabilities.hasShowcasePages) {
    return <Navigate to={routes.cinemaBrowse} replace />;
  }
  if (!hasAccess) return <CinemaComingSoon />;

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:meta.title")}
        description={t("cinema:meta.description")}
      />
      <DemoCinemaMast />
      <AskStrip />
      <DemoCinemaCover />

      <section className={styles.body}>
        <div className="wrap">
          <DemoProgrammeSection />
          <DemoCollectionsSection />
          <DemoMadeHereSection />
          <LiveSection />
          <LedgerSection />
          <DemoOpenCallsStrip />
          <AboutStrip />
        </div>
      </section>

      <CinemaOutro />
    </CinemaShell>
  );
}
