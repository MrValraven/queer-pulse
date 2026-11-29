import type { Formatters } from "../../../shared/i18n/format";

/** A price as the hub prints it: whole euros carry no decimals ("€6"), and
 *  any other amount keeps its cents ("€6.50", "6,50 €"). */
export function formatHubPrice(fmt: Formatters, amount: number): string {
  return Number.isInteger(amount)
    ? fmt.currency(amount, "EUR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })
    : fmt.currency(amount, "EUR", { minimumFractionDigits: 2 });
}
