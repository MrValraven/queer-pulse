/** The gesture-critical audio work the always-loaded player shell runs inside
 *  a click, before the lazy engine chunk exists. iOS Safari starts audio only
 *  inside a user gesture, so the shell primes the decks and opens the
 *  AudioContext here, and the engine adopts that context when it loads.
 *  Lives in the entry chunk: keep it tiny and free of engine imports. */

let pendingAudioContext: AudioContext | null = null;

function readAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === "undefined") return null;
  const scope = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return scope.AudioContext ?? scope.webkitAudioContext ?? null;
}

/** Mirrors the engine's primeDecks: a muted play and pause on every empty,
 *  paused deck, so a later handover can start the idle deck on its own. A
 *  deck holding a source is left alone (the gesture's own play reaches it). */
function primeDeckElements(
  deckElements: readonly (HTMLAudioElement | null)[],
): void {
  for (const element of deckElements) {
    if (!element) continue;
    if (element.getAttribute("src") || !element.paused) continue;
    const wasMuted = element.muted;
    element.muted = true;
    const playAttempt = element.play();
    element.pause();
    element.muted = wasMuted;
    void Promise.resolve(playAttempt).catch(() => undefined);
  }
}

function openPendingAudioContext(): void {
  if (!pendingAudioContext) {
    const AudioContextConstructor = readAudioContextConstructor();
    if (!AudioContextConstructor) return;
    pendingAudioContext = new AudioContextConstructor();
  }
  void Promise.resolve(pendingAudioContext.resume()).catch(() => undefined);
}

/** Synchronous, for the click itself; never throws. */
export function primeStudioGesture(
  deckElements: readonly (HTMLAudioElement | null)[],
  options: { withAudioContext: boolean },
): void {
  try {
    primeDeckElements(deckElements);
  } catch {
    // A deck that refuses the prime still plays from the engine's own gesture.
  }
  if (!options.withAudioContext) return;
  try {
    openPendingAudioContext();
  } catch {
    // No context: the engine builds its own or falls back to plain mode.
  }
}

/** Hands the primed context to the engine once, then forgets it. */
export function takePrimedStudioAudioContext(): AudioContext | null {
  const primedAudioContext = pendingAudioContext;
  pendingAudioContext = null;
  return primedAudioContext;
}
