import { Link } from "react-router-dom";
import { FiCalendar } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { communityPath } from "../../app/routeMap";
import type { CommunityEvent } from "./community.model";
import type { CommunityRole } from "./membership.types";
import styles from "./CommunitiesHomePage.module.css";

export interface MyCommunity {
  slug: string;
  name: string;
  count: string;
  role: CommunityRole;
  /** The community's own mark, where the source carries one (the demo
   *  directory does; `GET /me/communities` does not, so live draws initials). */
  avatarImageUrl?: string | null;
}
/** A dated gathering from the demo mock registry. */
export interface UpcomingItem {
  event: CommunityEvent;
  name: string;
  slug: string;
}
/**
 * The live shape: how many gatherings are still ahead in one community.
 *
 * `GET /me/communities/digest` counts them without naming them, and no
 * endpoint answers "the gatherings across all my communities" in one call, so
 * the live card says how many and links into the community, with no invented
 * titles or dates. Listing them properly would mean a request per
 * community, which is the fan-out the digest exists to replace.
 */
export interface UpcomingCountItem {
  slug: string;
  name: string;
  count: number;
}

/**
 * The rail below the `/communities` directory, for a viewer with memberships:
 * what's coming up. The communities you belong to are the "Your communities"
 * band's quick links and the directory's cards, and communities worth a look
 * are the directory's own "Suggested for you" band.
 *
 * The card hides itself when empty, with no empty state of its own. That is
 * honest: an empty `upcoming` means no gathering is scheduled in any of your
 * communities, which is not news worth a panel.
 */
export function CommunitiesHomeSidebar({
  upcoming,
  upcomingCounts,
}: {
  upcoming: UpcomingItem[];
  upcomingCounts: UpcomingCountItem[];
}) {
  const { t } = useTranslation();
  return (
    <aside
      className={styles.sidebar}
      aria-label={t("communities:hub.sidebar.ariaLabel")}
    >
      {(upcoming.length > 0 || upcomingCounts.length > 0) && (
        <div className={styles.sbCard}>
          <div className={styles.sbLbl}>
            {t("communities:hub.sidebar.upcoming")}
          </div>
          {upcoming.map(({ event, name, slug }) => (
            <Link
              key={event.id}
              to={communityPath(slug)}
              className={styles.upRow}
            >
              <div className={styles.upDate}>
                <div className={styles.upDd}>{event.dd}</div>
                <div className={styles.upMm}>{event.mm}</div>
              </div>
              <div className={styles.sbRowMain}>
                <div className={styles.sbName}>{event.title}</div>
                <div className={styles.sbMeta}>{name}</div>
              </div>
            </Link>
          ))}
          {upcomingCounts.map(({ slug, name, count }) => (
            <Link key={slug} to={communityPath(slug)} className={styles.sbRow}>
              <div className={[styles.sbIc, styles.sbIcUpcoming].join(" ")}>
                <FiCalendar aria-hidden />
              </div>
              <div className={styles.sbRowMain}>
                <div className={styles.sbName}>{name}</div>
                <div className={styles.sbMeta}>
                  {t("communities:hub.sidebar.upcomingCount", { count })}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </aside>
  );
}
