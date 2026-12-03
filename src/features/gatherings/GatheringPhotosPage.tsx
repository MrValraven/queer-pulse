import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiPlay } from "react-icons/fi";
import { PageShell } from "../../shared/components/layout";
import { Button, FadeIn, SkeletonLine } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { DownloadAlbumModal } from "./DownloadAlbumModal";
import { PhotoViewer } from "./PhotoViewer";
import { gatheringPath } from "./data";
import { useEvent } from "./api/useEvent";
import { useEventSource } from "./api/useEventSource";
import type { PhotoAlbumPrototype } from "./api/source/pages";
import { useEventSlugRedirect } from "./useEventSlugRedirect";
import { GatheringPhotosLive } from "./GatheringPhotosLive";
import styles from "./GatheringPhotosPage.module.css";

function PhotoSkeleton({ span }: { span?: string }) {
  // Mirror each .pic tile (incl. wide/tall spans) so the grid does not shift on swap.
  return (
    <div
      className={[styles.pic, span && styles[span]].filter(Boolean).join(" ")}
      aria-hidden
    >
      <SkeletonLine width="100%" height="100%" style={{ borderRadius: 8 }} />
    </div>
  );
}

const MEMBER = routes.members;
const CALENDAR = routes.calendar;
const REPORT = routes.report;

/**
 * The hero eyebrow/title/dek. "Open clinic night", "the community café", the two
 * attendee names, and the dek's descriptive sentences are this specific
 * album's own content — in live mode they'd come straight off the album
 * record, so they stay in English. The surrounding labels ("Hosted by",
 * "Photos by") and every count are chrome + real data through `t()`/`fmt`.
 */
function GatheringPhotosHero({ album }: { album: PhotoAlbumPrototype }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <Link to={album.recapPath} className={styles.back}>
          <FiArrowLeft aria-hidden /> {t("gatherings:photos.backToRecap")}
        </Link>
        <div className={styles.eyebrow}>
          <span>
            {t("gatherings:photos.albumLabel", { count: album.totalCount })}
          </span>
          <span className={styles.sep}>·</span>
          <span>{album.eventTitle}</span>
          <span className={styles.sep}>·</span>
          <span>{album.venue}</span>
        </div>
        <h1 className={styles.h1}>
          {album.eventTitle} ·{" "}
          <em>
            {fmt.date(album.eventDate, { day: "numeric", month: "short" })}
          </em>
        </h1>
        <p className={styles.dek}>
          {album.dek} <em>{album.dekEmphasis}</em>
          {album.dekSuffix}
        </p>
        <div className={styles.meta}>
          <span>
            {t("gatherings:photos.hostedBy")} <b>{album.hostMember}</b> &amp;{" "}
            <b>{album.hostOrg}</b>
          </span>
          <span>
            {t("gatherings:photos.photosByLabel")}{" "}
            <Link to={MEMBER}>{album.photographer}</Link>{" "}
            {t("gatherings:photos.plusAttendees", {
              count: album.extraAttendeeCount,
            })}
          </span>
          <span>
            <b>{album.totalCount}</b>{" "}
            {t("gatherings:photos.photosLabel", { count: album.totalCount })} ·{" "}
            <b>{album.consentedCount}</b>{" "}
            {t("gatherings:photos.consentToPublish")}
          </span>
        </div>
      </div>
    </section>
  );
}

function GatheringPhotosControls({
  album,
  chip,
  setChip,
  onDownload,
  onSlideshow,
}: {
  album: PhotoAlbumPrototype;
  chip: number;
  setChip: (index: number) => void;
  onDownload: () => void;
  onSlideshow: () => void;
}) {
  const { t } = useTranslation();
  const chipLabels = [t(album.allChipKey), ...album.chips];
  return (
    <div className={styles.controls}>
      <div className={styles.controlsInner}>
        {chipLabels.map((label, i) => (
          <button
            key={label}
            type="button"
            className={[styles.chip, chip === i && styles.chipActive]
              .filter(Boolean)
              .join(" ")}
            onClick={() => setChip(i)}
          >
            {label}
            {i === 0 && <span> {album.totalCount}</span>}
          </button>
        ))}
        <div className={styles.right}>
          <button type="button" className={styles.action} onClick={onDownload}>
            {t("gatherings:photos.downloadAllCta")}
          </button>
          <button type="button" className={styles.action} onClick={onSlideshow}>
            <FiPlay style={{ verticalAlign: "-2px", marginRight: 4 }} />{" "}
            {t("gatherings:photos.slideshowCta")}
          </button>
        </div>
      </div>
    </div>
  );
}

/** The reusable "how we handle gathering photos" policy block + credits +
 *  footer actions. The policy copy is platform boilerplate (chrome); the
 *  photographer names are content. */
