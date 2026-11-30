import type { ReactNode } from "react";
import type { CommunityKind } from "./api/communities.api";
import { readCommunityKind } from "./communityKind";
import { CommunityKindContext } from "./communityKindContext";

interface CommunityKindProviderProps {
  /** The kind to provide. A missing kind provides `community`. */
  kind: CommunityKind | null | undefined;
  children: ReactNode;
}

/** Sets the community kind for everything below it: the route element, the
 *  gate modal and each invitation row wrap their engine in one. */
export function CommunityKindProvider({
  kind,
  children,
}: CommunityKindProviderProps) {
  return (
    <CommunityKindContext.Provider value={readCommunityKind(kind)}>
      {children}
    </CommunityKindContext.Provider>
  );
}
