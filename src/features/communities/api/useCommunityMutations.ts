import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  communityBadgeKeys,
  refreshLiveNameLines,
} from "../badges/api/communityBadgeKeys";
import { communityKeyRoots } from "./communityQueryKeys";
import { useCommunitySource } from "./useCommunitySource";
import type {
  AssignableRole,
  CommunityDetailDTO,
  CommunityRemovalOutcomeDTO,
  CommunityReplyDTO,
  CommunityTakedownInput,
  CreateCommunityDto,
  CreatePostDto,
  JoinResultDTO,
  ReactionKey,
  SuggestCommunityTagDto,
  UpdateCommunityDto,
  UpdatePostDto,
} from "./communities.api";

/**
 * Every mutation writes through the communities port (`useCommunitySource`,
 * ADR 0002). The live adapter calls the API and the hook then invalidates
 * the affected query keys through `communityKeyRoots`. The demo adapter
 * resolves locally with no request, and the calling component keeps its
 * optimistic local state, exactly as the prototype already does. A side step
 * that only makes sense after a server write (the live name lines, a demo
 * skip of the invalidation fan) reads `source.capabilities.isServerKept`.
 */

/** POST /communities/:slug/posts — Pulse composer "Share". */
export function useCreatePost(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, CreatePostDto>({
    // DiscussionTab / CommunityTabs toast their own error, so silence the
    // global duplicate.
    meta: { silentError: true },
    // Through the communities port: live posts it, demo resolves locally.
    mutationFn: (dto) => source.createPost(slug, dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
    },
  });
}

/** PATCH /communities/:slug/posts/:id — edit body / pin (pin requires mod). */
export function useUpdatePost(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: string; dto: UpdatePostDto }>({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ id, dto }) => source.updatePost(slug, id, dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
    },
  });
}

/** POST /communities/:slug/posts/:id/reactions — add a reaction. */
export function useReact(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: string; key: ReactionKey }>({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ id, key }) => source.reactToPost(slug, id, key),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
    },
  });
}

/** DELETE /communities/:slug/posts/:id/reactions/:key — remove a reaction. */
export function useUnreact(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: string; key: ReactionKey }>({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ id, key }) => source.unreactToPost(slug, id, key),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
    },
  });
}

/** POST /communities/:slug/posts/:id/replies — reply to a Pulse post. Resolves
 *  with the stored reply so the caller can keep the author's own reply on
 *  screen: the post's embedded `replies` array is a bounded oldest-first
 *  PREVIEW, so on a busy thread a brand-new (newest) reply is outside that
 *  window and would vanish if the caller dropped its local copy on success. */
export function useReply(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    CommunityReplyDTO | null,
    Error,
    { id: string; text: string }
  >({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    // Through the communities port: live answers the stored reply, demo null.
    mutationFn: ({ id, text }) => source.replyToPost(slug, id, text),
    onSuccess: (_data, { id }) => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
      // The "load more replies" pages for this post are now stale too (a
      // reply was appended past the preview window).
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.postRepliesOfPost(slug, id),
      });
    },
  });
}

/** POST /communities/:slug/join — public tier joins instantly; other tiers
 *  create a join-request. The JoinModal reflects the outcome via its `tier`. */
export function useJoinCommunity(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<JoinResultDTO | null, Error, { note?: string }>({
    // JoinModal keeps the applicant on the form and shows the reason inline
    // (a frozen space, an already-pending request, a lost connection), so the
    // global duplicate toast would land under its own error line.
    meta: { silentError: true },
    // Through the communities port: live posts the join, demo resolves null.
    mutationFn: ({ note }) => source.joinCommunity(slug, { note }),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.directory,
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.roster(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.joinRequests(slug),
      });
      // A join, leave or seat change moves what the badge sheet shows: the
      // member view, the manage pane and the worn badge.
      void queryClient.invalidateQueries({
        queryKey: communityBadgeKeys.all(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
      // A space's card on its parent's Spaces tab shows the viewer's own
      // roster row, so the parent's list refreshes too.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.subcommunities,
      });
    },
  });
}

/** DELETE /communities/:slug/members/:memberSlug — the caller leaves a community
 *  they're on the roster of (the backend's self-leave path: passing your own
 *  member slug). Demo mode is a no-op (the caller keeps its optimistic local
 *  state); live mode calls the API then invalidates the membership-derived keys,
 *  mirroring `useJoinCommunity` in reverse. */
