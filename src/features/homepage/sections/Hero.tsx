import { useState } from "react";
import { Button, Eyebrow, Reveal } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { routes } from "../../../app/routeMap";
import { isPrerendering } from "../../../shared/prerender";
import { JoinCta } from "../../auth/JoinCta";
import { InstallAppButton } from "../../../shared/components/system/InstallAppButton";
import { shouldShowJoinedCount } from "../api/joinedThisMonth";
import { useLandingFeaturesPublic } from "../api/useLandingFeatures";
import { InlineJoinStart } from "./InlineJoinStart";
import { MembersExplainerModal } from "./MembersExplainerModal";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();
  const [isMembersExplainerOpen, setIsMembersExplainerOpen] = useState(false);
  // `loggedIn` reads false until GET /auth/me settles, so the explainer waits
  // for a settled signed-out session. During the check the button links to
  // the directory, whose route guard holds on its own loader and then decides.
  // The prerender pass bakes this page to static HTML, where a name form would
  // do a native GET with the name in the URL before the bundle mounts. So it
  // counts as still checking and bakes the plain link, which works without JS.
  const isConfirmedGuest = !loggedIn && !checking && !isPrerendering();
  // The same cached request the discovery rows read, so this adds no fetch.
  const { joinedThisMonth } = useLandingFeaturesPublic();

  return (
    <header className={styles.hero} id="top">
      <div className="wrap">
        <div className={styles.inner}>
          {/* Above-the-fold on mount (this is the homepage's LCP element) — rendered
              directly instead of via <Reveal> so first paint isn't gated behind an
              IntersectionObserver + up to 900ms opacity/transform transition. */}
          <Eyebrow live className={styles.eyebrow}>
            {t("homepage:hero.eyebrow")}
          </Eyebrow>

          <h1 className={styles.title}>
            <Translation
              i18nKey="homepage:hero.title"
              components={{ em: <em /> }}
            />
          </h1>

          <p className={styles.sub}>{t("homepage:hero.sub")}</p>

          {/* No signed-out hint exists before GET /auth/me settles (the session
              is an httpOnly cookie), so everyone not yet known to be a member
              gets the guest block, which reserves the inline start's height.
              The plain button holds the top of it while `checking`, and nothing
              below the title moves when the session resolves. */}
          <div className={loggedIn ? styles.cta : styles.guestCta}>
            {/* Request-invite is guest-only, so a signed-in member reaching "/"
                gets their feed as the primary action. A confirmed guest starts
                the request inline with a name; while the session is still being
                checked the visitor gets the plain button, so a member never
                sees a form flash in. */}
            {loggedIn ? (
              <Button size="lg" to={routes.feed}>
                {t("homepage:hero.memberFeedCta")}
              </Button>
            ) : isConfirmedGuest ? (
              <InlineJoinStart source="homepage_hero" />
            ) : (
              <JoinCta source="homepage_hero" size="lg" />
            )}
            {/* The member directory is auth-gated: members go straight to it,
                signed-out visitors get the membership explainer. Both always
                exist, unlike the curated #discovery section. */}
            {!isConfirmedGuest ? (
              <Button size="lg" variant="ghost" to={routes.members}>
                {t("homepage:hero.exploreMembersCta")}
              </Button>
            ) : (
              <Button
                size="lg"
                variant="ghost"
                className={styles.exploreAfterForm}
                aria-haspopup="dialog"
                onClick={() => setIsMembersExplainerOpen(true)}
              >
                {t("homepage:hero.exploreMembersCta")}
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
      </div>
      {isMembersExplainerOpen && (
        <MembersExplainerModal
          onClose={() => setIsMembersExplainerOpen(false)}
        />
      )}
    </header>
  );
}
