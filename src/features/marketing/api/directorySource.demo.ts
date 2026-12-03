import type { DirectorySource, DirectorySourceEnv } from "./directorySource";
import { demoDirectoryAdult } from "./directorySource/adult";
import { demoDirectoryCatalog } from "./directorySource/catalog";
import { demoDirectoryDetail } from "./directorySource/detail";
import { demoDirectoryDetailExtras } from "./directorySource/detailExtras";
import { demoDirectoryPartners } from "./directorySource/partners";
import { demoDirectoryPlacesPage } from "./directorySource/places";

/** The demo directory adapter: every area answers from the prototype's
 *  registries and never touches the network. */
export function createDemoDirectorySource(
  env: DirectorySourceEnv,
): DirectorySource {
  return {
    scope: "demo",
    capabilities: {
      isDetailViewerScoped: true,
      isPageFilteredInMemory: true,
      hasFiledClaimsPage: false,
      isListingEditorOpenToModerators: true,
      isListingFilingLocal: true,
    },
    ...demoDirectoryDetail(env),
    ...demoDirectoryDetailExtras(),
    ...demoDirectoryCatalog(),
    ...demoDirectoryPlacesPage(),
    ...demoDirectoryAdult(env),
    ...demoDirectoryPartners(),
  } satisfies DirectorySource;
}
