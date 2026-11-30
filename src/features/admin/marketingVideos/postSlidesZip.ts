import {
  postSlideUrl,
  postZipEntryName,
  type MarketingPost,
  type PostLanguage,
} from "./marketingFlyers.data";

/**
 * Why a carousel's ZIP could not be made, one reason per message:
 * - missing: the slide's PNG is not on the site (404, or the site answered
 *   with its own page in place of an image);
 * - network: the request for the slide never got an answer;
 * - status: the site answered with another HTTP error, kept in `status`;
 * - zipLoad: the ZIP code, loaded on demand, did not download;
 * - zipBuild: every slide arrived but the browser could not pack them.
 */
export type PostZipFailure =
  | { reason: "missing"; slide: number; file: string }
  | { reason: "network"; slide: number }
  | { reason: "status"; slide: number; status: number }
  | { reason: "zipLoad" }
  | { reason: "zipBuild" };

export class PostZipError extends Error {
  readonly failure: PostZipFailure;

  constructor(failure: PostZipFailure) {
    super(`Carousel ZIP failed: ${failure.reason}`);
    this.name = "PostZipError";
    this.failure = failure;
  }
}

/** Why one slide's file could not be fetched. */
export type SlideRequestProblem =
  | { reason: "missing" }
  | { reason: "network" }
  | { reason: "status"; status: number };

/**
 * Requests one slide's file and sorts out what came back: the response when
 * it is an image, or the problem when it is not. Shared by the ZIP and the
 * slide viewer, so both name the same causes.
 */
export async function requestSlide(file: string): Promise<SlideRequest> {
  let response: Response;
  try {
    response = await fetch(file);
  } catch {
    return { isImage: false, problem: { reason: "network" } };
  }
  if (response.status === 404) {
    return { isImage: false, problem: { reason: "missing" } };
  }
  if (!response.ok) {
    return {
      isImage: false,
      problem: { reason: "status", status: response.status },
    };
  }
  // A single-page host answers an unknown path with its index.html and a
  // 200, so a slide that is not an image is a slide missing from the site.
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.startsWith("image/")) {
    return { isImage: false, problem: { reason: "missing" } };
  }
  return { isImage: true, response };
}

/** What requesting a slide gave: its image response, or why there is none. */
export type SlideRequest =
  | { isImage: true; response: Response }
  | { isImage: false; problem: SlideRequestProblem };

/** Fetches one slide's PNG bytes, or throws a PostZipError naming why not. */
async function fetchSlide(
  post: MarketingPost,
  slide: number,
  language: PostLanguage,
): Promise<Uint8Array> {
  const file = postSlideUrl(post.id, slide, language);
  const request = await requestSlide(file);
  if (!request.isImage) {
    const { problem } = request;
    throw new PostZipError(
      problem.reason === "missing"
        ? { reason: "missing", slide, file }
        : problem.reason === "status"
          ? { reason: "status", slide, status: problem.status }
          : { reason: "network", slide },
    );
  }
  try {
    return new Uint8Array(await request.response.arrayBuffer());
  } catch {
    throw new PostZipError({ reason: "network", slide });
  }
}

/**
 * Fetches every slide of a carousel in one language and packs them into a
 * ZIP, slide 1 first. When several slides fail, the lowest-numbered one is
 * the one reported. fflate loads only here, so it stays out of the admin
 * page's own chunk. PNGs are already compressed, so they are stored as is.
 */
export async function buildPostZip(
  post: MarketingPost,
  language: PostLanguage,
): Promise<Blob> {
  const slideNumbers = Array.from(
    { length: post.slides },
    (_, slideIndex) => slideIndex + 1,
  );
  const results = await Promise.allSettled(
    slideNumbers.map((slide) => fetchSlide(post, slide, language)),
  );
  const firstFailure = results.find(
    (result): result is PromiseRejectedResult => result.status === "rejected",
  );
  if (firstFailure) throw firstFailure.reason;

  let zipSync: typeof import("fflate").zipSync;
  try {
    ({ zipSync } = await import("fflate"));
  } catch {
    throw new PostZipError({ reason: "zipLoad" });
  }

  const entries: Record<string, Uint8Array> = {};
  results.forEach((result, slideIndex) => {
    if (result.status === "fulfilled") {
      const slide = slideIndex + 1;
      entries[postZipEntryName(post.id, slide, language)] = result.value;
    }
  });
  try {
    const zipped = zipSync(entries, { level: 0 });
    // Copied into a plain ArrayBuffer-backed array, which Blob accepts.
    return new Blob([new Uint8Array(zipped)], { type: "application/zip" });
  } catch {
    throw new PostZipError({ reason: "zipBuild" });
  }
}

/** The failure behind any error the ZIP build throws. */
export function postZipFailureOf(error: unknown): PostZipFailure {
  return error instanceof PostZipError ? error.failure : { reason: "zipBuild" };
}
