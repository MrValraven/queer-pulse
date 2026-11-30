import { useEffect, type RefObject } from "react";

/** The few pixels of slack before an edge counts as "more tabs this way",
 *  so subpixel scroll positions never leave a faint fade on a flush edge. */
const EDGE_SLACK_PX = 2;

/**
 * Marks the hub tab strip with `data-more-start` / `data-more-end` while tabs
 * are hidden past either edge, so CSS can fade that edge and say "this
 * scrolls". Watches the strip's scroll, its size and the tab list's size
 * (counts load in after the first paint and widen the tabs).
 */
export function useTabStripEdgeFade(stripRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const strip = stripRef.current;
    const tabList = strip?.querySelector<HTMLElement>('[role="tablist"]');
    if (!strip || !tabList) return;

    function updateEdges() {
      if (!strip || !tabList) return;
      const hiddenAtStart = tabList.scrollLeft > EDGE_SLACK_PX;
      const hiddenAtEnd =
        tabList.scrollWidth - tabList.clientWidth - tabList.scrollLeft >
        EDGE_SLACK_PX;
      strip.toggleAttribute("data-more-start", hiddenAtStart);
      strip.toggleAttribute("data-more-end", hiddenAtEnd);
    }

    updateEdges();
    tabList.addEventListener("scroll", updateEdges, { passive: true });
    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(tabList);
    for (const tab of tabList.children) resizeObserver.observe(tab);
    return () => {
      tabList.removeEventListener("scroll", updateEdges);
      resizeObserver.disconnect();
    };
  }, [stripRef]);
}
