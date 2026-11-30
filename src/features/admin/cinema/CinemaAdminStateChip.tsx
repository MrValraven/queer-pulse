import { useTranslation } from "../../../shared/i18n/useTranslation";
import { AdminChip, type AdminTone } from "../ui";
import {
  CINEMA_ADMIN_TITLE_STATE_LABEL_KEY,
  CINEMA_ADMIN_TITLE_STATE_TONE,
  type CinemaAdminTitleState,
} from "./cinemaAdmin.model";

const CHIP_TONE_OF_STATE_TONE: Record<
  (typeof CINEMA_ADMIN_TITLE_STATE_TONE)[CinemaAdminTitleState],
  AdminTone
> = {
  on: "jade",
  off: "ghost",
  warn: "amber",
};

/** The one state a film shows in the console: its label and tone. Shared by
 *  the Films tab, the film editor and the collection pickers. */
export function CinemaAdminStateChip({
  state,
}: {
  state: CinemaAdminTitleState;
}) {
  const { t } = useTranslation();
  return (
    <AdminChip
      tone={CHIP_TONE_OF_STATE_TONE[CINEMA_ADMIN_TITLE_STATE_TONE[state]]}
    >
      {t(CINEMA_ADMIN_TITLE_STATE_LABEL_KEY[state])}
    </AdminChip>
  );
}