export function useLeaveCommunity(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { memberSlug: string }>({
    // The onboarding card (the only caller) shows the failure inline.
    meta: { silentError: true },
    // Through the communities port: live calls the self-leave route, demo
    // resolves with no request.
    mutationFn: ({ memberSlug }) => source.leaveCommunity(slug, memberSlug),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.directory,
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.roster(slug),
      });
      // A join, leave or seat change moves what the badge sheet shows: the
      // member view, the manage pane and the worn badge.
      void queryClient.invalidateQueries({
        queryKey: communityBadgeKeys.all(slug),
      });
      // The leaver's worn badge and gift mark go with their roster row, so the
      // live name lines on posts and replies drop their flair.
      if (source.capabilities.isServerKept) {
        refreshLiveNameLines(queryClient, slug);
      }
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
      // A space's card on its parent's Spaces tab shows the viewer's own
      // roster row, so the parent's list refreshes too.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.subcommunities,
      });
    },
  });
}

/** PATCH /communities/:slug/join-requests/:id — mod approve / decline. */
export function useReviewJoinRequest(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { id: string; action: "approve" | "decline" }
  >({
    // The mod-tools callers own the error UI (they roll their optimistic row
    // back and toast the specific reason), so the app-wide MutationCache
    // handler must not stack a second generic toast on top: during a bulk
    // approve that would fire once per request.
    meta: { silentError: true },
    // Through the communities port: live answers the request, demo resolves.
    mutationFn: ({ id, action }) => source.reviewJoinRequest(slug, id, action),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.joinRequests(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.roster(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      // An approval seats a new member, which moves the badge holders and
      // the manage pane.
      void queryClient.invalidateQueries({
        queryKey: communityBadgeKeys.all(slug),
      });
    },
  });
}

/**
 * DELETE /communities/:slug/members/:memberSlug — mod removes a member.
 *
 * The route answers with what the removal actually did (PRD-25), and the
 * mutation hands that straight back rather than throwing it away. A removal
 * with no `banDays` is a request for a PERMANENT bar, which now means the
 * member is barred for the fallback term at once while a second owner,
 * co-owner or moderator is asked to sign the permanence. The caller has to be
 * able to say which of the three outcomes it got, so this resolves to the
 * server's own `CommunityRemovalOutcomeDTO`.
 *
 * Demo mode resolves to null: there is no server sentence to show, and
 * inventing one would put words in the backend's mouth.
 *
 * The ratification queue is invalidated alongside the roster, because a
 * removal is one of the two things that opens a hold on it.
 */
export function useRemoveMember(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityRemovalOutcomeDTO | null, Error, string>({
    // The mod-tools callers own the error UI (they roll their optimistic row
    // back and toast the specific reason), so the app-wide MutationCache
    // handler must not stack a second generic toast on top: during a bulk
    // approve that would fire once per request.
    meta: { silentError: true },
    // Through the communities port: live answers the removal outcome, demo
    // resolves null.
    mutationFn: (memberSlug) => source.removeMember(slug, memberSlug),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.roster(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
      // A leave, removal or ban moves what the badge sheet shows, and the
      // removed member's worn badge and gift mark go with their roster row,
      // so the live name lines on posts and replies drop their flair.
      void queryClient.invalidateQueries({
        queryKey: communityBadgeKeys.all(slug),
      });
      if (source.capabilities.isServerKept) {
        refreshLiveNameLines(queryClient, slug);
      }
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.banRatifications(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.bans(slug),
      });
    },
  });
}

/** Who is being moved, and to which role. */
interface SetMemberRoleVariables {
  memberSlug: string;
  role: AssignableRole;
}

/** PATCH /communities/:slug/members/:memberSlug — set a roster member's role:
 *  mod, plain member, or co-owner. Staff-only, and the server is the authority
 *  on whether this caller may make this particular change (co-owner in either
 *  direction is the owner's alone). Demo mode keeps the calling component's
 *  local optimistic state, exactly as the prototype already does. */
export function useSetMemberRole(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, SetMemberRoleVariables>({
    // The mod-tools callers own the error UI (they roll their optimistic row
    // back and toast the specific reason), so the app-wide MutationCache
    // handler must not stack a second generic toast on top: during a bulk
    // approve that would fire once per request.
    meta: { silentError: true },
    // Through the communities port: live sets the role, demo resolves.
    mutationFn: ({ memberSlug, role }) =>
      source.setMemberRole(slug, memberSlug, role),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.roster(slug),
      });
      // A join, leave or seat change moves what the badge sheet shows: the
      // member view, the manage pane and the worn badge.
      void queryClient.invalidateQueries({
        queryKey: communityBadgeKeys.all(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
      // Membership cards print the holder's CURRENT roster role, read live by
      // the backend rather than snapshotted at issue. Without this, a member
      // promoted here keeps their old role on an already-loaded holders
      // roster until that query goes stale on its own.
      void queryClient.invalidateQueries({ queryKey: ["card-holders", slug] });
    },
  });
}

