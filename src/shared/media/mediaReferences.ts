import {
  routes,
  adminQuizshowTemplatePath,
  businessPath,
  personaPath,
  personaUpdatesPath,
  communityHref,
} from "../../app/routeMap";
import {
  cinemaCollectionPath,
  cinemaFilmPath,
} from "../../features/cinema/cinemaPaths";
import { quizshowGamePath } from "../../features/quizshow/quizshowPaths";
import { studioReleasePath } from "../../features/studio/studioPaths";
import {
  gatheringPath,
  manageGatheringPath,
} from "../../features/gatherings/data";

/**
 * Every place an uploaded image can be in use. Mirrors the backend
 * `MediaReferenceType` (`queerpulse-backend/src/media-references/media-reference.types.ts`)
 * exactly — keep the two unions in lockstep.
 */
export type MediaReferenceType =
  | "profile-photo" // Profile.avatarUrl
  | "showcase" // WorkItem.imageUrl
  | "story-cover" // MagazineIssue.coverUrl
  | "event-photo" // EventPhoto.storageKey
  | "event-cover" // Event.coverImageUrl
  | "group-avatar" // Conversation.avatarUrl
  | "listing" // Listing.photos.*
  | "listing-menu" // Listing.menu.file.url
  | "persona-avatar" // Subprofile.avatarUrl
  | "persona-cover" // Subprofile.coverUrl
  | "persona-item" // SubprofileItem.imageUrl
  | "community-post" // CommunityPost.image
  | "community-cover" // Community.coverImageUrl
  | "community-avatar" // Community.avatarImageUrl
  | "card-crest" // CommunityCard.crestMediaKey
  | "card-background" // CommunityCard.backgroundMediaKey
  | "cinema-cover" // CinemaTitle.coverImageUrl
  | "cinema-collection-cover" // CinemaCollection.coverImageUrl
  | "cinema-submission-poster" // CinemaSubmission.posterKey
  | "cinema-caption" // CinemaCaptionTrack.vttKey (entityId is the title id, label is the track label)
  | "landlord" // Landlord.photo
  | "company-work" // Company.work[].imageUrl
  | "housing" // HousingListing.gallery[]
  | "magazine-author" // MagazineAuthor.avatarUrl
  | "changemaker" // Changemaker.imageUrl
  | "collection" // Collection.cover
  | "magazine-article" // MagazineArticle.blocks[].src / .socialImage
  | "magazine-deck" // MagazineDeck.cover / .slides[] image refs
  | "message-photo" // Message.attachment (a photo sent in a conversation)
  | "press-contact" // PressContact.avatarUrl
  | "sticker" // Sticker.storageKey
  | "studio-cover" // StudioRelease.coverKey
  | "persona-post" // SubprofilePost.imageKey (Studio v3; label is the post body)
  | "quizshow-question" // QuizshowQuestion.mediaRef (label is the event title)
  | "quizshow-game-question" // QuizshowGame question image (entityId is the game id, label is the game title)
  | "quizshow-template-question" // QuizshowTemplate question image (entityId is the template id, label is the EN card title else the PT one, slug is empty)
  | "vj-clip" // VjClip.storageKey (admin VJ library, platform artwork)
  | "vj-thumbnail" // VjClip.thumbnailStorageKey
  | "vj-preview"; // VjClip.previewStorageKey

/** One place an uploaded image is referenced. The backend owns `entityId`/
 *  `label`/`slug`; the frontend owns turning `type` into a localized label
 *  and a clickable route. */
export interface MediaReference {
  type: MediaReferenceType;
  /** UUID of the referencing row (the parent persona for a persona-item). */
  entityId: string;
  /** Human title of the item, e.g. "Décima Casa". May be '' if the row has none. */
  label: string;
  /** Slug where the entity has one, for building the frontend link. */
  slug?: string;
  /** The kind of the referencing community, on the community-backed types.
   *  Absent means a community. */
  communityKind?: "community" | "book_club";
}

/** i18n key for the category label, e.g. "shared:mediaRef.persona-avatar". */
export function mediaReferenceLabelKey(type: MediaReferenceType): string {
  return `shared:mediaRef.${type}`;
}

