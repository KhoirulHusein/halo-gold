"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/app-store";

export default function Home() {
  const router = useRouter();
  const { isLoggedIn, hydrated } = useAppStore();

  useEffect(() => {
    if (!hydrated) return;
    router.replace(isLoggedIn ? "/dashboard" : "/login");
  }, [hydrated, isLoggedIn, router]);

  return null;
}
