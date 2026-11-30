import { Button, Reveal } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { routes } from "../../../app/routeMap";
import { isPrerendering } from "../../../shared/prerender";
import { JoinCta } from "../../auth/JoinCta";
import { InlineJoinStart } from "./InlineJoinStart";
import styles from "./Outro.module.css";

export function Outro() {
  const { t } = useTranslation();
  const { loggedIn, checking } = useAuth();

  return (
    <section className={styles.outro}>
      <div className="wrap">
        <div className={styles.inner}>
          <Reveal as="h2" className={styles.title}>
            <Translation
              i18nKey="homepage:outro.title"
              components={{ em: <em /> }}
            />
          </Reveal>
          <Reveal as="p" className={styles.sub} delay={80}>
            {loggedIn ? t("homepage:outro.memberSub") : t("homepage:outro.sub")}
          </Reveal>
          <Reveal delay={140}>
            {/* Request-invite is guest-only; members get their feed. A
                confirmed guest starts inline with a name; while the session
                is still being checked the plain button holds the place. */}
            {loggedIn ? (
              <Button size="lg" to={routes.feed}>
                {t("homepage:outro.memberCta")}
              </Button>
            ) : (
              <div className={styles.inlineStart}>
                {checking || isPrerendering() ? (
                  <JoinCta source="homepage_outro" size="lg" />
                ) : (
                  <InlineJoinStart source="homepage_outro" align="center" />
                )}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
