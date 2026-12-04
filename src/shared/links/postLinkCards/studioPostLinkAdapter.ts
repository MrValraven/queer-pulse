import { isOwnStudioUrl } from "../../../features/messages/internalLinkTargets";
import {
  findStudioLink,
  parseStudioLink,
  type StudioLinkTarget,
} from "../../../features/studio/share/studioLinkTarget";
import {
  splitStudioPostText,
  splitStudioSummaryText,
  type StudioPostText,
} from "../../../features/studio/share/studioPostText";
import { studioShareLabelKey } from "../../../features/studio/share/studioShareLabel";
import type {
  PostLinkAdapter,
  PostLinkSplitOfKind,
  StudioPostLink,
} from "./postLink.types";

function studioLinkOf(target: StudioLinkTarget | null): StudioPostLink | null {
  return target ? { kind: "studio", target } : null;
}

function studioSplitOf(split: StudioPostText): PostLinkSplitOfKind<"studio"> {
  return { link: studioLinkOf(split.target), visibleText: split.visibleText };
}

/** The Studio link kind: the grammar in `studioLinkTarget.ts`, the text
 *  rules in `studioPostText.ts`. */
export const studioPostLinkAdapter: PostLinkAdapter<"studio"> = {
  kind: "studio",
  split: (text, isMarkdown) =>
    studioSplitOf(splitStudioPostText(text, { isMarkdown })),
  splitSummary: (summary, serverPath) =>
    studioSplitOf(splitStudioSummaryText(summary, serverPath)),
  find: (text) => {
    const match = findStudioLink(text);
    return match ? { kind: "studio", match } : null;
  },
  linkForUrl: (url) => studioLinkOf(parseStudioLink(url)),
  isOwnUrl: isOwnStudioUrl,
  labelKey: (link) => studioShareLabelKey(link.target.kind),
};
