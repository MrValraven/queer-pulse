import { getPlace, type DirectoryPlace } from "../../directoryPlaces";
import { ADULT_ONLINE_DIRECTORY_PLACES } from "../../directoryOnlinePlaces.data";
import { applyDemoPhotoFraming } from "../../listingPhotoFramingDemoOverlay";
import { demoPublicListingTeam } from "../../listBusiness/api/listingTeam.demo";
import { toListingTeamMemberViews } from "../../listBusiness/api/listingTeam.adapters";
import { detailDtoToPlace, submittedToPlace } from "../directory.adapters";
import { getDirectorySpace } from "../directory.api";
import type { DirectorySourceEnv } from "../directorySource";

/** The directory detail page's read (`/local/directory/:slug`). */
export interface DirectoryDetailPort {
  /**
   * One place by slug. `null` means "nothing here" (react-query rejects
   * `undefined` as data). The live adapter lets a 404 `ApiError` propagate
   * untouched, so the page reads it off `error` and renders its not-found
   * panel (see the comment above `useDirectoryPlace`).
   */
  place(slug: string): Promise<DirectoryPlace | null>;
  /**
   * The same answer, synchronously, when the adapter holds it in memory, so
   * the demo detail paints on the first render. `undefined` means "no
   * snapshot": the live adapter always answers that and the query loads.
   */
  placeSnapshot(slug: string): DirectoryPlace | null | undefined;
}

/**
 * Live detail: the members-only `GET /directory/:slug` (`private, no-store`),
 * adapted. It never reads a fixture. A 404 is never caught here.
 */
export function httpDirectoryDetail(
  env: DirectorySourceEnv,
): DirectoryDetailPort {
  return {
    place: async (slug) =>
      detailDtoToPlace(await getDirectorySpace(slug), env.fmt),
    placeSnapshot: () => undefined,
  };
}

/**
 * Demo detail: the fixture first, then the member's own submitted listing
 * for that slug. Synchronous underneath, so `placeSnapshot` and `place` give
 * the same answer.
 */
export function demoDirectoryDetail(
  env: DirectorySourceEnv,
): DirectoryDetailPort {
  const resolvePlace = (slug: string): DirectoryPlace | null => {
    // The 18+ fixture answers only a signed-in member, as the live detail
    // read 404s for everybody else.
    const fixture =
      getPlace(slug) ??
      (env.viewer.isLoggedIn
        ? ADULT_ONLINE_DIRECTORY_PLACES.find((place) => place.slug === slug)
        : undefined);
    // Both returns pass through the photo framing overlay so a demo refetch
    // or remount keeps the repositioned photos.
    if (fixture) {
      return applyDemoPhotoFraming({
        ...fixture,
        team: toListingTeamMemberViews(demoPublicListingTeam(fixture.slug)),
      });
    }
    // A demo submission is always the signed-in viewer's own listing, so
    // their real profile photo is the right "who runs it" avatar, with no
    // mock registry lookup. It mirrors the live detail's resolved
    // `owner.avatarUrl`.
    const submitted = env
      .readSubmittedListings()
      .find((listing) => listing.slug === slug);
    return submitted
      ? applyDemoPhotoFraming(submittedToPlace(submitted, env.viewer.avatarUrl))
      : null;
  };
  return {
    place: (slug) => Promise.resolve(resolvePlace(slug)),
    placeSnapshot: resolvePlace,
  };
}
