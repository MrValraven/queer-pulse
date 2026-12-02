import type { ReactNode } from "react";
import {
  FiCheck,
  FiEdit2,
  FiEye,
  FiHeadphones,
  FiUserCheck,
  FiUserPlus,
} from "react-icons/fi";
import { safeHref } from "../../shared/lib/safeHref";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { subprofileEditPath } from "../../app/routeMap";
import { IdentityContactButton } from "../messages/identityContact/IdentityContactButton";
import { SubprofileAvailability } from "./SubprofileAvailability";
import { SubprofileEndorse } from "./SubprofileEndorse";
import { SubprofileFollow } from "./SubprofileFollow";
import { SubprofileMoreMenu } from "./SubprofileMoreMenu";
import { SubprofileShare } from "./SubprofileShare";
import { DEFAULT_ACCENT } from "./subprofilePresence.data";
import { personaAddressName } from "./subprofile-kinds";
import { skinFor } from "./subprofile-skins";
import { isPersonaOpenToEngagement } from "./personaEngagement";
import { PersonaCinemaPageLink } from "./PersonaCinemaPageLink";
import { usePersonaStudioPagePath } from "./personaStudio";
import type { PersonaAction, PersonaViewMode } from "./personaSkinRender";
import type { PublicSubprofileView } from "./api/subprofiles.adapters";

/**
 * Static, disabled look-alike for a preview-mode action — same icon/label
 * shape as the real control, no handler wired (the Phase-3 editor preview
 * renders a truthful shape of the page without triggering real mutations).
 */
function InertAction({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <Button type="button" variant="ghost" size="md" disabled>
      {icon} {label}
    </Button>
  );
}

/**
 * The `.pp-acts` action row — what a viewer can *do* about this persona,
 * shaped by `mode`. `onAction` is the page host's dispatch (`SubprofilePage`,
 * Task 5): `"report"` opens `SubprofileReportModal`, and the controls that
 * already have real, self-contained behaviour (follow/endorse/share/message)
 * keep using their own hooks directly rather than routing through it.
 * `preview` mode (the Phase-3 editor) and `visitor` mode (the owner reading
 * their own page as a stranger, entered from the `View as visitor` control in
 * the owner row) mount no mutating widgets at all — only inert look-alikes —
 * so neither ever fires a real follow/endorse/API call. They share this branch
 * because the action row is the one place where both want the same answer:
 * show the visitor's controls, don't let them do anything.
 */
