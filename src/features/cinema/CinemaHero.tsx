import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Button, ImageSlot } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { SplitTitle } from "./CinemaAtoms";
import {
  DEMO_COVER_VIEW,
  DEMO_MAST_SECTION_LINKS,
  PROGRAMME_WEEK,
  PROGRAMME_WEEK_END,
  PROGRAMME_WEEK_START,
} from "./cinemaPage.data";
import styles from "./CinemaPage.module.css";
import { routes } from "../../app/routeMap";

export interface MastSectionLink {
  labelKey: string;
  to: string;
}

export interface CinemaMastProps {
  issueLabel: string;
  dateRangeLabel: string | null;
  sectionLinks: MastSectionLink[];
  activeIndex?: number;
  /** Catalog key of the tagline; demo keeps the default. */
  taglineKey?: string;
}

export function CinemaMast({
  issueLabel,
  dateRangeLabel,
  sectionLinks,
  activeIndex,
  taglineKey = "cinema:mast.tagline",
}: CinemaMastProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.mast}>
      <div className="wrap">
        <div className={styles.mastRow}>
          <div>
            <div className={styles.issue}>{issueLabel}</div>
            <h1 className={styles.mastBrand}>
              <Translation
                i18nKey="shared:brand.wordmark"
                components={{ em: <em /> }}
              />{" "}
              {t("cinema:brand.tag")}
            </h1>
          </div>
          <div className={styles.mastMeta}>
            {dateRangeLabel !== null && (
              <div className={styles.issue}>{dateRangeLabel}</div>
            )}
            <div className={styles.mastTag}>
              <Translation i18nKey={taglineKey} components={{ em: <em /> }} />
            </div>
          </div>
        </div>
        <div className={styles.secNav}>
          {sectionLinks.map((sectionLink, linkIndex) => (
            <Link
              key={sectionLink.labelKey}
              to={sectionLink.to}
              className={[
                styles.cnLink,
                linkIndex === activeIndex && styles.cnLinkActive,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {t(sectionLink.labelKey)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DemoCinemaMast() {
  const { t } = useTranslation();
  const fmt = useFormat();

  return (
    <CinemaMast
      issueLabel={t("cinema:mast.issueLabel", {
        week: PROGRAMME_WEEK,
        year: PROGRAMME_WEEK_START.getFullYear(),
      })}
      dateRangeLabel={t("cinema:mast.dateRange", {
        start: fmt.date(PROGRAMME_WEEK_START, { day: "numeric" }),
        end: fmt.date(PROGRAMME_WEEK_END, {
          day: "numeric",
          month: "long",
        }),
      })}
      sectionLinks={DEMO_MAST_SECTION_LINKS}
      activeIndex={0}
    />
  );
}

export function AskStrip() {
  const { t } = useTranslation();
  return (
    <div className={styles.askStrip}>
      <div className="wrap">
        <div className={styles.askInner}>
          <div className={styles.askText}>
            <svg
              width={17}
              height={17}
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2.2}
              strokeLinecap="round"
            >
              <circle cx={12} cy={12} r={10} />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
            {t("cinema:ask.text")}
          </div>
          <Button to={routes.cinemaBrowse}>
            {t("cinema:ask.cta")} <FiArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  );
}

export interface CoverView {
  image?: string;
  kicker: string;
  title: { pre: string; em?: string; post?: string };
  meta: string;
  curatorWho?: string;
  curatorBody?: string;
}

export interface CinemaCoverProps {
  view: CoverView;
  /** Short marks beside the pulse dot; joined by the existing dot span. */
  marks: ReactNode[];
  actions: ReactNode;
  footnote?: ReactNode;
}

export function CinemaCover({
  view,
  marks,
  actions,
  footnote,
}: CinemaCoverProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.cover}>
      <div className={styles.cvImg}>
        <ImageSlot
          src={view.image}
          tint="plum"
          width="100%"
          height="100%"
          radius={0}
          placeholder={t("cinema:slot.coverFilm")}
          style={{ position: "absolute", inset: 0 }}
          loading="eager"
          fetchPriority="high"
        />
        <div className={styles.cvOverlay} />
        <div className={styles.cvMarks}>
          <span className={styles.pulse} />
          {marks.map((mark, markIndex) => (
            <Fragment key={markIndex}>
              {markIndex > 0 && <span className={styles.dot} />}
              <span>{mark}</span>
            </Fragment>
          ))}
        </div>
      </div>
      <div className={styles.cvText}>
        <div className={styles.cvKicker}>{view.kicker}</div>
        <h2 className={styles.cvTitle}>
          <SplitTitle
            pre={view.title.pre}
            em={view.title.em}
            post={view.title.post}
          />
        </h2>
        <div className={styles.cvMetaLine}>{view.meta}</div>
        {view.curatorBody && (
          <div className={styles.cvCurator}>
            <div className={styles.who}>{view.curatorWho}</div>
            <div className={styles.cbody}>{view.curatorBody}</div>
          </div>
        )}
        <div className={styles.cvActions}>{actions}</div>
        {footnote && <div className={styles.cvSplit}>{footnote}</div>}
      </div>
    </section>
  );
}

export function DemoCinemaCover() {
  const { t } = useTranslation();
  const fmt = useFormat();

  return (
    <CinemaCover
      view={DEMO_COVER_VIEW}
      marks={[
        t("cinema:cover.nowShowing"),
        t("cinema:cover.freeForSustainers"),
        t("cinema:cover.liveQna"),
      ]}
      actions={
        <>
          <Button size="lg" to={routes.film}>
            {t("cinema:cover.watchNowCta")}
          </Button>
          <Button variant="ghost-dark" to={routes.film}>
            {t("cinema:cover.rentCta", { price: fmt.currency(3) })}
          </Button>
          <Button variant="ghost-dark" to={routes.rsvp}>
            {t("cinema:cover.rsvpCta")}
          </Button>
        </>
      }
      footnote={
        <Translation
          i18nKey="cinema:cover.splitNote"
          components={{ strong: <strong /> }}
          values={{
            filmmakerShare: fmt.currency(2.4),
            platformShare: fmt.currency(0.6),
          }}
        />
      }
    />
  );
}
