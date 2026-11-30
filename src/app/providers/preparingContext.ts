import { createContext, useContext } from "react";

/**
 * The post-sign-in loader's on/off switch. `AuthProvider` owns the state and
 * provides it through its own context, so ending the loader re-renders only
 * the components that read it. Every `useAuth()` consumer stays put.
 */
export interface PreparingContextValue {
  /** True while the post-sign-in loader (`RoomLoader`) should be shown. */
  preparing: boolean;
  /** Called by the loader once its sequence completes, to dismiss it. */
  endPreparing: () => void;
}

export const PreparingContext = createContext<PreparingContextValue | null>(
  null,
);

export function usePreparing(): PreparingContextValue {
  const context = useContext(PreparingContext);
  if (!context)
    throw new Error("usePreparing must be used within an AuthProvider");
  return context;
}
