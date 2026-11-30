import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { Button, Collapse } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { GoTogetherHostSettings } from "../goTogether/host/GoTogetherHostSettings";
import type { EventHostDTO } from "./api/events.api";
import { CohostManager } from "./CohostManager";
import { GATHERING_SETTINGS } from "./manageGathering.data";
import styles from "./ManageGatheringPage.module.css";

type SettingId = (typeof GATHERING_SETTINGS)[number]["id"];

interface SettingsTabProps {
  slug: string;
  onCancel: () => void;
  /** Opens the delete confirm (`useDeleteGatheringFlow`, owned by the page).
   *  Left out (a house event), the delete block does not render. */
  onDelete?: () => void;
  /** A delete is in flight, so the button holds still. */
  isDeletePending?: boolean;
  /** The event's real accepted co-hosts — see `CohostManager`. */
  cohosts?: EventHostDTO[];
  /** The two toggles' real current values (`Event.allowWaitlist`/
   *  `showAttendeeCount`) — `undefined` in demo mode, where the tab falls
   *  back to `GATHERING_SETTINGS.on`'s static starting state. */
  allowWaitlist?: boolean;
  showAttendeeCount?: boolean;
  /** Guests RSVP on another site, so the event has no capacity and no
   *  waitlist: the "Allow waitlist" toggle folds away. */
  isExternalRsvp?: boolean;
  /** Persists a toggle change for real (`PATCH /events/:slug`) — a no-op in
   *  demo mode (still called, so this component doesn't need its own
   *  demoMode branch; `ManageGatheringPage` owns that check). */
  onUpdateSettings?: (patch: Partial<Record<SettingId, boolean>>) => void;
}

export function SettingsTab({
  slug,
  onCancel,
  onDelete,
  isDeletePending = false,
  cohosts,
  allowWaitlist,
  showAttendeeCount,
  isExternalRsvp = false,
  onUpdateSettings,
}: SettingsTabProps) {
  const { t } = useTranslation();
  // Live mode always resolves both real fields (the backend defaults every
  // event to `true`, never omits them); demo mode's `gathering` is `null`, so
  // both stay `undefined` and the toggle list falls back to its static mock
  // starting state instead.
  const isLive = allowWaitlist !== undefined || showAttendeeCount !== undefined;
  const [toggles, setToggles] = useState<Record<SettingId, boolean>>(() =>
    isLive
      ? {
          allowWaitlist: allowWaitlist ?? true,
          showAttendeeCount: showAttendeeCount ?? true,
        }
      : (Object.fromEntries(
          GATHERING_SETTINGS.map((setting) => [setting.id, setting.on]),
        ) as Record<SettingId, boolean>),
  );
  const toggle = (id: SettingId) => {
    const next = !toggles[id];
    setToggles((prev) => ({ ...prev, [id]: next }));
    onUpdateSettings?.({ [id]: next });
  };
  return (
    <div>
      <CohostManager slug={slug} cohosts={cohosts} />
      <div className={styles.sectionLabel}>
        {t("gatherings:manage.settings.optionsHeading")}
      </div>
      <div className={styles.toggleList}>
        {GATHERING_SETTINGS.map((setting) => (
          <Collapse
            key={setting.id}
            className={styles.tglItem}
            isOpen={!(setting.id === "allowWaitlist" && isExternalRsvp)}
          >
            <div className={styles.tglRow}>
              <div>
                <div className={styles.tglTitle}>{t(setting.titleKey)}</div>
                <div className={styles.tglDesc}>
                  {t(setting.descriptionKey)}
                </div>
              </div>
              <label className={styles.tglSw}>
                <input
                  type="checkbox"
                  aria-label={t(setting.titleKey)}
                  checked={toggles[setting.id] ?? false}
                  onChange={() => toggle(setting.id)}
                />
                <div className={styles.tglTrack} />
                <div className={styles.tglThumb} />
              </label>
            </div>
          </Collapse>
        ))}
      </div>
      <GoTogetherHostSettings slug={slug} />
      <div className={styles.dangerLabel}>
        {t("gatherings:manage.settings.dangerZoneHeading")}
      </div>
      <div className={styles.dangerZone}>
        <div className={styles.dzLabel}>
          {t("gatherings:manage.settings.cancelLabel")}
        </div>
        <div className={styles.dzText}>
          {t("gatherings:manage.settings.cancelText")}
        </div>
        <Button variant="ghost" className={styles.cancelBtn} onClick={onCancel}>
          {t("gatherings:manage.settings.cancelCta")}
        </Button>
      </div>
      {/* Erasing is its own block below cancel: cancel tells people, delete
          tells nobody, so the text says which one to reach for. A house event
          passes no `onDelete`, so the block is absent for its whole life. */}
      {onDelete && (
        <div className={`${styles.dangerZone} ${styles.dangerZoneFollow}`}>
          <div className={styles.dzLabel}>
            {t("gatherings:manage.settings.deleteLabel")}
          </div>
          <div className={styles.dzText}>
            {t("gatherings:manage.settings.deleteText")}
          </div>
          <Button
            variant="danger"
            onClick={onDelete}
            disabled={isDeletePending}
          >
            <FiTrash2 aria-hidden /> {t("gatherings:manage.settings.deleteCta")}
          </Button>
        </div>
      )}
    </div>
  );
}
