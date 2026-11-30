import { createContext, useContext } from "react";

/** A theme a surface asks its dialogs to wear. */
export type DialogTheme = "dark";

/**
 * Lets a surface that renders in one theme whatever the app theme is (the
 * always-dark Cinema shell, say) hand that theme to the dialogs opened inside
 * it. Dialogs portal to <body>, out of the surface's `data-theme` subtree, so
 * without this they would open in the app theme. React context still flows
 * through the portal, so <Modal>, <ModalSheet> and <SideSheet> read it and put
 * the same `data-theme` on their dialog element. Undefined everywhere else, so
 * every other dialog keeps the app theme.
 */
export const DialogThemeContext = createContext<DialogTheme | undefined>(
  undefined,
);

export function useDialogTheme(): DialogTheme | undefined {
  return useContext(DialogThemeContext);
}
