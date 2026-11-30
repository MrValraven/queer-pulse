import { PageShell } from "../../shared/components/layout";
import { PageMeta } from "../../shared/seo";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { CinemaComingSoonClosing } from "./CinemaComingSoonClosing";
import { CinemaComingSoonFilmStrip } from "./CinemaComingSoonFilmStrip";
import { CinemaComingSoonHero } from "./CinemaComingSoonHero";
import { CinemaComingSoonManifesto } from "./CinemaComingSoonManifesto";
import styles from "./CinemaComingSoon.module.css";

/**
 * Teaser for the WHOLE Cinema domain, shown to signed-in members without a
 * Cinema grant and to signed-out visitors (see `cinemaRoutes`). Cinema opens
 * to members our team invites in small groups, so no film can be streamed
 * from here and no membership can be bought. A signed-in member asks for a
 * place on the "Waiting for Cinema" list from the closing scene, a signed-out
 * visitor requests an invite, and a granted member never sees this page.
 *
 * The page is one full-bleed, permanently dark "island" in four scenes: a
 * projector-lit hero, a strip of film frames showing what the cinema will be
 * like, a manifesto on why local queer filmmakers matter, and a marquee
 * closing that holds the request and points to the magazine. The island owns
 * the plum ground and a film-grain overlay across all four. It describes the
 * idea only: no price, revenue split, membership or ledger appears anywhere
 * on it.
 *
 * Deliberately uses the marketing `PageShell` rather than `CinemaShell`: the
 * cinema frame carries a "Sustain from EUR 7/mo" button and a footer full of
 * membership links, so rendering it would make an offer this page does not
 * make. Same reasoning as the Studio landing (`StudioUngrantedPage`).
 */
export function CinemaComingSoon() {
  const { t } = useTranslation();
  return (
    <PageShell>
      <PageMeta
        title={t("cinema:comingSoon.metaTitle")}
        description={t("cinema:comingSoon.description")}
        noIndex
      />
      <div className={styles.island}>
        <CinemaComingSoonHero />
        <CinemaComingSoonFilmStrip />
        <CinemaComingSoonManifesto />
        <CinemaComingSoonClosing />
      </div>
    </PageShell>
  );
}
