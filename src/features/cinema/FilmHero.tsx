import { Fragment, type ReactNode } from "react";
import { FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./FilmPage.module.css";

export interface FilmFactView {
  labelKey: string;
  value: string;
  isOk: boolean;
}

export interface FilmCuratorPullView {
  initials: string;
  quote: ReactNode;
  whoName: string;
  whoHref: string | null;
  whoRole: string;
}

export interface FilmHeroView {
  kicker: {
    items: string[];
    byline?: { prefixLabel: string; name: string; href: string | null };
  };
  title: { pre: string; em?: string; post?: string };
  /** Renders the people links joined by ", " then " · detail". */
  meta: { people: { name: string; href: string | null }[]; detail: string };
  curatorPull?: FilmCuratorPullView;
  facts: FilmFactView[];
}

function NameLink(props: { name: string; href: string | null }) {
  const { name, href } = props;
  return href ? <Link to={href}>{name}</Link> : <>{name}</>;
}

function FilmHeroKicker(props: { kicker: FilmHeroView["kicker"] }) {
  const { items, byline } = props.kicker;
  return (
    <div className={styles.kicker}>
      {items.map((item, itemIndex) => (
        <Fragment key={item}>
          {itemIndex > 0 && <span className={styles.dot} />}
          <span>{item}</span>
        </Fragment>
      ))}
      {byline && (
        <>
          {items.length > 0 && <span className={styles.dot} />}
          <span className={styles.by}>
            {byline.prefixLabel}{" "}
            <NameLink name={byline.name} href={byline.href} />
          </span>
        </>
      )}
    </div>
  );
}

function FilmHeroTitle(props: { title: FilmHeroView["title"] }) {
  const { pre, em, post } = props.title;
  return (
    <h1 className={styles.title}>
      {pre}
      {em && <em>{em}</em>}
      {post}
    </h1>
  );
}

function FilmHeroMeta(props: { meta: FilmHeroView["meta"] }) {
  const { people, detail } = props.meta;
  return (
    <div className={styles.meta}>
      {people.map((person, personIndex) => (
        <Fragment key={`${person.name}-${personIndex}`}>
          {personIndex > 0 && ", "}
          <NameLink name={person.name} href={person.href} />
        </Fragment>
      ))}
      {people.length > 0 ? ` · ${detail}` : detail}
    </div>
  );
}

function FilmCuratorPull(props: { pull: FilmCuratorPullView }) {
  const { initials, quote, whoName, whoHref, whoRole } = props.pull;
  return (
    <div className={styles.curatorPull}>
      <div className={styles.cpAv}>{initials}</div>
      <div className={styles.cpText}>
        {quote}
        <span className={styles.who}>
          <NameLink name={whoName} href={whoHref} /> · {whoRole}
        </span>
      </div>
    </div>
  );
}

function FilmFacts(props: { facts: FilmFactView[] }) {
  const { t } = useTranslation();
  return (
    <div className={styles.facts}>
      {props.facts.map((fact) => (
        <div key={fact.labelKey} className={styles.fact}>
          <div className={styles.k}>{t(fact.labelKey)}</div>
          <div className={styles.v}>
            {fact.isOk && (
              <span className={styles.ok}>
                <FiCheck aria-hidden />
              </span>
            )}
            {fact.value}
          </div>
        </div>
      ))}
    </div>
  );
}

export function FilmHero(props: {
  view: FilmHeroView;
  poster: ReactNode;
  actions: ReactNode;
  strip?: ReactNode;
}) {
  const { view, poster, actions, strip } = props;
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.heroInner}`}>
        {poster}

        <div>
          <FilmHeroKicker kicker={view.kicker} />
          <FilmHeroTitle title={view.title} />
          <FilmHeroMeta meta={view.meta} />
          {view.curatorPull && <FilmCuratorPull pull={view.curatorPull} />}

          {actions}
          {strip}

          <FilmFacts facts={view.facts} />
        </div>
      </div>
    </section>
  );
}
