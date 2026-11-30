/** The fewest people who must have joined this month before the hero names the
 *  count. Below this the number reads as thin, so the hero keeps its old note. */
export const JOINED_THIS_MONTH_MIN = 10;

/** True only for a whole number at or above `JOINED_THIS_MONTH_MIN`. A missing
 *  count (`null`, from an older backend), `NaN` and fractions all return false. */
export function shouldShowJoinedCount(count: number | null): count is number {
  return (
    count !== null && Number.isInteger(count) && count >= JOINED_THIS_MONTH_MIN
  );
}
