import { ApiError } from "../../shared/api/client";
import { reasonFor } from "../../shared/api/errorMessage";
import type { TranslateOptions } from "../../shared/i18n/types";

/** The catalog key (and its values) for the to-dos row's failure line. */
export interface TodosErrorCopy {
  key: string;
  values?: TranslateOptions;
}

/**
 * Names why the moderator to-dos did not load, most specific first: the
 * device is offline, the server gave a reason worth showing, the session
 * ended, the server failed, the server answered with another status, or the
 * request never reached it.
 */
export function todosErrorCopy(
  error: unknown,
  isOnline: boolean,
): TodosErrorCopy {
  if (!isOnline) return { key: "communities:hub.todos.error.offline" };
  const reason = reasonFor(error);
  if (reason) {
    return {
      key: "communities:hub.todos.error.reason",
      values: { reason: reason.replace(/\.$/, "") },
    };
  }
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return { key: "communities:hub.todos.error.session" };
    }
    if (error.status >= 500) {
      return { key: "communities:hub.todos.error.server" };
    }
    return {
      key: "communities:hub.todos.error.status",
      values: { status: error.status },
    };
  }
  return { key: "communities:hub.todos.error.network" };
}
