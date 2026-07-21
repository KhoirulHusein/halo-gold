"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { GOLD_PRICE_PER_GRAM, INITIAL_TRANSACTIONS } from "./dummy-data";
import { Transaction } from "./types";

export function deriveNameFromEmail(email: string): string {
  const localPart = email.split("@")[0] || "";
  return localPart
    .split(/[.\-_]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

// Bump the suffix whenever AppState/dummy-data shape changes, so stale
// sessions from an older schema fall back to defaultState instead of
// silently loading partial/outdated data.
const STORAGE_KEY = "halogold-session-v1";

interface AppState {
  isLoggedIn: boolean;
  userName: string;
  transactions: Transaction[];
}

interface AppContextValue extends AppState {
  saldoGram: number;
  goldPricePerGram: number;
  hydrated: boolean;
  login: (email: string) => void;
  logout: () => void;
  buyGold: (nominalRupiah: number, gram: number) => void;
}

const defaultState: AppState = {
  isLoggedIn: false,
  userName: "",
  transactions: INITIAL_TRANSACTIONS,
};

const AppContext = createContext<AppContextValue | null>(null);

const noopSubscribe = () => () => {};
// useSyncExternalStore instead of an effect+setState mount flag, avoids the
// client/server snapshot mismatch without extra render passes.
function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

export function isValidState(state: AppState): boolean {
  return (
    Array.isArray(state.transactions) &&
    state.transactions.every(
      (tx) => Number.isFinite(tx.gram) && Number.isFinite(tx.nominalRupiah)
    )
  );
}

export function calculateSaldoGram(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => sum + tx.gram, 0);
}

export function sortByDateDesc(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

function loadState(): AppState {
  if (typeof window === "undefined") return defaultState;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    const parsed: AppState = JSON.parse(raw);
    return isValidState(parsed) ? parsed : defaultState;
  } catch {
    return defaultState;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const hydrated = useHydrated();

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, hydrated]);

  const login = (email: string) => {
    setState((prev) => ({
      ...prev,
      isLoggedIn: true,
      userName: deriveNameFromEmail(email) || "Pengguna HaloGold",
    }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isLoggedIn: false }));
  };

  const buyGold = (nominalRupiah: number, gram: number) => {
    if (!Number.isFinite(nominalRupiah) || !Number.isFinite(gram)) return;
    setState((prev) => ({
      ...prev,
      transactions: [
        {
          id: `BLI-${Date.now()}`,
          type: "beli",
          label: "Beli Emas",
          date: new Date().toISOString(),
          gram,
          nominalRupiah,
          status: "Berhasil",
        },
        ...prev.transactions,
      ],
    }));
  };

  // Saldo selalu diturunkan dari transactions, jadi tidak pernah bisa nyimpang dari riwayat.
  const saldoGram = calculateSaldoGram(state.transactions);
  // Sort eksplisit berdasarkan tanggal, jangan andalkan urutan insert saja.
  const transactions = sortByDateDesc(state.transactions);

  return (
    <AppContext.Provider
      value={{
        ...state,
        transactions,
        saldoGram,
        goldPricePerGram: GOLD_PRICE_PER_GRAM,
        hydrated,
        login,
        logout,
        buyGold,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppStore must be used within AppProvider");
  return ctx;
}
