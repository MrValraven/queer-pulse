import { FiArrowRight, FiTrash2 } from "react-icons/fi";
import { IconButton } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { AccessTierBadge } from "../../../communities/CommunityBadges";
import { CommunityCardShell } from "../../../communities/CommunityCardShell";
import cardStyles from "../../../communities/CommunitiesPage.module.css";
import { ModToolsBanRatificationRow } from "../../../communities/ModToolsBanRatificationRow";
import banStyles from "../../../communities/ModToolsBanRatifications.module.css";
import logStyles from "../../../communities/ModToolsGovernanceLog.module.css";
import { ModToolsGovernanceLogRow } from "../../../communities/ModToolsGovernanceLogRow";
import photoStyles from "../../../gatherings/GatheringPhotosPage.module.css";
import { ReportSubjectControl } from "../../../safety/ReportSubjectControl";
import {
  BAN_FALLBACK_DAYS,
  buildSafetyAlbumTiles,
  buildSampleBanHold,
  buildSampleGovernanceLog,
} from "./communitiesSafety.data";
import { buildSampleCommunity } from "./communitiesSample.data";
import { useSampleToday } from "./useSampleToday";
import styles from "./CommunitiesSafetyProofs.module.css";

/** The proof stage is inert, so a decision can never be made from it. */
function ignoreDecision(): undefined {
  return undefined;
}

/**
 * The permanent bar waiting on a second signature, as the Second signature
 * pane of mod tools lists it: the real row, with its buttons in place.
 */
export function SafetyBanProof() {
  const { t } = useTranslation();
  const today = useSampleToday();
  return (
    <ul className={banStyles.list}>
      <ModToolsBanRatificationRow
        hold={buildSampleBanHold(t, today)}
        fallbackDays={BAN_FALLBACK_DAYS}
        isDeciding={false}
        onDecide={ignoreDecision}
        showStaffBadge={false}
      />
    </ul>
  );
}

/** Three entries of the governance log, as the History pane prints them. */
export function SafetyLogProof() {
  const today = useSampleToday();
  return (
    <ul className={logStyles.list}>
      {buildSampleGovernanceLog(today).map((entry) => (
        <ModToolsGovernanceLogRow key={entry.id} entry={entry} />
      ))}
    </ul>
  );
}

/**
 * The collective's card set to private, as one of its own people meets it:
 * the private pill on the cover, and the quiet way in at the foot.
 */
export function SafetyPrivateProof() {
  const { t } = useTranslation();
  return (
    <div className={styles.privateCard}>
      <CommunityCardShell
        {...buildSampleCommunity(t)}
        className={cardStyles.privateCard}
        badge={<AccessTierBadge tier="private" onPhoto />}
        footAction={
          <span
            className={[cardStyles.joinBtn, cardStyles.enterQuietly].join(" ")}
          >
            {t("communities:card.enterQuietly")} <FiArrowRight aria-hidden />
          </span>
        }
      />
    </div>
  );
}

/**
 * Three tiles of an event album with the album's own controls: report on
 * the photos someone else added, take down on the viewer's own.
 */
export function SafetyPhotosProof() {
  const { t } = useTranslation();
  return (
    <ul className={styles.album}>
      {buildSafetyAlbumTiles().map(({ photo, isOwnPhoto }) => (
        <li key={photo.photoId} className={photoStyles.pic}>
          <img
            className={styles.albumPhoto}
            src={photo.src}
            alt=""
            loading="lazy"
            width={320}
            height={320}
          />
          {isOwnPhoto ? (
            <IconButton
              className={photoStyles.removePhoto}
              aria-label={t("gatherings:photos.removeAriaLabel")}
            >
              <FiTrash2 aria-hidden />
            </IconButton>
          ) : (
            <div className={photoStyles.reportPhoto}>
              <ReportSubjectControl
                subjectType="event_photo"
                subjectId={photo.photoId}
                subjectName={t("forCommunities:album.title")}
                label={t("gatherings:photos.reportCta")}
                ariaLabel={t("gatherings:photos.reportAriaLabel")}
              />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
