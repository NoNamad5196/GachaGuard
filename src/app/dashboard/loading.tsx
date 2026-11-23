import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <main className="mx-auto flex w-full max-w-[1536px] flex-col gap-5 px-4 py-6 lg:px-6">
      <section className="rounded-sm border-2 border-border/80 bg-[#13161f] p-4.5 zzz-panel-shadow">
        <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-[var(--brand)] uppercase">
          <span className="inline-block size-2 animate-pulse bg-[var(--brand)] shadow-[0_0_8px_var(--brand)]" />
          <span>[ SYS_SYNC // LOADING_TELEMETRY ]</span>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-8 w-36" />
            <Skeleton className="h-8 w-24" />
          </div>
        </div>
      </section>

      <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>

      <div className="grid gap-4.5 xl:grid-cols-[1.55fr_0.95fr]">
        <div className="space-y-4.5">
          <Skeleton className="h-72 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
        <div className="space-y-4.5">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-56 w-full" />
        </div>
      </div>
    </main>
  );
}
