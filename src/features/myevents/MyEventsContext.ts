import { createContext, useContext } from "react";
import type { ReasonCode } from "../safety/reportReasons";
import type { AcceptInviteDetailsDto } from "../gatherings/api/events.api";
import type {
  AcceptConfirmState,
  AcceptInviteCallbacks,
} from "./useMyEventsInviteAnswers";
import type {
  MyEvent,
  Pill,
  CalView,
  SortBy,
  Density,
  MobileView,
  FilterKey,
} from "./myEvents.types";

export interface MoreMenuState {
  open: boolean;
  eventId: string | null;
  /** The "More" trigger the menu is anchored to; re-measured on scroll. */
  anchor: HTMLElement | null;
  /** What the card handed over for the phone sheet, where the card drops
   *  its Day-of details, Your details and Can't make it tools. */
  extras?: MoreMenuExtras;
}

export interface MoreMenuExtras {
  /** The card's day-of panel, which the sheet offers to show or hide. */
  dayOf?: { isShown: boolean; onToggle: () => void };
  /** Whether the card shows Your details and Can't make it (an upcoming
   *  going RSVP), so the sheet offers them too. */
  hasRsvpTools?: boolean;
}

export interface MyEventsValue {
  // data
  events: MyEvent[];
  /** Events each bucket pill would list with the search and chips applied.
   *  Undefined until the whole list has loaded, which draws no number. */
  pillCounts: Record<Pill, number> | undefined;
  /** Events each filter chip would list, with its own group lifted. */
  filterCounts: Record<FilterKey, number> | undefined;
  byId: (id: string) => MyEvent | undefined;
  /** True once the live fetch has failed — agenda shows an error/retry state
   *  instead of a false "no events". */
  hasError: boolean;
  /** Re-run the live fetch (bound to the agenda's retry button). */
  retry: () => void;

  // primary view
  pill: Pill;
  selectedDate: string | null;
  loading: boolean;
  setPill: (p: Pill) => void;
  selectDay: (ds: string) => void;
  clearDay: () => void;
  loadMorePast: () => void;
  pastShown: number;

  // calendar
  viewY: number;
  viewM: number;
  weekStart: Date;
  calView: CalView;
  shiftMonth: (dir: number) => void;
  goToday: () => void;
  setCalView: (v: CalView) => void;
  jumpMonth: (m: number) => void;

  // toolbar
  searchTerm: string;
  activeFilters: Record<FilterKey, boolean>;
  sortBy: SortBy;
  density: Density;
  mobileView: MobileView;
  setSearch: (v: string) => void;
  toggleFilter: (k: FilterKey) => void;
  clearSecondary: () => void;
  setSort: (v: SortBy) => void;
  toggleDensity: () => void;
  setMobileView: (v: MobileView) => void;
  hasSecondary: boolean;

  // select + bulk
  selectMode: boolean;
  selected: Record<string, boolean>;
  selectedCount: number;
  toggleSelectMode: () => void;
  toggleSelect: (id: string) => void;
  closeBulk: () => void;
  bulkAddCal: () => void;
  bulkExport: () => void;
  bulkCancel: () => void;

  // rsvp / lifecycle actions
  setMaybe: (id: string) => void;
  setGoing: (id: string) => void;
  rsvpSaved: (id: string) => void;
  acceptInvite: (
    id: string,
    details: AcceptInviteDetailsDto,
    callbacks: AcceptInviteCallbacks,
  ) => void;
  declineInvite: (id: string) => void;
  cantGo: (id: string) => void;
  leaveWaitlist: (id: string) => void;
  softRemove: (id: string, msg: string) => void;
  removingId: string | null;

  // modals
  confirm: AcceptConfirmState;
  closeConfirm: () => void;
  details: { open: boolean; eventId: string | null };
  openDetails: (id: string) => void;
  closeDetails: () => void;
  acceptDetails: { open: boolean; inviteId: string | null };
  openAcceptDetails: (id: string) => void;
  closeAcceptDetails: () => void;
  ticket: { open: boolean; eventId: string | null };
  openTicket: (id: string) => void;
  closeTicket: () => void;
  scope: { open: boolean; eventId: string | null; title: string };
  closeScope: () => void;
  scopeChoice: (which: "one" | "all") => void;

  // more menu
  moreMenu: MoreMenuState;
  openMore: (
    eventId: string,
    anchor: HTMLElement,
    extras?: MoreMenuExtras,
  ) => void;
  closeMore: () => void;

  // safety flows
  report: { open: boolean; eventId: string | null };
  openReport: (id: string) => void;
  closeReport: () => void;
  submitReport: (reasonCode: ReasonCode, detail: string) => void;
  block: { open: boolean; eventId: string | null; host: string };
  openBlock: (id: string) => void;
  closeBlock: () => void;
  confirmBlock: () => void;

  // misc
  toast: (msg: string, type?: "success" | "info" | "error") => void;
}

export const MyEventsContext = createContext<MyEventsValue | null>(null);

export function useMyEvents(): MyEventsValue {
  const ctx = useContext(MyEventsContext);
  if (!ctx) throw new Error("useMyEvents must be used within MyEventsProvider");
  return ctx;
}
