import type { ReactNode } from "react";
import { FiDownload, FiEye } from "react-icons/fi";
import { Button, Spinner } from "../../../shared/components/ui";
import flyerStyles from "./MarketingFlyers.module.css";
import styles from "./MarketingVideos.module.css";

export interface MarketingDownloadPreview {
  src: string;
  /** The still's intrinsic size; the frame takes its aspect ratio from it. */
  width: number;
  height: number;
  /**
   * A box of another shape to frame the still in, so cards of different
   * shapes line up in a row. The still fits inside it at full size, centred.
   */
  frame?: { width: number; height: number };
  alt: string;
}

/** A file on the site the button saves as it is. */
export interface MarketingFileDownload {
  key: string;
  href: string;
  /** The name the browser saves the file under. */
  fileName: string;
  label: string;
}

/** A file the card builds first (a carousel's ZIP), then saves. */
export interface MarketingBuiltDownload {
  key: string;
  onDownload: () => void;
  /** True while the file is being built; the button shows it is busy. */
  isBusy: boolean;
  label: string;
  /** The label while busy, naming what is being built. */
  busyLabel: string;
}

export type MarketingDownload = MarketingFileDownload | MarketingBuiltDownload;

export interface MarketingDownloadCardProps {
  headingId: string;
  title: string;
  meta: string;
  summary: string;
  preview: MarketingDownloadPreview;
  /**
   * The full-size file View opens in a new tab, or (with `onView`) a viewer
   * the card opens itself, such as a carousel's slides.
   */
  view: { href: string; label: string } | { onView: () => void; label: string };
  /** One button each, in the order the card shows them. */
  downloads: readonly MarketingDownload[];
  /** A short line under the summary, such as a carousel's slide count. */
  note?: ReactNode;
  /** Shown under the buttons, such as why a download failed. */
  footer?: ReactNode;
}

/**
 * One downloadable piece (a flyer, a feed post, a merch print): its preview,
 * what it is, and its files. View opens the full-size file in a new tab; each
 * download button saves one file under a QueerPulse name. The card shares the film
 * card's classes so every kind on the page matches.
 */
export function MarketingDownloadCard({
  headingId,
  title,
  meta,
  summary,
  preview,
  view,
  downloads,
  note,
  footer,
}: MarketingDownloadCardProps) {
  const box = preview.frame ?? preview;
  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <div
        className={
          preview.frame
            ? `${flyerStyles.frame} ${flyerStyles.frameFit}`
            : flyerStyles.frame
        }
        style={{ aspectRatio: `${box.width} / ${box.height}` }}
      >
        <img
          src={preview.src}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.cardBody}>
        <h3 id={headingId} className={styles.cardTitle}>
          {title}
        </h3>
        <p className={styles.cardMeta}>{meta}</p>
        <p className={styles.cardSummary}>{summary}</p>
        {note}
        <div className={styles.cardActions}>
          {"href" in view ? (
            <Button
              variant="ghost"
              size="sm"
              href={view.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiEye aria-hidden />
              {view.label}
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              aria-haspopup="dialog"
              onClick={view.onView}
            >
              <FiEye aria-hidden />
              {view.label}
            </Button>
          )}
          {/* The first file is the one to print, so it alone is solid. */}
          {downloads.map((download, downloadIndex) => (
            <DownloadButton
              key={download.key}
              download={download}
              isPrimary={downloadIndex === 0}
            />
          ))}
        </div>
        {footer}
      </div>
    </article>
  );
}

/**
 * One download button: a link that saves a file on the site, or a button
 * that builds the file first. While it builds, the button stays focusable
 * but inert (aria-disabled), and its icon turns into a spinner beside a
 * label naming the work; the swap fades in.
 */
function DownloadButton({
  download,
  isPrimary,
}: {
  download: MarketingDownload;
  isPrimary: boolean;
}) {
  const variant = isPrimary ? "primary" : "ghost";
  if ("href" in download) {
    return (
      <Button
        variant={variant}
        className={flyerStyles.downloadButton}
        size="sm"
        href={download.href}
        download={download.fileName}
      >
        <FiDownload aria-hidden />
        {download.label}
      </Button>
    );
  }
  const { isBusy } = download;
  return (
    <Button
      variant={variant}
      className={flyerStyles.downloadButton}
      size="sm"
      aria-disabled={isBusy || undefined}
      aria-busy={isBusy || undefined}
      onClick={isBusy ? undefined : download.onDownload}
    >
      <span
        key={isBusy ? "busy" : "idle"}
        className={flyerStyles.downloadLabel}
      >
        {isBusy ? <Spinner /> : <FiDownload aria-hidden />}
        {isBusy ? download.busyLabel : download.label}
      </span>
    </Button>
  );
}
