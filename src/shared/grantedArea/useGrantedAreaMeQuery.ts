import { useQuery } from "@tanstack/react-query";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { useAuth } from "../../app/providers/authContext";
import type {
  GrantedAreaMeSource,
  GrantedAreaReadBase,
} from "./grantedArea.types";

/** A minute: the grant changes rarely, and a request patches the cache. */
const ME_STALE_TIME_MS = 60_000;

/**
 * The one GET /<area>/me read every caller of an area shares (same key, one
 * fetch). It never runs in demo, before the session check settles or for a
 * visitor who is signed out. Silent: a failed read shows the area-framed
 * access error, so no toast.
 */
export function useGrantedAreaMeQuery<Read extends GrantedAreaReadBase>(
  area: GrantedAreaMeSource<Read>,
) {
  const { demoMode } = useDemoMode();
  const { loggedIn, checking, user } = useAuth();
  const userId = user?.id ?? null;
  const query = useQuery({
    queryKey: area.keys.me(demoMode, userId),
    enabled: !demoMode && loggedIn && !checking,
    queryFn: () => area.readMe(),
    staleTime: ME_STALE_TIME_MS,
    meta: { silentError: true },
  });
  return { query, demoMode, loggedIn, checking };
}
