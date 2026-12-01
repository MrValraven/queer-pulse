import type { ReactNode } from "react";
import { AnimatePresence, m, useIsPresent } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import styles from "./LandingPortraitEditor.module.css";

const FOLD_EASE = [0.22, 0.68, 0.16, 1] as const;
const FOLD_SECONDS = 0.2;

function ToolbarFoldPanel({ children }: { children: ReactNode }) {
  const { reducedMotion } = useMotionPrefs();
  const isPresent = useIsPresent();
  const duration = reducedMotion ? 0 : FOLD_SECONDS;
  return (
    <m.span
      className={styles.toolFold}
      inert={!isPresent}
      initial={{ width: 0, opacity: 0, overflow: "hidden" }}
      // Overflow opens once the width has landed, so a focus ring shows whole.
      animate={{ width: "auto", opacity: 1, overflow: "visible" }}
      exit={{
        width: 0,
        opacity: 0,
        overflow: "hidden",
        transition: { duration, ease: FOLD_EASE, overflow: { duration: 0 } },
      }}
      transition={{
        duration,
        ease: FOLD_EASE,
        overflow: { duration: 0, delay: duration },
      }}
    >
      {children}
    </m.span>
  );
}

/**
 * A photo tool that comes and goes with the slot's state (Reset framing once
 * the photo is framed, Use profile photo once a homepage photo is set): it
 * folds in and out sideways, so the bar never snaps. While it folds away it
 * is inert, so the leaving button takes no click or focus.
 */
export function ToolbarFold({
  isShown,
  children,
}: {
  isShown: boolean;
  children: ReactNode;
}) {
  return (
    <AnimatePresence initial={false}>
      {isShown && <ToolbarFoldPanel key="tool">{children}</ToolbarFoldPanel>}
    </AnimatePresence>
  );
}
