import { afterEach, describe, expect, it, vi } from "vitest";
import { LOGOUT_PENDING_KEY } from "../../shared/api/pendingLogout";
import {
  AUTH_CHANNEL_NAME,
  announceSignedOut,
  resetCrossTabSignOutForTests,
  subscribeToCrossTabSignOut,
} from "./crossTabSignOut";

/** An in-memory BroadcastChannel: a message reaches every OTHER open
 *  instance with the same name, never the sender. */
class FakeBroadcastChannel {
  static openChannels: FakeBroadcastChannel[] = [];
  onmessage: ((event: MessageEvent) => void) | null = null;
  readonly name: string;

  constructor(name: string) {
    this.name = name;
    FakeBroadcastChannel.openChannels.push(this);
  }

  postMessage(data: unknown): void {
    for (const channel of FakeBroadcastChannel.openChannels) {
      if (channel !== this && channel.name === this.name) {
        channel.onmessage?.({ data } as MessageEvent);
      }
    }
  }

  close(): void {
    FakeBroadcastChannel.openChannels =
      FakeBroadcastChannel.openChannels.filter((channel) => channel !== this);
  }
}

afterEach(() => {
  resetCrossTabSignOutForTests();
  FakeBroadcastChannel.openChannels = [];
  vi.unstubAllGlobals();
});

describe("cross-tab sign-out", () => {
  it("runs the listener when another tab announces a sign-out", () => {
    vi.stubGlobal("BroadcastChannel", FakeBroadcastChannel);
    const listener = vi.fn();
    subscribeToCrossTabSignOut(listener);
    const otherTab = new FakeBroadcastChannel(AUTH_CHANNEL_NAME);

    otherTab.postMessage({ type: "signed-out" });

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("ignores any other message on the channel", () => {
    vi.stubGlobal("BroadcastChannel", FakeBroadcastChannel);
    const listener = vi.fn();
    subscribeToCrossTabSignOut(listener);
    const otherTab = new FakeBroadcastChannel(AUTH_CHANNEL_NAME);

    otherTab.postMessage({ type: "something-else" });
    otherTab.postMessage("signed-out");

    expect(listener).not.toHaveBeenCalled();
  });

  it("posts the sign-out to the other tabs and never to itself", () => {
    vi.stubGlobal("BroadcastChannel", FakeBroadcastChannel);
    const ownListener = vi.fn();
    subscribeToCrossTabSignOut(ownListener);
    const otherTab = new FakeBroadcastChannel(AUTH_CHANNEL_NAME);
    const otherTabMessages: unknown[] = [];
    otherTab.onmessage = (event) => otherTabMessages.push(event.data);

    announceSignedOut();

    expect(otherTabMessages).toEqual([{ type: "signed-out" }]);
    expect(ownListener).not.toHaveBeenCalled();
  });

  it("stops running the listener once unsubscribed", () => {
    vi.stubGlobal("BroadcastChannel", FakeBroadcastChannel);
    const listener = vi.fn();
    const unsubscribe = subscribeToCrossTabSignOut(listener);
    const otherTab = new FakeBroadcastChannel(AUTH_CHANNEL_NAME);

    unsubscribe();
    otherTab.postMessage({ type: "signed-out" });

    expect(listener).not.toHaveBeenCalled();
  });

  it("falls back to the pending-logout storage event without BroadcastChannel", () => {
    vi.stubGlobal("BroadcastChannel", undefined);
    const listener = vi.fn();
    const unsubscribe = subscribeToCrossTabSignOut(listener);

    window.dispatchEvent(
      new StorageEvent("storage", { key: LOGOUT_PENDING_KEY, newValue: "1" }),
    );
    window.dispatchEvent(
      new StorageEvent("storage", { key: LOGOUT_PENDING_KEY, newValue: null }),
    );
    window.dispatchEvent(
      new StorageEvent("storage", { key: "qp.other", newValue: "1" }),
    );

    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    window.dispatchEvent(
      new StorageEvent("storage", { key: LOGOUT_PENDING_KEY, newValue: "2" }),
    );
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
