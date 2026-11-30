import { Collapse } from "../../shared/components/ui";
import { ConfirmDeleteModal } from "../forum/ConfirmDeleteModal";
import { ReportReplyModal } from "../forum/ReportReplyModal";
import type { Thread as ThreadData } from "./communityDetails";
import { CommunityThreadHead } from "./CommunityThreadHead";
import { CommunityThreadRail } from "./CommunityThreadRail";
import { CommunityThreadOpText } from "./CommunityThreadOpText";
import { CommunityInlineTextEditor } from "./CommunityInlineTextEditor";
import { CommunityHistoryModal } from "./CommunityHistoryModal";
import { CommunityTakedownDialog } from "./CommunityTakedownDialog";
import { ResolvedMentionNamesProvider } from "../../shared/mentions/ResolvedMentionText";
import { useCommunityThreadState } from "./useCommunityThreadState";
import type {
  DeleteTarget,
  HistoryTarget,
  ReportTarget,
} from "./communityThread.types";
import type { CommunityTakedownInput } from "./api/communities.api";
import styles from "./CommunityDetailPage.module.css";

export function CommunityThread({
  data,
  slug,
  canModerate = false,
  isMember = false,
  frozen = false,
}: {
  data: ThreadData;
  slug: string;
  /** Owner/mod — gates the pin/unpin action. Defaults false for any caller
   *  that hasn't threaded the viewer's role through yet. */
  canModerate?: boolean;
  /** Gates the "Report" action (never on the viewer's own content). */
  isMember?: boolean;
  /** True while the community is auto-frozen — replaces the reply bar with an
   *  explanation instead of leaving an input that would just 403. */
  frozen?: boolean;
}) {
  const threadState = useCommunityThreadState(
    data,
    slug,
    canModerate,
    isMember,
  );
  const {
    t,
    deletePost,
    deleteReply,
    isSavingOpEdit,
    open,
    setOpen,
    voted,
    editingOp,
    setEditingOp,
    confirmDelete,
    setConfirmDelete,
    isDeleteTargetOwnContent,
    historyTarget,
    setHistoryTarget,
    reportTarget,
    setReportTarget,
    opDeleted,
    opPinned,
    opBody,
    opEditedAt,
    opCanEdit,
    opCanDelete,
    opCanRestore,
    opCanViewHistory,
    opCanPin,
    opCanReport,
    mentionTexts,
    toggleVote,
    saveOpEdit,
    runDelete,
    runRestorePost,
    runTogglePinOp,
    onReportOp,
  } = threadState;
  // A short post's heading is its whole first line, so a one-line post would
  // print the same words twice: once as the title and again as the body. The
  // words then stay in the title only. The tombstone and the editor always
  // show, since neither repeats the title.
  const isOpBodyRepeatingTitle =
    !opDeleted && !editingOp && isSameText(opBody, data.title);

  return (
    <div
      className={[styles.thread, open && styles.threadOpen]
        .filter(Boolean)
        .join(" ")}
    >
      <CommunityThreadHead
        data={data}
        communitySlug={slug}
        isOpen={open}
        onToggleOpen={() => setOpen((value) => !value)}
        voted={voted}
        onToggleVote={toggleVote}
        opDeleted={opDeleted}
        opEditedAt={opEditedAt}
        opPinned={opPinned}
        opCanEdit={opCanEdit}
        opCanDelete={opCanDelete}
        opCanRestore={opCanRestore}
        opCanViewHistory={opCanViewHistory}
        opCanPin={opCanPin}
        opCanReport={opCanReport}
        onEditOp={() => {
          setOpen(true);
          setEditingOp(true);
        }}
        onDeleteOp={() => setConfirmDelete({ kind: "post" })}
        onRestoreOp={runRestorePost}
        onHistoryOp={() => data.id && setHistoryTarget({ postId: data.id })}
        onTogglePinOp={runTogglePinOp}
        onReportOp={onReportOp}
      />
      <Collapse isOpen={open}>
        <ResolvedMentionNamesProvider texts={mentionTexts}>
          <div className={styles.thBody}>
            {!isOpBodyRepeatingTitle && (
              <div className={styles.opBlock}>
                {opDeleted ? (
                  <p className={styles.tombstone}>
                    {t("communities:detail.thread.tombstone")}
                  </p>
                ) : editingOp ? (
                  <CommunityInlineTextEditor
                    initial={opBody}
                    isBusy={isSavingOpEdit}
                    hasFormatting
                    onCancel={() => setEditingOp(false)}
                    onSave={saveOpEdit}
                  />
                ) : (
                  <CommunityThreadOpText text={opBody} />
                )}
              </div>
            )}
            <CommunityThreadRail
              threadState={threadState}
              postId={data.id}
              communitySlug={slug}
              isMember={isMember}
              isFrozen={frozen}
            />
          </div>
        </ResolvedMentionNamesProvider>
      </Collapse>
      <ThreadModals
        slug={slug}
        confirmDelete={confirmDelete}
        isDeleteTargetOwnContent={isDeleteTargetOwnContent}
        isDeletePending={deletePost.isPending || deleteReply.isPending}
        onConfirmDelete={runDelete}
        onCloseDelete={() => setConfirmDelete(null)}
        historyTarget={historyTarget}
        onCloseHistory={() => setHistoryTarget(null)}
        reportTarget={reportTarget}
        onCloseReport={() => setReportTarget(null)}
      />
    </div>
  );
}

