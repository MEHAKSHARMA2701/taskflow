export function TaskSkeleton() {
  return (
    <div className="animate-pulse bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center gap-3">
      <div className="w-5 h-5 rounded bg-slate-200 dark:bg-slate-700" />
      <div className="flex-1 h-4 bg-slate-200 dark:bg-slate-700 rounded" />
      <div className="w-16 h-5 bg-slate-200 dark:bg-slate-700 rounded-full" />
      <div className="w-14 h-5 bg-slate-200 dark:bg-slate-700 rounded-full" />
    </div>
  );
}

export function TaskSkeletonList({ count = 4 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }, (_, i) => (
        <TaskSkeleton key={i} />
      ))}
    </div>
  );
}