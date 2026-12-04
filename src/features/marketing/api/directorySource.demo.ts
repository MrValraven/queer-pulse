import type { DirectorySource, DirectorySourceEnv } from "./directorySource";
import { demoDirectoryAdult } from "./directorySource/adult";
import { demoDirectoryCatalog } from "./directorySource/catalog";
import { demoDirectoryDetail } from "./directorySource/detail";
import { demoDirectoryDetailExtras } from "./directorySource/detailExtras";
import { demoDirectoryListingContact } from "./directorySource/listingContact";
import { demoDirectoryListingFilings } from "./directorySource/listingFilings";
import { demoDirectoryPartners } from "./directorySource/partners";
import { demoDirectoryPlacesPage } from "./directorySource/places";
import { demoDirectoryReviews } from "./directorySource/reviews";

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
      isServerReconciled: false,
    },
    ...demoDirectoryDetail(env),
    ...demoDirectoryDetailExtras(),
    ...demoDirectoryCatalog(),
    ...demoDirectoryPlacesPage(),
    ...demoDirectoryAdult(env),
    ...demoDirectoryPartners(),
    ...demoDirectoryListingFilings(),
    ...demoDirectoryListingContact(),
    ...demoDirectoryReviews(),
  } satisfies DirectorySource;
}
