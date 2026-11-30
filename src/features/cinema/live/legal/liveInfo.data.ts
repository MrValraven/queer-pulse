import type { ShortRow } from "../../cinemaRights.data";

/** One principle card on the live About page: a number, a title and a body,
 *  all catalog keys resolved by the page. */
export interface LiveAboutCardKeys {
  num: string;
  titleKey: string;
  bodyKey: string;
}

/** What Cinema stands for, as live mode keeps it: free for invited members,
 *  chosen by people, filmmakers keep their rights, captions, content notes. */
export const LIVE_ABOUT_PRINCIPLE_KEYS: readonly LiveAboutCardKeys[] = [
  {
    num: "01",
    titleKey: "cinema:live.about.principle1.title",
    bodyKey: "cinema:live.about.principle1.body",
  },
  {
    num: "02",
    titleKey: "cinema:live.about.principle2.title",
    bodyKey: "cinema:live.about.principle2.body",
  },
  {
    num: "03",
    titleKey: "cinema:live.about.principle3.title",
    bodyKey: "cinema:live.about.principle3.body",
  },
  {
    num: "04",
    titleKey: "cinema:live.about.principle4.title",
    bodyKey: "cinema:live.about.principle4.body",
  },
  {
    num: "05",
    titleKey: "cinema:live.about.principle5.title",
    bodyKey: "cinema:live.about.principle5.body",
  },
];

/** How a film arrives: a filmmaker submits, our team watches, the film goes up. */
export const LIVE_ABOUT_HOW_KEYS: readonly LiveAboutCardKeys[] = [
  {
    num: "01",
    titleKey: "cinema:live.about.how1.title",
    bodyKey: "cinema:live.about.how1.body",
  },
  {
    num: "02",
    titleKey: "cinema:live.about.how2.title",
    bodyKey: "cinema:live.about.how2.body",
  },
  {
    num: "03",
    titleKey: "cinema:live.about.how3.title",
    bodyKey: "cinema:live.about.how3.body",
  },
];

/** The four steps of how access works on the live Membership page. */
export const LIVE_MEMBERSHIP_STEP_KEYS: readonly string[] = [
  "cinema:live.membership.step1",
  "cinema:live.membership.step2",
  "cinema:live.membership.step3",
  "cinema:live.membership.step4",
];

/** The short version card on the live Rights hero: the free, revocable
 *  screening agreement in five rows. */
export const LIVE_RIGHTS_ROWS: ShortRow[] = [
  {
    labelKey: "cinema:live.rights.row.whoWatches.label",
    valueKey: "cinema:live.rights.row.whoWatches.value",
  },
  {
    labelKey: "cinema:live.rights.row.allow.label",
    valueKey: "cinema:live.rights.row.allow.value",
  },
  {
    labelKey: "cinema:live.rights.row.yourRights.label",
    valueKey: "cinema:live.rights.row.yourRights.value",
  },
  {
    labelKey: "cinema:live.rights.row.ending.label",
    valueKey: "cinema:live.rights.row.ending.value",
  },
  {
    labelKey: "cinema:live.rights.row.weKeep.label",
    valueKey: "cinema:live.rights.row.weKeep.value",
  },
];

/** Side nav items for the live Rights page. The array is module-level because
 *  the side nav's observer effect depends on its identity. */
export const LIVE_RIGHTS_NAV: { id: string; labelKey: string }[] = [
  { id: "terms", labelKey: "cinema:live.rights.nav.terms" },
  { id: "faq", labelKey: "cinema:live.rights.nav.faq" },
  { id: "contact", labelKey: "cinema:live.rights.nav.contact" },
];

/** The five question and answer pairs of the live Rights FAQ. */
export const LIVE_RIGHTS_FAQ_KEYS: readonly {
  questionKey: string;
  answerKey: string;
}[] = [
  {
    questionKey: "cinema:live.rights.faq1.q",
    answerKey: "cinema:live.rights.faq1.a",
  },
  {
    questionKey: "cinema:live.rights.faq2.q",
    answerKey: "cinema:live.rights.faq2.a",
  },
  {
    questionKey: "cinema:live.rights.faq3.q",
    answerKey: "cinema:live.rights.faq3.a",
  },
  {
    questionKey: "cinema:live.rights.faq4.q",
    answerKey: "cinema:live.rights.faq4.a",
  },
  {
    questionKey: "cinema:live.rights.faq5.q",
    answerKey: "cinema:live.rights.faq5.a",
  },
];
