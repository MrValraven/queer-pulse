/**
 * Frontend stand-in for the backend `MemberRef` that the generated quiz win
 * badges contract imports from `src/common/member-ref` (see
 * `CONTRACT_EMIT.shims` in queerpulse-backend
 * `src/contract-emit/contract-emit.manifest.ts`). Hand written; the emit only
 * rewrites the import path to this file.
 *
 * The frontend's `MemberRefDTO` is the same ref with two looser fields: the
 * backend sends `pronouns` (string or null) on every ref and `avatarUrl` is
 * always present there, while the frontend type leaves `pronouns` out and
 * marks `avatarUrl` optional. The alias keeps the looser shape, so every
 * consumer that builds or reads a member ref keeps compiling.
 */
import type { MemberRefDTO } from "../../api/refs";

export type MemberRef = MemberRefDTO;
