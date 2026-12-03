import { useId, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useMotionPrefs } from "../../../app/providers/motionPrefs";
import { FiCheck, FiCopy, FiPlus } from "react-icons/fi";
import { Button, Collapse, tabPanelProps } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { AdminTabs, type AdminTab } from "../ui";
import {
  MARKETING_MESSAGE_BODY_FIELD,
  type MarketingMessageDTO,
  type MarketingMessageLanguage,
} from "../api/marketingMessages.api";
import { filledLanguagesOf } from "./marketingMessageEditor.utils";
import { useMarketingMessageCopy } from "./useMarketingMessageCopy";
import styles from "./AdminMarketingMessages.module.css";

const LANGUAGES: MarketingMessageLanguage[] = ["en", "pt"];
const KEY = "admin:marketingMessages.card";

/**
 * Passed as `onUpdate` to the fading Copy slot. Motion 11 hands an opacity
 * fade to the browser and writes the end value one frame late, so one frame
 * flashes the old opacity; any `onUpdate` keeps the element on Motion's own
 * frame loop, which writes the last value in the frame the fade ends.
 */
function keepOnFrameLoop() {
  // The prop's presence is the switch; nothing needs the values.
}

/**
 * The English / Português tabs of one message, the active text with its
 * paragraphs kept (`white-space: pre-wrap`) and the Copy text button. An
 * empty language never offers Copy: it names the missing version and offers
 * to add it, which opens the editor on that field.
 */
export function MarketingMessageLanguagePanel({
  message,
  onAddLanguage,
}: {
  message: MarketingMessageDTO;
  onAddLanguage: (language: MarketingMessageLanguage) => void;
}) {
  const { t } = useTranslation();
  const tabsId = useId();
  const [activeLanguage, setActiveLanguage] =
    useState<MarketingMessageLanguage>(
      () => filledLanguagesOf(message)[0] ?? "en",
    );
  const { reducedMotion } = useMotionPrefs();
  const { copyText, isCopied, hasCopyFailed, clearCopyFailure } =
    useMarketingMessageCopy();
  const activeText = message[MARKETING_MESSAGE_BODY_FIELD[activeLanguage]];

  const tabs: AdminTab[] = LANGUAGES.map((language) => {
    const isEmpty = !message[MARKETING_MESSAGE_BODY_FIELD[language]];
    return {
      id: language,
      label: t(`${KEY}.tabs.${language}`),
      ...(isEmpty
        ? {
            countLabel: t(`${KEY}.tabs.emptyMarker`),
            countAriaLabel: t(`${KEY}.tabs.emptyMarkerAria`),
          }
        : {}),
    };
  });

  return (
    <div className={styles.languagePanel}>
      <div className={styles.languageBar}>
        <AdminTabs
          idPrefix={tabsId}
          tabs={tabs}
          active={activeLanguage}
          onChange={(id) => {
            setActiveLanguage(id as MarketingMessageLanguage);
            clearCopyFailure();
          }}
          label={t(`${KEY}.tabs.label`, { title: message.title })}
          className={styles.languageTabs}
        />
        <AnimatePresence initial={false}>
          {activeText && (
            <m.div
              key="copy"
              className={styles.copySlot}
              onUpdate={keepOnFrameLoop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className={styles.copyButton}
                data-copied={isCopied || undefined}
                onClick={() => void copyText(activeText)}
              >
                <span className={styles.copyFaces}>
                  <span className={styles.copyFace} aria-hidden={isCopied}>
                    <FiCopy aria-hidden />
                    {t(`${KEY}.copy`)}
                  </span>
                  <span className={styles.copyFaceDone} aria-hidden={!isCopied}>
                    <FiCheck aria-hidden />
                    {t(`${KEY}.copied`)}
                  </span>
                </span>
              </Button>
            </m.div>
          )}
        </AnimatePresence>
        <span className="visuallyHidden" role="status">
          {isCopied ? t(`${KEY}.copiedAnnouncement`) : ""}
        </span>
      </div>

      <Collapse isOpen={hasCopyFailed && Boolean(activeText)}>
        <p className={styles.copyError} role="alert">
          {t(`${KEY}.copyBlocked`)}
        </p>
      </Collapse>

      <div
        key={activeLanguage}
        className={styles.languageBody}
        {...tabPanelProps(tabsId, activeLanguage)}
      >
        {activeText ? (
          <p className={styles.bodyText}>{activeText}</p>
        ) : (
          <div className={styles.emptyLanguage}>
            <p className={styles.emptyLanguageText}>
              {t(`${KEY}.emptyLanguage.${activeLanguage}`)}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddLanguage(activeLanguage)}
            >
              <FiPlus aria-hidden />
              {t(`${KEY}.addLanguage.${activeLanguage}`)}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
