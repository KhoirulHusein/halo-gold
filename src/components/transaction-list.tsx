import { Badge } from "@/components/ui/badge";
import { Transaction } from "@/lib/types";
import { formatDate, formatGram, formatRupiah } from "@/lib/format";

const TYPE_LABEL: Record<Transaction["type"], string> = {
  beli: "BLI",
  jual: "JUL",
  tabungan: "TBG",
  cetak: "CTK",
  gift: "GFT",
};

export function TransactionList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  if (transactions.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">
        Belum ada transaksi
      </p>
    );
  }

  return (
    <ul className="divide-y">
      {transactions.map((tx) => (
        <li key={tx.id} className="flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <span
              className={`
                flex h-9 w-9 shrink-0 items-center justify-center rounded-full
                bg-muted text-muted-foreground
                text-xs font-semibold
              `}
            >
              {TYPE_LABEL[tx.type]}
            </span>
            <div>
              <p className="text-sm font-medium leading-tight">{tx.label}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(tx.date)}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p
              className={`text-sm font-semibold ${
                tx.gram >= 0 ? "text-primary" : "text-foreground"
              }`}
            >
              {tx.gram >= 0 ? "+" : ""}
              {formatGram(tx.gram)}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatRupiah(tx.nominalRupiah)}
            </p>
            <Badge variant="secondary" className="mt-1">
              {tx.status}
            </Badge>
          </div>
        </li>
      ))}
    </ul>
  );
}
