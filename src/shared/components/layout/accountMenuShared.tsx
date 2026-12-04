import { Link } from "react-router-dom";
import {
  FiShield,
  FiTool,
  FiLayout,
  FiEdit3,
  FiDatabase,
  FiPlayCircle,
  FiGlobe,
  FiMonitor,
  FiClipboard,
} from "react-icons/fi";
import { useTranslation } from "../../i18n/useTranslation";
import { LANGUAGES } from "../../i18n/types";
import { isSandbox } from "../../sandbox/sandbox";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useMyCommunities } from "../../../features/communities/api/useMyCommunities";
import { useHasStaffRole } from "../../../features/auth/api/useMyStaffRoles";
import { routes, modPanel } from "../../../app/routeMap";
import { CULTURAL_PRODUCTION_NAV_TO } from "./adminNavPaths";
import {
  DEMO_MOD_SLUG,
  type TeamRole,
} from "../../../features/admin/adminRole";
import { staffCapabilitiesFor } from "../../../features/admin/staffCapabilities/staffCapabilities";
import type { NavMode } from "../../../app/providers/navModeContext";
import styles from "./AccountMenu.module.css";

/**
 * The role-gated entries in the account menu. `role` is the real `useAuth().role`
 * in live mode (simulated only in demo), so the admin/mod links appear exactly to
 * the people the route gate and the backend RolesGuard will actually let through —
 * previously every member saw them and every one of them bounced to the homepage.
 *
 * The magazine-editor and magazine-writer links are gated separately on their
 * `magazine_editor`/`magazine_writer` staff-role *capabilities*
 * (`useHasStaffRole`), not on `role`, since granting either capability to a
 * non-admin member (via `AdminMembersService.grantStaffRole`) already gives
 * them backend access and passes the matching authGate — the menu just needs
 * to surface a link to it. Admins remain covered because `useHasStaffRole`
 * treats them as a superset, and demo mode answers for the simulated role so
 * the sandbox follows the role switcher.
 *
 * The VJ link follows the `vj_operator` grant the same way, for every viewer
 * below admin: VJ is the one console surface that grant opens, so the link
 * lands its holder straight on the library (`routes.adminVj`). An admin
 * reaches VJ from the Admin link and its rail, so the admin branch leaves
 * it out.
 *
 * The Cultural Production link shows to every moderator and to a member
 * holding `cultural_producer` or `music_manager_producer`, after the VJ link,
 * and opens the viewer's own tasks (`CULTURAL_PRODUCTION_NAV_TO`). The admin
 * branch leaves it out for the same reason it leaves out VJ.
 */
export function RoleLinks({
  role,
  onNavigate,
}: {
  role: TeamRole;
  onNavigate: () => void;
}) {
  const { t } = useTranslation();
  const { demoMode } = useDemoMode();
  const memberships = useMyCommunities();
  const canEditMagazine = useHasStaffRole("magazine_editor");
  const canWriteForMagazine = useHasStaffRole("magazine_writer");
  const canOperateVj = useHasStaffRole("vj_operator");
  // Both hooks run on every render; an `||` between the calls would skip one.
  const isCulturalProducer = useHasStaffRole("cultural_producer");
  const isMusicManagerProducer = useHasStaffRole("music_manager_producer");
  const canProduceCulture = isCulturalProducer || isMusicManagerProducer;
  // The community the "Mod tools" link opens. Demo deep-links into the mock
  // flagship; live resolves the moderator's OWN first owned/moderated community
  // from their real memberships (previously hardcoded to the demo slug, which
  // 404'd — or worse, PATCHed the demo community — for a real moderator).
  const liveModSlug = Object.keys(memberships).find(
    (communitySlug) =>
      memberships[communitySlug]!.role === "owner" ||
      memberships[communitySlug]!.role === "mod",
  );
  const modSlug = demoMode ? DEMO_MOD_SLUG : liveModSlug;
  const magazineEditorLink = canEditMagazine ? (
    <Link
      to={routes.magazineEditor}
      className={styles.item}
      onClick={onNavigate}
    >
      <FiLayout aria-hidden className={styles.itemIcon} />
      <span className={styles.itemLabel}>
        {t("shared:accountMenu.staff.magazineEditor")}
      </span>
    </Link>
  ) : null;
  const magazineWriterLink = canWriteForMagazine ? (
    <Link
      to={routes.magazineWriter}
      className={styles.item}
      onClick={onNavigate}
    >
      <FiEdit3 aria-hidden className={styles.itemIcon} />
      <span className={styles.itemLabel}>
        {t("shared:accountMenu.staff.magazineWriter")}
      </span>
    </Link>
  ) : null;
  const vjLink = canOperateVj ? (
    <Link to={routes.adminVj} className={styles.item} onClick={onNavigate}>
      <FiMonitor aria-hidden className={styles.itemIcon} />
      <span className={styles.itemLabel}>
        {t("shared:accountMenu.staff.vj")}
      </span>
    </Link>
  ) : null;
  const culturalProductionLink =
    role === "moderator" || canProduceCulture ? (
      <Link
        to={CULTURAL_PRODUCTION_NAV_TO}
        className={styles.item}
        onClick={onNavigate}
      >
        <FiClipboard aria-hidden className={styles.itemIcon} />
        <span className={styles.itemLabel}>
          {t("shared:accountMenu.staff.culturalProduction")}
        </span>
      </Link>
    ) : null;
  if (role === "admin") {
    return (
      <>
        {magazineEditorLink}
        {magazineWriterLink}
        <Link to={routes.admin} className={styles.item} onClick={onNavigate}>
          <FiShield aria-hidden className={styles.itemIcon} />
          <span className={styles.itemLabel}>
            {t("shared:accountMenu.staff.admin")}
          </span>
        </Link>
      </>
    );
  }
  if (role === "moderator") {
    // No owned/moderated community resolved (live) → nothing to moderate, so
    // don't surface a link that dead-ends. The magazine-editor/writer links
    // (if any) are independent of this and still render.
    if (!modSlug) {
      return (
        <>
          {magazineEditorLink}
          {magazineWriterLink}
          {vjLink}
          {culturalProductionLink}
        </>
      );
    }
    return (
      <>
        {magazineEditorLink}
        {magazineWriterLink}
        {vjLink}
        {culturalProductionLink}
        <Link
          to={modPanel(modSlug)}
          className={styles.item}
          onClick={onNavigate}
        >
          <FiTool aria-hidden className={styles.itemIcon} />
          <span className={styles.itemLabel}>
            {t("shared:accountMenu.mod.modTools")}
          </span>
        </Link>
      </>
    );
  }
  return (
    <>
      {magazineEditorLink}
      {magazineWriterLink}
      {vjLink}
      {culturalProductionLink}
    </>
  );
}