/** POST /communities — Start-a-Community wizard submit. Demo keeps the existing
 *  create-it-live flow (returns null); live returns the created detail so the
 *  page can navigate to `/community/:slug`. */
export function useCreateCommunity() {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityDetailDTO | null, Error, CreateCommunityDto>({
    // StartCommunityPage toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    // Through the communities port: live answers the created detail, demo
    // resolves null.
    mutationFn: (dto) => source.createCommunity(dto),
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.directory,
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
      // A new book club shows on /book-clubs at once.
      void queryClient.invalidateQueries({ queryKey: ["book-clubs"] });
    },
  });
}

/** PATCH /communities/:slug — owner/mod edit of community info. Live PATCHes and
 *  invalidates the detail + lists; demo writes the session override store (the
 *  demo detail memo re-derives from it) and returns null. */
export function useUpdateCommunity(options?: {
  /** The caller shows the failure itself (an inline alert), so the global
   *  error toast would say it twice. Left off for callers that do not. */
  shouldSilenceGlobalError?: boolean;
}) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    CommunityDetailDTO | null,
    Error,
    { slug: string; dto: UpdateCommunityDto }
  >({
    meta: { silentError: options?.shouldSilenceGlobalError === true },
    // Through the communities port: live answers the updated detail, demo
    // writes the session override and resolves null.
    mutationFn: ({ slug, dto }) => source.updateCommunity(slug, dto),
    onSuccess: (_data, { slug }) => {
      // A local write keeps the session override the demo detail reads back.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.directory,
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
      // The welcome greeting an owner edits here is READ back on the member
      // side from `GET /communities/:slug/preferences` (a different query, and
      // the one `CommunityWelcomeCard` renders), so a saved edit has to reach
      // that cache too. Without this an owner who writes a greeting and walks
      // to Pulse in the same session sees the answer from before they wrote it.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.preferences(slug),
      });
      // The book club directory card shows the club's name and current book,
      // and a format tag edit can move the club between the format chips.
      void queryClient.invalidateQueries({ queryKey: ["book-clubs"] });
    },
  });
}

/** POST /communities/:slug/archive — owner-only "archive community" from the mod
 *  panel danger zone. Live archives + invalidates (the detail now 404s for
 *  non-staff, so lists/my-communities drop it); demo is a no-op the caller
 *  reflects with its own toast. */
export function useArchiveCommunity() {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityDetailDTO | null, Error, { slug: string }>({
    // The mod panel toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    // Through the communities port: live archives, demo resolves null.
    mutationFn: ({ slug }) => source.archiveCommunity(slug),
    onSuccess: (_data, { slug }) => {
      // A local write leaves the caller's own toast as the only answer.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.directory,
      });
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.myCommunities,
      });
    },
  });
}

/** POST /communities/:slug/unfreeze — owner/mod lifts an auto-freeze from the
 *  hub's frozen banner. Live unfreezes + invalidates the detail (the banner
 *  clears when it refetches unfrozen); demo is a no-op the banner reflects with
 *  its own local "lifted" state. */
export function useUnfreezeCommunity() {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityDetailDTO | null, Error, { slug: string }>({
    // The banner toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    // Through the communities port: live unfreezes, demo resolves null.
    mutationFn: ({ slug }) => source.unfreezeCommunity(slug),
    onSuccess: (_data, { slug }) => {
      // A local write keeps the banner's own lifted state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
    },
  });
}

/** POST /communities/:slug/freeze — owner/mod manually pauses a community
 *  ahead of a moderation review, from the mod panel danger zone. Live freezes
 *  + invalidates the detail (the frozen banner then appears); demo is a no-op
 *  the caller reflects with its own toast, mirroring `useUnfreezeCommunity`. */
export function useFreezeCommunity() {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<CommunityDetailDTO | null, Error, { slug: string }>({
    // The danger-zone modal toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    // Through the communities port: live freezes, demo resolves null.
    mutationFn: ({ slug }) => source.freezeCommunity(slug),
    onSuccess: (_data, { slug }) => {
      // A local write leaves the caller's own toast as the only answer.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
    },
  });
}

