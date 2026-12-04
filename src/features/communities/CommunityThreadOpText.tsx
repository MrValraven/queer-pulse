import { MarkdownLite } from "../../shared/markdown";
import { splitPostLinks } from "../../shared/links/postLinkCards/postLinkCards";
import { PostLinkCardList } from "../../shared/links/postLinkCards/PostLinkCardList";
import detail from "./CommunityDetailPage.module.css";
import styles from "./CommunityThreadOpText.module.css";

/** A discussion's opening post as written, formatting included, with a shared
 *  Studio link taken out of the words and shown as its card under them. The
 *  body is markdown-lite, so a markdown link around that link stays whole. */
export function CommunityThreadOpText({ text }: { text: string }) {
  // One card per kind, Studio then Cinema, each out of the words.
  const { visibleText, links } = splitPostLinks(text);
  return (
    <>
      {visibleText && (
        <div className={`${detail.postText} ${styles.markdownBody}`}>
          <MarkdownLite text={visibleText} />
        </div>
      )}
      <PostLinkCardList links={links} />
    </>
  );
}
