import { Navigate, useLocation } from "react-router-dom";
import { FiAlertTriangle } from "react-icons/fi";
import { PageShell } from "../../shared/components/layout";
import { PageMeta } from "../../shared/seo";
import { EmptyState, SkeletonLine } from "../../shared/components/ui";
import { communityDirectoryPath } from "../../app/routeMap";
import { CommunityDetailHero } from "./CommunityDetailHero";
import { CommunityDetailBody } from "./CommunityDetailBody";
import { CommunityDetailDialogs } from "./CommunityDetailDialogs";
import { useCommunityDetailState } from "./useCommunityDetailState";
import { useCommunityCopy } from "./useCommunityCopy";
import { kindGatePath, kindRedirectPath } from "./communityKindRedirect";
import styles from "./CommunityDetailPage.module.css";

export function CommunityDetailPage() {
  // `kind` is the route's: `/community/*` sets `community` and `/book-club/*`
  // sets `book_club`, through the route element's `CommunityKindProvider`.
  const { t, kind: routeKind } = useCommunityCopy();
  const location = useLocation();
  const state = useCommunityDetailState();

  if (state.status === "notFound") {
    return <Navigate to={communityDirectoryPath(routeKind)} replace />;
  }
  // A community that is not `public` and has not let this viewer in. The hub
  // never mounts: they go to the discover grid with the gate card over it,
  // a place they can act from. The redirect also drops `?tab=` and `?mod=`,
  // so a deep link into a closed community's mod tools cannot be followed.
  // The route kind picks the directory, so a gated `/book-club/x` ends on the
  // book club directory's gate (the gate modal moves a card of the other kind).
  if (state.status === "gated") {
    return <Navigate to={kindGatePath(routeKind, state.slug ?? "")} replace />;
  }
  if (state.status === "error") {
    return (
      <PageShell>
        <div className={styles.body}>
          <div className="wrap">
            <EmptyState
              icon={<FiAlertTriangle />}
              title={t("common:error.title")}
              description={t("common:error.description")}
              action={{
                label: t("common:error.retry"),
                onClick: state.refetch,
              }}
            />
          </div>
        </div>
      </PageShell>
    );
  }
  if (state.status === "loading") {
    return (
      <PageShell>
        <div className={styles.body}>
          <div className="wrap" aria-busy="true">
            <SkeletonLine width="40%" height={30} />
            <SkeletonLine width="70%" height={16} style={{ marginTop: 16 }} />
            <SkeletonLine width="55%" height={16} style={{ marginTop: 10 }} />
          </div>
        </div>
      </PageShell>
    );
  }

  // A slug-only link can name the wrong prefix. The loaded row's kind decides,
  // and the query and hash ride along so deep links still land.
  const kindRedirect = kindRedirectPath({
    routeKind,
    loadedKind: state.kind,
    slug: state.slug,
    search: location.search,
    hash: location.hash,
  });
  if (kindRedirect !== null) return <Navigate to={kindRedirect} replace />;

  // Only what this LAYOUT renders. Everything the five dialogs need stays on
  // `state` and is handed to `CommunityDetailDialogs` whole.
  const {
    slug,
    community,
    detail,
    living,
    discussionThreads,
    joined,
    isRosterMember,
    requested,
    role,
    canEdit,
    isInvited,
    isInviteOnlyLocked,
    canDeclineInvite,
    canWithdrawRequest,
    joinLabel,
    memberNum,
    hasCount,
    members,
    heroAvatars,
    avatarImageUrl,
    saved,
    onToggleSave,
    posts,
    discussionPaging,
    rosterResult,
    related,
    communityPulse,
    setJoining,
    setEditing,
    setConfirmingLeave,
    setConfirmingWithdraw,
    setDecliningInvite,
    setupChecklist,
    openEditAt,
  } = state;

  // Rendered only from the loaded branch: the not-found / error / loading
  // returns above bail out before this, so the tab title is never a community
  // called "", so those states keep the neutral brand default from index.html.
  // The community's own tagline, and its cover when it has one. Both are
  // omitted rather than sent empty, so PageMeta falls back to the neutral
  // brand description / default social image instead of a blank card.
  const metaDescription = community.description.trim();
  const coverImageUrl = community.coverImageUrl ?? "";

  return (
    <PageShell>
      <PageMeta
        title={t("communities:seo.detail.title", { name: community.name })}
        {...(metaDescription ? { description: metaDescription } : {})}
        {...(coverImageUrl
          ? {
              image: coverImageUrl,
              imageAlt: t("communities:seo.detail.imageAlt", {
                name: community.name,
              }),
            }
          : {})}
      />
      <CommunityDetailHero
        community={community}
        detail={detail}
        avatarImageUrl={avatarImageUrl}
        // The hero's Join/Leave CTA and notification control need the
        // viewer's own roster row; `joined` (the effective role) reaches the
        // body, where it decides what content and mod tools show.
        joined={isRosterMember}
        requested={requested}
        isInvited={isInvited}
        isInviteOnlyLocked={isInviteOnlyLocked}
        canDeclineInvite={canDeclineInvite}
        canWithdrawRequest={canWithdrawRequest}
        joinLabel={joinLabel}
        canEdit={canEdit}
        heroAvatars={heroAvatars}
        memberNum={memberNum}
        hasCount={hasCount}
        saved={saved}
        onToggleSave={onToggleSave}
        onJoin={() => setJoining(true)}
        onLeave={() => setConfirmingLeave(true)}
        // Accepting is the ordinary front door: the same wizard, so the house
        // rules are still read and agreed to on the way in. The backend
        // spends the invitation and admits them straight to the roster.
        onAcceptInvite={() => setJoining(true)}
        onDeclineInvite={() => setDecliningInvite(true)}
        onWithdrawRequest={() => setConfirmingWithdraw(true)}
        onEdit={() => setEditing(true)}
        parent={living?.parent}
        isParentMembershipRequired={state.isParentMembershipRequired}
      />

      <CommunityDetailBody
        community={community}
        detail={detail}
        living={living}
        slug={slug}
        discussionThreads={discussionThreads}
        joined={joined}
        isRosterMember={isRosterMember}
        role={role}
        canEdit={canEdit}
        members={members}
        memberNum={memberNum}
        hasCount={hasCount}
        posts={posts}
        discussionPaging={discussionPaging}
        rosterResult={rosterResult}
        related={related}
        communityPulse={communityPulse}
        setupChecklist={setupChecklist}
        onOpenEditAt={openEditAt}
      />

      <CommunityDetailDialogs state={state} />
    </PageShell>
  );
}
