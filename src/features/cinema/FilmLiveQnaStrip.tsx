import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./FilmPage.module.css";
import { routes } from "../../app/routeMap";

/** Demo-only: the scheduled live Q&A announcement under the watch actions. */
export function FilmLiveQnaStrip() {
  const { t } = useTranslation();
  return (
    <>
      {/* eslint-disable local/no-literal-string -- this film's own scheduled live Q&A announcement; content per the scope rule, arrives over the wire in live mode */}
      <div className={styles.liveStrip}>
        <span className={styles.live} />
        <div>
          <strong>Live Q&amp;A with Maria · Wed 10 June, 21:00 Lisbon.</strong>{" "}
          Co-hosted with Casa do Comum. <em>Live captions in EN &amp; PT.</em>
        </div>
        {/* eslint-enable local/no-literal-string */}
        <Link to={routes.rsvp}>
          {t("cinema:film.hero.rsvpCta")} <FiArrowRight aria-hidden />
        </Link>
      </div>
    </>
  );
}
