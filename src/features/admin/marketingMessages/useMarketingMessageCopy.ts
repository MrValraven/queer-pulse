import { useCallback, useState } from "react";
import { useClipboard } from "../../../shared/hooks";

/**
 * Copies one stored text exactly as saved: the string goes to
 * `navigator.clipboard.writeText` (through the shared `useClipboard`) with no
 * trimming, reflowing or quote changes, so line breaks, curly apostrophes and
 * emoji arrive intact. `isCopied` flips back after two seconds;
 * `hasCopyFailed` stays up until the next attempt or a tab switch, so the card can name why
 * nothing was copied.
 */
export function useMarketingMessageCopy() {
  const { copy, copied: isCopied } = useClipboard(2000);
  const [hasCopyFailed, setHasCopyFailed] = useState(false);

  const copyText = useCallback(
    async (storedText: string): Promise<void> => {
      setHasCopyFailed(false);
      const didCopy = await copy(storedText);
      if (!didCopy) setHasCopyFailed(true);
    },
    [copy],
  );

  /** Drops the blocked-copy line, e.g. when another language tab opens. */
  const clearCopyFailure = useCallback(() => setHasCopyFailed(false), []);

  return { copyText, isCopied, hasCopyFailed, clearCopyFailure };
}
