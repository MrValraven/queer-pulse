import { FiAlertCircle } from "react-icons/fi";
import { Spinner } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  POST_SLIDE_SIZE,
  postSlideUrl,
  type MarketingPost,
  type PostLanguage,
} from "./marketingFlyers.data";
import styles from "./MarketingPostViewer.module.css";
import { usePostSlideLoads } from "./usePostSlideLoads";

/**
 * The viewer's 4:5 stage. Only the visible slide and its neighbours have an
 * <img>, so a carousel's full-size PNGs load as the admin moves through it
 * and the next one is ready before it is asked for. The slides sit on top
 * of each other and the visible one fades in over the last. A slide that
 * fails says which one, in which language, and why.
 */
export function MarketingPostSlides({
  post,
  slide,
  language,
  title,
}: {
  post: MarketingPost;
  /** The visible slide, counted from 1. */
  slide: number;
  language: PostLanguage;
  title: string;
}) {
  const { t } = useTranslation();
  const { loadedUrls, failures, markLoaded, markFailed } = usePostSlideLoads();
  const languageName = t(`admin:marketingVideos.postCard.language.${language}`);
  const nearbySlides = [slide - 1, slide, slide + 1].filter(
    (nearby) => nearby >= 1 && nearby <= post.slides,
  );
  const visibleUrl = postSlideUrl(post.id, slide, language);
  const failure = failures.get(visibleUrl);
  const isLoading = !loadedUrls.has(visibleUrl) && !failure;

  return (
    <div className={styles.stage}>
      {nearbySlides.map((nearby) => {
        const url = postSlideUrl(post.id, nearby, language);
        const isVisible = nearby === slide;
        return (
          <img
            key={url}
            className={styles.slide}
            data-visible={isVisible || undefined}
            src={url}
            width={POST_SLIDE_SIZE.width}
            height={POST_SLIDE_SIZE.height}
            alt={
              isVisible
                ? t("admin:marketingVideos.viewer.slideAlt", {
                    slide: nearby,
                    title,
                    language: languageName,
                  })
                : ""
            }
            aria-hidden={isVisible ? undefined : true}
            decoding="async"
            onLoad={() => markLoaded(url)}
            onError={() => void markFailed(url)}
          />
        );
      })}
      {isLoading && (
        <span className={styles.loading}>
          <Spinner />
        </span>
      )}
      {failure && (
        <p key={visibleUrl} className={styles.error} role="alert">
          <FiAlertCircle aria-hidden />
          {t(`admin:marketingVideos.viewer.error.${failure.reason}`, {
            slide,
            language: languageName,
            file: visibleUrl,
            status: failure.reason === "status" ? failure.status : undefined,
          })}
        </p>
      )}
    </div>
  );
}
