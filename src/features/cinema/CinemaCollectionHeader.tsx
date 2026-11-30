import { Fragment } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CollectionDetail } from "./cinemaCollection.data";
import styles from "./CinemaCollectionPage.module.css";
import { routes } from "../../app/routeMap";
import { curatorSlugForName } from "./cinemaCurator.data";

/** Demo lookup: the curator page for a known name, otherwise no link. */
function curatorLinkForName(name: string): string | null {
  const slug = curatorSlugForName(name);
  return slug ? `${routes.cinemaCurator}/${slug}` : null;
}

/** Plum collection header: breadcrumb (a back link on phones), eyebrow, serif
 *  title, stats, curators. */
export function CinemaCollectionHeader({ data }: { data: CollectionDetail }) {
  const { t } = useTranslation();
  return (
    <section className={styles.header}>
      <div className={`wrap ${styles.headerInner}`}>
        <Link to={routes.cinemaCollections} className={styles.crumbBack}>
          <FiArrowLeft aria-hidden />
          {t("cinema:live.collection.aside.allCollectionsCta")}
        </Link>
        <div className={styles.crumb}>
          <Link to={routes.cinema}>{t("cinema:brand.tag")}</Link>
          <span className={styles.sep} aria-hidden>
            <FiChevronRight />
          </span>
          <Link to={routes.cinemaCollections}>
            {t("cinema:nav.collections")}
          </Link>
          <span className={styles.sep} aria-hidden>
            <FiChevronRight />
          </span>
          <span className={styles.cur}>{data.crumbTitle}</span>
        </div>

        <div className={styles.tag}>{data.tagLine}</div>

        <h1 className={styles.title}>
          {data.titlePre}
          {data.titleEm && <em>{data.titleEm}</em>}
          {data.titlePost}
        </h1>

        <div className={styles.metaRow}>
          {data.stats.map((stat, i) => (
            <Fragment key={stat.k}>
              {i > 0 && <span className={styles.statSep} aria-hidden />}
              <div className={styles.stat}>
                <div className={styles.statK}>{stat.k}</div>
                <div className={styles.statV}>{stat.v}</div>
              </div>
            </Fragment>
          ))}

          <div className={styles.curators}>
            {data.curators.map((c) => (
              <div key={c.name} className={styles.cur2}>
                <div className={styles.curAv} aria-hidden>
                  {c.initials}
                </div>
                <div>
                  <div className={styles.curName}>
                    {(() => {
                      const curatorHref =
                        c.href === undefined
                          ? curatorLinkForName(c.name)
                          : c.href;
                      return curatorHref ? (
                        <Link to={curatorHref}>{c.name}</Link>
                      ) : (
                        c.name
                      );
                    })()}
                  </div>
                  <div className={styles.curRole}>{c.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
