import type { Catalog } from "../../types";

/**
 * Shared chrome for `src/shared/components/` + `src/app/`: the platform frame
 * that renders on every route (nav rails, mega-nav, footer, modals, toasts,
 * error/loading fallbacks, consent, quick exit, admin shell). `common`, `nav`,
 * and `footer` already hold some of this chrome — this namespace reuses those
 * keys (via their own `common:`/`nav:`/`footer:` prefix) wherever the exact
 * text already exists there, and only adds what those don't cover.
 */
export const shared: Catalog = {
  // Brand wordmark ("Queer" + italic "Pulse"), reused everywhere the mark
  // renders outside the main Navbar/Footer link text (Navbar/Footer/AppNav/
  // AdminSidebar/Sidebar/SystemStateShell/PageLoader/RoomLoader all render this
  // exact mark). Never translated: the tag placeholder just carries the
  // italic styling.
  "appLaunch.ariaLabel": "Opening QueerPulse",
  "appLaunch.tagline": "A queer network, rooted in Lisbon",
  "appLaunch.greeting": "{greeting}, <em>{name}</em>",
  "appLaunch.stillConnecting": "Still connecting…",
  "appLaunch.offline": "You're offline. Showing your saved feed.",
  "brand.wordmark": "Queer<em>Pulse</em>",

  // Generic loading label shared by Suspense/auth fallbacks.
  "loading.label": "Loading…",

  // Consent banner (spec 07) — ConsentBanner.tsx
  "consent.banner.ariaLabel": "Cookie and privacy choices",
  "consent.banner.title": "A quiet word about <em>cookies.</em>",
  "consent.banner.body":
    "We only store what keeps you logged in and safe by default. Error reporting stays off unless you say yes: no ads, no analytics, no profiling, ever. Change your mind any time in settings. <a>Read the policy</a>.",

  // Consent actions, shared by the banner and the preference center
  "consent.actions.rejectNonEssential": "Reject non-essential",
  "consent.actions.choose": "Choose",
  "consent.actions.accept": "Accept",
  "consent.actions.saveChoices": "Save choices",

  // Consent preference center — ConsentPreferences.tsx
  "consent.preferences.eyebrow": "Privacy",
  "consent.preferences.loadError":
    "We couldn't open your privacy choices. You may be offline. Check your connection and try again.",
  "consent.preferences.title": "Your <em>choices.</em>",
  "consent.preferences.sub":
    "Necessary cookies keep you logged in and safe. They're always on. Everything else is up to you, and you can change it any time.",
  "consent.preferences.necessary.title": "Strictly necessary",
  "consent.preferences.necessary.desc":
    "Four cookies that sign you in and keep the site safe, plus your own settings and unsent drafts stored on this device. Never used to track you.",
  "consent.preferences.necessary.alwaysOnAria": "Always on",
  "consent.preferences.rows.monitoring.title": "Error & crash reporting",
  "consent.preferences.rows.monitoring.desc":
    "Automatic diagnostics when something breaks, so we can fix it faster. Carries no advertising or profiling data.",

  // Storage disclosure — StorageDisclosure.tsx, from the one shared inventory
  // in shared/consent/storageInventory.ts that /cookies also renders.
  "consent.storage.disclose_one": "What this stores ({count} item)",
  "consent.storage.disclose_other": "What this stores ({count} items)",
  "consent.storage.kind.cookie": "Cookie",
  "consent.storage.kind.localStorage": "On your device",
  "consent.storage.kind.sessionStorage": "On your device, this tab",
  "consent.storage.kind.indexedDb": "On your device, database",
  "consent.storage.kind.cache": "On your device, offline files",
  "consent.storage.lifetime.minutes10": "10 minutes",
  "consent.storage.lifetime.minutes15": "15 minutes",
  "consent.storage.lifetime.days30": "30 days",
  "consent.storage.lifetime.days31": "31 days",
  "consent.storage.lifetime.untilCleared": "Until you clear it",
  "consent.storage.lifetime.untilTabClosed": "Until you close the tab",
  "consent.storage.lifetime.untilPostedOrCleared": "Until you post or discard",
  "consent.storage.lifetime.untilDelivered": "Until the message is delivered",
  "consent.storage.lifetime.onlyWhenOn": "Only while this is on",
  "consent.storage.accessToken.purpose":
    "Proves each request is yours. Your browser sends it, but no script can read it.",
  "consent.storage.refreshToken.purpose":
    "Renews your session so you aren't signed out mid-read. Sent only to the sign-in endpoints, never to the rest of the site.",
  "consent.storage.csrfToken.purpose":
    "A random value we compare on every write, so another site can't act as you. Takes the __Host- name on the live site.",
  "consent.storage.oauthState.purpose":
    "A one-time value that ties your Google sign-in to the tab that started it. Deleted the moment you come back.",
  "consent.storage.emailCodeRequester.purpose":
    "Ties a sign-in code to the browser that asked for it, so a code only works where it was requested.",
  "consent.storage.consentChoice.purpose":
    "This choice, and which policy version you made it under, so we don't ask again until the policy changes.",
  "consent.storage.signInProgress.purpose":
    "Short-lived values that carry you through signing in, confirming it's you again, and accepting an invite.",
  "consent.storage.displayPreferences.purpose":
    "Theme, language, navigation layout, and your accessibility settings: reduced motion, text size, spacing, focus rings, skip link.",
  "consent.storage.notificationPreferences.purpose":
    "Your notification language and whether previews are hidden, kept where the background worker can read them.",
  "consent.storage.onboarding.purpose":
    "How far you got through onboarding, and the status of a join request you're waiting on.",
  "consent.storage.drafts.purpose":
    "Anything you started writing and haven't posted: messages, forum posts, stories, job ads, listings, a community you're setting up.",
  "consent.storage.studioEpisodes.purpose":
    "Remembers which Studio episodes you played, where you stopped and your playback speed. It stays on this device and clears when you sign out.",
  "consent.storage.outbox.purpose":
    "Messages you sent while offline, held here until they reach the server, plus your per-conversation settings.",
  "consent.storage.yourLists.purpose":
    "Your saved items, connections and vouches, cached so they appear instantly. Keyed to your account on a shared device.",
  "consent.storage.dismissals.purpose":
    "Which prompts, banners and suggestions you've closed, so we don't show them again.",
  "consent.storage.readingPlace.purpose":
    "Recent searches, where you stopped reading an article, and checklists you've worked through.",
  "consent.storage.panelLayout.purpose":
    "Which filters and side panels you left open or collapsed, and whether you see your personas as cards or a list.",
  "consent.storage.calculators.purpose":
    "The figures you type into the rate board, IVA tracker and set-aside planner. They stay on your device; we never receive them.",
  "consent.storage.previewMode.purpose":
    "Whether you're browsing the demo, and the sample data that mode needs.",
  "consent.storage.offlineFiles.purpose":
    "Copies of the site's own files, so it opens fast and still works on a bad connection. No personal content.",
  "consent.storage.monitoring.purpose":
    "Nothing at all while this is off. Turn it on and our error reporter (Sentry) loads and can store a diagnostic id. No session replay, no tracing, no ad or profiling data.",
  "consent.storage.studioListening.purpose":
    "Your Studio queue and where you stopped (only with Resume where you left off on), plus the tracks you recently played and searched for. This list stays on this device and clears when you sign out or use Quick exit. A track you play for 30 seconds also counts toward the artist's anonymous total and, while your listening history is on, goes to your private history, which you can pause or clear on Your listening.",
  "consent.storage.studioListeningSettings.purpose":
    "Your Studio listening switches on this device: Resume where you left off and Single-key shortcuts.",
  "consent.storage.studioRail.purpose":
    "Where you scrolled your Studio playlists and how you sorted them, for this tab only.",
  "consent.storage.studioTaste.purpose":
    "A temporary copy of the genres and moods you picked in the Studio welcome. The demo uses it, and it moves an older choice made on this device to your account once, then it is removed. It also clears when you sign out or use Quick exit.",
  "consent.storage.studioWelcomeSeen.purpose":
    "A temporary note that you have seen the Studio welcome. The demo uses it, and it moves an older note made on this device to your account once, then it is removed. It holds only your account id and clears when you use Quick exit.",

  // Feedback: PageLoader / RouteFallback / ErrorFallback / RoomLoader
  "feedback.errorFallback.title": "Something broke on our <em>end</em>",
  "feedback.errorFallback.eyebrow": "Page error",
  "feedback.errorFallback.lead":
    "A fault in our code stopped this page from loading. It happens rarely, and it's ours to fix.",
  "feedback.errorFallback.assure.safe.title": "Nothing you saved is lost",
  "feedback.errorFallback.assure.safe.body":
    "Posts, messages and anything else already sent to us are untouched.",
  "feedback.errorFallback.assure.notYou.title": "You don't need to do anything",
  "feedback.errorFallback.assure.notYou.body":
    "We're already working on a fix.",
  "feedback.errorFallback.assure.retry.title": "A second try usually works",
  "feedback.errorFallback.assure.retry.body":
    "Most glitches like this clear on a retry or a fresh load.",
  "feedback.errorFallback.tryAgain": "Try again",
  "feedback.errorFallback.reload": "Reload the page",
  "feedback.errorFallback.retryHint":
    "That didn't clear it. If a reload doesn't either, head home and tell us what happened.",
  "feedback.errorFallback.contact": "Tell us what happened",
  "feedback.errorFallback.reference": "Reference: {referenceId}",

  // LoadErrorState — the shared "we couldn't load this" panel. Distinct from
  // errorFallback (a crashed boundary): the request failed and is worth
  // retrying, and it must never be rendered as an empty state.
  "loadError.title": "We couldn't load <em>this</em>",
  "loadError.body":
    "The request didn't come back. This one is on us. Try again in a moment.",
  "loadError.retryingCta": "Trying again…",
  "loadError.retryCta": "Try again",

  "feedback.roomLoader.ariaLabel": "Getting your feed ready",
  "feedback.roomLoader.title": "Finding your <em>people</em>",
  "feedback.roomLoader.caption": "Saying hi to everyone…",
  "feedback.roomLoader.credit":
    "Illustrations: Micah by Micah Lanier, CC BY 4.0",
  "feedback.roomLoader.ready": "Your feed is ready",
  "feedback.roomLoader.steps.signingIn": "Signing you in",
  "feedback.roomLoader.steps.catchingUp": "Catching up on new events",
  "feedback.roomLoader.steps.liningUpFeed": "Lining up your feed",

  // Auth session-load failure (AuthProvider.tsx sets a code, AuthErrorToast.tsx
  // resolves it — AuthProvider itself sits above I18nProvider in the provider
  // tree, so it cannot call t() directly).
  "auth.error.server":
    "We couldn't load your account. QueerPulse's server hit an error ({status}). It's on us. Try again in a moment.",
  "auth.error.network":
    "We couldn't reach QueerPulse to load your account. Check your connection and try again in a moment.",
  "auth.error.expired":
    "Your session expired. Please sign in again to pick up where you left off.",
  // Role or capability bounce to the feed (StaffOnlyBounceToast.tsx).
  "auth.gate.noAccess": "Your account doesn't have access to that page.",

  // Provider-level fallback error toasts (ProfileProvider.tsx / SocialProvider.tsx)
  "profile.saveError": "We couldn't save your profile. Please try again.",
  "social.blockError": "We couldn't update that block. Please try again.",
  "social.genericError": "We couldn't update that. Please try again.",

  // AppNav (logged-in top bar) — links not already covered by nav:members/nav:communities

  // AccountMenu
  "accountMenu.items.profile": "Profile",
  "accountMenu.items.connections": "Connections",
  // ACQ-08 — the member-minted invite flow's home in the account menu, with a
  // live count of unspent invites attached by `useInviteQuotaBadge`.
  "accountMenu.items.invite": "Invite someone",
  "accountMenu.items.messages": "Messages",
  "accountMenu.items.work": "Work",
  // Personas discovery Phase 5, Moment 3 — the "Your personas" row (badge via
  // usePersonaBadge). Separate from `accountMenu.items.subprofiles` above,
  // which is a pre-existing, differently-worded entry.
  "accountMenu.items.personas": "Your personas",
  // The account menu's own name for Communities. PT needs a shorter label
  // than `nav:communities` in the menu's narrow columns; EN keeps the nav's.
  "accountMenu.items.communities": "Communities & Collectives",
  "accountMenu.items.events": "Events",
  "accountMenu.items.cards": "Membership cards",
  "accountMenu.items.drafts": "Drafts",
  "accountMenu.items.saved": "Saved",
  "accountMenu.items.settings": "Settings",
  "accountMenu.items.darkMode": "Dark mode",
  "accountMenu.items.lightMode": "Light mode",
  "accountMenu.items.gettingStarted": "Getting started",
  "accountMenu.items.installApp": "Install the app",
  "accountMenu.items.reports": "Your reports",
  "accountMenu.items.help": "Help",
  "accountMenu.hints.personas": "Profiles for the work you do",
  "accountMenu.hints.invite": "Monthly invites to bring people in",
  // Pulse Live (quizshow) row, shown only to members holding the early-access
  // grant (plus demo and `pnpm dev`) until launch.
  "accountMenu.items.pulseLive": "Pulse Live",
  "accountMenu.hints.pulseLive": "Join or host quiz games, early access",
  "installAppModal.title": "Install the app",
  "installAppModal.sub":
    "Add QueerPulse to your home screen in a few taps. Same app, no app store.",
  "installAppModal.inAppNote":
    "Apps like Instagram open links in their own browser, and that browser can't install apps. Open this page in your phone's browser first.",
  "installAppModal.copyLink": "Copy link",
  "installAppModal.installFailed":
    "Your browser didn't open its install dialog. Use these steps instead.",
  "installAppModal.linkCopied": "Link copied",
  "installAppModal.copyLinkUnsupported":
    "This in-app browser doesn't let pages copy links. Use its menu to open this page in your browser.",
  "installAppModal.copyLinkBlocked":
    "The app blocked this page from using your clipboard. Use its menu to open this page in your browser.",
  "accountMenu.ariaLabel": "Account menu",
  "accountMenu.header.subtitle": "Profile & account",
  "accountSheet.title": "Your account",
  // ProfileInviteCard — the quiet invite strip at the foot of a member's own
  // profile (ACQ-08). Lives in `shared:` beside `accountMenu.*` because the two
  // are one entry-point pair. Never rendered with nothing left to give, so
  // there is no zero case here.
  "inviteCard.ariaLabel": "Your invites",
  "inviteCard.title_one": "{count} invite left this month",
  "inviteCard.title_other": "{count} invites left this month",
  "inviteCard.body": "Bring in someone you'd want here.",
  "inviteCard.resets_one": "The allowance resets tomorrow.",
  "inviteCard.resets_other": "The allowance resets in {count} days.",
  "inviteCard.resets_zero": "The allowance resets today.",
  "inviteCard.cta": "Invite someone",
  "accountSheet.viewProfile": "View profile",
  "accountMenu.staff.magazineEditor": "Magazine editor",
  "accountMenu.staff.magazineWriter": "Writer workspace",
  "accountMenu.staff.admin": "Admin",
  "accountMenu.staff.vj": "VJ",
  "accountMenu.staff.culturalProduction": "Cultural Production",
  "accountMenu.mod.modTools": "Mod tools",
  "accountMenu.controls.populatePlatform": "Populate platform",
  "accountMenu.controls.on": "On",
  "accountMenu.controls.off": "Off",
  "accountMenu.controls.noApi": "No API",
  "accountMenu.controls.actingAs": "Acting as",
  "accountMenu.controls.simulatedRoleAria": "Simulated team role",
  "accountMenu.controls.roleStaff": "Staff",
  "accountMenu.controls.roleMod": "Mod",
  "accountMenu.controls.roleMember": "Member",
  "accountMenu.controls.navigation": "Navigation",
  "accountMenu.controls.navigationLayoutAria": "Navigation layout",
  "accountMenu.controls.navTopBar": "Top bar",
  "accountMenu.controls.navSidebar": "Sidebar",

  // AdminRoleSwitcher
  "adminRoleSwitcher.avatarPlaceholderAria": "Account avatar",
  "adminRoleSwitcher.roleStaffAdmin": "Staff admin",
  "adminRoleSwitcher.roleCommunityMod": "Community mod",
  "adminRoleSwitcher.scopeAll": "All communities",
  "adminRoleSwitcher.scopeStewarded": "Stewarded spaces",
  "adminRoleSwitcher.yourRoles": "Your roles",
  "adminRoleSwitcher.staffOversight": "Platform-wide oversight",
  "adminRoleSwitcher.communitiesYouSteward": "Communities you steward",
  "adminRoleSwitcher.toastNowStaff": "Now acting as Staff admin",

  // AdminShell
  "adminShell.toggleTheme": "Toggle theme",
  "adminShell.alerts": "Alerts",
  "adminShell.alertsWaiting": "Alerts, {count} waiting",
  // Admin command palette (Cmd/Ctrl+K inside the console)
  "adminShell.palette.trigger": "Jump to a page",
  "adminShell.palette.placeholder": "Search admin pages",
  "adminShell.palette.empty": "No admin page matches {query}",
  "adminShell.palette.hintMac": "⌘K",
  "adminShell.palette.hintOther": "Ctrl K",
  // Alerts popover under the top bar's bell
  "adminShell.alerts.title": "Waiting on staff",
  "adminShell.alerts.empty": "Nothing is waiting on you",
  "adminShell.alerts.unavailable": "Count unavailable",
  "adminShell.alerts.open": "Open {label}",

  // AdminSidebar
  "adminSidebar.badge": "Admin",
  "adminSidebar.navLabel": "Admin sections",
  "adminSidebar.backToPlatform": "Back to platform",
  // Collapsed rail. The name of each control moves into a tooltip beside its
  // icon, so these two are the only strings the fold itself adds.
  "adminSidebar.homeAria": "QueerPulse admin home",
  "adminSidebar.collapseRail": "Collapse menu",
  "adminSidebar.expandRail": "Expand menu",
  "adminSidebar.search.results_one": "{count} page",
  "adminSidebar.search.results_other": "{count} pages",

  // AdminAccountMenu — the staff account control at the foot of the rail.
  // "Your access" summarises the account tier plus any additive staff grants;
  // for an admin the grants are the whole catalogue, so it reads "Every admin
  // area" instead of listing them.
  "adminSidebar.account.accessHeading": "Your access",
  // Only the "member" tier needs its own key: the admin/moderator labels are
  // reused from `adminRoleSwitcher.role*` so the rail's two ends never drift.
  "adminSidebar.account.tierMember": "Member",
  "adminSidebar.account.allAreas": "Every admin area",
  "adminSidebar.account.profile": "My profile",
  "adminSidebar.account.settings": "Account settings",
  "adminSidebar.account.sessions": "Active sessions",

  // adminNav.data.ts — ADMIN_NAV item labels (STEWARDED + ADMIN_PROFILE stay
  // English: in live mode those are the moderator's real communities/role,
  // fetched data, not platform chrome).
  // Collapsible section headings. `pendingSuffix` is visually hidden: it only
  // gives the rolled-up count on a collapsed heading a meaning when read aloud.
  "adminNav.sections.trust": "Trust & safety",
  "adminNav.sections.people": "People & access",
  "adminNav.sections.communities": "Communities",
  "adminNav.sections.directory": "Directory",
  "adminNav.sections.editorial": "Editorial",
  "adminNav.sections.partners": "Partners & recognition",
  "adminNav.sections.site": "Site content",
  "adminNav.sections.platform": "Platform",
  "adminNav.pendingSuffix": "pending",

  "adminNav.items.overview": "Overview",
  "adminNav.items.featureUsage": "Feature usage",
  "adminNav.items.landing": "Landing page",
  "adminNav.items.pressKit": "Press kit",
  "adminNav.items.marketingVideos": "Marketing",
  "adminNav.items.logoConcepts": "Logo concepts",
  "adminNav.items.queues": "All queues",
  "adminNav.items.moderation": "Moderation",
  "adminNav.items.musicEvents": "Music events",
  "adminNav.items.leads": "Leads",
  "adminNav.items.culturalProduction": "Cultural Production",
  "adminNav.items.forumReview": "Forum review",
  "adminNav.items.staff": "Staff & roles",
  "adminNav.items.concerns": "Concerns",
  "adminNav.items.intakes": "Intakes & messages",
  "adminNav.items.safeSpaces": "Safe spaces",
  "adminNav.items.topics": "Topics",
  "adminNav.items.studio": "Studio discovery",
  "adminNav.items.listings": "Listings",
  // `/admin/listings/new`: staff authoring a listing for a place that
  // has not joined yet.
  "adminNav.items.listingNew": "Add a listing",
  "adminNav.items.housingListings": "Housing review",
  "adminNav.items.media": "Uploaded files",
  "adminNav.items.invites": "Invites",
  "adminNav.items.changemakerNominations": "Nominations",
  "adminNav.items.ambassadors": "Ambassadors",
  "adminNav.items.commissionInterests": "Commissions",
  "adminNav.items.readingGroupProposals": "Reading groups",
  "adminNav.items.guideFeedback": "Guide feedback",
  "adminNav.items.magazineSubmissions": "Submissions",
  "adminNav.items.writerApplications": "Writer applications",
  "adminNav.items.partnerships": "Partnerships",
  "adminNav.items.verifications": "Verifications",
  "adminNav.items.orgTiers": "Partnership tiers",
  "adminNav.items.resourceGuides": "Resource guides",
  "adminNav.items.glossary": "Glossary",
  "adminNav.items.resourceListings": "Resource listings",
  "adminNav.items.resourceSuggestions": "Resource suggestions",
  "adminNav.items.communityTagRequests": "Community tag requests",
  "adminNav.items.communitySpaceRequests": "Space requests",
  "adminNav.items.creatorDrafts": "Creator drafts",
  "adminNav.items.housingGroups": "Housing groups",
  "adminNav.items.housingCoops": "Housing co-ops",
  // Reused by footer.data.ts BASE_LINKS and navMenus.ts About > Mission column.
  "adminNav.items.governance": "Governance",
  "adminNav.items.roadmap": "Roadmap",
  "adminNav.items.reports": "Reports",
  "adminNav.items.systemAccounts": "System accounts",
  "adminNav.items.officialMessages": "Official messages",
  "adminNav.items.earlyAccess": "Early access",

  // errorHandling.ts / errorMessage.ts — API failure copy, resolved through
  // setQueryErrorTranslator so non-React modules can stay i18n-aware.
  "apiError.server": "Something went wrong on our end. Please try again.",
  "apiError.forbidden": "You don't have access to that.",
  "apiError.accountRestricted":
    "You can't do that while a moderation restriction is in effect. You can appeal it from Safety, under Appeal a decision.",
  "apiError.generic": "Something went wrong.",
  "apiError.genericRetry": "Something went wrong. Please try again.",
  "apiError.tryAgainTail": " Please try again.",
  // Two-line error toasts: a short title plus the reason or the next step.
  "apiError.toast.serverTitle": "Something went wrong on our end",
  "apiError.toast.serverDetail": "Please try again in a moment.",
  "apiError.toast.failedTitle": "That didn't go through",
  "apiError.toast.genericTitle": "Something went wrong",
  "apiError.toast.retryDetail": "Please try again.",
  "apiError.toast.offlineTitle": "You're offline",
  "apiError.toast.offlineDetail": "Check your connection and try again.",
  "apiError.toast.forbiddenTitle": "You don't have access to that",
  "apiError.toast.restrictedTitle": "A moderation restriction is in effect",
  "apiError.toast.restrictedDetail":
    "You can appeal it from Safety, under Appeal a decision.",
  "apiError.reasonInvalid":
    "Some details weren't accepted. Check them and try again.",
  "apiError.reasonConflict":
    "This changed or already exists. Refresh and try again.",
  "apiError.reasonGone": "This is no longer available.",
  "apiError.reasonTooLarge": "That's too large to send.",
  "apiError.reasonRateLimited":
    "Too many attempts. Wait a moment and try again.",
  // Cause lines from causeErrorKey.ts: each names why an action failed and
  // what to do next. Features resolve them with t(copy.key, copy.values).
  "apiError.noConnection":
    "Your request didn't reach our servers. Check your connection and try again.",
  "apiError.timedOut":
    "Our servers took too long to answer, so we can't tell whether that went through. Refresh to check before you try again.",
  "apiError.signedOut": "Your session ended. Sign in again and try once more.",
  "apiError.notActive":
    "Only active members can do this, and your account isn't active right now. Write to us if that seems wrong.",
  "apiError.securityCheck":
    "The security check for this page expired before your request was sent. Copy what you wrote, reload the page and try again.",
  "apiError.notFound":
    "We couldn't find that. It may have been removed or moved. Refresh the page to see what's there now.",
  "apiError.serverFault":
    "Our servers hit an error on our side. Give it a moment and try again.",
  "apiError.refused":
    "Our servers refused that with error {status}. Try again in a moment, and write to us if it keeps happening.",

  // PullToRefresh live region

  // deviceUserAgent.ts

  // BackToSettingsLink
  "backToSettingsLink.label": "Back to settings",

  // Sidebar (left-rail nav)
  "sidebar.ariaPrimary": "Primary",
  "sidebar.collapseAll": "Collapse all",
  "sidebar.ariaSections": "Sections",

  // SidebarFooter
  "sidebarFooter.collapse": "Collapse",
  "sidebarFooter.expandAria": "Expand sidebar",
  "sidebarFooter.collapseAria": "Collapse sidebar",

  // SkipToContentLink
  "skipToContent.label": "Skip to main content",

  // RouteAnnouncer (app/RouteAnnouncer.tsx) — the polite live region that
  // speaks each route change. Used only when the incoming page names itself
  // neither through <PageMeta> nor through an <h1>.
  "routeAnnouncer.pageLoaded": "Page loaded",

  // Avatar
  "avatar.verified": "Verified member",

  // HubBackLink
  "hubBackLink.backTo": "Back to {label}",

  // ExpandableText — the toggle under a long bio or review folded down to a
  // few lines. Deliberately the conventional wording: readers already know
  // what it does from every other site they use.
  "expandableText.readMore": "Read more",
  "expandableText.showLess": "Show less",

  // Modal / ModalSheet
  "modal.close": "Close",

  // Toast — dismiss (close) affordance on each toast
  "toast.dismiss": "Dismiss",

  // SearchInput
  "searchInput.placeholder": "Search…",
  "searchInput.clearAria": "Clear search",

  // Select — unified searchable dropdown
  // The "Refine" drawer and the active-filter chips under it, shared by
  // every filter bar that keeps its controls behind one toggle.
  "refine.label": "Refine",
  "filters.activeLabel": "Filtered by",
  "filters.clearAll": "Clear all",
  "filters.remove": "Remove filter",
  "select.placeholder": "Select…",
  "select.searchPlaceholder": "Type to filter…",
  "select.noResults": "No matches",
  "select.clear": "Clear selection",
  "select.loading": "Loading…",
  "select.multiSummary": "{count} selected",

  // ComingSoon
  "comingSoon.label": "Coming soon",

  // SuccessPanel
  "successPanel.done": "Done",

  // ConfirmDialog — default footer actions (callers usually pass their own)
  "confirmDialog.cancel": "Cancel",
  "confirmDialog.confirm": "Confirm",

  // LeaveConfirmProvider: the unsaved-changes dialog shown before navigating away
  "leaveConfirm.title": "Leave without saving?",
  "leaveConfirm.leave": "Leave",
  "leaveConfirm.stay": "Keep editing",
  "leaveConfirm.saveAndLeave": "Save and leave",

  // SaveButton — visible/aria label for the bookmark toggle
  "saveButton.save": "Save",
  "saveButton.saved": "Saved",

  // Stars — read-only rating accessible label
  "stars.ariaLabel": "{value} out of {max} stars",

  // MemberSelectList: empty search result and the picked group
  "memberSelect.noResults": "No matches",
  "memberSelect.searching": "Looking...",
  "memberSelect.pickedGroup": "Picked",

  // VisibilityBadge
  "visibilityBadge.open": "Open to connect",
  "visibilityBadge.network": "Network only",
  "visibilityBadge.private": "Private",
  "visibilityBadge.titleTemplate": "Visibility: {label}",

  // StaffBadge
  "staffBadge.admin.long": "QueerPulse Staff",
  "staffBadge.admin.short": "Staff",
  "staffBadge.moderator.long": "QueerPulse Mod",
  "staffBadge.moderator.short": "Mod",
  // Badged staff grants: a member handed one domain of the platform to run.
  // One label each, at both badge sizes, saying plainly what the person
  // decides, because the reader is usually a member whose listing, piece or
  // community they just decided on.
  "staffBadge.grant.magazineEditor": "Magazine Editor",
  "staffBadge.grant.housingModerator": "Housing Moderator",
  "staffBadge.grant.directoryModerator": "Directory Moderator",
  "staffBadge.grant.resourceCurator": "Resource Curator",
  "staffBadge.grant.editorial": "Editorial Team",
  "staffBadge.grant.communities": "Communities Team",
  "staffBadge.grant.musicManagerProducer": "Music manager & producer",
  "ambassador.tag.short": "Ambassador",
  "ambassador.tag.long": "QueerPulse Ambassador",
  "ambassador.tag.meta": "Since {since} · {focus}",
  "ambassador.focus.trans_health": "Trans health",
  "ambassador.focus.sexual_health": "Sexual health",
  "ambassador.focus.mental_health": "Mental health",
  "ambassador.focus.disability_and_access": "Disability and accessibility",
  "ambassador.focus.neurodivergence": "Neurodivergence",
  "ambassador.focus.harm_reduction": "Harm reduction and recovery",
  "ambassador.focus.violence_support": "Support after violence",
  "ambassador.focus.bi_and_pan": "Bi and pan visibility",
  "ambassador.focus.asexual_and_aromantic": "Ace and aro",
  "ambassador.focus.intersex": "Intersex inclusion",
  "ambassador.focus.people_of_colour": "Queer people of colour",
  "ambassador.focus.housing": "Housing",
  "ambassador.focus.legal_support": "Legal and paperwork help",
  "ambassador.focus.work_and_careers": "Work and careers",
  "ambassador.focus.queer_business": "Queer-owned business",
  "ambassador.focus.parents_and_families": "Parents and families",
  "ambassador.focus.education": "Education and schools",
  "ambassador.focus.youth": "Youth",
  "ambassador.focus.elders": "Elders",
  "ambassador.focus.migrants_and_refugees": "Migrants and refugees",
  "ambassador.focus.faith_and_spirituality": "Faith and spirituality",
  "ambassador.focus.newcomers": "Welcoming newcomers",
  "ambassador.focus.events_and_hosting": "Events and hosting",
  "ambassador.focus.nightlife_safety": "Nightlife safety",
  "ambassador.focus.online_safety": "Online safety and privacy",
  "ambassador.focus.sport": "Sport",
  "ambassador.focus.arts_and_culture": "Arts and culture",
  "ambassador.focus.rights_and_activism": "Rights and activism",

  // ImageSlot
  "imageSlot.placeholder": "Image",

  // MegaNav / MegaNavDrawer / Sidebar — accessible name for the open flyout panel
  "megaNav.panelAria": "{menu} menu",
  "megaNav.footer.accessibility": "Accessibility",
  "megaNav.footer.emergency": "Emergency resources",

  // MegaNav — Community
  "megaNav.community.title": "Community",
  "megaNav.community.subtitle": "People, events & places",
  "megaNav.community.feature.eyebrow": "Community",
  "megaNav.community.feature.title": "Find your people.",
  "megaNav.community.feature.body":
    "A member directory, forums, and events: the everyday connective tissue of the network.",
  "megaNav.community.feature.cta": "Browse members",
  "megaNav.community.featurePublic.eyebrow": "Community",
  // Shown to logged-out visitors while the members directory is gated. Points
  // at the safe-spaces hub (how verification works + the delisting wall), the
  // public half of the Discover column.
  "megaNav.community.featurePublic.title": "How we verify local spaces.",
  "megaNav.community.featurePublic.body":
    "Every listing is reviewed before it earns the verified badge. See how it works, and which spaces have been delisted.",
  "megaNav.community.featurePublic.cta": "See how verification works",
  "megaNav.community.col.people.head": "People",
  "megaNav.community.col.people.membersDirectory": "Members directory",
  "megaNav.community.col.people.professionalDirectory":
    "Professional directory",
  "megaNav.community.col.people.topics": "Topics",
  "megaNav.community.col.people.dating": "Dating",
  "megaNav.community.col.gather.events": "Events",
  "megaNav.community.col.organise.activismVolunteering":
    "Activism & Volunteering",
  "megaNav.community.col.organise.changeMakers": "Change Makers",
  "megaNav.community.col.discover.head": "Discover",
  // "Local Business directory": keep this in sync with the global-search
  // entry (search.data.ts) and the PWA manifest shortcut (vite.config.ts),
  // which all name the same page.
  "megaNav.community.col.discover.businessDirectory":
    "Local Business directory",
  "megaNav.community.col.discover.housing": "Housing",
  "megaNav.community.col.discover.partners": "Partners",
  "megaNav.community.col.gatheringsPlaces.head": "Events & places",

  // mobileNav.data.ts: sheet-only labels and subtitles.
  "mobileNav.label.studio": "Studio",
  "mobileNav.label.cinema": "Cinema",
  "mobileNav.subtitle.about": "Who we are and how to reach us",
  // mobileNav.data.ts: one-line description under each "More" sheet tile.
  "mobileNav.desc.members": "Find people near you",
  "mobileNav.desc.professionals": "Queer pros and services",
  "mobileNav.desc.forum": "Ask, share and talk",
  "mobileNav.desc.events": "What's on this week",
  "mobileNav.desc.activism": "Causes that need hands",
  "mobileNav.desc.businesses": "Queer-friendly places",
  "mobileNav.desc.housing": "Rooms and flatmates",
  "mobileNav.desc.resources": "Guides for health and rights",
  "mobileNav.desc.magazine": "Essays, interviews, reviews",
  "mobileNav.desc.studio": "Music by queer artists",
  "mobileNav.desc.cinema": "Queer film to watch",
  "mobileNav.desc.about": "Our mission and how we run",
  "mobileNav.desc.help": "Answers to common questions",
  "mobileNav.desc.contact": "Get in touch with our team",

  // MegaNav — Resources
  "megaNav.resources.title": "Resources",
  "megaNav.resources.subtitle": "Health, safety, library",
  "megaNav.resources.feature.eyebrow": "Support",
  "megaNav.resources.feature.title": "Help when you need it.",
  "megaNav.resources.feature.body":
    "Health, safety, and rights, plus a library to learn at your own pace.",
  "megaNav.resources.feature.cta": "Open the library",
  "megaNav.resources.col.health.head": "Health & safety",
  "megaNav.resources.col.health.mentalHealth": "Mental Health",
  "megaNav.resources.col.health.sexualHealth": "Sexual Health",
  "megaNav.resources.col.health.transHealthcare": "Trans Healthcare",
  "megaNav.resources.col.health.wellbeingHub": "Wellbeing Hub",
  "megaNav.resources.col.safety.safetyGuide": "Safety Guide",
  "megaNav.resources.col.learn.head": "Learn & belong",
  "megaNav.resources.col.learn.resourceLibrary": "Resource Library",
  "megaNav.resources.col.learn.guideIndex": "All guides A–Z",
  "megaNav.resources.col.learn.transNbHub": "Trans & NB Hub",
  "megaNav.resources.col.learn.comingOut": "Coming Out",
  "megaNav.resources.col.learn.familyParenting": "Family & parenting",
  "megaNav.resources.col.learn.forCaregivers": "For caregivers",

  // MegaNav — Culture
  "megaNav.culture.title": "Culture",
  "megaNav.culture.subtitle": "Read, watch, create",
  "megaNav.culture.feature.eyebrow": "The Magazine",
  "megaNav.culture.feature.title": "Read the new issue.",
  "megaNav.culture.feature.body":
    "Essays, interviews, reviews and reportage from the community, published the first of every month.",
  "megaNav.culture.feature.cta": "Open Issue 18",
  "megaNav.culture.col.magazine.head": "The Magazine",
  "megaNav.culture.col.magazine.currentIssue": "Current issue",
  "megaNav.culture.col.magazine.allIssues": "All issues",
  // PRD-101 — replaces the retired "Stories" entry, which pointed at
  // `/magazine/story`: a legacy path that redirected to one hardcoded mock
  // slug and hit the "Article not found" wall in live mode.
  "megaNav.culture.col.magazine.sections": "Browse by section",
  "megaNav.culture.col.magazine.writeForUs": "Write for us",
  "megaNav.culture.col.screenSound.cinema": "Cinema · queer film",
  "megaNav.culture.col.makers.head": "Makers & Scene",
  "megaNav.culture.col.makers.studio": "Studio · queer music",
  "megaNav.culture.col.makers.platforms": "Platforms",
  "megaNav.culture.col.makers.readingGroups": "Book clubs",
  "megaNav.culture.col.makers.lisbonScene": "Lisbon scene & radio",

  // MegaNav — Work
  "megaNav.work.title": "Work",
  "megaNav.work.subtitle": "Career & economy",
  "megaNav.work.feature.eyebrow": "Your workspace",
  "megaNav.work.feature.title": "Your Work, in one place.",
  "megaNav.work.feature.body":
    "Track applications, mentors, and grants, and show up to work exactly as yourself.",
  "megaNav.work.feature.cta": "Open your workspace",
  "megaNav.work.col.career.head": "Career",
  "megaNav.work.col.career.yourWork": "Your Work",
  "megaNav.work.col.career.jobBoard": "Job Board",
  "megaNav.work.col.career.mentorship": "Mentorship",
  "megaNav.work.col.career.employerReviews": "Employer Reviews",
  "megaNav.work.col.economy.head": "Economy",
  "megaNav.work.col.economy.skillsExchange": "Skills Exchange",
  "megaNav.work.col.economy.solidarityPricing": "Solidarity Pricing",
  "megaNav.work.col.economy.grants": "Funding & grants",
  "megaNav.work.col.economy.howItWorks": "How our economy works",
  "megaNav.work.col.economy.offerSkill": "Offer a skill",

  // MegaNav — About
  "megaNav.about.title": "About",
  "megaNav.about.subtitle": "The platform & legal",
  "megaNav.about.feature.eyebrow": "About",
  "megaNav.about.feature.title": "What QueerPulse is.",
  "megaNav.about.feature.body":
    "Our mission, how we're governed, and the legal small print.",
  "megaNav.about.feature.cta": "About QueerPulse",
  "megaNav.about.col.mission.head": "Mission & governance",
  "megaNav.about.col.mission.aboutQueerPulse": "About QueerPulse",
  "megaNav.about.col.using.head": "Using QueerPulse",
  "megaNav.about.col.using.helpFaq": "Help & FAQ",
  "megaNav.about.col.using.roadmap": "Roadmap",
  "megaNav.about.col.using.forOrganisations": "For organisations",
  "megaNav.about.col.legal.head": "Legal & press",
  "megaNav.about.col.legal.privacyPolicy": "Privacy Policy",
  "megaNav.about.col.legal.termsOfUse": "Terms of Use",
  // Same route + phrasing as marketing:privacy.related.dataRequestLabel —
  // kept in "shared" (not "marketing") since MegaNav is part of the always-
  // mounted shell and can't wait on a lazy namespace chunk.
  "megaNav.about.col.legal.dataRequest": "Request your data",
  /** LG-01: the published accessibility statement at /policies/accessibility. */
  "megaNav.about.col.legal.accessibility": "Accessibility statement",
  "megaNav.about.col.legal.pressKit": "Press Kit",
  // Reused by footer.data.ts BASE_LINKS.
  "megaNav.about.col.legal.contact": "Contact",

  // footer.data.ts — COLUMNS/BASE_LINKS not already covered by nav:/megaNav:
  // reuse above (heading "Community" reuses megaNav.community.title; heading
  // "Members" + link "Members" reuse nav:members).
  "footerData.col.lisbonLife.head": "Lisbon Life",
  "footerData.col.lisbonLife.housingBoard": "Housing Board",
  "footerData.col.whoItsFor.head": "Who it's for",
  "footerData.col.whoItsFor.businesses": "Small businesses",
  "footerData.col.whoItsFor.communities": "Communities",
  "footerData.col.whoItsFor.performers": "Performers",
  "footerData.col.whoItsFor.practitioners": "Practitioners",
  "footerData.col.support.head": "Support",
  "footerData.col.support.therapistDirectory": "Therapist Directory",
  "footerData.col.support.legalAid": "Legal Aid",
  "footerData.col.support.hateCrimeGuide": "Hate Crime Resources",
  "footerData.col.support.reportSafety": "Report & Safety",
  "footerData.col.members.guideLibrary": "Guide Library",
  "footerData.base.privacy": "Privacy",
  "footerData.base.cookies": "Cookies",
  "footerData.base.guidelines": "Community guidelines",
  // LG-01. The short legal-row form. The meganav carries the longer
  // "Accessibility statement" under megaNav.about.col.legal.accessibility,
  // the same split as Privacy / Privacy Policy above.
  "footerData.base.accessibility": "Accessibility",
  "footerData.base.security": "Security",
  "footerData.base.imprint": "Legal notice",

  // Shown as an error toast when a live intake-form submission
  // (grant/suggest-edit/sober-host/panel/incubator) fails to reach the backend.
  "intake.errorToast":
    "We couldn't send that just now. Please try again in a moment.",
  // The cause-aware form of intake.errorToast: this title on the toast, and
  // the causeErrorKey(error) line as its detail.
  "intake.errorTitle": "We couldn't send your form",

  // mediaRef.* — category labels for a `MediaReference.type`
  // (shared/media/mediaReferences.ts), read by both the My-uploads pane
  // and the admin media console to describe where an uploaded image is
  // in use.
  "mediaRef.profile-photo": "Profile photo",
  "mediaRef.showcase": "Showcase",
  "mediaRef.story-cover": "Story cover",
  "mediaRef.event-photo": "Event",
  "mediaRef.event-cover": "Event",
  "mediaRef.group-avatar": "Group chat",
  "mediaRef.listing": "Listing",
  "mediaRef.listing-menu": "Listing menu",
  "mediaRef.persona-avatar": "Persona",
  "mediaRef.persona-cover": "Persona",
  "mediaRef.persona-item": "Persona",
  "mediaRef.community-post": "Community post",
  "mediaRef.community-cover": "Community",
  "mediaRef.community-avatar": "Community",
  "mediaRef.card-crest": "Members card",
  "mediaRef.card-background": "Members card",
  "mediaRef.cinema-cover": "Cinema title",
  "mediaRef.cinema-collection-cover": "Cinema collection",
  "mediaRef.cinema-submission-poster": "Cinema submission poster",
  "mediaRef.cinema-caption": "Cinema caption file",
  "mediaRef.studio-cover": "Studio release cover",
  "mediaRef.persona-post": "Persona update",
  "mediaRef.quizshow-question": "Live game question",
  "mediaRef.quizshow-game-question": "Pulse Live game question",
  "mediaRef.quizshow-template-question": "Quiz template question",
  "mediaRef.landlord": "Landlord",
  "mediaRef.company-work": "Company",
  "mediaRef.housing": "Housing",
  "mediaRef.magazine-author": "Magazine author",
  "mediaRef.changemaker": "Changemaker",
  "mediaRef.collection": "Collection",
  "mediaRef.magazine-article": "Magazine article",
  "mediaRef.magazine-deck": "Magazine deck",
  "mediaRef.message-photo": "Conversation",
  "mediaRef.press-contact": "Press contact",
  "mediaRef.sticker": "Sticker",
  "mediaRef.vj-clip": "VJ clip",
  "mediaRef.vj-thumbnail": "VJ clip preview",
  "mediaRef.vj-preview": "VJ clip animated preview",

  // calendar.* keys, for the shared APG-compliant Calendar/DatePicker
  // primitive (Calendar.tsx, CalendarCell.tsx, CalendarHeader.tsx,
  // DatePicker.tsx, RangeCalendar.tsx).
  "calendar.chooseDate": "Choose date",
  "calendar.chooseTime": "Choose time",
  "calendar.chooseMonth": "Choose month",
  "calendar.chooseRange": "Choose date range",
  "calendar.prevMonth": "Previous month",
  "calendar.nextMonth": "Next month",
  "calendar.prevYear": "Previous year",
  "calendar.nextYear": "Next year",
  "calendar.today": "Today",
  "calendar.clear": "Clear",
  "calendar.monthLabel": "Month",
  "calendar.yearLabel": "Year",
  "calendar.startDate": "Start date",
  "calendar.endDate": "End date",
  "calendar.segment.day": "Day",
  "calendar.segment.month": "Month",
  "calendar.segment.year": "Year",
  "calendar.segment.hour": "Hour",
  "calendar.segment.minute": "Minute",
  "calendar.segment.meridiem": "AM/PM",
  "calendar.state.today": "today",
  "calendar.state.selected": "selected",
  "calendar.state.unavailable": "unavailable",
  "calendar.preset.today": "Today",
  "calendar.preset.tomorrow": "Tomorrow",
  "calendar.preset.nextWeek": "Next week",
  // TimeOptionsList: the clickable list of times behind the clock trigger.
  // The duration strings are three separate patterns, each naming the units
  // it carries, so a translator can order those units for their own language.
  "calendar.timeOptions": "Times",
  "calendar.durationHours": "{hours}h",
  "calendar.durationMinutes": "{minutes}m",
  "calendar.durationHoursMinutes": "{hours}h {minutes}m",
  "calendar.durationFromStart": "+{duration}",
  // A span that crosses calendar days (`formatSpanDuration`), for a gathering
  // that runs a whole weekend. Same one-pattern-per-combination approach: the
  // day count carries its own plural, and `{remainder}` arrives already
  // formatted by the three patterns above, so a translator orders the days
  // against the rest without respelling the hours.
  "calendar.durationDays_one": "{count} day",
  "calendar.durationDays_other": "{count} days",
  "calendar.durationDaysRemainder": "{days} {remainder}",

  // reframe.*: pan/zoom crop control (ImageReframer.tsx, PhotoReframeModal.tsx,
  // useImageReframerState.ts) shown when a member reframes a photo on upload.
  "reframe.title": "Reframe photo",
  "reframe.save": "Save",
  "reframe.cancel": "Cancel",
  "reframe.zoom": "Zoom",
  "reframe.reset": "Reset",
  "reframe.alt": "Photo to reframe",
  "reframe.frame": "Reframe area",
  "reframe.ratio.group": "Aspect ratio",
  "reframe.ratio.original": "Original",
  "reframe.ratio.square": "Square",
  "reframe.ratio.native": "Cover shape",
  "reframe.preview.group": "How it will look",
  "reframe.hintTouch": "Drag to move. Pinch to zoom.",
  "reframe.hintPointer": "Drag to move. Scroll to zoom.",

  // upload.*: shown while a photo uploads (UploadWaitNote.tsx, the reframe
  // modal's Save button, the gallery and photo picker source buttons). The
  // prep step decodes and shrinks the photo on the device before any bytes
  // move, so the percent sits at 0 for a while; `upload.preparing` covers it.
  "upload.preparing": "Getting your photo ready…",
  "upload.inProgress": "Uploading…",
  "upload.waitNote":
    "Photos can take up to a minute to upload. Please wait here, there's no need to add them again: each one shows up on its own once it's done.",

  // announcement.*: sitewide admin-authored banner (AnnouncementBanner.tsx),
  // mounted in both AppShell and PageShell — shown to every visitor, signed
  // in or not (ADM-25).
  "announcement.dismiss": "Dismiss this announcement",

  // en/shared.ts
  "adminNav.items.housingGroupListings": "Group listings",
  "adminNav.items.landlords": "Landlords",
  "adminNav.items.volunteerHours": "Volunteer hours",
  "adminNav.items.utilities": "Utilities",
  "adminNav.items.stickerPacks": "Sticker packs",
  "adminNav.items.vj": "VJ",
  "adminNav.items.quizTemplates": "Quiz templates",
  "adminNav.items.quizBadges": "Quiz badges",
  "adminNav.items.quizEvents": "Quiz events",

  // Deep-scan section 13 (the vertical surfaces), built 2026-08-31.
  // PRD-49 — PRD-49 - the quiet marker on a meganav / mobile drawer / sidebar link whose destination is not launched yet (Cinema, Studio in live mode). Rendered by NavBuildBadge INSIDE the link, so it also becomes the tail of the link's accessible name: 'Cinema Being built'. Keep it short, uppercase-safe and free of any timing promise: it says the thing is under construction, never that it arrives soon or on a date.
  "megaNav.beingBuilt": "Being built",

  // ── Add to calendar (shared/components/calendar/AddToCalendarSheet) ──────
  // Moved out of the `myevents` namespace when the picker became shared: the
  // gathering detail page offers the same sheet at the moment a member
  // confirms a seat, which is when they actually want the date (PRD-189).
  // Google/Outlook/Yahoo are product names and stay untranslated.
  "addToCalendar.title": "Add to calendar",
  "addToCalendar.google": "Google Calendar",
  "addToCalendar.outlook": "Outlook",
  "addToCalendar.yahoo": "Yahoo Calendar",
  "addToCalendar.apple": "Apple Calendar",
  "addToCalendar.ics": "Using another calendar app? Download the file (.ics)",
  "addToCalendar.toastGoogle": "Opened in Google Calendar",
  "addToCalendar.toastOutlook": "Opened in Outlook",
  "addToCalendar.toastYahoo": "Opened in Yahoo Calendar",
  "addToCalendar.toastApple": "Downloaded. Open it to add to Apple Calendar",
  "addToCalendar.toastIcs": "Downloaded. Open it in your calendar app",

  // ── Rich text editing primitives (src/shared/components/richText) ──
  "richText.toolbarAria": "Text formatting",
  "richText.emphasis": "Emphasis",
  "richText.strong": "Strong",
  "richText.link": "Link",
  "richText.linkFieldLabel": "Link address",
  "richText.linkPlaceholder": "https://example.com",
  "richText.linkApply": "Add link",
  "richText.linkCancel": "Cancel link",
  "richText.linkInvalid":
    "Use a full web address like https://example.com, or an email address like mailto:hello@example.com.",
  "richText.slashMenuAria": "Insert a block",

  // ── Creator draft autosave (src/features/creatorDrafts) ──
  // The save line and the conflict strip shared by the event, community and
  // listing editors.
  "creatorDraft.status.saving": "Saving",
  "creatorDraft.status.savedJustNow": "Saved just now",
  "creatorDraft.status.savedMinutes_one": "Saved {count} min ago",
  "creatorDraft.status.savedMinutes_other": "Saved {count} min ago",
  "creatorDraft.status.savedHours_one": "Saved {count} h ago",
  "creatorDraft.status.savedHours_other": "Saved {count} h ago",
  "creatorDraft.status.savedDays_one": "Saved {count} day ago",
  "creatorDraft.status.savedDays_other": "Saved {count} days ago",
  "creatorDraft.status.retrying": "Not saved, retrying",
  "creatorDraft.status.tooLarge":
    "This draft is too long to save. Try trimming it",
  "creatorDraft.status.notSaved": "Not saved",
  "creatorDraft.status.conflict": "Saving paused",
  "creatorDraft.conflict.title": "This draft was saved somewhere else",
  "creatorDraft.conflict.body":
    "Another tab or device saved a newer version. Pick the one to keep. What you typed here stays until you choose",
  "creatorDraft.conflict.loadNewer": "Load the newer draft",
  "creatorDraft.conflict.keepThisVersion": "Keep this version",
  "creatorDraft.conflict.loadFailed":
    "We couldn't load the newer draft. Try again, or keep this version",
  "creatorDraft.conflict.goneTitle": "This draft was closed somewhere else",
  "creatorDraft.conflict.goneBody":
    "Another tab or device published or discarded it, or it expired. What you typed here stays, and Keep this version saves it again",

  // Messaging inbox and entry points (scan section 5, 2026-09-15)
  "tabs.labelWithCount": "{label}, {count}",
  "pullToRefresh.failed": "Refresh failed. Try again in a moment.",
  // Studio rich cards: what a shared Studio link is called where the card
  // itself does not show (reply quotes, inbox rows, the card's eyebrow).
  "studioShare.track": "Studio track",
  "studioShare.release": "Studio release",
  "studioShare.playlist": "Studio playlist",
  "studioShare.lyric": "Studio lyric",
  "studioShare.milestone": "Studio milestone",
  "studioShare.preview": "Studio preview",
  "studioShare.unavailable": "Not available",
  "apiError.quizshowAdultsRounds":
    "This event's live game has adults rounds. Change their label in the Live game tab first, then turn off 18+",
  "apiError.musicEvent.notFound": "This event isn't hosted by QueerPulse",
  "apiError.musicEvent.familyLocked": "A QueerPulse music event stays in Music",
  "apiError.musicEvent.communityUnavailable":
    "A QueerPulse music event can't be for one community only",
  "apiError.musicEvent.performerNotStudioArtist":
    "Only Studio artists can be booked",
  "apiError.musicEvent.cohostIsYou":
    "You run this event for QueerPulse, so you can't cohost it too",
  "apiError.musicEvent.cohostHoldsGrant":
    "Staff can't cohost a QueerPulse music event. This member is a music manager and producer",
  "apiError.musicEvent.cohostIsStaffTier":
    "Staff can't cohost a QueerPulse music event. Moderators and admins stay off the cohost list",
  "apiError.musicEvent.cohostNotActive":
    "Cohosts must be active members, and this account isn't active",
  "apiError.musicEvent.memberNotFound": "No member has this profile address",
  "apiError.musicEvent.inviteRequestNotFound":
    "This invite request isn't on this event",

  // ── CodeInput (shared/components/ui) ──
  "codeInput.digit": "Digit {index} of {total}",

  // ── Step-up toast (features/settings/api/useReauthToken.ts) ──
  // Here in the eager namespace: any page can start a step-up, and the toast
  // must read in full on a page that never loads `settings`.
  reauthUnavailable:
    "We can't confirm it's you right now: sign-in codes are switched off. Write to us and our team will help.",
  reauthStatusPending:
    "We're still checking how to confirm it's you. Try again in a moment.",
  "filterPage.filtersCta": "Filters",
  "filterPage.hideFiltersCta": "Hide filters",
  "filterPage.clearAllCta": "Clear all filters",
  "filterPage.appliedCount_one": "{count} applied",
  "filterPage.appliedCount_other": "{count} applied",
  "filterPage.removeChipLabel": "Remove {label}",
  "apiError.uploadDailyQuotaReached":
    "You've uploaded as much as your account can today. Try again tomorrow.",
  "apiError.uploadHasLocationData":
    "This photo still holds the location it was taken at. Pick it again and the app removes the location before uploading. If you see this again, reload the page first.",
  "apiError.uploadContentMismatch":
    "This file isn't the type it says it is. Pick the file again.",
  "apiError.uploadNotFound": "Your upload didn't finish. Pick the file again.",
  "apiError.uploadCheckUnavailable":
    "We couldn't check your upload just now. Try again in a moment.",
  "apiError.uploadKeyNotConfirmable":
    "This upload can't be checked. Pick the file again.",
  "apiError.uploadTooManyReferences":
    "This save includes too many photos at once. Remove a few and try again.",
  "apiError.uploadNotPublicPhoto":
    "That upload came from a chat, an event or a menu, so it can't be shown publicly. Upload the photo again or choose another one.",
  "apiError.uploadNotYours":
    "That photo was uploaded by someone else. Upload it from your device and save again.",
  "apiError.bodyUnsupportedEncoding":
    "Your app sent this in a compressed format we can't open. Update the app or try another browser",
  "apiError.bodyUnsupportedCharset":
    "Your app sent this in a text encoding we can't read. Update the app or try another browser",
  "apiError.bodyAborted":
    "The connection dropped while sending. Check your connection and try again",
  "apiError.bodySizeMismatch":
    "Part of what you sent got lost on the way. Try again",
  "apiError.bodyMalformed":
    "What you sent arrived garbled, so we couldn't read it. Reload the page and try again",
  "apiError.bodyNestedTooDeep":
    "This form has more levels of detail than we accept. Simplify it and try again",
  "apiError.bodyTooManyParameters":
    "This form has more fields than we accept. Remove some and try again",
  "apiError.bodyDecompressionFailed":
    "What you sent arrived corrupted on the way. Try again",
  "apiError.bodyRejected":
    "We couldn't read what you sent. Reload the page and try again",
  "apiError.idInvalid":
    "This link points to something with a broken id. Check the link or go back and open it again",
  "apiError.inputFormatInvalid":
    "One of the values you sent isn't in a format we accept. Check what you entered and try again",
  "consent.storage.sharedDeviceSafety.purpose":
    "Which member last signed in on this device, so the next person never inherits their drafts or searches, and a note to clear saved messages at the next launch after a quick exit.",

  // Story image preview (src/shared/storyShare), on events and in Studio.
  "storyShare.close": "Close",
  "storyShare.share": "Share",
  "storyShare.download": "Download",
  "storyShare.downloaded": "Story image downloaded",
  "storyShare.shareFailed":
    "Sharing did not work. You can still download the image.",
  // Cinema v1: console
  "adminNav.items.cinema": "Cinema",
  // Cinema follow-ups: shared film label
  "cinemaShare.film": "Cinema film",
};
