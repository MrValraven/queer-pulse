import { routes } from "../../../../app/routeMap";
import type { SectionHeadCopy } from "../../CinemaCatalog";
import type { MastSectionLink } from "../../CinemaHero";
import {
  EMPTY_BROWSE_QUERY,
  type CinemaBrowseQuery,
} from "../../api/cinemaBrowseQuery";
import { serializeBrowseSearchParams } from "../browse/browseUrlState";

function browsePathWith(query: Partial<CinemaBrowseQuery>): string {
  const params = serializeBrowseSearchParams({
    ...EMPTY_BROWSE_QUERY,
    ...query,
  }).toString();
  return params === ""
    ? routes.cinemaBrowse
    : `${routes.cinemaBrowse}?${params}`;
}

/** The live mast links: only places that exist in live and carry no tiers. */
export const LIVE_MAST_SECTION_LINKS: MastSectionLink[] = [
  { labelKey: "cinema:mast.sectionNav.thisWeek", to: routes.cinema },
  {
    labelKey: "cinema:mast.sectionNav.browseAll",
    to: routes.cinemaBrowse,
  },
  {
    labelKey: "cinema:mast.sectionNav.collections",
    to: routes.cinemaCollections,
  },
  {
    labelKey: "cinema:mast.sectionNav.documentaries",
    to: browsePathWith({ formats: ["documentary"] }),
  },
  { labelKey: "cinema:mast.sectionNav.shorts", to: routes.cinemaShorts },
  {
    labelKey: "cinema:mast.sectionNav.openCalls",
    to: routes.cinemaOpenCalls,
  },
];

export const LIVE_PROGRAMME_HEAD: SectionHeadCopy = {
  titleKey: "cinema:live.hub.programme.title",
  leadKey: "cinema:live.hub.programme.lead",
  linkTo: routes.cinemaBrowse,
  linkLabelKey: "cinema:live.hub.programme.cta",
};

export const LIVE_ARRIVALS_HEAD: SectionHeadCopy = {
  titleKey: "cinema:live.hub.arrivals.title",
  leadKey: "cinema:live.hub.arrivals.lead",
  linkTo: routes.cinemaBrowse,
  linkLabelKey: "cinema:live.hub.arrivals.cta",
};

export const LIVE_COLLECTIONS_HEAD: SectionHeadCopy = {
  titleKey: "cinema:live.hub.collections.title",
  leadKey: "cinema:live.hub.collections.lead",
  linkTo: routes.cinemaCollections,
  linkLabelKey: "cinema:live.hub.collections.cta",
};

export const LIVE_MADE_HERE_HEAD: SectionHeadCopy = {
  titleKey: "cinema:live.hub.madeHere.title",
  leadKey: "cinema:live.hub.madeHere.lead",
  linkTo: routes.cinemaShorts,
  linkLabelKey: "cinema:live.hub.madeHere.cta",
};