export function SubprofileHeroActions({
  view,
  mode,
  onAction,
  isAvailabilityHidden = false,
  hasHostPrimaryAction = false,
}: {
  view: PublicSubprofileView;
  mode: PersonaViewMode;
  onAction: (action: PersonaAction) => void;
  /** The tattoo hero carries the status in its own pill, so it hides this one. */
  isAvailabilityHidden?: boolean;
  /** The hero leads with its own primary button (the tattoo "How to book"),
   *  so the link and message buttons here take the quiet ghost style. */
  hasHostPrimaryAction?: boolean;
}) {
  const { t } = useTranslation();
  const accent = view.accent ?? DEFAULT_ACCENT;
  const ctaHref = safeHref(view.ctaUrl);
  const hasCta = Boolean(ctaHref && view.ctaLabel);
  const ctaVariant = hasHostPrimaryAction ? "ghost" : "primary";
  const messageVariant = hasCta || hasHostPrimaryAction ? "ghost" : "primary";
  // Spec 7: reaching a persona no longer exposes its owner, so an unlinked
  // persona is messageable too. The only thing that still gates it is
  // whether there is a published page to reach at all.
  const canMessage = view.status === "published";
  // Follow and endorse accept an open persona only, so a members-only one
  // shows neither, live or inert (PRD-428).
  const isOpenToEngagement = isPersonaOpenToEngagement(view);
  // The page skin keeps Message as its one primary, so its toggled Follow and
  // Endorse stay ghosts (persona-skins.css sizes that row down).
  const isQuietRow = skinFor(view.kind) === "page";
  // An artist persona links to its Studio page for a viewer with a Studio
  // grant, once the artist read the persona sections share has loaded.
  const studioPagePath = usePersonaStudioPagePath(view);
  const studioPageLink = studioPagePath && (
    <Button variant="ghost" size="md" to={studioPagePath}>
      <FiHeadphones aria-hidden /> {t("subprofiles:hero.openStudioPage")}
    </Button>
  );

  if (mode === "owner") {
    return (
      <div className="pp-acts">
        <Button
          variant="primary"
          size="md"
          to={subprofileEditPath(view.id)}
          onClick={() => onAction("edit")}
        >
          <FiEdit2 aria-hidden /> {t("subprofiles:hero.edit")}
        </Button>
        {/* Only a published persona has a visitor to be viewed as: a draft
            answers 404 for everyone but its owner, so offering the preview
            there would promise a page nobody can actually reach. The draft
            banner above already says so. */}
        {view.status === "published" && (
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={() => onAction("preview:enter")}
          >
            <FiEye aria-hidden /> {t("subprofiles:hero.viewAsVisitor")}
          </Button>
        )}
        {/* The owner's own Studio page, one step from the persona. */}
        {studioPageLink}
        <PersonaCinemaPageLink persona={view} />
        {/* Disabled on a draft, stored handle or not: that address 404s for
            everyone else until publish (PRD-429), which the banner says. */}
        <SubprofileShare view={view} />
        {!isAvailabilityHidden && (
          <SubprofileAvailability
            value={view.availability}
            accent={accent}
            kind={view.kind}
            skinData={view.skinData}
          />
        )}
      </div>
    );
  }

  if (mode === "preview" || mode === "visitor") {
    return (
      <div className="pp-acts">
        {view.ctaLabel && (
          <Button type="button" variant={ctaVariant} size="md" disabled>
            {view.ctaLabel}
          </Button>
        )}
        {canMessage && (
          <InertAction icon={null} label={t("subprofiles:hero.message")} />
        )}
        {isOpenToEngagement && (
          <>
            <InertAction
              icon={
                view.viewerFollowing ? (
                  <FiUserCheck aria-hidden />
                ) : (
                  <FiUserPlus aria-hidden />
                )
              }
              label={t(
                view.viewerFollowing
                  ? "subprofiles:hero.follow.following"
                  : "subprofiles:hero.follow.cta",
              )}
            />
            <InertAction
              icon={view.viewerEndorsed ? <FiCheck aria-hidden /> : null}
              label={t(
                view.viewerEndorsed
                  ? "subprofiles:hero.endorse.endorsed"
                  : "subprofiles:hero.endorse.cta",
              )}
            />
          </>
        )}
        {/* Live in visitor mode, since navigating changes nothing. The
            editor's docked pane leaves it out so a click never walks away
            from unsaved edits. */}
        {mode === "visitor" && studioPageLink}
        {mode === "visitor" && <PersonaCinemaPageLink persona={view} />}
        {/* A stranger gets the overflow menu, so the owner previewing as one
            gets it too — with Share live (sharing your own persona is exactly
            what a visitor would do) and Report inert, since there is nobody to
            report yourself to. The editor's docked pane mounts no menu at
            all: it is a thumbnail, not the page. */}
        {mode === "visitor" && (
          <SubprofileMoreMenu view={view} onAction={onAction} inertReport />
        )}
        {!isAvailabilityHidden && (
          <SubprofileAvailability
            value={view.availability}
            accent={accent}
            kind={view.kind}
            skinData={view.skinData}
          />
        )}
      </div>
    );
  }

  // mode === "public"
  return (
    <div className="pp-acts">
      {ctaHref && view.ctaLabel && (
        <Button
          variant={ctaVariant}
          size="md"
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onAction("cta")}
        >
          {view.ctaLabel}
        </Button>
      )}
      {canMessage && (
        <IdentityContactButton
          target={{ kind: "persona", subprofileId: view.id }}
          name={view.displayName}
          buttonVariant={messageVariant}
          onOpen={() => onAction("message")}
        />
      )}
      {isOpenToEngagement && (
        <>
          <SubprofileFollow
            subprofileId={view.id}
            followerCount={view.followerCount}
            viewerFollowing={view.viewerFollowing}
            isOwnerViewing={false}
            isQuiet={isQuietRow}
          />
          {/* Mounting it also reads the endorser list, which a members-only
              persona refuses to a non-owner, so the gate covers both. */}
          <SubprofileEndorse
            subprofileId={view.id}
            endorsementCount={view.endorsementCount}
            viewerEndorsed={view.viewerEndorsed}
            isOwnerViewing={false}
            personaName={personaAddressName({
              displayName: view.displayName,
              kind: view.kind,
              ownerName: view.ownerName,
            })}
            personaAvatarUrl={view.avatarUrl}
            isQuiet={isQuietRow}
          />
        </>
      )}
      {/* The persona's Studio page, for a viewer with a Studio grant. */}
      {studioPageLink}
      <PersonaCinemaPageLink persona={view} />
      <SubprofileMoreMenu view={view} onAction={onAction} />
      {!isAvailabilityHidden && (
        <SubprofileAvailability
          value={view.availability}
          accent={accent}
          kind={view.kind}
          skinData={view.skinData}
        />
      )}
    </div>
  );
}
