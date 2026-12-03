import { useMemo } from "react";
import { useInAppLinkRegion } from "../../shared/links/useInAppLinkRouting";
import type { ArticleBlock, ArticleImageTint } from "./api/pieces.api";
import { Avatar, ImageSlot } from "../../shared/components/ui";
import type { ImageSlotTint } from "../../shared/components/ui/ImageSlot";
import { initialsFromName } from "../../shared/lib/initials";
import { sanitizeArticleHtml } from "../../shared/components/richText/sanitizeArticleHtml";
import { articleHeadingAnchorId } from "./articleOutline";
import styles from "./ArticleBlockView.module.css";

/** `ImageSlotTint` has no "violet" (it mirrors `AvatarTint`) — same fallback
 * the block editor's own preview uses (`ArticleBlockKindFields.tsx`). */
function toImageSlotTint(tint: ArticleImageTint): ImageSlotTint {
  return tint === "violet" ? "default" : tint;
}

/**
 * Renders one typed article `block` read-only, for the public article
 * reader. Every `html` field (rich text authored via the editor's
 * `execCommand`-based `RichText` surface) is run through
 * `sanitizeArticleHtml` before `dangerouslySetInnerHTML` — never rendered
 * raw. Plain-string fields (`cite`, `credit`, `who`, stat `value`/`label`)
 * are rendered as text as usual, no sanitization needed.
 *
 * Every element carrying that html is marked `data-member-text`: the writer
 * typed its <em>/<i>, so it keeps its italic (global rule in base.css).
 *
 * No editing affordances here — that's `desk/editor/ArticleBlockEditor.tsx`.
 * Visuals port the design's `.blk-*` classes (`ArticleBlockView.module.css`).
 */
export function ArticleBlockView({ block }: { block: ArticleBlock }) {
  // Sanitizing is real DOM-parsing work (`sanitizeArticleHtml` builds a
  // detached element per call) — memoize per block so a parent re-render
  // (e.g. sibling state changing) doesn't re-sanitize every block's HTML.
  // `block.html`/`.caption`/`.q` only exist on some union members, so each
  // raw value is narrowed to `undefined` for the kinds that lack it; the
  // hooks themselves always run in the same order regardless of `block.kind`.
  const rawHtml = "html" in block ? block.html : undefined;
  const rawCaption = block.kind === "image" ? block.caption : undefined;
  const rawQuestion = block.kind === "qa" ? block.q : undefined;

  const sanitizedHtml = useMemo(
    () => (rawHtml !== undefined ? sanitizeArticleHtml(rawHtml) : ""),
    [rawHtml],
  );
  const sanitizedCaption = useMemo(
    () => (rawCaption ? sanitizeArticleHtml(rawCaption) : ""),
    [rawCaption],
  );
  const sanitizedQuestion = useMemo(
    () => (rawQuestion !== undefined ? sanitizeArticleHtml(rawQuestion) : ""),
    [rawQuestion],
  );
  // `sanitizeArticleHtml` forces `target="_blank"` on every link, which an
  // installed PWA hands to the system browser. This ref, passed to every
  // element carrying sanitized HTML, routes a plain click on a link into
  // QueerPulse inside the app.
  const inAppLinkRegionRef = useInAppLinkRegion<HTMLElement>();

  switch (block.kind) {
    case "paragraph":
      return (
        <p
          className={block.lead ? `${styles.p} ${styles.lead}` : styles.p}
          ref={inAppLinkRegionRef}
          data-member-text=""
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      );

    case "heading":
      return (
        // PRD-113: the anchor the reader's contents list jumps to, keyed on
        // the block's own stable id.
        <h2
          id={articleHeadingAnchorId(block.id)}
          className={styles.h}
          ref={inAppLinkRegionRef}
          data-member-text=""
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      );

    case "pullQuote":
      return (
        <blockquote
          className={styles.pull}
          ref={inAppLinkRegionRef}
          data-member-text=""
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      );

    case "quote":
      return (
        <blockquote className={styles.quote}>
          <p
            ref={inAppLinkRegionRef}
            data-member-text=""
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          />
          {/* DES-100: the cite is the speaker's name on its own. The
              house copy rule bans the em dash, and a hardcoded one here put a
              glyph in front of every attributed quote in the magazine. */}
          {block.cite && <cite className={styles.cite}>{block.cite}</cite>}
        </blockquote>
      );

    case "image":
      return (
        <figure className={styles.figure}>
          <ImageSlot
            src={block.src}
            alt={block.alt}
            tint={toImageSlotTint(block.tint)}
            height={340}
            radius={14}
            placeholder={block.alt}
          />
          {(block.caption || block.credit) && (
            <figcaption className={styles.figCaption}>
              {block.caption && (
                <span
                  ref={inAppLinkRegionRef}
                  data-member-text=""
                  dangerouslySetInnerHTML={{ __html: sanitizedCaption }}
                />
              )}
              {block.credit && (
                <span className={styles.credit}>{block.credit}</span>
              )}
            </figcaption>
          )}
        </figure>
      );

    case "qa":
      return (
        <div className={styles.qa}>
          <p
            className={styles.q}
            ref={inAppLinkRegionRef}
            data-member-text=""
            dangerouslySetInnerHTML={{ __html: sanitizedQuestion }}
          />
          <div className={styles.a}>
            <Avatar
              initials={initialsFromName(block.who, "?")}
              size={32}
              name={block.who}
            />
            <div className={styles.aBody}>
              {block.who && <div className={styles.who}>{block.who}</div>}
              <p
                className={styles.answer}
                ref={inAppLinkRegionRef}
                data-member-text=""
                dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
              />
            </div>
          </div>
        </div>
      );

    case "stats":
      return (
        <div className={styles.stats}>
          {block.items.map((item, index) => (
            <div className={styles.stat} key={index}>
              <span className={styles.statValue}>{item.value}</span>
              <span className={styles.statLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      );

    default: {
      // Exhaustiveness guard: TypeScript rejects an unhandled ArticleBlock
      // member here at compile time (mirrors ArticleBlockEditor.tsx).
      const exhaustive: never = block;
      return exhaustive;
    }
  }
}
