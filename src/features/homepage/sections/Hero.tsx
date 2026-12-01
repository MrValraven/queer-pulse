import type { MouseEvent } from "react";
import { Button, Reveal } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { routes } from "../../../app/routeMap";
import { isPrerendering } from "../../../shared/prerender";
import { JoinCta } from "../../auth/JoinCta";
import { InstallAppButton } from "../../../shared/components/system/InstallAppButton";
import { prefersReducedMotionNow } from "../../../shared/hooks/usePrefersReducedMotion";
import { shouldShowJoinedCount } from "../api/joinedThisMonth";
import { useLandingFeaturesPublic } from "../api/useLandingFeatures";
import { MANIFESTO_HEADING_ID, MANIFESTO_SECTION_ID } from "./Manifesto.data";
import { HeroVouchTree } from "./HeroVouchTree";
import styles from "./Hero.module.css";

/**
 * Scrolls to the manifesto, the section right below the hero, and moves focus
 * to its heading so keyboard and screen reader users land there too. The link
 * keeps its plain `#about` href, which already works in the prerendered HTML
 * before the bundle mounts; the section's scroll-margin clears the fixed nav
 * on both paths.
 */
function scrollToManifesto(event: MouseEvent<HTMLAnchorElement>) {
  const section = document.getElementById(MANIFESTO_SECTION_ID);
  // No section means it unmounted between render and click; the browser then
  // follows the plain href.
  if (!section) return;
  event.preventDefault();
  section.scrollIntoView({
    behavior: prefersReducedMotionNow() ? "auto" : "smooth",
    block: "start",
  });
  // `preventScroll` leaves the scroll above in charge.
  document.getElementById(MANIFESTO_HEADING_ID)?.focus({ preventScroll: true });
}

export function Hero() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();
  // `loggedIn` reads false until GET /auth/me settles, so the install button
  // waits for a settled signed-out session. The prerender pass bakes this page
  // to static HTML with no session at all, so it counts as still checking.
  const isConfirmedGuest = !loggedIn && !checking && !isPrerendering();
  // The same cached request the discovery rows read, so this adds no fetch.
  const { joinedThisMonth } = useLandingFeaturesPublic();

  return (
    <header className={styles.hero} id="top">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.inner}>
          {/* Above-the-fold on mount (this is the homepage's LCP element), so it
              renders directly instead of via <Reveal> and first paint skips the
              IntersectionObserver and its up-to-900ms opacity/transform fade. */}
          <h1 className={styles.title}>
            <Translation
              i18nKey="homepage:hero.title"
              components={{ em: <em /> }}
            />
          </h1>

          <p className={styles.sub}>{t("homepage:hero.sub")}</p>

          {/* No signed-out hint exists before GET /auth/me settles (the session
              is an httpOnly cookie), so everyone not yet known to be a member
              gets the guest buttons. They render the same while `checking`
              and once the visitor is a confirmed guest, so nothing below the
              title moves when the session resolves. */}
          <div className={styles.cta}>
            {/* Request-invite is guest-only, so a signed-in member reaching "/"
                gets their feed as the primary action. Every other visitor gets
                the join button, which links to the request page. */}
            {loggedIn ? (
              <Button size="lg" to={routes.feed}>
                {t("homepage:hero.memberFeedCta")}
              </Button>
            ) : (
              <JoinCta source="homepage_hero" size="lg" />
            )}
            {/* Members go straight to the auth-gated member directory. Every
                other visitor, checking and prerendered included, reads more
                about QueerPulse in the manifesto right below. */}
            {loggedIn ? (
              <Button size="lg" variant="ghost" to={routes.members}>
                {t("homepage:hero.exploreMembersCta")}
              </Button>
            ) : (
              <Button
                size="lg"
                variant="ghost"
                href={`#${MANIFESTO_SECTION_ID}`}
                onClick={scrollToManifesto}
              >
                {t("homepage:hero.readAboutCta")}
              </Button>
            )}
          </div>

          {/* A third, quieter action on its own row, for confirmed guests on a
              phone; members already get the install nudge and the account
              sheet row. It renders in the first client render and fades in,
              and the LCP element stays the title above. */}
          {isConfirmedGuest && (
            <InstallAppButton className={styles.installRow} />
          )}

          <Reveal as="p" className={styles.note} delay={220}>
            <span className={styles.liveDot} aria-hidden />
            {shouldShowJoinedCount(joinedThisMonth)
              ? t("homepage:hero.noteWithCount", { count: joinedThisMonth })
              : t("homepage:hero.note")}
          </Reveal>
        </div>
        <div className={styles.aside}>
          <HeroVouchTree />
        </div>
      </div>
    </header>
  );
}
