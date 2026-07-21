"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "./app-store";

export function useRequireAuth(): boolean {
  const router = useRouter();
  const { isLoggedIn, hydrated } = useAppStore();

  useEffect(() => {
    if (hydrated && !isLoggedIn) router.replace("/login");
  }, [hydrated, isLoggedIn, router]);

  return hydrated && isLoggedIn;
}
