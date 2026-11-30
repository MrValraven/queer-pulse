import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { CinemaBrowseSort } from "../../api/cinema.types";
import {
  normalizeBrowseQuery,
  type CinemaBrowseQuery,
} from "../../api/cinemaBrowseQuery";
import {
  clearBrowseFilters,
  parseBrowseSearchParams,
  removeBrowseValue,
  serializeBrowseSearchParams,
  toggleBrowseValue,
  type BrowseListField,
} from "./browseUrlState";

const SEARCH_DEBOUNCE_MS = 300;

export interface BrowseUrlState {
  /** The query the address bar holds; the one to fetch with. */
  query: CinemaBrowseQuery;
  /** What the search input shows; moves on every keystroke, ahead of `query.q`. */
  searchText: string;
  setSort: (sort: CinemaBrowseSort) => void;
  setSearch: (text: string) => void;
  toggle: (field: BrowseListField, value: string) => void;
  remove: (field: BrowseListField | "q", value: string) => void;
  clear: () => void;
}

/**
 * The browse page's filters live in the address bar so a link or a reload
 * keeps them. Every write replaces the history entry. Typing in the search box
 * updates the input at once and the address bar 300 ms after the last key.
 */
export function useBrowseUrlState(): BrowseUrlState {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsText = searchParams.toString();
  const query = useMemo(
    () => parseBrowseSearchParams(new URLSearchParams(searchParamsText)),
    [searchParamsText],
  );
  const queryRef = useRef(query);
  useEffect(() => {
    queryRef.current = query;
  }, [query]);

  const [searchText, setSearchText] = useState(query.q);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPendingSearch = useCallback(() => {
    if (debounceTimerRef.current === null) return;
    clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = null;
  }, []);

  useEffect(() => cancelPendingSearch, [cancelPendingSearch]);

  // A chip, a clear or the back button changed the address bar: show it in the
  // input, unless the input already reads the same once normalized.
  useEffect(() => {
    if (debounceTimerRef.current !== null) return;
    setSearchText((typedText) =>
      normalizeBrowseQuery({ ...queryRef.current, q: typedText }).q === query.q
        ? typedText
        : query.q,
    );
  }, [query.q]);

  const write = useCallback(
    (next: CinemaBrowseQuery) => {
      setSearchParams(serializeBrowseSearchParams(next), { replace: true });
    },
    [setSearchParams],
  );

  const setSort = useCallback(
    (sort: CinemaBrowseSort) => write({ ...queryRef.current, sort }),
    [write],
  );

  const setSearch = useCallback(
    (text: string) => {
      setSearchText(text);
      cancelPendingSearch();
      debounceTimerRef.current = setTimeout(() => {
        debounceTimerRef.current = null;
        write({ ...queryRef.current, q: text });
      }, SEARCH_DEBOUNCE_MS);
    },
    [cancelPendingSearch, write],
  );

  const toggle = useCallback(
    (field: BrowseListField, value: string) =>
      write(toggleBrowseValue(queryRef.current, field, value)),
    [write],
  );

  const remove = useCallback(
    (field: BrowseListField | "q", value: string) => {
      if (field === "q") {
        cancelPendingSearch();
        setSearchText("");
      }
      write(removeBrowseValue(queryRef.current, field, value));
    },
    [cancelPendingSearch, write],
  );

  const clear = useCallback(() => {
    cancelPendingSearch();
    setSearchText("");
    write(clearBrowseFilters(queryRef.current));
  }, [cancelPendingSearch, write]);

  return { query, searchText, setSort, setSearch, toggle, remove, clear };
}
