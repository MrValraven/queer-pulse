import { useMemo } from "react";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { DirectoryAffirmingBaseline } from "../../DirectoryAffirmingBaseline";
import { DirectoryReviewCard } from "../../DirectoryReviewCard";
import { ListingClaimCard } from "../../listBusiness/claims/ListingClaimCard";
import { AudienceSection } from "../shared/AudienceSection";
import { ShowcaseFrame } from "../shared/ShowcaseFrame";
import { BusinessesSafetyPoint } from "./BusinessesSafetyPoint";
import { buildSampleClaim } from "./businessesClaim.data";
import { BUSINESS_SAFETY_POINTS } from "./businessesLanding.data";
import { buildSampleBusiness } from "./businessesSample.data";
import styles from "./BusinessesSafety.module.css";

/**
 * "Safe by design": the affirming baseline exactly as every listing page
 * states it (rendered once on this page, since it carries a fixed id), laid
 * out as a wide banner, then the two trust points as two equal cards, each
 * with its proof in a well at the foot: the real claim card a business
 * follows after claiming its listing, and the review with the owner's reply.
 * The pledge is the real text, so it hangs in an inert, labelled figure
 * without frame furniture.
 */
export function BusinessesSafety() {
  const { t } = useTranslation();
  const place = useMemo(() => buildSampleBusiness(t, "place", new Date()), [t]);
  const claim = useMemo(() => buildSampleClaim(place, new Date()), [place]);
  const review = place.reviews[0];
  const [claimsPoint, repliesPoint] = BUSINESS_SAFETY_POINTS;

  return (
    <AudienceSection
      sectionId="safe-by-design"
      eyebrow={t("audiences:safety.eyebrow")}
      title={
        <Translation
          i18nKey="forBusinesses:safety.title"
          components={{ em: <em /> }}
        />
      }
      lede={t("forBusinesses:safety.lede")}
      tone="paper"
    >
      <div className={styles.layout}>
        <figure
          aria-label={t("forBusinesses:safety.frame")}
          className={styles.pledge}
        >
          <div className={styles.baselineStage} inert>
            <DirectoryAffirmingBaseline />
          </div>
        </figure>
        <ul className={styles.trust}>
          {claimsPoint && (
            <BusinessesSafetyPoint point={claimsPoint}>
              <ShowcaseFrame
                label={t("forBusinesses:safety.claimFrame")}
                className={styles.proofFrame}
              >
                <div className={styles.proofStage}>
                  <ListingClaimCard claim={claim} />
                </div>
              </ShowcaseFrame>
            </BusinessesSafetyPoint>
          )}
          {repliesPoint && review && (
            <BusinessesSafetyPoint point={repliesPoint}>
              <ShowcaseFrame
                label={t("forBusinesses:hero.frame.review")}
                className={styles.proofFrame}
              >
                <div className={styles.proofStage}>
                  <DirectoryReviewCard
                    review={review}
                    slug={place.slug}
                    placeName={place.name}
                    preview
                  />
                </div>
              </ShowcaseFrame>
            </BusinessesSafetyPoint>
          )}
        </ul>
      </div>
    </AudienceSection>
  );
}
