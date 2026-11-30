import { FiBookOpen } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import type { CommunityKind } from "./api/communities.api";
import { isBookClub } from "./communityKind";
import styles from "./CommunityKindTag.module.css";

interface CommunityKindTagProps {
  kind: CommunityKind | null | undefined;
  className?: string;
}

/** A small "Book club" pill for rich rows (pickers, to-dos, invitations).
 *  A community draws nothing, since that is the default kind. */
export function CommunityKindTag({ kind, className }: CommunityKindTagProps) {
  const { t } = useTranslation();
  if (!isBookClub(kind)) return null;
  return (
    <span className={className ? `${styles.tag} ${className}` : styles.tag}>
      <FiBookOpen aria-hidden="true" />
      {t("communities:kind.bookClub")}
    </span>
  );
}
