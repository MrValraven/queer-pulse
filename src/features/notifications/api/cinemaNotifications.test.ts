import { beforeAll, describe, expect, it } from "vitest";
import { loadNamespace } from "../../../shared/i18n/catalogs";
import { createFormatters } from "../../../shared/i18n/format";
import { parseKey, resolveEntry } from "../../../shared/i18n/translate";
import type {
  Catalog,
  Language,
  TFunction,
  TranslateOptions,
} from "../../../shared/i18n/types";
import { CINEMA_CREDIT_ROLES } from "../../cinema/api/cinema.types";
import { formatNotification } from "./formatNotification";
import { lifecycleKeyFor } from "./notificationKindCopy";
import { lifecycleSourceHref } from "./notificationKindHrefs";
import { notificationDtoToView } from "./notifications.adapters";
import type { NotificationDTO } from "./notifications.api";

const catalogsByLanguage: Record<Language, Record<string, Catalog>> = {
  en: {},
  pt: {},
};

beforeAll(async () => {
  for (const language of ["en", "pt"] as const) {
    catalogsByLanguage[language].notifications = await loadNamespace(
      language,
      "notifications",
    );
  }
});

function makeT(language: Language): TFunction {
  return (key: string, options?: TranslateOptions) => {
    const { namespace, path } = parseKey(key);
    const catalog = catalogsByLanguage[language][namespace];
    const hit = catalog
      ? resolveEntry(catalog, path, language, options)
      : undefined;
    if (hit === undefined) throw new Error(`missing key: ${key}`);
    return hit;
  };
}

function dto(type: string, payload: Record<string, unknown>): NotificationDTO {
  return {
    id: "0f5a7c2e-1b3d-4e6f-8a9b-c0d1e2f3a4b5",
    userId: "9a2b1c3d-4e5f-6071-8293-a4b5c6d7e8f9",
    type,
    payload,
    read: false,
    createdAt: "2026-10-13T10:30:00.000Z",
  };
}

const credited = {
  creditId: "c1",
  titleSlug: "salt-water",
  filmTitle: "Salt Water",
  role: "co_director",
  subprofileId: "p1",
  personaName: "Mar Vela",
};

describe("Cinema notification kinds", () => {
  it("opens Cinema from an access grant and refreshes the access read", () => {
    const view = notificationDtoToView(
      dto("cinema_access_granted", {}),
      makeT("en"),
      createFormatters("en"),
    );
    expect(view.shouldRefreshCinemaAccess).toBe(true);
    expect(view.actions?.[0]?.href).toBe("/cinema");
    expect(lifecycleSourceHref("cinema_access_granted", {})).toEqual({
      href: "/cinema",
    });
  });

  it("picks the declined sentence and opens My submissions", () => {
    expect(
      lifecycleKeyFor("cinema_submission_decided", { decision: "declined" }),
    ).toBe("cinema_submission_decided.declined");
    expect(
      lifecycleKeyFor("cinema_submission_decided", { decision: "accepted" }),
    ).toBe("cinema_submission_decided.accepted");
    expect(
      lifecycleSourceHref("cinema_submission_decided", {
        submissionId: "s1",
        filmTitle: "Salt Water",
        decision: "declined",
      }),
    ).toEqual({ href: "/cinema/submit/mine" });
    const view = notificationDtoToView(
      dto("cinema_submission_decided", {
        submissionId: "s1",
        filmTitle: "Salt Water",
        decision: "declined",
      }),
      makeT("en"),
      createFormatters("en"),
    );
    expect(view.actions?.[0]?.href).toBe("/cinema/submit/mine");
    expect(view.shouldRefreshCinemaAccess).toBeUndefined();
  });

  it("keeps the flat sentence for an unknown decision", () => {
    expect(
      lifecycleKeyFor("cinema_submission_decided", { decision: "maybe" }),
    ).toBe("cinema_submission_decided");
  });

  it("names the persona, the role and the film on a credit", () => {
    const en = formatNotification("cinema_credited", credited, makeT("en"));
    expect(en.text).toBe("Mar Vela is credited as Co-director on Salt Water.");
    expect(en.category).toBe("community");
    expect(lifecycleSourceHref("cinema_credited", credited)).toEqual({
      href: "/cinema/credits",
    });
  });

  it("names every credit role from the catalog in both languages", () => {
    for (const role of CINEMA_CREDIT_ROLES) {
      for (const language of ["en", "pt"] as const) {
        const result = formatNotification(
          "cinema_credited",
          { ...credited, role },
          makeT(language),
        );
        expect(result.text).toContain("Mar Vela");
        expect(result.text).toContain("Salt Water");
        expect(result.text).not.toContain("notifications:");
        expect(result.text).not.toMatch(/\{\w+\}/);
      }
    }
  });

  it("reads a whole sentence for a credit with an unknown role and no names", () => {
    const result = formatNotification(
      "cinema_credited",
      { role: "gaffer" },
      makeT("en"),
    );
    expect(result.text).not.toContain("notifications:");
    expect(result.text).not.toMatch(/\{\w+\}/);
  });

  it("offers one action per kind and bundles none", () => {
    const view = notificationDtoToView(
      dto("cinema_credited", credited),
      makeT("en"),
      createFormatters("en"),
    );
    expect(view.actions).toHaveLength(1);
    expect(view.actions?.[0]?.href).toBe("/cinema/credits");
    expect(view.hasOwnBundleCount).toBeFalsy();
  });
});
