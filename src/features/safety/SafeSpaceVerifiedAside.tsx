import { Button } from "../../shared/components/ui";
import { useClipboard } from "../../shared/hooks";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { type GlanceRow } from "./safeSpaces";
import styles from "./SafeSpaceTrust.module.css";

/**
 * The slice of `VerifiedSpace` this aside reads. The directory detail page's
 * inline trust section (`DirectorySpaceTrust`) has `name` and `address` from
 * its own `DirectoryPlace` and no `glance` facts from the directory's trust
 * DTO, so it builds this minimal shape directly.
 */
export interface VerifiedSpaceAsideData {
  name: string;
  address: string;
  glance: GlanceRow[];
}

/** The right-hand sidebar of a verified safe space: address, at-a-glance
 *  facts (when there are any), and the copy-link share card. */
export function SafeSpaceVerifiedAside({
  space,
}: {
  space: VerifiedSpaceAsideData;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const { copy } = useClipboard();
  const share = () => {
    void copy(window.location.href).then((didCopy) => {
      if (didCopy)
        showToast(t("safety:spaces.detail.linkCopiedToast"), "success");
    });
  };

  return (
    <aside className={styles.side}>
      <div className={styles.sideCard}>
        <h4>{t("safety:spaces.detail.whereTitle")}</h4>
        <div className={styles.addr}>
          <b>{space.name}</b>
          {space.address}
        </div>
      </div>

      {space.glance.length > 0 && (
        <div className={styles.sideCard}>
          <h4>{t("safety:spaces.detail.glanceTitle")}</h4>
          {space.glance.map((g) => (
            <div className={styles.sideRow} key={g.label}>
              <span>{g.label}</span>
              <b className={g.accent ? styles.accentV : undefined}>{g.value}</b>
            </div>
          ))}
        </div>
      )}

      <div className={[styles.sideCard, styles.sharePlum].join(" ")}>
        <h4>{t("safety:spaces.detail.shareTitle")}</h4>
        <p>{t("safety:spaces.detail.shareBody")}</p>
        <Button
          variant="ghost-dark"
          className={styles.sideFull}
          onClick={share}
        >
          {t("safety:spaces.detail.copyLinkCta")}
        </Button>
      </div>
    </aside>
  );
}
