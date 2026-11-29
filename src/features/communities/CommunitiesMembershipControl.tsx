import { useImperativeHandle, useRef, type Ref } from "react";
import { Collapse, SegmentedControl } from "../../shared/components/ui";
import { useTranslation } from "../../shared/i18n/useTranslation";
import {
  MEMBERSHIP_OPTIONS,
  type CommunitiesMembership,
} from "./communitiesDiscover.data";
import styles from "./CommunitiesMembershipControl.module.css";

const OPTION_LABEL_KEYS: Record<CommunitiesMembership, string> = {
  all: "communities:membership.option.all",
  joined: "communities:membership.option.joined",
  "not-joined": "communities:membership.option.notJoined",
};

/** What the control hands its host through `ref`: a way to put focus on
 *  one option's button without scrolling, after the host has moved the page
 *  itself. */
export interface MembershipControlHandle {
  focusOption: (option: CommunitiesMembership) => void;
}

/**
 * The directory's Membership control (All / Joined / Not joined), on its own
 * row under the search box and above the count row, at every width, so the
 * scope reads before the result.
 *
 * It shows while the membership map resolves and for a viewer with at least
 * one community, and folds away for everyone else: for them All and Not
 * joined are the same list and Joined is empty. The pick is a scope over the
 * list, so "Clear all filters" leaves it alone.
 *
 * `SegmentedControl` renders one button per option in option order, so the
 * handle reaches an option's button by its position inside this row.
 */
export function CommunitiesMembershipControl({
  membership,
  onChange,
  isShown,
  ref,
}: {
  membership: CommunitiesMembership;
  onChange: (next: CommunitiesMembership) => void;
  isShown: boolean;
  ref?: Ref<MembershipControlHandle>;
}) {
  const { t } = useTranslation();
  const rowRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(
    ref,
    () => ({
      focusOption: (option) => {
        const optionButtons =
          rowRef.current?.querySelectorAll<HTMLButtonElement>("button");
        optionButtons?.[MEMBERSHIP_OPTIONS.indexOf(option)]?.focus({
          preventScroll: true,
        });
      },
    }),
    [],
  );
  return (
    <Collapse isOpen={isShown}>
      <div ref={rowRef} className={styles.row}>
        <SegmentedControl
          label={t("communities:membership.label")}
          options={MEMBERSHIP_OPTIONS.map((option) => ({
            value: option,
            label: t(OPTION_LABEL_KEYS[option]),
          }))}
          value={membership}
          onChange={(next) => onChange(next as CommunitiesMembership)}
        />
      </div>
    </Collapse>
  );
}
