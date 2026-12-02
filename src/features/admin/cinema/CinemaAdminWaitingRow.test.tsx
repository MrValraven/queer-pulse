import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { TestProviders } from "../../../test/TestProviders";
import type { AdminCinemaAccessRequest } from "../../cinema/api/cinema.types";
import { CinemaAdminWaitingRow } from "./CinemaAdminWaitingRow";

// Copy keys read as themselves until the catalog task lands.
vi.mock("../../../shared/i18n/useTranslation", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const FROM_INVITE_CHIP = "admin:cinema.waiting.fromInviteChip";

function requestWith(isFromInvite: boolean): AdminCinemaAccessRequest {
  return {
    id: "request-1",
    member: {
      id: "member-1",
      slug: "ines-moreira",
      displayName: "Ines Moreira",
      avatarUrl: null,
    },
    requestedAt: "2026-12-01T10:00:00.000Z",
    isFromInvite,
  };
}

function renderRow(isFromInvite: boolean) {
  render(
    <TestProviders>
      <ul>
        <CinemaAdminWaitingRow
          request={requestWith(isFromInvite)}
          nowMs={Date.parse("2026-12-02T10:00:00.000Z")}
          isBusy={false}
          onGrant={vi.fn()}
          onDismiss={vi.fn()}
        />
      </ul>
    </TestProviders>,
  );
}

describe("CinemaAdminWaitingRow invite chip", () => {
  it("marks a request filed at sign-up", () => {
    renderRow(true);

    expect(screen.getByText(FROM_INVITE_CHIP)).toBeInTheDocument();
  });

  it("shows no chip on a member's own request", () => {
    renderRow(false);

    expect(screen.queryByText(FROM_INVITE_CHIP)).not.toBeInTheDocument();
  });
});
