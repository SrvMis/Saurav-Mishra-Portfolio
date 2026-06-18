export default function ProjectCardSkeleton() {
  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-800/20 border border-slate-200 dark:border-slate-800/50 flex flex-col h-full animate-pulse">
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-4"></div>
      <div className="space-y-2 mb-6 flex-1">
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/5"></div>
      </div>
      
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16"></div>
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
          <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-12"></div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
           <div className="flex space-x-3 w-full">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
           </div>
        </div>
      </div>
    </div>
  );
}
