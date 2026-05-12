"use client";

import { motion, AnimatePresence } from "motion/react";
import type { Project } from "@/data/projects";
import TagIcon from "@/components/ui/TagIcon";

interface Props {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export default function ProjectGrid({ projects, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {projects.map((p) => (
          <motion.button
            key={p.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            onClick={() => onSelect(p)}
            className="group text-left"
          >
            <div className="aspect-[4/3] bg-cream-dark flex items-center justify-center overflow-hidden relative">
              <span className="font-body text-brown/30 text-xs tracking-wider uppercase">
                {p.title}
              </span>
              <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/20 transition-colors duration-300 flex items-center justify-center">
                <span className="font-body text-[11px] tracking-[2px] uppercase text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Project
                </span>
              </div>
            </div>
            <h3 className="font-heading text-brown text-lg mt-3 group-hover:text-slate-blue-dark transition-colors">
              {p.title}
            </h3>
            <div className="flex gap-2 mt-2">
              {p.tags.map((t) => (
                <TagIcon key={t} tag={t} className="w-5 h-5 text-brown/40" />
              ))}
            </div>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