/**
 * Route to the referenced item, or `null` when no viewer-appropriate route
 * exists for that reference (renders as a plain label instead of a link).
 *
 * Every case below was confirmed against the real router
 * (`src/app/routeMap.ts` + each feature's `routes.tsx`) rather than
 * hand-written:
 * - `profile-photo` / `showcase` → member profile `/members/:slug`
 *   (`src/features/members/routes.tsx`).
 * - `event-cover` → gathering detail `/gatherings/:slug`; `event-photo` →
 *   its photo album `/gatherings/:slug/photos`
 *   (`src/features/gatherings/routes.tsx`).
 * - `listing` / `listing-menu` → the local directory's real
 *   `businessPath(slug)` builder; a menu file resolves to the same listing
 *   page as its photos.
 * - `persona-avatar` / `persona-cover` / `persona-item` → the standalone
 *   persona route via `personaPath(slug)` (`/p/:handle`).
 * - `cinema-cover` → the film page, `cinemaFilmPath(slug)`
 *   (`/cinema/films/:slug`). The backend sends the title's slug.
 * - `cinema-collection-cover` → the collection page,
 *   `cinemaCollectionPath(slug)`. The backend sends the collection's slug.
 * - `cinema-submission-poster` → "My submissions", `routes.cinemaSubmitMine`:
 *   a poster belongs to the uploader's own submission, which has no page of
 *   its own.
 * - `cinema-caption` → label only: the backend sends the title id as
 *   `entityId` and no slug, and only a Maintainer uploads caption files.
 * - `landlord` → `/work/landlord/:slug`; `company-work` →
 *   `${routes.company}/:slug` (both real routes in
 *   `src/features/economy/routes.tsx`) — despite the plan's draft assuming
 *   these had no deep link, the routes exist.
 * - `housing` → `${routes.housing}/:slug` (`HousingListingPage`).
 * - `magazine-author` → `${routes.author}/:slug` (`AuthorPage`, which does
 *   fetch a live author by slug) — also a real route the plan's draft
 *   assumed didn't exist.
 * - `changemaker` → `/changemaker/:slug` (`ChangemakerStoryPage`).
 * - `community-cover` / `community-avatar` → `communityHref` (a book club opens under /book-club).
 * - `quizshow-question` → the event's Manage page on its Live game tab,
 *   `manageGatheringPath(slug, "quizshow")` (`?tab=quizshow`, read by
 *   `manageGatheringTabFromParam` in `src/features/gatherings/gatheringPaths.ts`).
 *   The backend sends the event's slug and title for a Pulse Live question image.
 * - `quizshow-game-question` → the game's page, `quizshowGamePath(entityId)`
 *   (`/play/games/:gameId`). The backend sends the game id as `entityId` and
 *   the game title as `label`, with an empty slug.
 * - `quizshow-template-question` → the staff template page,
 *   `adminQuizshowTemplatePath(entityId)` (`/admin/quizshow/templates/:templateId`).
 *   The backend sends the template id as `entityId` and the EN card title
 *   (else the PT one) as `label`, with an empty slug.
 * - `card-crest` / `card-background` → the ISSUING community's page: a
 *   membership-card programme is designed in a modal on that page and has no
 *   route of its own, and the backend already resolves the reference to the
 *   community rather than to the `community_cards` row.
 * - `magazine-article` / `magazine-deck` → `?id=<slug>` query links, since
 *   both routes read the slug from a search param rather than a path segment.
 * - `group-avatar` (private conversation), `community-post` (no
 *   single-post route — posts render inline in a community's tabs),
 *   `story-cover` (the issue route has no `:number` param yet — it always
 *   shows the current issue), `collection` (`/account/collections` is
 *   the owner-only list rather than a per-collection page),
 *   `message-photo` (a private conversation the cross-user admin console
 *   must never deep-link into), and `sticker` (platform artwork belonging
 *   to an admin-built pack, with no member-visible page of its own) have
 *   no viewer-appropriate route today → label only.
 */
