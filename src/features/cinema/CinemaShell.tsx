import { useCallback, useId, useState, type ReactNode } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { routes } from "../../app/routeMap";
import { Button, IconButton } from "../../shared/components/ui";
import { useMediaQuery } from "../../shared/hooks/useMediaQuery";
import { useScrolled } from "../../shared/hooks/useScrolled";
import { useFormat } from "../../shared/i18n/format";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { CinemaShellMobileMenu } from "./CinemaShellMobileMenu";
import styles from "./CinemaShell.module.css";
import {
  DEMO_FOOTER_COLUMNS,
  DEMO_NAV_LINKS,
  LIVE_FOOTER_COLUMNS,
  LIVE_NAV_LINKS,
} from "./cinemaShell.data";

/** Dark co-op cinema frame: floating dark nav + cinema footer. Demo keeps the
 *  membership and ledger chrome; live carries no money surface. */
export function CinemaShell({ children }: { children: ReactNode }) {
  const { demoMode } = useDemoMode();

  return (
    <div className={styles.root}>
      <CinemaShellNav isDemo={demoMode} />
      <main>{children}</main>
      <CinemaShellFooter isDemo={demoMode} />
    </div>
  );
}

function CinemaShellNav({ isDemo }: { isDemo: boolean }) {
  const scrolled = useScrolled(8);
  const { t } = useTranslation();
  const fmt = useFormat();
  const navLinks = isDemo ? DEMO_NAV_LINKS : LIVE_NAV_LINKS;
  const menuId = useId();
  const isPhone = useMediaQuery("(max-width: 860px)");
  const [isMenuToggled, setIsMenuToggled] = useState(false);
  const isMenuOpen = isMenuToggled && isPhone;
  const closeMenu = useCallback(() => setIsMenuToggled(false), []);

  // Leaving the phone layout folds the menu away (state adjusted in render).
  if (!isPhone && isMenuToggled) setIsMenuToggled(false);

  return (
    <>
      <nav
        className={[styles.nav, scrolled && styles.scrolled]
          .filter(Boolean)
          .join(" ")}
      >
        <Link to={routes.cinema} className={styles.brand}>
          <span className={styles.pulseDot} aria-hidden />
          <span>
            <Translation
              i18nKey="shared:brand.wordmark"
              components={{ em: <em /> }}
            />
          </span>
          <span className={styles.brandTag}>{t("cinema:brand.tag")}</span>
        </Link>
        <div className={styles.links}>
          {navLinks.map((item) => (
            <NavLink
              key={item.labelKey}
              end={item.to === routes.cinema}
              to={item.to}
              className={({ isActive }) =>
                [styles.link, isActive && styles.linkActive]
                  .filter(Boolean)
                  .join(" ")
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </div>
        <div className={styles.right}>
          <Button variant="ghost-dark" to={routes.cinemaSubmit}>
            {t("cinema:nav.submitCta")}
          </Button>
          {isDemo && (
            <Button to={routes.cinemaMembership}>
              {t("cinema:nav.sustainCta", { price: fmt.currency(7) })}
            </Button>
          )}
        </div>
        <div className={styles.menuToggle}>
          <IconButton
            tone="dark"
            aria-label={isMenuOpen ? t("nav:closeMenu") : t("nav:openMenu")}
            aria-expanded={isMenuOpen}
            aria-controls={menuId}
            onClick={() => setIsMenuToggled((isOpen) => !isOpen)}
          >
            {isMenuOpen ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
          </IconButton>
        </div>
      </nav>
      <CinemaShellMobileMenu
        isOpen={isMenuOpen}
        menuId={menuId}
        navLinks={navLinks}
        isDemo={isDemo}
        onClose={closeMenu}
      />
    </>
  );
}

function CinemaShellFooter({ isDemo }: { isDemo: boolean }) {
  const { t } = useTranslation();
  const columns = isDemo ? DEMO_FOOTER_COLUMNS : LIVE_FOOTER_COLUMNS;
  const taglineKey = isDemo
    ? "cinema:footer.tagline"
    : "cinema:live.shell.footer.tagline";
  const copyrightKey = isDemo
    ? "cinema:footer.copyright"
    : "cinema:live.shell.footer.copyright";

  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.footGrid}>
          <div className={styles.footBrand}>
            <Link to={routes.homepage} className={styles.brand}>
              <span className={styles.pulseDot} aria-hidden />
              <span>
                <Translation
                  i18nKey="shared:brand.wordmark"
                  components={{ em: <em /> }}
                />
              </span>
            </Link>
            <p>{t(taglineKey)}</p>
          </div>
          <div className={styles.footCols}>
            {columns.map((column) => (
              <div key={column.headingKey} className={styles.footCol}>
                <h4>{t(column.headingKey)}</h4>
                {column.links.map((link) => (
                  <Link key={link.labelKey} to={link.to}>
                    {t(link.labelKey)}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.footBase}>
          <div>{t(copyrightKey, { year: new Date().getFullYear() })}</div>
          {isDemo && <div>{t("cinema:footer.split")}</div>}
        </div>
      </div>
    </footer>
  );
}
