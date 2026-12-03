import { useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { codedReasonFor } from "../../shared/api/errorHandling";
import { reasonFor } from "../../shared/api/errorMessage";
import { isDemoScope } from "../../shared/api/sourceScope";
import { useToast } from "../../shared/components/feedback/useToast";
import { importQuizshowQuiz } from "../quizshow/api/quizshow.api";
import { quizshowErrorCodeOf } from "../quizshow/api/quizshowErrors";
import { quizshowKeys } from "../quizshow/api/quizshowKeys";
import { prefersReducedMotionNow } from "../../shared/hooks/usePrefersReducedMotion";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  goTogetherSlugsToSwitchOn,
  switchOnGoTogetherForSlugs,
} from "../goTogether/host/goTogetherPublish";
import { createCohostInvite } from "./api/events.api";
import { inviteGuestCommunity } from "./api/eventCommunities.api";
import { invalidateHostingReaders } from "./api/eventCommunityKeys";
import { formToCreateEventDto } from "./api/events.adapters";
import { useCreateEvent } from "./api/useEventMutations";
import { useEventSource } from "./api/useEventSource";
import {
  COHOST_INVITE_DEFAULT_COMMITMENT,
  COHOST_INVITE_DEFAULT_ROLE,
} from "./createGathering.data";
import { useEventHostScope } from "./eventHostScope";
import { causeFallbackMessage } from "./gatheringActionErrors";
import type { GatheringForm } from "./useGatheringForm";
import { isRefusedRunByListingError } from "./runByListingErrors";
import { isRefusedVenueListingError } from "./venueListingErrors";

/**
 * Publishing a gathering: the real create mutation, its toasts, and the
 * co-host and guest community invites that follow it (ruling R12).
 *
 * The success screen, the toast and `onPublished` fire only from the
 * mutation's own success, so a rejected create keeps the host on the form
 * with an error toast and nothing celebrated. A create refused for its
 * linked venue marks that listing on the form, so the venue field can say
 * what to fix, and hands the host to it through `onVenueRefused`. A create
 * refused for its "Run by" business marks it the same way and hands the host
 * to that field through `onRunByRefused`.
 */
