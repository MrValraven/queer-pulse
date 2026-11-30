import { isDemoModeRuntime } from "../../shared/api/demoModeRuntime";

/**
 * Readable Studio links: `/studio/<playlist|album|track>/<param>`, where the
 * param is the item's name as a slug, a hyphen, then an 8-character code
 * (`late-night-feelings-052f33ca`). The code is the first 8 hex characters of
 * the uuid; a name with nothing left after folding gives the code alone. A
 * full uuid still reads as a param, so old links keep opening.
 *
 * The backend twin (`queerpulse-backend/src/studio/studio-link-param.ts`)
 * holds the same slug and parse rules and the same test tables; change both
 * together. The frontend adds demo ids: a demo id gets an FNV-1a code, and in
 * demo runtime a demo id reads as a full id.
 */
export const STUDIO_LINK_SLUG_MAX_LENGTH = 60;
export const STUDIO_LINK_PARAM_MAX_LENGTH = 120;
export const STUDIO_LINK_REGISTRY_MAX_ENTRIES = 500;

const STUDIO_LINK_CODE_LENGTH = 8;

export type StudioLinkItemKind = "playlist" | "release" | "track";

export type StudioLinkParam =
  { kind: "id"; id: string } | { kind: "code"; code: string; slug: string };

export type StudioLinkCodeParam = Extract<StudioLinkParam, { kind: "code" }>;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
// Demo Studio ids are slugs; only demo runtime reads them.
const DEMO_ID_PATTERN = /^demo-[a-z0-9-]+$/;
const CODE_PATTERN = /^[0-9a-f]{8}$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COMBINING_MARKS_PATTERN = /[\u0300-\u036f]/g;
const NON_SLUG_RUN_PATTERN = /[^a-z0-9]+/g;
const EDGE_HYPHENS_PATTERN = /^-+|-+$/g;
const TRAILING_HYPHENS_PATTERN = /-+$/;

const FNV_OFFSET_BASIS = 0x811c9dc5;
const FNV_PRIME = 0x01000193;

/** The name folded to `a-z0-9` words joined by single hyphens, at most 60
 *  characters, cut at a word boundary when one sits inside the cap. */
export function studioLinkSlug(name: string): string {
  const folded = name
    .normalize("NFKD")
    .replace(COMBINING_MARKS_PATTERN, "")
    .toLowerCase()
    .replace(NON_SLUG_RUN_PATTERN, "-")
    .replace(EDGE_HYPHENS_PATTERN, "");
  if (folded.length <= STUDIO_LINK_SLUG_MAX_LENGTH) return folded;
  const cut = folded.slice(0, STUDIO_LINK_SLUG_MAX_LENGTH);
  if (folded.charAt(STUDIO_LINK_SLUG_MAX_LENGTH) === "-") {
    return cut.replace(TRAILING_HYPHENS_PATTERN, "");
  }
  const lastHyphenIndex = cut.lastIndexOf("-");
  const wordCut = lastHyphenIndex > 0 ? cut.slice(0, lastHyphenIndex) : cut;
  return wordCut.replace(TRAILING_HYPHENS_PATTERN, "");
}

/** FNV-1a 32-bit over the id's UTF-16 code units, as 8 hex characters. */
function fnv1aCode(id: string): string {
  let hash = FNV_OFFSET_BASIS;
  for (
    let characterIndex = 0;
    characterIndex < id.length;
    characterIndex += 1
  ) {
    hash ^= id.charCodeAt(characterIndex);
    hash = Math.imul(hash, FNV_PRIME);
  }
  return (hash >>> 0).toString(16).padStart(STUDIO_LINK_CODE_LENGTH, "0");
}

/** The 8-character code: a uuid's first 8 characters, lowercased; any other
 *  id (a demo id) gets its FNV-1a hash. */
export function studioLinkCode(id: string): string {
  const lowercasedId = id.toLowerCase();
  return UUID_PATTERN.test(lowercasedId)
    ? lowercasedId.slice(0, STUDIO_LINK_CODE_LENGTH)
    : fnv1aCode(id);
}

/** `<slug>-<code>`, or the code alone when the name gives no slug. */
export function buildStudioLinkParam(id: string, name: string | null): string {
  const slug = name === null ? "" : studioLinkSlug(name);
  const code = studioLinkCode(id);
  return slug ? `${slug}-${code}` : code;
}

