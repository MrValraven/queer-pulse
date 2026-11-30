import { Link } from "react-router-dom";
import { ImageSlot } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  STUDIO_RELEASE_TYPE_LABEL_KEY,
  type StudioReleaseCardView,
} from "../studio/api/studio.adapters";
import styles from "./PersonaStudioReleases.module.css";

/** Studio releases as cards above the section's hand-entered items. Each
 *  card opens the release in Studio. */
export function PersonaStudioReleases({
  releases,
  isInteractive = true,
}: {
  releases: StudioReleaseCardView[];
  /** False in the editor preview: cards show and do not navigate away from
   *  unsaved edits. */
  isInteractive?: boolean;
}) {
  const { t } = useTranslation();
  if (releases.length === 0) return null;
  return (
    <ul
      className={styles.grid}
      aria-label={t("subprofiles:studioReleases.label")}
    >
      {releases.map((release) => {
        const body = (
          <>
            <span className={styles.cover}>
              <ImageSlot
                src={release.coverUrl ?? undefined}
                tint={release.tint}
                width="100%"
                height="100%"
                radius={8}
                placeholder=""
              />
            </span>
            <span className={styles.title}>{release.title}</span>
            <span className={styles.meta}>
              {[
                // Studio's own label map covers every release type, the
                // performance formats (edit, lip-sync) and podcasts included.
                t(STUDIO_RELEASE_TYPE_LABEL_KEY[release.type]),
                release.releaseYear,
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </>
        );
        return (
          <li key={release.id}>
            {isInteractive ? (
              <Link to={release.href} className={styles.card}>
                {body}
              </Link>
            ) : (
              <span className={styles.card}>{body}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
