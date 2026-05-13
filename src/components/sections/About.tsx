"use client";

import { motion } from "motion/react";
import { useAnimationsEnabled } from "@/context/animations";

export default function About() {
  const animated = useAnimationsEnabled();

  return (
    <section id="about" className="bg-cream section-padding py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
        {/* Portrait placeholder */}
        <motion.div
          initial={animated ? { opacity: 0, x: -30 } : { opacity: 1, x: 0 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="aspect-[3/4] bg-cream-dark flex items-center justify-center"
        >
          <span className="font-body text-brown/30 text-sm tracking-wider uppercase">
            Founder Portrait
          </span>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={animated ? { opacity: 0, x: 30 } : { opacity: 1, x: 0 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <h2 className="font-heading text-[clamp(28px,3.5vw,42px)] text-brown leading-[1.2]">
            Built on a Lifetime of
            <br />
            <em className="text-slate-blue font-bold">Getting It Right.</em>
          </h2>
          <p className="font-body text-brown/70 leading-relaxed mt-6">
            Ian bought his first house in the late 1980s, a fixer-upper property in Kansas City
            that he worked on with the help of his father for several years. That's where he first
            learned construction: hands-on, starting with what didn't work and figuring it out from
            there.
          </p>
          <p className="font-body text-brown/70 leading-relaxed mt-4">
            He went back to school and graduated as an electrical engineer. The two things go
            together more than people expect. Engineering teaches you to understand a system before
            you change it, and buildings are no different.
          </p>
          <p className="font-body text-brown/70 leading-relaxed mt-4">
            Over the following decades — in Dallas, time spent abroad, and eventually McKinney — he
            continued to work on every house he lived in, whether it was Victorian, Colonial
            Revival, Tudor, or even mid-century. Each one taught him something, and by the time he
            took on the Dowell House in 2020, he'd been doing this kind of work for over thirty
            years.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
