import { Link } from "react-router-dom";
import { type ReactNode } from "react";
import { Translation } from "../../shared/i18n/Translation";
import styles from "./FilmPage.module.css";

export interface FilmCrewView {
  key: string;
  initials: string;
  tone: "coral" | "jade" | "";
  name: string;
  nameHref: string | null;
  role: string;
  tags: { label: string; isMember: boolean }[];
  actions?: ReactNode;
}

export interface FilmNoteView {
  initials: string;
  name: string;
  nameHref: string | null;
  role: string;
  paragraphs: ReactNode[];
}

const TONE_CLASS: Record<FilmCrewView["tone"], string | undefined> = {
  coral: styles.coral,
  jade: styles.jade,
  "": undefined,
};

function FilmNote(props: { note: FilmNoteView }) {
  const { initials, name, nameHref, role, paragraphs } = props.note;
  return (
    <div className={`${styles.block} ${styles.noteFull}`}>
      <div className={styles.nfHead}>
        <div className={styles.nfAv}>{initials}</div>
        <div>
          <div className={styles.nfName}>
            {nameHref ? <Link to={nameHref}>{name}</Link> : name}
          </div>
          <div className={styles.nfRole}>{role}</div>
        </div>
      </div>
      <div className={styles.nfBody}>
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function FilmSynopsis(props: { paragraphs: ReactNode[] }) {
  return (
    <div className={styles.block}>
      <h2>
        <Translation
          i18nKey="cinema:live.film.synopsisTitle"
          components={{ em: <em /> }}
        />
      </h2>
      <div className={styles.syn}>
        {props.paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

function FilmStatement(props: {
  statement: { paragraphs: ReactNode[]; source?: string };
}) {
  const { paragraphs, source } = props.statement;
  return (
    <div className={styles.block}>
      <h2>
        <Translation
          i18nKey="cinema:film.body.filmWords.title"
          components={{ em: <em /> }}
        />
      </h2>
      <div className={styles.syn}>
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>{paragraph}</p>
        ))}
        {source && <p className={styles.source}>{source}</p>}
      </div>
    </div>
  );
}

function FilmCrewRow(props: { person: FilmCrewView }) {
  const { person } = props;
  return (
    <div className={styles.ccRow}>
      <div
        className={[styles.ccAv, TONE_CLASS[person.tone]]
          .filter(Boolean)
          .join(" ")}
      >
        {person.initials}
      </div>
      <div>
        <div className={styles.ccName}>
          {person.nameHref ? (
            <Link to={person.nameHref}>{person.name}</Link>
          ) : (
            person.name
          )}
        </div>
        <div className={styles.ccRole}>{person.role}</div>
        <div className={styles.ccTags}>
          {person.tags.map((tag) => (
            <span
              key={tag.label}
              className={tag.isMember ? styles.member : undefined}
            >
              {tag.label}
            </span>
          ))}
        </div>
        {person.actions}
      </div>
    </div>
  );
}

export function FilmBody(props: {
  note?: FilmNoteView;
  synopsis?: ReactNode[];
  statement?: { paragraphs: ReactNode[]; source?: string };
  crew: FilmCrewView[];
  crewTitleKey?: string;
  sidebar: ReactNode;
}) {
  const {
    note,
    synopsis,
    statement,
    crew,
    crewTitleKey = "cinema:film.body.cast.title",
    sidebar,
  } = props;
  return (
    <section className={styles.body}>
      <div className={`wrap ${styles.bodyGrid}`}>
        <div>
          {note && <FilmNote note={note} />}
          {synopsis && synopsis.length > 0 && (
            <FilmSynopsis paragraphs={synopsis} />
          )}
          {statement && <FilmStatement statement={statement} />}
          {crew.length > 0 && (
            <div className={styles.block}>
              <h2>
                <Translation
                  i18nKey={crewTitleKey}
                  components={{ em: <em /> }}
                />
              </h2>
              <div className={styles.ccGrid}>
                {crew.map((person) => (
                  <FilmCrewRow key={person.key} person={person} />
                ))}
              </div>
            </div>
          )}
        </div>

        {sidebar && <aside className={styles.sidebar}>{sidebar}</aside>}
      </div>
    </section>
  );
}
