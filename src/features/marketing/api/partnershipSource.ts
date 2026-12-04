import type { FeatureSourceBase } from "../../../shared/api/featureSourceSeam";
import type { OrgTier } from "../orgTiers.data";
import type { Partner } from "../partnerDetails.types";
import type { MyPartnerApplicationDTO } from "./partnerApplicationMine.api";
import type {
  CreatePartnerApplicationDto,
  OwnedPartnerDTO,
  PartnerApplicationDTO,
  Region,
  UpdatePartnerProfileDto,
} from "./partners.api";

/** One page of the partners listing, already adapted. */
export interface PartnersPage {
  items: Partner[];
  /** Every approved partner the filter matches, across all pages. */
  total: number;
  page: number;
}

export interface PartnerResult {
  partner: Partner | undefined;
  /** True when the slug resolves to no APPROVED partner (mock miss or a 404). */
  notFound: boolean;
}

/** The public partnership reads: the partners listing, one partner, the
 *  For Organisations proof rail and its partnership tiers. */
export interface PartnershipReadsPort {
  readonly readPartnersPage: (
    params: { region?: Region },
    page: number,
  ) => Promise<PartnersPage>;
  /** A partner hidden from the listing answers `notFound`; every other
   *  failure propagates as an error. */
  readonly readPartner: (slug: string) => Promise<PartnerResult>;
  readonly readFeaturedPartners: () => Promise<Partner[]>;
  readonly readOrgTiers: () => Promise<OrgTier[]>;
}

/** What a signed-in member reads and writes about their own partnership:
 *  the profiles they maintain and the applications they sent. */
export interface PartnershipMemberPort {
  readonly readMyPartners: () => Promise<OwnedPartnerDTO[]>;
  /** Answers the saved profile, or `null` where nothing is stored. */
  readonly updateMyPartner: (
    id: string,
    dto: UpdatePartnerProfileDto,
  ) => Promise<OwnedPartnerDTO | null>;
  readonly readMyPartnerApplications: () => Promise<MyPartnerApplicationDTO[]>;
  /** Answers the pending application, or `null` where nothing is stored. */
  readonly submitPartnerApplication: (
    dto: CreatePartnerApplicationDto,
  ) => Promise<PartnerApplicationDTO | null>;
}

/**
 * Partnerships' data port (ADR 0002). `usePartnershipSource` picks the HTTP
 * or the demo adapter once; `partnershipSource.http.ts` and
 * `partnershipSource.demo.ts` hold them. The staff application queue stays
 * outside it.
 */
export interface PartnershipSource
  extends FeatureSourceBase, PartnershipReadsPort, PartnershipMemberPort {}
