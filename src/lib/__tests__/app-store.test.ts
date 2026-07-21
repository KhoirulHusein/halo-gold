import { describe, expect, it } from "vitest";
import {
  calculateSaldoGram,
  deriveNameFromEmail,
  isValidState,
  sortByDateDesc,
} from "../app-store";
import { INITIAL_TRANSACTIONS } from "../dummy-data";
import { Transaction } from "../types";

describe("calculateSaldoGram", () => {
  it("sums the mock transaction history", () => {
    const expected = INITIAL_TRANSACTIONS.reduce((sum, tx) => sum + tx.gram, 0);
    expect(calculateSaldoGram(INITIAL_TRANSACTIONS)).toBe(expected);
  });

  it("returns 0 for no transactions", () => {
    expect(calculateSaldoGram([])).toBe(0);
  });
});

describe("deriveNameFromEmail", () => {
  it("title-cases the local part of an email", () => {
    expect(deriveNameFromEmail("budi.santoso@gmail.com")).toBe("Budi Santoso");
  });

  it("handles underscores and dashes as separators", () => {
    expect(deriveNameFromEmail("siti_nur-aini@mail.com")).toBe("Siti Nur Aini");
  });
});

describe("sortByDateDesc", () => {
  it("sorts newest first regardless of insertion order", () => {
    const older: Transaction = { ...INITIAL_TRANSACTIONS[0], id: "A", date: "2026-01-01T00:00:00" };
    const newer: Transaction = { ...INITIAL_TRANSACTIONS[0], id: "B", date: "2026-07-21T09:12:00" };
    expect(sortByDateDesc([older, newer]).map((tx) => tx.id)).toEqual(["B", "A"]);
  });

  it("does not mutate the original array", () => {
    const original = [...INITIAL_TRANSACTIONS];
    sortByDateDesc(INITIAL_TRANSACTIONS);
    expect(INITIAL_TRANSACTIONS).toEqual(original);
  });
});

describe("isValidState", () => {
  it("accepts a state built from mock transactions", () => {
    expect(
      isValidState({
        isLoggedIn: true,
        userName: "Test",
        transactions: INITIAL_TRANSACTIONS,
      })
    ).toBe(true);
  });

  it("rejects a transaction with a NaN amount", () => {
    const corrupted: Transaction = {
      ...INITIAL_TRANSACTIONS[0],
      nominalRupiah: NaN,
    };
    expect(
      isValidState({
        isLoggedIn: true,
        userName: "Test",
        transactions: [corrupted],
      })
    ).toBe(false);
  });
});
