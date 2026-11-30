import { createElement, type CSSProperties } from "react";
import { Button } from "../../../../shared/components/ui";
import type { TFunction } from "../../../../shared/i18n/types";
import type { FilmCreditView } from "../../api/cinema.adapters";
import type { FilmCrewView } from "../../FilmBody";
import type { CreditOwnerTarget } from "../credits/CreditOwnerDialogs";

export type OwnerAction = {
  kind: "tags" | "remove";
  target: CreditOwnerTarget;
};

const OWNER_ACTIONS_STYLE: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--gap-xs)",
  marginTop: "var(--gap-xs)",
};

function ownerTargetOf(
  credit: FilmCreditView,
  filmTitle: string,
): CreditOwnerTarget {
  return {
    creditId: credit.creditId,
    displayName: credit.displayName,
    roleLabel: credit.roleLabel,
    filmTitle,
    identityTags: credit.myIdentityTags ?? [],
  };
}

/** The "Set your identity tags" and "Remove my credit" buttons under one of
 *  the viewer's own credit rows. */
function ownerActionsOf(
  credit: FilmCreditView,
  filmTitle: string,
  onOwnerAction: (action: OwnerAction) => void,
  t: TFunction,
) {
  const target = ownerTargetOf(credit, filmTitle);
  return createElement(
    "div",
    { style: OWNER_ACTIONS_STYLE },
    createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => onOwnerAction({ kind: "tags", target }),
      children: t("cinema:live.credit.setTagsCta"),
    }),
    createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => onOwnerAction({ kind: "remove", target }),
      children: t("cinema:live.credit.removeMyCreditCta"),
    }),
  );
}

/**
 * The crew rows of the film page. Only a row whose persona the viewer owns or
 * co-owns (`isMine`) carries the owner actions; every other row is plain. The
 * credit's identity tags never appear in the row itself: the view's `tags`
 * hold the member tag only.
 */
export function buildLiveCrew(
  credits: FilmCreditView[],
  filmTitle: string,
  onOwnerAction: (action: OwnerAction) => void,
  t: TFunction,
): FilmCrewView[] {
  return credits.map((credit): FilmCrewView => {
    const crewRow: FilmCrewView = {
      key: credit.key,
      initials: credit.initials,
      tone: credit.tone,
      name: credit.name,
      nameHref: credit.nameHref,
      role: credit.role,
      tags: credit.tags,
    };
    if (!credit.isMine) return crewRow;
    return {
      ...crewRow,
      actions: ownerActionsOf(credit, filmTitle, onOwnerAction, t),
    };
  });
}
