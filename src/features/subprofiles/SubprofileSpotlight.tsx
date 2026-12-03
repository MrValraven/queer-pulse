import { Link } from "react-router-dom";
import { FiExternalLink } from "react-icons/fi";
import { initialsFromName } from "../../shared/lib/initials";
import { safeHref } from "../../shared/lib/safeHref";
import { Avatar, Button, Eyebrow, ImageSlot } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { collaboratorHref } from "./collaborators.data";
import { WorkshopSnippet } from "./skins/WorkshopBlocks";
import {
  isItemPhotoBlurred,
  itemCoverUrl,
} from "./skins/tattoo/tattooItemImages";
import { BlurredPhoto } from "./BlurredPhoto";
import { SubprofileEventSpotlight } from "./SubprofileEventSpotlight";
import { isEventSection } from "./eventDates";
import { SubprofileSocialRow } from "./SubprofileSocialRow";
import { DEFAULT_ACCENT } from "./subprofilePresence.data";
import type { PersonaViewMode } from "./personaSkinRender";
import type {
  SubprofileItemView,
  SubprofileSectionView,
} from "./api/subprofiles.adapters";
import type { AccentKey } from "./api/subprofiles.api";
import type { SkinFamily } from "./subprofile-skins";

/**
 * The `.pp-spot` featured-item block, shown between the hero and the regular
 * sections (or skipped entirely by the page host for the table skin, whose
 * featured item renders as `TableBlocks.MenuCard` instead — Task 4). The
 * workshop skin's code snippet renders inline here via Task 4's
 * `WorkshopSnippet` (not a separate `SkinExtras` slot) when the featured
 * item carries `structured.snippet` — a single source for that block instead
 * of a second copy of its markup.
 *
 * In `mode="preview"` (the Phase-3 editor's docked preview) the "Open" CTA
 * and collaborator credits render as non-navigating look-alikes — same
 * classes, no `href`/`to` — mirroring `SubprofileSections`' `LinksSection`
 * pattern, so a click inside the preview can never leave the editor.
 *
 * A Poster (collective) page whose featured item is an event prints it as
 * that event's poster instead (`SubprofileEventSpotlight`).
 */
export function SubprofileSpotlight({
  item,
  skin,
  mode,
  accent,
  onOpenEvent,
  sections,
}: {
  item: SubprofileItemView;
  skin: SkinFamily;
  mode: PersonaViewMode;
  accent: AccentKey | null;
  /** Opens the Poster event sheet, read by the event poster only. */
  onOpenEvent?: (item: SubprofileItemView) => void;
  /** The page's sections, so the event poster can tell whether its event
   *  is the soonest one ("Next event") or a later one ("Coming up"). */
  sections?: SubprofileSectionView[];
}) {
  if (skin === "collective" && isEventSection(item.section)) {
    return (
      <SubprofileEventSpotlight
        item={item}
        mode={mode}
        onOpenEvent={onOpenEvent}
        sections={sections}
      />
    );
  }
  return (
    <GenericSpotlight item={item} skin={skin} mode={mode} accent={accent} />
  );
}

function GenericSpotlight({
  item,
  skin,
  mode,
  accent,
}: {
  item: SubprofileItemView;
  skin: SkinFamily;
  mode: PersonaViewMode;
  accent: AccentKey | null;
}) {
  const { t } = useTranslation();
  const interactive = mode !== "preview";
  const spotlightHref = safeHref(item.url);
  // A starred tattoo project with no finished photo shows its latest session.
  const coverUrl = itemCoverUrl(item);
  const isCoverBlurred = coverUrl !== "" && isItemPhotoBlurred(item);
  const coverImage = (
    <ImageSlot
      src={coverUrl || undefined}
      alt={item.title}
      tint="plum"
      radius={0}
      height="100%"
      className="ph"
    />
  );

  return (
    // `data-has-image` marks a real picture, the same way the cover band's
    // `data-has-cover` does, so a skin can drop the empty frame instead of
    // showing the "Image" placeholder (the Quest skin hides `.art` on it).
    <div
      className="pp-spot"
      data-has-image={coverUrl ? "" : undefined}
      data-preview-anchor={`section:${item.section}`}
    >
      <div className="art">
        {isCoverBlurred ? (
          <BlurredPhoto isBlurred revealKey={coverUrl}>
            {coverImage}
          </BlurredPhoto>
        ) : (
          coverImage
        )}
      </div>
      <div className="txt">
        {/* The global class lets a skin theme the eyebrow; the module class
            on `Eyebrow` is hashed, so a stylesheet cannot reach it. */}
        <Eyebrow className="pp-spot-eyebrow">
          {t("subprofiles:spotlight.eyebrow")}
        </Eyebrow>
        {/* `<h2>`, not `<h3>`: the page heading order is h1 (name) → h2
            (spotlight + each section), so the spotlight can't skip a level. */}
        <h2>{item.title}</h2>
        {/* Render subtitle and description as separate lines — an item with
            both must not drop the description. */}
        {item.subtitle && <p>{item.subtitle}</p>}
        {item.description && <p className="pp-item-desc">{item.description}</p>}

        {skin === "workshop" && <WorkshopSnippet item={item} />}

        {item.collaborators.length > 0 && (
          <div className="credits">
            <span>{t("subprofiles:collab.with")}</span>
            {item.collaborators.map((collaborator) => {
              const collaboratorContent = (
                <>
                  <Avatar
                    className="avatar"
                    initials={initialsFromName(collaborator.name, "?")}
                    src={collaborator.avatarUrl ?? undefined}
                    alt={collaborator.name}
                    tint="plum"
                    size={22}
                  />
                  {collaborator.name}
                </>
              );
              if (!interactive) {
                return (
                  <div key={collaborator.handle}>{collaboratorContent}</div>
                );
              }
              return (
                <Link
                  key={collaborator.handle}
                  to={collaboratorHref(collaborator)}
                >
                  {collaboratorContent}
                </Link>
              );
            })}
          </div>
        )}

        {spotlightHref &&
          (interactive ? (
            <Button
              variant="primary"
              size="md"
              className="pp-spot-cta"
              href={spotlightHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("subprofiles:spotlight.open")} <FiExternalLink aria-hidden />
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="md"
              className="pp-spot-cta"
              disabled
            >
              {t("subprofiles:spotlight.open")} <FiExternalLink aria-hidden />
            </Button>
          ))}

        <SubprofileSocialRow
          links={item.structured?.links ?? []}
          accent={accent ?? DEFAULT_ACCENT}
          interactive={interactive}
        />
      </div>
    </div>
  );
}
