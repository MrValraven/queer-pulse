import { useCallback, useState } from "react";
import { downloadBlobFile } from "../../../shared/lib/downloadBlob";
import {
  postZipDownloadName,
  type MarketingPost,
  type PostLanguage,
} from "./marketingFlyers.data";
import {
  buildPostZip,
  postZipFailureOf,
  type PostZipFailure,
} from "./postSlidesZip";

/** The last ZIP that failed, and the language it was for. */
export interface PostZipProblem {
  language: PostLanguage;
  failure: PostZipFailure;
}

/**
 * Zips a carousel's slides in one language and saves the ZIP. Each language
 * zips on its own, so both can run at once. Starting one hides the last
 * failure, and a new failure replaces it. The failure itself is kept while
 * hidden, so its line still has its words while it folds away.
 */
export function usePostSlidesZip(post: MarketingPost) {
  const [zippingLanguages, setZippingLanguages] = useState<
    ReadonlySet<PostLanguage>
  >(() => new Set());
  const [problem, setProblem] = useState<PostZipProblem | null>(null);
  const [isProblemShown, setIsProblemShown] = useState(false);

  const downloadZip = useCallback(
    async (language: PostLanguage) => {
      setIsProblemShown(false);
      setZippingLanguages((current) => new Set(current).add(language));
      try {
        const zip = await buildPostZip(post, language);
        downloadBlobFile(postZipDownloadName(post.id, language), zip);
      } catch (error) {
        setProblem({ language, failure: postZipFailureOf(error) });
        setIsProblemShown(true);
      } finally {
        setZippingLanguages((current) => {
          const next = new Set(current);
          next.delete(language);
          return next;
        });
      }
    },
    [post],
  );

  return { zippingLanguages, problem, isProblemShown, downloadZip };
}
