import { useEffect, type RefObject } from "react";

/** Paints the document canvas in the shell root's own background while the
 *  shell is mounted. The shell box covers the page, but the canvas still
 *  shows past it (the iOS overscroll bounce, the bottom safe area, the space
 *  under a short page) and in light mode that canvas is the app's cream. The
 *  colour is read from the root, so CinemaShell's plum and the watch shell's
 *  theatre black each carry over with no colour written here; the previous
 *  inline values come back on unmount. */
export function useCinemaCanvas(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const canvasColor = getComputedStyle(root).backgroundColor;
    const { documentElement: html, body } = document;
    const previousHtml = html.style.backgroundColor;
    const previousBody = body.style.backgroundColor;
    html.style.backgroundColor = canvasColor;
    body.style.backgroundColor = canvasColor;
    return () => {
      html.style.backgroundColor = previousHtml;
      body.style.backgroundColor = previousBody;
    };
  }, [rootRef]);
}
