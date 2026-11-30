import { AnimatePresence } from "motion/react";
import { ReportListingModal } from "../../../economy/ReportListingModal";

/** "Report film": the shared report modal about one Cinema film or short,
 *  filed as subject type `cinema_title` under the title's uuid. Copyright is
 *  filed as an ordinary report, since only Studio has a claim form. */
export function FilmReportDialog({
  isOpen,
  titleId,
  filmTitle,
  onClose,
}: {
  isOpen: boolean;
  titleId: string;
  filmTitle: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <ReportListingModal
          key="report-film"
          subjectType="cinema_title"
          subjectId={titleId}
          subjectName={filmTitle}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
