import { useId } from "react";
import { Link } from "react-router-dom";
import { FiShield } from "react-icons/fi";
import { communityHref } from "../../app/routeMap";
import { Button, Collapse, SkeletonBlock } from "../../shared/components/ui";
import { useOnlineStatus } from "../../shared/hooks";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { CommunityKindTag } from "./CommunityKindTag";
import { todosErrorCopy } from "./todosErrorCopy";
import type { CommunitiesHomeData, HomeTodo } from "./useCommunitiesHomeData";
import styles from "./CommunitiesTodosRow.module.css";

/** The mod console pane each count opens, addressed the way every other link
 *  into mod tools addresses one (`?tab=modtools&mod=<pane>`, see
 *  `modToolsNav.data.ts`). Both panes render for an owner, co-owner or
 *  moderator in live mode as well as demo. */
const todoTarget = (todo: HomeTodo, pane: "requests" | "reports") =>
  `${communityHref(todo)}?tab=modtools&mod=${pane}`;

type TodosRowState = "hidden" | "loading" | "error" | "ready";

/** Which face the row shows. A moderator is the one viewer for whom an
 *  ABSENT row is a lie (it reads as "nothing is waiting on you", which an
 *  in-flight or failed digest cannot know), so live mode gives them a
 *  skeleton and an error line. A viewer who staffs nothing gets no row in
 *  any state, and a row with every queue clear folds away. */
function rowState(homeData: CommunitiesHomeData): TodosRowState {
  const { live, demo } = homeData;
  if (!live) return demo.todos.length > 0 ? "ready" : "hidden";
  if (!live.isModeratorSomewhere) return "hidden";
  if (live.isLoading) return "loading";
  if (live.isError) return "error";
  return live.todos.length > 0 ? "ready" : "hidden";
}

/**
 * "Needs your attention" in the "Your communities" band: one compact row,
 * the label then a pill per community you staff with somebody waiting. The
 * name inside the pill opens the community and each count opens the mod
 * console pane that clears it, because a pending request (a person at the
 * door) and an open report (a moderation decision) are different jobs.
 *
 * The visible count stays short ("3 requests") and its accessible name says
 * which community it belongs to, since a screen reader moving from link to
 * link gets no pill context from position.
 */
export function CommunitiesTodosRow({
  homeData,
}: {
  homeData: CommunitiesHomeData;
}) {
  const { t } = useTranslation();
  const labelId = useId();
  const state = rowState(homeData);
  const todos = homeData.live ? homeData.live.todos : homeData.demo.todos;

  return (
    <Collapse isOpen={state !== "hidden"}>
      <div
        className={styles.row}
        aria-busy={state === "loading" ? true : undefined}
      >
        <span id={labelId} className={styles.label}>
          <FiShield aria-hidden />
          {t("communities:hub.todos.label")}
        </span>
        {state === "loading" ? (
          <ul className={styles.pills} aria-hidden>
            <li className={styles.pill}>
              <SkeletonBlock className={styles.pillSkeleton} />
            </li>
          </ul>
        ) : state === "error" && homeData.live ? (
          <TodosErrorLine
            error={homeData.live.error}
            onRetry={homeData.live.refetch}
          />
        ) : (
          <TodoPills todos={todos} labelId={labelId} />
        )}
      </div>
    </Collapse>
  );
}

function TodoPills({ todos, labelId }: { todos: HomeTodo[]; labelId: string }) {
  const { t } = useTranslation();
  return (
    <ul
      className={[styles.pills, todos.length > 2 && styles.pillsTwoRows]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={labelId}
    >
      {todos.map((todo) => (
        <li key={todo.slug} className={styles.pill}>
          <Link
            to={communityHref(todo)}
            className={styles.pillName}
            title={todo.name}
          >
            {todo.name}
          </Link>
          <CommunityKindTag kind={todo.kind} />
          {todo.requests > 0 && (
            <Link
              to={todoTarget(todo, "requests")}
              className={styles.pillCount}
              aria-label={t("communities:hub.todos.requestsIn", {
                count: todo.requests,
                name: todo.name,
              })}
            >
              {t("communities:hub.todos.requests", { count: todo.requests })}
            </Link>
          )}
          {todo.reports > 0 && (
            <Link
              to={todoTarget(todo, "reports")}
              className={[styles.pillCount, styles.pillCountFlag].join(" ")}
              aria-label={t("communities:hub.todos.reportsIn", {
                count: todo.reports,
                name: todo.name,
              })}
            >
              {t("communities:hub.todos.reports", { count: todo.reports })}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The live row's failure: one line naming why the to-dos did not load,
 *  and a retry. The pulse below carries the same outage with its own retry;
 *  a moderator told nothing is waiting when the request never landed is
 *  the reason this line exists. */
function TodosErrorLine({
  error,
  onRetry,
}: {
  error: unknown;
  onRetry: () => void;
}) {
  const { t } = useTranslation();
  const isOnline = useOnlineStatus();
  const copy = todosErrorCopy(error, isOnline);
  return (
    <span className={styles.error}>
      <span role="status">{t(copy.key, copy.values)}</span>
      <Button variant="quiet" size="sm" onClick={onRetry}>
        {t("shared:loadError.retryCta")}
      </Button>
    </span>
  );
}
