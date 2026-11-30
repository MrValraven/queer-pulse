import { useEffect, useState } from "react";
import { navItems } from "./cinemaRights.data";
import { usePrefersReducedMotion } from "../../shared/hooks/usePrefersReducedMotion";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./CinemaRightsPage.module.css";

interface RightsSideNavProps {
  items?: { id: string; labelKey: string }[];
}

export function RightsSideNav({ items = navItems }: RightsSideNavProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const prefersReduced = usePrefersReducedMotion();
  const { t } = useTranslation();

  useEffect(() => {
    const els = items
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
    setActive(id);
  };

  return (
    <nav
      className={styles.sideNav}
      aria-label={t("cinema:rights.sideNav.ariaLabel")}
    >
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`${styles.sideItem} ${
              isActive ? styles.sideItemActive : ""
            }`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => go(item.id)}
          >
            {t(item.labelKey)}
          </button>
        );
      })}
    </nav>
  );
}
