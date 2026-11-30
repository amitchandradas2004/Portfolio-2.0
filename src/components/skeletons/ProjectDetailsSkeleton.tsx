export interface ProjectsSkeletonProps {
  count?: number;
}

export default function ProjectsSkeleton({ count = 6 }: ProjectsSkeletonProps) {
  return (
    <section
      aria-busy="true"
      aria-label="Loading projects"
      className="scroll-mt-15 relative overflow-hidden bg-slate-100 dark:bg-[#020617] text-[#0F172A] dark:text-[#F8FAFC] py-10 transition-colors duration-300 w-full"
    >
      <span className="sr-only">Loading projects...</span>

      {/* BACKGROUND LIQUID LIGHT SOURCES (Matches Projects & Contact sections) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden -z-10"
      >
        <div className="absolute top-10 left-1/4 w-87.5 sm:w-125 h-87.5 sm:h-125 bg-sky-400/35 dark:bg-cyan-500/30 blur-[90px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-100 sm:w-137.5 h-100 sm:h-137.5 bg-purple-500/30 dark:bg-indigo-600/30 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf818_1px,transparent_1px),linear-gradient(to_bottom,#38bdf818_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div
        aria-hidden="true"
        className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 w-full relative z-10"
      >
        {/* SECTION HEADER SKELETON */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20 flex flex-col items-center">
          <div className="skeleton-shimmer w-44 h-9 rounded-full bg-white/50 dark:bg-slate-900/60 border border-white/60 dark:border-white/10 backdrop-blur-xl mb-4 shadow-sm" />
          <div className="skeleton-shimmer skeleton-gradient w-64 sm:w-80 h-11 sm:h-12 rounded-2xl bg-linear-to-r from-slate-200 via-sky-200/50 to-slate-200 dark:from-slate-800 dark:via-sky-900/40 dark:to-slate-800 mb-4" />
          <div className="space-y-2 w-full max-w-xl flex flex-col items-center">
            <div className="skeleton-shimmer skeleton-delay-1 w-full h-5 rounded-md bg-slate-200/80 dark:bg-slate-800/70" />
            <div className="skeleton-shimmer skeleton-delay-2 w-3/4 h-5 rounded-md bg-slate-200/80 dark:bg-slate-800/70" />
          </div>
        </div>

        {/* RESPONSIVE PROJECTS GRID SKELETON */}
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8 xl:gap-10 items-stretch mb-12">
          {Array.from({ length: count }).map((_, idx) => {
            const delayClass = `skeleton-delay-${(idx % 4) + 1}`;
            return (
              <div
                key={idx}
                className="relative flex flex-col justify-between rounded-2xl overflow-hidden backdrop-blur-2xl bg-white/40 dark:bg-slate-900/40 border border-white/60 dark:border-white/10 shadow-[0_8px_32px_0_rgb(31_38_135/0.12)] dark:shadow-[0_8px_32px_0_rgb(0_0_0/0.45)] p-5 sm:p-6"
              >
                <div>
                  {/* Project Thumbnail Shimmer */}
                  <div
                    className={`skeleton-shimmer skeleton-gradient ${delayClass} w-full aspect-video rounded-xl bg-linear-to-tr from-white/60 via-sky-200/40 to-white/60 dark:from-slate-800/80 dark:via-sky-900/35 dark:to-slate-800/80 border border-white/60 dark:border-white/10 mb-5`}
                  />

                  {/* Category Badge */}
                  <div
                    className={`skeleton-shimmer ${delayClass} w-24 h-6 rounded-full bg-sky-500/15 border border-sky-400/30 mb-3`}
                  />

                  {/* Project Title */}
                  <div
                    className={`skeleton-shimmer ${delayClass} w-3/4 h-7 rounded-lg bg-slate-200/90 dark:bg-slate-800 mb-2.5`}
                  />

                  {/* Short Description Lines */}
                  <div className="space-y-2 mb-5">
                    <div
                      className={`skeleton-shimmer ${delayClass} w-full h-4 rounded-md bg-slate-200/80 dark:bg-slate-800/70`}
                    />
                    <div
                      className={`skeleton-shimmer ${delayClass} w-5/6 h-4 rounded-md bg-slate-200/80 dark:bg-slate-800/70`}
                    />
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {Array.from({ length: 4 }).map((__, techIdx) => (
                      <div
                        key={techIdx}
                        className={`skeleton-shimmer skeleton-delay-${((idx + techIdx) % 4) + 1} w-18 h-7 rounded-lg bg-white/50 dark:bg-slate-800/60 border border-white/60 dark:border-white/10`}
                      />
                    ))}
                  </div>
                </div>

                {/* Action Buttons Footer */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/60 dark:border-white/10">
                  <div
                    className={`skeleton-shimmer skeleton-gradient ${delayClass} flex-1 h-10 rounded-full bg-linear-to-r from-sky-400/45 via-sky-500/35 to-sky-600/45 border border-sky-300/30`}
                  />
                  <div
                    className={`skeleton-shimmer ${delayClass} w-28 h-10 rounded-full bg-white/50 dark:bg-slate-800/60 border border-white/60 dark:border-white/10`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
