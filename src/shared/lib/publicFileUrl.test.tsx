import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import {
  AuthContext,
  type AuthContextValue,
} from "../../app/providers/authContext";
import {
  filesUrlKey,
  isFilesUrl,
  isImageHiddenFromViewer,
  isMemberOnlyFilesPathUrl,
  isSignedOutReadableFileUrl,
  useFallbackImage,
  useViewerSafeImage,
} from "./publicFileUrl";

const MEMBER_AVATAR = "/files/avatars/user-1/photo.webp?v=3";
const HOMEPAGE_COPY = "/files/homepage-landing/a1/b2.jpg";
const STUDIO_COPY = "/files/studio-landing/a1/b2.jpg";
const PUBLIC_COPY = "/files/public-copies/a1/b2.webp";
const MESSAGE_REFERENCE = "/files/messages/message-1/0";
const GOOGLE_AVATAR = "https://lh3.googleusercontent.com/a/ABC=s96-c";

function authValue(
  session: Pick<AuthContextValue, "loggedIn" | "checking">,
): AuthContextValue {
  return {
    ...session,
    user: null,
    status: null,
    role: null,
    staffRoles: [],
    authError: null,
    signIn: () => undefined,
    signOut: () => undefined,
    refresh: () => Promise.resolve(),
    markOnboarded: () => undefined,
    adoptOwnAvatar: () => undefined,
  };
}

function wrapperFor(value: AuthContextValue) {
  return function AuthWrapper({ children }: { children: ReactNode }) {
    return (
      <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
  };
}

const SIGNED_OUT = authValue({ loggedIn: false, checking: false });
const CHECKING = authValue({ loggedIn: false, checking: true });
const SIGNED_IN = authValue({ loggedIn: true, checking: false });

describe("filesUrlKey", () => {
  it("reads the key after /files/ on this origin", () => {
    expect(filesUrlKey(MEMBER_AVATAR)).toBe("avatars/user-1/photo.webp");
    expect(filesUrlKey(`${window.location.origin}${PUBLIC_COPY}`)).toBe(
      "public-copies/a1/b2.webp",
    );
  });

  it("reads null for external hosts, previews and empty input", () => {
    expect(filesUrlKey(GOOGLE_AVATAR)).toBeNull();
    expect(filesUrlKey("https://cdn.example.com/files/a.jpg")).toBeNull();
    expect(filesUrlKey("blob:https://queerpulse.com/123")).toBeNull();
    expect(filesUrlKey("data:image/png;base64,AAAA")).toBeNull();
    expect(filesUrlKey(undefined)).toBeNull();
    expect(filesUrlKey("")).toBeNull();
    expect(filesUrlKey("/files/")).toBeNull();
  });
});

describe("isSignedOutReadableFileUrl", () => {
  it("accepts the three scoped copy prefixes", () => {
    expect(isSignedOutReadableFileUrl(HOMEPAGE_COPY)).toBe(true);
    expect(isSignedOutReadableFileUrl(STUDIO_COPY)).toBe(true);
    expect(isSignedOutReadableFileUrl(PUBLIC_COPY)).toBe(true);
  });

  it("refuses every other /files/ key and anything external", () => {
    expect(isSignedOutReadableFileUrl(MEMBER_AVATAR)).toBe(false);
    expect(isSignedOutReadableFileUrl(MESSAGE_REFERENCE)).toBe(false);
    expect(isSignedOutReadableFileUrl(GOOGLE_AVATAR)).toBe(false);
    expect(isFilesUrl(GOOGLE_AVATAR)).toBe(false);
  });
});

describe("isMemberOnlyFilesPathUrl", () => {
  it("flags a members-only /files/ key on any origin", () => {
    expect(isMemberOnlyFilesPathUrl(MEMBER_AVATAR)).toBe(true);
    expect(
      isMemberOnlyFilesPathUrl(
        "https://api.other-host.example/files/avatars/a",
      ),
    ).toBe(true);
    expect(
      isMemberOnlyFilesPathUrl(`${window.location.origin}${MESSAGE_REFERENCE}`),
    ).toBe(true);
  });

  it("passes scoped copies, external images and previews", () => {
    expect(isMemberOnlyFilesPathUrl(PUBLIC_COPY)).toBe(false);
    expect(
      isMemberOnlyFilesPathUrl(
        `https://api.other-host.example${HOMEPAGE_COPY}`,
      ),
    ).toBe(false);
    expect(isMemberOnlyFilesPathUrl(GOOGLE_AVATAR)).toBe(false);
    expect(isMemberOnlyFilesPathUrl("data:image/png;base64,AAAA")).toBe(false);
    expect(isMemberOnlyFilesPathUrl("/files/")).toBe(false);
    expect(isMemberOnlyFilesPathUrl(undefined)).toBe(false);
  });
});

describe("isImageHiddenFromViewer", () => {
  it("hides members-only files from a viewer known to be signed out", () => {
    expect(isImageHiddenFromViewer(MEMBER_AVATAR, SIGNED_OUT)).toBe(true);
  });

  it("passes members-only files through while the session check runs", () => {
    expect(isImageHiddenFromViewer(MEMBER_AVATAR, CHECKING)).toBe(false);
  });

  it("shows members-only files to a signed-in viewer", () => {
    expect(isImageHiddenFromViewer(MEMBER_AVATAR, SIGNED_IN)).toBe(false);
  });

  it("shows scoped copies and external images to everyone", () => {
    expect(isImageHiddenFromViewer(PUBLIC_COPY, SIGNED_OUT)).toBe(false);
    expect(isImageHiddenFromViewer(GOOGLE_AVATAR, SIGNED_OUT)).toBe(false);
  });
});

describe("useViewerSafeImage", () => {
  it("returns undefined for a members-only file while signed out", () => {
    const { result } = renderHook(() => useViewerSafeImage(MEMBER_AVATAR), {
      wrapper: wrapperFor(SIGNED_OUT),
    });
    expect(result.current).toBeUndefined();
  });

  it("returns the URL while the session check is still running", () => {
    const { result } = renderHook(() => useViewerSafeImage(MEMBER_AVATAR), {
      wrapper: wrapperFor(CHECKING),
    });
    expect(result.current).toBe(MEMBER_AVATAR);
  });

  it("returns the URL once the viewer is signed in", () => {
    const { result } = renderHook(() => useViewerSafeImage(MEMBER_AVATAR), {
      wrapper: wrapperFor(SIGNED_IN),
    });
    expect(result.current).toBe(MEMBER_AVATAR);
  });

  it("passes the URL through with no auth provider mounted", () => {
    const { result } = renderHook(() => useViewerSafeImage(MEMBER_AVATAR));
    expect(result.current).toBe(MEMBER_AVATAR);
  });

  it("maps null to undefined", () => {
    const { result } = renderHook(() => useViewerSafeImage(null));
    expect(result.current).toBeUndefined();
  });
});

describe("useFallbackImage", () => {
  it("drops the source after a load error and retries a new one", () => {
    const { result, rerender } = renderHook(
      ({ src }: { src: string }) => useFallbackImage(src),
      {
        wrapper: wrapperFor(SIGNED_IN),
        initialProps: { src: MEMBER_AVATAR },
      },
    );
    expect(result.current.imageSrc).toBe(MEMBER_AVATAR);
    act(() => result.current.handleImageError());
    expect(result.current.imageSrc).toBeUndefined();
    rerender({ src: PUBLIC_COPY });
    expect(result.current.imageSrc).toBe(PUBLIC_COPY);
  });
});
