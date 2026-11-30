import { FiCopy, FiLink, FiX } from "react-icons/fi";
import { useShareLink } from "../../../shared/hooks";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import styles from "./PoemReaderFolioBar.module.css";

export interface PoemReaderFolioActionsProps {
  title: string;
  /** See `PoemReaderModalProps.shareUrl`; null drops "Copy link". */
  shareUrl: string | null;
  /** The text "Copy poem" copies: the active version, with newlines. */
  poemPlainText: string;
  onClose: () => void;
}

/**
 * The bar's three round icon buttons: copy the poem's link, copy the poem,
 * close. Each carries a spoken name and a tooltip, and the copies confirm
 * with the same toasts as the current reader.
 */
export function PoemReaderFolioActions({
  title,
  shareUrl,
  poemPlainText,
  onClose,
}: PoemReaderFolioActionsProps) {
  const { t } = useTranslation();
  const { share: copyShareLink } = useShareLink({
    copied: t("subprofiles:share.copied"),
  });
  const { share: copyPoemText } = useShareLink({
    copied: t("subprofiles:poem.reader.copied"),
  });
  const copyLinkLabel = t("subprofiles:poem.reader.copyLinkAria", { title });
  const copyPoemLabel = t("subprofiles:poem.reader.copy");
  const closeLabel = t("shared:modal.close");

  return (
    <div className={styles.actions}>
      {shareUrl && (
        <button
          type="button"
          className={styles.iconButton}
          onClick={() => void copyShareLink(shareUrl)}
          aria-label={copyLinkLabel}
          title={copyLinkLabel}
        >
          <FiLink aria-hidden />
        </button>
      )}
      <button
        type="button"
        className={styles.iconButton}
        onClick={() => void copyPoemText(poemPlainText)}
        aria-label={copyPoemLabel}
        title={copyPoemLabel}
      >
        <FiCopy aria-hidden />
      </button>
      <button
        type="button"
        className={styles.iconButton}
        onClick={onClose}
        aria-label={closeLabel}
        title={closeLabel}
      >
        <FiX aria-hidden />
      </button>
    </div>
  );
}
