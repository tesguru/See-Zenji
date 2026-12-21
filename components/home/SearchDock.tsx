"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type DockField = "where" | "when" | "guest";

export type DockSummary = { area: string; dates: string; count: number };

type DockValue = {
  /** True when the big search bar is open under the navbar. */
  expanded: boolean;
  /** A field the navbar asked to open. */
  request: DockField | null;
  summary: DockSummary;
  /** True when the page's own search bar has scrolled behind the navbar. */
  anchorHidden: boolean;
  expand: (field?: DockField) => void;
  collapse: () => void;
  clearRequest: () => void;
  setSummary: (summary: DockSummary) => void;
  setAnchorHidden: (hidden: boolean) => void;
};

const SearchDockContext = createContext<DockValue | null>(null);

const EMPTY: DockSummary = { area: "", dates: "", count: 0 };

export function SearchDockProvider({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const [request, setRequest] = useState<DockField | null>(null);
  const [summary, setSummaryState] = useState<DockSummary>(EMPTY);
  const [anchorHidden, setAnchorHiddenState] = useState(false);

  const expand = useCallback((field?: DockField) => {
    setRequest(field ?? null);
    setExpanded(true);
  }, []);

  const collapse = useCallback(() => setExpanded(false), []);

  const clearRequest = useCallback(() => setRequest(null), []);

  const setSummary = useCallback((next: DockSummary) => {
    setSummaryState((current) =>
      current.area === next.area && current.dates === next.dates && current.count === next.count
        ? current
        : next,
    );
  }, []);

  const setAnchorHidden = useCallback((hidden: boolean) => setAnchorHiddenState(hidden), []);

  const value = useMemo(
    () => ({ expanded, request, summary, anchorHidden, expand, collapse, clearRequest, setSummary, setAnchorHidden }),
    [expanded, request, summary, anchorHidden, expand, collapse, clearRequest, setSummary, setAnchorHidden],
  );

  return <SearchDockContext.Provider value={value}>{children}</SearchDockContext.Provider>;
}

/** Null when the page has no search bar to expand. */
export function useSearchDock() {
  return useContext(SearchDockContext);
}