function parsedCodeParam(lowercasedParam: string): StudioLinkCodeParam | null {
  const hyphenIndex = lowercasedParam.lastIndexOf("-");
  const code = lowercasedParam.slice(hyphenIndex + 1);
  if (!CODE_PATTERN.test(code)) return null;
  if (hyphenIndex === -1) return { kind: "code", code, slug: "" };
  const slug = lowercasedParam.slice(0, hyphenIndex);
  return SLUG_PATTERN.test(slug) ? { kind: "code", code, slug } : null;
}

/** Reads a route param: a full uuid gives `id`, `<slug>-<code>` or a bare
 *  code gives `code`. In demo runtime a demo id that is not code-shaped
 *  gives `id`. Anything else, or anything over 120 characters, is null. */
export function parseStudioLinkParam(rawParam: string): StudioLinkParam | null {
  const lowercasedParam = rawParam.toLowerCase();
  if (lowercasedParam.length > STUDIO_LINK_PARAM_MAX_LENGTH) return null;
  if (UUID_PATTERN.test(lowercasedParam)) {
    return { kind: "id", id: lowercasedParam };
  }
  const codeParam = parsedCodeParam(lowercasedParam);
  if (codeParam) return codeParam;
  return isDemoModeRuntime() && DEMO_ID_PATTERN.test(lowercasedParam)
    ? { kind: "id", id: lowercasedParam }
    : null;
}

/** True for a uuid, or for a demo id in demo runtime that does not read as
 *  a code. */
export function isStudioFullId(value: string): boolean {
  return parseStudioLinkParam(value)?.kind === "id";
}

/** True when `linkParam` names the item `id`: the id itself, or a param
 *  whose code is the id's code (an old name still points at the item). */
export function isStudioLinkParamOf(linkParam: string, id: string): boolean {
  if (linkParam.toLowerCase() === id.toLowerCase()) return true;
  const parsedParam = parseStudioLinkParam(linkParam);
  return (
    parsedParam?.kind === "code" && parsedParam.code === studioLinkCode(id)
  );
}

export interface StudioLinkCandidate {
  id: string;
  name: string;
}

export type StudioLinkPick =
  { kind: "found"; id: string } | { kind: "none" } | { kind: "ambiguous" };

/** The one candidate a code param names: the single code match, or among
 *  several code matches the single one whose name gives the param's slug. */
export function pickStudioLinkCandidate(
  linkParam: StudioLinkCodeParam,
  candidates: readonly StudioLinkCandidate[],
): StudioLinkPick {
  const codeMatches = candidates.filter(
    (candidate) => studioLinkCode(candidate.id) === linkParam.code,
  );
  const [firstCodeMatch] = codeMatches;
  if (firstCodeMatch === undefined) return { kind: "none" };
  if (codeMatches.length === 1) return { kind: "found", id: firstCodeMatch.id };
  const slugMatches = codeMatches.filter(
    (candidate) => studioLinkSlug(candidate.name) === linkParam.slug,
  );
  const [firstSlugMatch] = slugMatches;
  return slugMatches.length === 1 && firstSlugMatch !== undefined
    ? { kind: "found", id: firstSlugMatch.id }
    : { kind: "ambiguous" };
}

// The ids this session built links for, so a page opened from one of them
// reads the id without asking the server to resolve the param.
const rememberedIdsByKey = new Map<string, string>();

function registryKey(kind: StudioLinkItemKind, linkParam: string): string {
  const runtimeName = isDemoModeRuntime() ? "demo" : "live";
  return `${runtimeName}:${kind}:${linkParam.toLowerCase()}`;
}

/** Remembers which id a built param points at; the oldest entry goes once
 *  the registry holds more than 500. */
export function rememberStudioLinkId(
  kind: StudioLinkItemKind,
  linkParam: string,
  id: string,
): void {
  const key = registryKey(kind, linkParam);
  rememberedIdsByKey.delete(key);
  rememberedIdsByKey.set(key, id);
  while (rememberedIdsByKey.size > STUDIO_LINK_REGISTRY_MAX_ENTRIES) {
    const oldestKey = rememberedIdsByKey.keys().next().value;
    if (oldestKey === undefined) break;
    rememberedIdsByKey.delete(oldestKey);
  }
}

export function rememberedStudioLinkId(
  kind: StudioLinkItemKind,
  linkParam: string,
): string | null {
  return rememberedIdsByKey.get(registryKey(kind, linkParam)) ?? null;
}

/** Empties the registry (tests). */
export function clearRememberedStudioLinkIds(): void {
  rememberedIdsByKey.clear();
}
