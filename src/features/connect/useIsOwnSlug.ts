import { useAuth } from "../../app/providers/authContext";

/**
 * True when `slug` is the signed-in member's own. Read from the real session,
 * so any surface can render an action aimed at yourself inert (the
 * own-profile "Preview as visitor" being the main case) without threading an
 * `isSelf` prop down to it. An empty slug never matches.
 */
export function useIsOwnSlug(slug: string): boolean {
  const { user } = useAuth();
  return slug !== "" && user?.profile.slug === slug;
}
