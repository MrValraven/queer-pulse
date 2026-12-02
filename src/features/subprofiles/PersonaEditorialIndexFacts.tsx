import { FiExternalLink } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { PublicSubprofileView } from "./api/subprofiles.adapters";
import { DEFAULT_ACCENT } from "./subprofilePresence.data";
import { SubprofileAvailability } from "./SubprofileAvailability";
import styles from "./PersonaEditorialIndex.module.css";

/** The Featured and Availability rows under a persona's bio, ruled with
 *  hairlines. Renders nothing when the persona has neither. */
export function PersonaEditorialIndexFacts({
  persona,
  featuredHref,
}: {
  persona: PublicSubprofileView;
  /** The featured link already passed through `safeHref`. */
  featuredHref: string | null | undefined;
}) {
  const { t } = useTranslation();
  const hasAvailability = Boolean(persona.availability);
  if (!persona.featured && !hasAvailability) return null;

  return (
    <dl className={styles.facts}>
      {persona.featured && (
        <div className={styles.fact}>
          <dt>{t("subprofiles:alsoAs.featuredEyebrow")}</dt>
          <dd>
            {featuredHref ? (
              <a
                className={styles.factLink}
                href={featuredHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {persona.featured.title}
                <FiExternalLink aria-hidden />
              </a>
            ) : (
              persona.featured.title
            )}
          </dd>
        </div>
      )}
      {hasAvailability && (
        <div className={styles.fact}>
          <dt>{t("subprofiles:directory.refine.availabilityLabel")}</dt>
          <dd>
            <SubprofileAvailability
              value={persona.availability}
              accent={persona.accent ?? DEFAULT_ACCENT}
              kind={persona.kind}
              skinData={persona.skinData}
            />
          </dd>
        </div>
      )}
    </dl>
  );
}