function GatheringPhotosFooter({ album }: { album: PhotoAlbumPrototype }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  return (
    <section className={styles.foot}>
      <div className={styles.footInner}>
        <h3>
          <Translation
            i18nKey="gatherings:photos.policyTitle"
            components={{ em: <em /> }}
          />
        </h3>
        <p>
          <Translation
            i18nKey="gatherings:photos.policyBody1"
            components={{ b: <b /> }}
          />
        </p>
        <p>
          <Translation
            i18nKey="gatherings:photos.policyBody2"
            components={{
              em: <em />,
              // eslint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label -- element template; <Translation> clones it with the link text at render time.
              mailLink: <a href="mailto:hello@queerpulse.com" />,
              privLink: <Link to={routes.privacy} />,
            }}
          />
        </p>

        <h3 style={{ marginTop: 24 }}>
          <Translation
            i18nKey="gatherings:photos.photographersTitle"
            components={{ em: <em /> }}
          />
        </h3>
        <div className={styles.contrib}>
          {album.contributors.map((c) => (
            <Link to={MEMBER} className={styles.pill} key={c.name}>
              <span
                className={styles.pillAv}
                style={{ background: c.background, color: c.color }}
              >
                {c.initials}
              </span>
              <b>{c.name}</b>
              <span className={styles.ct}>
                {c.count}{" "}
                {t("gatherings:photos.photosLabel", { count: c.count })}
              </span>
            </Link>
          ))}
        </div>

        <div className={styles.footActions}>
          <Button variant="primary" to={album.recapPath}>
            <FiArrowLeft aria-hidden /> {t("gatherings:photos.readRecapCta")}
          </Button>
          <Button variant="ghost" to={CALENDAR}>
            {t("gatherings:photos.nextClinicCta", {
              date: fmt.date(album.nextEventDate, {
                day: "numeric",
                month: "short",
              }),
            })}
          </Button>
          <Button variant="ghost" to={REPORT}>
            {t("gatherings:photos.flagCta")}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function GatheringPhotosPage() {
  // All hooks run every render (Rules of Hooks) — the demo-only view state
  // below is simply unused in the live branch.
  const { slug: routeParam } = useParams();
  const source = useEventSource();
  const { data: eventData, isLoading } = useEvent(routeParam);
  // An old link to a renamed event moves to its current slug.
  const isRedirecting = useEventSlugRedirect(eventData?.gathering.slug);
  const [chip, setChip] = useState(0);
  const [viewer, setViewer] = useState<{
    index: number;
    slideshow: boolean;
  } | null>(null);
  const [downloading, setDownloading] = useState(false);
  const album = source.photoAlbumPrototype();

  // Live mode: real photos for this event, gated by the backend to
  // participants. The prototype hero/controls/footer are demo-only chrome, so
  // live renders a minimal header (real event title) + the live mosaic; the
  // upload control is shown to organizers (host or cohost) via the detail's
  // server-decided `viewerIsOrganizer`, which also lets them take any photo
  // down (an uploader can always take their own down, decided per photo).
  // Every photo also carries its own report control, filed under the
  // `event_photo` subject so a moderator can act on ONE image instead of
  // taking the whole gathering down over it. The demo branch below keeps its
  // prototype tiles, which have no ids to report. The prototype album comes
  // from a source that has one (`photoAlbumPrototype`, the demo adapter).
  if (!album) {
    // Held back while an old link moves, so the album never reads the old slug.
    const gathering = isRedirecting ? undefined : eventData?.gathering;
    // Organizer = host or cohost, decided server-side (`EventDetail.isOrganizer`).
    const isOrganizer = Boolean(gathering?.viewerIsOrganizer);
    return (
      <PageShell>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            {gathering && (
              <Link to={gatheringPath(gathering.slug)} className={styles.back}>
                <FiArrowLeft aria-hidden /> {gathering.title}
              </Link>
            )}
            <h1 className={styles.h1}>{gathering?.title ?? ""}</h1>
          </div>
        </section>
        <GatheringPhotosLive
          slug={gathering?.slug ?? ""}
          isOrganizer={isOrganizer}
          gatheringTitle={gathering?.title ?? ""}
        />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <GatheringPhotosHero album={album} />
      <GatheringPhotosControls
        album={album}
        chip={chip}
        setChip={setChip}
        onDownload={() => setDownloading(true)}
        onSlideshow={() => setViewer({ index: 0, slideshow: true })}
      />

      <div className={styles.mosaic}>
        {/* The tiles' skeleton shows while the event read is in flight. */}
        {isLoading
          ? album.pics.map((p, i) => <PhotoSkeleton key={i} span={p.span} />)
          : album.pics.map((p, i) => (
              <FadeIn
                key={i}
                as="button"
                type="button"
                delay={Math.min(i, 8) * 60}
                className={[
                  styles.pic,
                  p.span && styles[p.span],
                  styles[p.tint],
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setViewer({ index: i, slideshow: false })}
              >
                {p.tag && (
                  <span
                    className={[styles.tag, p.tagAccent && styles.tagAccent]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {p.tag}
                  </span>
                )}
                {p.label}
              </FadeIn>
            ))}
      </div>

      <GatheringPhotosFooter album={album} />

      {viewer && (
        <PhotoViewer
          pics={album.pics}
          startIndex={viewer.index}
          slideshow={viewer.slideshow}
          onClose={() => setViewer(null)}
        />
      )}

      {downloading && (
        <DownloadAlbumModal
          photoCount={album.totalCount}
          onClose={() => setDownloading(false)}
        />
      )}
    </PageShell>
  );
}
