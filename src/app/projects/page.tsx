import Projects from "@/components/Projects";
import { getProjects } from "@/lib/getProjects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Projects | Portfolio Showcase",
  description:
    "Browse all featured full-stack applications, SaaS platforms, and developer tools.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="relative overflow-hidden pt-15 pb-24 min-h-screen bg-slate-100 dark:bg-[#020617] text-[#0F172A] dark:text-[#F8FAFC] transition-colors duration-300 w-full">
      {/* BACKGROUND LIQUID LIGHT SOURCES (Matches Contact section) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-10 left-1/4 w-87.5 sm:w-125 h-87.5 sm:h-125 bg-sky-400/35 dark:bg-cyan-500/30 blur-[90px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-100 sm:w-137.5 h-100 sm:h-137.5 bg-purple-500/30 dark:bg-indigo-600/30 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf818_1px,transparent_1px),linear-gradient(to_bottom,#38bdf818_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-1 lg:px-0 relative z-10">
        {/* Projects Grid Container */}
        <Projects projects={projects} />
      </div>
    </main>
  );
}
