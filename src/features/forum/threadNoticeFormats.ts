/** A date a member has to act on carries its time of day: "goes live 4 Oct"
 *  is not enough to know whether to wait ten minutes or overnight. Shared by
 *  the thread page's state notice and its closed banner. */
export const DATE_AND_TIME: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
};
