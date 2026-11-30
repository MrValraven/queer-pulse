import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiAlertCircle, FiLayers } from "react-icons/fi";
import { Collapse } from "../../../shared/components/ui";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import {
  MarketingDownloadCard,
  type MarketingDownload,
} from "./MarketingDownloadCard";
import {
  POST_LANGUAGES,
  flyerPreviewSize,
  flyerPreviewUrl,
  isCarousel,
  postImageDownloadName,
  postSlideUrl,
  type MarketingPost,
} from "./marketingFlyers.data";
import flyerStyles from "./MarketingFlyers.module.css";
import { MarketingPostViewer } from "./MarketingPostViewer";
import styles from "./MarketingVideos.module.css";
import { usePostSlidesZip, type PostZipProblem } from "./usePostSlidesZip";

/**
 * One Instagram feed post: its first slide, what it is, and its images in
 * English and Portuguese. View opens the slide viewer, which plays its exit
 * through AnimatePresence. A one-slide post downloads its PNG straight away;
 * a carousel's buttons zip every slide of that language in the browser and
 * save the ZIP, and say why when a slide could not be fetched.
 */
export function MarketingPostCard({ post }: { post: MarketingPost }) {
  const { t } = useTranslation();
  const { zippingLanguages, problem, isProblemShown, downloadZip } =
    usePostSlidesZip(post);
  const title = t(`admin:marketingVideos.posts.${post.id}.title`);
  const previewSize = flyerPreviewSize(post.format);
  const kind = isCarousel(post) ? "carousel" : "single";
  const [isViewing, setIsViewing] = useState(false);

  const downloads: MarketingDownload[] = POST_LANGUAGES.map((language) =>
    isCarousel(post)
      ? {
          key: language,
          onDownload: () => void downloadZip(language),
          isBusy: zippingLanguages.has(language),
          label: t(
            `admin:marketingVideos.postCard.download.carousel.${language}`,
          ),
          busyLabel: t(`admin:marketingVideos.postCard.zipping.${language}`),
        }
      : {
          key: language,
          href: postSlideUrl(post.id, 1, language),
          fileName: postImageDownloadName(post.id, language),
          label: t(
            `admin:marketingVideos.postCard.download.single.${language}`,
          ),
        },
  );

  return (
    <>
      <MarketingDownloadCard
        headingId={`marketing-post-${post.id}`}
        title={title}
        meta={t("admin:marketingVideos.postCard.meta")}
        summary={t(`admin:marketingVideos.posts.${post.id}.summary`)}
        preview={{
          src: flyerPreviewUrl(post.id),
          width: previewSize.width,
          height: previewSize.height,
          alt: t(`admin:marketingVideos.postCard.previewAlt.${kind}`, {
            title,
          }),
        }}
        view={{
          onView: () => setIsViewing(true),
          label: t(`admin:marketingVideos.postCard.view.${kind}`),
        }}
        note={
          isCarousel(post) && (
            <p className={styles.cardNote}>
              <FiLayers aria-hidden />
              {t("admin:marketingVideos.postCard.slides", {
                count: post.slides,
              })}
            </p>
          )
        }
        downloads={downloads}
        footer={
          <Collapse isOpen={isProblemShown && problem !== null}>
            {problem && <PostZipProblemLine problem={problem} />}
          </Collapse>
        }
      />
      <AnimatePresence>
        {isViewing && (
          <MarketingPostViewer
            key="viewer"
            post={post}
            onClose={() => setIsViewing(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/** Why the last ZIP failed, naming the slide and the cause. */
function PostZipProblemLine({ problem }: { problem: PostZipProblem }) {
  const { t } = useTranslation();
  const { failure } = problem;
  const language = t(
    `admin:marketingVideos.postCard.language.${problem.language}`,
  );
  return (
    <p className={flyerStyles.postError} role="alert">
      <FiAlertCircle aria-hidden />
      {t(`admin:marketingVideos.postCard.error.${failure.reason}`, {
        language,
        slide: "slide" in failure ? failure.slide : undefined,
        file: failure.reason === "missing" ? failure.file : undefined,
        status: failure.reason === "status" ? failure.status : undefined,
      })}
    </p>
  );
}
