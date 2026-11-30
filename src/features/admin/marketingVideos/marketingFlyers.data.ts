/**
 * The marketing images the admin can view and download: printable event
 * flyers, Instagram stories, Instagram feed posts and event banners. Each
 * one ships as static files in public/marketing-flyers/ and always has
 * <id>-preview.jpg, the small still the card shows. A print flyer (format
 * "a5") adds <id>-a5.pdf
 * and <id>-a4.pdf for print, <id>-a5-print.pdf for print shops (3 mm bleed
 * and crop marks) and <id>.png at full size (2480x3520). A story (format
 * "story") adds <id>.png in English and <id>-pt.png in Portuguese, both
 * 1080x1920. An event banner (format "banner") adds <id>.png in English and
 * <id>-pt.png in Portuguese, both 2400x1200. A feed post (format "post") is
 * a single image or a carousel of `slides` images: <id>-<n>.png in English
 * and <id>-<n>-pt.png in Portuguese for n = 1..slides, all 1080x1350, and
 * its <id>-preview.jpg is slide 1 in English at 540x675. The card downloads
 * a one-slide post as its PNG and zips a carousel's slides in the browser.
 * The files are the source of truth for the design; this registry only says
 * what the dashboard lists: MARKETING_FLYERS for the flyers and stories,
 * MARKETING_POSTS for the feed posts, MARKETING_EVENT_BANNERS for the event
 * banners.
 *
 * Static on purpose, in demo and live mode alike: the images ship with the
 * site, there is no API behind them. To add one, add its source and render
 * it with scripts/launch-flyer/render.mjs, which writes into
 * public/marketing-flyers/ (`pnpm flyers` renders them all,
 * `node scripts/launch-flyer/render.mjs studio-open-call` just the story,
 * `node scripts/launch-flyer/render.mjs queer-history-quiz-night` just the
 * banner), then add an entry here plus its
 * `admin:marketingVideos.flyers.<id>.title` and `.summary` i18n keys (a
 * feed post's keys live under `admin:marketingVideos.posts.<id>`).
 */
export type MarketingFlyerId =
  | "cinema-open-call"
  | "studio-open-call"
  | "first-event"
  | "queer-history-quiz-night";

export type MarketingPostId =
  "cinema-open-call-carousel" | "cinema-how-it-works" | "cinema-what-is-cinema";

/**
 * The shape of the piece: an A5 print flyer, a 9:16 Instagram story, a
 * banner (a 2:1 event cover for the events page) or a 4:5 Instagram feed
 * post.
 */
export type FlyerFormat = "a5" | "story" | "banner" | "post";

/** The formats that ship a fixed list of files, one button each. */
export type FileFlyerFormat = Exclude<FlyerFormat, "post">;

/** The downloadable files a flyer can offer, one button each. */
export type FlyerFileId = "pdfA5" | "pdfA5Print" | "pdfA4" | "png" | "pngPt";

export interface MarketingFlyer {
  id: MarketingFlyerId;
  format: FileFlyerFormat;
  /** The files it offers, in the order the card shows their buttons. */
  files: readonly FlyerFileId[];
}

/** An Instagram feed post: one image, or a carousel of several. */
export interface MarketingPost {
  id: MarketingPostId;
  format: "post";
  /** How many images it has in each language; above 1 it is a carousel. */
  slides: number;
}

/** The two languages every post ships in. */
export type PostLanguage = "en" | "pt";

export const POST_LANGUAGES: readonly PostLanguage[] = ["en", "pt"];

/** Newest first. */
export const MARKETING_FLYERS: readonly MarketingFlyer[] = [
  { id: "cinema-open-call", format: "story", files: ["png", "pngPt"] },
  { id: "studio-open-call", format: "story", files: ["png", "pngPt"] },
  {
    id: "first-event",
    format: "a5",
    files: ["pdfA5", "pdfA5Print", "pdfA4", "png"],
  },
];

/**
 * In posting order, the first to go up first, so the section reads like the
 * plan for the profile grid: what Cinema is, then the open call, then how
 * films get there.
 */
export const MARKETING_POSTS: readonly MarketingPost[] = [
  { id: "cinema-what-is-cinema", format: "post", slides: 1 },
  { id: "cinema-open-call-carousel", format: "post", slides: 6 },
  { id: "cinema-how-it-works", format: "post", slides: 5 },
];

