import { useId } from "react";
import { Collapse } from "../../../shared/components/ui/Collapse";
import { Toggle } from "../../../shared/components/ui/Controls";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import styles from "./QuizshowRemote.module.css";
import rosterStyles from "./QuizshowRemoteRoster.module.css";

/**
 * "Count this game" on the podium of an event game fewer than two players
 * took part in. Finishing sends the choice with the command, and the server
 * gives the game an event game number (and that number's badges) only when it
 * is on, so a host's trial run leaves game 1 for the real game.
 */
export function QuizshowRemoteCountGame({
  isOpen,
  shouldCountGame,
  onChange,
}: {
  isOpen: boolean;
  shouldCountGame: boolean;
  onChange: (shouldCountGame: boolean) => void;
}) {
  const { t } = useTranslation();
  const switchId = useId();
  const hintId = useId();
  return (
    <Collapse isOpen={isOpen}>
      <div className={rosterStyles.switchRow} data-count-game="">
        <div className={rosterStyles.switchText}>
          <label htmlFor={switchId} className={rosterStyles.switchLabel}>
            {t("quizshow:remote.countGame.label")}
          </label>
          <span id={hintId} className={styles.hint}>
            {t("quizshow:remote.countGame.hint")}
          </span>
        </div>
        <Toggle
          id={switchId}
          aria-describedby={hintId}
          checked={shouldCountGame}
          onChange={onChange}
        />
      </div>
    </Collapse>
  );
}
