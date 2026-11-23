import Link from "next/link";
import { Compass, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-10">
      <section className="relative w-full overflow-hidden rounded-sm border-2 border-border bg-[#13161f] zzz-panel-shadow">
        <div className="h-2 w-full border-b border-border/80 hazard-stripes-caution" />
        <div className="relative space-y-5 p-6 zzz-dot-matrix">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-[var(--brand)] uppercase">
            <ShieldAlert className="size-4 shrink-0" />
            <span>[ 404 // TARGET_NOT_LOCATED ]</span>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-4xl font-black tracking-tighter text-[var(--brand)] sm:text-5xl">
              404
            </div>
            <h1 className="font-heading text-2xl font-black tracking-tight text-foreground uppercase sm:text-3xl">
              요청한 페이지를 찾을 수 없습니다
            </h1>
            <p className="font-mono text-xs leading-relaxed text-muted-foreground">
              경로가 이동되었거나 존재하지 않는 구역입니다. 대시보드로 복귀해 작업을 이어가세요.
            </p>
          </div>
          <div className="pt-1">
            <Button asChild>
              <Link href="/dashboard">
                <Compass className="size-4" />
                대시보드로 이동
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
