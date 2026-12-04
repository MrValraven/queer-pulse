/**
 * The VJ demo modules load on first use, so the demo library and the demo
 * live list stay out of the live chunk. Each demo method calls through the
 * loaded namespace at call time, so a spec's `vi.mock` of either module
 * answers it.
 */
export function loadVjDemoStore() {
  return import("../../demo/vjDemoStore");
}

export function loadVjDemoLive() {
  return import("../../demo/vjDemoLive");
}
