import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import type { IconType } from "react-icons";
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
import { useCanOpenRoute } from "../../../app/authGate";
import { routes, modPanel } from "../../../app/routeMap";
import {
  ADMIN_STAFF_LINK_ROUTES,
  MEMBER_STAFF_LINK_ROUTES,
} from "./roleLinkRoutes";
import {
  DEMO_MOD_SLUG,
  type TeamRole,
} from "../../../features/admin/adminRole";
import { staffCapabilitiesFor } from "../../../features/admin/staffCapabilities/staffCapabilities";
import type { NavMode } from "../../../app/providers/navModeContext";
import styles from "./AccountMenu.module.css";

/** The icon and catalog label key of one staff link in the account menu. */
interface StaffLinkPresentation {
  icon: IconType;
  labelKey: string;
}

/**
 * The presentation of each entry of `MEMBER_STAFF_LINK_ROUTES`, in the same
 * order. The mapped tuple type has the list's length, so adding a route to the
 * list without adding its icon and label here fails the build.
 */
/** One presentation per entry of a route tuple. Generic so the mapped type
 *  keeps the tuple's length (a non-generic mapping over a tuple's keys maps
 *  `length` and the array methods too). */
type PresentationPerRoute<Routes extends readonly string[]> = {
  readonly [Index in keyof Routes]: StaffLinkPresentation;
};

const STAFF_LINK_PRESENTATION: PresentationPerRoute<
  typeof MEMBER_STAFF_LINK_ROUTES
> = [
  { icon: FiLayout, labelKey: "shared:accountMenu.staff.magazineEditor" },
  { icon: FiEdit3, labelKey: "shared:accountMenu.staff.magazineWriter" },
  { icon: FiMonitor, labelKey: "shared:accountMenu.staff.vj" },
  {
    icon: FiClipboard,
    labelKey: "shared:accountMenu.staff.culturalProduction",
  },
];

/**
 * One link per staff page in `linkRoutes` that the route gate opens to the
 * viewer, in the order of `MEMBER_STAFF_LINK_ROUTES`. The admin branch passes
 * `ADMIN_STAFF_LINK_ROUTES` to leave VJ and Cultural Production to the Admin
 * rail.
 */
function StaffLinks({
  canOpenRoute,
  linkRoutes,
  onNavigate,
}: {
  canOpenRoute: (path: string) => boolean;
  linkRoutes: readonly string[];
  onNavigate: () => void;
}): ReactElement {
  const { t } = useTranslation();
  return (
    <>
      {MEMBER_STAFF_LINK_ROUTES.map((linkRoute, index) => {
        const presentation = STAFF_LINK_PRESENTATION[index];
        if (
          !presentation ||
          !linkRoutes.includes(linkRoute) ||
          !canOpenRoute(linkRoute)
        ) {
          return null;
        }
        const LinkIcon = presentation.icon;
        return (
          <Link
            key={linkRoute}
            to={linkRoute}
            className={styles.item}
            onClick={onNavigate}
          >
            <LinkIcon aria-hidden className={styles.itemIcon} />
            <span className={styles.itemLabel}>{t(presentation.labelKey)}</span>
          </Link>
        );
      })}
    </>
  );
}

/**
 * The role-gated entries in the account menu. `role` is the real `useAuth().role`
 * in live mode (simulated only in demo), so the admin/mod links appear exactly to
 * the people the route gate and the backend RolesGuard will actually let through —
 * previously every member saw them and every one of them bounced to the homepage.
 *
 * The magazine-editor, magazine-writer, VJ and Cultural Production links each
 * show when the route gate opens their page to the viewer's role and
 * staff-role grants (`useCanOpenRoute`), so a link appears exactly when
 * following it lands on the page. Grants come from `useMyStaffRoles`, which
 * lists every grant for an admin, and demo mode answers for the simulated role
 * so the sandbox follows the role switcher.
 *
 * The four pages are listed once in `MEMBER_STAFF_LINK_ROUTES`
 * (`roleLinkRoutes.ts`). A member gets this block (see `useHasRoleLinks`) when
 * the route gate opens any of the four: magazine editor, magazine writer, VJ or
 * Cultural Production. {@link StaffLinks} renders one link per entry of that
 * list through `canOpenRoute`, with the icon and label of each entry in
 * `STAFF_LINK_PRESENTATION`, a tuple typed against the list so a new entry
 * fails the build until it has a presentation. `useHasRoleLinks.test.tsx` fails
 * when the block and the list stop agreeing.
 *
 * The magazine pages open on their own `magazine_editor`/`magazine_writer`
 * grant (or to an admin). VJ (`routes.adminVj`) opens on the `vj_operator`
 * grant, so the link lands its holder straight on the library. Cultural
 * Production opens to every moderator and to a member holding
 * `cultural_producer` or `music_manager_producer`; its link sits after the VJ
 * link and opens the viewer's own tasks (`CULTURAL_PRODUCTION_NAV_TO`). An
 * admin reaches VJ and Cultural Production from the Admin link and its rail,
 * so the admin branch leaves both out.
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
  const canOpenRoute = useCanOpenRoute(role);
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
  const memberStaffLinks = (
    <StaffLinks
      canOpenRoute={canOpenRoute}
      linkRoutes={MEMBER_STAFF_LINK_ROUTES}
      onNavigate={onNavigate}
    />
  );
  if (role === "admin") {
    return (
      <>
        <StaffLinks
          canOpenRoute={canOpenRoute}
          linkRoutes={ADMIN_STAFF_LINK_ROUTES}
          onNavigate={onNavigate}
        />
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
      return memberStaffLinks;
    }
    return (
      <>
        {memberStaffLinks}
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
  return memberStaffLinks;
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
