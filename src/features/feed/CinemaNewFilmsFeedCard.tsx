import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { useCinemaAccess } from "../cinema/api/useCinemaAccess";
import { relativeTime } from "./api/feed.adapters";
import type { FeedItem } from "./api/feed.api";
import { CINEMA_FEED_SOURCE_ID } from "./api/feedMutes.api";
import { cinemaNewFilmsLayout } from "./cinemaNewFilmsCard";
import { CinemaNewFilmsGroup } from "./CinemaNewFilmsGroup";
import { CinemaNewFilmsSingle } from "./CinemaNewFilmsSingle";
import { FeedCardHead, FeedCardShell } from "./FeedCard";
import { MoreMenu } from "./FeedModeration";
import styles from "./FeedCard.module.css";
import cinemaStyles from "./CinemaNewFilmsFeedCard.module.css";

/**
 * "New on Cinema" card for the feed's `cinema_new_films` items: one film's
 * full card, or one grouped card for a Lisbon day of new films. A group whose
 * visible films dropped to one renders as that film's card.
 *
 * The backend sends these only to members with a Cinema grant; the card checks
 * again and renders nothing without one, so a grant removed mid-session takes
 * the films off screen at once.
 *
 * The menu mutes Cinema as a whole (the nil-uuid source), which hides only
 * these cards: Cinema itself, search and shared links keep working. There is no
 * person to mute or block, so the menu holds that one item.
 */
export function CinemaNewFilmsFeedCard({ item }: { item: FeedItem }) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const { hasAccess } = useCinemaAccess();
  const payload = item.cinemaNewFilms;
  const layout = cinemaNewFilmsLayout(payload);

  const firstFilm = payload?.films[0];

  if (!hasAccess || !payload || layout === null || !firstFilm) return null;

  return (
    <div data-cinema-surface className={cinemaStyles.surface}>
      <FeedCardShell accent="ink">
        <div className={styles.postHeadRow}>
          <FeedCardHead
            label={t("feed:card.eyebrow.cinema")}
            timestamp={relativeTime(item.createdAt, fmt)}
          />
          <MoreMenu
            authorName=""
            slug=""
            muteTarget={{
              sourceKind: "cinema",
              sourceId: CINEMA_FEED_SOURCE_ID,
              name: t("feed:cinema.sourceName"),
            }}
            muteLabels={{
              mute: t("feed:cinema.muteCta"),
              unmute: t("feed:cinema.unmuteCta"),
            }}
          />
        </div>
        {layout === "single" ? (
          <CinemaNewFilmsSingle film={firstFilm} />
        ) : (
          <CinemaNewFilmsGroup payload={payload} />
        )}
      </FeedCardShell>
    </div>
  );
}
