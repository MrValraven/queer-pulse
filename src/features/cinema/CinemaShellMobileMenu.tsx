import { useRef } from "react";
import { NavLink } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { routes } from "../../app/routeMap";
import { Button, Collapse } from "../../shared/components/ui";
import { useNavDrawerFocus } from "../../shared/components/layout/useNavDrawerFocus";
import { useScrollLock } from "../../shared/hooks/useScrollLock";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CinemaShell.module.css";
import type { ShellLink } from "./cinemaShell.data";

/** Phone menu for the Cinema header: the nav links and calls to action in a
 *  sheet under the pill. It traps focus, closes on Escape, a tap outside or a
 *  link, locks page scroll and folds with the shared Collapse. */
export function CinemaShellMobileMenu({
  isOpen,
  menuId,
  navLinks,
  isDemo,
  onClose,
}: {
  isOpen: boolean;
  menuId: string;
  navLinks: ShellLink[];
  isDemo: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(isOpen);
  useNavDrawerFocus({ isOpen, panelRef, onClose });

  return (
    <>
      {isOpen && (
        <div
          role="presentation"
          className={styles.menuScrim}
          onClick={onClose}
        />
      )}
      <Collapse isOpen={isOpen} className={styles.menuSheet}>
        <div
          id={menuId}
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={t("nav:menu")}
          className={styles.menuPanel}
        >
          <ul className={styles.menuList}>
            {navLinks.map((item) => (
              <li key={item.labelKey}>
                <NavLink
                  end={item.to === routes.cinema}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [styles.menuLink, isActive && styles.menuLinkActive]
                      .filter(Boolean)
                      .join(" ")
                  }
                >
                  {t(item.labelKey)}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className={styles.menuActions}>
            <Button
              variant="ghost-dark"
              to={routes.cinemaSubmit}
              onClick={onClose}
            >
              {t("cinema:nav.submitCta")}
            </Button>
            {isDemo && (
              <Button to={routes.cinemaMembership} onClick={onClose}>
                {t("cinema:nav.sustainCta", { price: fmt.currency(7) })}
              </Button>
            )}
            <Button variant="ghost-dark" onClick={onClose}>
              <FiX aria-hidden /> {t("nav:closeMenu")}
            </Button>
          </div>
        </div>
      </Collapse>
    </>
  );
}
