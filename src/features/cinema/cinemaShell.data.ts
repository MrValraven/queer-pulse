import { routes } from "../../app/routeMap";

/** i18n Pattern A: labels are catalog keys, consumed only by CinemaShell. */
export interface ShellLink {
  labelKey: string;
  to: string;
}

/** Widest viewport that folds the live nav links into the menu sheet. It is
 *  the JS twin of `@custom-media --nav-compact` (999px): below it the seven
 *  links, the brand and "Submit a film" no longer fit one row with air. */
export const LIVE_NAV_COMPACT_MAX_PX = 999;

/** The demo pill also carries the membership price button, so its row runs
 *  out of room sooner. Twin of the `.navDemo` media rule in
 *  CinemaShell.module.css. */
export const DEMO_NAV_COMPACT_MAX_PX = 1239;

export interface ShellFooterColumn {
  headingKey: string;
  links: ShellLink[];
}

/** Demo top nav, unchanged from the original shell. */
export const DEMO_NAV_LINKS: ShellLink[] = [
  { labelKey: "cinema:nav.thisWeek", to: routes.cinema },
  { labelKey: "cinema:nav.browse", to: routes.cinemaBrowse },
  { labelKey: "cinema:nav.collections", to: routes.cinemaCollections },
  { labelKey: "cinema:nav.madeHere", to: routes.cinemaShorts },
  { labelKey: "cinema:nav.openCalls", to: routes.cinemaOpenCalls },
  { labelKey: "cinema:nav.about", to: routes.cinemaAbout },
  { labelKey: "cinema:nav.membership", to: routes.cinemaMembership },
];

/** Live top nav: no membership tiers or prices, a plain Access page instead. */
export const LIVE_NAV_LINKS: ShellLink[] = [
  { labelKey: "cinema:live.shell.nav.home", to: routes.cinema },
  { labelKey: "cinema:nav.browse", to: routes.cinemaBrowse },
  { labelKey: "cinema:nav.collections", to: routes.cinemaCollections },
  { labelKey: "cinema:nav.madeHere", to: routes.cinemaShorts },
  { labelKey: "cinema:nav.openCalls", to: routes.cinemaOpenCalls },
  { labelKey: "cinema:nav.about", to: routes.cinemaAbout },
  { labelKey: "cinema:live.shell.nav.access", to: routes.cinemaMembership },
];

/** Demo footer columns, byte for byte the original three (the collections link
 *  points at browse, as it always has). */
export const DEMO_FOOTER_COLUMNS: ShellFooterColumn[] = [
  {
    headingKey: "cinema:footer.cinema.heading",
    links: [
      { labelKey: "cinema:footer.cinema.thisWeek", to: routes.cinema },
      { labelKey: "cinema:footer.cinema.browseAll", to: routes.cinemaBrowse },
      { labelKey: "cinema:footer.cinema.collections", to: routes.cinemaBrowse },
      {
        labelKey: "cinema:footer.cinema.membership",
        to: routes.cinemaMembership,
      },
    ],
  },
  {
    headingKey: "cinema:footer.filmmakers.heading",
    links: [
      { labelKey: "cinema:footer.filmmakers.submit", to: routes.cinemaSubmit },
      {
        labelKey: "cinema:footer.filmmakers.revenueSplit",
        to: routes.cinemaMembership,
      },
      { labelKey: "cinema:footer.filmmakers.rights", to: routes.cinemaRights },
    ],
  },
  {
    headingKey: "cinema:footer.about.heading",
    links: [
      { labelKey: "cinema:footer.about.publicLedger", to: routes.governance },
      { labelKey: "cinema:footer.about.queerpulse", to: routes.homepage },
    ],
  },
];

/** Live footer columns: no ledger, split or membership-price links. */
export const LIVE_FOOTER_COLUMNS: ShellFooterColumn[] = [
  {
    headingKey: "cinema:footer.cinema.heading",
    links: [
      { labelKey: "cinema:live.shell.nav.home", to: routes.cinema },
      { labelKey: "cinema:footer.cinema.browseAll", to: routes.cinemaBrowse },
      {
        labelKey: "cinema:footer.cinema.collections",
        to: routes.cinemaCollections,
      },
      { labelKey: "cinema:live.shell.nav.access", to: routes.cinemaMembership },
    ],
  },
  {
    headingKey: "cinema:footer.filmmakers.heading",
    links: [
      { labelKey: "cinema:footer.filmmakers.submit", to: routes.cinemaSubmit },
      {
        labelKey: "cinema:live.shell.footer.mySubmissions",
        to: routes.cinemaSubmitMine,
      },
      {
        labelKey: "cinema:live.shell.footer.myCredits",
        to: routes.cinemaMyCredits,
      },
      { labelKey: "cinema:footer.filmmakers.rights", to: routes.cinemaRights },
    ],
  },
  {
    headingKey: "cinema:footer.about.heading",
    links: [
      {
        labelKey: "cinema:live.shell.footer.aboutCinema",
        to: routes.cinemaAbout,
      },
      { labelKey: "cinema:footer.about.queerpulse", to: routes.homepage },
    ],
  },
];
