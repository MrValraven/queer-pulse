import { Link } from "react-router-dom";
import { Avatar, Button } from "../../../../shared/components/ui";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { FilmDetailView } from "../../api/cinema.adapters";
import { initialsOf } from "../../cinemaLabels";
import styles from "../../FilmPage.module.css";
import liveStyles from "./LiveFilm.module.css";

const FILMMAKER_AVATAR_SIZE = 54;

function ContentNotesCard(props: { view: FilmDetailView }) {
  const { notes } = props.view;
  const { t } = useTranslation();
  return (
    <section className={styles.fmCard} aria-labelledby="film-notes-heading">
      <h2 id="film-notes-heading" className={liveStyles.cardHeading}>
        <Translation
          i18nKey="cinema:live.film.notesTitle"
          components={{ em: <em /> }}
        />
      </h2>
      {notes.length === 0 ? (
        <p className={liveStyles.itemDetail}>{t("cinema:live.film.noNotes")}</p>
      ) : (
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
      )}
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

function FilmmakerCard(props: { view: FilmDetailView }) {
  const { leadFilmmaker } = props.view;
  const { t } = useTranslation();
  if (leadFilmmaker === null) return null;
  return (
    <section className={styles.fmCard} aria-labelledby="film-filmmaker-heading">
      <h2 id="film-filmmaker-heading" className={liveStyles.cardHeading}>
        {t("cinema:live.film.filmmakerTitle")}
      </h2>
      <div className={styles.fmHead}>
        <Avatar
          initials={initialsOf(leadFilmmaker.name)}
          src={leadFilmmaker.avatarUrl ?? undefined}
          size={FILMMAKER_AVATAR_SIZE}
        />
        <Link to={leadFilmmaker.href} className={styles.fmName}>
          {leadFilmmaker.name}
        </Link>
      </div>
      <div className={styles.fmActions}>
        <Button to={leadFilmmaker.href}>
          {t("cinema:live.film.filmmakerCta")}
        </Button>
      </div>
    </section>
  );
}

/** The side column of the live film page: content notes, the collections the
 *  film is in and its lead filmmaker. */
export function LiveFilmSidebar(props: { view: FilmDetailView }) {
  const { view } = props;
  return (
    <>
      <ContentNotesCard view={view} />
      <CollectionsCard view={view} />
      <FilmmakerCard view={view} />
    </>
  );
}