/** True when two texts read the same once every run of whitespace (line
 *  breaks included) collapses to a single space. */
function isSameText(firstText: string, secondText: string): boolean {
  const normalise = (text: string) => text.replace(/\s+/g, " ").trim();
  return normalise(firstText) === normalise(secondText);
}

/** The three dialogs a thread can raise (confirm delete, edit history, report),
 *  lifted out of `CommunityThread` so that component stays under the repo's
 *  200-line limit. */
function ThreadModals({
  slug,
  confirmDelete,
  isDeleteTargetOwnContent,
  isDeletePending,
  onConfirmDelete,
  onCloseDelete,
  historyTarget,
  onCloseHistory,
  reportTarget,
  onCloseReport,
}: {
  slug: string;
  confirmDelete: DeleteTarget | null;
  /** True when the thing coming down belongs to the viewer, which picks the
   *  plain confirmation over the takedown dialog (PRD-147). */
  isDeleteTargetOwnContent: boolean;
  isDeletePending: boolean;
  onConfirmDelete: (
    target: DeleteTarget,
    takedown?: CommunityTakedownInput,
  ) => void;
  onCloseDelete: () => void;
  historyTarget: HistoryTarget | null;
  onCloseHistory: () => void;
  reportTarget: ReportTarget | null;
  onCloseReport: () => void;
}) {
  return (
    <>
      {/* Two different acts behind one menu item (PRD-147). The AUTHOR clearing
          their own words gets the plain confirmation: nothing is logged and
          nobody is told, because the only person who could be told is the one
          who did it. A MODERATOR taking somebody else's down gets the takedown
          dialog, where the reason and the cited house rule the author will read
          are collected. */}
      {confirmDelete &&
        (isDeleteTargetOwnContent ? (
          <ConfirmDeleteModal
            busy={isDeletePending}
            onConfirm={() => onConfirmDelete(confirmDelete)}
            onClose={onCloseDelete}
          />
        ) : (
          <CommunityTakedownDialog
            subject={confirmDelete.kind}
            slug={slug}
            isBusy={isDeletePending}
            onClose={onCloseDelete}
            onConfirm={(takedown) => onConfirmDelete(confirmDelete, takedown)}
          />
        ))}
      {historyTarget && (
        <CommunityHistoryModal
          slug={slug}
          postId={historyTarget.postId}
          replyId={historyTarget.replyId}
          onClose={onCloseHistory}
        />
      )}
      {reportTarget && (
        <ReportReplyModal
          authorName={reportTarget.authorName}
          subjectId={reportTarget.subjectId}
          subjectType={reportTarget.subjectType}
          onClose={onCloseReport}
        />
      )}
    </>
  );
}
