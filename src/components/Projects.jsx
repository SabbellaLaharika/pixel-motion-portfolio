"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectDetailPanel from "@/components/projects/ProjectDetailPanel";

export default function Projects() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const detailRef = useRef(null);

  const selectedProject =
    selectedIndex !== null ? featuredProjects[selectedIndex] : null;

  const handleCardClick = (index) => {
    setSelectedIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    if (selectedIndex !== null && detailRef.current) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 100);
    }
  }, [selectedIndex]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const child = container.firstElementChild;
    if (!child) return;
    const cardWidth = child.offsetWidth + 32;
    const index = Math.round(container.scrollLeft / cardWidth);
    const safeIndex = Math.max(
      0,
      Math.min(index, featuredProjects.length - 1)
    );
    if (safeIndex !== activeIndex) {
      setActiveIndex(safeIndex);
    }
  };

  const scrollToProject = (index) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const child = container.firstElementChild;
    if (!child) return;
    const cardWidth = child.offsetWidth + 32;
    container.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isHovered || selectedIndex !== null) return;

    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % featuredProjects.length;
      scrollToProject(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered, selectedIndex, activeIndex]);

  const scroll = (direction) => {
    const nextIndex =
      direction === "left"
        ? Math.max(0, activeIndex - 1)
        : Math.min(featuredProjects.length - 1, activeIndex + 1);
    scrollToProject(nextIndex);
  };

  return (
    <section
      id="projects"
      className="py-24 bg-[#f8fafc] dark:bg-black transition-colors overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-primary uppercase mb-4">
              Engineering Portfolio
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
              Featured Case Studies
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/projects"
              className="text-sm font-bold text-gray-600 dark:text-gray-400 hover:text-primary transition-colors flex items-center group"
            >
              View All Projects{" "}
              <ExternalLink
                size={16}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => scroll("left")}
                className="w-12 h-12 rounded-full bg-white dark:bg-white/5 hover:bg-primary hover:text-white flex items-center justify-center transition-all border border-black/5 dark:border-white/10 shadow-sm"
                aria-label="Scroll left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-12 h-12 rounded-full bg-white dark:bg-white/5 hover:bg-primary hover:text-white flex items-center justify-center transition-all border border-black/10 dark:border-white/10 shadow-sm"
                aria-label="Scroll right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide px-2 -mx-2 touch-pan-x"
          style={{ scrollPadding: "24px" }}
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isSelected={selectedIndex === index}
              onClick={() => handleCardClick(index)}
            />
          ))}
        </div>

        {/* Interactive Pagination Indicators */}
        <div className="flex justify-center items-center gap-1 mt-2 mb-8">
          {featuredProjects.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToProject(index)}
              className="min-w-[24px] min-h-[24px] p-1.5 flex items-center justify-center cursor-pointer"
              aria-label={`Go to project ${index + 1}`}
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-500 relative overflow-hidden ${
                  activeIndex === index
                    ? "w-8 bg-primary shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                    : "w-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-500"
                }`}
              >
                <span
                  className={`absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent transition-opacity duration-500 ${
                    activeIndex === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              </span>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <AnimatePresence mode="wait">
          {selectedProject && (
            <ProjectDetailPanel
              key={selectedIndex}
              project={selectedProject}
              detailRef={detailRef}
              onClose={() => setSelectedIndex(null)}
              onZoomImage={setZoomedImage}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12 cursor-pointer"
            onClick={() => setZoomedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-7xl max-h-[92vh] flex items-center justify-center"
            >
              <Image
                src={zoomedImage.src}
                alt={zoomedImage.title}
                width={1280}
                height={1280}
                loading="lazy"
                className="w-auto h-auto max-w-full max-h-[88vh] object-contain rounded-3xl shadow-3xl border border-white/10"
              />
              <button
                aria-label="Close zoomed diagram"
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white rounded-full p-4 md:p-5 backdrop-blur-md transition-all border border-white/10 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomedImage(null);
                }}
              >
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
