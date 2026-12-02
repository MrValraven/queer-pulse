import { FiEdit2 } from "react-icons/fi";
import { subprofileEditPath } from "../../app/routeMap";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";

/**
 * Owner "Edit" for one persona in the editorial index. Each row carries its
 * own, outside the row link, so every persona's editor is one Tab stop away;
 * `aria-describedby` points at the persona name so a screen reader hears
 * which persona each "Edit" belongs to.
 */
export function PersonaEditorialIndexEditButton({
  subprofileId,
  describedById,
  size = "md",
}: {
  subprofileId: string;
  describedById: string;
  size?: "sm" | "md";
}) {
  const { t } = useTranslation();
  return (
    <Button
      variant="ghost"
      size={size}
      to={subprofileEditPath(subprofileId)}
      aria-describedby={describedById}
    >
      <FiEdit2 aria-hidden />
      {t("subprofiles:alsoAs.edit")}
    </Button>
  );
}
