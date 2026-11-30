import { useMemo } from "react";
import { useCommunities } from "../../features/communities/api/useCommunities";
import type { CommunityKind } from "../../features/communities/api/communities.api";
import { useTopics } from "../../features/topics/api/useTopics";
import { useDirectoryPlacesQuery } from "../../features/marketing/api/useDirectory";
import { useEventMentionOptionsQuery } from "../../features/gatherings/api/useEventMentionOptions";
import { useThreadMentionOptionsQuery } from "../../features/forum/api/useThreadMentionOptions";
import { initialsOf } from "../api/refs";
import { useMembers } from "../../features/members/api/useMembers";
import { useMemberSuggestions } from "./useMemberSuggestions";

/** A pick-able mention target, uniform across members, communities, topics, businesses, events, and threads. */
export interface Suggestion {
  kind: "member" | "community" | "topic" | "business" | "event" | "thread";
  slug: string;
  name: string;
  avatarUrl?: string;
  initials: string;
  /** Only on a community suggestion: a book club shows a "Book club" tag in
   *  the picker. The inserted `c/slug` link stays slug-only, and the detail
   *  page redirects it to the right prefix. */
  communityKind?: CommunityKind;
}

/**
 * Members + communities + topics + businesses + events + threads available
 * to mention, dual-mode. Demo mode gets full registry fidelity (names +
 * photos resolved by slug); live mode maps whatever the paginated/query
 * hooks have loaded and never invents data — if a list is empty (no corpus
 * loaded), that kind simply yields no suggestions and manual typing still
 * works and still linkifies on render.
 */
export function useMentionSuggestions(): {
  members: Suggestion[];
  communities: Suggestion[];
  topics: Suggestion[];
  businesses: Suggestion[];
  events: Suggestion[];
  threads: Suggestion[];
  /** False while any corpus the name map is built from is still on its first
   *  load. Lets a caller that treats the map as complete wait for it. */
  isSettled: boolean;
} {
  const members = useMemberSuggestions();
  // Same default-params key as `useMemberSuggestions`, so this shares its cache
  // entry and only reads the loading state.
  const memberList = useMembers();
  // `kind: "any"` keeps book clubs mentionable alongside communities.
  const communityList = useCommunities({ kind: "any" });
  const topicList = useTopics();
  const { places: directoryPlaces, isLoading: isDirectoryLoading } =
    useDirectoryPlacesQuery();
  const { options: eventOptions, isLoading: isEventsLoading } =
    useEventMentionOptionsQuery();
  const { options: threadOptions, isLoading: isThreadsLoading } =
    useThreadMentionOptionsQuery();

  const communities = useMemo<Suggestion[]>(
    () =>
      communityList.items
        .filter((community) => !!community.slug)
        .map((community) => ({
          kind: "community",
          slug: community.slug as string,
          name: community.name,
          initials: initialsOf(community.name, ""),
          communityKind: community.kind,
        })),
    [communityList.items],
  );

  const topics = useMemo<Suggestion[]>(
    () =>
      topicList.items.map((topic) => ({
        kind: "topic",
        slug: topic.tag,
        name: topic.label,
        initials: initialsOf(topic.label, ""),
      })),
    [topicList.items],
  );

  const businesses = useMemo<Suggestion[]>(
    () =>
      directoryPlaces.map((place) => ({
        kind: "business",
        slug: place.slug,
        name: place.name,
        initials: initialsOf(place.name, ""),
      })),
    [directoryPlaces],
  );

  const events = useMemo<Suggestion[]>(
    () =>
      eventOptions.map((event) => ({
        kind: "event",
        slug: event.slug,
        name: event.name,
        initials: initialsOf(event.name, ""),
      })),
    [eventOptions],
  );

  const threads = useMemo<Suggestion[]>(
    () =>
      threadOptions.map((thread) => ({
        kind: "thread",
        slug: thread.slug,
        name: thread.name,
        initials: initialsOf(thread.name, ""),
      })),
    [threadOptions],
  );

  const isSettled =
    !memberList.isLoading &&
    !communityList.isLoading &&
    !isEventsLoading &&
    !isThreadsLoading &&
    !isDirectoryLoading;

  return {
    members,
    communities,
    topics,
    businesses,
    events,
    threads,
    isSettled,
  };
}
