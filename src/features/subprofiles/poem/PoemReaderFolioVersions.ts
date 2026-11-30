import { useCallback, useMemo, useState } from "react";
import type { SubprofileItemView } from "../api/subprofiles.adapters";
import { normalizePoemVersions, type PoemVersion } from "./poemModel";

/** A version picked for one poem. Remembering the poem's id with the choice
 *  lets a move to another poem start over on its first version. */
interface VersionChoice {
  itemId: string;
  versionId: string;
}

export interface PoemReaderFolioVersions {
  /** Named translations of the poem, always one or more. */
  versions: PoemVersion[];
  activeIndex: number;
  activeVersion: PoemVersion;
  chooseVersion: (versionId: string) => void;
}

/**
 * The Folio reader's version choice. It lives above the keyed poem content
 * because the top bar copies the active version's text, and it resets to the
 * first version whenever the open poem changes.
 */
export function usePoemReaderFolioVersions(
  item: SubprofileItemView,
): PoemReaderFolioVersions {
  const versions = useMemo(
    () =>
      normalizePoemVersions(
        item.structured?.poemVersions ?? null,
        item.structured?.poem ?? null,
      ),
    [item.structured],
  );
  const [versionChoice, setVersionChoice] = useState<VersionChoice | null>(
    null,
  );
  const chosenVersionId =
    versionChoice?.itemId === item.id ? versionChoice.versionId : null;
  const activeIndex = Math.max(
    0,
    versions.findIndex((version) => version.id === chosenVersionId),
  );
  const activeVersion = versions[activeIndex]!;
  const itemId = item.id;
  const chooseVersion = useCallback(
    (versionId: string) => setVersionChoice({ itemId, versionId }),
    [itemId],
  );
  return { versions, activeIndex, activeVersion, chooseVersion };
}
