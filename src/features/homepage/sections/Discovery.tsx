import { useTranslation } from "../../../shared/i18n/useTranslation";
import { readDemoMemberOverride } from "../api/demoLandingOverrides";
import { spotlightViews } from "./Discovery.data";
import { FacesMosaic } from "./FacesMosaic";
import { portraitSrc } from "./portraitSrc";
import type { SpotlightView } from "./spotlightView";
import styles from "./Discovery.module.css";

/** A fixture member with the homepage overrides the `/admin/landing` demo
 *  editor saved for them. A member with no override keeps their view as is. */
function withDemoOverride(view: SpotlightView): SpotlightView {
  const override = readDemoMemberOverride(view.key);
  if (!override) return view;
  return {
    ...view,
    role: override.subtitle ?? view.role,
    photoUrl: portraitSrc(override.photoUrl ?? undefined) ?? view.photoUrl,
    photoFraming: override.photoFraming,
  };
}

/** Demo-mode "faces of queer Lisbon": the fixture members in the mosaic. */
export function Discovery() {
  const { t } = useTranslation();
  if (spotlightViews.length === 0) return null;

  return (
    <section className={styles.discovery} id="discovery">
      <FacesMosaic
        views={spotlightViews.map(withDemoOverride)}
        eyebrow={t("homepage:discovery.eyebrow", { count: 520 })}
      />
    </section>
  );
}
