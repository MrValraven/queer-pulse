import { useId, type ReactElement } from "react";
import { useSearchParams } from "react-router-dom";
import { routes } from "../../../app/routeMap";
import { AdminShell } from "../../../shared/components/layout/AdminShell";
import { FadeIn } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  isCinemaAdminTab as isCinemaAdminUrlTab,
  type CinemaAdminTabId as CinemaAdminUrlTab,
} from "../../cinema/cinemaPaths";
import { AdminPageHeader, AdminTabs, type AdminTab } from "../ui";
import {
  CINEMA_ADMIN_TAB_LABEL_KEY,
  CINEMA_ADMIN_TABS,
  cinemaAdminTabsFor,
  type CinemaAdminTabId,
} from "./cinemaAdmin.model";
import { CinemaAdminFilms } from "./CinemaAdminFilms";
import { CinemaAdminWaiting } from "./CinemaAdminWaiting";
import { CinemaAdminCollections } from "./curation/CinemaAdminCollections";
import { CinemaAdminProgramme } from "./curation/CinemaAdminProgramme";
import { useCinemaAdminCounts } from "./hooks/useCinemaAdminCounts";
import { useCinemaAdminViewer } from "./hooks/useCinemaAdminViewer";
import { CinemaAdminOpenCalls } from "./queues/CinemaAdminOpenCalls";
import { CinemaAdminSubmissions } from "./queues/CinemaAdminSubmissions";
import css from "./CinemaAdminPage.module.css";

const PANEL_OF_TAB: Record<CinemaAdminTabId, () => ReactElement> = {
  films: () => <CinemaAdminFilms />,
  collections: () => <CinemaAdminCollections />,
  programme: () => <CinemaAdminProgramme />,
  openCalls: () => <CinemaAdminOpenCalls />,
  submissions: () => <CinemaAdminSubmissions />,
  waiting: () => <CinemaAdminWaiting />,
};

/** The `?tab=` value of each console tab (the URL spells Open calls with a
 *  hyphen, the model with camel case). */
const URL_TAB_OF_TAB: Record<CinemaAdminTabId, CinemaAdminUrlTab> = {
  films: "films",
  collections: "collections",
  programme: "programme",
  openCalls: "open-calls",
  submissions: "submissions",
  waiting: "waiting",
};

function tabOfUrlValue(value: string | null): CinemaAdminTabId | null {
  if (!isCinemaAdminUrlTab(value)) return null;
  return CINEMA_ADMIN_TABS.find((id) => URL_TAB_OF_TAB[id] === value) ?? null;
}

/**
 * The Cinema staff console (`/admin/cinema`). Moderator and Admin see six
 * tabs: films, collections, the weekly programme, open calls, submissions
 * and the members waiting for Cinema. An editorial-only holder sees the first
 * five, and the Waiting count never reads for them. The tab lives in `?tab=`;
 * an unknown or hidden value opens Films.
 */
export function CinemaAdminPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isModeratorTier } = useCinemaAdminViewer();
  const counts = useCinemaAdminCounts();
  const visibleTabIds = cinemaAdminTabsFor(isModeratorTier);
  const requestedTab = tabOfUrlValue(searchParams.get("tab"));
  const activeTab =
    requestedTab !== null && visibleTabIds.includes(requestedTab)
      ? requestedTab
      : "films";
  const idPrefix = useId();
  const tabIdOf = (tabId: string) => `${idPrefix}-tab-${tabId}`;
  const isCountUnavailable = counts.data === undefined && counts.isError;
  const tabs: AdminTab[] = visibleTabIds.map((id) => {
    const label = t(CINEMA_ADMIN_TAB_LABEL_KEY[id]);
    if (id !== "submissions" && id !== "waiting") return { id, label };
    return {
      id,
      label,
      count:
        id === "submissions"
          ? counts.data?.submissionsReceived
          : counts.data?.accessRequests,
      isCountRolling: true,
      isCountUnavailable,
    };
  });
  const title = (
    <Translation i18nKey="admin:cinema.title" components={{ em: <em /> }} />
  );
  return (
    <AdminShell
      title={title}
      breadcrumb={[
        { label: t("admin:common.adminBreadcrumb"), to: routes.admin },
      ]}
    >
      <FadeIn>
        <AdminPageHeader
          eyebrow={t("shared:adminNav.sections.editorial")}
          title={title}
          sub={t(
            isModeratorTier ? "admin:cinema.sub" : "admin:cinema.subEditorial",
          )}
        />
      </FadeIn>
      <AdminTabs
        idPrefix={idPrefix}
        tabs={tabs}
        active={activeTab}
        onChange={(nextTabId) => {
          const nextTab = visibleTabIds.find((id) => id === nextTabId);
          if (!nextTab) return;
          setSearchParams(
            nextTab === "films" ? {} : { tab: URL_TAB_OF_TAB[nextTab] },
            { replace: true },
          );
        }}
      />
      <div
        id={`${idPrefix}-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={tabIdOf(activeTab)}
        className={css.panel}
      >
        <FadeIn key={activeTab}>{PANEL_OF_TAB[activeTab]()}</FadeIn>
      </div>
    </AdminShell>
  );
}
