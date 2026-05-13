"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import { useAnimationsEnabled } from "@/context/animations";

interface Props {
  onContactClick: () => void;
}

export default function CTA({ onContactClick }: Props) {
  const animated = useAnimationsEnabled();

  return (
    <section className="bg-brown section-padding py-24 md:py-32 text-center">
      <motion.div
        initial={animated ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="font-heading text-[clamp(32px,5vw,56px)] text-white font-normal leading-[1.15]">
          Have a Project
          <br />
          <em className="text-slate-blue">in Mind?</em>
        </h2>
        <p className="font-body text-white/50 text-lg italic mt-6 max-w-md mx-auto">
          Whether it's a historic restoration, a new addition built in period style, or a
          renovation — we'd love to hear about it.
        </p>
        <div className="mt-10">
          <Button variant="primary" size="lg" onClick={onContactClick}>
            Get in Touch
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
