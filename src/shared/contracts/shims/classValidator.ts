/**
 * Frontend stand-in for the `class-validator` names the generated backend
 * rule files import (see `CONTRACT_EMIT.shims` in queerpulse-backend
 * `src/contract-emit/contract-emit.manifest.ts`). Hand written; the emit only
 * rewrites the import path to this file.
 *
 * `isUUID` answers what class-validator 0.14 answers with no version
 * argument: validator 13.15's `all` pattern, so uuid versions 1 to 8 with an
 * RFC variant, the nil uuid and the max uuid, in any letter case.
 */

const ANY_VERSION_UUID_PATTERN =
  /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;

/** Whether a value is text in the shape of a uuid, as class-validator's
 *  `isUUID(value)` reads it. */
export function isUUID(value: unknown): boolean {
  return typeof value === "string" && ANY_VERSION_UUID_PATTERN.test(value);
}
