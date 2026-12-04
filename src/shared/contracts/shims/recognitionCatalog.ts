/**
 * Frontend stand-in for the badge unions that the generated quiz win badges
 * contract imports from `src/recognition/recognition.catalog` (see
 * `CONTRACT_EMIT.shims` in queerpulse-backend
 * `src/contract-emit/contract-emit.manifest.ts`). Hand written; the emit only
 * rewrites the import path to this file.
 *
 * The values equal the backend's `BadgeRarity` and `BadgeTint`, and the
 * `BadgeRarity` and `BadgeTint` types of `features/members`. They are spelled
 * out here because `shared` code never imports from a feature.
 */

export type BadgeRarity = "common" | "rare" | "legendary";
export type BadgeTint = "jade" | "accent" | "plum";
