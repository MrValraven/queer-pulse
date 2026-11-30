import { Link } from "react-router-dom";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { FilmDetailView } from "../../api/cinema.adapters";
import styles from "../../FilmPage.module.css";
import liveStyles from "./LiveFilm.module.css";

/** The film's content notes. A film with none shows no panel. */
function ContentNotesCard(props: { view: FilmDetailView }) {
  const { notes } = props.view;
  if (notes.length === 0) return null;
  return (
    <section className={styles.fmCard} aria-labelledby="film-notes-heading">
      <h2 id="film-notes-heading" className={liveStyles.cardHeading}>
        <Translation
          i18nKey="cinema:live.film.notesTitle"
          components={{ em: <em /> }}
        />
      </h2>
      <ul className={liveStyles.list}>
        {notes.map((note) => (
          <li key={note.key}>
            <span className={liveStyles.itemTitle}>{note.topic}</span>
            {note.detail !== null && (
              <span className={liveStyles.itemDetail}>{note.detail}</span>
            )}
            {note.timeLabel !== null && (
              <span className={liveStyles.timeLabel}>{note.timeLabel}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function CollectionsCard(props: { view: FilmDetailView }) {
  const { collections } = props.view;
  const { t } = useTranslation();
  if (collections.length === 0) return null;
  return (
    <section
      className={styles.fmCard}
      aria-labelledby="film-collections-heading"
    >
      <h2 id="film-collections-heading" className={liveStyles.cardHeading}>
        {t("cinema:live.film.collectionsTitle")}
      </h2>
      <ul className={liveStyles.list}>
        {collections.map((collection) => (
          <li key={collection.key}>
            <Link to={collection.to} className={liveStyles.itemTitle}>
              {collection.title}
            </Link>
            {collection.curatorLine !== "" && (
              <span className={liveStyles.itemDetail}>
                {collection.curatorLine}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The side column of the live film page: content notes and the collections
 *  the film is in. The lead filmmaker already heads Cast & crew, with a link
 *  to their filmmaker page, so the column carries no second card for them. */
export function LiveFilmSidebar(props: { view: FilmDetailView }) {
  const { view } = props;
  return (
    <>
      <ContentNotesCard view={view} />
      <CollectionsCard view={view} />
    </>
  );
}
