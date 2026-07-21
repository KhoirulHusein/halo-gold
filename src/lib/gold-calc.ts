export type BuyMode = "rupiah" | "gram";

export function calculateGoldBuy(
  mode: BuyMode,
  rawValue: number,
  pricePerGram: number
): { nominalRupiah: number; gram: number } {
  const nominalRupiah =
    mode === "rupiah" ? rawValue : Math.round(rawValue * pricePerGram);
  const gram = mode === "gram" ? rawValue : nominalRupiah / pricePerGram;
  return { nominalRupiah, gram };
}
