import { useState } from "react";
import { AdminShell } from "../../shared/components/layout/AdminShell";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import { useToast } from "../../shared/components/feedback/useToast";
import { FadeIn } from "../../shared/components/ui";
import { AdminPageHeader, AdminTabs, type AdminTab } from "./ui";
import { useLandingSectionLiveCounts } from "./api/useLandingFeatures";
import type { LandingSection } from "./api/landingFeatures.api";
import { LandingDiscardConfirm } from "./landingEditor/LandingDiscardConfirm";
import { LandingEditorWorkspace } from "./landingEditor/LandingEditorWorkspace";
import { LandingLiveLinksMenu } from "./landingEditor/LandingLiveLinksMenu";
import styles from "./AdminLandingPage.module.css";

const SECTIONS: LandingSection[] = [
  "member",
  "community",
  "changemaker",
  "gathering",
  "story",
];

const SECTION_ID_PREFIX = "landing-sections";

/**
 * The homepage editor (`/admin/landing`): pick a section, then edit what
 * signed-out visitors see on the homepage right in a live preview of it.
 * Each section tab counts the slots the live homepage shows. Switching
 * sections with unsaved changes asks first; the workspace is keyed on the
 * section, so confirming starts the next section with a fresh draft.
 */
export function AdminLandingPage() {
  const { t } = useTranslation();
  const [section, setSection] = useState<LandingSection>("member");
  const [dirtyCount, setDirtyCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [hasSwitchedSection, setHasSwitchedSection] = useState(false);
  const { showToast } = useToast();
  const [pendingSection, setPendingSection] = useState<LandingSection | null>(
    null,
  );
  const liveCounts = useLandingSectionLiveCounts();

  const tabs: AdminTab[] = SECTIONS.map((tabSection) => {
    const liveCount = liveCounts[tabSection];
    return {
      id: tabSection,
      label: t(`admin:landing.tabs.${tabSection}`),
      count: liveCount ?? undefined,
      isCountRolling: true,
      countAriaLabel:
        liveCount === null
          ? undefined
          : t("admin:landing.sections.liveCount", { count: liveCount }),
    };
  });

  // Arrow keys move focus along the tabs before a switch is allowed; when
  // the switch is held, focus goes back to the tab that is still selected.
  const focusSelectedTab = () => {
    window.requestAnimationFrame(() => {
      document
        .getElementById(`${SECTION_ID_PREFIX}-tab-${section}`)
        ?.focus({ preventScroll: true });
    });
  };

  const switchSection = (nextSection: LandingSection) => {
    setHasSwitchedSection(true);
    setSection(nextSection);
  };

  const requestSection = (id: string) => {
    const nextSection = id as LandingSection;
    if (nextSection === section) return;
    // A save in flight finishes in this section first.
    if (isSaving) {
      showToast(t("admin:landing.workspace.savingWait"), "info");
      focusSelectedTab();
      return;
    }
    if (dirtyCount > 0) setPendingSection(nextSection);
    else switchSection(nextSection);
  };

  const confirmSectionSwitch = () => {
    if (pendingSection) switchSection(pendingSection);
    setPendingSection(null);
  };

  const keepEditing = () => {
    setPendingSection(null);
    focusSelectedTab();
  };

  return (
    <AdminShell
      title={t("shared:adminNav.items.landing")}
      breadcrumb={[
        { label: t("admin:common.adminBreadcrumb"), to: routes.admin },
      ]}
    >
      <FadeIn>
        <AdminPageHeader
          eyebrow={t("shared:adminNav.sections.site")}
          title={
            <Translation
              i18nKey="admin:landing.header.title"
              components={{ em: <em /> }}
            />
          }
          sub={t("admin:landing.header.sub")}
          actions={<LandingLiveLinksMenu />}
        />
      </FadeIn>

      <FadeIn delay={60} className={styles.tabs}>
        <AdminTabs
          tabs={tabs}
          active={section}
          onChange={requestSection}
          idPrefix={SECTION_ID_PREFIX}
          label={t("admin:landing.sections.aria")}
        />
      </FadeIn>

      <FadeIn delay={120}>
        <div
          role="tabpanel"
          id={`${SECTION_ID_PREFIX}-panel-${section}`}
          aria-labelledby={`${SECTION_ID_PREFIX}-tab-${section}`}
          className={styles.panel}
        >
          <LandingEditorWorkspace
            key={section}
            section={section}
            onDirtyCountChange={setDirtyCount}
            onSavingChange={setIsSaving}
            isLoadScrollSkipped={hasSwitchedSection}
          />
        </div>
      </FadeIn>

      <LandingDiscardConfirm
        isOpen={pendingSection !== null}
        dirtyCount={dirtyCount}
        onConfirm={confirmSectionSwitch}
        onCancel={keepEditing}
      />
    </AdminShell>
  );
}
