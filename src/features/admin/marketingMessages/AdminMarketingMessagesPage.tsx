import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiPlus } from "react-icons/fi";
import { AdminShell } from "../../../shared/components/layout/AdminShell";
import {
  Button,
  Collapse,
  ConfirmDialog,
  FadeIn,
  SearchInput,
} from "../../../shared/components/ui";
import { useToast } from "../../../shared/components/feedback/useToast";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { routes } from "../../../app/routeMap";
import { AdminPageHeader, AdminToolbar, adminToolbarClasses } from "../ui";
import type {
  MarketingMessageDTO,
  MarketingMessageLanguage,
} from "../api/marketingMessages.api";
import { marketingMessageErrorCopy } from "../api/marketingMessageErrors";
import {
  useAdminMarketingMessages,
  useDeleteMarketingMessage,
} from "../api/useAdminMarketingMessages";
import { useMarketingMessageMoves } from "./useMarketingMessageMoves";
import { MarketingMessageEditorDrawer } from "./MarketingMessageEditorDrawer";
import type { MarketingMessageFocusField } from "./MarketingMessageEditorFields";
import { MarketingMessageList } from "./MarketingMessageList";
import { isMessageMatchingSearch } from "./marketingMessageEditor.utils";
import styles from "./AdminMarketingMessages.module.css";

const KEY = "admin:marketingMessages";

interface EditorState {
  message: MarketingMessageDTO | null;
  focusField: MarketingMessageFocusField;
}

/**
 * `/admin/marketing-messages`: the library of ready-to-send outreach copy.
 * Staff search it, copy a message in English or Portuguese, and add, edit,
 * delete and reorder messages.
 */
export function AdminMarketingMessagesPage() {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const messagesQuery = useAdminMarketingMessages();
  const deleteMessage = useDeleteMarketingMessage();
  const [searchText, setSearchText] = useState("");
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [pendingDelete, setPendingDelete] =
    useState<MarketingMessageDTO | null>(null);
  const { messages } = messagesQuery;
  const isSearching = searchText.trim().length > 0;
  const visibleMessages = messages.filter((message) =>
    isMessageMatchingSearch(message, searchText),
  );
  const { moveMessage, isReorderPending, moveAnnouncement } =
    useMarketingMessageMoves(messages, isSearching);

  function confirmDelete() {
    if (!pendingDelete || deleteMessage.isPending) return;
    deleteMessage.mutate(
      { id: pendingDelete.id },
      {
        onSuccess: () => {
          setPendingDelete(null);
          showToast(t(`${KEY}.delete.toast`), "success");
        },
        onError: (error) => {
          setPendingDelete(null);
          showToast(marketingMessageErrorCopy(error, t), "error");
        },
      },
    );
  }

  const openAdd = () => setEditor({ message: null, focusField: "title" });
  function openLanguage(
    message: MarketingMessageDTO,
    language: MarketingMessageLanguage,
  ) {
    setEditor({ message, focusField: language === "en" ? "bodyEn" : "bodyPt" });
  }

  return (
    <AdminShell
      title={t("shared:adminNav.items.marketingMessages")}
      breadcrumb={[
        { label: t("admin:common.adminBreadcrumb"), to: routes.admin },
      ]}
    >
      <FadeIn>
        <AdminPageHeader
          eyebrow={t("shared:adminNav.sections.marketing")}
          title={t("shared:adminNav.items.marketingMessages")}
          sub={t(`${KEY}.header.sub`)}
          actions={
            <Button variant="primary" size="md" onClick={openAdd}>
              <FiPlus aria-hidden />
              {t(`${KEY}.header.add`)}
            </Button>
          }
        />
      </FadeIn>

      <FadeIn delay={80}>
        <AdminToolbar label={t(`${KEY}.search.groupLabel`)}>
          <SearchInput
            className={adminToolbarClasses.search}
            value={searchText}
            onChange={setSearchText}
            placeholder={t(`${KEY}.search.placeholder`)}
            ariaLabel={t(`${KEY}.search.label`)}
            clearable
          />
        </AdminToolbar>
        <Collapse isOpen={isSearching && messages.length > 1}>
          <p className={styles.searchNote}>{t(`${KEY}.search.reorderOff`)}</p>
        </Collapse>
      </FadeIn>

      <FadeIn delay={140}>
        <div className={styles.listWrap}>
          <MarketingMessageList
            messages={messages}
            visibleMessages={visibleMessages}
            isLoading={messagesQuery.isPending}
            isError={messagesQuery.isError}
            loadErrorText={marketingMessageErrorCopy(messagesQuery.error, t)}
            isRetrying={messagesQuery.isFetching}
            onRetry={() => void messagesQuery.refetch()}
            isSearching={isSearching}
            isReorderPending={isReorderPending}
            onAdd={openAdd}
            onMove={moveMessage}
            onEdit={(message) => setEditor({ message, focusField: "title" })}
            onAddLanguage={openLanguage}
            onDelete={setPendingDelete}
          />
        </div>
        <p className="visuallyHidden" role="status">
          {moveAnnouncement}
        </p>
      </FadeIn>

      {editor && (
        <MarketingMessageEditorDrawer
          key={editor.message?.id ?? "new"}
          message={editor.message}
          focusField={editor.focusField}
          onClose={() => setEditor(null)}
        />
      )}

      <AnimatePresence>
        {pendingDelete && (
          <ConfirmDialog
            open
            onClose={() => {
              if (!deleteMessage.isPending) setPendingDelete(null);
            }}
            onConfirm={confirmDelete}
            title={t(`${KEY}.delete.title`, { title: pendingDelete.title })}
            description={t(`${KEY}.delete.body`)}
            tone="destructive"
            confirmLabel={t(`${KEY}.delete.confirm`)}
            cancelLabel={t(`${KEY}.delete.cancel`)}
            loading={deleteMessage.isPending}
          />
        )}
      </AnimatePresence>
    </AdminShell>
  );
}
