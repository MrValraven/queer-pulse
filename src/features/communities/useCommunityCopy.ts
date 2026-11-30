import { useMemo } from "react";
import {
  useTranslation,
  type Translation,
} from "../../shared/i18n/useTranslation";
import type { CommunityKind } from "./api/communities.api";
import { kindCopyKey, withKindCopy } from "./communityKindCopy";
import { useCommunityKind } from "./communityKindContext";

export interface CommunityCopy extends Translation {
  /** The kind set by the nearest `CommunityKindProvider`. */
  kind: CommunityKind;
  /** The key `t` reads for this kind, for callers that hand a key onward
   *  (a `<Translation>` component, a toast built later). */
  copyKey: (key: string) => string;
}

/** A drop-in for `useTranslation()` inside the community engine: its `t`
 *  reads the book club variant of every listed key when the context kind is
 *  `book_club`, and the base key otherwise. */
export function useCommunityCopy(): CommunityCopy {
  const translation = useTranslation();
  const kind = useCommunityKind();
  const baseTranslate = translation.t;
  const kindTranslate = useMemo(
    () => withKindCopy(baseTranslate, kind),
    [baseTranslate, kind],
  );
  return useMemo(
    () => ({
      ...translation,
      t: kindTranslate,
      kind,
      copyKey: (key: string) => kindCopyKey(key, kind),
    }),
    [translation, kindTranslate, kind],
  );
}
