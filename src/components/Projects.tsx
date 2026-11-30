"use client";

import ProjectsSkeleton from "@/components/skeletons/ProjectsSkeleton";
import { type Project } from "@/lib/projectsData";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";

export interface ProjectsProps {
  projects: Project[];
  itemsPerPage?: number;
  isLoading?: boolean;
}

export default function Projects({
  projects,
  itemsPerPage = 6,
  isLoading,
}: ProjectsProps) {
  // Deduplicate projects to prevent duplicate keys or rendering bugs
  const uniqueProjects = useMemo(() => {
    return Array.from(
      new Map(projects.map((proj) => [proj.id || proj.slug, proj])).values(),
    );
  }, [projects]);

  const [currentPage, setCurrentPage] = useState<number>(1);

  if (isLoading) {
    return <ProjectsSkeleton count={itemsPerPage} />;
  }

  const totalPages = Math.ceil(uniqueProjects.length / itemsPerPage) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProjects = uniqueProjects.slice(startIndex, endIndex);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const section = document.getElementById("projects");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="projects"
      className="scroll-mt-15 relative overflow-hidden bg-slate-100 dark:bg-[#020617] text-[#0F172A] dark:text-[#F8FAFC] py-10 transition-colors duration-300 w-full"
    >
      {/* BACKGROUND LIQUID LIGHT SOURCES (Matches Contact section) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-10 left-1/4 w-87.5 sm:w-125 h-87.5 sm:h-125 bg-sky-400/35 dark:bg-cyan-500/30 blur-[90px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-100 sm:w-137.5 h-100 sm:h-137.5 bg-purple-500/30 dark:bg-indigo-600/30 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf818_1px,transparent_1px),linear-gradient(to_bottom,#38bdf818_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 w-full relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 dark:bg-slate-900/50 backdrop-blur-xl border border-white/60 dark:border-white/10 text-sky-600 dark:text-[#38BDF8] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4 shadow-lg shadow-sky-500/10">
            <Sparkles className="w-4 h-4 text-sky-500 dark:text-[#38BDF8]" />
            <span>Complete Collection</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 leading-tight">
            All{" "}
            <span className="bg-linear-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            Explore my full library of applications, SaaS platforms, analytics
            tools, and open-source tools.
          </p>
        </div>

        {/* RESPONSIVE PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8 xl:gap-10 items-stretch mb-12">
          {currentProjects.map((project) => (
            <div key={project.id || project.slug} className="h-full">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* PAGINATION CONTROLS WITH LIQUID GLASS FINISH */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 px-6 py-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_0_rgb(31_38_135/0.15)] dark:shadow-[0_8px_32px_0_rgb(0_0_0/0.5)]">
            {/* Results Counter Text */}
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
              Showing{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {startIndex + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {Math.min(endIndex, uniqueProjects.length)}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {uniqueProjects.length}
              </span>{" "}
              projects
            </p>

            {/* Pagination Action Row */}
            <div className="flex items-center gap-2">
              {/* Previous Page Button */}
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                aria-label="Previous Page"
                className="p-2.5 rounded-xl border border-white/50 dark:border-white/10 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700/80 scale-100 hover:scale-[1.05] active:scale-[0.94] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:active:scale-100 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Numbered Page Buttons */}
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-xl text-xs sm:text-sm font-semibold scale-100 hover:scale-[1.05] active:scale-[0.94] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer ${
                      safePage === page
                        ? "bg-linear-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25"
                        : "bg-white/60 dark:bg-slate-800/60 backdrop-blur-md text-slate-700 dark:text-slate-300 border border-white/50 dark:border-white/10 hover:bg-white/90 dark:hover:bg-slate-700/80"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              {/* Next Page Button */}
              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                aria-label="Next Page"
                className="p-2.5 rounded-xl border border-white/50 dark:border-white/10 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-700/80 scale-100 hover:scale-[1.05] active:scale-[0.94] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:active:scale-100 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
