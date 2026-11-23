import { Skeleton } from "@/components/ui/skeleton";

export default function RootLoading() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center gap-4 px-4 py-10">
      <section className="rounded-sm border-2 border-border/80 bg-[#13161f] p-5 zzz-panel-shadow">
        <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-[var(--brand)] uppercase">
          <span className="inline-block size-2 animate-pulse bg-[var(--brand)] shadow-[0_0_8px_var(--brand)]" />
          <span>[ SYS_BOOT // INITIALIZING_HUD ]</span>
        </div>
        <div className="space-y-3">
          <Skeleton className="h-9 w-56" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
      <Skeleton className="h-64 w-full" />
    </main>
  );
}
