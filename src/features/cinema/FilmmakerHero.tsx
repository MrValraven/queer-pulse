import type { ReactNode } from "react";
import { FiCornerDownRight } from "react-icons/fi";
import { Button, ImageSlot } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { initialsOf } from "./cinemaLabels";
import type { Filmmaker } from "./cinemaFilmmaker.data";
import styles from "./CinemaFilmmakerPage.module.css";

interface FilmmakerHeroProps {
  filmmaker: Filmmaker;
  /** Buttons under the stat strip. Demo passes FilmmakerDemoActions. */
  actions: ReactNode;
}

interface FilmmakerDemoActionsProps {
  name: string;
  /** Scrolls the page to the tip jar in the aside. */
  onTip: () => void;
}

/** Demo-only buttons: tip, request a screening and connect. */
export function FilmmakerDemoActions({
  name,
  onTip,
}: FilmmakerDemoActionsProps) {
  const { t } = useTranslation();
  return (
    <>
      <Button variant="primary" onClick={onTip}>
        <FiCornerDownRight aria-hidden />
        {t("cinema:filmmaker.hero.tipCta", { name })}
      </Button>
      <Button variant="ghost" to={routes.studioCalls}>
        {t("cinema:filmmaker.hero.requestScreeningCta")}
      </Button>
      <Button variant="ghost" to={routes.members}>
        {t("cinema:filmmaker.hero.connectCta")}
      </Button>
    </>
  );
}

export function FilmmakerHero({ filmmaker, actions }: FilmmakerHeroProps) {
  const { t } = useTranslation();
  const fullName = `${filmmaker.namePre}${filmmaker.nameEm}`;
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.heroInner}`}>
        <div className={styles.photoCol}>
          <div className={styles.photo}>
            {filmmaker.portrait ? (
              <ImageSlot
                src={filmmaker.portrait}
                alt={fullName}
                tint="plum"
                width="100%"
                height="100%"
                radius={22}
                placeholder={t("cinema:slot.filmmakerPortrait")}
                style={{ position: "absolute", inset: 0 }}
                loading="eager"
                fetchPriority="high"
              />
            ) : (
              <div
                className={styles.photoInitials}
                role="img"
                aria-label={fullName}
              >
                {initialsOf(fullName)}
              </div>
            )}
          </div>

          {filmmaker.stats && filmmaker.stats.length > 0 && (
            <div className={styles.statStrip}>
              {filmmaker.stats.map((s) => (
                <div key={s.k} className={styles.stat}>
                  <div className={styles.k}>{s.k}</div>
                  <div className={styles.v}>{s.v}</div>
                </div>
              ))}
            </div>
          )}

          {actions && <div className={styles.actions}>{actions}</div>}
        </div>

        <div>
          <div className={styles.kicker}>
            {filmmaker.kicker.map((k, i) => (
              <span key={k.label} className={styles.kickerGroup}>
                {i > 0 && <span className={styles.dot} />}
                <span className={k.jade ? styles.jade : undefined}>
                  {k.label}
                </span>
              </span>
            ))}
          </div>
          <h1 className={styles.name}>
            {filmmaker.namePre}
            <em>{filmmaker.nameEm}</em>
          </h1>
          {filmmaker.pronouns && (
            <div className={styles.pron}>{filmmaker.pronouns}</div>
          )}
          {filmmaker.identity && filmmaker.identity.length > 0 && (
            <div className={styles.identity}>
              {filmmaker.identity.map((id) => (
                <span
                  key={id.label}
                  className={id.member ? styles.member : undefined}
                >
                  {id.label}
                </span>
              ))}
            </div>
          )}
          <p className={styles.bio}>{filmmaker.bio}</p>
          {filmmaker.statement && (
            <div className={styles.statement}>
              <p>“{filmmaker.statement}”</p>
              {filmmaker.statementWho && (
                <span className={styles.who}>{filmmaker.statementWho}</span>
              )}
            </div>
          )}
          {filmmaker.links.length > 0 && (
            <div className={styles.links}>
              {filmmaker.links.map((l) => (
                <Button key={l.label} variant="ghost" to={l.to}>
                  {l.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
