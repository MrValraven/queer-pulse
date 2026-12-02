import { FiFilm } from "react-icons/fi";
import { Button } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { usePersonaCinema } from "./personaCinema";

/** The persona's Cinema filmmaker page, one step from the persona, for a
 *  viewer with a Cinema grant once the page answers; nothing otherwise. */
export function PersonaCinemaPageLink({
  persona,
}: {
  persona: { id: string };
}) {
  const { t } = useTranslation();
  const { filmmakerPagePath } = usePersonaCinema(persona);
  if (!filmmakerPagePath) return null;
  return (
    <Button variant="ghost" size="md" to={filmmakerPagePath}>
      <FiFilm aria-hidden /> {t("subprofiles:hero.openCinemaPage")}
    </Button>
  );
}