/** A post slide's full size, so the viewer reserves its box. */
export const POST_SLIDE_SIZE = { width: 1080, height: 1350 } as const;

/** Newest first. */
export const MARKETING_EVENT_BANNERS: readonly MarketingFlyer[] = [
  { id: "queer-history-quiz-night", format: "banner", files: ["png", "pngPt"] },
];

const FLYERS_PATH = "/marketing-flyers";

const PREVIEW_SIZES: Readonly<
  Record<FlyerFormat, { width: number; height: number }>
> = {
  a5: { width: 620, height: 880 },
  story: { width: 540, height: 960 },
  banner: { width: 1200, height: 600 },
  post: { width: 540, height: 675 },
};

/** The preview still's intrinsic size, so the card reserves its box. */
export function flyerPreviewSize(format: FlyerFormat): {
  width: number;
  height: number;
} {
  return PREVIEW_SIZES[format];
}

const FILE_SUFFIXES: Readonly<Record<FlyerFileId, string>> = {
  pdfA5: "-a5.pdf",
  pdfA5Print: "-a5-print.pdf",
  pdfA4: "-a4.pdf",
  png: ".png",
  pngPt: "-pt.png",
};

/**
 * The i18n key for a file's download button. A story and a banner come in
 * two languages, so their English PNG says so beside the Portuguese one.
 */
export function flyerDownloadLabelKey(
  format: FileFlyerFormat,
  file: FlyerFileId,
): string {
  const key = `admin:marketingVideos.flyerCard.download.${file}`;
  const isBilingual = format === "story" || format === "banner";
  return isBilingual && file === "png" ? `${key}.${format}` : key;
}

/** Where a flyer's file is served: /marketing-flyers/first-event-a5.pdf. */
export function flyerFileUrl(id: MarketingFlyerId, file: FlyerFileId): string {
  return `${FLYERS_PATH}/${id}${FILE_SUFFIXES[file]}`;
}

/** The small still the card shows: /marketing-flyers/first-event-preview.jpg. */
export function flyerPreviewUrl(
  id: MarketingFlyerId | MarketingPostId,
): string {
  return `${FLYERS_PATH}/${id}-preview.jpg`;
}

/** A carousel has more than one slide; a one-slide post is a single image. */
export function isCarousel(post: MarketingPost): boolean {
  return post.slides > 1;
}

const LANGUAGE_SUFFIXES: Readonly<Record<PostLanguage, string>> = {
  en: "",
  pt: "-pt",
};

/** Where one slide is served: /marketing-flyers/cinema-how-it-works-2-pt.png. */
export function postSlideUrl(
  id: MarketingPostId,
  slide: number,
  language: PostLanguage,
): string {
  return `${FLYERS_PATH}/${id}-${slide}${LANGUAGE_SUFFIXES[language]}.png`;
}

/** A one-slide post's saved file: queerpulse-cinema-what-is-cinema-pt.png. */
export function postImageDownloadName(
  id: MarketingPostId,
  language: PostLanguage,
): string {
  return `queerpulse-${id}${LANGUAGE_SUFFIXES[language]}.png`;
}

/** A carousel's saved ZIP: queerpulse-cinema-how-it-works-pt.zip. */
export function postZipDownloadName(
  id: MarketingPostId,
  language: PostLanguage,
): string {
  return `queerpulse-${id}${LANGUAGE_SUFFIXES[language]}.zip`;
}

/**
 * A slide's name inside the ZIP, padded so the files sort in posting order:
 * cinema-how-it-works-01.png, cinema-how-it-works-01-pt.png.
 */
export function postZipEntryName(
  id: MarketingPostId,
  slide: number,
  language: PostLanguage,
): string {
  const number = String(slide).padStart(2, "0");
  return `${id}-${number}${LANGUAGE_SUFFIXES[language]}.png`;
}

/** The saved file's name: queerpulse-first-event-a5.pdf, queerpulse-first-event.png. */
export function flyerDownloadName(
  id: MarketingFlyerId,
  file: FlyerFileId,
): string {
  return `queerpulse-${id}${FILE_SUFFIXES[file]}`;
}
