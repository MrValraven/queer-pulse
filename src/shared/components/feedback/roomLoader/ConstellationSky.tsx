import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useMediaQuery } from "../../../hooks";
import { mediaMax } from "../../../theme/breakpoints";
import {
  CONSTELLATION_SWIRL_DEG,
  CONSTELLATION_WAVE_AT_MS,
} from "./ConstellationLoader.data";
import { buildConstellation } from "./ConstellationLoader.geometry";
import styles from "./ConstellationLoader.module.css";

/** Below this width the orbit turns into a tall oval that fits a phone. */
const NARROW_QUERY = mediaMax("md");

const TONE_CLASS = {
  coral: styles.toneCoral,
  jade: styles.toneJade,
  violet: styles.toneViolet,
  gold: styles.toneGold,
  rose: styles.toneRose,
} as const;

/**
 * How many waves of hairlines have started: 0 until the loader is shown, then
 * one more at each CONSTELLATION_WAVE_AT_MS mark. The drawing keeps this clock
 * of its own so the finished web rests on screen before the exit.
 */
function useWaveClock(isRunning: boolean) {
  const [wave, setWave] = useState(0);
  useEffect(() => {
    if (!isRunning) return;
    const timers = CONSTELLATION_WAVE_AT_MS.map((startMs, waveIndex) =>
      window.setTimeout(() => setWave(waveIndex + 1), startMs),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [isRunning]);
  return wave;
}

interface ConstellationSkyProps {
  hasEntered: boolean;
}

/**
 * The drawing itself: the crowd flies in and settles round you, and each wave
 * draws one ring of hairlines outwards from the centre.
 */
export function ConstellationSky({ hasEntered }: ConstellationSkyProps) {
  const isNarrow = useMediaQuery(NARROW_QUERY);
  const wave = useWaveClock(hasEntered);
  const scene = useMemo(
    () => buildConstellation(isNarrow ? "narrow" : "wide"),
    [isNarrow],
  );

  return (
    <svg
      className={`${styles.sky} ${isNarrow ? styles.skyNarrow : styles.skyWide}`}
      viewBox={scene.viewBox}
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id="constellationYouGlow">
          <stop offset="0%" className={styles.glowStopCore} />
          <stop offset="100%" className={styles.glowStopEdge} />
        </radialGradient>
      </defs>

      <g className={styles.lines}>
        {scene.lines.map((line) => (
          <path
            key={line.key}
            d={line.path}
            pathLength={1}
            className={`${styles.line} ${line.isToYou ? styles.lineToYou : TONE_CLASS[line.tone]} ${wave >= line.wave ? styles.isDrawn : ""}`}
            style={{ "--line-delay": `${line.delayMs}ms` } as CSSProperties}
          />
        ))}
      </g>

      {scene.people.map((person) => (
        <g
          key={person.key}
          className={`${styles.drift} ${hasEntered ? styles.isSettled : ""}`}
          style={
            {
              "--drift-x": `${person.driftX.toFixed(0)}px`,
              "--drift-y": `${person.driftY.toFixed(0)}px`,
              "--drift-delay": `${person.driftDelayMs}ms`,
              "--swirl": `${CONSTELLATION_SWIRL_DEG}deg`,
            } as CSSProperties
          }
        >
          <g className={styles.swirl}>
            <g
              className={`${styles.person} ${TONE_CLASS[person.tone]} ${wave >= person.wave ? styles.isLinked : ""}`}
              style={
                { "--link-delay": `${person.linkDelayMs}ms` } as CSSProperties
              }
            >
              {person.isRing ? null : (
                <circle
                  className={styles.aura}
                  cx={person.x}
                  cy={person.y}
                  r={person.size * 2.6}
                />
              )}
              <circle
                className={styles.halo}
                cx={person.x}
                cy={person.y}
                r={person.size + 3}
              />
              <circle
                className={person.isRing ? styles.ringDot : styles.dot}
                cx={person.x}
                cy={person.y}
                r={person.size}
              />
            </g>
          </g>
        </g>
      ))}

      <g className={`${styles.you} ${hasEntered ? styles.isSettled : ""}`}>
        <circle className={styles.youGlow} r={62} />
        {hasEntered ? (
          <circle key={`ripple-${wave}`} className={styles.ripple} r={12} />
        ) : null}
        <circle className={styles.youRing} r={18} />
        <circle className={styles.youCore} r={10.5} />
      </g>
    </svg>
  );
}
