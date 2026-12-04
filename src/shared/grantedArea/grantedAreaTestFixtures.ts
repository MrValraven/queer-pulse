import { ApiError } from "../api/client";
import {
  createDemoRequestStore,
  type DemoRequestStore,
} from "./createDemoRequestStore";
import { defineGrantedArea } from "./defineGrantedArea";
import type { GrantedArea } from "./grantedArea.types";

// A small granted area for the shared hook tests, typed against the real
// interfaces. The test passes in the ports it drives (the me read, the demo
// switch, the request calls) and which answered statuses mean a denial.

export interface FakeRead {
  hasAccess: boolean;
  hasPendingRequest: boolean;
  label: string;
}

export interface FakeView {
  kind: "pending" | "denied" | "demo" | "granted" | "readFailed";
  detail: string | null;
}

/** The status the server answered with, or 0 when no answer came back. */
export type FakeFailure = number;

export interface FakeRequestState {
  isKnown: boolean;
  hasPendingRequest: boolean;
  note: string | null;
}

export interface FakeVariables {
  note: string;
}

export interface FakeAnswer {
  hasPendingRequest: true;
  note: string;
}

export interface FakeDemoRequest {
  hasPendingRequest: boolean;
  note: string | null;
}

export type FakeArea = GrantedArea<
  FakeRead,
  FakeView,
  FakeFailure,
  FakeRequestState,
  FakeVariables,
  FakeAnswer,
  FakeDemoRequest
>;

export interface FakeAreaPorts {
  name: string;
  denialStatuses: ReadonlySet<number>;
  readMe: () => Promise<FakeRead>;
  isAccessOff: () => boolean;
  create: (variables: FakeVariables) => Promise<FakeAnswer>;
  cancel: () => Promise<void>;
}

export const FAKE_PENDING: FakeView = { kind: "pending", detail: null };
export const FAKE_DENIED: FakeView = { kind: "denied", detail: null };
export const FAKE_DEMO: FakeView = { kind: "demo", detail: null };

export const FAKE_EXISTS_CODE = "fake_access_request_exists";
export const FAKE_ALREADY_GRANTED_CODE = "fake_access_already_granted";

const REQUEST_UNKNOWN: FakeRequestState = {
  isKnown: false,
  hasPendingRequest: false,
  note: null,
};
const REQUEST_NONE: FakeRequestState = { ...REQUEST_UNKNOWN, isKnown: true };
const NO_DEMO_REQUEST: FakeDemoRequest = {
  hasPendingRequest: false,
  note: null,
};

function statusOf(error: unknown): FakeFailure {
  return error instanceof ApiError ? error.status : 0;
}

function codeOf(error: unknown): string | null {
  if (!(error instanceof ApiError)) return null;
  const body: unknown = error.data;
  if (typeof body !== "object" || body === null || !("code" in body)) {
    return null;
  }
  return typeof body.code === "string" ? body.code : null;
}

export function fakeMeKey(
  name: string,
  demoMode: boolean,
  userId: string | null,
) {
  return ["fake", name, "me", demoMode, userId] as const;
}

export function makeFakeArea(ports: FakeAreaPorts): {
  area: FakeArea;
  demoStore: DemoRequestStore<FakeDemoRequest>;
} {
  const demoStore = createDemoRequestStore<FakeDemoRequest>(NO_DEMO_REQUEST);
  const area = defineGrantedArea<
    FakeRead,
    FakeView,
    FakeFailure,
    FakeRequestState,
    FakeVariables,
    FakeAnswer,
    FakeDemoRequest
  >({
    keys: {
      meAll: ["fake", ports.name, "me"],
      me: (demoMode, userId) => fakeMeKey(ports.name, demoMode, userId),
    },
    readMe: () => ports.readMe(),
    views: {
      pending: FAKE_PENDING,
      denied: FAKE_DENIED,
      demo: FAKE_DEMO,
      granted: (read) =>
        read.hasAccess ? { kind: "granted", detail: read.label } : FAKE_DENIED,
      readFailed: (status) => ({ kind: "readFailed", detail: String(status) }),
    },
    failure: {
      of: statusOf,
      initial: 0,
      isDenial: (status) => ports.denialStatuses.has(status),
    },
    demo: {
      isAccessOff: () => ports.isAccessOff(),
      subscribe: (listener) => demoStore.subscribe(listener),
      readRequest: () => demoStore.read(),
      saveRequest: ({ note }) =>
        demoStore.set({ hasPendingRequest: true, note }),
      clearRequest: () => demoStore.set(NO_DEMO_REQUEST),
      answer: ({ note }) => ({ hasPendingRequest: true, note: `demo ${note}` }),
    },
    request: {
      create: (variables) => ports.create(variables),
      cancel: () => ports.cancel(),
      errorCodeOf: codeOf,
      existsCode: FAKE_EXISTS_CODE,
      alreadyGrantedCode: FAKE_ALREADY_GRANTED_CODE,
      patchOnRequest: () => ({ hasPendingRequest: true }),
      patchOnCancel: { hasPendingRequest: false },
      unknownState: REQUEST_UNKNOWN,
      noneState: REQUEST_NONE,
      stateOf: (read) => ({
        isKnown: true,
        hasPendingRequest: read.hasPendingRequest,
        note: null,
      }),
      stateOfDemo: (snapshot) => ({ isKnown: true, ...snapshot }),
    },
  });
  return { area, demoStore };
}
