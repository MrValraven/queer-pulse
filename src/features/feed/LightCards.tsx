import { useTranslation } from "../../shared/i18n/useTranslation";
import { useFormat } from "../../shared/i18n/format";
import { routes } from "../../app/routeMap";
import { gatheringRecapPath, DEMO_GATHERING_SLUGS } from "../gatherings/data";
import {
  FeedActionLink,
  FeedActions,
  FeedCardHead,
  FeedCardShell,
  FeedMetaSegments,
} from "./FeedCard";
import styles from "./FeedCard.module.css";
import { DEMO_RECAP, DEMO_SAVED_ARTICLE } from "./lightCards.data";

/**
 * Compact "light" cards for the responsive grid: a saved article and an
 * event recap. Both skip `FeedIdentity` entirely (no avatar to show, and
 * a `null` lead left a dead 46px gap) and go straight from the eyebrow to a
 * simple title/source block, matching the density of the other light cards
 * (member/saved) that pack two-up.
 */
export function SavedArticleCard() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const metaSegments = [
    DEMO_SAVED_ARTICLE.publication,
    t("magazine:format.issueLabel", {
      number: fmt.number(DEMO_SAVED_ARTICLE.issueNumber),
    }),
    t("magazine:format.minRead", { count: DEMO_SAVED_ARTICLE.minutesToRead }),
  ];
  return (
    <FeedCardShell accent="ink">
      <FeedCardHead label={t("feed:card.savedArticle.eyebrow")} />
      <div className={styles.name}>{DEMO_SAVED_ARTICLE.title}</div>
      <div className={styles.meta}>
        <FeedMetaSegments segments={metaSegments} />
      </div>
      <FeedActions
        primary={
          <FeedActionLink to={routes.article}>
            {t("feed:action.continueReading")}
          </FeedActionLink>
        }
      />
    </FeedCardShell>
  );
}

export function RecapCard() {
  const { t } = useTranslation();
  const fmt = useFormat();
  const metaSegments = [
    t("feed:card.recap.attended"),
    fmt.relativeTime(-DEMO_RECAP.attendedDaysAgo, "day"),
    t("feed:card.recap.attendees", { count: DEMO_RECAP.attendeeCount }),
  ];
  return (
    <FeedCardShell accent="ink">
      <FeedCardHead label={t("feed:card.recap.eyebrow")} />
      <div className={styles.name}>{DEMO_RECAP.title}</div>
      <div className={styles.meta}>
        <FeedMetaSegments segments={metaSegments} />
      </div>
      <FeedActions
        primary={
          <FeedActionLink to={gatheringRecapPath(DEMO_GATHERING_SLUGS.recap)}>
            {t("feed:action.readRecap")}
          </FeedActionLink>
        }
      />
    </FeedCardShell>
  );
}
