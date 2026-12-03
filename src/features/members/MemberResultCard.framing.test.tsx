import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { awaitCatalog } from "../../test/awaitCatalog";
import { TestProviders } from "../../test/TestProviders";
import type { PhotoFraming } from "../../shared/contracts/contracts";
import type { MemberCard } from "./memberDirectoryFilter.data";
import { MemberResultCard } from "./MemberFilterCards";
import { recordOwnPhotoFraming } from "./ownPhotoFramingStore";

// One auth value for the whole file, the way AuthProvider memoizes its own.
// TestProviders mounts ProfileProvider, which memoizes its seed on `user`:
// a fresh `user` per call rebuilt the seed every render, the re-seed effect
// set state, and the provider re-rendered forever.
const signedInAuth = vi.hoisted(() => ({
  loggedIn: true,
  user: { profile: { slug: "me", avatarUrl: null, photoFraming: null } },
}));
vi.mock("../../app/providers/authContext", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../app/providers/authContext")>()),
  useAuth: () => signedInAuth,
}));
const liveMode = vi.hoisted(() => ({ demoMode: false }));
vi.mock("../../app/providers/DemoModeProvider", async (importOriginal) => ({
  ...(await importOriginal<
    typeof import("../../app/providers/DemoModeProvider")
  >()),
  useDemoMode: () => liveMode,
}));
vi.mock("../../shared/staff/MemberStaffBadge", () => ({
  MemberStaffBadge: () => null,
}));

function buildMember(overrides: Partial<MemberCard>): MemberCard {
  return {
    slug: "ada",
    firstName: "Ada",
    lastName: "Lovelace",
    meta: "she/her",
    role: "Writes about engines",
    tags: [],
    openTo: [],
    hood: "",
    discipline: "",
    profession: "",
    identities: [],
    languages: [],
    years: 1,
    joinedRank: 1,
    vouchCount: 0,
    mutualsCount: 0,
    ...overrides,
  };
}

async function renderPortraitImage(member: MemberCard) {
  const { container } = render(
    <TestProviders>
      <MemberResultCard member={member} isSplit />
    </TestProviders>,
  );
  await awaitCatalog("members");
  const image = container.querySelector("img");
  if (!image) throw new Error("The split card rendered no portrait image");
  return image;
}

describe("MemberResultCard framing", () => {
  it("frames another member's portrait from their card", async () => {
    const image = await renderPortraitImage(
      buildMember({
        avatarUrl: "https://x/ada.png",
        photoFraming: { focusX: 0.3, focusY: 0.6, zoom: 2 },
      }),
    );
    expect(image.style.getPropertyValue("--frame-zoom")).toBe("2");
  });

  it("frames the member's own card from the framing saved this session", async () => {
    const savedFraming: PhotoFraming = { focusX: 0.4, focusY: 0.7, zoom: 1.5 };
    recordOwnPhotoFraming("https://x/me.png", savedFraming);
    const image = await renderPortraitImage(
      buildMember({ slug: "me", avatarUrl: "https://x/me.png" }),
    );
    expect(image.style.getPropertyValue("--frame-zoom")).toBe(
      String(savedFraming.zoom),
    );
  });

  it("leaves an unframed card at the fixed placement", async () => {
    const image = await renderPortraitImage(
      buildMember({ avatarUrl: "https://x/ada-unframed.png" }),
    );
    expect(image.style.getPropertyValue("--frame-x")).toBe("");
  });
});
