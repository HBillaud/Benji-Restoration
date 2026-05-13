"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useAnimationsEnabled } from "@/context/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceIcon from "@/components/ui/Icons";
import { services } from "@/data/services";

export default function Services() {
  const animated = useAnimationsEnabled();

  return (
    <section id="services" className="bg-brown section-padding py-20 md:py-28">
      <SectionHeading
        title="What We Do"
        accent="Every project is different. The standard isn't."
        light
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
        {services.map((s, i) => (
          <motion.div
            key={s.tag}
            initial={animated ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group bg-white/[0.06] border border-white/[0.08] p-8 flex flex-col items-start hover:bg-white/[0.1] transition-colors duration-300"
          >
            <div className="text-slate-blue mb-6">
              <ServiceIcon name={s.icon} className="w-10 h-10" />
            </div>
            <h3 className="font-heading text-white text-xl mb-3">{s.title}</h3>
            <p className="font-body text-white/50 text-sm leading-relaxed flex-1">
              {s.description}
            </p>
            <Link
              href={`/projects?filter=${s.tag}`}
              className="font-body text-slate-blue text-[12px] tracking-[1.5px] uppercase mt-6 hover:text-slate-blue-light transition-colors"
            >
              View Projects →
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
