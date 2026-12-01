import { FiEye, FiFileText, FiLock, FiShield } from "react-icons/fi";
import type { MemberRefDTO } from "../../../../shared/api/refs";
import type { TFunction } from "../../../../shared/i18n/types";
import type { CommunityBanRatificationDTO } from "../../../communities/api/communityBanRatifications.api";
import type { CommunityGovernanceLogEntryDTO } from "../../../communities/api/communityGovernanceLog.api";
import type { AudiencePoint } from "../shared/audiences.data";
import { sampleDateTime } from "../shared/sampleDates";
import {
  buildSampleAlbum,
  INES,
  JOANA,
  TOME,
  unsplash,
  type SampleAlbumPhoto,
} from "./communitiesSample.data";

/**
 * The proofs in "Kept in your people's hands": the four trust points, each
 * with the real moderation surface it describes, fed with the collective's
 * own people. Every name is fictional and every date counts from `today`,
 * so a hold always reads as still open and the log as recent.
 */

/** The four points, in the order the 2x2 grid reads them. Join review is
 *  left out: the walkthrough's first step already shows it. */
export type CommunitiesSafetyPointId = "bans" | "log" | "private" | "photos";

export interface CommunitiesSafetyPointEntry extends AudiencePoint {
  pointId: CommunitiesSafetyPointId;
  /** The accessible name of the inert frame around the proof. */
  frameKey: string;
}

export const COMMUNITIES_SAFETY_POINTS: readonly CommunitiesSafetyPointEntry[] =
  [
    {
      pointId: "bans",
      titleKey: "forCommunities:safety.bans.title",
      bodyKey: "forCommunities:safety.bans.body",
      frameKey: "forCommunities:safety.banFrame",
      Icon: FiShield,
    },
    {
      pointId: "log",
      titleKey: "forCommunities:safety.log.title",
      bodyKey: "forCommunities:safety.log.body",
      frameKey: "forCommunities:safety.logFrame",
      Icon: FiFileText,
    },
    {
      pointId: "private",
      titleKey: "forCommunities:safety.private.title",
      bodyKey: "forCommunities:safety.private.body",
      frameKey: "forCommunities:safety.privateFrame",
      Icon: FiLock,
    },
    {
      pointId: "photos",
      titleKey: "forCommunities:safety.photos.title",
      bodyKey: "forCommunities:safety.photos.body",
      frameKey: "forCommunities:safety.photosFrame",
      Icon: FiEye,
    },
  ];

/** What an unsigned permanent bar settles at, the figure the API serves. */
export const BAN_FALLBACK_DAYS = 30;

/** How long a hold waits for a second signature, in days. */
const HOLD_WINDOW_DAYS = 3;

/** Days since the co-owner asked for the bar to be permanent. */
const HOLD_AGE_DAYS = 1;

function memberRef(
  slug: string,
  name: string,
  avatarUrl: string | null | undefined,
): MemberRefDTO {
  const [firstName = name, ...rest] = name.split(" ");
  return { slug, firstName, lastName: rest.join(" "), avatarUrl };
}

const OWNER_REF = memberRef("ines-vidal", INES.name, INES.avatarUrl);
const CO_OWNER_REF = memberRef("joana-prata", JOANA.name, JOANA.avatarUrl);
const MOD_REF = memberRef("tome-lago", TOME.name, TOME.avatarUrl);
const BARRED_REF = memberRef(
  "duarte-lemos",
  "Duarte Lemos",
  unsplash("photo-1758612897972-dba54225048a", 240),
);

/**
 * The permanent bar the co-owner asked for yesterday, waiting on a second
 * owner or moderator. The member is already out for the fallback term, and
 * the hold lapses two days from today if nobody signs.
 */
export function buildSampleBanHold(
  t: TFunction,
  today: Date,
): CommunityBanRatificationDTO {
  const requestedAt = sampleDateTime(today, -HOLD_AGE_DAYS, 22, 40);
  return {
    id: "safety-ban-hold",
    member: BARRED_REF,
    memberName: "Duarte Lemos",
    requestedBy: CO_OWNER_REF,
    note: t("forCommunities:sample.banHold.note"),
    rule: null,
    interimAction: "removed_and_barred_30_days",
    barExpiresAt: sampleDateTime(
      today,
      BAN_FALLBACK_DAYS - HOLD_AGE_DAYS,
      22,
      40,
    ).toISOString(),
    requestedAt: requestedAt.toISOString(),
    expiresAt: sampleDateTime(
      today,
      HOLD_WINDOW_DAYS - HOLD_AGE_DAYS,
      22,
      40,
    ).toISOString(),
    isExpired: false,
    isOwnProposal: false,
    status: "pending",
    decidedBy: null,
    decidedAt: null,
    decisionNote: null,
  };
}

/** Three recent entries of the trail, newest first: a settings edit, the
 *  bar itself and a member made a moderator. */
export function buildSampleGovernanceLog(
  today: Date,
): readonly CommunityGovernanceLogEntryDTO[] {
  return [
    {
      id: "safety-log-settings",
      action: "settings_changed",
      actor: OWNER_REF,
      target: null,
      isPlatformAction: false,
      details: {
        changedSettings: [{ field: "rosterVisible", from: true, to: false }],
      },
      createdAt: sampleDateTime(today, 0, 9, 15).toISOString(),
    },
    {
      id: "safety-log-ban",
      action: "member_banned",
      actor: CO_OWNER_REF,
      target: BARRED_REF,
      isPlatformAction: false,
      details: {},
      createdAt: sampleDateTime(today, -HOLD_AGE_DAYS, 22, 38).toISOString(),
    },
    {
      id: "safety-log-role",
      action: "role_changed",
      actor: OWNER_REF,
      target: MOD_REF,
      isPlatformAction: false,
      details: { fromRole: "member", toRole: "mod" },
      createdAt: sampleDateTime(today, -6, 18, 5).toISOString(),
    },
  ];
}

/** One tile of the album proof, and whose photo it is. */
export interface SafetyAlbumTile {
  photo: SampleAlbumPhoto;
  /** The viewer added it, so the tile offers to take it down; every other
   *  tile offers to report it. */
  isOwnPhoto: boolean;
}

/** Three photos from the night: the middle one is the viewer's own. */
export function buildSafetyAlbumTiles(): readonly SafetyAlbumTile[] {
  return buildSampleAlbum()
    .slice(0, 3)
    .map((photo, index) => ({ photo, isOwnPhoto: index === 1 }));
}
