import type {
  VjAck,
  VjClientCommandFields,
  VjClientFrameMap,
  VjGoClipPayload,
  VjGoGeneratorPayload,
  VjReauthAck,
  VjRecallScenePayload,
  VjRemoteCommandName,
  VjResetLookPayload,
  VjScreenAdvancePayload,
  VjScreenIdentifyPayload,
  VjScreenStatusPayload,
  VjServerFrameMap,
  VjSetCountdownPayload,
  VjSetEffectsPayload,
  VjSetEventCardPayload,
  VjSetLogoPayload,
  VjSetMixPayload,
  VjSetOverlayPayload,
  VjSetPackPayload,
  VjSetRenderModePayload,
  VjSetScreenOverridePayload,
  VjSetShufflePayload,
  VjSetStrobePayload,
  VjSetTempoPayload,
  VjSetTransitionPayload,
  VjSetlistSelectPayload,
  VjSetlistSetLoopingPayload,
  VjSetlistSetPlayingPayload,
  VjSetlistStepPayload,
  VjSwapMixPayload,
} from "../../../shared/contracts/vj";

/** Payload types and the client frame map live in the contract (C 7.5);
 *  re-exported so importers of this file keep working. */
export type {
  VjClientCommandFields,
  VjClientFrameMap,
  VjSetPackPayload,
  VjGoClipPayload,
  VjGoGeneratorPayload,
  VjSetTransitionPayload,
  VjSetOverlayPayload,
  VjSetEffectsPayload,
  VjSetStrobePayload,
  VjSetShufflePayload,
  VjSetTempoPayload,
  VjSetMixPayload,
  VjSwapMixPayload,
  VjSetScreenOverridePayload,
  VjResetLookPayload,
  VjRecallScenePayload,
  VjSetlistSelectPayload,
  VjSetlistStepPayload,
  VjSetlistSetPlayingPayload,
  VjSetlistSetLoopingPayload,
  VjSetCountdownPayload,
  VjSetLogoPayload,
  VjSetEventCardPayload,
  VjScreenIdentifyPayload,
  VjSetRenderModePayload,
  VjScreenAdvancePayload,
  VjScreenStatusPayload,
};

/** v1 names, kept for importers. */
export type VjCommandStamp = VjClientCommandFields;
export type VjAdvancePayload = VjScreenAdvancePayload;

/** Every acked frame; screen:status goes through sendScreenStatus. */
export type VjClientFrameName = keyof VjClientFrameMap;
/** The 22 stamped remote commands (C 9.3). */
export type VjCommandFrameName = VjRemoteCommandName;
export type VjClientPayload<Name extends VjClientFrameName> =
  VjClientFrameMap[Name]["payload"];
/** A command's payload without its stamp. */
export type VjCommandPatch<Name extends VjCommandFrameName> = Omit<
  VjClientPayload<Name>,
  keyof VjClientCommandFields
>;
export type VjAckFor<Name extends VjClientFrameName> =
  Name extends "session:reauth"
    ? VjReauthAck
    : VjAck<VjClientFrameMap[Name]["success"]>;

/** The server frames the stage hands to its listeners: every
 *  `VjServerFrameMap` entry except `exception`, which the socket layer
 *  answers itself. */
type VjListenedServerFrameName = Exclude<keyof VjServerFrameMap, "exception">;

/** One `{ event, payload }` member per listened server frame. */
export type VjServerFrame = {
  [Name in VjListenedServerFrameName]: {
    event: Name;
    payload: VjServerFrameMap[Name];
  };
}[VjListenedServerFrameName];
