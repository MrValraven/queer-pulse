import type { IconType } from "react-icons";
import { Link } from "react-router-dom";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import styles from "./LandingMenu.module.css";

export interface LandingMenuItem {
  id: string;
  label: string;
  icon?: IconType;
  href?: string;
  isExternal?: boolean;
  tone?: "default" | "danger";
  onSelect?: () => void;
}

/** One entry of a `LandingMenu`: a button, an app link or an external link. */
export function LandingMenuItemRow({
  item,
  tabIndex,
  onPicked,
}: {
  item: LandingMenuItem;
  tabIndex: number;
  onPicked: () => void;
}) {
  const { t } = useTranslation();
  const ItemIcon = item.icon;
  const rowProps = {
    role: "menuitem",
    tabIndex,
    className: item.tone === "danger" ? styles.itemDanger : styles.item,
    onClick: onPicked,
  };
  const content = (
    <>
      {ItemIcon && <ItemIcon aria-hidden className={styles.itemIcon} />}
      <span className={styles.itemLabel}>{item.label}</span>
      {item.isExternal && (
        <span className="visuallyHidden">
          {t("admin:landing.quickLinks.opensInNewTab")}
        </span>
      )}
    </>
  );
  if (item.href && item.isExternal) {
    return (
      <a
        {...rowProps}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }
  if (item.href) {
    return (
      <Link {...rowProps} to={item.href}>
        {content}
      </Link>
    );
  }
  return (
    <button {...rowProps} type="button">
      {content}
    </button>
  );
}
