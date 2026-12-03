import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { useAuth } from "../../../app/providers/authContext";
import { routes } from "../../../app/routeMap";
import { MembersExplainerModal } from "./MembersExplainerModal";

/**
 * The landing "Explore members" call to action. The member directory is
 * auth-gated, so a signed-out visitor who clicked straight through was bounced
 * to the sign-in page. Instead: signed-in members navigate to the directory as
 * before; signed-out visitors get an explainer modal on how membership works.
 * Demo mode is always "signed in" (mock persona), so it keeps navigating.
 *
 * The faces section keeps one coral primary per view. While signed out, the
 * deck card's "Join QueerPulse" owns it, so this button drops to a ghost.
 * Signed in, the card action is already a ghost "View profile", so this one
 * stays primary. Both states carry a trailing arrow.
 */
export function ExploreMembersCta({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { loggedIn } = useAuth();
  const [isExplainerOpen, setIsExplainerOpen] = useState(false);
  const label = t("homepage:discovery.exploreMembersCta");

  if (loggedIn) {
    return (
      <Button to={routes.members} className={className}>
        {label}
        <FiArrowRight aria-hidden />
      </Button>
    );
  }

  return (
    <>
      <Button
        variant="ghost"
        className={className}
        onClick={() => setIsExplainerOpen(true)}
      >
        {label}
        <FiArrowRight aria-hidden />
      </Button>
      {isExplainerOpen && (
        <MembersExplainerModal onClose={() => setIsExplainerOpen(false)} />
      )}
    </>
  );
}
