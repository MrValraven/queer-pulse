import type { Dispatch, SetStateAction } from "react";
import { FiUsers } from "react-icons/fi";
import { EmptyState } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import type { CommunityType } from "../homepage/data/types";
import type { CommunitiesMembership } from "./communitiesDiscover.data";

/**
 * The `/communities` grid's "nothing to show" state, for every Membership
 * pick. Five branches, ordered by specificity: a search that came up empty,
 * a category or toggle filter that came up empty, a Joined pick with no
 * refinement (none of the member's communities list here yet, as when every
 * membership is a space, which the Joined list leaves out), a Not joined
 * pick with no refinement (the member already belongs to every community),
 * then the "no communities yet" fallback. Both Membership branches switch
 * back to All. The header and the outro already offer "Start a community",
 * so neither repeats it. Every filter is a server-side query param (COM-3), so an empty
 * result here means the server found nothing across every page.
 */
export function CommunitiesDiscoverEmptyState({
  q,
  filter,
  isOpenOnly,
  isBusyOnly,
  tagIds,
  membership,
  onShowAll,
  setSearchInput,
  setFilter,
  setOpenOnly,
  setBusyOnly,
  setTagIds,
}: {
  q: string;
  filter: "all" | CommunityType;
  isOpenOnly: boolean;
  isBusyOnly: boolean;
  tagIds: string[];
  membership: CommunitiesMembership;
  onShowAll: () => void;
  setSearchInput: Dispatch<SetStateAction<string>>;
  setFilter: Dispatch<SetStateAction<"all" | CommunityType>>;
  setOpenOnly: Dispatch<SetStateAction<boolean>>;
  setBusyOnly: Dispatch<SetStateAction<boolean>>;
  setTagIds: Dispatch<SetStateAction<string[]>>;
}) {
  const { t } = useTranslation();

  if (q) {
    return (
      <EmptyState
        icon={<FiUsers />}
        title={t("communities:discover.empty.search.title")}
        description={t("communities:discover.empty.search.description")}
        action={{
          label: t("communities:discover.empty.search.cta"),
          onClick: () => setSearchInput(""),
        }}
      />
    );
  }

  if (filter !== "all" || isOpenOnly || isBusyOnly || tagIds.length > 0) {
    return (
      <EmptyState
        icon={<FiUsers />}
        title={t("communities:discover.empty.filtered.title")}
        description={t("communities:discover.empty.filtered.description")}
        action={{
          label: t("communities:discover.empty.filtered.cta"),
          onClick: () => {
            setFilter("all");
            setOpenOnly(false);
            setBusyOnly(false);
            setTagIds([]);
          },
        }}
      />
    );
  }

  if (membership === "joined") {
    return (
      <EmptyState
        icon={<FiUsers />}
        title={t("communities:discover.empty.joined.title")}
        description={t("communities:discover.empty.joined.description")}
        action={{
          label: t("communities:discover.empty.allJoined.cta"),
          onClick: onShowAll,
        }}
      />
    );
  }

  if (membership === "not-joined") {
    return (
      <EmptyState
        icon={<FiUsers />}
        title={t("communities:discover.empty.allJoined.title")}
        description={t("communities:discover.empty.allJoined.description")}
        action={{
          label: t("communities:discover.empty.allJoined.cta"),
          onClick: onShowAll,
        }}
      />
    );
  }

  return (
    <EmptyState
      icon={<FiUsers />}
      title={t("communities:discover.empty.none.title")}
      description={t("communities:discover.empty.none.description")}
      action={{
        label: t("communities:discover.empty.none.cta"),
        to: routes.startCommunity,
      }}
    />
  );
}
