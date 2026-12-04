import { describe, expect, it, vi } from "vitest";
import { createDemoRequestStore } from "./createDemoRequestStore";

interface FakeRequest {
  hasPendingRequest: boolean;
}

const NO_REQUEST: FakeRequest = { hasPendingRequest: false };
const PENDING_REQUEST: FakeRequest = { hasPendingRequest: true };

describe("createDemoRequestStore", () => {
  it("starts on the no-request snapshot", () => {
    const store = createDemoRequestStore(NO_REQUEST);
    expect(store.read()).toBe(NO_REQUEST);
  });

  it("keeps one snapshot object until the request changes", () => {
    const store = createDemoRequestStore(NO_REQUEST);
    expect(store.read()).toBe(store.read());
    store.set(PENDING_REQUEST);
    expect(store.read()).toBe(PENDING_REQUEST);
    expect(store.read()).toBe(store.read());
  });

  it("tells every listener on a change until it unsubscribes", () => {
    const store = createDemoRequestStore(NO_REQUEST);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);
    store.set(PENDING_REQUEST);
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    store.set(NO_REQUEST);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("resets to the no-request snapshot with no listeners left", () => {
    const store = createDemoRequestStore(NO_REQUEST);
    const listener = vi.fn();
    store.subscribe(listener);
    store.set(PENDING_REQUEST);
    store.resetForTests();
    expect(store.read()).toBe(NO_REQUEST);
    store.set(PENDING_REQUEST);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("keeps each store's request apart", () => {
    const first = createDemoRequestStore(NO_REQUEST);
    const second = createDemoRequestStore(NO_REQUEST);
    first.set(PENDING_REQUEST);
    expect(second.read()).toBe(NO_REQUEST);
  });
});
