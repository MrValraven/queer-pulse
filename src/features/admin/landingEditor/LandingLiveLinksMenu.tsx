import { FiExternalLink } from "react-icons/fi";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { ADMIN_LANDING_QUICK_LINKS } from "../adminLandingQuickLinks.data";
import { LandingMenu, type LandingMenuItem } from "./LandingMenu";

/** "View live pages": the public landing pages, each opening in a new tab. */
export function LandingLiveLinksMenu() {
  const { t } = useTranslation();
  const items: LandingMenuItem[] = ADMIN_LANDING_QUICK_LINKS.map((link) => ({
    id: link.id,
    label: t(link.labelKey),
    href: link.href,
    isExternal: true,
  }));
  return (
    <LandingMenu
      triggerLabel={t("admin:landing.liveLinks.trigger")}
      triggerIcon={FiExternalLink}
      items={items}
    />
  );
}
