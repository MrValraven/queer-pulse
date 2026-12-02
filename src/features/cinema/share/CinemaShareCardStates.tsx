import type { ReactNode } from "react";
import { FiFilm, FiRefreshCw } from "react-icons/fi";
import { routes } from "../../../app/routeMap";
import { Button } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { cinemaErrorMessageKeyOf } from "../cinemaErrors.data";
import type { CinemaShareCardSurface } from "./cinemaShareCardModel";
import { CINEMA_SHARE_LABEL_KEY } from "./cinemaShareLabel";
import styles from "./CinemaShareCard.module.css";

const SURFACE_CLASS: Record<CinemaShareCardSurface, string> = {
  chat: styles.chat ?? "",
  post: styles.post ?? "",
};

/** The fixed box every card state and the lazy fallback render inside. */
export function CinemaShareCardFrame({
  surface,
  label,
  children,
}: {
  surface: CinemaShareCardSurface;
  /** The group's accessible name; left out when the card is a plain link. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <div
      role={label ? "group" : undefined}
      aria-label={label || undefined}
      className={[styles.frame, SURFACE_CLASS[surface]]
        .filter(Boolean)
        .join(" ")}
      data-cinema-share-frame={surface}
    >
      {children}
    </div>
  );
}

/** The loading shapes: a poster and three lines where the film's sit. */
export function CinemaShareCardPlaceholder({
  children,
}: {
  /** Extra content, e.g. the loading layer's visually hidden status. */
  children?: ReactNode;
}) {
  return (
    <div className={styles.body} aria-busy={children ? true : undefined}>
      <span className={styles.poster} aria-hidden="true" />
      <span className={styles.placeholderLines} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {children}
    </div>
  );
}

/** The link as plain text: for a reader whose film is gone or hidden, and for
 *  the lazy fallback. It carries no film information beyond the address. */
export function CinemaShareCardPlainLink({ url }: { url: string }) {
  return (
    <div className={styles.body}>
      <a className={styles.plainLink} href={url}>
        {url}
      </a>
    </div>
  );
}

/** The card's stand-in when its chunk fails to load or it throws while
 *  rendering. It is drawn without knowing the reader's grant, so its text is
 *  the generic card label from the eager `shared` namespace (no slug, title or
 *  Cinema copy); the link keeps the address the author wrote. */
export function CinemaShareCardUnavailable({ url }: { url: string }) {
  const { t } = useTranslation();
  return (
    <div className={styles.body}>
      <span className={styles.mark} aria-hidden="true">
        <FiFilm />
      </span>
      <a className={styles.plainLink} href={url}>
        {t(CINEMA_SHARE_LABEL_KEY)}
      </a>
    </div>
  );
}

/** What a reader without a Cinema grant sees: no title, poster or credit, and
 *  no slug in the request address. */
export function CinemaShareCardTeaser() {
  const { t } = useTranslation();
  return (
    <div className={styles.body}>
      <span className={styles.mark} aria-hidden="true">
        <FiFilm />
      </span>
      <span className={styles.text}>
        <span className={styles.noticeTitle}>
          {t("cinema:share.teaserTitle")}
        </span>
        <span className={styles.notice}>{t("cinema:share.teaserBody")}</span>
        <Button
          variant="ghost"
          size="sm"
          className={styles.cta}
          to={routes.cinema}
        >
          {t("cinema:share.requestAccessCta")}
        </Button>
      </span>
    </div>
  );
}

/** A failed read: the card's own line, the named cause and a retry. */
export function CinemaShareCardError({
  error,
  isRetrying,
  onRetry,
}: {
  error: unknown;
  isRetrying: boolean;
  onRetry: () => void;
}) {
  const { t } = useTranslation();
  const cause = cinemaErrorMessageKeyOf(error);
  return (
    <div className={styles.body} role="alert">
      <span className={styles.mark} aria-hidden="true">
        <FiFilm />
      </span>
      <span className={styles.text}>
        <span className={styles.noticeTitle}>
          {t("cinema:share.loadFailed")}
        </span>
        <span className={styles.notice}>{t(cause.key, cause.values)}</span>
        <Button
          variant="quiet"
          size="sm"
          className={styles.cta}
          aria-busy={isRetrying || undefined}
          aria-disabled={isRetrying || undefined}
          onClick={() => {
            if (!isRetrying) onRetry();
          }}
        >
          <FiRefreshCw aria-hidden /> {t("cinema:share.retryCta")}
        </Button>
      </span>
    </div>
  );
}
