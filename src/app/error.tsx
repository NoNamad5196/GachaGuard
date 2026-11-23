"use client";

import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-10">
      <section className="w-full overflow-hidden rounded-sm border-2 border-[var(--danger)]/80 bg-[#13161f] zzz-panel-shadow">
        <div className="h-2 w-full border-b border-border/80 hazard-stripes-danger" />
        <div className="space-y-4 p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-[var(--danger)] uppercase">
            <AlertTriangle className="size-4 shrink-0" />
            <span>[ SYS_FAULT // RUNTIME_EXCEPTION ]</span>
          </div>
          <div className="space-y-1.5">
            <h1 className="font-heading text-2xl font-black tracking-tight text-foreground uppercase sm:text-3xl">
              화면을 표시하는 중 문제가 발생했습니다
            </h1>
            <p className="font-mono text-xs leading-relaxed text-muted-foreground">
              {error.message || "일시적인 시스템 오류가 발생했습니다. 다시 시도해 주세요."}
            </p>
          </div>
          <div className="rounded-sm border border-border bg-[var(--surface-sunken)] px-3 py-2 font-mono text-[11px] text-muted-foreground">
            <span>DIGEST // </span>
            <span className="font-bold text-foreground">
              {error.digest ?? "UNAVAILABLE"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Button type="button" onClick={reset}>
              <RotateCcw className="size-4" />
              다시 시도
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">
                <Home className="size-4" />
                대시보드로 이동
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
