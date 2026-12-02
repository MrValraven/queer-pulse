import { useTranslation } from "../../shared/i18n/useTranslation";
import { Translation } from "../../shared/i18n/Translation";
import { MutualVouchersChip } from "./MutualVouchersChip";
import styles from "./ProfilePage.module.css";

/**
 * The hero vouch row when there are no faces to draw: the true vouch count,
 * or the empty-state line when nobody has vouched. Extracted from
 * `HeroVouchRow` so that component stays under the line cap.
 *
 * Three callers land here: a roster still loading, a roster the member hid
 * (`isNamesHiddenLineShown`), and a viewer held to the member's limited card
 * (SEC-138), who reads the count and never the names. The "members you know
 * vouched" chip is a count the limited card carries by design, so it shows
 * here too; the backend sends `null` for it whenever the roster is hidden.
 */
export function HeroVouchCountRow({
  rowClassName,
  vouchCount,
  isSelf,
  firstName,
  isNamesHiddenLineShown,
  mutualVoucherCount,
}: {
  rowClassName: string | undefined;
  vouchCount: number;
  isSelf: boolean;
  firstName: string;
  isNamesHiddenLineShown: boolean;
  mutualVoucherCount: number;
}) {
  const { t } = useTranslation();
  // Whether that means "nobody has vouched" is decided by the count, and the
  // emptiness of the roster plays no part: a hidden roster arrives empty with
  // a real number attached, and asking for a vouch there would be soliciting
  // on a falsehood the trust row directly below contradicts.
  return (
    <div className={rowClassName}>
      <div className={styles.vouchText}>
        {vouchCount > 0 ? (
          <>
            <Translation
              i18nKey="members:hero.vouch.countOnly"
              components={{ b: <b /> }}
              values={{ count: vouchCount }}
            />
            {isNamesHiddenLineShown && (
              <>
                <br />
                {t("members:hero.vouch.namesHidden")}
              </>
            )}
          </>
        ) : isSelf ? (
          t("members:hero.vouch.emptySelf")
        ) : (
          t("members:hero.vouch.emptyOther", { first: firstName })
        )}
        {mutualVoucherCount > 0 && (
          <div className={styles.hereFor}>
            <MutualVouchersChip count={mutualVoucherCount} />
          </div>
        )}
      </div>
    </div>
  );
}
