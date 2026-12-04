/** A UTF-16 surrogate half with its partner missing. */
const UNPAIRED_SURROGATE =
  /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;

/** The server's staff text rule: every U+0000 goes and every unpaired
 *  surrogate becomes U+FFFD, before any trim or check. */
export const sanitizeStaffText = (value: string): string =>
  value.replaceAll("\u0000", "").replace(UNPAIRED_SURROGATE, "\uFFFD");
