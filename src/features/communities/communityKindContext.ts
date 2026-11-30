import { createContext, useContext } from "react";
import type { CommunityKind } from "./api/communities.api";

/** The kind of the community the current route shows. With no provider the
 *  kind is `community`, so every existing caller keeps its copy. */
export const CommunityKindContext = createContext<CommunityKind>("community");

/** The kind set by the nearest `CommunityKindProvider`. */
export function useCommunityKind(): CommunityKind {
  return useContext(CommunityKindContext);
}
