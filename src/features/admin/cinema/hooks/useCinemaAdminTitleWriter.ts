import { useQueryClient } from "@tanstack/react-query";
import type { AdminCinemaTitle } from "../../../cinema/api/cinema.types";
import { useCinemaAdminPartsWorkspace } from "../source/useCinemaAdminPartsWorkspace";

/**
 * Writes a film the server just answered into the editor's cache and marks
 * every list page stale, so the Films tab, the editor and the collections
 * picker agree. Shared by every film write in the console and by the
 * moderation report panel's takedown. It reads only the keys, through the
 * narrow seam, so the report panel's chunk stays free of the console
 * adapters.
 */
export function useCinemaAdminTitleWriter(): {
  keepTitle: (title: AdminCinemaTitle) => void;
} {
  const { keys } = useCinemaAdminPartsWorkspace();
  const queryClient = useQueryClient();
  const keepTitle = (title: AdminCinemaTitle) => {
    queryClient.setQueryData(keys.title(title.id), title);
    void queryClient.invalidateQueries({
      queryKey: keys.titlesAll(),
    });
  };
  return { keepTitle };
}