/** PATCH /mod/reports/:id — dismiss one report from a community's reports
 *  queue (ModToolsTab's "Reported posts" section). Demo is a no-op (the
 *  caller keeps its own optimistic local removal); live PATCHes and
 *  invalidates the community's reports query. Deliberately NO
 *  `meta.silentError`: the endpoint this hits is platform Moderator/Admin-role
 *  gated, which a community-level mod doesn't necessarily hold, so a 403 here
 *  is a real possibility — it should surface as the normal global error toast
 *  rather than be swallowed. */
export function useDismissCommunityReport(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: string }>({
    // Through the communities port: live dismisses the report, demo resolves.
    mutationFn: ({ id }) => source.dismissCommunityReport(id),
    onSuccess: () => {
      // A local write keeps the caller's optimistic removal.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.reports(slug),
      });
    },
  });
}

/** DELETE /communities/:slug/posts/:id — soft tombstone the OP post.
 *  `takedown` (PRD-147) carries a moderator's reason, cited house rule and
 *  moderator-only note when the person deleting is NOT the author. An author
 *  clearing their own post leaves it undefined and nothing is logged or sent. */
export function useDeleteCommunityPost(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { id: string; takedown?: CommunityTakedownInput }
  >({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ id, takedown }) =>
      source.deleteCommunityPost(slug, id, takedown),
    onSuccess: () => {
      // A local write keeps the thread's optimistic state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
      // The detail carries the setup checklist's post count, so a deleted
      // post has to reach it too.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
    },
  });
}

/** POST /communities/:slug/posts/:id/restore — clear the OP tombstone. */
export function useRestoreCommunityPost(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: string }>({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ id }) => source.restoreCommunityPost(slug, id),
    onSuccess: () => {
      // A local write keeps the thread's optimistic state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
      // The detail carries the setup checklist's post count, so a restored
      // post has to reach it too.
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.detail(slug),
      });
    },
  });
}

/** PATCH /communities/:slug/posts/:id/replies/:replyId — author edits a reply. */
export function useEditCommunityReply(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { postId: string; replyId: string; text: string }
  >({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ postId, replyId, text }) =>
      source.editCommunityReply(slug, postId, replyId, text),
    onSuccess: () => {
      // A local write keeps the thread's optimistic state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
    },
  });
}

/** DELETE /communities/:slug/posts/:id/replies/:replyId: soft tombstone a reply.
 *  Same optional `takedown` body as the post delete above (PRD-147). */
export function useDeleteCommunityReply(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<
    void,
    Error,
    { postId: string; replyId: string; takedown?: CommunityTakedownInput }
  >({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ postId, replyId, takedown }) =>
      source.deleteCommunityReply(slug, postId, replyId, takedown),
    onSuccess: () => {
      // A local write keeps the thread's optimistic state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
    },
  });
}

/** POST /communities/:slug/posts/:id/replies/:replyId/restore: clear a reply tombstone. */
export function useRestoreCommunityReply(slug: string) {
  const source = useCommunitySource();
  const queryClient = useQueryClient();
  return useMutation<void, Error, { postId: string; replyId: string }>({
    // CommunityThread toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    mutationFn: ({ postId, replyId }) =>
      source.restoreCommunityReply(slug, postId, replyId),
    onSuccess: () => {
      // A local write keeps the thread's optimistic state.
      if (!source.capabilities.isServerKept) return;
      void queryClient.invalidateQueries({
        queryKey: communityKeyRoots.posts(slug),
      });
    },
  });
}

/** POST /communities/:slug/tag-requests — owner/mod "Suggest a tag" from
 *  `SuggestCommunityTagModal`.
 *
 *  NO LONGER FIRE-AND-FORGET (PRD-150). This docstring used to say there was
 *  no local queue of the submitter's own past requests, that the outcome
 *  reached them only through a notification, and that there was nothing to
 *  invalidate. All three stopped being true when `GET /communities/:slug/
 *  tag-requests` and `CommunityTagRequestLog` landed: the community's own
 *  suggestions are now read back with their status, and a successful send has
 *  to invalidate `communityTagRequestsPrefix(slug)` or the log the submitter
 *  is looking at will not show what they just sent.
 *
 *  That invalidation currently lives in the modal's own `onSuccess` rather
 *  than here. Moving it into this hook would be tidier and is safe to do. */
export function useSuggestCommunityTag(slug: string) {
  const source = useCommunitySource();
  return useMutation<void, Error, SuggestCommunityTagDto>({
    // SuggestCommunityTagModal toasts its own error, so silence the global duplicate.
    meta: { silentError: true },
    // Through the communities port: live sends the suggestion, demo waits a
    // short beat and resolves.
    mutationFn: (dto) => source.suggestCommunityTag(slug, dto),
  });
}
