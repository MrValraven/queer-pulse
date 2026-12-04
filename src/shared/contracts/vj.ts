/**
 * VJ (`vj`) wire contract, the frontend entry: importers keep
 * `from "shared/contracts/vj"`. Everything comes from the files under
 * `generated/vj/`, which the backend writes with `pnpm run contracts:emit`
 * (edit the backend source, then rerun it), plus the hand-kept frontend names
 * in `vj.client.ts`.
 */

export * from "./generated/vj/vj.contract";
export * from "./generated/vj/vj-refusals.contract";
export * from "./generated/vj/vj-rest.contract";
export * from "./generated/vj/vj-frame-map.contract";
export * from "./vj.client";
