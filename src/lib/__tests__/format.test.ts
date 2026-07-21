import { describe, expect, it } from "vitest";
import { formatRupiah, formatGram, formatDate } from "../format";

describe("formatRupiah", () => {
  it("formats a whole number as Indonesian Rupiah, no decimals", () => {
    expect(formatRupiah(1598500)).toMatch(/^Rp\s?1\.598\.500$/);
  });

  it("formats zero", () => {
    expect(formatRupiah(0)).toMatch(/^Rp\s?0$/);
  });
});

describe("formatGram", () => {
  it("formats with 2 decimal places and a gr suffix", () => {
    expect(formatGram(12.8)).toBe("12,80 gr");
  });

  it("rounds to 2 decimals", () => {
    expect(formatGram(0.6256)).toBe("0,63 gr");
  });
});

describe("formatDate", () => {
  it("formats an ISO date string in id-ID locale", () => {
    const result = formatDate("2026-07-21T09:12:00");
    expect(result).toContain("21");
    expect(result).toContain("2026");
  });
});
