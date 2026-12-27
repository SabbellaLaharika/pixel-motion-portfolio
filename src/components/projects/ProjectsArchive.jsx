"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  LayoutGrid,
  Play,
  Search,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { allProjects } from "@/data/projects";

const normalizeCategory = (cat) => {
  if (!cat) return "Other";
  if (cat === "Backend Development") return "Backend";
  return cat;
};

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
};

const FEATURED_PRIORITY = new Map([
  ["medecho", 1],
  ["ragscope", 2],
  ["collaborative-ai-agent-orchestration-framework", 3],
  ["document-qa-rag-pipeline", 4],
  ["bank-account-management-system", 5],
  ["multi-tenant-saas-platform-with-project-task-management", 6],
  ["event-driven-user-activity-tracking-service", 7],
  ["production-ready-payment-gateway-async-webhooks", 8],
]);

const DIFFICULTY_RANK = { Hard: 3, Intermediate: 2, Easy: 1 };

const getImportanceScore = (project) => {
  if (FEATURED_PRIORITY.has(project.id)) {
    return 1000 - FEATURED_PRIORITY.get(project.id);
  }
  const hasDemo = Boolean(project.youtube || project.liveDemo);
  if (!hasDemo) {
    return (DIFFICULTY_RANK[project.difficulty] || 0) * 10;
  }
  let score = 500;
  if (project.id === "git-mastery-challenge-devops-simulator") return 100;
  score += (DIFFICULTY_RANK[project.difficulty] || 1) * 50;
  score += Math.min((project.docker || []).length * 5, 25);
  score += Math.min((project.techStack || []).length, 20);
  return score;
};

const LOCAL_IMAGES = {
  medecho: "/projects/medecho.webp",
  "bank-account-management-system": "/projects/bank.webp",
  "ftp-stream-monitor": "/projects/ftp.webp",
  "conflict-free-versioned-docs": "/projects/docs.webp",
  "multi-tenant-saas-platform-with-project-task-management":
    "/projects/saas.webp",
  "event-driven-user-activity-tracking-service": "/projects/tracking.webp",
  "production-ready-payment-gateway-async-webhooks":
    "/projects/payment-gateway.webp",
};

