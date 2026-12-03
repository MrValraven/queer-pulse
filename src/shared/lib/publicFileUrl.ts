import { createContext, useCallback, useContext, useState } from "react";
import {
  AuthContext,
  type AuthContextValue,
} from "../../app/providers/authContext";
import { API_BASE_URL } from "../api/config";

/**
 * Key prefixes a signed-out visitor may load through `GET /files/*`. Each one
 * is a scoped copy whose key names nobody: the homepage and Studio landing
 * copies, and the generic public copies a public surface hands out. Every
 * other key on `/files/*` is members only, so a signed-out request for it
 * comes back 401 and the browser would paint a broken image.
 *
 * `scripts/prerender.mjs` keeps its own copy of this list for the build-time
 * check on the baked homepage; change both together.
 */
export const SIGNED_OUT_READABLE_KEY_PREFIXES = [
  "homepage-landing/",
  "studio-landing/",
  "public-copies/",
] as const;

const FILES_PATH_SEGMENT = "/files/";

/** Read when the auth module offers no context at all; holds no session. */
const NoSessionContext = createContext<AuthContextValue | null>(null);

/**
 * The auth context to read. Component tests often replace the auth module
 * with a stub that exports `useAuth` alone, and reading the missing
 * `AuthContext` binding from such a stub throws. Those renders read
 * {@link NoSessionContext}, so one hook call happens on every render either
 * way and the image passes through as it did before this gate existed.
 */
function authContextOrFallback(): typeof NoSessionContext {
  try {
    return AuthContext ?? NoSessionContext;
  } catch {
    return NoSessionContext;
  }
}

/** Set once the missing-provider warning has been logged for this module. */
let hasWarnedMissingAuthProvider = false;

/**
 * Logs one dev-build warning per module load when an image gate renders with
 * no auth session to read (no `AuthProvider` above it, or a stubbed auth
 * module). Every `/files/*` URL then passes through ungated, which is what an
 * isolated component test wants and a real page must never do. Silent under
 * Vitest and in production builds.
 */
function warnMissingAuthProviderOnce(): void {
  if (hasWarnedMissingAuthProvider) return;
  if (!import.meta.env.DEV || import.meta.env.MODE === "test") return;
  hasWarnedMissingAuthProvider = true;
  console.warn(
    "[publicFileUrl] useViewerSafeImage rendered with no AuthProvider above it, so members-only /files/ images pass through to every viewer. Mount the image under AuthProvider.",
  );
}

/** The origins a `/files/*` URL can live on: the API and this page. */
function filesOrigins(): string[] {
  const origins: string[] = [];
  if (typeof window !== "undefined") origins.push(window.location.origin);
  if (API_BASE_URL) {
    try {
      const base =
        typeof window === "undefined" ? undefined : window.location.href;
      origins.push(new URL(API_BASE_URL, base).origin);
    } catch {
      // A malformed API_BASE_URL leaves the page origin as the only match.
    }
  }
  return origins;
}

/** {@link filesOrigins}, read once: neither origin changes after load. */
const FILES_ORIGINS = filesOrigins();

/** True when a storage key sits under a signed-out-readable prefix. */
function isSignedOutReadableKey(key: string): boolean {
  return SIGNED_OUT_READABLE_KEY_PREFIXES.some((prefix) =>
    key.startsWith(prefix),
  );
}

/**
 * The storage key a `/files/*` URL points at (the path after `/files/`), or
 * null when the URL is not one of ours. External hosts (Google avatars,
 * Unsplash) and `blob:` / `data:` previews all read as null.
 */
