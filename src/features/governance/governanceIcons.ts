import type { IconType } from "react-icons";
import {
  FiBookOpen,
  FiEye,
  FiLock,
  FiMessageCircle,
  FiSlash,
} from "react-icons/fi";
import { MdAccessible } from "react-icons/md";

/**
 * The icon a principle key draws, and the avatar palette a council tint draws.
 *
 * ONE table, because three surfaces render the same closed sets and a copy of
 * this in each of them is a copy that can drift: the public Governance page,
 * the admin Policy editor's live preview of that page, and the admin hook that
 * has to recover a key back out of a mock's icon component. A principle whose
 * icon rendered differently in the preview than on the page would make the
 * preview a liar about the one thing it exists to show.
 *
 * The key sets themselves are `PRINCIPLE_ICONS` and `COUNCIL_TINTS` in
 * `admin/adminGovernanceOverviewRows.utils.ts`, which the backend also pins
 * with `@IsIn`.
 */
export const PRINCIPLE_ICON_BY_KEY: Record<string, IconType> = {
  lock: FiLock,
  eye: FiEye,
  slash: FiSlash,
  message: FiMessageCircle,
  book: FiBookOpen,
  accessible: MdAccessible,
};

/** The icon drawn for a principle whose key predates the table above. */
export const FALLBACK_PRINCIPLE_ICON: IconType = FiLock;

export function principleIcon(iconKey: string): IconType {
  return PRINCIPLE_ICON_BY_KEY[iconKey] ?? FALLBACK_PRINCIPLE_ICON;
}

/**
 * The plum seat's disc has to flip in dark mode the way `Avatar`'s `.plum`
 * does (plum at 10% in light, cream at 14% in dark), and an inline style
 * cannot carry a theme selector. `--line-rgb` is the theme-switched channel
 * (plum in light, cream in dark), so the top layer is that channel at 10%.
 * The cream base layer at 4.5% is invisible on the light page and paper, and
 * on dark it lifts the stack to 1 - 0.9 * 0.955 = 0.14 cream.
 */
const PLUM_SEAT_GROUND =
  "linear-gradient(rgba(var(--line-rgb), 0.1), rgba(var(--line-rgb), 0.1)), rgba(var(--cream-rgb), 0.045)";

export const COUNCIL_TINT_BY_KEY = {
  jade: {
    background: "rgba(var(--jade-rgb), 0.15)",
    color: "var(--jade-text)",
  },
  violet: {
    background: "rgba(var(--violet-rgb), 0.12)",
    color: "var(--violet)",
  },
  plum: { background: PLUM_SEAT_GROUND, color: "var(--text-strong)" },
} satisfies Record<string, { background: string; color: string }>;
