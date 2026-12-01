import { useId, useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { Button, Collapse, Reveal } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { MANIFESTO_HEADING_ID, manifestoAssurances } from "./Manifesto.data";
import type { ManifestoDigestId } from "./manifestoDigests.data";
import styles from "./ManifestoStatement.module.css";

interface ManifestoStatementProps {
  /** Opens "Where we stand" ("stand") or "How we keep QueerPulse safe" ("safety")
   *  in place; the dialog itself lives in Manifesto.tsx. */
  onOpenDigest: (digestId: ManifestoDigestId) => void;
}

/**
 * The manifesto: the lead set large across the full width, the supporting
 * copy in two columns under it beside the safety link, and the five
 * assurances as a numbered accordion below a cream hairline.
 */
export function ManifestoStatement({ onOpenDigest }: ManifestoStatementProps) {
  const { t } = useTranslation();

  return (
    <div className={`wrap ${styles.statement}`}>
      <Reveal className={styles.label}>{t("homepage:manifesto.label")}</Reveal>
      {/* A programmatic-only focus target, for the hero's link here. */}
      <Reveal
        as="h2"
        id={MANIFESTO_HEADING_ID}
        tabIndex={-1}
        className={styles.lead}
        delay={60}
      >
        <Translation
          i18nKey="homepage:manifesto.lead"
          components={{ em: <em /> }}
        />
      </Reveal>

      {/* Two columns of whole paragraphs: why and how on the left, then what
          follows from it on the right, so both columns end level. */}
      <div className={styles.text}>
        <Reveal className={styles.column} delay={120}>
          <p className={styles.body}>{t("homepage:manifesto.body1")}</p>
          <p className={styles.body}>{t("homepage:manifesto.body2")}</p>
        </Reveal>
        <Reveal className={styles.column} delay={180}>
          <p className={styles.body}>{t("homepage:manifesto.body3")}</p>
          <p className={styles.body}>
            <Translation
              i18nKey="homepage:manifesto.body4"
              components={{
                a: (
                  // eslint-disable-next-line jsx-a11y/control-has-associated-label -- <button> is an element template; <Translation> clones it with the link text at render time.
                  <button
                    type="button"
                    className={styles.bodyLink}
                    onClick={() => onOpenDigest("stand")}
                  />
                ),
              }}
            />
          </p>
        </Reveal>
      </div>

      <StatementAssurances />
      {/* The safety summary closes the five promises it expands on. */}
      <Reveal className={styles.closing} delay={120}>
        <Button
          variant="ghost-dark"
          className={styles.closingButton}
          onClick={() => onOpenDigest("safety")}
        >
          {t("homepage:manifesto.safetyCta")}
        </Button>
      </Reveal>
    </div>
  );
}

/** The five assurances as a numbered accordion, one row open at a time. */
function StatementAssurances() {
  const { t } = useTranslation();
  const idPrefix = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function toggleRow(index: number) {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  }

  return (
    <ol className={styles.assurances}>
      {manifestoAssurances.map((assurance, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${idPrefix}-trigger-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;
        const rowNumber = String(index + 1).padStart(2, "0");
        return (
          <Reveal
            as="li"
            key={assurance.titleKey}
            className={`${styles.assurance} ${isOpen ? styles.assuranceOpen : ""}`}
            delay={index * 70}
          >
            <h3 className={styles.assuranceHeading}>
              <button
                type="button"
                id={triggerId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleRow(index)}
              >
                <span className={styles.number} aria-hidden>
                  {rowNumber}
                </span>
                <span className={styles.icon} aria-hidden>
                  {assurance.icon}
                </span>
                <span className={styles.title}>{t(assurance.titleKey)}</span>
                <span className={styles.toggleIcon} aria-hidden>
                  {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
              </button>
            </h3>
            <div id={panelId} className={styles.panel}>
              <Collapse isOpen={isOpen}>
                <p className={styles.description}>
                  {t(assurance.descriptionKey)}
                </p>
              </Collapse>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
