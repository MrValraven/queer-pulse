import { useContext } from "react";
import type { IconType } from "react-icons";
import {
  FiClock,
  FiGlobe,
  FiMail,
  FiMessageCircle,
  FiPhone,
  FiStar,
} from "react-icons/fi";
import { ThemeContext } from "../../../../app/providers/themeContext";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { BusinessScatterId } from "./businessesLanding.data";
import {
  SAMPLE_AVATAR_URLS,
  SAMPLE_BUSINESS_NAME,
  SAMPLE_MAP_STILL_SIZE,
  SAMPLE_MAP_STILLS,
  SAMPLE_SOCIAL_TILE_PHOTOS,
} from "./businessesSample.data";
import styles from "./ScatterVignettes.module.css";

/**
 * The small drawings at the top of each "where it all lives today" card: a
 * social profile with stock photos, a still of the real listing map, message
 * alerts and review scores, drawn with tokens and Feather icons, every
 * platform left unnamed. Purely decorative: the well is hidden from assistive
 * tech and the card's own title and note carry the meaning.
 */
export function ScatterVignette({
  vignetteId,
}: {
  vignetteId: BusinessScatterId;
}) {
  return (
    <div className={styles.well} data-vignette={vignetteId} aria-hidden>
      {vignetteId === "social" && <SocialVignette />}
      {vignetteId === "pin" && <PinVignette />}
      {vignetteId === "messages" && <MessagesVignette />}
      {vignetteId === "reviews" && <ReviewsVignette />}
    </div>
  );
}

/** A profile header with the café's photo, then a row of three photo posts. */
function SocialVignette() {
  const { t } = useTranslation();
  return (
    <div className={styles.profile}>
      <div className={styles.profileHead}>
        <img
          className={styles.profilePhoto}
          src={SAMPLE_AVATAR_URLS.cafe}
          alt=""
        />
        <div className={styles.profileText}>
          <span className={styles.profileName}>{SAMPLE_BUSINESS_NAME}</span>
          <span className={styles.bar} data-width="short" />
        </div>
      </div>
      <div className={styles.tiles}>
        {SAMPLE_SOCIAL_TILE_PHOTOS.map(({ tileId, photoUrl }) => (
          <span key={tileId} className={styles.tile}>
            <img
              className={styles.tilePhoto}
              src={photoUrl}
              alt=""
              loading="lazy"
              decoding="async"
            />
            {tileId === "interior" && (
              <span className={styles.tileChip}>
                <FiClock />
                {t("forBusinesses:scatter.vignette.hoursInBio")}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/** A still of the real listing map in the theme on screen, its own pin in
 *  view, and a note that the hours may be out of date above a phone line
 *  that has been struck through. */
function PinVignette() {
  const { t } = useTranslation();
  const isDarkTheme = useContext(ThemeContext)?.theme === "dark";
  return (
    <div className={styles.map}>
      <img
        className={styles.mapStill}
        src={isDarkTheme ? SAMPLE_MAP_STILLS.dark : SAMPLE_MAP_STILLS.light}
        alt=""
        width={SAMPLE_MAP_STILL_SIZE.width}
        height={SAMPLE_MAP_STILL_SIZE.height}
        loading="lazy"
        decoding="async"
      />
      <div className={styles.mapNote}>
        <span className={styles.mapNoteTitle}>
          <FiClock className={styles.mapNoteIcon} />
          {t("forBusinesses:scatter.vignette.hoursChanged")}
        </span>
        <span className={styles.oldPhone}>
          <FiPhone />
          <span className={styles.struckBar} />
        </span>
      </div>
    </div>
  );
}

interface MessageAlert {
  alertId: string;
  Icon: IconType;
  tone: "accent" | "jade" | "plum";
  unreadCount: number;
}

const MESSAGE_ALERTS: readonly MessageAlert[] = [
  { alertId: "chat", Icon: FiMessageCircle, tone: "accent", unreadCount: 3 },
  { alertId: "mail", Icon: FiMail, tone: "jade", unreadCount: 1 },
  { alertId: "call", Icon: FiPhone, tone: "plum", unreadCount: 2 },
];

/** Three alerts from three different apps, each with its own unread count. */
function MessagesVignette() {
  return (
    <ul className={styles.alerts}>
      {MESSAGE_ALERTS.map(({ alertId, Icon, tone, unreadCount }) => (
        <li key={alertId} className={styles.alert}>
          <span className={styles.alertIcon} data-tone={tone}>
            <Icon />
          </span>
          <span className={styles.alertText}>
            <span className={styles.bar} data-width="short" />
            <span className={styles.bar} data-width="long" data-faint="true" />
          </span>
          <span className={styles.unread}>{unreadCount}</span>
        </li>
      ))}
    </ul>
  );
}

interface SiteScore {
  siteId: string;
  score: number;
  hasReply: boolean;
}

const SITE_SCORES: readonly SiteScore[] = [
  { siteId: "first", score: 4.8, hasReply: false },
  { siteId: "second", score: 4.1, hasReply: true },
  { siteId: "third", score: 3.9, hasReply: false },
];

const STAR_COUNT = 5;

/** Three review sites, three different scores, two still waiting on a reply. */
function ReviewsVignette() {
  const { t, language } = useTranslation();
  const scoreFormat = new Intl.NumberFormat(language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return (
    <ul className={styles.scores}>
      {SITE_SCORES.map(({ siteId, score, hasReply }) => {
        const filledStars = Math.round(score);
        return (
          <li key={siteId} className={styles.scoreRow}>
            <span className={styles.siteIcon}>
              <FiGlobe />
            </span>
            <span className={styles.stars}>
              {Array.from({ length: STAR_COUNT }, (_, starIndex) => (
                <FiStar
                  key={starIndex}
                  className={styles.star}
                  data-filled={starIndex < filledStars}
                />
              ))}
            </span>
            <span className={styles.scoreValue}>
              {scoreFormat.format(score)}
            </span>
            {hasReply ? (
              <span
                className={styles.bar}
                data-width="reply"
                data-faint="true"
              />
            ) : (
              <span className={styles.noReply}>
                {t("forBusinesses:scatter.vignette.noReply")}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
