import type { AnySpace, RemovedSpace, VerifiedSpace } from "../safeSpaces";
import type {
  AnySafeSpaceDetailDTO,
  RemovedSpaceDetailDTO,
  SafeSpaceDetailDTO,
} from "./safeSpaces.api";

function verifiedDetailDtoToSpace(dto: SafeSpaceDetailDTO): VerifiedSpace {
  return {
    status: "verified",
    slug: dto.slug,
    category: dto.cat,
    typeLabel: dto.typeLabel,
    name: dto.name,
    neighbourhood: dto.hood,
    description: dto.desc,
    highlights: dto.highlights,
    inclusionPractices: dto.inclusionPractices,
    rating: dto.rating,
    reviews: `${dto.reviews} reviews`,
    tier: dto.tier ?? 0,
    isBadgeSuspended: dto.isBadgeSuspended ?? false,
    isBadgeDueForReReview: dto.isBadgeDueForReReview ?? false,
    eyebrow: dto.eyebrow,
    sub: dto.sub,
    attributes: dto.attributes,
    reVerified: dto.reVerified,
    verifier: dto.verifier,
    promises: dto.promises,
    vouches: dto.vouches,
    glance: dto.glance,
    address: dto.address,
  };
}

function removedDetailDtoToSpace(dto: RemovedSpaceDetailDTO): RemovedSpace {
  return {
    status: "removed",
    slug: dto.slug,
    category: dto.cat,
    typeLabel: dto.typeLabel,
    name: dto.name,
    neighbourhood: dto.hood,
    reason: dto.reason,
    removedDate: dto.removedDate,
    listedSince: dto.listedSince,
    flags: dto.flags,
    reasonLong: dto.reasonLong,
    timeline: dto.timeline,
    whatNow: dto.whatNow,
  };
}

/**
 * Map the `GET /directory/safe-spaces/:slug` discriminated-union DTO onto
 * `AnySpace` for `useSafeSpace`, dispatching on `status` the same way the
 * demo-mode `getSpace` lookup does.
 */
export function safeSpaceDetailDtoToSpace(
  dto: AnySafeSpaceDetailDTO,
): AnySpace {
  if (dto.status === "verified") {
    return { kind: "verified", data: verifiedDetailDtoToSpace(dto) };
  }
  return { kind: "removed", data: removedDetailDtoToSpace(dto) };
}
