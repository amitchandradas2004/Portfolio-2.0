"use client";

import ProjectImageGallery from "@/components/ProjectImageGallery";
import { RenderTechIcon } from "@/components/RenderTechIcon";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { type Project } from "@/lib/projectsData";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  Layers,
  Rocket,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";

interface ProjectDetailsClientProps {
  project: Project;
}

export default function ProjectDetailsClient({
  project,
}: ProjectDetailsClientProps) {
  return (
    <main className="relative overflow-hidden min-h-screen bg-slate-100 dark:bg-[#020617] text-[#0F172A] dark:text-[#F8FAFC] pt-28 pb-20 transition-colors duration-300 w-full">
      {/* BACKGROUND LIQUID LIGHT SOURCES (Matches Contact section palette) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-10 left-1/4 w-87.5 sm:w-125 h-87.5 sm:h-125 bg-sky-400/35 dark:bg-cyan-500/30 blur-[90px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-100 sm:w-137.5 h-100 sm:h-137.5 bg-purple-500/30 dark:bg-indigo-600/30 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf818_1px,transparent_1px),linear-gradient(to_bottom,#38bdf818_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10 w-full">
        {/* Back to Projects Glass Pill Button */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 bg-white/40 dark:bg-slate-900/50 hover:bg-white/70 dark:hover:bg-slate-800/70 border border-white/60 dark:border-white/10 backdrop-blur-xl shadow-lg shadow-sky-500/10 scale-100 hover:scale-[1.03] active:scale-[0.94] will-change-transform transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200 text-sky-500 dark:text-[#38BDF8]" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {project.badge && (
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-sky-500/15 border border-sky-400/30 text-sky-700 dark:text-[#38BDF8] backdrop-blur-xl shadow-xs transition-transform duration-200 hover:scale-105">
                {project.badge}
              </span>
            )}
            {project.isFeatured && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/90 text-slate-950 border border-amber-400/50 backdrop-blur-xl shadow-xs transition-transform duration-200 hover:scale-105">
                <Sparkles className="w-3 h-3 text-slate-950 shrink-0" />
                <span>Featured Project</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-2 text-slate-900 dark:text-white leading-tight">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl font-semibold text-sky-600 dark:text-[#38BDF8] mb-4 tracking-wide">
            {project.subtitle}
          </p>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl font-normal">
            {project.description}
          </p>
        </div>

        {/* Action Links Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-10 pb-6 border-b border-white/60 dark:border-white/10">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white bg-linear-to-r from-sky-500 via-sky-400 to-sky-600 hover:from-sky-400 hover:to-sky-500 scale-100 hover:scale-[1.03] active:scale-[0.94] shadow-lg shadow-sky-500/25 border border-sky-300/30 backdrop-blur-xl will-change-transform transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer overflow-hidden"
            >
              <span className="pointer-events-none absolute inset-x-4 top-0 h-[1.5px] bg-linear-to-r from-transparent via-white/80 to-transparent" />
              <ExternalLink className="w-4 h-4 text-white shrink-0" />
              <span>Live Demo</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-semibold text-sm text-slate-800 dark:text-slate-200 bg-white/40 dark:bg-slate-900/40 hover:bg-white/70 dark:hover:bg-slate-800/70 border border-white/60 dark:border-white/10 backdrop-blur-xl shadow-xs flex items-center gap-2 scale-100 hover:scale-[1.03] active:scale-[0.94] will-change-transform transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer"
            >
              <FaGithub className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />
              <span>
                {project.serverGithubUrl
                  ? "Client Repository"
                  : "GitHub Repository"}
              </span>
            </a>
          )}

          {project.serverGithubUrl && (
            <a
              href={project.serverGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-semibold text-sm text-slate-800 dark:text-slate-200 bg-white/40 dark:bg-slate-900/40 hover:bg-white/70 dark:hover:bg-slate-800/70 border border-white/60 dark:border-white/10 backdrop-blur-xl shadow-xs flex items-center gap-2 scale-100 hover:scale-[1.03] active:scale-[0.94] will-change-transform transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer"
            >
              <FaGithub className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Server Repository</span>
            </a>
          )}

          {project.individualDocsUrl && (
            <a
              href={project.individualDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-semibold text-sm text-sky-700 dark:text-[#38BDF8] bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 backdrop-blur-xl shadow-xs flex items-center gap-2 scale-100 hover:scale-[1.03] active:scale-[0.94] will-change-transform transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] touch-manipulation cursor-pointer"
            >
              <FileText className="w-4 h-4 text-sky-500 dark:text-[#38BDF8] shrink-0" />
              <span>Individual Documentation</span>
            </a>
          )}
        </div>

        {/* Project Screenshots & Image Gallery */}
        <div className="mb-12">
          <ProjectImageGallery images={project.images} title={project.title} />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 sm:gap-10">
          {/* Detailed Overview Card */}
          <div>
            <LiquidGlassCard
              borderRadius="12px"
              blurIntensity="xl"
              glowIntensity="lg"
              shadowIntensity="lg"
              className="w-full relative overflow-hidden bg-white/40! dark:bg-slate-900/40! border-white/60! dark:border-white/10! p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <Code2 className="w-5 h-5 text-sky-500 dark:text-[#38BDF8] shrink-0" />
                <span>Full Project Description</span>
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line font-normal">
                {project.longDescription}
              </p>
            </LiquidGlassCard>
          </div>

          {/* Technologies Stack */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-sky-500 dark:text-[#38BDF8] shrink-0" />
              <span>Technologies Stack</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/40 dark:bg-slate-900/40 hover:bg-white/70 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200 border border-white/60 dark:border-white/10 backdrop-blur-md flex items-center gap-2 shadow-sm hover:-translate-y-0.5 hover:scale-[1.03] transition-all duration-200"
                >
                  <RenderTechIcon
                    iconKey={tech.iconKey}
                    className={`w-4 h-4 shrink-0 ${tech.iconColor || ""}`}
                  />
                  <span>{tech.name}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                <Rocket className="w-5 h-5 text-sky-500 dark:text-[#38BDF8] shrink-0" />
                <span>Key Features & Functional Highlights</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white/40 dark:bg-slate-900/40 hover:border-sky-400/60 dark:hover:border-sky-400/50 border border-white/60 dark:border-white/10 backdrop-blur-md text-sm text-slate-700 dark:text-slate-300 shadow-[0_8px_32px_0_rgb(31_38_135/0.08)] dark:shadow-[0_8px_32px_0_rgb(0_0_0/0.3)] hover:translate-x-1 transition-all duration-200"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technical Challenges Faced Card */}
          {project.challenges && project.challenges.length > 0 && (
            <div>
              <LiquidGlassCard
                borderRadius="12px"
                blurIntensity="xl"
                glowIntensity="lg"
                shadowIntensity="lg"
                className="w-full relative overflow-hidden bg-white/40! dark:bg-slate-900/40! border-amber-500/30! dark:border-amber-500/20! p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>Technical Challenges Faced</span>
                </h2>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-2" />
                      <span className="leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </LiquidGlassCard>
            </div>
          )}

          {/* Future Roadmaps Card */}
          {project.futureImprovements && project.futureImprovements.length > 0 && (
            <div>
              <LiquidGlassCard
                borderRadius="12px"
                blurIntensity="xl"
                glowIntensity="lg"
                shadowIntensity="lg"
                className="w-full relative overflow-hidden bg-white/40! dark:bg-slate-900/40! border-sky-400/40! dark:border-sky-400/25! p-6 sm:p-8"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-sky-500 dark:text-[#38BDF8] shrink-0" />
                  <span>Future Roadmaps & Planned Improvements</span>
                </h2>
                <ul className="space-y-3">
                  {project.futureImprovements.map((improvement, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0 mt-2" />
                      <span className="leading-relaxed">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </LiquidGlassCard>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}