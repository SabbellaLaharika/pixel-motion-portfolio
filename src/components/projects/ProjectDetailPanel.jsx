"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ExternalLink,
  Hammer,
  Layers,
  LineChart,
  X,
  Zap,
  ZoomIn,
} from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";

export default function ProjectDetailPanel({
  project,
  detailRef,
  onClose,
  onZoomImage,
}) {
  return (
    <motion.div
      ref={detailRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mt-8"
    >
      <div className="bg-white dark:bg-gray-900/60 border border-black/[0.05] dark:border-white/10 rounded-[2.5rem] md:rounded-[3.5rem] p-5 md:p-12 shadow-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-10 mb-8 md:mb-12 pb-8 md:pb-10 border-b border-black/5 dark:border-white/5">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4 md:mb-5">
              <span className="px-3 py-1 bg-primary/10 text-primary text-[9px] md:text-[10px] font-black uppercase tracking-widest rounded-lg border border-primary/20">
                Case Study
              </span>
              <div className="h-1 w-1 rounded-full bg-gray-400" />
              <span className="text-[9px] md:text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">
                Production Architecture
              </span>
            </div>
            <h4 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 md:mb-6 tracking-tight leading-[1.1]">
              {project.title}
            </h4>
            <p className="text-base md:text-xl text-gray-600 dark:text-gray-400 font-semibold leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project details"
            className="md:absolute top-8 right-8 w-12 h-12 md:w-14 md:h-14 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all border border-black/5 dark:border-white/10 group shadow-lg"
          >
            <X
              size={24}
              className="group-hover:rotate-90 transition-transform duration-300"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column: Architecture Visuals */}
          <div className="lg:col-span-7 space-y-8 md:space-y-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/10 shadow-2xl cursor-zoom-in group bg-gray-50 dark:bg-black/20"
              onClick={() =>
                onZoomImage({ src: project.image, title: project.title })
              }
            >
              <Image
                src={project.image}
                alt={project.title}
                width={1280}
                height={1280}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105 dark:brightness-[0.95]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center">
                <div className="bg-white/95 dark:bg-black/90 p-4 md:p-5 rounded-2xl opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 shadow-2xl flex items-center gap-3 border border-primary/20">
                  <ZoomIn size={18} className="text-primary" />
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">
                    Enlarge Diagram
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Engineering Highlights */}
            <div className="bg-gray-50 dark:bg-white/5 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 border border-black/[0.05] dark:border-white/[0.05] shadow-inner">
              <div className="flex items-center gap-3 mb-5 md:mb-6">
                <Zap size={16} className="text-primary fill-primary/20" />
                <h5 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
                  Engineering Highlights
                </h5>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-2 gap-2 md:gap-3">
                {project.engineeringHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-white dark:bg-gray-900/50 rounded-xl border border-black/[0.03] dark:border-white/[0.03] shadow-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                    <span className="text-[10px] md:text-[11px] font-bold text-gray-700 dark:text-gray-300 tracking-tight line-clamp-1">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Case Study */}
          <div className="lg:col-span-5 flex flex-col gap-8 md:gap-10">
            <div className="space-y-8 md:space-y-10">
              <section className="relative">
                <h5 className="text-[10px] font-black text-red-500/80 dark:text-red-400/80 uppercase tracking-[0.3em] mb-4 md:mb-6 flex items-center gap-3">
                  <AlertTriangle size={14} /> The Problem
                </h5>
                <ul className="space-y-2.5 md:space-y-3.5 max-w-lg">
                  {project.problem.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-[13px] md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed font-semibold"
                    >
                      <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-gray-300 dark:bg-gray-700" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="relative">
                <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4 md:mb-6 flex items-center gap-3">
                  <Hammer size={14} /> Architecture Challenge
                </h5>
                <ul className="space-y-2.5 md:space-y-3.5 max-w-lg">
                  {project.challenge.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 text-[13px] md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed font-semibold"
                    >
                      <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-primary/30" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="p-6 md:p-8 bg-primary/[0.04] dark:bg-primary/[0.06] rounded-[1.5rem] md:rounded-[2rem] border border-primary/10 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <LineChart size={80} className="text-primary" />
                </div>
                <h5 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6 md:mb-8 flex items-center gap-3">
                  <LineChart size={14} /> Outcome / Metric
                </h5>
                <div className="space-y-5 md:space-y-6">
                  {project.highlight.map((metric, i) => (
                    <div
                      key={i}
                      className="relative pl-5 border-l-2 border-primary/20"
                    >
                      <p className="text-lg md:text-2xl text-gray-900 dark:text-white font-black tracking-tight leading-none mb-1">
                        {metric}
                      </p>
                      {i === 0 && (
                        <span className="text-[9px] font-bold text-primary/60 uppercase">
                          Primary KPI
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="pt-2">
              <h5 className="text-[10px] font-black text-gray-900 dark:text-white uppercase tracking-[0.3em] mb-5 flex items-center gap-3">
                <Layers size={14} /> Stack
              </h5>
              <div className="flex flex-wrap gap-2 md:gap-2.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-2 md:px-4 md:py-2.5 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-xl text-[10px] md:text-[11px] font-black uppercase tracking-widest border border-black/[0.05] dark:border-white/[0.05]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-6 mt-auto">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-[2] flex items-center justify-center gap-3 px-8 py-4 md:py-5 bg-primary text-white rounded-2xl text-[11px] md:text-xs font-black uppercase tracking-[0.2em] hover:shadow-2xl transition-all shadow-xl shadow-primary/20 active:scale-[0.98]"
                >
                  Launch Production <ExternalLink size={18} />
                </a>
              )}
              {project.youtube && (
                <a
                  href={project.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-[2] flex items-center justify-center gap-3 px-8 py-4 md:py-5 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-[11px] md:text-xs font-black uppercase tracking-[0.2em] hover:shadow-2xl transition-all shadow-xl shadow-red-600/20 active:scale-[0.98]"
                >
                  <FaYoutube size={18} /> Watch Demo
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 px-8 py-4 md:py-5 bg-transparent dark:bg-white/5 text-gray-700 dark:text-white border border-gray-200 dark:border-white/10 rounded-2xl text-[11px] md:text-xs font-black uppercase tracking-[0.2em] hover:bg-gray-50 dark:hover:bg-white/10 transition-all active:scale-[0.98]"
              >
                <FaGithub size={20} /> Source
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
