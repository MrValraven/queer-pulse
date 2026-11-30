import { FadeIn, SectionHead } from "../../../../shared/components/ui";
import { toShortCardView } from "../../api/cinemaListings.adapters";
import type { CinemaLabelContext } from "../../api/cinema.adapters";
import type { CinemaMadeHere } from "../../api/cinema.types";
import { cinemaCollectionPath } from "../../cinemaPaths";
import styles from "../../CinemaShortsPage.module.css";
import { LiveShortCard } from "./LiveShortCard";

const MAX_STAGGER_STEPS = 7;
const STAGGER_STEP_MS = 50;

interface LiveShortsShelvesProps {
  shelves: CinemaMadeHere["shelves"];
  labels: CinemaLabelContext;
}

/** The shorts shelves in order. Each shelf shows its collection's title and
 *  tagline, a link to the collection and a sideways rail of its shorts. A
 *  shelf with no visible short is left out. */
export function LiveShortsShelves({ shelves, labels }: LiveShortsShelvesProps) {
  const { t } = labels;
  return (
    <>
      {shelves
        .filter((shelf) => shelf.titles.length > 0)
        .map((shelf) => (
          <section key={shelf.collection.id}>
            <SectionHead
              className={styles.shortsSectionHead}
              title={shelf.collection.title}
              subtitle={shelf.collection.tagline ?? undefined}
              linkTo={cinemaCollectionPath(shelf.collection.slug)}
              linkLabel={t("cinema:live.madeHere.shelfCta")}
            />
            <div className={styles.shelfRail}>
              {shelf.titles.map((title, index) => (
                <FadeIn
                  key={title.id}
                  delay={Math.min(index, MAX_STAGGER_STEPS) * STAGGER_STEP_MS}
                >
                  <LiveShortCard view={toShortCardView(title, labels)} />
                </FadeIn>
              ))}
            </div>
          </section>
        ))}
    </>
  );
}
