import type { PhotoFraming } from "../../../shared/contracts/contracts";
import type { LandingFeatureVM } from "../api/landingFeatures.adapters";
import type { LandingSection } from "../api/landingFeatures.api";
import type { LandingTextField } from "../../homepage/landingEdit/landingEditContext";

/** The text an admin edits on one slot. A superset across sections so one shape
 *  backs every slot; only the fields the slot's section uses are ever read. */
export interface LandingDraftText {
  quote: string;
  cause: string;
  blurb: string;
  /** Homepage-only member subtitle. The empty string means "use the profile tagline". */
  subtitle: string;
  tags: string[];
}

/** What the admin did to the slot's homepage photo. `replaced` holds the uploaded
 *  work-image key the save sends and the local preview the editor shows. */
export type LandingPhotoDraft =
  | { kind: "saved" }
  | { kind: "replaced"; imageKey: string; previewUrl: string }
  | { kind: "cleared" };

export interface LandingSlotDraft {
  text: LandingDraftText;
  photo: LandingPhotoDraft;
  photoFraming: PhotoFraming | null;
}

/** Drafts by feature id. A slot with no entry has no pending edit. */
export type LandingDraftState = Readonly<Record<string, LandingSlotDraft>>;

export interface LandingDraftFieldError {
  field: LandingTextField;
  kind: "required" | "tooLong";
  max?: number;
}

export type LandingDraftAction =
  | {
      type: "setText";
      featureId: string;
      baseline: LandingSlotDraft;
      field: LandingTextField;
      value: string;
      profileTagline: string | null;
    }
  | {
      type: "setTags";
      featureId: string;
      baseline: LandingSlotDraft;
      tags: string[];
    }
  | {
      type: "setFraming";
      featureId: string;
      baseline: LandingSlotDraft;
      framing: PhotoFraming | null;
    }
  | {
      type: "replacePhoto";
      featureId: string;
      baseline: LandingSlotDraft;
      imageKey: string;
      previewUrl: string;
    }
  | {
      type: "clearPhoto";
      featureId: string;
      baseline: LandingSlotDraft;
      /** True when the save must send `photo: null` so the server copies
       *  the member's profile photo in: the slot holds a stored staff upload
       *  to replace, or it is empty and takes a fresh copy of the profile
       *  photo. False when the slot already shows its profile photo copy, or
       *  has nothing to copy; the slot then goes back to its baseline and
       *  drops any pending upload. */
      hasStoredPhoto: boolean;
    }
  | {
      type: "useProfileSubtitle";
      featureId: string;
      baseline: LandingSlotDraft;
    }
  | { type: "setSlot"; featureId: string; slot: LandingSlotDraft }
  | { type: "discardSlot"; featureId: string }
  | { type: "discardAll" };

export interface LandingDraftApi {
  section: LandingSection;
  drafts: LandingDraftState;
  effectiveFeatures: LandingFeatureVM[];
  dirtyFeatureIds: string[];
  errorsByFeatureId: Record<string, LandingDraftFieldError[]>;
  hasBlockingErrors: boolean;
  /** Not identity-stable: it changes with the features and drafts it reads,
   *  so call it during render and do not memoize on it. */
  textValue(featureId: string, field: LandingTextField): string;
  setText(featureId: string, field: LandingTextField, value: string): void;
  setTags(featureId: string, tags: string[]): void;
  setFraming(featureId: string, framing: PhotoFraming | null): void;
  replacePhoto(
    featureId: string,
    upload: { imageKey: string; previewUrl: string },
  ): void;
  /** Removes the stored landing photo; on a slot with none it restores the baseline. */
  clearPhoto(featureId: string): void;
  useProfileSubtitle(featureId: string): void;
  discardSlot(featureId: string): void;
  discardAll(): void;
  /** After a successful PATCH. `savedDraft` is the draft the PATCH was built
   *  from: edits made while it was in flight stay as the slot's draft. Revokes
   *  the saved draft's blob only when `shouldRevokePreview` and nothing shows it. */
  markSaved(
    featureId: string,
    options: { shouldRevokePreview: boolean; savedDraft: LandingSlotDraft },
  ): void;
}
