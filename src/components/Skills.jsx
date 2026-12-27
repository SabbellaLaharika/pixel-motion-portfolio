"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Database,
  Layers,
  Network,
  Server,
  Share2,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiJavascript,
  SiJest,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOllama,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiPytest,
  SiPython,
  SiPytorch,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const FILTERS = [
  { id: "all", label: "All Stack" },
  { id: "ai", label: "AI & Agents" },
  { id: "backend", label: "Backend & Systems" },
  { id: "data-infra", label: "Data & DevOps" },
];

const skillGroups = [
  {
    id: "ai",
    title: "AI, LLMs & Multi-Agent Systems",
    subtitle: "Agent orchestration, retrieval pipelines & local inference",
    icon: <Cpu size={20} className="text-purple-500" />,
    accent: "from-purple-500/15 to-fuchsia-500/5",
    items: [
      { name: "LangGraph", icon: <SiLangchain className="text-emerald-500" /> },
      { name: "Ollama", icon: <SiOllama className="text-gray-800 dark:text-white" /> },
      { name: "PyTorch", icon: <SiPytorch className="text-orange-500" /> },
      { name: "Python", icon: <SiPython className="text-blue-500" /> },
      { name: "RAG & pgvector", icon: <Database size={15} className="text-purple-400" /> },
      { name: "Qdrant", icon: <Layers size={15} className="text-rose-400" /> },
      { name: "MCP", icon: <Network size={15} className="text-indigo-400" /> },
      { name: "YOLOv8 & Whisper", icon: <Zap size={15} className="text-amber-400" /> },
    ],
  },
  {
    id: "backend",
    title: "Backend & Distributed Architecture",
    subtitle: "Event-driven APIs, CQRS ledgers & real-time protocols",
    icon: <Server size={20} className="text-emerald-500" />,
    accent: "from-emerald-500/15 to-teal-500/5",
    items: [
      { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
      { name: "Express", icon: <SiExpress className="text-gray-700 dark:text-gray-200" /> },
      { name: "FastAPI", icon: <SiFastapi className="text-teal-500" /> },
      { name: "Flask", icon: <SiFlask className="text-gray-700 dark:text-gray-200" /> },
      { name: "Java", icon: <SiOpenjdk className="text-red-500" /> },
      { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
      { name: "Event Sourcing / CQRS", icon: <ShieldCheck size={15} className="text-emerald-400" /> },
      { name: "WebSockets & WebRTC", icon: <Zap size={15} className="text-sky-400" /> },
    ],
  },
  {
    id: "data-infra",
    title: "Databases, Caching & Message Brokers",
    subtitle: "Relational, graph & document stores with async queues",
    icon: <Database size={20} className="text-amber-500" />,
    accent: "from-amber-500/15 to-orange-500/5",
    items: [
      { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-500" /> },
      { name: "Prisma", icon: <SiPrisma className="text-indigo-500 dark:text-indigo-400" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "Neo4j", icon: <Share2 size={15} className="text-cyan-500" /> },
      { name: "Redis", icon: <SiRedis className="text-red-500" /> },
      { name: "RabbitMQ", icon: <SiRabbitmq className="text-orange-500" /> },
      { name: "BullMQ & Celery", icon: <Layers size={15} className="text-amber-500" /> },
    ],
  },
  {
    id: "frontend-devops",
    filterGroup: "data-infra",
    title: "Frontend, Containers & Testing",
    subtitle: "Responsive interfaces, Dockerized services & quality gates",
    icon: <Terminal size={20} className="text-blue-500" />,
    accent: "from-blue-500/15 to-indigo-500/5",
    items: [
      { name: "React", icon: <SiReact className="text-sky-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-gray-900 dark:text-white" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
      { name: "Docker", icon: <SiDocker className="text-blue-500" /> },
      { name: "Nginx", icon: <SiNginx className="text-green-500" /> },
      { name: "OpenAPI / Swagger", icon: <SiSwagger className="text-lime-500" /> },
      { name: "Jest & Pytest", icon: <SiJest className="text-rose-500" /> },
      { name: "Playwright & k6", icon: <SiPytest className="text-sky-500" /> },
    ],
  },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleGroups = skillGroups.filter((group) => {
    if (activeFilter === "all") return true;
    return group.id === activeFilter || group.filterGroup === activeFilter;
  });

  return (
    <section id="skills" className="py-24 transition-colors">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">
              Technical Stack
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
              Tools &amp; Architecture
            </h3>
          </div>

          {/* Interactive Role Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                    isActive
                      ? "text-white border-primary"
                      : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-400 border-black/5 dark:border-white/10 hover:border-primary/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/20 -z-0"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 2x2 Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => (
              <motion.div
                layout
                key={group.title}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group relative rounded-3xl bg-white dark:bg-gray-950 border border-black/[0.06] dark:border-white/10 p-7 md:p-8 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-colors duration-300 overflow-hidden"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${group.accent} opacity-60 pointer-events-none`}
                />

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white dark:bg-black/50 border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      {group.icon}
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                        {group.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Visual Icon Badges */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((item, itemIdx) => (
                      <motion.span
                        key={item.name}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.25,
                          delay: Math.min(itemIdx * 0.03, 0.25),
                        }}
                        whileHover={{ y: -2, scale: 1.03 }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07] text-xs font-bold text-gray-800 dark:text-gray-200 hover:border-primary/40 hover:bg-primary/[0.04] transition-colors cursor-default"
                      >
                        <span className="text-sm shrink-0">{item.icon}</span>
                        {item.name}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