export function filesUrlKey(url: string | null | undefined): string | null {
  if (!url) return null;
  let parsed: URL;
  try {
    const base =
      typeof window === "undefined"
        ? API_BASE_URL || "http://localhost"
        : window.location.href;
    parsed = new URL(url, base);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  const isOwnOrigin =
    typeof window === "undefined"
      ? url.startsWith(FILES_PATH_SEGMENT) ||
        (API_BASE_URL !== "" && url.startsWith(API_BASE_URL))
      : FILES_ORIGINS.includes(parsed.origin);
  if (!isOwnOrigin) return null;
  const segmentIndex = parsed.pathname.indexOf(FILES_PATH_SEGMENT);
  if (segmentIndex === -1) return null;
  const key = parsed.pathname.slice(segmentIndex + FILES_PATH_SEGMENT.length);
  return key === "" ? null : key;
}

/** True when the URL is served by our own `GET /files/*` route. */
export function isFilesUrl(url: string | null | undefined): boolean {
  return filesUrlKey(url) !== null;
}

/**
 * True when a signed-out visitor may load this `/files/*` URL: its key sits
 * under one of {@link SIGNED_OUT_READABLE_KEY_PREFIXES}. False for every other
 * `/files/*` URL and for anything that is not a `/files/*` URL at all.
 */
export function isSignedOutReadableFileUrl(
  url: string | null | undefined,
): boolean {
  const key = filesUrlKey(url);
  if (key === null) return false;
  return isSignedOutReadableKey(key);
}

/**
 * True when `url` is an http(s) URL (absolute, or relative to this page)
 * whose path holds a `/files/` key outside
 * {@link SIGNED_OUT_READABLE_KEY_PREFIXES}, on any origin at all. The backend
 * builds file URLs from its own `API_URL`, which a misconfigured build can
 * leave on a different origin from `VITE_API_URL`, so {@link filesUrlKey}
 * would read such a URL as external. Share tags (og:image, twitter:image)
 * judge by the path alone: a link-preview crawler has no session either way.
 */
export function isMemberOnlyFilesPathUrl(
  url: string | null | undefined,
): boolean {
  if (!url) return false;
  let parsed: URL;
  try {
    const base =
      typeof window === "undefined"
        ? API_BASE_URL || "http://localhost"
        : window.location.href;
    parsed = new URL(url, base);
  } catch {
    return false;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
  const segmentIndex = parsed.pathname.indexOf(FILES_PATH_SEGMENT);
  if (segmentIndex === -1) return false;
  const key = parsed.pathname.slice(segmentIndex + FILES_PATH_SEGMENT.length);
  return key !== "" && !isSignedOutReadableKey(key);
}

/**
 * True when a viewer in this auth state should never be handed `url`: the
 * viewer is known to be signed out (the session check has settled) and the
 * URL is a members-only `/files/*` URL. While `GET /auth/me` is still in
 * flight the URL passes through, so a member never sees initials flash on
 * each page load; a signed-out 401 during that window lands on the caller's
 * `onError` fallback. Pure, so hook-free code and tests can share it.
 */
export function isImageHiddenFromViewer(
  url: string | null | undefined,
  viewer: { loggedIn: boolean; checking: boolean },
): boolean {
  if (!url) return false;
  const isKnownSignedOut = !viewer.loggedIn && !viewer.checking;
  if (!isKnownSignedOut) return false;
  return isFilesUrl(url) && !isSignedOutReadableFileUrl(url);
}

/**
 * The image source this viewer may request, or `undefined` when the browser
 * must not ask for it. A visitor known to be signed out gets `undefined` for a
 * members-only `/files/*` URL, so the caller paints its initials or
 * placeholder before any request is made and no 401 ever turns into a broken
 * image. While the session check is still running the URL passes through, and
 * every caller pairs this hook with an `onError` fallback that covers the 401
 * a signed-out visitor gets in that window. Signed-out-readable copies and
 * external URLs always pass through unchanged.
 *
 * Demo mode needs no branch of its own: the auth context already carries the
 * demo session (`loggedIn` follows the mock sign-in, `checking` is false).
 * A render with no `AuthProvider` (an isolated component test) passes the URL
 * through, since there is no session to judge.
 */
export function useViewerSafeImage(
  src: string | null | undefined,
): string | undefined {
  const auth = useContext(authContextOrFallback());
  if (!src) return undefined;
  if (!auth) {
    warnMissingAuthProviderOnce();
    return src;
  }
  return isImageHiddenFromViewer(src, auth) ? undefined : src;
}

export interface FallbackImage {
  /** The source to render, or `undefined` when the caller shows its fallback. */
  imageSrc: string | undefined;
  /** Hand to the `<img>`'s `onError`; the fallback shows from then on. */
  handleImageError: () => void;
}

/**
 * {@link useViewerSafeImage} plus a load-failure fallback, for raw `<img>`
 * call sites: `imageSrc` turns `undefined` both before a request a signed-out
 * viewer must not make and after any image fails to load, so the caller only
 * branches on one value to paint its initials or placeholder. The failure is
 * keyed by the source that failed, so a new `src` gets a fresh attempt.
 */
export function useFallbackImage(
  src: string | null | undefined,
): FallbackImage {
  const viewerSrc = useViewerSafeImage(src);
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const handleImageError = useCallback(
    () => setFailedSrc(viewerSrc),
    [viewerSrc],
  );
  const isFailed = viewerSrc !== undefined && viewerSrc === failedSrc;
  return { imageSrc: isFailed ? undefined : viewerSrc, handleImageError };
}
