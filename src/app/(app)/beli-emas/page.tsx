"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/lib/app-store";
import { formatGram, formatRupiah } from "@/lib/format";
import { calculateGoldBuy, type BuyMode } from "@/lib/gold-calc";

const QUICK_RUPIAH = [50000, 100000, 500000, 1000000];
const QUICK_GRAM = [0.5, 1, 2, 5];
const MIN_NOMINAL = 10000;

export default function BeliEmasPage() {
  const router = useRouter();
  const { goldPricePerGram, buyGold } = useAppStore();
  const [mode, setMode] = useState<BuyMode>("rupiah");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const rawValue = Number(amount) || 0;
  const { nominalRupiah: nominalValue, gram } = calculateGoldBuy(
    mode,
    rawValue,
    goldPricePerGram
  );

  const switchMode = (next: BuyMode) => {
    setMode(next);
    setAmount("");
    setError("");
  };

  const handleAmountChange = (value: string) => {
    if (mode === "rupiah") {
      setAmount(value.replace(/\D/g, ""));
    } else {
      const cleaned = value.replace(/[^\d.]/g, "");
      const [whole, ...rest] = cleaned.split(".");
      setAmount(rest.length ? `${whole}.${rest.join("")}` : whole);
    }
    setError("");
  };

  const handleConfirm = () => {
    if (nominalValue < MIN_NOMINAL) {
      setError(`Nominal minimal ${formatRupiah(MIN_NOMINAL)}`);
      return;
    }
    buyGold(nominalValue, gram);
    toast.success("Transaksi Berhasil", {
      description: `Anda membeli ${formatGram(gram)} senilai ${formatRupiah(nominalValue)}`,
    });
    setAmount("");
    router.push("/dashboard");
  };

  return (
    <>
      <Link
        href="/dashboard"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Kembali ke Dashboard
      </Link>

      <div className="grid gap-4 sm:grid-cols-5">
        <Card className="sm:col-span-3">
          <CardHeader>
            <CardTitle>Beli Emas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div
              role="tablist"
              className="inline-flex w-fit gap-1 rounded-lg bg-muted p-1"
            >
              <Button
                type="button"
                role="tab"
                aria-selected={mode === "rupiah"}
                variant={mode === "rupiah" ? "default" : "ghost"}
                size="sm"
                onClick={() => switchMode("rupiah")}
              >
                Rupiah
              </Button>
              <Button
                type="button"
                role="tab"
                aria-selected={mode === "gram"}
                variant={mode === "gram" ? "default" : "ghost"}
                size="sm"
                onClick={() => switchMode("gram")}
              >
                Gram
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">
                {mode === "rupiah" ? "Nominal (Rp)" : "Berat (gram)"}
              </Label>
              <div
                className={`
                  flex items-center gap-2 rounded-lg px-3
                  border border-input bg-background
                  has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50
                `}
              >
                <span className="text-2xl font-semibold text-muted-foreground">
                  {mode === "rupiah" ? "Rp" : "gr"}
                </span>
                <Input
                  id="amount"
                  inputMode={mode === "rupiah" ? "numeric" : "decimal"}
                  placeholder="0"
                  value={
                    mode === "rupiah" && amount
                      ? Number(amount).toLocaleString("id-ID")
                      : amount
                  }
                  onChange={(e) => handleAmountChange(e.target.value)}
                  aria-invalid={!!error}
                  className="h-14 border-0 p-0 text-2xl font-semibold shadow-none focus-visible:ring-0"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>

            <div className="flex flex-wrap gap-2">
              {(mode === "rupiah" ? QUICK_RUPIAH : QUICK_GRAM).map(
                (quick) => (
                  <Button
                    key={quick}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleAmountChange(String(quick))}
                  >
                    {mode === "rupiah" ? formatRupiah(quick) : `${quick} gr`}
                  </Button>
                )
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="h-fit sm:col-span-2">
          <CardHeader>
            <CardTitle>Ringkasan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Harga emas</span>
              <span className="font-medium">
                {formatRupiah(goldPricePerGram)}/gr
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Nominal</span>
              <span className="font-medium">{formatRupiah(nominalValue)}</span>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Jumlah Emas
              </span>
              <span className="text-lg font-semibold">
                {formatGram(gram)}
              </span>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleConfirm}>
              Konfirmasi
            </Button>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
