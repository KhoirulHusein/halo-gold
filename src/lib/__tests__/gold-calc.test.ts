import { describe, expect, it } from "vitest";
import { calculateGoldBuy } from "../gold-calc";
import { GOLD_PRICE_PER_GRAM } from "../dummy-data";

describe("calculateGoldBuy", () => {
  it("converts Rupiah to gram using the mock gold price", () => {
    const { nominalRupiah, gram } = calculateGoldBuy(
      "rupiah",
      1000000,
      GOLD_PRICE_PER_GRAM
    );
    expect(nominalRupiah).toBe(1000000);
    expect(gram).toBeCloseTo(1000000 / GOLD_PRICE_PER_GRAM, 6);
  });

  it("converts gram to Rupiah using the mock gold price", () => {
    const { nominalRupiah, gram } = calculateGoldBuy(
      "gram",
      2,
      GOLD_PRICE_PER_GRAM
    );
    expect(gram).toBe(2);
    expect(nominalRupiah).toBe(Math.round(2 * GOLD_PRICE_PER_GRAM));
  });

  it("returns zero for zero input", () => {
    expect(calculateGoldBuy("rupiah", 0, GOLD_PRICE_PER_GRAM)).toEqual({
      nominalRupiah: 0,
      gram: 0,
    });
  });
});
