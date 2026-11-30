import { useEffect, useRef } from "react";
import { routes } from "../../app/routeMap";
import { PageShell } from "../../shared/components/layout";
import { Button } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { PageMeta } from "../../shared/seo";
import { useCinemaAccess, useCinemaAccessRetry } from "./api/useCinemaAccess";
import { cinemaErrorMessageKeyOf } from "./cinemaErrors.data";
import styles from "./CinemaAccessErrorPage.module.css";

/**
 * What a member reads when GET /cinema/me failed (offline, a timeout, our
 * server): a plum panel naming the cause, a Retry that reads the grant again
 * and a way home. The panel stays mounted through the Retry (the access hook
 * keeps the failure until the read lands), so focus stays on the button. A
 * failed read is never the teaser, which would read as a revoked grant.
 */
export function CinemaAccessErrorPage() {
  const { t } = useTranslation();
  const access = useCinemaAccess();
  const { retry, isRetrying } = useCinemaAccessRetry();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cause = cinemaErrorMessageKeyOf(access.readError);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const handleRetry = () => {
    if (isRetrying) return;
    retry();
  };

  return (
    <PageShell>
      <PageMeta title={t("cinema:access.error.metaTitle")} noIndex />
      <section className={styles.page} aria-labelledby="cinema-access-error">
        <div className={styles.panel}>
          <h1
            id="cinema-access-error"
            ref={headingRef}
            tabIndex={-1}
            className={styles.title}
          >
            <Translation
              i18nKey="cinema:access.error.heading"
              components={{ em: <em /> }}
            />
          </h1>
          <p className={styles.cause}>{t(cause.key, cause.values)}</p>
          <div className={styles.actions}>
            <Button aria-busy={isRetrying} onClick={handleRetry}>
              {t("cinema:access.error.retryCta")}
            </Button>
            <Button variant="ghost-dark" to={routes.homepage}>
              {t("cinema:access.error.homeCta")}
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
