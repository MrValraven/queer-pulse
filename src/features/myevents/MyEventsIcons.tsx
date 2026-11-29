/* The card, tool and menu icons, as reusable elements. All are react-icons
   (Feather, plus Lucide's ticket, which Feather lacks), drawn in currentColor
   and sized by the surrounding CSS (`.tool-btn svg`, `.mm-item svg`, etc.).
   Use as `{Icons.bell}` (elements, not components). */
import type { ReactNode } from "react";
import {
  FiBell,
  FiCalendar,
  FiCheck,
  FiEdit2,
  FiFlag,
  FiHeart,
  FiHelpCircle,
  FiInfo,
  FiLink,
  FiLogOut,
  FiMessageCircle,
  FiMessageSquare,
  FiMoreHorizontal,
  FiPlus,
  FiRotateCcw,
  FiShare,
  FiSlash,
  FiUserPlus,
  FiX,
} from "react-icons/fi";
import { LuTicket } from "react-icons/lu";

export const Icons: Record<string, ReactNode> = {
  bell: <FiBell aria-hidden />,
  edit: <FiEdit2 aria-hidden />,
  x: <FiX aria-hidden />,
  leave: <FiLogOut aria-hidden />,
  heart: <FiHeart aria-hidden />,
  plus: <FiPlus aria-hidden />,
  cal: <FiCalendar aria-hidden />,
  check: <FiCheck aria-hidden />,
  info: <FiInfo aria-hidden />,
  more: <FiMoreHorizontal aria-hidden />,
  share: <FiShare aria-hidden />,
  invite: <FiUserPlus aria-hidden />,
  message: <FiMessageSquare aria-hidden />,
  chat: <FiMessageCircle aria-hidden />,
  maybe: <FiHelpCircle aria-hidden />,
  ticket: <LuTicket aria-hidden />,
  refund: <FiRotateCcw aria-hidden />,
  connect: <FiLink aria-hidden />,
  report: <FiFlag aria-hidden />,
  block: <FiSlash aria-hidden />,
};
