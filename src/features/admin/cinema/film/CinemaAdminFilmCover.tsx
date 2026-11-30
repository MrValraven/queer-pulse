import { useState } from "react";
import { Collapse } from "../../../../shared/components/ui";
import { useTranslation } from "../../../../shared/i18n/useTranslation";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { ImageUploadField } from "../../../subprofiles/ImageUploadField";
import { AdminPanel } from "../../ui";
import { cinemaFailureLine } from "../cinemaAdmin.model";
import { useUpdateCinemaAdminTitle } from "../hooks/useCinemaAdminTitleMutations";
import styles from "./CinemaAdminFilmEditor.module.css";

/**
 * The film's cover. A picked poster saves at once as `coverImageUrl` (a
 * `cinema-poster` key); remove sends `null`. While the save runs the field
 * shows the pick, and a refusal names its cause under it.
 */
export function CinemaAdminFilmCover({ title }: { title: AdminCinemaTitle }) {
  const { t } = useTranslation();
  const update = useUpdateCinemaAdminTitle(title.id);
  // The key just picked, shown until the saved film carries its URL.
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const shownValue =
    update.isPending && pendingKey !== null
      ? pendingKey
      : (title.coverImageUrl ?? "");
  const failureLine = cinemaFailureLine(
    t,
    "admin:cinema.cover.saveFailed",
    update.error,
  );

  function saveCover(key: string) {
    const coverImageUrl = key === "" ? null : key;
    setPendingKey(key);
    update.mutate({ coverImageUrl }, { onSettled: () => setPendingKey(null) });
  }

  return (
    <AdminPanel title={t("admin:cinema.cover.heading")}>
      <ImageUploadField
        kind="cinema-poster"
        isPosterAware
        value={shownValue}
        onChange={saveCover}
        addLabel={t("admin:cinema.cover.addCta")}
        changeLabel={t("admin:cinema.cover.changeCta")}
        size={200}
      />
      <Collapse isOpen={failureLine !== null}>
        <p className={styles.fieldError} role="alert">
          {failureLine}
        </p>
      </Collapse>
    </AdminPanel>
  );
}
