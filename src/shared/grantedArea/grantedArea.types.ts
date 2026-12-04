import type { QueryKey } from "@tanstack/react-query";

/** The two flags every granted area's me read carries. */
export interface GrantedAreaReadBase {
  hasAccess: boolean;
  hasPendingRequest: boolean;
}

/** The area's me query keys. Every key starts with `meAll`, so one
 *  invalidation reaches every member's and both modes' read. */
export interface GrantedAreaKeys {
  meAll: QueryKey;
  me: (demoMode: boolean, userId: string | null) => QueryKey;
}

/** The one me read every caller of an area shares (same key, one fetch). */
export interface GrantedAreaMeSource<Read extends GrantedAreaReadBase> {
  keys: GrantedAreaKeys;
  /** GET /<area>/me, mapped to the read the area's views take. */
  readMe: () => Promise<Read>;
}

/** What the access hook answers with. Every view is a constant the area owns,
 *  so a caller that compares by identity sees the same object each render. */
export interface GrantedAreaViews<Read, View, Failure> {
  pending: View;
  denied: View;
  /** Demo grants everyone and never asks. */
  demo: View;
  granted: (read: Read) => View;
  /** A failed read that says nothing about the grant. */
  readFailed: (failure: Failure) => View;
}

/** How the area reads a failed me read. Each area keeps its own answer, so a
 *  status can be a denial in one area and a read failure in another. */
export interface GrantedAreaFailureClassifier<Failure> {
  of: (error: unknown) => Failure;
  /** Held before any failure settled. */
  initial: Failure;
  /** True when the answer means "no grant here", which shows the
   *  teaser. */
  isDenial: (failure: Failure) => boolean;
}

/** Demo only. The feature's demo switch and demo request store stay the
 *  owners; the area only calls them. */
export interface GrantedAreaDemo<DemoRequest, Variables, Answer> {
  /** `?<area>Access=off` reports no grant until `?<area>Access=on`. */
  isAccessOff: () => boolean;
  subscribe: (listener: () => void) => () => void;
  /** A stable snapshot for `useSyncExternalStore`. */
  readRequest: () => DemoRequest;
  /** Puts the demo member on the list. */
  saveRequest: (variables: Variables) => void;
  /** Takes the demo member off the list. */
  clearRequest: () => void;
  /** What the demo answers a request with. */
  answer: (variables: Variables) => Answer;
}

/** The member's own place on the area's "waiting for access" list. */
export interface GrantedAreaRequest<
  Read,
  RequestState,
  DemoRequest,
  Variables,
  Answer,
> {
  create: (variables: Variables) => Promise<Answer>;
  /** The server answers 204 whether or not a request exists. */
  cancel: () => Promise<void>;
  errorCodeOf: (error: unknown) => string | null;
  /** 409: the member is already on the list; the me read is read again. */
  existsCode: string;
  /** 409: the member already holds a grant; every access read is read
   *  again. */
  alreadyGrantedCode: string;
  /** Written into the cached me read after a live request lands. */
  patchOnRequest: (answer: Answer) => Partial<Read>;
  /** Written into the cached me read after a live cancel lands. */
  patchOnCancel: Partial<Read>;
  /** Before the me read answered. */
  unknownState: RequestState;
  /** Demo with access on: no request. */
  noneState: RequestState;
  stateOf: (read: Read) => RequestState;
  stateOfDemo: (snapshot: DemoRequest) => RequestState;
}

export interface GrantedAreaSpec<
  Read extends GrantedAreaReadBase,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest,
> extends GrantedAreaMeSource<Read> {
  views: GrantedAreaViews<Read, View, Failure>;
  failure: GrantedAreaFailureClassifier<Failure>;
  demo: GrantedAreaDemo<DemoRequest, Variables, Answer>;
  request: GrantedAreaRequest<
    Read,
    RequestState,
    DemoRequest,
    Variables,
    Answer
  >;
}

/** A defined area: the spec, frozen. */
export type GrantedArea<
  Read extends GrantedAreaReadBase,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest,
> = Readonly<
  GrantedAreaSpec<
    Read,
    View,
    Failure,
    RequestState,
    Variables,
    Answer,
    DemoRequest
  >
>;
