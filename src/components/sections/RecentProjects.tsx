"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useAnimationsEnabled } from "@/context/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function RecentProjects() {
  const animated = useAnimationsEnabled();
  const featured = projects.slice(0, 3);

  return (
    <section className="bg-slate-blue section-padding py-20 md:py-28">
      <SectionHeading label="Portfolio" title="Recent Projects" light />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        {featured.map((p, i) => (
          <motion.div
            key={p.id}
            initial={animated ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group"
          >
            <div className="aspect-[4/3] bg-slate-blue-light/30 flex items-center justify-center overflow-hidden">
              <span className="font-body text-white/40 text-xs tracking-wider uppercase">
                {p.title}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="font-heading text-white text-xl">{p.title}</h3>
              <p className="font-body text-white/50 text-sm mt-2 line-clamp-2">{p.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/projects"
          className="font-body text-[12px] tracking-[2px] uppercase text-white/70 hover:text-white transition-colors"
        >
          View All Projects →
        </Link>
      </div>
    </section>
  );
}
