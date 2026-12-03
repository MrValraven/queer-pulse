import type { DirectorySource, DirectorySourceEnv } from "./directorySource";
import { httpDirectoryAdult } from "./directorySource/adult";
import { httpDirectoryCatalog } from "./directorySource/catalog";
import { httpDirectoryDetail } from "./directorySource/detail";
import { httpDirectoryDetailExtras } from "./directorySource/detailExtras";
import { httpDirectoryPartners } from "./directorySource/partners";
import { httpDirectoryPlacesPage } from "./directorySource/places";

/** The live directory adapter: every area answers from the API. It never
 *  imports a fixture. */
export function createHttpDirectorySource(
  env: DirectorySourceEnv,
): DirectorySource {
  return {
    scope: "live",
    capabilities: {
      isDetailViewerScoped: false,
      isPageFilteredInMemory: false,
      hasFiledClaimsPage: true,
      isListingEditorOpenToModerators: false,
      isListingFilingLocal: false,
    },
    ...httpDirectoryDetail(env),
    ...httpDirectoryDetailExtras(),
    ...httpDirectoryCatalog(),
    ...httpDirectoryPlacesPage(),
    ...httpDirectoryAdult(),
    ...httpDirectoryPartners(),
  } satisfies DirectorySource;
}
