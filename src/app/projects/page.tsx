"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { AnimationsProvider, useAnimationsEnabled } from "@/context/animations";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactModal from "@/components/layout/ContactModal";
import FilterBar from "@/components/projects/FilterBar";
import ProjectGrid from "@/components/projects/ProjectGrid";
import ProjectModal from "@/components/projects/ProjectModal";
import { projects, type Project } from "@/data/projects";
import type { ServiceTag } from "@/data/services";

function ProjectsContent() {
  const searchParams = useSearchParams();
  const animated = useAnimationsEnabled();
  const [contactOpen, setContactOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ServiceTag | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const filter = searchParams.get("filter") as ServiceTag | null;
    if (filter) setActiveFilter(filter);
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (!activeFilter) return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <AnimationsProvider storageKey="benji-projects">
      <Navbar onContactClick={() => setContactOpen(true)} variant="static" />
      <main className="bg-cream min-h-screen pb-20">
        <div className="section-padding">
          {/* Header */}
          <motion.div
            initial={animated ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12 pt-12"
          >
            <p className="font-body text-[11px] tracking-[3px] uppercase text-slate-blue mb-4">
              Portfolio
            </p>
            <h1 className="font-heading text-[clamp(36px,5vw,56px)] text-brown">
              Our Projects
            </h1>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={animated ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mb-14"
          >
            <FilterBar active={activeFilter} onChange={setActiveFilter} />
          </motion.div>

          {/* Grid */}
          <ProjectGrid projects={filtered} onSelect={setSelectedProject} />

          {filtered.length === 0 && (
            <p className="text-center font-body text-brown/40 mt-16">
              No projects found for this filter.
            </p>
          )}
        </div>
      </main>
      <Footer onContactClick={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </AnimationsProvider>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cream flex items-center justify-center">
          <p className="font-body text-brown/40 text-sm tracking-wider uppercase">Loading...</p>
        </div>
      }
    >
      <ProjectsContent />
    </Suspense>
  );
}
