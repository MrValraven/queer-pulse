import type { UpdateCommunityDto } from "./api/communities.api";
import type { CommunityDraft } from "./startCommunity/startCommunity.data";

/** Drops the cover and the mark from an update when they did not change.
 *  Re-sending an UNCHANGED image would replay the original uploader's storage
 *  key, and the backend's StorageKeyOwnershipInterceptor 403s a PATCH that
 *  references someone else's key. A mod who did not upload the owner's cover
 *  would then fail on any other edit. A freshly picked image is a new key the
 *  editor owns, so sending that is fine, and clearing sends "". */
export function withoutUnchangedImages(
  dto: UpdateCommunityDto,
  draft: CommunityDraft,
  initialDraft: CommunityDraft,
): UpdateCommunityDto {
  if (draft.coverImageUrl === initialDraft.coverImageUrl) {
    delete dto.coverImageUrl;
  }
  if (draft.avatarImageUrl === initialDraft.avatarImageUrl) {
    delete dto.avatarImageUrl;
  }
  return dto;
}
