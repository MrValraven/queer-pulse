import type { CSSProperties, RefObject } from "react";
import { SegmentedControl } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { formatItemDate } from "../../../shared/lib/date";
import { cx } from "../../../shared/lib/cx";
import type { SubprofileItemView } from "../api/subprofiles.adapters";
import { WorkRightsFooter } from "../rights/WorkRightsFooter";
import { PoemBlocksView } from "./PoemBlocksView";
import type { PoemReaderFolioVersions } from "./PoemReaderFolioVersions";
import styles from "./PoemReaderFolioContent.module.css";

export interface PoemReaderFolioContentProps {
  item: SubprofileItemView;
  authorName: string;
  /** True when the contents rail is shown on wide screens: its heading names
   *  the poet there, so the byline here is kept for narrow screens only. */
  hasContentsRail: boolean;
  versionState: PoemReaderFolioVersions;
  /** The reader's verse size multiplier, from `usePoemTextSize`. */
  textScale: number;
  titleRef: RefObject<HTMLHeadingElement | null>;
}

/**
 * One poem as a book page, left aligned on the verse column: the title, one
 * italic line of subtitle and date, the byline when no contents rail names
 * the poet, the translation tabs, the verse at the reader's chosen size, and
 * the colophon with collaborators and rights.
 */
export function PoemReaderFolioContent({
  item,
  authorName,
  hasContentsRail,
  versionState,
  textScale,
  titleRef,
}: PoemReaderFolioContentProps) {
  const { t, language } = useTranslation();
  const { versions, activeIndex, activeVersion, chooseVersion } = versionState;
  const formattedDate = item.date ? formatItemDate(item.date, language) : "";
  const meta = [item.subtitle, formattedDate].filter(Boolean).join(" · ");
  const verseStyle = { "--poem-scale": textScale } as CSSProperties;

  return (
    <article className={styles.content}>
      <header className={styles.head}>
        <h2 ref={titleRef} className={styles.title}>
          {item.title}
        </h2>
        {meta && <p className={styles.meta}>{meta}</p>}
        {authorName && (
          <p
            className={cx(
              styles.byline,
              hasContentsRail && styles.bylineBesideRail,
            )}
          >
            {t("subprofiles:poem.reader.byName", { name: authorName })}
          </p>
        )}
      </header>
      {versions.length > 1 && (
        <SegmentedControl
          className={styles.versions}
          label={t("subprofiles:poem.versions.readerAria")}
          options={versions.map((version, index) => ({
            value: version.id,
            label:
              version.label.trim() ||
              t("subprofiles:poem.versions.untitled", { index: index + 1 }),
          }))}
          value={activeVersion.id}
          onChange={chooseVersion}
        />
      )}
      {/* Keyed on the version, so switching translation fades the verse in. */}
      <div key={activeVersion.id} className={styles.verse} style={verseStyle}>
        <PoemBlocksView
          blocks={activeVersion.blocks}
          description={activeIndex === 0 ? item.description : undefined}
        />
      </div>
      <footer className={styles.colophon}>
        {item.collaborators.length > 0 && (
          <p className={styles.collaborators}>
            {t("subprofiles:poem.reader.withLabel", {
              names: item.collaborators
                .map((collaborator) => collaborator.name)
                .join(", "),
            })}
          </p>
        )}
        <WorkRightsFooter
          createdAtISO={item.createdAt}
          variant="colophon"
          latestISO={item.createdAt}
        />
      </footer>
    </article>
  );
}
