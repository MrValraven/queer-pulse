/**
 * Shared public-path module for QueerPulse build scripts: the build side of
 * `src/app/accessRules.ts`.
 *
 * Both the app gate (`src/app/authGate.ts`) and these scripts import the
 * access rules from `src/app/accessRules.ts`, so there is nothing left to
 * mirror. The gated patterns, the public exceptions, the sitemap list, the
 * prerender set and the share cards are all projections of the same rules,
 * and paths are matched with `matchesAccessPattern`, a port of react-router's
 * `matchPath` (case-insensitive, trailing slash tolerant, `:param` and a
 * trailing `/*`).
 *
 * This module hands those projections to the scripts and hard-asserts (via
 * assertNoGatedPaths) that every path a consumer emits is open to signed-out
 * visitors, so a gated path can never leak into the sitemap or the
 * prerenderer.
 */

import { ACCESS_TABLES, matchesAccessPattern } from "../src/app/accessRules.ts";

/**
 * Gated (member-only) path patterns: every pattern of a rule with
 * `signedOut: "members"`, in rule order.
 *
 * Exported for `check-robots.mjs`, which walks the list to prove every gated
 * prefix is Disallowed in `public/robots.txt`.
 */
export const GATED_PATTERNS = ACCESS_TABLES.gated;

function matchesAnyPattern(pathname, patterns) {
  return patterns.some((pattern) => matchesAccessPattern(pattern, pathname));
}

/**
 * True when a path is closed to signed-out visitors: it matches a gated
 * pattern and no public exception (the studio shopfront, the Cinema teaser).
 * The same decision `isGatedPath` in `src/app/authGate.ts` makes.
 */
export function isGatedPath(pathname) {
  if (matchesAnyPattern(pathname, ACCESS_TABLES.publicExceptions)) {
    return false;
  }
  return matchesAnyPattern(pathname, GATED_PATTERNS);
}

/**
 * The quiet public surface: the full set of ungated paths listed in the
 * sitemap, which are the patterns of every rule with an `indexing` value, in
 * rule order. The scope reasoning (why the surface is deliberately quiet, the
 * two hard rules for anything indexed with the build-machine API caveat for
 * /safety and /safety/legal, and why /studio is baked head-only) lives beside
 * the rules in `src/app/accessRules.ts` ("Public indexed pages" and the
 * Studio rules).
 */
export const QUIET_PUBLIC_PATHS = [...ACCESS_TABLES.sitemapPaths];

/**
 * The ESSENTIAL subset that is prerendered to static HTML at build time: the
 * rules with `indexing: "sitemapPrerendered"` (the homepage alone today).
 *
 * Every path in QUIET_PUBLIC_PATHS that is absent here is still public, still
 * in the sitemap and still reachable, served as a normal SPA route with no
 * prebaked HTML. The only thing such a page loses is a crawlable snapshot for
 * the JS-less AI retrieval crawlers (OAI-SearchBot, Claude-SearchBot,
 * PerplexityBot); JS-executing crawlers (Googlebot) are unaffected. Why the
 * set stays this small is written on the homepage rule in
 * `src/app/accessRules.ts`.
 *
 * Every entry MUST also appear in QUIET_PUBLIC_PATHS (assertPrerenderSubset
 * enforces this), so a page can never be prerendered without being a known,
 * ungated, sitemap-listed public path.
 */
export const PRERENDER_PATHS = [...ACCESS_TABLES.prerenderPaths];

/**
 * Pages that get a baked SHARE CARD: their `<head>` alone, written to static
 * HTML so a link pasted into WhatsApp, Instagram, iMessage, X or Slack unfurls
 * with the page's own title, description and image. Link-preview crawlers run
 * no JavaScript, so without this they read spa.html's brand-level defaults.
 * These are the rules with `indexing: "sitemapShareCard"`. The Studio landing
 * is the one entry; why it is baked head-only is written on its rule in
 * `src/app/accessRules.ts`.
 *
 * A share card is either indexed (also in QUIET_PUBLIC_PATHS, so its robots
 * meta must allow indexing) or de-indexed (absent there, so its robots meta
 * must carry noindex). isIndexedShareCard tells prerender.mjs which to check.
 *
 * Two rules, held by assertShareCardPaths:
 *   1. No entry may be gated. A path inside a gated prefix passes only when it
 *      is a public exception (the way `/studio` is the studio shopfront).
 *   2. No entry may also be in PRERENDER_PATHS. Both passes write the same
 *      dist/<path>/index.html, so a path in both would be baked twice and the
 *      second write would silently win.
 */
export const SHARE_CARD_PATHS = [...ACCESS_TABLES.shareCardPaths];

/**
 * True when a share-card path is also an indexed public page (listed in
 * QUIET_PUBLIC_PATHS). prerender.mjs then requires a robots meta that allows
 * indexing, and requires noindex for every other share card.
 */
export function isIndexedShareCard(publicPath) {
  return QUIET_PUBLIC_PATHS.includes(publicPath);
}

/**
 * Throw if SHARE_CARD_PATHS breaks either rule above. Lists every offender, so
 * a bad edit is fixed in one pass.
 */
