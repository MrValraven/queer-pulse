import type { ComponentType } from "react";
import { FiArrowRight, FiHeart } from "react-icons/fi";
import { routes } from "../../../../app/routeMap";
import { Button } from "../../../../shared/components/ui/Button";
import { Translation } from "../../../../shared/i18n/Translation";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { AudienceSection } from "../shared/AudienceSection";
import {
  COMMUNITIES_SAFETY_POINTS,
  type CommunitiesSafetyPointId,
} from "./communitiesSafety.data";
import { CommunitiesSafetyPoint } from "./CommunitiesSafetyPoint";
import {
  SafetyBanProof,
  SafetyLogProof,
  SafetyPhotosProof,
  SafetyPrivateProof,
} from "./CommunitiesSafetyProofs";
import styles from "./CommunitiesSafety.module.css";

/** The real surface each point holds in its well. */
const PROOF_BY_POINT: Record<CommunitiesSafetyPointId, ComponentType> = {
  bans: SafetyBanProof,
  log: SafetyLogProof,
  private: SafetyPrivateProof,
  photos: SafetyPhotosProof,
};

/**
 * "Kept in your people's hands": a pledge banner with the code of conduct
 * every community sits under (a public page, so a guest can follow the link
 * too), then the four trust points as equal cards, each with its proof in a
 * well at the foot: the real second-signature row, the governance log, the
 * card of a private community and an album with its report controls.
 */
export function CommunitiesSafety() {
  const { t } = useTranslation();
  return (
    <AudienceSection
      sectionId="safety"
      eyebrow={t("audiences:safety.eyebrow")}
      title={
        <Translation
          i18nKey="forCommunities:safety.title"
          components={{ em: <em /> }}
        />
      }
      lede={t("forCommunities:safety.lede")}
      tone="paper"
    >
      <div className={styles.layout}>
        <div className={styles.pledge}>
          <span className={styles.pledgeIcon}>
            <FiHeart aria-hidden />
          </span>
          <p className={styles.pledgeTitle}>
            <Translation
              i18nKey="forCommunities:safety.pledge.title"
              components={{ em: <em /> }}
            />
          </p>
          <span className={styles.pledgeRule} aria-hidden />
          <div className={styles.pledgeBody}>
            <p className={styles.pledgeText}>
              {t("forCommunities:safety.conduct.body")}
            </p>
            <Button variant="ghost" to={routes.codeOfConduct}>
              {t("forCommunities:safety.conduct.cta")}
              <FiArrowRight aria-hidden />
            </Button>
          </div>
        </div>
        <ul className={styles.trust}>
          {COMMUNITIES_SAFETY_POINTS.map((point) => {
            const Proof = PROOF_BY_POINT[point.pointId];
            return (
              <CommunitiesSafetyPoint key={point.pointId} point={point}>
                <Proof />
              </CommunitiesSafetyPoint>
            );
          })}
        </ul>
      </div>
    </AudienceSection>
  );
}
