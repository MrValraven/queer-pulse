import { routes } from "../../app/routeMap";

/**
 * The one Culture surface that is live: registering interest in the commission
 * board (`CommissionInterestPage`, `POST /commissions/interest`).
 *
 * It sits in its own module, like `economy/barterProposals.paths.ts`, so that
 * `CultureComingSoon` and `authGate` can deep-link to it without importing
 * `culture.data.tsx` and dragging the demo fixtures into a live chunk.
 *
 * The same path is written as a string literal in its `signedOut: "members"`
 * rule in `src/app/accessRules.ts` (this page needs a session). That rule feeds
 * the gate and the build scripts, so change the constant and the rule together.
 */
export const COMMISSION_INTEREST_PATH = `${routes.culture}/commission-interest`;
