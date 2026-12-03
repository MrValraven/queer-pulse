import { describe, expect, it } from "vitest";
import reportSubjectContract from "./reportSubjectContract.json";
import {
  REASON_LABEL_KEYS,
  REASON_LABELS,
  SUBJECT_REASONS,
  type ReportSubjectType,
} from "./reportReasons";

/**
 * `reportSubjectContract.json` mirrors the backend's `REPORT_SUBJECTS` map:
 * its subject types in enum order, its member-selectable and system reason
 * codes, and each subject's reason list in the order the backend offers it.
 * The backend spec `report-subject-contract.spec.ts` compares the same JSON
 * from the other side, so a change on either side fails one of the two.
 * Labels are localized here on the client and stay outside the contract.
 */

const contractSubjectTypes = reportSubjectContract.subjectTypes;
const contractSubjectReasons: Record<string, string[]> =
  reportSubjectContract.subjectReasons;
const contractReasonCodes = [
  ...reportSubjectContract.reasonCodes,
  ...reportSubjectContract.systemReasonCodes,
];

/**
 * Subjects whose local list is known to differ from the backend's on
 * 2026-12-03, pinned to the exact local list so the difference stays visible
 * and any further change to it fails this test. Live mode renders the
 * server's list (`useReportReasons`), so these differences reach the demo
 * fallback alone.
 *
 * - `post`: `funding_scam` sits before `spam` and `off_topic` here, after them
 *   on the backend.
 * - `subprofile`: the backend offers `hate_speech` and this list does not.
 *   Adding it here also needs a matching option in the persona report modal
 *   (`subprofileReportModal.data.ts`), whose own test requires every code.
 *
 * Remove an entry once its list matches the contract.
 */
const KNOWN_LOCAL_DIFFERENCES: Partial<Record<ReportSubjectType, string[]>> = {
  post: [
    "outing",
    "doxxing",
    "harassment",
    "hate_speech",
    "discrimination",
    "funding_scam",
    "spam",
    "off_topic",
    "other",
  ],
  subprofile: [
    "harassment",
    "impersonation",
    "discrimination",
    "spam",
    "payment_never_confirmed",
    "other",
  ],
};

describe("report reasons match the backend subject contract", () => {
  it("offers reasons for exactly the backend's subject types", () => {
    expect(new Set(Object.keys(SUBJECT_REASONS))).toEqual(
      new Set(contractSubjectTypes),
    );
  });

  it.each(contractSubjectTypes)(
    "lists the backend's reasons for %s in the backend's order",
    (subjectType) => {
      const knownLocalList =
        KNOWN_LOCAL_DIFFERENCES[subjectType as ReportSubjectType];
      expect(SUBJECT_REASONS[subjectType as ReportSubjectType]).toEqual(
        knownLocalList ?? contractSubjectReasons[subjectType],
      );
    },
  );

  it("pins each known difference to a list that really differs", () => {
    for (const [subjectType, knownLocalList] of Object.entries(
      KNOWN_LOCAL_DIFFERENCES,
    )) {
      expect(knownLocalList).not.toEqual(contractSubjectReasons[subjectType]);
    }
  });

  it("labels every contract reason code", () => {
    for (const reasonCode of contractReasonCodes) {
      expect(REASON_LABEL_KEYS).toHaveProperty(reasonCode);
      expect(REASON_LABELS).toHaveProperty(reasonCode);
    }
  });

  it("labels no reason code outside the contract", () => {
    const contractReasonCodeSet = new Set(contractReasonCodes);
    const labelKeyCodesOutsideContract = Object.keys(REASON_LABEL_KEYS).filter(
      (reasonCode) => !contractReasonCodeSet.has(reasonCode),
    );
    const labelCodesOutsideContract = Object.keys(REASON_LABELS).filter(
      (reasonCode) => !contractReasonCodeSet.has(reasonCode),
    );
    expect(labelKeyCodesOutsideContract).toEqual([]);
    expect(labelCodesOutsideContract).toEqual([]);
  });
});
