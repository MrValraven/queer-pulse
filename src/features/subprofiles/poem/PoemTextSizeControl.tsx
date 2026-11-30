import { useTranslation } from "../../../shared/i18n/useTranslation";
import styles from "./PoemTextSizeControl.module.css";

export interface PoemTextSizeControlProps {
  canDecrease: boolean;
  canIncrease: boolean;
  onDecrease: () => void;
  onIncrease: () => void;
}

/** A pair of "A" buttons, small and large, that step the verse size. Each is
 *  a 44px target; the group is named "Text size" for assistive tech. At
 *  either end of the scale a button is marked `aria-disabled` and ignores
 *  clicks, so it keeps focus while a keyboard user is on it. */
export function PoemTextSizeControl({
  canDecrease,
  canIncrease,
  onDecrease,
  onIncrease,
}: PoemTextSizeControlProps) {
  const { t } = useTranslation();
  const decreaseIfAvailable = () => {
    if (canDecrease) onDecrease();
  };
  const increaseIfAvailable = () => {
    if (canIncrease) onIncrease();
  };
  return (
    <div
      role="group"
      aria-label={t("subprofiles:poem.reader.textSize")}
      className={styles.group}
    >
      <button
        type="button"
        className={styles.button}
        onClick={decreaseIfAvailable}
        aria-disabled={!canDecrease}
        aria-label={t("subprofiles:poem.reader.textSmaller")}
      >
        <span aria-hidden className={styles.small}>
          A
        </span>
      </button>
      <button
        type="button"
        className={styles.button}
        onClick={increaseIfAvailable}
        aria-disabled={!canIncrease}
        aria-label={t("subprofiles:poem.reader.textLarger")}
      >
        <span aria-hidden className={styles.large}>
          A
        </span>
      </button>
    </div>
  );
}
