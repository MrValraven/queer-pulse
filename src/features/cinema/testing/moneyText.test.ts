import { describe, expect, it } from "vitest";
import { findMoneyText } from "./moneyText";

describe("findMoneyText", () => {
  it("finds money text and ignores the word free", () => {
    expect(findMoneyText("Rent · €3")).not.toBeNull();
    expect(
      findMoneyText("Free for invited members. Current programme."),
    ).toBeNull();
  });

  it("finds each money family and its plural and verb forms", () => {
    for (const sample of [
      "$5",
      "£4",
      "Sustainer tier",
      "Sustainers",
      "Sustaining members",
      "Tier 2",
      "Tiers",
      "Pricing",
      "Prices",
      "Price",
      "Rented",
      "Renting",
      "Rentals",
      "Tipping",
      "Tips",
      "Tipped",
      "Buying",
      "Buy",
      "Splits",
      "Revenue split",
      "Stipends",
      "Patrons",
      "Public ledger",
      "Payouts",
      "Offline download",
      "Offline downloads",
      "Download for offline viewing",
      "9/mo",
      "9/month",
      "USD 5",
      "5 euros",
      "CHF 5",
      "GBP 5",
      "5 per month",
      "Submission fee",
      "Fees",
      "Total earned",
      "Earned to date",
      "Earnings",
    ]) {
      expect(findMoneyText(sample), sample).not.toBeNull();
    }
  });

  it("passes copy that only looks like money", () => {
    for (const sample of [
      "Earned a Teddy award",
      "Fee-free",
      "Current programme",
      "Free to watch",
      "Brent and Trent",
      "A tipi in the forest",
    ]) {
      expect(findMoneyText(sample), sample).toBeNull();
    }
  });
});
