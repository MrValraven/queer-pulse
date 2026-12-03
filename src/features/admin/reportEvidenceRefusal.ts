import { useEffect, useState } from "react";

/**
 * Why a report's evidence file did not render in the report drawer.
 *
 * `ReportedPhotoEvidence` and `ReportedMessageAttachment` show the file through
 * a plain `<img src>`, which cannot read a response body. The staff-only routes
 * `GET /mod/report-photo-evidence/<reportId>` and
 * `GET /mod/report-message-attachment/<reportId>` answer every missing file
 * with a bare 404, and a file whose bytes fail the magic-byte check with a 404
 * JSON body carrying `code: "REPORT_EVIDENCE_BYTES_REFUSED"`. So when the image
 * fails, the drawer asks the same address once more with `fetch` and reads that
 * code, and the moderator reads the real reason the file is withheld.
 *
 * The address is built from `API_BASE_URL` with a version-neutral path, so the
 * request goes straight through `fetch` with the session cookie, bypassing the
 * `/v1` API client.
 *
 * ## The audit row on a second request
 *
 * A refused file writes no audit row: the byte check runs before the message
 * route records `report_message_attachment_viewed`. A bare 404 writes none
 * either. The only refetch that writes one is a 200, which means the server
 * passed the file and the browser then failed to decode it. That writes one
 * more `report_message_attachment_viewed` row, which is accurate: the file
 * really was sent to this moderator's browser a second time, and the case is
 * rare. To keep that second fetch light, the body of any non-404 answer is
 * cancelled unread.
 */

/** Each machine code these routes send, mapped to its drawer line. */
export const REPORT_EVIDENCE_REFUSAL_KEY_BY_CODE: Readonly<
  Record<string, string>
> = {
  REPORT_EVIDENCE_BYTES_REFUSED:
    "admin:moderation.reportDrawer.evidenceBytesRefused",
};

/**
 * The machine `code` on an evidence route's answer, or null when the answer is
 * anything other than a JSON 404 carrying a non-empty string `code`.
 */
export async function readEvidenceRefusalCode(
  response: Response,
): Promise<string | null> {
  if (response.status !== 404) {
    await response.body?.cancel().catch(() => undefined);
    return null;
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return null;
  try {
    const body: unknown = await response.json();
    if (typeof body !== "object" || body === null) return null;
    const code = (body as { code?: unknown }).code;
    return typeof code === "string" && code.length > 0 ? code : null;
  } catch {
    return null;
  }
}

/** The catalog key for a refusal code, or null for an unknown or absent one. */
export function evidenceRefusalKeyFor(code: string | null): string | null {
  if (code === null) return null;
  if (!Object.hasOwn(REPORT_EVIDENCE_REFUSAL_KEY_BY_CODE, code)) return null;
  return REPORT_EVIDENCE_REFUSAL_KEY_BY_CODE[code] ?? null;
}

/**
 * The catalog key the drawer shows once the evidence image at `source` has
 * failed (`isFailed`): the named refusal when the route sent one, otherwise
 * `fallbackKey`. Null while the check is still running, so the drawer never
 * flashes the wrong reason. A network failure or a body that is not JSON
 * resolves to `fallbackKey`. The request is aborted on unmount or when
 * `source` changes.
 */
export function useEvidenceUnavailableKey(
  source: string,
  isFailed: boolean,
  fallbackKey: string,
): string | null {
  const [resolved, setResolved] = useState<{
    source: string;
    key: string;
  } | null>(null);

  useEffect(() => {
    if (!isFailed) return undefined;
    const controller = new AbortController();
    const settle = (key: string) => {
      if (!controller.signal.aborted) setResolved({ source, key });
    };
    fetch(source, { credentials: "include", signal: controller.signal })
      .then(readEvidenceRefusalCode)
      .then((code) => settle(evidenceRefusalKeyFor(code) ?? fallbackKey))
      .catch(() => settle(fallbackKey));
    return () => controller.abort();
  }, [source, isFailed, fallbackKey]);

  if (!isFailed) return null;
  return resolved?.source === source ? resolved.key : null;
}
