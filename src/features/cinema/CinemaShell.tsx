import { useCallback, useId, useRef, useState, type ReactNode } from "react";
import { FiArrowLeft, FiMenu, FiX } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";
import { routes } from "../../app/routeMap";
import { Button, IconButton } from "../../shared/components/ui";
import { DialogThemeContext } from "../../shared/components/ui/dialogThemeContext";
import { useMediaQuery } from "../../shared/hooks/useMediaQuery";
import { useScrolled } from "../../shared/hooks/useScrolled";
import { mediaMax } from "../../shared/theme/breakpoints";
import { useFormat } from "../../shared/i18n/format";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { useCinemaSource } from "./api/useCinemaSource";
import { CinemaShellMobileMenu } from "./CinemaShellMobileMenu";
import { useCinemaCanvas } from "./useCinemaCanvas";
import styles from "./CinemaShell.module.css";
import {
  DEMO_FOOTER_COLUMNS,
  DEMO_NAV_COMPACT_MAX_PX,
  DEMO_NAV_LINKS,
  LIVE_FOOTER_COLUMNS,
  LIVE_NAV_COMPACT_MAX_PX,
  LIVE_NAV_LINKS,
} from "./cinemaShell.data";

/** Dark co-op cinema frame: floating dark nav + cinema footer. The showcase
 *  keeps the membership and ledger chrome; live carries no money surface.
 *
 *  Cinema is dark in both app themes. `data-theme="dark"` re-declares the dark
 *  token set on this subtree, so shared pieces inside (EmptyState, buttons,
 *  form fields, load errors) read the dark ink and paper on the plum page even
 *  when the app is in light mode.
 *
 *  A read that fails or 404s before the page has anything to show renders
 *  CinemaQueryState straight under `<main>`; `.main` gives that panel the
 *  page's stage (nav clearance, wrap width, a composed height). */
export function CinemaShell({ children }: { children: ReactNode }) {
  const { capabilities } = useCinemaSource();
  const rootRef = useRef<HTMLDivElement>(null);
  useCinemaCanvas(rootRef);

  // Dialogs portal to <body>, outside this dark subtree; the context hands
  // them the same dark theme (see dialogThemeContext).
  return (
    <DialogThemeContext.Provider value="dark">
      <div ref={rootRef} className={styles.root} data-theme="dark">
        <CinemaShellNav hasShowcasePages={capabilities.hasShowcasePages} />
        <main className={styles.main}>{children}</main>
        <CinemaShellFooter hasShowcasePages={capabilities.hasShowcasePages} />
      </div>
    </DialogThemeContext.Provider>
  );
}

function CinemaShellNav({ hasShowcasePages }: { hasShowcasePages: boolean }) {
  const scrolled = useScrolled(8);
  const { t } = useTranslation();
  const fmt = useFormat();
  const navLinks = hasShowcasePages ? DEMO_NAV_LINKS : LIVE_NAV_LINKS;
  const menuId = useId();
  // The links fold into the menu sheet wherever they would crowd the pill,
  // which is wider than the phone cutover (see cinemaShell.data.ts).
  const isCompactNav = useMediaQuery(
    mediaMax(
      hasShowcasePages ? DEMO_NAV_COMPACT_MAX_PX : LIVE_NAV_COMPACT_MAX_PX,
    ),
  );
  const [isMenuToggled, setIsMenuToggled] = useState(false);
  const isMenuOpen = isMenuToggled && isCompactNav;
  const closeMenu = useCallback(() => setIsMenuToggled(false), []);

  // Leaving the compact layout folds the menu away (state adjusted in render).
  if (!isCompactNav && isMenuToggled) setIsMenuToggled(false);

  return (
    <>
      {/* Before the pill in the DOM on purpose: both share the nav layer, so
          the pill paints over the dimmed page while the sheet is open. */}
      <CinemaShellMobileMenu
        isOpen={isMenuOpen}
        menuId={menuId}
        navLinks={navLinks}
        hasShowcasePages={hasShowcasePages}
        onClose={closeMenu}
      />
      <nav
        className={[
          styles.nav,
          hasShowcasePages && styles.navDemo,
          scrolled && styles.scrolled,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* Back link, hairline and brand travel as one group, so the pill's
            space-between still spreads brand, links and actions. */}
        <div className={styles.brandGroup}>
          <Link
            to={routes.feed}
            className={styles.backLink}
            aria-label={t("cinema:live.shell.nav.backToQueerpulse")}
          >
            <FiArrowLeft aria-hidden />
            <span className={styles.backLabel}>
              {t("cinema:live.shell.nav.queerpulse")}
            </span>
          </Link>
          <span className={styles.brandDivider} aria-hidden />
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
        </div>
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
          {hasShowcasePages && (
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
    </>
  );
}

function CinemaShellFooter({
  hasShowcasePages,
}: {
  hasShowcasePages: boolean;
}) {
  const { t } = useTranslation();
  const columns = hasShowcasePages ? DEMO_FOOTER_COLUMNS : LIVE_FOOTER_COLUMNS;
  const taglineKey = hasShowcasePages
    ? "cinema:footer.tagline"
    : "cinema:live.shell.footer.tagline";
  const copyrightKey = hasShowcasePages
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
          {hasShowcasePages && <div>{t("cinema:footer.split")}</div>}
        </div>
      </div>
    </footer>
  );
}
