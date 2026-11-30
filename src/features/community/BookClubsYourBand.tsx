import { Link } from "react-router-dom";
import { FiBookOpen } from "react-icons/fi";
import { bookClubPath } from "../../app/routeMap";
import { Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useMyBookClubs } from "./useMyBookClubs";
import styles from "./ReadingGroupsPage.module.css";

/**
 * The book clubs the viewer belongs to, above the directory, so a member
 * reaches their own clubs in one tap. It folds open once the membership map
 * lands with at least one book club, and stays folded for everyone else.
 */
export function BookClubsYourBand() {
  const { t } = useTranslation();
  const { bookClubs } = useMyBookClubs();

  return (
    <Collapse isOpen={bookClubs.length > 0}>
      <section className={styles.yourBand} aria-labelledby="rg-your-band">
        <div className={styles.ybInner}>
          <h2 className={styles.ybTitle} id="rg-your-band">
            {t("community:readingGroups.yourBand.title")}
          </h2>
          <ul className={styles.ybList}>
            {bookClubs.map((bookClub) => (
              <li key={bookClub.slug}>
                <Link
                  className={styles.ybLink}
                  to={bookClubPath(bookClub.slug)}
                >
                  <FiBookOpen aria-hidden />
                  <span>{bookClub.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Collapse>
  );
}
