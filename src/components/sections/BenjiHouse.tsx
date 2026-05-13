"use client";

import { motion } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useAnimationsEnabled } from "@/context/animations";

export default function BenjiHouse() {
  const animated = useAnimationsEnabled();

  return (
    <section id="benji-house" className="bg-slate-blue">
      {/* Intro band */}
      <div className="section-padding py-8 md:py-10 text-center">
        <SectionHeading
          label="Est. McKinney, Texas"
          title={<>THE <em className="text-brown uppercase">BENJI</em> HOUSE</>}
          subtitle="The project that started it all."
          light
        />
      </div>

      {/* Story — two-column */}
      <div className="bg-cream">
        <div className="section-padding py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image placeholder */}
            <motion.div
              initial={animated ? { opacity: 0, x: -30 } : { opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] bg-cream-dark flex items-center justify-center"
            >
              <span className="font-body text-brown/30 text-sm tracking-wider uppercase">
                Historic Dowell House Photo
              </span>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={animated ? { opacity: 0, x: 30 } : { opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <h3 className="font-heading text-[clamp(28px,3.5vw,42px)] text-brown leading-[1.2]">
                A Local Landmark.
                <br />
                <em className="text-slate-blue">A Cultural Icon.</em>
              </h3>
              <p className="font-body text-brown/70 leading-relaxed mt-6">
                Built in the 1870s and named after one of McKinney's founding families, the Dowell
                House at 1104 South Tennessee Street is one of the oldest surviving homes in the city
                and a genuine piece of local history.
              </p>
              <p className="font-body text-brown/70 leading-relaxed mt-4">
                It became known far beyond McKinney in 1974, when independent filmmaker Joe Camp
                chose it as a key location for his film Benji. The film became one of the most
                beloved family films of its era, and the house has been a draw ever since.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Restoration story */}
        <div className="section-padding pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <motion.div
              initial={animated ? { opacity: 0, x: -30 } : { opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <h3 className="font-heading text-[clamp(28px,3.5vw,42px)] text-brown leading-[1.2]">
                Restored to Live in.
                <br />
                <em className="text-slate-blue">Not Just to Look At.</em>
              </h3>
              <p className="font-body text-brown/70 leading-relaxed mt-6">
                Ian purchased the Dowell House in 2020, not as a professional job, but as a personal
                one. He was going to make it his family's home. That influenced everything about how
                the work was approached.
              </p>
              <p className="font-body text-brown/70 leading-relaxed mt-4">
                Every original element that could be saved was saved. Where new work was needed,
                each decision was held to the same standard: would this be true to how the house was
                actually built in the 1870s?
              </p>
              <p className="font-body text-brown/70 leading-relaxed mt-4">
                The experience of working with a historic building on its own terms is what led
                directly to the creation of Benji Restoration. The company carries its name because
                of what he learned there.
              </p>
            </motion.div>

            {/* Image placeholder */}
            <motion.div
              initial={animated ? { opacity: 0, x: 30 } : { opacity: 1, x: 0 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="order-1 lg:order-2 aspect-[4/5] bg-cream-dark flex items-center justify-center"
            >
              <span className="font-body text-brown/30 text-sm tracking-wider uppercase">
                Restoration in Progress
              </span>
            </motion.div>
          </div>
        </div>

        {/* Gallery placeholders */}
        <div className="section-padding pb-16 md:pb-24">
          <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-2 gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                initial={animated ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`bg-cream-dark flex items-center justify-center ${
                  i === 0 ? "row-span-2 h-full" : "aspect-video"
                }`}
              >
                <span className="font-body text-brown/20 text-xs tracking-wider uppercase">
                  Photo {i + 1}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
