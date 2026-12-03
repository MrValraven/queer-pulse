/**
 * Static EN/PT push-copy catalog, bundled straight into the service worker
 * (imported statically by `sw.ts`, same as `pushPayload.ts`). It stays out of
 * the app's lazy i18n chunks, because those aren't reachable from a worker
 * context. Keep this small: only strings a push notification renders.
 *
 * The backend stays language-neutral (see the push-notifications-expansion
 * design doc): a sender attaches an opaque `l10n.titleKey`/`bodyKey` + params,
 * and `formatPushCopy` resolves them here in the recipient's language, falling
 * back to the payload's plain `title`/`body` (the English string every sender
 * still sets) when the key/lang can't be resolved. iOS renders the plain
 * fallback directly and never sees this catalog.
 */

import { PUSH_COPY_EN, PUSH_COPY_PT } from "./pushMessages.generated";

export type PushLang = "en" | "pt";

/** Mirrors `src/shared/i18n/translate.ts`'s `{token}` interpolation exactly. */
const INTERPOLATION = /\{(\w+)\}/g;

/** Matches a still-unresolved `{token}` left over after interpolation. */
const UNRESOLVED_TOKEN = /\{\w+\}/;

/**
 * Task 22: a business reply's push names the staff member who wrote it,
 * beside the business, when both attribution switches allow it
 * (`push.listener.ts:477-533`).
 */
export const STAFF_TITLE_KEY = "push:messages.staffTitle";

/**
 * ENG-414: the event reminder's "view" action button label. LOCKSTEP with
 * the backend sender (`queerpulse-backend/src/events/event-reminders.service.ts`),
 * which sets it as the action's `titleKey`.
 */
export const EVENT_REMINDER_ACTION_DETAILS_KEY =
  "push:event.reminder.actionDetails";

/**
 * The copy itself is generated from the backend kind spec
 * (`queerpulse-backend/src/notifications/kinds/`) into
 * `pushMessages.generated.ts`, from the entry the server renders for iOS, so
 * each key's text is written once. Edit it on its backend entry and rerun
 * `pnpm run notifications:emit-kinds` there.
 */
const en: Readonly<Record<string, string>> = PUSH_COPY_EN;

const pt: Readonly<Record<string, string>> = PUSH_COPY_PT;

/** Exported read-only for the spec's EN/PT key-parity and copy checks. */
export const CATALOG: Readonly<
  Record<PushLang, Readonly<Record<string, string>>>
> = { en, pt };

/** Replace `{token}` placeholders; an unknown token is left intact. */
function interpolate(
  template: string,
  params?: Record<string, string>,
): string {
  if (!params) return template;
  return template.replace(INTERPOLATION, (match, token: string) => {
    const value = params[token];
    return value === undefined ? match : value;
  });
}

export interface PushCopySource {
  title: string;
  body: string;
  l10n?: {
    titleKey?: string;
    bodyKey?: string;
    params?: Record<string, string>;
    communityKind?: "community" | "book_club";
  };
}

const TRAILING_COPY_FIELD = /\.(title|body)$/;

/**
 * The book club variant of a push key: the trailing `.title` / `.body`
 * becomes `.bookClub.title` / `.bookClub.body`
 * (`push:community.supportOffered.title` becomes
 * `push:community.supportOffered.bookClub.title`). A key with neither ending
 * comes back unchanged.
 */
export function bookClubPushKey(key: string): string {
  return key.replace(TRAILING_COPY_FIELD, ".bookClub.$1");
}

/**
 * The catalog template for `key`: a book club push reads its variant when
 * the catalog has one, then the base key. `undefined` when neither resolves.
 */
function templateFor(
  table: Readonly<Record<string, string>>,
  key: string | undefined,
  isBookClubPush: boolean,
): string | undefined {
  if (key === undefined) return undefined;
  const variantTemplate = isBookClubPush
    ? table[bookClubPushKey(key)]
    : undefined;
  return variantTemplate ?? table[key];
}

/**
 * Resolve the notification's rendered title/body for `lang`. Falls back to
 * the payload's plain `title`/`body` per field when its key is absent, the
 * key isn't in the catalog, or there is no `l10n` block at all. So a push
 * from before this feature (or a key the catalog hasn't caught up with) still
 * renders correctly.
 *
 * A resolved title that still holds an unresolved `{token}` also falls back
 * to the plain title. `pushCoalesce` folds a burst into a summary and
 * replaces the payload's params with `{ count, name }`, so a staff title
 * template carried through unchanged would read "Rui from {business}"; the
 * plain title is always the business name and is safe on its own.
 *
 * A push about a book club (`l10n.communityKind` is `book_club`) first tries
 * each key's book club variant (`bookClubPushKey`), then the base key, then
 * the plain text.
 */
export function formatPushCopy(
  payload: PushCopySource,
  lang: PushLang,
): { title: string; body: string } {
  const table = CATALOG[lang] ?? CATALOG.en;
  const titleKey = payload.l10n?.titleKey;
  const bodyKey = payload.l10n?.bodyKey;
  const params = payload.l10n?.params;
  const isBookClubPush = payload.l10n?.communityKind === "book_club";

  const titleTemplate = templateFor(table, titleKey, isBookClubPush);
  const bodyTemplate = templateFor(table, bodyKey, isBookClubPush);
  const interpolatedTitle =
    titleTemplate !== undefined
      ? interpolate(titleTemplate, params)
      : undefined;

  return {
    title:
      interpolatedTitle !== undefined &&
      !UNRESOLVED_TOKEN.test(interpolatedTitle)
        ? interpolatedTitle
        : payload.title,
    body:
      bodyTemplate !== undefined
        ? interpolate(bodyTemplate, params)
        : payload.body,
  };
}

/** A notification action as the validated payload carries it (ENG-414). */
export interface PushActionSource {
  action: string;
  title: string;
  titleKey?: string;
}

/**
 * ENG-414: resolve each action button's label for `lang`, with the same
 * lookup and fallback `formatPushCopy` uses for the body. A `titleKey` found
 * in the catalog wins; a missing key, an unknown key or an unknown language
 * keeps the action's plain English `title`. The result drops `titleKey`, so
 * only the fields `showNotification` reads reach it.
 */
export function formatPushActions(
  actions: readonly PushActionSource[] | undefined,
  lang: PushLang,
): { action: string; title: string }[] | undefined {
  if (!actions) return undefined;
  const table = CATALOG[lang] ?? CATALOG.en;
  return actions.map(({ action, title, titleKey }) => {
    const localizedTitle = titleKey !== undefined ? table[titleKey] : undefined;
    return { action, title: localizedTitle ?? title };
  });
}
