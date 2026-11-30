import { renderHook, act } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { ReactNode } from "react";
import { TestProviders } from "../../test/TestProviders";
import { ProfileProvider } from "./ProfileProvider";
import { useProfile } from "./useProfile";
import { useAuth } from "./authContext";
import { savedOwnAvatarUrl } from "./profileSeed";
import { toDraft } from "./useProfile";
import { currentUser } from "../../features/members/data/members";
import type { ProfileDTO } from "../../features/members/api/members.api";
import { useSaveMemberPhotoFraming } from "../../features/members/api/useSaveMemberPhotoFraming";
import {
  clearOwnPhotoFramingStore,
  readOwnPhotoFramingOverride,
  recordOwnPhotoFraming,
} from "../../features/members/ownPhotoFramingStore";

const savedFraming = { focusX: 0.2, focusY: 0.6, zoom: 1.4 };
const newPhotoUrl = "blob:http://localhost/new-photo";
const newCrop = { x: 0.1, y: 0.1, width: 0.8, height: 0.8, aspect: "1:1" };

function wrapper({ children }: { children: ReactNode }) {
  return (
    <TestProviders>
      <ProfileProvider>{children}</ProfileProvider>
    </TestProviders>
  );
}

function useProfileAndAuth() {
  return { profile: useProfile(), auth: useAuth() };
}

function useProfileAuthAndFraming() {
  return { ...useProfileAndAuth(), framing: useSaveMemberPhotoFraming() };
}

describe("profile save and the own photo framing", () => {
  beforeEach(() => {
    clearOwnPhotoFramingStore();
  });

  it("moves the session to a newly saved photo with no crop and no framing", async () => {
    const { result } = renderHook(() => useProfileAndAuth(), { wrapper });
    const oldPhoto = result.current.auth.user?.profile.avatarUrl ?? "";
    expect(oldPhoto).toBe(currentUser.photo);
    act(() => recordOwnPhotoFraming(oldPhoto, savedFraming));

    act(() => result.current.profile.startEditing());
    act(() =>
      result.current.profile.updateDraft({
        photo: newPhotoUrl,
        avatarCrop: newCrop,
        bio: "Saved with the new photo",
      }),
    );
    await act(async () => {
      await result.current.profile.save();
    });

    expect(result.current.auth.user?.profile.avatarUrl).toBe(newPhotoUrl);
    // The draft crop belongs to the previous photo; a new upload has its crop
    // baked into the pixels, so the session carries none.
    expect(result.current.auth.user?.profile.avatarCrop).toBeNull();
    expect(result.current.auth.user?.profile.photoFraming).toBeNull();
    expect(readOwnPhotoFramingOverride(oldPhoto)).toBeUndefined();
    // The session change does not re-seed the profile from the demo persona.
    expect(result.current.profile.profile.bio).toBe("Saved with the new photo");
    expect(result.current.profile.profile.photo).toBe(newPhotoUrl);
  });

  it("keeps the saved framing when the save leaves the photo alone", async () => {
    const { result } = renderHook(() => useProfileAndAuth(), { wrapper });
    const photo = result.current.auth.user?.profile.avatarUrl ?? "";
    const userBefore = result.current.auth.user;
    act(() => recordOwnPhotoFraming(photo, savedFraming));

    act(() => result.current.profile.startEditing());
    act(() => result.current.profile.updateDraft({ bio: "Only the bio" }));
    await act(async () => {
      await result.current.profile.save();
    });

    expect(result.current.auth.user).toBe(userBefore);
    expect(readOwnPhotoFramingOverride(photo)).toEqual(savedFraming);
  });

  it("keeps the saved fields when a framing is saved mid-edit", async () => {
    const { result } = renderHook(() => useProfileAuthAndFraming(), {
      wrapper,
    });
    const photo = result.current.auth.user?.profile.avatarUrl ?? "";
    const userBefore = result.current.auth.user;

    act(() => result.current.profile.startEditing());
    act(() =>
      result.current.profile.updateDraft({ bio: "Written before the framing" }),
    );
    await act(async () => {
      await result.current.framing.mutateAsync({
        avatarUrl: photo,
        framing: savedFraming,
      });
    });
    // The framing save leaves the session user as it was, so nothing new
    // seeds the profile behind the open edit.
    expect(result.current.auth.user).toBe(userBefore);

    act(() =>
      result.current.profile.updateDraft({ now: "Written after the framing" }),
    );
    await act(async () => {
      await result.current.profile.save();
    });

    expect(result.current.auth.user).toBe(userBefore);
    expect(result.current.profile.profile.photo).toBe(photo);
    expect(result.current.profile.profile.bio).toBe(
      "Written before the framing",
    );
    expect(result.current.profile.profile.now).toBe(
      "Written after the framing",
    );
    expect(result.current.profile.draft.bio).toBe("Written before the framing");
    expect(readOwnPhotoFramingOverride(photo)).toEqual(savedFraming);
  });

  it("keeps the saved framing when a picked photo is cancelled", () => {
    const { result } = renderHook(() => useProfileAndAuth(), { wrapper });
    const photo = result.current.auth.user?.profile.avatarUrl ?? "";
    act(() => recordOwnPhotoFraming(photo, savedFraming));

    act(() => result.current.profile.startEditing());
    act(() => result.current.profile.updateDraft({ photo: newPhotoUrl }));
    act(() => result.current.profile.cancelEditing());

    expect(result.current.auth.user?.profile.avatarUrl).toBe(photo);
    expect(readOwnPhotoFramingOverride(photo)).toEqual(savedFraming);
  });
});

describe("savedOwnAvatarUrl", () => {
  const committed = currentUser;

  it("answers undefined when the save did not send a photo", () => {
    expect(
      savedOwnAvatarUrl(toDraft(committed), committed.photo, undefined),
    ).toBeUndefined();
  });

  it("uses the fetchable URL the live save returned", () => {
    const draft = { ...toDraft(committed), photo: "avatars/user-1/new.webp" };
    const savedProfile = {
      avatarUrl: "https://api.example.test/files/avatars/user-1/new.webp",
    } as ProfileDTO;
    expect(savedOwnAvatarUrl(draft, committed.photo, savedProfile)).toBe(
      "https://api.example.test/files/avatars/user-1/new.webp",
    );
  });

  it("uses the draft value in demo mode and null after a removal", () => {
    const picked = { ...toDraft(committed), photo: newPhotoUrl };
    expect(savedOwnAvatarUrl(picked, committed.photo, undefined)).toBe(
      newPhotoUrl,
    );
    const removed = { ...toDraft(committed), photo: "" };
    expect(savedOwnAvatarUrl(removed, committed.photo, undefined)).toBeNull();
  });
});
