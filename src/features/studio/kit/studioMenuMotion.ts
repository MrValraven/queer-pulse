/** Keeps a StudioMenu fade (the panel, a flyout, a drill-down list) on
 *  motion's own frame loop. Pass it as `onUpdate` on the `m.div`.
 *
 *  Motion hands an opacity tween to a Web Animation when it can. When that
 *  ends, motion cancels it at once but writes the end value inline only on
 *  its next frame, so for one painted frame the element is back at its
 *  inline start value: a closing panel or an outgoing list pops back to 1,
 *  an opening one dips to 0. Motion never hands a value to a Web Animation
 *  while `onUpdate` is set, so every frame of the fade, the last one too,
 *  is written inline as it runs. The scale and slide already run on the
 *  frame loop (motion accelerates only a whole `transform`). */
export const runFadeOnFrameLoop = () => undefined;
