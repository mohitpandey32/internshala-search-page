export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="h-6 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
          <div className="mt-3 h-4 w-1/3 rounded bg-slate-100 dark:bg-slate-800" />
        </div>
        <div className="size-14 rounded-xl bg-blue-50 dark:bg-slate-800 sm:size-16" />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="h-12 rounded bg-slate-100 dark:bg-slate-800" />
        <div className="h-12 rounded bg-slate-100 dark:bg-slate-800" />
        <div className="h-12 rounded bg-slate-100 dark:bg-slate-800" />
      </div>
      <div className="mt-5 flex gap-2">
        <div className="h-8 w-20 rounded-full bg-slate-100 dark:bg-slate-800" />
        <div className="h-8 w-24 rounded-full bg-slate-100 dark:bg-slate-800" />
        <div className="h-8 w-16 rounded-full bg-slate-100 dark:bg-slate-800" />
      </div>
    </div>
  )
}