export function usePublishGathering({
  form,
  onPublished,
  onVenueRefused,
  onRunByRefused,
  quizshowSourceSlug = null,
}: {
  form: GatheringForm;
  /** Runs once the create succeeds (the page clears the stored draft). */
  onPublished: () => void;
  /** Runs when the server refuses the linked venue (the page opens the venue
   *  field). */
  onVenueRefused: () => void;
  /** Runs when the server refuses the "Run by" business (the page opens
   *  that field). */
  onRunByRefused?: () => void;
  /** A duplicate's source event that has a quiz: the new event starts with a
   *  copy of it. Null for any other publish. */
  quizshowSourceSlug?: string | null;
}) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const source = useEventSource();
  const isServerReconciled = source.capabilities.isServerReconciled;
  const { isHouseEvent } = useEventHostScope();
  // Reads the same scope, so a house event posts to admin/music-events.
  const createEvent = useCreateEvent();
  const queryClient = useQueryClient();
  // The slug the backend assigned, for the success CTA. Null in demo, where
  // nothing persists, so the CTA falls back to the board.
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  // Every saved date's slug in series order, for the share kit's calendar
  // file. A server that sends no list leaves the first slug on its own; demo
  // leaves the list empty.
  const [occurrenceSlugs, setOccurrenceSlugs] = useState<string[]>([]);
  const [isPublished, setIsPublished] = useState(false);
  // Set before the create goes out and cleared once it settles. `isPending`
  // is a render-time value, so two presses inside one frame would both read it
  // as false and create two gatherings (and send every co-host invite twice);
  // the ref reads the first press straight away.
  const isPublishInFlightRef = useRef(false);

  /**
   * Invite each co-host on the new gathering. Invites go out in parallel and
   * the publish stands whatever they return: a failure toasts a warning with
   * how many did not go, and the host can invite again from the manage page.
   * Like the guest invites below, it runs only once the create answered a
   * slug, which only the server does, so it calls the API directly.
   */
  const inviteCohosts = async (slug: string, cohostSlugs: string[]) => {
    const results = await Promise.allSettled(
      cohostSlugs.map((inviteeSlug) =>
        createCohostInvite(slug, {
          inviteeSlug,
          role: COHOST_INVITE_DEFAULT_ROLE,
          commitment: COHOST_INVITE_DEFAULT_COMMITMENT,
        }),
      ),
    );
    const failedCount = results.filter(
      (result) => result.status === "rejected",
    ).length;
    if (failedCount > 0) {
      showToast(
        t("gatherings:create.v2.toast.cohostInviteFailed", {
          count: failedCount,
        }),
        "warning",
      );
    }
  };

  /**
   * Invite each guest community onto the new gathering. In parallel, and
   * the publish stands whatever they return: a failure warns with how many
   * did not go, and the host can invite again from Edit details. A
   * community the host runs joins at once on the server.
   */
  const inviteGuestCommunities = async (
    slug: string,
    communitySlugs: string[],
  ) => {
    const results = await Promise.allSettled(
      communitySlugs.map((communitySlug) =>
        inviteGuestCommunity(slug, communitySlug),
      ),
    );
    invalidateHostingReaders(queryClient);
    const failedCount = results.filter(
      (result) => result.status === "rejected",
    ).length;
    if (failedCount > 0) {
      showToast(
        t("gatherings:guestCommunities.inviteFailed", { count: failedCount }),
        "warning",
      );
    }
  };

  /**
   * Switch Go together on for every saved date. Best effort: the gathering
   * is already published, so a failure only toasts once, and the host can
   * switch it on from Manage.
   */
  const switchOnGoTogether = async (slugs: string[]) => {
    const hasFailure = await switchOnGoTogetherForSlugs(slugs);
    if (hasFailure) {
      showToast(t("goTogether:host.toast.publishSwitchFailed"), "warning");
    }
  };

  const publish = () => {
    if (isPublishInFlightRef.current || createEvent.isPending) return;
    // Read now: the form may change while the request is out. An event
    // QueerPulse hosts sends none of the three follow-ups: its co-hosts are
    // added from Manage, it has no lead community for guests, and it gets Go
    // together by default.
    const cohostSlugs = isHouseEvent ? [] : [...form.cohostSlugs];
    // Guests need a lead, so a form with none sends no invite.
    const guestCommunitySlugs =
      !isHouseEvent && form.communitySlug
        ? form.guestCommunities.map((guest) => guest.slug)
        : [];
    const shouldOfferGoTogether =
      !isHouseEvent && form.goTogetherEnabled && isServerReconciled;
    const payload = formToCreateEventDto(form);
    isPublishInFlightRef.current = true;
    createEvent.mutate(payload, {
      onSuccess: ({ slug, occurrenceSlugs: savedOccurrenceSlugs }) => {
        if (slug) setCreatedSlug(slug);
        setOccurrenceSlugs(savedOccurrenceSlugs ?? (slug ? [slug] : []));
        setIsPublished(true);
        onPublished();
        showToast(t("gatherings:create.toast.published"), "success");
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotionNow() ? "auto" : "smooth",
        });
        // Demo mode returns no slug, and there is nothing to invite onto.
        if (slug && cohostSlugs.length > 0) {
          void inviteCohosts(slug, cohostSlugs);
        }
        // Onto the first date, like the co-host invites.
        if (slug && guestCommunitySlugs.length > 0) {
          void inviteGuestCommunities(slug, guestCommunitySlugs);
        }
        // A duplicate of an event with a quiz copies it onto the first date.
        // The event stands whatever the copy returns.
        if (slug && quizshowSourceSlug && isServerReconciled) {
          // A copy refused for its adults rounds says so: the new event is
          // not 18+. Either way the new event's Live game tab reads afresh.
          void importQuizshowQuiz(slug, {
            from: "event",
            eventSlug: quizshowSourceSlug,
          })
            .catch((error: unknown) =>
              showToast(
                t(
                  quizshowErrorCodeOf(error) ===
                    "quizshow_adults_round_needs_adults_event"
                    ? "gatherings:create.toast.quizshowCopyNeedsAdultsEvent"
                    : "gatherings:create.toast.quizshowCopyFailed",
                ),
                "warning",
              ),
            )
            .finally(
              () =>
                void queryClient.invalidateQueries({
                  queryKey: quizshowKeys.quiz(slug, isDemoScope(source.scope)),
                }),
            );
        }
        // Without a server nothing was saved to switch it on for. A date
        // whose opt-in already closed (under 6 hours away) is left out.
        if (shouldOfferGoTogether) {
          const goTogetherSlugs = goTogetherSlugsToSwitchOn({
            slug,
            occurrenceSlugs: savedOccurrenceSlugs,
            firstStartAt: payload.startAt,
            nowMs: Date.now(),
          });
          if (goTogetherSlugs.length > 0) {
            void switchOnGoTogether(goTogetherSlugs);
          }
        }
      },
      onError: (error) => {
        // 400 "Run by listing not found" (paused, closed, hidden since it was
        // picked) or 403 RUN_BY_NOT_MANAGER: the field says so, and the host
        // is taken to it.
        if (isRefusedRunByListingError(error) && payload.runByListingId) {
          form.setRefusedRunByListingId(payload.runByListingId);
          showToast(t("gatherings:create.toast.runByRefused"), "error");
          onRunByRefused?.();
          return;
        }
        if (isRefusedVenueListingError(error) && payload.listingId) {
          form.setRefusedVenueListingId(payload.listingId);
          showToast(t("gatherings:create.toast.venueRefused"), "error");
          onVenueRefused();
          return;
        }
        // Any other refusal names its reason: the coded line first, then the
        // server's own sentence, and the generic line only when neither came
        // back.
        showToast(
          codedReasonFor(error) ??
            reasonFor(error) ??
            causeFallbackMessage(error, t),
          "error",
        );
      },
      onSettled: () => {
        isPublishInFlightRef.current = false;
      },
    });
  };

  return {
    publish,
    isPending: createEvent.isPending,
    isPublished,
    createdSlug,
    occurrenceSlugs,
  };
}
