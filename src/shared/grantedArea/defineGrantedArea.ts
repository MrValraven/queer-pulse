import type {
  GrantedArea,
  GrantedAreaReadBase,
  GrantedAreaSpec,
} from "./grantedArea.types";

/**
 * A granted area is a part of the platform a member needs a grant to use
 * (Studio, Cinema). Each one reads GET /<area>/me once for every caller,
 * shows the teaser on a denial and the access error on a read failure, and
 * keeps a "waiting for access" list the member can join and leave. The spec
 * says what is particular to the area; the hooks in this folder hold the
 * rules every area shares. Define the area once, at module level, so its
 * functions keep one identity for `useSyncExternalStore`.
 */
export function defineGrantedArea<
  Read extends GrantedAreaReadBase,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest,
>(
  spec: GrantedAreaSpec<
    Read,
    View,
    Failure,
    RequestState,
    Variables,
    Answer,
    DemoRequest
  >,
): GrantedArea<
  Read,
  View,
  Failure,
  RequestState,
  Variables,
  Answer,
  DemoRequest
> {
  return Object.freeze({
    keys: Object.freeze({ ...spec.keys }),
    readMe: spec.readMe,
    views: Object.freeze({ ...spec.views }),
    failure: Object.freeze({ ...spec.failure }),
    demo: Object.freeze({ ...spec.demo }),
    request: Object.freeze({ ...spec.request }),
  });
}
