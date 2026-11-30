import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "./authContext";
import { useVouchMutations } from "../../features/members/api/useVouchMutations";
import { useScopedLocalStorage } from "./useScopedLocalStorage";
import { useStorageScope } from "./useStorageScope";
import { VouchContext, type VouchStore } from "./useVouch";
import { lazyModal } from "./lazyModal";
import { ModalLoadBoundary } from "./ModalLoadBoundary";

// Code-split, warmed at idle: the modal's demo fallback reads the whole member
// registry, which would otherwise ride along in first paint.
const vouchMemberModal = lazyModal(() =>
  import("../../features/members/VouchMemberModal").then(
    (module) => module.VouchMemberModal,
  ),
);

const STORAGE_KEY = "qp.vouches.v1";

const isSlugList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

/**
 * App-wide store of which members the current user has publicly vouched for,
 * plus the host for the vouch modal. Persists to localStorage so a vouch stays
 * reflected on the member's profile (their "Vouched for by…" row gains your
 * face) across pages and reloads.
 *
 * **The provider no longer fetches** (phase 4). Its keyless `useEffect` +
 * `getGivenVouches()` fired on every route; that now lives in
 * `useGivenVouches()`, subscribed only by `useVouch()`.
 *
 * What stays app-wide, and why it must:
 * - `vouched` — a localStorage store read by three different features, and the
 *   optimistic target of `useVouchMutations`. Cheap, synchronous, shared.
 * - `openSlug` + `<VouchMemberModal>` — a RENDER SIDE-EFFECT. The modal is a
 *   sibling of `children`, so any component anywhere can call `openVouch()` and
 *   have the modal appear. Moving this into a hook would mean every would-be
 *   opener has to render the modal itself. It does not move.
 */
export function VouchProvider({ children }: { children: ReactNode }) {
  // Per-user bucket — a shared device must never surface one member's vouches to
  // the next (see `useStorageScope`/`useScopedLocalStorage`). `setVouched` keeps
  // the same `Dispatch<SetStateAction<string[]>>` shape the mutations expect.
  const scopeId = useStorageScope();
  const [vouched, setVouched] = useScopedLocalStorage<string[]>(
    STORAGE_KEY,
    scopeId,
    [],
    isSlugList,
  );
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const { refresh, user } = useAuth();
  const ownSlug = user?.profile.slug;

  // The vouch / unvouch optimistic lifecycle (optimistic setVouched → API →
  // rollback on error → invalidate + refresh on settle) lives in React Query.
  //
  // Passing `setVouched` in is intentional and stays that way: the list it
  // mutates IS provider state (see the docblock above), so the mutations must
  // write there. Re-pointing them at a query cache would drag the localStorage
  // store out of the provider — the one thing this refactor must not do.
  // `removeVouch` already accepts the caller's `onSettled(didSucceed)` (PRD-424,
  // the same shape `toggleBlock` uses for block) and keeps it correct across
  // overlapping withdrawals; see the doc comment on `settleCallbacksRef` in
  // `useVouchMutations` for why a per-slug registry replaces `mutate()`'s own
  // per-call options here.
  const { removeVouch } = useVouchMutations({ setVouched, refresh });

  // Vouching for yourself is refused at the shared entry point, so no surface
  // can open the vouch modal aimed at your own profile.
  const openVouch = useCallback(
    (slug: string) => {
      if (slug === ownSlug) return;
      setOpenSlug(slug);
    },
    [ownSlug],
  );
  const close = useCallback(() => setOpenSlug(null), []);
  const handleLoadFailure = useCallback(() => {
    vouchMemberModal.retryAfterFailure();
    setOpenSlug(null);
  }, []);

  useEffect(() => {
    vouchMemberModal.warmWhenIdle();
  }, []);

  const value = useMemo<VouchStore>(
    () => ({
      vouched,
      hasVouched: (slug) => vouched.includes(slug),
      openVouch,
      removeVouch,
      setVouched,
    }),
    [vouched, openVouch, removeVouch, setVouched],
  );

  return (
    <VouchContext.Provider value={value}>
      {children}
      {openSlug && (
        <ModalLoadBoundary onFailure={handleLoadFailure}>
          <vouchMemberModal.Component
            slug={openSlug}
            onClose={close}
            // The modal performs the real vouch write itself (useVouchMember).
            // onVouched only records it in the optimistic list that drives
            // `hasVouched` + the face-row: it must NOT fire its own POST here, or
            // the endpoint would 409 (the modal already created the row) and the
            // failure would roll this entry back out. Prepend without a network write.
            onVouched={() =>
              setVouched((prev) =>
                prev.includes(openSlug) ? prev : [openSlug, ...prev],
              )
            }
          />
        </ModalLoadBoundary>
      )}
    </VouchContext.Provider>
  );
}
