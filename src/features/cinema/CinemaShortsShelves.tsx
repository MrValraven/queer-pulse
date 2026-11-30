import { Link } from "react-router-dom";
import { FiPlay, FiShare2 } from "react-icons/fi";
import {
  Avatar,
  FadeIn,
  ImageSlot,
  SectionHead,
  type AvatarTint,
} from "../../shared/components/ui";
import type { ImageSlotTint } from "../../shared/components/ui/ImageSlot";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { programmes, type ShortsShelf } from "./cinemaShorts.data";
import { SplitTitle, PosterSlot } from "./CinemaAtoms";
import styles from "./CinemaShortsPage.module.css";

export interface ContinueView {
  key: string;
  to: string;
  tint: ImageSlotTint;
  image?: string;
  title: { pre: string; em?: string; post?: string };
  percent: number;
  leftLabel: string;
}

/** Pick-up-where-you-left-off rail. Hidden when nothing is in progress. */
export function ContinueWatching({
  items,
  linkTo,
}: {
  items: ContinueView[];
  linkTo: string;
}) {
  const { t } = useTranslation();
  if (items.length === 0) return null;

  return (
    <div>
      <SectionHead
        className={styles.shortsSectionHead}
        title={
          <Translation
            i18nKey="cinema:shorts.shelf.continueWatching.title"
            components={{ em: <em /> }}
          />
        }
        subtitle={t("cinema:shorts.shelf.continueWatching.sub")}
        linkTo={linkTo}
        linkLabel={t("cinema:shorts.shelf.continueWatching.cta")}
      />
      <div className={styles.rail}>
        {items.map((item) => (
          <Link key={item.key} to={item.to} className={styles.cwCard}>
            <div className={styles.cwPoster}>
              <PosterSlot
                tint={item.tint}
                src={item.image}
                radius={12}
                isGlyphHidden
              />
              <div className={styles.cwPlay}>
                <span>
                  <FiPlay aria-hidden />
                </span>
              </div>
              <div className={styles.cwBar}>
                <i style={{ width: `${item.percent}%` }} />
              </div>
            </div>
            <div className={styles.cwTitle}>
              <SplitTitle
                pre={item.title.pre}
                em={item.title.em}
                post={item.title.post}
              />
            </div>
            <div className={styles.cwLeft}>{item.leftLabel}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Curated short-set programmes. */
export function Programmes({ shelf }: { shelf: ShortsShelf }) {
  const { t } = useTranslation();
  return (
    <>
      <SectionHead
        className={styles.shortsSectionHead}
        title={
          <Translation
            i18nKey="cinema:shorts.shelf.programmes.title"
            components={{ em: <em /> }}
          />
        }
        subtitle={t("cinema:shorts.shelf.programmes.sub")}
        linkTo={routes.cinemaCollections}
        linkLabel={t("cinema:shorts.shelf.programmes.cta")}
      />
      <div className={styles.progGrid}>
        {programmes.map((p) => (
          <Link
            key={p.id}
            to={routes.cinemaCollections}
            className={styles.progCard}
          >
            <ImageSlot
              tint={p.tint}
              width="100%"
              height="100%"
              placeholder={t("cinema:slot.programmeCover")}
              style={{ position: "absolute", inset: 0 }}
            />
            <span
              role="button"
              tabIndex={0}
              className={styles.progShare}
              aria-label={t("cinema:shorts.shelf.programmes.shareAriaLabel")}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                shelf.onShare(`${p.titlePre}${p.titleEm}`);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  shelf.onShare(`${p.titlePre}${p.titleEm}`);
                }
              }}
            >
              <FiShare2 aria-hidden />
            </span>
            <div className={styles.progInner}>
              <span className={styles.progCount}>{p.count}</span>
              <div className={styles.progTitle}>
                {p.titlePre}
                {p.titleEm}
              </div>
              <div className={styles.progCurator}>{p.curator}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export interface MakerView {
  key: string;
  to: string;
  initials: string;
  tint: AvatarTint;
  avatarUrl?: string;
  name: string;
  role: string;
  stat?: string;
}

/** One person-behind-the-films tile. */
export function MakerTile({ maker }: { maker: MakerView }) {
  return (
    <Link to={maker.to} className={styles.makerCard}>
      <Avatar
        initials={maker.initials}
        tint={maker.tint}
        src={maker.avatarUrl}
        size={60}
        className={styles.mkAv}
      />
      <div className={styles.mkName}>{maker.name}</div>
      <div className={styles.mkRole}>{maker.role}</div>
      {maker.stat && <div className={styles.mkStat}>{maker.stat}</div>}
    </Link>
  );
}

/** People-behind-the-films row. Hidden when there are no makers. */
export function MeetTheMakers({
  makers,
  linkTo,
}: {
  makers: MakerView[];
  linkTo: string;
}) {
  const { t } = useTranslation();
  if (makers.length === 0) return null;
  return (
    <>
      <SectionHead
        className={styles.shortsSectionHead}
        title={
          <Translation
            i18nKey="cinema:shorts.shelf.meetMakers.title"
            components={{ em: <em /> }}
          />
        }
        subtitle={t("cinema:shorts.shelf.meetMakers.sub")}
        linkTo={linkTo}
        linkLabel={t("cinema:shorts.shelf.meetMakers.cta")}
      />
      <div className={styles.makersRow}>
        {makers.map((maker, index) => (
          <FadeIn key={maker.key} delay={Math.min(index, 7) * 50}>
            <MakerTile maker={maker} />
          </FadeIn>
        ))}
      </div>
    </>
  );
}