export function mediaReferenceHref(reference: MediaReference): string | null {
  const { type, entityId, slug, communityKind } = reference;
  switch (type) {
    case "profile-photo":
    case "showcase":
      return slug ? `${routes.members}/${slug}` : null;
    case "event-cover":
      return slug ? gatheringPath(slug) : null;
    case "event-photo":
      return slug ? `${gatheringPath(slug)}/photos` : null;
    case "listing":
    case "listing-menu":
      return slug ? businessPath(slug) : null;
    case "persona-avatar":
    case "persona-cover":
    case "persona-item":
      return slug ? personaPath(slug) : null;
    case "community-cover":
    case "community-avatar":
      return slug ? communityHref({ kind: communityKind, slug }) : null;
    // A card programme has no page of its own: the backend already resolves
    // these to the ISSUING community, and a collective-issued programme comes
    // back slugless, which falls through to a plain label.
    case "card-crest":
    case "card-background":
      return slug ? communityHref({ kind: communityKind, slug }) : null;
    case "cinema-cover":
      return slug ? cinemaFilmPath(slug) : null;
    case "cinema-collection-cover":
      return slug ? cinemaCollectionPath(slug) : null;
    case "cinema-submission-poster":
      return routes.cinemaSubmitMine;
    case "cinema-caption":
      return null;
    // A Studio release cover. Opens only for a viewer with a Studio grant
    // (anyone else meets the Studio teaser), which is still the right page.
    case "studio-cover":
      return entityId ? studioReleasePath(entityId, null) : null;
    // A persona post's photo. The backend sends no slug for this type, so
    // it renders as a label; a slug, if one ever arrives, opens the persona
    // page's Updates block.
    case "persona-post":
      return slug ? personaUpdatesPath(slug) : null;
    // A Pulse Live question image. The backend sends the event's slug, and
    // the quiz is built on the event's Manage page, Live game tab. A viewer
    // who does not organise the event meets that page's own access check.
    case "quizshow-question":
      return slug ? manageGatheringPath(slug, "quizshow") : null;
    // A question image on a game that is not tied to an event. The game id is
    // the entity id and the slug is empty.
    case "quizshow-game-question":
      return entityId ? quizshowGamePath(entityId) : null;
    // A question image on a quiz template. The template id is the entity id
    // and the slug is empty. The page is staff only, which is who sees media
    // references.
    case "quizshow-template-question":
      return entityId ? adminQuizshowTemplatePath(entityId) : null;
    case "landlord":
      return slug ? `/work/landlord/${slug}` : null;
    case "company-work":
      return slug ? `${routes.company}/${slug}` : null;
    case "housing":
      return slug ? `${routes.housing}/${slug}` : null;
    case "magazine-author":
      return slug ? `${routes.author}/${slug}` : null;
    case "changemaker":
      return slug ? `/changemaker/${slug}` : null;
    // `ArticlePage`/`DeckPage` are registered WITHOUT a `:slug` param and read
    // the slug from `?id=` (`useSearchParams().get("id")`), so a path segment
    // here would 404.
    case "magazine-article":
      return slug ? `${routes.article}?id=${slug}` : null;
    case "magazine-deck":
      return slug ? `${routes.deck}?id=${slug}` : null;
    // A press contact has no page of its own: contacts render as cards inside
    // the one public press-kit page, and `press_contact` has no slug column, so
    // the backend source sends these slugless. The page itself is still the
    // right destination, and it is public, so link to it directly rather than
    // dropping to a label.
    case "press-contact":
      return routes.pressKit;
    // group-avatar (private conversation), community-post (no single-post
    // route), story-cover (issue route has no per-issue param yet), collection
    // (the owner-only /account/collections list has no per-collection page),
    // message-photo (a private conversation, which the cross-user admin
    // console must never deep-link into), and sticker (platform artwork
    // belonging to an admin-built pack, with no member-visible page of its
    // own) → no viewer-appropriate route.
    case "vj-clip":
    case "vj-thumbnail":
    case "vj-preview":
      // Admin-only artwork; the media console is admin too, so the library is
      // the right page to open.
      return routes.adminVj;
    case "group-avatar":
    case "community-post":
    case "story-cover":
    case "collection":
    case "message-photo":
    case "sticker":
      return null;
    default: {
      const exhaustiveCheck: never = type;
      void exhaustiveCheck;
      return null;
    }
  }
}
