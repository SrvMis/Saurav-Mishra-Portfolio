export default function SkillSkeleton() {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 text-left animate-pulse">
      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-4"></div>
      <div className="flex flex-wrap gap-2">
        <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
        <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
        <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
        <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-12"></div>
        <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded w-28"></div>
      </div>
    </div>
  );
}
