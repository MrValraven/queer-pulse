import { Link } from "react-router-dom";
import { FiKey, FiMail } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { FilterPageHeader } from "../../shared/components/filterPage";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { COMMUNITY_INVITATIONS_PATH } from "./communityInvitations.path";
import { useMyCommunityInvites } from "./api/useCommunityInvites";
import { useMyCommunityOwnershipOffers } from "./api/useCommunityOwnershipOffers";
import styles from "./CommunitiesHubHeader.module.css";

/**
 * Header for the `/communities` page, on the shared filter-page header the
 * members directory uses: eyebrow, the page's single h1 and its lead, the
 * waiting-on-you links in the note line, and "Start a community" in the
 * actions row.
 */
export function CommunitiesHubHeader() {
  const { t } = useTranslation();
  const { invites } = useMyCommunityInvites();
  const hasInvites = invites.length > 0;
  // PRD-514: open ownership offers live on the same shelf, so they get their
  // own way in beside the invitations link.
  const { offers } = useMyCommunityOwnershipOffers();
  const hasOffers = offers.length > 0;

  return (
    <FilterPageHeader
      eyebrow={t("communities:hubShell.eyebrow")}
      title={
        <>
          {t("communities:hubShell.title")}{" "}
          <em>{t("communities:hubShell.titleEm")}</em>
        </>
      }
      lead={t("communities:hubShell.subtitle")}
      note={
        hasInvites || hasOffers ? (
          <span className={styles.hubLinks}>
            {hasOffers && <HubOwnershipOffersLink count={offers.length} />}
            {hasInvites && <HubInvitationsLink count={invites.length} />}
          </span>
        ) : undefined
      }
      actions={
        <Button
          variant="primary"
          to={routes.startCommunity}
          className={styles.startCta}
        >
          {t("communities:hub.startCta")}
        </Button>
      }
    />
  );
}

/**
 * The way into the invitations shelf (PRD-140), and the only one there is.
 *
 * An invitation to a `private` community exists NOWHERE else a member can
 * reach: the community 404s anyone off its roster, so it never appears in
 * Discover, in search, or on any card. Before the shelf, the invitation lived
 * only in a bell row that scrolls away. This link is what makes it findable
 * again the next day.
 *
 * The header renders it only when something is waiting, so it never sits on
 * the page as a dead affordance.
 */
function HubInvitationsLink({ count }: { count: number }) {
  const { t } = useTranslation();
  return (
    <Link to={COMMUNITY_INVITATIONS_PATH} className={styles.invitesLink}>
      <FiMail aria-hidden />
      {t("communities:hub.invitesLink", { count })}
    </Link>
  );
}

/** The way into the open ownership offers (PRD-514), which share the
 *  invitations shelf. Shown only while one is waiting. */
function HubOwnershipOffersLink({ count }: { count: number }) {
  const { t } = useTranslation();
  return (
    <Link to={COMMUNITY_INVITATIONS_PATH} className={styles.invitesLink}>
      <FiKey aria-hidden />
      {t("communities:hub.ownershipOffersLink", { count })}
    </Link>
  );
}
