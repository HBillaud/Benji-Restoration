"use client";

import { motion } from "motion/react";
import { useAnimationsEnabled } from "@/context/animations";

interface Props {
  label?: string;
  title: React.ReactNode;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  accent,
  subtitle,
  align = "center",
  light = false,
}: Props) {
  const animated = useAnimationsEnabled();

  return (
    <motion.div
      initial={animated ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={align === "center" ? "text-center" : "text-left"}
    >
      {label && (
        <p className="font-body text-[11px] tracking-[3px] uppercase text-slate-blue mb-5">
          {label}
        </p>
      )}
      <h2
        className={`font-heading text-[clamp(28px,4vw,48px)] font-normal leading-[1.15] ${
          light ? "text-white" : "text-brown"
        }`}
      >
        {title}
        {accent && (
          <>
            <br />
            <em className="text-slate-blue">{accent}</em>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={`font-body text-base font-light mt-5 max-w-lg leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/60" : "text-brown/60"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
