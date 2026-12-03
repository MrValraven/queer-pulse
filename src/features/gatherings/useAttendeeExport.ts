import { useState } from "react";
import { useToast } from "../../shared/components/feedback/useToast";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { downloadBlob } from "../../shared/lib/downloadBlob";
import { useEventSource } from "./api/useEventSource";
import { useEventHostScope } from "./eventHostScope";
import { hostToolErrorMessage } from "./gatheringActionErrors";

/**
 * The Attendees tab's CSV export (PRD-190), read through the events source
 * port. Where the server keeps the roster (`isRosterServerKept`) it downloads
 * the real one. A local roster has nothing real behind it, so it shows a
 * toast and keeps the mock guest list off the host's disk.
 */
export function useAttendeeExport(slug: string) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const source = useEventSource();
  const isRosterServerKept = source.capabilities.isRosterServerKept;
  const { apiTarget } = useEventHostScope();
  const [isExporting, setIsExporting] = useState(false);
  const exportAttendees = async () => {
    if (!isRosterServerKept) {
      showToast(t("gatherings:manage.attendees.exportDemoToast"), "info");
      return;
    }
    setIsExporting(true);
    try {
      const csv = await source.readAttendeesCsv(slug, apiTarget);
      downloadBlob(`${slug}-attendees.csv`, csv, "text/csv;charset=utf-8;");
      showToast(t("gatherings:manage.attendees.exportedToast"), "success");
    } catch (error) {
      showToast(hostToolErrorMessage(error, t), "error");
    } finally {
      setIsExporting(false);
    }
  };
  return { isExporting, exportAttendees };
}
