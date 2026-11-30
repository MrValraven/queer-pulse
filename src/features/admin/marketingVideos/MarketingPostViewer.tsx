import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  IconButton,
  Modal,
  SegmentedControl,
} from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  POST_LANGUAGES,
  isCarousel,
  type MarketingPost,
  type PostLanguage,
} from "./marketingFlyers.data";
import { MarketingPostSlides } from "./MarketingPostSlides";
import styles from "./MarketingPostViewer.module.css";

/** Keys that belong to a field the admin is typing in. */
function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

/**
 * Shows a feed post's slides at 4:5 before anyone downloads them, in English
 * or Portuguese. A carousel steps through its slides with the previous and
 * next buttons or the left and right arrow keys, and its position is read
 * out as it changes. Switching language keeps the slide in view.
 */
export function MarketingPostViewer({
  post,
  onClose,
}: {
  post: MarketingPost;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const title = t(`admin:marketingVideos.posts.${post.id}.title`);
  const [slide, setSlide] = useState(1);
  const [language, setLanguage] = useState<PostLanguage>("en");
  const isFirst = slide === 1;
  const isLast = slide === post.slides;

  const step = useCallback(
    (direction: -1 | 1) => {
      setSlide((current) =>
        Math.min(post.slides, Math.max(1, current + direction)),
      );
    },
    [post.slides],
  );

  useEffect(() => {
    if (!isCarousel(post)) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || isTypingTarget(event.target)) return;
      if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "ArrowRight") step(1);
      else return;
      event.preventDefault();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [post, step]);

  return (
    <Modal
      eyebrow={t("admin:marketingVideos.postCard.meta")}
      title={title}
      onClose={onClose}
    >
      <SegmentedControl
        className={styles.languages}
        label={t("admin:marketingVideos.viewer.language")}
        options={POST_LANGUAGES.map((option) => ({
          value: option,
          label: t(`admin:marketingVideos.viewer.languageOption.${option}`),
        }))}
        value={language}
        onChange={(picked) => {
          const next = POST_LANGUAGES.find((option) => option === picked);
          if (next) setLanguage(next);
        }}
      />
      <MarketingPostSlides
        post={post}
        slide={slide}
        language={language}
        title={title}
      />
      {isCarousel(post) && (
        <div className={styles.controls}>
          <IconButton
            aria-label={t("admin:marketingVideos.viewer.previous")}
            aria-disabled={isFirst || undefined}
            onClick={isFirst ? undefined : () => step(-1)}
          >
            <FiChevronLeft aria-hidden />
          </IconButton>
          <p className={styles.position} aria-live="polite">
            {t("admin:marketingVideos.viewer.position", {
              slide,
              total: post.slides,
            })}
          </p>
          <IconButton
            aria-label={t("admin:marketingVideos.viewer.next")}
            aria-disabled={isLast || undefined}
            onClick={isLast ? undefined : () => step(1)}
          >
            <FiChevronRight aria-hidden />
          </IconButton>
        </div>
      )}
    </Modal>
  );
}
