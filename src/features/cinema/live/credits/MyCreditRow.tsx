import { Link } from "react-router-dom";
import { Button } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { MyCreditRowView } from "../../api/cinemaListings.adapters";
import styles from "../cinemaLiveLists.module.css";

/** One credit on a persona the member owns. The film title links only when
 *  the page says so (a member without a Cinema grant cannot open a film), and
 *  the persona links only when the view carries a path (a persona without a
 *  handle has no page, so no link is built). `isDark` picks the button tone
 *  for the permanently dark Cinema shell. */
export function MyCreditRow({
  view,
  isFilmLinkShown,
  isDark = false,
  onSetTags,
  onRemove,
}: {
  view: MyCreditRowView;
  isFilmLinkShown: boolean;
  isDark?: boolean;
  onSetTags: () => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  const buttonVariant = isDark ? "ghost-dark" : "ghost";
  const hasFilmLink = isFilmLinkShown && view.filmHref !== null;
  const hasPersonaLink = view.personaHref.trim() !== "";
  const isCreditedUnderOtherName =
    view.displayName.trim() !== "" && view.displayName !== view.personaName;

  return (
    <li className={`${styles.row} ${styles.rowNoThumb} ${styles.rowSplit}`}>
      <div className={styles.body}>
        <h2 className={styles.rowTitle}>
          {hasFilmLink && view.filmHref !== null ? (
            <Link to={view.filmHref} className={styles.link}>
              {view.filmTitle}
            </Link>
          ) : (
            view.filmTitle
          )}
        </h2>
        <ul className={styles.meta}>
          <li>{view.roleLabel}</li>
          <li>
            {hasPersonaLink ? (
              <Link to={view.personaHref} className={styles.link}>
                {view.personaName}
              </Link>
            ) : (
              view.personaName
            )}
            {isCreditedUnderOtherName ? ` (${view.displayName})` : null}
          </li>
        </ul>
        {!view.isFilmVisible && (
          <p className={styles.quietLine}>
            {t("cinema:live.credits.filmHidden")}
          </p>
        )}
        {view.identityTagLabels.length > 0 ? (
          <ul className={styles.tags}>
            {view.identityTagLabels.map((label) => (
              <li key={label} className={styles.tag}>
                {label}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.quietLine}>{t("cinema:live.credits.noTags")}</p>
        )}
      </div>
      <div className={styles.actions}>
        <Button variant={buttonVariant} size="sm" onClick={onSetTags}>
          {t("cinema:live.credit.setTagsCta")}
        </Button>
        <Button variant={buttonVariant} size="sm" onClick={onRemove}>
          {t("cinema:live.credit.removeMyCreditCta")}
        </Button>
      </div>
    </li>
  );
}
