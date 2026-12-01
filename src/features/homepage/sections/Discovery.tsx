import { useTranslation } from "../../../shared/i18n/useTranslation";
import { spotlightViews } from "./Discovery.data";
import { FacesMosaic } from "./FacesMosaic";
import styles from "./Discovery.module.css";

/** Demo-mode "faces of queer Lisbon": the fixture members in the mosaic. */
export function Discovery() {
  const { t } = useTranslation();
  if (spotlightViews.length === 0) return null;

  return (
    <section className={styles.discovery} id="discovery">
      <FacesMosaic
        views={spotlightViews}
        eyebrow={t("homepage:discovery.eyebrow", { count: 520 })}
      />
    </section>
  );
}