/**
 * The interface-language switch in the account surfaces: a labelled row with an
 * EN/PT segment on the right, mirroring the dark/light row it sits beside.
 *
 * Shared by the desktop {@link AccountMenu} and the mobile `AccountSheet` so the
 * two never drift. Language is a client preference (`I18nProvider` persists it
 * to localStorage and mirrors it to IndexedDB for the push service worker), so
 * switching here is the same switch the footer `LanguageSwitcher` and the
 * `/settings` language pane perform — and, like the theme toggle, it acts in
 * place rather than navigating, so it never closes the menu.
 *
 * The pills carry the full language name as their accessible name; the visible
 * "EN"/"PT" is derived from the code, which is why no catalog entry backs it.
 */
export function AccountLanguageRow() {
  const { language, setLanguage, t } = useTranslation();
  const label = t("common:language.label");
  return (
    <div className={styles.languageRow}>
      <FiGlobe aria-hidden className={styles.itemIcon} />
      <span className={styles.itemLabel}>{label}</span>
      <div className={styles.languageSwitch} role="group" aria-label={label}>
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            type="button"
            className={[
              styles.roleBtn,
              styles.langBtn,
              language === lang && styles.roleBtnActive,
            ]
              .filter(Boolean)
              .join(" ")}
            aria-pressed={language === lang}
            aria-label={t(`common:language.${lang}`)}
            onClick={() => setLanguage(lang)}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Controls at the foot of the menu: the demo data toggle, the navigation-layout
 * switch, and — in demo mode only — the simulated team role switch.
 *
 * All of it is QueerPulse-staff tooling, so it renders only for platform admins
 * (the `seesMaintainerControls` capability, the same tier as the Admin link in
 * {@link RoleLinks}). "Populate platform" swaps the whole app between mock and
 * live data, and the navigation-layout switch is a maintainer choice; a member
 * should be handed neither. Demo mode is the one exception: the simulated role
 * there is a fiction the viewer can set to `member`, and gating on it would
 * strand them with no way back to live data or to the role switch itself, so
 * the capability table marks it `staysOnWhileSimulated` and the sandbox keeps
 * the controls. A production build without `VITE_DEMO=1` cannot reach demo mode
 * at all, so there this is exactly "admins only". */
export function AccountMenuControls({
  demoMode,
  available,
  toggle,
  role,
  setRole,
  canSwitch,
  navMode,
  setNavMode,
  showNavModeSwitch = true,
  onNavigate,
}: {
  demoMode: boolean;
  available: boolean;
  toggle: () => void;
  role: TeamRole;
  setRole: (role: TeamRole) => void;
  canSwitch: boolean;
  navMode: NavMode;
  setNavMode: (mode: NavMode) => void;
  /** Hide the navigation-layout (mega/sidebar) switch — not applicable in
   * contexts (e.g. a mobile account sheet) that don't have that choice. */
  showNavModeSwitch?: boolean;
  /** Closes the menu/sheet after the dev-only "Flow simulations" link
   * navigates. Optional since only the Link needs it, unlike the buttons
   * below which never leave the page. */
  onNavigate?: () => void;
}) {
  const { t } = useTranslation();
  const isMaintainer = staffCapabilitiesFor({
    role,
    isRoleSimulated: canSwitch,
  }).seesMaintainerControls;
  // Dev-only entry point into the /simulations sandbox (see
  // features/simulations/routes.tsx, which is itself a no-op in production):
  // it never reaches a member's build, so it stays available to whoever is
  // running the app locally rather than riding the admin gate.
  // Hidden with !isSandbox() so a sandbox instance (itself a full app instance
  // running inside another simulation's iframe) cannot open this link and
  // recurse into /simulations from within itself.
  const showSimulationsLink = import.meta.env.DEV && !isSandbox();
  if (!isMaintainer && !showSimulationsLink) return null;
  return (
    <>
      <div className={styles.divider} />
      {isMaintainer && (
        <button
          type="button"
          aria-pressed={demoMode}
          className={styles.populate}
          disabled={!available}
          onClick={() => toggle()}
        >
          <FiDatabase aria-hidden className={styles.itemIcon} />
          <span className={styles.itemLabel}>
            {t("shared:accountMenu.controls.populatePlatform")}
          </span>
          <span
            className={[styles.populateState, demoMode && styles.populateOn]
              .filter(Boolean)
              .join(" ")}
            aria-hidden
          >
            {available
              ? demoMode
                ? t("shared:accountMenu.controls.on")
                : t("shared:accountMenu.controls.off")
              : t("shared:accountMenu.controls.noApi")}
          </span>
        </button>
      )}
      {showSimulationsLink && (
        <Link
          to={routes.simulations}
          className={styles.item}
          onClick={onNavigate}
        >
          <FiPlayCircle aria-hidden className={styles.itemIcon} />
          <span className={styles.itemLabel}>
            {t("simulations:home.title")}
          </span>
        </Link>
      )}
      {/* Demo-only: in live mode the team role is the real `useAuth().role`,
          which the backend RolesGuard enforces — nothing to switch. */}
      {canSwitch && (
        <>
          <div className={styles.divider} />
          <div className={styles.roleLabel}>
            {t("shared:accountMenu.controls.actingAs")}
          </div>
          <div
            className={styles.roleSwitch}
            role="group"
            aria-label={t("shared:accountMenu.controls.simulatedRoleAria")}
          >
            {(["admin", "moderator", "member"] as const).map((r) => (
              <button
                key={r}
                type="button"
                className={[styles.roleBtn, role === r && styles.roleBtnActive]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setRole(r)}
              >
                {r === "admin"
                  ? t("shared:accountMenu.controls.roleStaff")
                  : r === "moderator"
                    ? t("shared:accountMenu.controls.roleMod")
                    : t("shared:accountMenu.controls.roleMember")}
              </button>
            ))}
          </div>
        </>
      )}
      {showNavModeSwitch && isMaintainer && (
        <>
          <div className={styles.divider} />
          <div className={styles.roleLabel}>
            {t("shared:accountMenu.controls.navigation")}
          </div>
          <div
            className={styles.roleSwitch}
            role="group"
            aria-label={t("shared:accountMenu.controls.navigationLayoutAria")}
          >
            {(["mega", "sidebar"] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={[
                  styles.roleBtn,
                  navMode === m && styles.roleBtnActive,
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setNavMode(m)}
              >
                {m === "mega"
                  ? t("shared:accountMenu.controls.navTopBar")
                  : t("shared:accountMenu.controls.navSidebar")}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}

/**
 * The text of one account link row: the label, plus the row's one-line hint
 * beneath it when the item carries a `hintKey`. Shared by the desktop
 * {@link AccountMenu} grid and the mobile `AccountSheet` so both surfaces
 * describe a row with the same markup. The hint is plain visible text inside
 * the link, so it joins the link's accessible name on purpose.
 */
export function AccountItemLabel({
  labelKey,
  hintKey,
}: {
  labelKey: string;
  hintKey?: string;
}) {
  const { t } = useTranslation();
  if (!hintKey) {
    return <span className={styles.itemLabel}>{t(labelKey)}</span>;
  }
  return (
    <span className={styles.itemText}>
      <span className={styles.itemLabel}>{t(labelKey)}</span>
      <span className={styles.itemHint}>{t(hintKey)}</span>
    </span>
  );
}
