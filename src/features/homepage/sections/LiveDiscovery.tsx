import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useLandingFeaturesPublic } from "../api/useLandingFeatures";
import { FacesMosaic } from "./FacesMosaic";
import { memberFeatureToSpotlightView } from "./spotlightView";
import styles from "./LiveSections.module.css";

/**
 * Live-mode counterpart to `Discovery`: the members an admin has chosen to
 * feature on `/landing/features`, shown in the same mosaic the demo uses: the
 * featured member's portrait beside who they are and their own words, and a
 * portrait tile for everyone curated. Renders nothing when nobody is curated
 * yet: an empty section beats inventing members for production visitors.
 *
 * The public feed carries name/tagline/avatar/quote plus the member's own
 * profile tags, so the neighbourhood and voucher bits stay hidden here (see
 * `SpotlightView`); the tagline stands in for the role line, and the verified
 * mark reflects that every featured member is a vouched member.
 */
export function LiveDiscovery() {
  const { t } = useTranslation();
  const { members, isLoading, isError } = useLandingFeaturesPublic();

  // A failed fetch renders nothing, like an empty slice does. This is the
  // marketing homepage: a visitor has no stake in this teaser row and cannot
  // act on a failure here, and an alert panel between the curated plum and
  // cream sections would cost more than the row is worth. The flag is read
  // explicitly so the choice is a decision rather than an accident.
  if (isLoading || isError || members.length === 0) return null;

  return (
    <section
      className={`${styles.section} ${styles.sectionTightTopOnPhone}`}
      id="discovery"
    >
      <FacesMosaic
        views={members.map(memberFeatureToSpotlightView)}
        eyebrow={t("homepage:liveDiscovery.eyebrow")}
      />
    </section>
  );
}
