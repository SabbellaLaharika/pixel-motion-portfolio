"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";

export default function ProjectCard({ project, index, isSelected, onClick }) {
  const visibleTech = project.tech.slice(0, 4);
  const extraTechCount = project.tech.length - 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="snap-start shrink-0 cursor-pointer"
      style={{ width: "min(380px, 88vw)" }}
      onClick={onClick}
    >
      <div
        className={`group relative h-full p-[2px] rounded-[2rem] overflow-hidden transition-all duration-500 ${
          isSelected
            ? "ring-4 ring-primary/10 shadow-2xl shadow-primary/20"
            : "hover:shadow-2xl"
        }`}
      >
        {/* Rotating Gradient Layer */}
        <div
          className={`absolute inset-0 z-0 transition-opacity duration-500 ${
            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          }`}
        >
          <div className="absolute inset-[-150%] animate-rotate bg-[conic-gradient(from_0deg,transparent_20%,var(--primary)_50%,transparent_80%)]" />
        </div>

        {/* Main Card Content Layer */}
        <div className="relative z-10 h-full w-full bg-white dark:bg-gray-950 border border-black/[0.05] dark:border-white/5 rounded-[1.95rem] flex flex-col transition-all duration-500">
          <div className="absolute top-4 right-4 z-20">
            <span className="px-3 py-1 bg-white/95 dark:bg-black/60 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20 rounded-full shadow-sm">
              {project.category}
            </span>
          </div>

          <div className="p-7 pb-4">
            <h4 className="text-xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
              {project.shortTitle}
            </h4>
            <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 leading-tight uppercase tracking-wider line-clamp-1">
              {project.impact}
            </p>
          </div>

          {/* Architecture Image */}
          <div className="mx-7 relative aspect-[1.95/1] overflow-hidden rounded-2xl bg-gray-50 dark:bg-black/40 border border-black/[0.08] dark:border-white/[0.08] shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 88vw, 340px"
              loading="lazy"
              style={{ objectPosition: project.objectPosition || "center" }}
              className="object-cover scale-[1.25] transition-transform duration-700 group-hover:scale-[1.3] opacity-95 group-hover:opacity-100 dark:brightness-[0.94]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/[0.05] dark:from-black/[0.2] to-transparent pointer-events-none" />

            <div className="hidden md:flex absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-all items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary bg-white/95 dark:bg-black/90 px-4 py-2 rounded-xl shadow-xl border border-primary/10">
                Inspect Architecture <ArrowUpRight size={14} />
              </div>
            </div>
          </div>

          <div className="p-7 pt-5 mt-auto">
            <div className="flex flex-wrap items-center gap-1.5 mb-5">
              {visibleTech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 bg-gray-50 dark:bg-white/5 text-[9px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-tighter rounded-md border border-black/5 dark:border-white/5"
                >
                  {t}
                </span>
              ))}
              {extraTechCount > 0 && (
                <span className="text-[9px] font-black text-gray-400 dark:text-gray-600 ml-1">
                  +{extraTechCount}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-black/5 dark:border-white/5 pt-4">
              <div className="flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 dark:text-gray-500 hover:text-primary transition-colors p-2 -ml-2"
                  aria-label={`${project.title} GitHub`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub size={20} />
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:hidden text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20 px-3 py-1.5 rounded-lg bg-primary/5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live Demo
                  </a>
                )}
                {!project.demo && project.youtube && (
                  <a
                    href={project.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="md:hidden inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-red-500 border border-red-500/20 px-3 py-1.5 rounded-lg bg-red-500/5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaYoutube size={12} /> Watch Demo
                  </a>
                )}
              </div>

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex text-[10px] font-black uppercase tracking-[0.2em] text-primary items-center group/demo"
                  onClick={(e) => e.stopPropagation()}
                >
                  Live System{" "}
                  <ExternalLink
                    size={14}
                    className="ml-2 group-hover/demo:translate-x-0.5 transition-transform"
                  />
                </a>
              ) : project.youtube ? (
                <a
                  href={project.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex text-[10px] font-black uppercase tracking-[0.2em] text-red-500 hover:text-red-400 items-center gap-1.5 group/demo"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaYoutube size={14} /> Watch Demo
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