export default function ProjectsArchive() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyWithDemos, setOnlyWithDemos] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(true);

  const categories = useMemo(() => {
    const counts = new Map();
    for (const p of allProjects) {
      const cat = normalizeCategory(p.category);
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return [
      { name: "All", count: allProjects.length },
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects
      .filter((project) => {
        const cat = normalizeCategory(project.category);
        if (selectedCategory !== "All" && cat !== selectedCategory) {
          return false;
        }
        if (onlyWithDemos && !project.youtube && !project.liveDemo) {
          return false;
        }
        if (!q) return true;

        const haystack = [
          project.title,
          project.description,
          cat,
          ...(project.techStack || []),
          ...(project.domains || []),
          ...(project.roles || []),
          ...(project.industry || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return haystack.includes(q);
      })
      .sort((a, b) => getImportanceScore(b) - getImportanceScore(a));
  }, [query, selectedCategory, onlyWithDemos]);

  const clearFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setOnlyWithDemos(false);
  };

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#f8fafc] dark:bg-black transition-colors">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Top Bar */}
        <div className="mb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 hover:text-primary transition-colors mb-6 group"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Portfolio
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">
                System Architecture Archive
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
                All Engineering Repositories
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-3 max-w-2xl">
                Explore {allProjects.length} projects across distributed
                backends, AI/LLM pipelines, full-stack platforms, and DevOps
                infrastructure.
              </p>
            </div>
            <a
              href="https://www.youtube.com/@LaharikaSabbella"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-bold uppercase tracking-wider hover:bg-red-500 hover:text-white transition-all self-start md:self-auto"
            >
              <FaYoutube size={16} />
              YouTube Channel
            </a>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="glass rounded-3xl p-5 md:p-6 mb-10 border border-black/5 dark:border-white/10 space-y-5">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by project name, tech stack (e.g. LangGraph, RabbitMQ, Docker), or domain..."
                aria-label="Search projects"
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white dark:bg-gray-950 border border-black/10 dark:border-white/10 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700 dark:hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setOnlyWithDemos((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  onlyWithDemos
                    ? "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30"
                    : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 border-black/10 dark:border-white/10 hover:border-primary/40"
                }`}
              >
                <Video size={14} />
                Has Demo
              </button>

              <button
                onClick={() => setShowThumbnails((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  showThumbnails
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 border-black/10 dark:border-white/10 hover:border-primary/40"
                }`}
              >
                <LayoutGrid size={14} />
                {showThumbnails ? "Compact Cards" : "Video Previews"}
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  selectedCategory === cat.name
                    ? "bg-primary/15 text-primary border-primary/40"
                    : "bg-white/60 dark:bg-white/5 text-gray-600 dark:text-gray-400 border-black/5 dark:border-white/10 hover:text-primary"
                }`}
              >
                {cat.name}{" "}
                <span className="opacity-60 ml-1">({cat.count})</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-1">
            <span>
              Showing{" "}
              <strong className="text-gray-900 dark:text-white">
                {filteredProjects.length}
              </strong>{" "}
              of {allProjects.length} repositories
            </span>
            {(query || selectedCategory !== "All" || onlyWithDemos) && (
              <button
                onClick={clearFilters}
                className="text-primary font-bold hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {filteredProjects.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center border border-black/5 dark:border-white/10">
            <p className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              No matching repositories found
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Try adjusting your search query or clearing the active filters.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const stack = project.techStack || [];
              const visibleStack = stack.slice(0, 5);
              const extraStack = stack.length - 5;
              const category = normalizeCategory(project.category);
              const youtubeId = getYouTubeId(project.youtube);
              const localImg = LOCAL_IMAGES[project.id];
              const thumbSrc = youtubeId
                ? `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`
                : localImg;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(idx * 0.03, 0.3),
                  }}
                  className="group bg-white dark:bg-gray-950 border border-black/[0.06] dark:border-white/10 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
                >
                  <div>
                    {/* Video Thumbnail / Live Site Preview / Coming Soon */}
                    {showThumbnails &&
                      (youtubeId ? (
                        <a
                          href={project.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${project.title} video demo`}
                          className="relative block aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-b border-black/5 dark:border-white/5"
                        >
                          <Image
                            src={`https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`}
                            alt={`${project.title} demo thumbnail`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            loading="lazy"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
                              <Play size={20} className="fill-white ml-0.5" />
                            </div>
                          </div>
                        </a>
                      ) : project.liveDemo ? (
                        <div className="relative block aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-b border-black/5 dark:border-white/5">
                          <iframe
                            src={project.liveDemo}
                            title={`${project.title} live preview`}
                            loading="lazy"
                            className="w-[400%] h-[400%] origin-top-left scale-[0.25] border-0 pointer-events-none"
                          />
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live app`}
                            className="absolute inset-0 z-10 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                          >
                            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
                              Live Preview ↗
                            </span>
                          </a>
                        </div>
                      ) : localImg && !youtubeId ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} architecture`}
                          className="relative block aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-b border-black/5 dark:border-white/5"
                        >
                          <Image
                            src={localImg}
                            alt={`${project.title} architecture`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            loading="lazy"
                            className="object-cover transition-transform duration-500 group-hover:scale-105 dark:brightness-[0.94]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
                            Architecture ↗
                          </span>
                        </a>
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="relative block aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-900 border-b border-black/5 dark:border-white/5"
                        >
                          <Image
                            src={`https://opengraph.githubassets.com/1/${project.github.replace("https://github.com/", "")}`}
                            alt={`${project.title} GitHub repository preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            loading="lazy"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                          <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
                            GitHub Repo ↗
                          </span>
                        </a>
                      ))}

                    <div className="p-6 pb-0">
                      <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-primary/20">
                          {category}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider rounded-full border border-amber-500/20">
                            <Sparkles size={10} /> Featured
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg font-extrabold text-gray-900 dark:text-white mb-2.5 group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h2>

                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3 mb-5">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-gray-50 dark:bg-white/5 text-[10px] font-bold text-gray-600 dark:text-gray-400 rounded-md border border-black/5 dark:border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraStack > 0 && (
                        <span className="px-2 py-1 text-[10px] font-black text-gray-400">
                          +{extraStack}
                        </span>
                      )}
                    </div>

                    {/* Direct Action Links */}
                    <div className="flex items-center gap-2.5 pt-4 border-t border-black/5 dark:border-white/5 flex-wrap">
                      {!showThumbnails && project.youtube && (
                        <a
                          href={project.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white border border-red-500/20 text-[11px] font-bold uppercase tracking-wider transition-all"
                        >
                          <FaYoutube size={14} /> Watch Demo
                        </a>
                      )}
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-white hover:opacity-90 text-[11px] font-bold uppercase tracking-wider transition-opacity"
                        >
                          <ExternalLink size={13} /> Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:text-primary border border-black/5 dark:border-white/10 text-[11px] font-bold uppercase tracking-wider transition-colors ml-auto"
                        >
                          <FaGithub size={14} /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
