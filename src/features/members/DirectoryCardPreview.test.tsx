import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../../app/providers/I18nProvider";
import { emptyLiveProfileBase } from "../../app/providers/profileSeed";
import {
  ProfileDataContext,
  ProfileEditContext,
  type ProfileDataValue,
  type ProfileDraft,
  type ProfileEditValue,
} from "../../app/providers/useProfile";
import { awaitCatalog } from "../../test/awaitCatalog";
import { BLANK_TEST_DRAFT } from "../../test/ControlledProfileEdit";
import { DirectoryCardPreview } from "./DirectoryCardPreview";
import { clearOwnPhotoFramingStore } from "./ownPhotoFramingStore";
import { useEscapeToCancel } from "./useEscapeToCancel";

const SAVED_PHOTO = "https://api.test/files/avatars/me/saved.webp";
const NEW_PHOTO = "https://api.test/files/avatars/me/new.webp";
const FRAME_NAME = "Your photo on the directory card";
const REPOSITION_NAME = "Reposition photo";
const UNSAVED_PHOTO_NOTE =
  "Save your new photo first, then you can reposition it.";

const layout = vi.hoisted(() => ({ isSplit: true }));

vi.mock("./memberCardLayout", () => ({
  useIsMemberCardSplit: () => layout.isSplit,
}));

vi.mock("../../app/providers/authContext", () => ({
  useAuth: () => ({
    user: { profile: { avatarUrl: SAVED_PHOTO } },
    loggedIn: false,
    refresh: vi.fn(),
  }),
}));

vi.mock("../../app/providers/DemoModeProvider", () => ({
  useDemoMode: () => ({ demoMode: true }),
}));

const showToast = vi.hoisted(() => vi.fn());
vi.mock("../../shared/components/feedback/useToast", () => ({
  useToast: () => ({ showToast }),
}));

/** Stands in for the profile edit bar, which discards the whole profile edit
 *  on an Escape that reaches `window`. */
function EscapeToCancelProbe() {
  useEscapeToCancel(true);
  return null;
}

/** `members` is a lazy namespace, so the helper waits for its catalog. */
async function renderPreview({
  savedPhoto,
  draftPhoto,
}: {
  savedPhoto: string | undefined;
  draftPhoto: string | undefined;
}) {
  const profile = {
    ...emptyLiveProfileBase(null),
    slug: "tiago",
    initials: "TC",
    photo: savedPhoto,
  };
  const draft: ProfileDraft = {
    ...BLANK_TEST_DRAFT,
    first: "Tiago",
    last: "Costa",
    photo: draftPhoto,
  };
  const profileData = {
    profile,
    isProfileLoading: false,
    isProfileError: false,
    retryProfile: vi.fn(),
  } satisfies ProfileDataValue;
  const requestCancel = vi.fn();
  const profileEdit = {
    isEditing: true,
    draft,
    justSaved: false,
    savedVersion: 0,
    isSaving: false,
    saveError: null,
    isDirty: false,
    startEditing: vi.fn(),
    cancelEditing: vi.fn(),
    requestCancel,
    save: vi.fn(() => Promise.resolve(true)),
    updateDraft: vi.fn(),
  } satisfies ProfileEditValue;
  const view = render(
    <QueryClientProvider client={new QueryClient()}>
      <I18nProvider>
        <ProfileDataContext.Provider value={profileData}>
          <ProfileEditContext.Provider value={profileEdit}>
            <EscapeToCancelProbe />
            <DirectoryCardPreview />
          </ProfileEditContext.Provider>
        </ProfileDataContext.Provider>
      </I18nProvider>
    </QueryClientProvider>,
  );
  await awaitCatalog("members");
  return { requestCancel, container: view.container };
}

beforeEach(() => {
  clearOwnPhotoFramingStore();
  layout.isSplit = true;
  showToast.mockReset();
});

describe("DirectoryCardPreview photo repositioning", () => {
  it("offers Reposition photo when the card shows the saved photo", async () => {
    await renderPreview({ savedPhoto: SAVED_PHOTO, draftPhoto: SAVED_PHOTO });
    expect(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    ).toBeInTheDocument();
    expect(screen.queryByText(UNSAVED_PHOTO_NOTE)).not.toBeInTheDocument();
  });

  it("withholds it and notes the unsaved photo when the draft holds a new one", async () => {
    await renderPreview({ savedPhoto: SAVED_PHOTO, draftPhoto: NEW_PHOTO });
    expect(await screen.findByText(UNSAVED_PHOTO_NOTE)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: REPOSITION_NAME }),
    ).not.toBeInTheDocument();
  });

  it("withholds it when there is no photo", async () => {
    await renderPreview({ savedPhoto: undefined, draftPhoto: undefined });
    expect(
      screen.queryByRole("button", { name: REPOSITION_NAME }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(UNSAVED_PHOTO_NOTE)).not.toBeInTheDocument();
  });

  it("edits in place on the split card even on a phone", async () => {
    layout.isSplit = false;
    const { container } = await renderPreview({
      savedPhoto: SAVED_PHOTO,
      draftPhoto: SAVED_PHOTO,
    });
    fireEvent.click(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    );
    const frame = await screen.findByRole("group", { name: FRAME_NAME });
    const previewCard = container.querySelector("[class*='mCardSplit']");
    expect(previewCard).not.toBeNull();
    expect(previewCard?.contains(frame)).toBe(true);
    expect(frame.querySelector("img")).not.toBeNull();
    expect(frame).toHaveFocus();
  });

  it("saves in demo and keeps the new framing on the card", async () => {
    const { container } = await renderPreview({
      savedPhoto: SAVED_PHOTO,
      draftPhoto: SAVED_PHOTO,
    });
    fireEvent.click(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    );
    const frame = await screen.findByRole("group", { name: FRAME_NAME });
    fireEvent.keyDown(frame, { key: "+" });
    fireEvent.click(
      await screen.findByRole("button", { name: "Save position" }),
    );
    expect(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    ).toBeInTheDocument();
    const image = container.querySelector("img");
    expect(image?.style.getPropertyValue("--frame-zoom")).toBe("1.1");
    expect(showToast).toHaveBeenCalledWith("Photo position saved", "success");
  });

  it("zooms the frame's photo from the slider in the toolbar", async () => {
    const { container } = await renderPreview({
      savedPhoto: SAVED_PHOTO,
      draftPhoto: SAVED_PHOTO,
    });
    fireEvent.click(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    );
    const frame = await screen.findByRole("group", { name: FRAME_NAME });
    const toolbar = await screen.findByRole("group", {
      name: "Photo position",
    });
    expect(frame.querySelector("input[type='range']")).toBeNull();
    const slider = within(toolbar).getByRole("slider", {
      name: "Zoom your photo",
    });
    fireEvent.change(slider, { target: { value: "2" } });
    const image = container.querySelector("img");
    expect(image?.style.getPropertyValue("--frame-zoom")).toBe("2");
    fireEvent.keyDown(frame, { key: "-" });
    expect(slider).toHaveValue("1.9");
  });

  it("Escape cancels the framing and leaves the profile editor open", async () => {
    const { requestCancel } = await renderPreview({
      savedPhoto: SAVED_PHOTO,
      draftPhoto: SAVED_PHOTO,
    });
    fireEvent.click(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    );
    const frame = await screen.findByRole("group", { name: FRAME_NAME });
    fireEvent.keyDown(frame, { key: "Escape" });
    expect(
      await screen.findByRole("button", { name: REPOSITION_NAME }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("group", { name: FRAME_NAME }),
    ).not.toBeInTheDocument();
    expect(requestCancel).not.toHaveBeenCalled();
  });
});
