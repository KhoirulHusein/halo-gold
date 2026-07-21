export type TransactionType = "beli" | "jual" | "tabungan" | "cetak" | "gift";

export type TransactionStatus = "Berhasil" | "Dikirim";

export interface Transaction {
  id: string;
  type: TransactionType;
  label: string;
  date: string; // ISO string
  gram: number; // positive = masuk, negative = keluar
  nominalRupiah: number;
  status: TransactionStatus;
}
