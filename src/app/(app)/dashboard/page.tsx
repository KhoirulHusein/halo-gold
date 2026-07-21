"use client";

import Link from "next/link";
import { Coins, Plus, TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Sparkline } from "@/components/sparkline";
import { useAppStore } from "@/lib/app-store";
import { formatGram, formatRupiah } from "@/lib/format";
import { GOLD_PRICE_CHANGE_PERCENT, GOLD_PRICE_HISTORY } from "@/lib/dummy-data";
import { TransactionList } from "@/components/transaction-list";

export default function DashboardPage() {
  const { userName, saldoGram, goldPricePerGram, transactions } = useAppStore();

  const saldoRupiah = saldoGram * goldPricePerGram;
  const isPriceUp = GOLD_PRICE_CHANGE_PERCENT >= 0;
  const today = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-sm text-muted-foreground">Selamat datang kembali,</p>
          <h1 className="text-xl font-semibold">{userName}</h1>
        </div>
        <p className="text-sm text-muted-foreground">{today}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <span
                className={`
                  flex size-7 items-center justify-center rounded-full
                  bg-muted text-muted-foreground
                `}
              >
                <Coins className="size-3.5" />
              </span>
              <CardTitle className="text-muted-foreground">
                Saldo Emas
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between gap-4">
            <div>
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {formatGram(saldoGram)}
              </p>
              <p className="text-sm text-muted-foreground">
                ≈ {formatRupiah(saldoRupiah)}
              </p>
            </div>
            <Link
              href="/beli-emas"
              className={buttonVariants({
                className: "w-full gap-1.5 sm:w-fit",
              })}
            >
              <Plus className="size-4" />
              Beli Emas
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <span
                className={`
                  flex size-7 items-center justify-center rounded-full
                  bg-muted text-muted-foreground
                `}
              >
                {isPriceUp ? (
                  <TrendingUp className="size-3.5" />
                ) : (
                  <TrendingDown className="size-3.5" />
                )}
              </span>
              <CardTitle className="text-muted-foreground">
                Harga Emas Hari Ini
              </CardTitle>
            </div>
            <CardAction>
              <Badge
                variant="secondary"
                className={
                  isPriceUp
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-destructive/10 text-destructive"
                }
              >
                {isPriceUp ? "▲" : "▼"} {Math.abs(GOLD_PRICE_CHANGE_PERCENT)}%
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {formatRupiah(goldPricePerGram)}
              <span className="text-base font-normal text-muted-foreground">
                /gr
              </span>
            </p>
            <Sparkline values={GOLD_PRICE_HISTORY} className="h-16 w-full" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>7 hari lalu</span>
              <span>Hari ini</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaksi Terakhir</CardTitle>
          <CardAction>
            <Link
              href="/riwayat"
              className="text-sm text-muted-foreground hover:text-foreground hover:underline"
            >
              Lihat semua
            </Link>
          </CardAction>
        </CardHeader>
        <CardContent>
          <TransactionList transactions={transactions.slice(0, 5)} />
        </CardContent>
      </Card>
    </>
  );
}
