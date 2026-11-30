import { useMemo, useState, type ReactNode } from "react";
import { FiFilm } from "react-icons/fi";
import { PageShell } from "../../../shared/components/layout/PageShell";
import { EmptyState, SkeletonBlock } from "../../../shared/components/ui";
import { useFormat } from "../../../shared/i18n/format";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import type { CinemaLabelContext } from "../api/cinema.adapters";
import { useCinemaAccess } from "../api/useCinemaAccess";
import {
  CINEMA_FILMMAKER_PERSONA_KIND,
  type CinemaMyCredit,
} from "../api/cinema.types";
import {
  toMyCreditRowView,
  type MyCreditRowView,
} from "../api/cinemaListings.adapters";
import { useMyCinemaCredits } from "../api/useCinemaCredits";
import { CinemaShell } from "../CinemaShell";
import styles from "./cinemaLiveLists.module.css";
import { CinemaQueryState } from "./CinemaQueryState";
import {
  IdentityTagsDialog,
  RemoveCreditDialog,
  type CreditOwnerTarget,
} from "./credits/CreditOwnerDialogs";
import { MyCreditRow } from "./credits/MyCreditRow";

const SKELETON_ROW_COUNT = 3;

function CreditsSkeleton() {
  return (
    <div className={styles.list} aria-hidden>
      {Array.from({ length: SKELETON_ROW_COUNT }, (_unused, index) => (
        <SkeletonBlock key={index} className={styles.skeletonRow} />
      ))}
    </div>
  );
}

function ownerTargetOf(view: MyCreditRowView): CreditOwnerTarget {
  return {
    creditId: view.creditId,
    displayName: view.displayName,
    roleLabel: view.roleLabel,
    filmTitle: view.filmTitle,
    identityTags: view.identityTags,
  };
}

/** A persona without a handle has no page, and a filmmaker persona's page is
 *  inside Cinema, which a member without a grant cannot open. The adapter
 *  builds the path from the handle alone, so the view's path is cleared here
 *  in both cases and the row renders the name as plain text. */
function viewOfCredit(
  credit: CinemaMyCredit,
  labels: CinemaLabelContext,
  hasAccess: boolean,
): MyCreditRowView {
  const view = toMyCreditRowView(credit, labels);
  const isGatedPage =
    !hasAccess && credit.persona.kind === CINEMA_FILMMAKER_PERSONA_KIND;
  return credit.persona.handle.trim() === "" || isGatedPage
    ? { ...view, personaHref: "" }
    : view;
}

/** The films that credit a persona the member owns, with the two owner
 *  actions: set identity tags and remove my credit. Open to every signed-in
 *  member. A member with a Cinema grant sees it inside the Cinema shell and
 *  can open each film; a member without one sees it in the ordinary page
 *  shell with no film links. */
export function LiveCinemaMyCreditsPage() {
  const { t, language } = useTranslation();
  const fmt = useFormat();
  const labels = useMemo<CinemaLabelContext>(
    () => ({ t, language, fmt }),
    [t, language, fmt],
  );
  const { hasAccess, isPending: isAccessPending } = useCinemaAccess();
  const query = useMyCinemaCredits();
  const [tagsTarget, setTagsTarget] = useState<CreditOwnerTarget | null>(null);
  const [removeTarget, setRemoveTarget] = useState<CreditOwnerTarget | null>(
    null,
  );

  const pageClassName = hasAccess
    ? `${styles.page} ${styles.onDark}`
    : styles.page;

  const content: ReactNode = (
    <>
      <PageMeta
        title={t("cinema:live.credits.metaTitle")}
        description={t("cinema:live.credits.intro")}
        noIndex
      />
      <section className={pageClassName}>
        <div className="wrap">
          <header className={styles.head}>
            <h1 className={styles.title}>
              <Translation
                i18nKey="cinema:live.credits.title"
                components={{ em: <em /> }}
              />
            </h1>
            <p className={styles.intro}>{t("cinema:live.credits.intro")}</p>
          </header>
          <CinemaQueryState
            query={query}
            skeleton={<CreditsSkeleton />}
            errorTitleKey="cinema:live.credits.errorTitle"
          >
            {(credits) =>
              credits.length === 0 ? (
                <EmptyState
                  icon={<FiFilm />}
                  headingLevel={2}
                  title={t("cinema:live.credits.empty.title")}
                  description={t("cinema:live.credits.empty.body")}
                />
              ) : (
                <ul className={styles.list}>
                  {credits.map((credit) => {
                    const view = viewOfCredit(credit, labels, hasAccess);
                    return (
                      <MyCreditRow
                        key={view.creditId}
                        view={view}
                        isFilmLinkShown={hasAccess && view.filmHref !== null}
                        isDark={hasAccess}
                        onSetTags={() => setTagsTarget(ownerTargetOf(view))}
                        onRemove={() => setRemoveTarget(ownerTargetOf(view))}
                      />
                    );
                  })}
                </ul>
              )
            }
          </CinemaQueryState>
        </div>
      </section>
      {tagsTarget !== null && (
        <IdentityTagsDialog
          target={tagsTarget}
          onClose={() => setTagsTarget(null)}
        />
      )}
      {removeTarget !== null && (
        <RemoveCreditDialog
          target={removeTarget}
          onClose={() => setRemoveTarget(null)}
        />
      )}
    </>
  );

  // The shell is chosen only once the grant is known, so the page never
  // paints in one frame and swaps to the other.
  if (isAccessPending) {
    return (
      <div className={styles.page} aria-busy>
        <div className="wrap">
          <CreditsSkeleton />
        </div>
      </div>
    );
  }
  return hasAccess ? (
    <CinemaShell>{content}</CinemaShell>
  ) : (
    <PageShell>{content}</PageShell>
  );
}
