/** Static content for the live submit wizard (`/cinema/submit`). Every list
 * keeps a stable canonical `value` (the code the API takes) and resolves its
 * label at render time, so switching language mid-wizard never changes a
 * stored answer. */
import { CINEMA_FORMATS } from "../../api/cinema.types";
import { FORMAT_LABEL_KEYS } from "../../cinemaLabels";
import type {
  FormatOption,
  OptionKeyDef,
  RadioOption,
  StepKeyDef,
} from "../../cinemaSubmit.data";

/** The four live steps: the film, captions, rights, then review. */
export const LIVE_SUBMIT_STEPS: StepKeyDef[] = [
  "film",
  "captions",
  "rights",
  "review",
].map((stepName) => ({
  labelKey: `cinema:live.submit.step.${stepName}.label`,
  subKey: `cinema:live.submit.step.${stepName}.sub`,
}));

/** Every contract format, labelled like the rest of Cinema. */
export const LIVE_FORMAT_OPTIONS: FormatOption[] = CINEMA_FORMATS.map(
  (format) => ({
    value: format,
    labelKey: FORMAT_LABEL_KEYS[format],
    subKey: `cinema:live.submit.format.${format}.sub`,
  }),
);

/** The "somewhere else" country answer; the body sends null for it. */
export const LIVE_COUNTRY_OTHER = "OTHER";
/** The "another language" answer; the body sends null for it. */
export const LIVE_LANGUAGE_OTHER = "other";

/** ISO 3166-1 alpha-2 codes. An empty `labelKey` means the name comes from
 * `countryName` at render, in the member's language. */
export const LIVE_COUNTRY_OPTIONS: OptionKeyDef[] = [
  ...["PT", "BR", "ES", "FR", "GB", "US"].map((code) => ({
    value: code,
    labelKey: "",
  })),
  { value: LIVE_COUNTRY_OTHER, labelKey: "cinema:live.submit.country.other" },
];

/** ISO 639-1 codes. An empty `labelKey` means the name comes from
 * `languageName` at render. */
export const LIVE_LANGUAGE_OPTIONS: OptionKeyDef[] = [
  ...["pt", "en", "es", "fr"].map((code) => ({ value: code, labelKey: "" })),
  {
    value: LIVE_LANGUAGE_OTHER,
    labelKey: "cinema:live.submit.language.other",
  },
];

/** Caption availability, for our team; no audio description or sign language. */
export const LIVE_CAPTION_OPTIONS: RadioOption[] = ["have", "help", "none"].map(
  (availability) => ({
    value: availability,
    labelKey: `cinema:live.submit.captions.${availability}.label`,
    subKey: `cinema:live.submit.captions.${availability}.sub`,
  }),
);

/** Caption track languages (639-1 with an optional region). */
export const LIVE_CAPTION_LANGUAGE_OPTIONS: string[] = [
  "pt",
  "pt-BR",
  "en",
  "es",
  "fr",
];

export const MAX_CONTENT_NOTES = 20;
export const MAX_CAPTION_LANGUAGES = 10;
