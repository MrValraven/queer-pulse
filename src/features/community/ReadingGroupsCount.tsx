import { RollingNumber } from "../../shared/components/ui/RollingNumber";
import { Translation } from "../../shared/i18n/Translation";
import { useFormat } from "../../shared/i18n/format";

/** The filter bar's running total; the number rolls as the filters narrow. */
export function ReadingGroupsCount({ count }: { count: number }) {
  const fmt = useFormat();
  return (
    <Translation
      i18nKey="community:readingGroups.filterBar.count"
      values={{ count }}
      slots={{
        count: <RollingNumber value={fmt.number(count)} numericValue={count} />,
      }}
    />
  );
}
