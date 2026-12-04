import { useRef, type ReactNode } from "react";
import { AnimatePresence, m, useIsPresent } from "motion/react";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiX } from "react-icons/fi";
import { useMotionPrefs } from "../../app/providers/motionPrefs";
import { routes } from "../../app/routeMap";
import { Button } from "../../shared/components/ui";
import { useNavDrawerFocus } from "../../shared/components/layout/useNavDrawerFocus";
import { useScrollLock } from "../../shared/hooks/useScrollLock";
import { useFormat } from "../../shared/i18n/format";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CinemaShell.module.css";
import type { ShellLink } from "./cinemaShell.data";

/** Seconds for the sheet to drop in; it leaves a little faster. */
const SHEET_ENTER_SECONDS = 0.24;
const SHEET_EXIT_SECONDS = 0.16;
/** The app's front-loaded ease (--ease-out in tokens/effects.css). */
const SHEET_EASE = [0.16, 1, 0.3, 1] as const;

/** Compact menu for the Cinema header: the nav links and calls to action in a
 *  sheet under the pill. It traps focus, closes on Escape, a tap outside or a
 *  link, locks page scroll, and drops in from the pill (opacity and a short
 *  slide, no height change) over a dimmed page. */
export function CinemaShellMobileMenu({
  isOpen,
  menuId,
  navLinks,
  hasShowcasePages,
  onClose,
}: {
  isOpen: boolean;
  menuId: string;
  navLinks: ShellLink[];
  hasShowcasePages: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const fmt = useFormat();
  const panelRef = useRef<HTMLDivElement>(null);
  useScrollLock(isOpen);
  useNavDrawerFocus({ isOpen, panelRef, onClose });

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <MenuLayer key="cinema-menu" onClose={onClose}>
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
              {hasShowcasePages && (
                <Button to={routes.cinemaMembership} onClick={onClose}>
                  {t("cinema:nav.sustainCta", { price: fmt.currency(7) })}
                </Button>
              )}
              <Button variant="ghost-dark" to={routes.feed} onClick={onClose}>
                <FiArrowLeft aria-hidden />{" "}
                {t("cinema:live.shell.nav.backToQueerpulse")}
              </Button>
              <Button variant="ghost-dark" onClick={onClose}>
                <FiX aria-hidden /> {t("nav:closeMenu")}
              </Button>
            </div>
          </div>
        </MenuLayer>
      )}
    </AnimatePresence>
  );
}

/** The dimmed backdrop and the sheet, animated together. While it leaves, the
 *  sheet is `inert`, so a link on its way out can no longer take a tap or
 *  focus. Reduced motion (OS setting or the in-app toggle) swaps instantly. */
function MenuLayer({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  const { reducedMotion } = useMotionPrefs();
  const isPresent = useIsPresent();
  const enter = {
    duration: reducedMotion ? 0 : SHEET_ENTER_SECONDS,
    ease: SHEET_EASE,
  };
  const exit = {
    duration: reducedMotion ? 0 : SHEET_EXIT_SECONDS,
    ease: SHEET_EASE,
  };
  return (
    <>
      <m.div
        role="presentation"
        className={styles.menuScrim}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: enter }}
        exit={{ opacity: 0, transition: exit }}
      />
      <m.div
        className={styles.menuSheet}
        inert={!isPresent}
        initial={{ opacity: 0, y: -10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: enter }}
        exit={{ opacity: 0, y: -6, scale: 0.99, transition: exit }}
      >
        {children}
      </m.div>
    </>
  );
}
