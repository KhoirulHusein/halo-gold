import { Transaction } from "./types";

export const GOLD_PRICE_PER_GRAM = 1598500;
export const GOLD_PRICE_CHANGE_PERCENT = 0.4;

// Static dummy trend, replace with real 7-day price history from API when available.
export const GOLD_PRICE_HISTORY = [
  1584000, 1587500, 1585000, 1591000, 1593500, 1596000, GOLD_PRICE_PER_GRAM,
];

function nominalFor(gram: number): number {
  return Math.round(Math.abs(gram) * GOLD_PRICE_PER_GRAM);
}

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "BLI-001",
    type: "beli",
    label: "Beli Emas",
    date: "2026-07-21T09:12:00",
    gram: 2,
    nominalRupiah: nominalFor(2),
    status: "Berhasil",
  },
  {
    id: "JUL-001",
    type: "jual",
    label: "Jual Emas",
    date: "2026-07-19T14:05:00",
    gram: -1,
    nominalRupiah: nominalFor(-1),
    status: "Berhasil",
  },
  {
    id: "TBG-001",
    type: "tabungan",
    label: "Auto Debit Tabungan",
    date: "2026-07-18T08:00:00",
    gram: 0.5,
    nominalRupiah: nominalFor(0.5),
    status: "Berhasil",
  },
  {
    id: "CTK-001",
    type: "cetak",
    label: "Cetak Emas Fisik 1gr",
    date: "2026-07-15T11:30:00",
    gram: -1,
    nominalRupiah: nominalFor(-1),
    status: "Dikirim",
  },
  {
    id: "GFT-001",
    type: "gift",
    label: "Terima Gift Emas",
    date: "2026-07-12T19:44:00",
    gram: 0.25,
    nominalRupiah: nominalFor(0.25),
    status: "Berhasil",
  },
  // Riwayat lebih lama, di luar 5 transaksi terakhir tapi tetap dihitung ke saldo.
  {
    id: "OPN-001",
    type: "beli",
    label: "Saldo Awal Emas",
    date: "2026-01-05T10:00:00",
    gram: 12.09,
    nominalRupiah: nominalFor(12.09),
    status: "Berhasil",
  },
];