export function assertShareCardPaths() {
  assertNoGatedPaths(SHARE_CARD_PATHS);
  const prerendered = new Set(PRERENDER_PATHS);
  const bakedTwice = SHARE_CARD_PATHS.filter((candidatePath) =>
    prerendered.has(candidatePath),
  );
  if (bakedTwice.length > 0) {
    throw new Error(
      `SHARE_CARD_PATHS contains paths that PRERENDER_PATHS already bakes in full. Both passes write the same index.html, so keep each path in one list only:\n  ${bakedTwice.join("\n  ")}`,
    );
  }
}

/**
 * Throw if PRERENDER_PATHS contains anything not in QUIET_PUBLIC_PATHS. Keeps
 * the prerendered set honest: it can only ever be a subset of the vetted public
 * surface, never a path that is gated or otherwise unlisted.
 */
export function assertPrerenderSubset() {
  const surface = new Set(QUIET_PUBLIC_PATHS);
  const strays = PRERENDER_PATHS.filter(
    (candidatePath) => !surface.has(candidatePath),
  );
  if (strays.length > 0) {
    throw new Error(
      `PRERENDER_PATHS contains paths not in QUIET_PUBLIC_PATHS:\n  ${strays.join("\n  ")}`,
    );
  }
}

/**
 * Throw if any path is gated. Lists every offender rather than the first, so a
 * bad edit is fixed in one pass.
 */
export function assertNoGatedPaths(paths) {
  const leaked = paths.filter((candidatePath) => isGatedPath(candidatePath));
  if (leaked.length > 0) {
    throw new Error(
      `Refusing to proceed: these paths are GATED per src/app/accessRules.ts:\n  ${leaked.join("\n  ")}`,
    );
  }
}

/**
 * Fetch the published-persona handles from the backend
 * (`GET /subprofiles/public-handles`) and turn them into dynamic `/p/:handle`
 * sitemap/prerender entries.
 *
 * BACKEND ROUTE: `GET /subprofiles/public-handles`, declared in
 * queerpulse-backend `src/subprofiles/subprofiles.controller.ts` (`@Public()`,
 * throttled) and served by `SubprofilePublicReadService.listPublicHandles`.
 * This script is that route's ONLY consumer, and it runs at BUILD time, so the
 * route has no call site anywhere under `src/`. A scan that diffs backend
 * routes against frontend `src/` call sites therefore reports it as orphaned.
 * It is not. Deleting it breaks every persona page's discoverability. The
 * backend route carries a matching CONSUMER note pointing back here.
 *
 * NEVER FAILS THE BUILD. A demo or offline build has to succeed with no API
 * reachable, so a missing `apiUrl`, a network error, a non-2xx, or bad JSON
 * all return an empty array. That is deliberate, and it is also the trap: an
 * empty return used to be indistinguishable from a healthy backend with
 * nothing published, which is how a silent SEO regression hides inside a green
 * build. So the three outcomes now log distinctly, and a genuine FAILURE logs
 * at `console.error` naming the URL and the reason.
 *
 * The one thing that DOES throw is `assertNoGatedPaths`. A gated path reaching
 * the sitemap is a privacy leak rather than a fetch problem, and it is held
 * outside the try below so `generate-sitemap.mjs` exits non-zero on it, exactly
 * as it already does for the static `QUIET_PUBLIC_PATHS` list.
 */
export async function fetchSubprofilePublicPaths(apiUrl) {
  if (!apiUrl) {
    console.log(
      "[publicPaths] No API URL configured, so persona handles were never requested. This build gets zero /p/* paths, which is expected for a demo or offline build.",
    );
    return [];
  }

  const endpointUrl = `${apiUrl.replace(/\/$/, "")}/subprofiles/public-handles`;
  let entries;

  try {
    const response = await fetch(endpointUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
    }
    const body = await response.json();
    entries = (body.items ?? [])
      .filter(
        (item) =>
          item && typeof item.handle === "string" && item.handle.length > 0,
      )
      .map((item) => ({
        path: `/p/${item.handle}`,
        lastmod: item.updatedAt ?? null,
      }));
  } catch (error) {
    console.error(
      `[publicPaths] PERSONA HANDLES UNAVAILABLE. GET ${endpointUrl} failed: ${error.message}`,
    );
    console.error(
      "[publicPaths] Every /p/:handle page is missing from the sitemap and the prerender set for this build.",
    );
    console.error(
      "[publicPaths] The build is allowed to continue so that demo and offline builds still succeed. On a production build, treat this as broken and re-run once the API answers.",
    );
    return [];
  }

  // Deliberately outside the try: this is the privacy guard, and it must be
  // able to fail the build instead of being downgraded to a fetch warning.
  assertNoGatedPaths(entries.map((entry) => entry.path));

  if (entries.length === 0) {
    console.warn(
      `[publicPaths] GET ${endpointUrl} answered OK and returned zero published persona handles, so this build has no /p/* paths. The endpoint is healthy and simply has nothing published yet.`,
    );
  } else {
    console.log(
      `[publicPaths] Fetched ${entries.length} persona handle(s) from ${endpointUrl}.`,
    );
  }

  return entries;
}
