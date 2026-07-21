"use client";

import { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { useRequireAuth } from "@/lib/use-require-auth";

export default function AppLayout({ children }: { children: ReactNode }) {
  const ready = useRequireAuth();

  if (!ready) return null;

  return (
    <div className="flex flex-1 flex-col bg-background">
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 px-4 py-6">
        {children}
      </main>
    </div>
  );
}
