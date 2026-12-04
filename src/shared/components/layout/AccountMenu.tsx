import { useCallback, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { FiLogOut, FiChevronDown, FiMoon, FiSun } from "react-icons/fi";
import { Avatar, Tooltip } from "../ui";
import { useAuth } from "../../../app/providers/authContext";
import { useTheme } from "../../../app/providers/themeContext";
import {
  useNavMode,
  type NavMode,
} from "../../../app/providers/navModeContext";
import { routes } from "../../../app/routeMap";
import { isComingSoonLink } from "../../../app/authGate";
import { type TeamRole } from "../../../features/admin/adminRole";
import { useStaffCapabilities } from "../../../features/admin/staffCapabilities/useStaffCapabilities";
import { useDemoMode } from "../../../app/providers/DemoModeProvider";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { useTranslation } from "../../i18n/useTranslation";
import { useExitTransition, useOutsideDismiss } from "../../hooks";
import {
  ACCOUNT_GROUPS,
  HEADER_ACTIONS,
  type AccountLinkItem,
} from "./accountMenu.data";
import { useAccountIdentity } from "./useAccountIdentity";
import { QuickExitMenuItem } from "../../../features/safety/QuickExit";
import { useHasRoleLinks } from "./useHasRoleLinks";
import {
  RoleLinks,
  AccountMenuControls,
  AccountLanguageRow,
  AccountItemLabel,
} from "./accountMenuShared";
import { usePersonaBadge } from "./usePersonaBadge";
import { useGettingStartedBadge } from "../../../features/onboarding/useGettingStartedBadge";
import { useInviteQuotaBadge } from "./useInviteQuotaBadge";
import {
  useCommunityOwnershipOfferBadge,
  useOwnershipOfferRowHref,
} from "../../../features/communities/useCommunityOwnershipOfferBadge";
import { OwnershipOfferTriggerDot } from "../../../features/communities/OwnershipOfferTriggerDot";
import { useAccountRowVisibility } from "./useAccountRowVisibility";
import styles from "./AccountMenu.module.css";

/** How long the panel lingers to fade out after a dismissal, ms. Mirrors the
 * `.menuClosing` animation in AccountMenu.module.css. */
const MENU_EXIT_MS = 90;

/** Where the chip sits, which decides both its ink and which way the menu
 * opens. Everything that is not "default" opens upward. */
export type AccountMenuPlacement = "default" | "rail" | "rail-light";

/** Profile chip in the logged-in nav that opens a menu: profile, settings, sign out. */
export function AccountMenu({
  name: nameProp,
  initials: initialsProp,
  photo: photoProp,
  placement = "default",
}: {
  name?: string;
  initials?: string;
  photo?: string;
  /**
   * "default" opens the menu down-left from a top-right navbar chip. "rail"
   * flips it to open upward and left-aligned, for the bottom of the left
   * sidebar where a downward/right-anchored menu would run off-screen.
   * "rail-light" is that same upward chip re-inked for a LIGHT ground (the
   * Messages inbox panel's footer): the rail's cream-on-plum values assume the
   * plum sidebar behind them and leave the name unreadable on `--paper`.
   */
  placement?: AccountMenuPlacement;
}) {
  const { signOut } = useAuth();
  const { demoMode, available, toggle } = useDemoMode();
  // Prefer the live/demo signed-in identity, then props.
  const identity = useAccountIdentity();
  const name = nameProp ?? identity.name;
  const photo = photoProp ?? identity.photo;
  const initials = initialsProp ?? identity.initials;
  const { role, setRole, canSwitch } = useStaffCapabilities();
  const { navMode, setNavMode } = useNavMode();
  const { t } = useTranslation();
  const { reducedMotion } = useMotionPrefs();
  const [open, setOpen] = useState(false);
  // Which close is running decides whether the panel gets its fade. Dismissal
  // (outside press, Escape, the chevron) fades; a click that NAVIGATES unmounts
  // at once, so a fading panel is never sitting over a page that is already
  // changing underneath it. Reduced motion skips the fade on every path.
  const [exitMs, setExitMs] = useState(0);
  const { isMounted, isExiting } = useExitTransition(open, exitMs);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const dismissMenu = useCallback(() => {
    setExitMs(reducedMotion ? 0 : MENU_EXIT_MS);
    setOpen(false);
  }, [reducedMotion]);

  const closeMenuForNavigation = useCallback(() => {
    setExitMs(0);
    setOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    if (open) dismissMenu();
    else setOpen(true);
  }, [open, dismissMenu]);

  // The shared hook this menu is named after in its own doc comment. Escape
  // closes and restores focus to the trigger. Keyed on `open`, so a panel
  // already fading out no longer listens.
  useOutsideDismiss(open, ref, dismissMenu, {
    onEscape: () => {
      dismissMenu();
      triggerRef.current?.focus();
    },
  });

  return (
    <div className={styles.wrap} ref={ref}>
      {placement === "default" ? (
        <button
          ref={triggerRef}
          type="button"
          className={styles.trigger}
          onClick={toggleMenu}
          aria-expanded={open}
          title={name}
        >
          <Avatar
            initials={initials}
            src={photo ?? undefined}
            alt={name}
            tint="coral"
            size={28}
          />
          <span className={styles.name}>{name.split(" ")[0]}</span>
          <OwnershipOfferTriggerDot className={styles.triggerDot} />
          <FiChevronDown
            aria-hidden
            className={[styles.chevron, open && styles.chevronOpen]
              .filter(Boolean)
              .join(" ")}
          />
        </button>
      ) : (
        // Identity opens the menu on the left; a single round chevron control
        // sits on the right and also opens the menu.
        <div
          className={[
            styles.railTrigger,
            placement === "rail-light" && styles.railLight,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <button
            ref={triggerRef}
            type="button"
            className={styles.railMain}
            onClick={toggleMenu}
            aria-expanded={open}
          >
            <Avatar
              initials={initials}
              src={photo ?? undefined}
              alt={name}
              tint="coral"
              size={30}
            />
            <span className={styles.railName}>{name.split(" ")[0]}</span>
            <OwnershipOfferTriggerDot className={styles.triggerDot} />
          </button>
          <div className={styles.railCluster}>
            <button
              type="button"
              className={styles.railMini}
              onClick={toggleMenu}
              aria-expanded={open}
              aria-label={t("shared:accountMenu.ariaLabel")}
            >
              <FiChevronDown
                aria-hidden
                className={[styles.railChevIcon, open && styles.railChevOpen]
                  .filter(Boolean)
                  .join(" ")}
              />
            </button>
          </div>
        </div>
      )}

      {isMounted && (
        <AccountMenuPanel
          isExiting={isExiting}
          name={name}
          photo={photo ?? undefined}
          initials={initials}
          placement={placement}
          role={role}
          setRole={setRole}
          canSwitch={canSwitch}
          navMode={navMode}
          setNavMode={setNavMode}
          demoMode={demoMode}
          available={available}
          toggle={toggle}
          onClose={closeMenuForNavigation}
          onSignOut={signOut}
        />
      )}
    </div>
  );
}

/** The open dropdown panel for {@link AccountMenu}: header, scrollable link
 * groups, and the sign-out footer. Split out to keep AccountMenu itself under
 * the repo's 200-line-per-component limit. */
function AccountMenuPanel({
  isExiting,
  name,
  photo,
  initials,
  placement,
  role,
  setRole,
  canSwitch,
  navMode,
  setNavMode,
  demoMode,
  available,
  toggle,
  onClose,
  onSignOut,
}: {
  isExiting: boolean;
  name: string;
  photo?: string;
  initials: string;
  placement: AccountMenuPlacement;
  role: TeamRole;
  setRole: (role: TeamRole) => void;
  canSwitch: boolean;
  navMode: NavMode;
  setNavMode: (mode: NavMode) => void;
  demoMode: boolean;
  available: boolean;
  toggle: () => void;
  onClose: () => void;
  onSignOut: () => void;
}) {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const hasRoleLinks = useHasRoleLinks(role);
  const themeLabel = t(
    theme === "dark"
      ? "shared:accountMenu.items.lightMode"
      : "shared:accountMenu.items.darkMode",
  );
  return (
    <div
      className={[
        styles.menu,
        placement !== "default" && styles.menuRail,
        isExiting && styles.menuClosing,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.header}>
        {/* The whole identity block is the profile link, so the avatar, the
            name and the subtitle all lead where they read as leading. The
            header icon actions stay outside it. */}
        <Link
          to={routes.accountProfile}
          className={styles.headerIdentity}
          onClick={onClose}
        >
          <Avatar
            initials={initials}
            src={photo ?? undefined}
            alt={name}
            tint="coral"
            size={36}
          />
          <div className={styles.headerText}>
            <div className={styles.headerName}>{name}</div>
            <div className={styles.headerMeta}>
              {t("shared:accountMenu.header.subtitle")}
            </div>
          </div>
        </Link>
        <div className={styles.headerActions}>
          {/* Light/dark sits with Saved and Settings rather than in the top bar:
              signed in, the account menu is where the member's own settings
              live. The signed-out nav keeps its own toggle (see Navbar). */}
          <Tooltip label={themeLabel}>
            <button
              type="button"
              className={`${styles.headerIcon} ${styles.headerIconButton}`}
              aria-label={themeLabel}
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <FiSun aria-hidden />
              ) : (
                <FiMoon aria-hidden />
              )}
            </button>
          </Tooltip>
          {HEADER_ACTIONS.map((action) => {
            const ActionIcon = action.icon;
            const actionLabel = t(action.labelKey);
            return (
              <Tooltip key={action.to} label={actionLabel}>
                <Link
                  to={action.to}
                  className={styles.headerIcon}
                  aria-label={actionLabel}
                  onClick={onClose}
                >
                  <ActionIcon aria-hidden />
                </Link>
              </Tooltip>
            );
          })}
        </div>
      </div>

      <div className={styles.scroll}>
        <AccountMenuLinkGroups onClose={onClose} />
        {hasRoleLinks && (
          <>
            <div className={styles.divider} />
            <div className={styles.grid}>
              <RoleLinks role={role} onNavigate={onClose} />
            </div>
          </>
        )}
        {/* Interface language sits with the other display preferences, as the
            last member-facing control before the maintainer-only block and the
            sign-out footer. The header's theme toggle is its pair. */}
        <div className={styles.divider} />
        <AccountLanguageRow />
        <AccountMenuControls
          demoMode={demoMode}
          available={available}
          toggle={toggle}
          role={role}
          setRole={setRole}
          canSwitch={canSwitch}
          navMode={navMode}
          setNavMode={setNavMode}
          onNavigate={onClose}
        />
      </div>

      <div className={styles.footer}>
        <QuickExitMenuItem
          className={`${styles.item} ${styles.itemButton}`}
          iconClassName={styles.itemIcon}
          labelClassName={styles.itemLabel}
        />
        <Link
          to={routes.homepage}
          className={`${styles.item} ${styles.signOut}`}
          onClick={() => {
            onSignOut();
            onClose();
          }}
        >
          <FiLogOut aria-hidden className={styles.itemIcon} />
          <span className={styles.itemLabel}>{t("nav:signOut")}</span>
        </Link>
      </div>
    </div>
  );
}

/** The member link groups in {@link AccountMenuPanel}'s scroll region, each a
 * two-column sub-grid under a divider. Split out to keep the panel under the
 * repo's 200-line-per-component limit. */
function AccountMenuLinkGroups({ onClose }: { onClose: () => void }) {
  // liveOnly and earlyAccess rows; `AccountSheet` applies the same predicate.
  const isAccountRowVisible = useAccountRowVisibility();
  const personaBadge = usePersonaBadge();
  const gettingStartedBadge = useGettingStartedBadge();
  const inviteQuotaBadge = useInviteQuotaBadge();
  const communityOfferBadge = useCommunityOwnershipOfferBadge();
  const communityOfferRowHref = useOwnershipOfferRowHref();
  // While ownership offers wait, the communities row leads to the invitations
  // page that lists them. `AccountSheet` keeps the same override.
  const hrefByRoute: Record<string, string | undefined> = {
    [routes.communities]: communityOfferRowHref,
  };
  // Live counts can't live in the static ACCOUNT_GROUPS array, so each badge
  // hook is attached to its row here, matched by `to` (see `AccountItem.badge`).
  // `AccountSheet` keeps an identical map so the two surfaces never drift.
  const badgeByRoute: Record<string, ReactNode> = {
    [routes.subprofilesDashboard]: personaBadge,
    [routes.gettingStarted]: gettingStartedBadge,
    [routes.invite]: inviteQuotaBadge,
    // PRD-514: ownership offers waiting on this member's answer.
    [routes.communities]: communityOfferBadge,
  };
  return ACCOUNT_GROUPS.map((group) =>
    group.filter(
      (item): item is AccountLinkItem =>
        !item.action && isAccountRowVisible(item) && !isComingSoonLink(item.to),
    ),
  )
    .filter((group) => group.length > 0)
    .map((group, groupIndex) => (
      <div key={group[0]?.to ?? groupIndex}>
        {groupIndex > 0 && <div className={styles.divider} />}
        <div className={styles.grid}>
          {group.map((item) => {
            const Icon = item.icon;
            const badge = item.badge ?? badgeByRoute[item.to];
            return (
              <Link
                key={item.to}
                to={hrefByRoute[item.to] ?? item.to}
                // A hint or a trailing badge needs the full row, so the label
                // never breaks mid-word in the two-up grid.
                className={[
                  styles.item,
                  (item.hintKey || badge) && styles.itemWide,
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={onClose}
              >
                <Icon aria-hidden className={styles.itemIcon} />
                <AccountItemLabel
                  labelKey={item.labelKey}
                  hintKey={item.hintKey}
                />
                {badge && <span className={styles.badgeSlot}>{badge}</span>}
              </Link>
            );
          })}
        </div>
      </div>
    ));
}
