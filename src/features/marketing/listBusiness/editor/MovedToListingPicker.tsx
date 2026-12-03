import { FormField, Select } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import { causeLine } from "../../marketingErrorCopy";
import type { MovedToListingChoice } from "./useMovedToListingChoice";
import styles from "./ListingTrading.module.css";

/** The option meaning "no successor". Listing ids are uuids, so it can never
 *  collide with a real one. */
const NO_LISTING_VALUE = "none";

/**
 * ENG-742: "which of your listings is the new place?", under a moved
 * business's forwarding address. Picking one makes the old page's banner link
 * straight to it. Every option is one the server accepts (the list comes from
 * the same rule the save applies), and "No listing on QueerPulse" clears the
 * link.
 *
 * With no other live listing to offer, the picker gives way to a short line
 * saying so. Nothing here commits: the section sends the choice with the rest
 * of the operating state.
 */
export function MovedToListingPicker({
  choice,
}: {
  choice: MovedToListingChoice;
}) {
  const { t } = useTranslation();
  const { candidates, loadError, shownListingId, setChosenListingId } = choice;

  if (loadError && candidates === undefined) {
    return (
      <p role="alert" className={styles.failure}>
        {t("marketing:listBusiness.trading.movedToListing.loadFailed", {
          cause: causeLine(loadError, t),
        })}
      </p>
    );
  }

  if (candidates !== undefined && candidates.length === 0) {
    return (
      <p className={styles.movedToNote}>
        {t("marketing:listBusiness.trading.movedToListing.empty")}
      </p>
    );
  }

  return (
    <FormField
      className={styles.field}
      label={t("marketing:listBusiness.trading.movedToListing.label")}
      helper={t("marketing:listBusiness.trading.movedToListing.hint")}
    >
      <Select
        loading={candidates === undefined}
        options={[
          {
            value: NO_LISTING_VALUE,
            label: t("marketing:listBusiness.trading.movedToListing.none"),
          },
          ...(candidates ?? []).map((candidate) => ({
            value: candidate.id,
            label: candidate.address
              ? `${candidate.name}, ${candidate.address}`
              : candidate.name,
            keywords: candidate.address ?? undefined,
          })),
        ]}
        value={shownListingId ?? NO_LISTING_VALUE}
        onChange={(value) =>
          setChosenListingId(
            value === null || value === NO_LISTING_VALUE ? null : value,
          )
        }
      />
    </FormField>
  );
}
