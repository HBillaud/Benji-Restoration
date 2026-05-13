"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import { useAnimationsEnabled } from "@/context/animations";

interface Props {
  onContactClick: () => void;
}

export default function Hero({ onContactClick }: Props) {
  const animated = useAnimationsEnabled();

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-[heroZoom_20s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brown/30 via-brown/50 to-brown/80" />

      {/* Content */}
      <motion.div
        initial={animated ? { opacity: 0, y: 30 } : { opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        className="relative z-10 text-center px-6 max-w-[800px]"
      >
        <h1 className="font-heading text-[clamp(42px,6vw,72px)] font-normal leading-[1.15] text-white">
          Built with History.
          <br />
          <em className="text-slate-blue-light">Made for Today.</em>
        </h1>
        <p className="font-body text-[clamp(14px,1.8vw,18px)] font-light italic text-white/75 mt-5 max-w-[520px] mx-auto leading-relaxed">
          Thoughtful construction &amp; restoration rooted in craft, character, and a deep respect
          for the past.
        </p>
        <div className="flex gap-4 justify-center flex-wrap mt-10">
          <Button variant="primary" onClick={onContactClick}>
            Start a Project
          </Button>
          <Button variant="outline" href="/projects">
            View Our Work
          </Button>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={animated ? { opacity: 0 } : { opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-[2px] uppercase text-white/40">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
