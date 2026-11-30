import { Link } from "react-router-dom";
import { Button } from "../../shared/components/ui";
import { useToast } from "../../shared/components/feedback/useToast";
import { useSocial } from "../../app/providers/useSocial";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./FilmPage.module.css";
import { routes } from "../../app/routeMap";

const FILMMAKER_SLUG = "maria-vasconcelos";
const FILMMAKER_NAME = "Maria";

/** Demo-only: the filmmaker card with follow and the earned stat. */
export function FilmFilmmakerCard() {
  const { showToast } = useToast();
  const { isFollowing, toggleFollow } = useSocial();
  const { t } = useTranslation();
  const following = isFollowing(FILMMAKER_SLUG);
  return (
    <>
      {/* eslint-disable local/no-literal-string -- filmmaker's own initials, name, role, and bio; content per the scope rule, arrives over the wire in live mode */}
      <div className={styles.fmCard}>
        <div className={styles.fmHead}>
          <div className={styles.fmAv}>MV</div>
          <div>
            <Link
              to={`${routes.cinemaFilmmaker}/${FILMMAKER_SLUG}`}
              className={styles.fmName}
            >
              Maria <em>Vasconcelos</em>
            </Link>
            <div className={styles.fmRole}>Director · Lisbon</div>
          </div>
        </div>
        <div className={styles.fmBio}>
          Documentary filmmaker working in Marvila. Three years on this film; a
          decade on the relationships that made it possible. Shoots slow,
          listens slower.
        </div>
        {/* eslint-enable local/no-literal-string */}
        <div className={styles.fmStats}>
          <div className={styles.fmStat}>
            <Translation
              i18nKey="cinema:film.body.filmmaker.stat.films"
              values={{ count: 3 }}
              components={{ em: <em /> }}
            />
          </div>
          <div className={styles.fmStat}>
            <span className={styles.n}>
              €<em>4.2k</em>
            </span>
            {t("cinema:film.body.filmmaker.stat.earned")}
          </div>
        </div>
        <div className={styles.fmActions}>
          <Button to={`${routes.cinemaFilmmaker}/${FILMMAKER_SLUG}`}>
            {t("cinema:film.body.filmmaker.viewProfileCta")}
          </Button>
          <Button
            variant={following ? "jade" : "ghost"}
            onClick={() => {
              const now = toggleFollow(FILMMAKER_SLUG);
              showToast(
                t(
                  now
                    ? "cinema:film.body.filmmaker.followedToast"
                    : "cinema:film.body.filmmaker.unfollowedToast",
                  { name: FILMMAKER_NAME },
                ),
                now ? "success" : "info",
              );
            }}
          >
            {t(
              following
                ? "cinema:film.body.filmmaker.followingCta"
                : "cinema:film.body.filmmaker.followCta",
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
