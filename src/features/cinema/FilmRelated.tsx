import { Link } from "react-router-dom";
import { ImageSlot, Tag, type ImageSlotTint } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./FilmPage.module.css";

export interface RelatedFilmView {
  key: string;
  to: string;
  image?: string;
  tint: ImageSlotTint;
  eyebrow: string;
  title: { pre: string; em?: string; post?: string };
  meta: string;
  reason?: string;
}

export function FilmRelated(props: {
  films: RelatedFilmView[];
  titleKey?: string;
  subKey?: string;
}) {
  const {
    films,
    titleKey = "cinema:film.related.title",
    subKey = "cinema:film.related.sub",
  } = props;
  const { t } = useTranslation();
  if (films.length === 0) return null;
  return (
    <section className={styles.related}>
      <div className="wrap">
        <h2>
          <Translation i18nKey={titleKey} components={{ em: <em /> }} />
        </h2>
        <div className={styles.sub}>{t(subKey)}</div>
        <div className={styles.relGrid}>
          {films.map((film) => (
            <Link key={film.key} to={film.to} className={styles.rf}>
              <div className={styles.rfPoster}>
                <ImageSlot
                  src={film.image}
                  tint={film.tint}
                  width="100%"
                  height="100%"
                  radius={12}
                  placeholder={t("cinema:slot.poster")}
                  style={{ position: "absolute", inset: 0 }}
                />
              </div>
              <div className={styles.rfEb}>{film.eyebrow}</div>
              <div className={styles.rfTitle}>
                {film.title.pre}
                {film.title.em && <em>{film.title.em}</em>}
                {film.title.post}
              </div>
              <div className={styles.rfMeta}>{film.meta}</div>
              {film.reason && (
                <Tag className={styles.rfReason}>{film.reason}</Tag>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
