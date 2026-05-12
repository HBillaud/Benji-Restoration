"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/projects";
import TagIcon from "@/components/ui/TagIcon";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const [idx, setIdx] = useState(0);

  if (!project) return null;

  const totalSlides = project.images.length + (project.videos?.length ?? 0);

  const prev = () => setIdx((i) => (i - 1 + totalSlides) % totalSlides);
  const next = () => setIdx((i) => (i + 1) % totalSlides);

  const isVideo = idx >= project.images.length;
  const videoIdx = idx - project.images.length;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-brown/90 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-cream w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 text-brown/50 hover:text-brown transition-colors bg-cream/80 backdrop-blur-sm p-2"
            aria-label="Close"
          >
            <X size={20} strokeWidth={1.5} />
          </button>

          {/* Carousel */}
          <div className="relative aspect-video bg-cream-dark flex items-center justify-center">
            {isVideo && project.videos ? (
              <iframe
                src={`https://www.youtube.com/embed/${project.videos[videoIdx].youtubeId}`}
                title={project.videos[videoIdx].title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <span className="font-body text-brown/30 text-sm tracking-wider uppercase">
                {project.images[idx]?.alt ?? "Project Image"}
              </span>
            )}

            {/* Nav arrows */}
            {totalSlides > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 hover:bg-white transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 hover:bg-white transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === idx ? "bg-brown" : "bg-brown/20"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="p-8 md:p-10">
            <div className="flex gap-3 mb-4">
              {project.tags.map((t) => (
                <TagIcon key={t} tag={t} className="w-6 h-6 text-slate-blue" />
              ))}
            </div>
            <h2 className="font-heading text-brown text-3xl md:text-4xl">{project.title}</h2>
            <p className="font-body text-brown/70 leading-relaxed mt-4">{project.description}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
