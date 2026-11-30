import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiStar } from "react-icons/fi";
import {
  Avatar,
  SectionHead,
  type ImageSlotTint,
} from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { SplitTitle, PosterSlot } from "./CinemaAtoms";
import {
  DEMO_HUB_COLLECTIONS,
  DEMO_HUB_SHORTS,
  PROGRAMME_WEEK,
  buildDemoProgrammeFilms,
} from "./cinemaPage.data";
import styles from "./CinemaPage.module.css";
import { routes } from "../../app/routeMap";

export interface SectionHeadCopy {
  titleKey: string;
  leadKey: string;
  linkTo: string;
  linkLabelKey: string;
}

interface SplitTitleParts {
  pre: string;
  em?: string;
  post?: string;
}

const PROGRAMME_HEAD: SectionHeadCopy = {
  titleKey: "cinema:programme.title",
  leadKey: "cinema:programme.lead",
  linkTo: routes.cinemaBrowse,
  linkLabelKey: "cinema:programme.allCta",
};

const COLLECTIONS_HEAD: SectionHeadCopy = {
  titleKey: "cinema:collectionsSection.title",
  leadKey: "cinema:collectionsSection.lead",
  linkTo: routes.cinemaBrowse,
  linkLabelKey: "cinema:collectionsSection.allCta",
};

const MADE_HERE_HEAD: SectionHeadCopy = {
  titleKey: "cinema:madeHere.title",
  leadKey: "cinema:madeHere.lead",
  linkTo: routes.cinemaShorts,
  linkLabelKey: "cinema:madeHere.exploreCta",
};

function HubSectionHead({ head }: { head: SectionHeadCopy }) {
  const { t } = useTranslation();

  return (
    <SectionHead
      dark
      className={styles.cinemaSectionHead}
      title={
        <Translation i18nKey={head.titleKey} components={{ em: <em /> }} />
      }
      subtitle={t(head.leadKey)}
      linkTo={head.linkTo}
      linkLabel={t(head.linkLabelKey)}
    />
  );
}

export interface ProgrammeFilmView {
  key: string;
  to: string;
  image?: string;
  tint: ImageSlotTint;
  badge?: { label: string; tone: "free" | "member" | "rent" };
  kicker: string;
  title: SplitTitleParts;
  meta: string;
  note?: string;
  by?: string;
}

const accessClass = {
  free: styles.free,
  member: styles.member,
  rent: styles.rent,
};

export function ProgrammeSection({
  films,
  head = PROGRAMME_HEAD,
  after,
}: {
  films: ProgrammeFilmView[];
  head?: SectionHeadCopy;
  /** Renders below the grid (demo: the programming notebook). */
  after?: ReactNode;
}) {
  return (
    <div className={styles.sec}>
      <HubSectionHead head={head} />
      <div className={styles.prog}>
        {films.map((film) => (
          <Link key={film.key} to={film.to} className={styles.film}>
            <div className={styles.poster}>
              <PosterSlot src={film.image} tint={film.tint} radius={14} />
              {film.badge && (
                <span
                  className={`${styles.fTag} ${accessClass[film.badge.tone]}`}
                >
                  {film.badge.label}
                </span>
              )}
            </div>
            <div className={styles.fKicker}>{film.kicker}</div>
            <h3 className={styles.fTitle}>
              <SplitTitle
                pre={film.title.pre}
                em={film.title.em}
                post={film.title.post}
              />
            </h3>
            <div className={styles.fMeta}>{film.meta}</div>
            {(film.note || film.by) && (
              <div className={styles.fNote}>
                {film.note} <span className={styles.by}>{film.by}</span>
              </div>
            )}
          </Link>
        ))}
      </div>
      {after}
    </div>
  );
}

export function ProgrammeNotebook() {
  const { t } = useTranslation();

  return (
    <div className={styles.note}>
      <div className={styles.noteTag}>
        <Translation
          i18nKey="cinema:programme.notebook.eyebrow"
          components={{ em: <em /> }}
        />
        <br />
        {t("cinema:programme.notebook.week", { week: PROGRAMME_WEEK })}
      </div>
      <div>
        {/* eslint-disable local/no-literal-string -- curator's own programming note and byline; content per the scope rule, arrives over the wire in live mode */}
        <p className={styles.nq}>
          “We chose six films this week that share one thing: they refuse the
          cleanness of the coming-out arc. They are messy, slow, alive.{" "}
          <em>Watch them in the order you want.</em>”
        </p>
        <div className={styles.sig}>
          Sara Marques, programming lead.{" "}
          {/* eslint-enable local/no-literal-string */}
          <Link to={routes.cinemaBrowse}>
            {t("cinema:programme.notebook.readMoreCta")}{" "}
            <FiArrowRight aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function DemoProgrammeSection() {
  const { t } = useTranslation();
  const fmt = useFormat();

  return (
    <ProgrammeSection
      films={buildDemoProgrammeFilms(t, fmt)}
      after={<ProgrammeNotebook />}
    />
  );
}

export interface HubCollectionView {
  key: string;
  to: string;
  tag: string;
  title: SplitTitleParts;
  desc: string;
  by: string;
  avatarInitials: string;
  count?: string;
  total?: string;
}

export function CollectionsSection({
  collections,
  head = COLLECTIONS_HEAD,
}: {
  collections: HubCollectionView[];
  head?: SectionHeadCopy;
}) {
  const { t } = useTranslation();

  return (
    <div className={styles.sec}>
      <HubSectionHead head={head} />
      <div className={styles.collGrid}>
        {collections.map((collection) => (
          <Link key={collection.key} to={collection.to} className={styles.coll}>
            <div className={styles.collTag}>{collection.tag}</div>
            <h3>
              <SplitTitle
                pre={collection.title.pre}
                em={collection.title.em}
                post={collection.title.post}
              />
            </h3>
            <p>{collection.desc}</p>
            <div className={styles.collBy}>
              <Avatar
                initials={collection.avatarInitials}
                tint="coral"
                size={22}
              />
              {collection.by}
            </div>
            {(collection.count || collection.total) && (
              <div className={styles.collCount}>
                {collection.count && <span>{collection.count}</span>}
                {collection.total && (
                  <span>
                    <em>{collection.total}</em>{" "}
                    {t("cinema:collectionsSection.totalSuffix")}
                  </span>
                )}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

export interface HubShortView {
  key: string;
  to: string;
  eyebrow: string;
  title: SplitTitleParts;
  desc: string;
  metaBy: string;
  metaWatches?: string;
}

export function MadeHereSection({
  shorts,
  head = MADE_HERE_HEAD,
}: {
  shorts: HubShortView[];
  head?: SectionHeadCopy;
}) {
  return (
    <div className={styles.sec}>
      <HubSectionHead head={head} />
      <div className={styles.shortGrid}>
        {shorts.map((short) => (
          <Link key={short.key} to={short.to} className={styles.short}>
            <div className={styles.shortEyebrow}>{short.eyebrow}</div>
            <h4>
              <SplitTitle
                pre={short.title.pre}
                em={short.title.em}
                post={short.title.post}
              />
            </h4>
            <p>{short.desc}</p>
            <div className={styles.shortMeta}>
              {short.metaBy}
              {short.metaWatches && (
                <>
                  {" "}
                  · <FiStar aria-hidden /> {short.metaWatches}
                </>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function DemoCollectionsSection() {
  return <CollectionsSection collections={DEMO_HUB_COLLECTIONS} />;
}

export function DemoMadeHereSection() {
  return <MadeHereSection shorts={DEMO_HUB_SHORTS} />;
}
