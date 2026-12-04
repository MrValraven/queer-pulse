import { FiEdit2, FiShield } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { useCanOpenRoute } from "../../app/authGate";
import { useStaffCapabilities } from "../admin/staffCapabilities/useStaffCapabilities";
import { adminListingEditPath } from "../admin/api/adminListingEdit.api";
import { useDirectorySource } from "./api/useDirectorySource";
import type { DirectoryPlace } from "./directoryPlaces";
import {
  StaffBandChips,
  type ReportableSafeSpaceStatus,
} from "./DirectoryStaffBandChips";
import { useCanSeeDirectoryStaffBand } from "./useCanSeeDirectoryStaffBand";
import { DirectoryVisitorViewToggle } from "./DirectoryVisitorViewToggle";
import styles from "./DirectoryStaffBand.module.css";

/** One band per page, so a fixed id is safe. The landmark is named by its own
 *  visible label, which keeps the accessible name and the copy in sync. */
const LABEL_ID = "directory-staff-band-label";

function reportableSafeSpaceStatus(
  place: DirectoryPlace,
): ReportableSafeSpaceStatus | null {
  const status = place.safeSpaceStatus;
  if (status === undefined || status === "none") return null;
  return status;
}

/**
 * Moderator chrome for a public listing page: the reference a moderation call
 * is keyed by, what the safe-space badge currently says, the two consoles
 * that can act on either, and (for admins on an ownerless listing) a direct
 * link to the listing editor.
 *
 * It is deliberately absent inside the admin moderation drawer. That drawer IS
 * the moderator surface, so a band there would point at the console its reader
 * is already standing in.
 *
 * The band follows the route gate (user decision D8, 2026-12-04): it shows
 * for whoever opens the listing queue or the safe-space console, which is any
 * moderator, an admin, or a `directory_moderator` grant holder. Each control
 * shows when the page it links to opens to the viewer. The demo answers
 * through the role switcher, because the gate reads the simulated role.
 */
export function DirectoryStaffBand({
  place,
  preview,
  onEnterVisitorView,
}: {
  place: DirectoryPlace;
  preview?: boolean;
  /** Switches the page to the visitor's view. The first action in the band. */
  onEnterVisitorView: () => void;
}) {
  if (preview) return null;
  return (
    <StaffBandForModerators
      place={place}
      onEnterVisitorView={onEnterVisitorView}
    />
  );
}

function StaffBandForModerators({
  place,
  onEnterVisitorView,
}: {
  place: DirectoryPlace;
  onEnterVisitorView: () => void;
}) {
  const { t } = useTranslation();
  const { role } = useStaffCapabilities();
  const canOpenRoute = useCanOpenRoute(role);
  const canSeeStaffBand = useCanSeeDirectoryStaffBand();
  const source = useDirectorySource();
  if (!canSeeStaffBand) return null;

  const listingReference = place.ref;
  const safeSpaceStatus = reportableSafeSpaceStatus(place);
  const isBadgeDueForReReview = place.isBadgeDueForReReview === true;
  // The edit route and its PATCH are Admin only, so live the gate closes the
  // page to a moderator and the link stays hidden. The demo source opens the
  // editor to every directory moderator
  // (`capabilities.isListingEditorOpenToModerators`), as it did before. An
  // owned listing is edited by its owner (the PATCH answers 409
  // LISTING_HAS_OWNER), so the link needs an ownerless listing too.
  const isEditableByAdmin =
    Boolean(listingReference) &&
    place.isUnclaimed === true &&
    (source.capabilities.isListingEditorOpenToModerators ||
      canOpenRoute(adminListingEditPath(listingReference ?? "")));
  const canOpenListingQueue = canOpenRoute(routes.adminListings);
  const canOpenSafeSpaceConsole = canOpenRoute(routes.adminSafeSpaces);

  return (
    <section className={styles.band} aria-labelledby={LABEL_ID}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label} id={LABEL_ID}>
            <FiShield className={styles.labelIcon} aria-hidden />
            {t("marketing:directory.detail.staffBand.label")}
          </span>
          <StaffBandChips
            listingReference={listingReference}
            safeSpaceStatus={safeSpaceStatus}
            safeSpaceTier={place.safeSpaceTier ?? null}
            isBadgeDueForReReview={isBadgeDueForReReview}
          />
        </div>

        {/* Its own grid item, so a phone can lift it up beside the label
            while the buttons below keep a full row to themselves. */}
        <span className={styles.toggleSlot}>
          <DirectoryVisitorViewToggle
            tone="dark"
            onEnterVisitorView={onEnterVisitorView}
          />
        </span>

        <div className={styles.actions}>
          {isEditableByAdmin && listingReference && (
            <Button
              variant="ghost-dark"
              size="sm"
              to={adminListingEditPath(listingReference)}
            >
              <FiEdit2 aria-hidden />
              {t("marketing:directory.detail.staffBand.editListing")}
            </Button>
          )}
          {canOpenListingQueue && listingReference && (
            <Button
              variant="ghost-dark"
              size="sm"
              to={`${routes.adminListings}?q=${encodeURIComponent(listingReference)}`}
            >
              {t("marketing:directory.detail.staffBand.openInQueue")}
            </Button>
          )}
          {canOpenSafeSpaceConsole && safeSpaceStatus && (
            <Button variant="ghost-dark" size="sm" to={routes.adminSafeSpaces}>
              {t("marketing:directory.detail.staffBand.safeSpaceReview")}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
