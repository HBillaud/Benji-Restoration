"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { X } from "lucide-react";

interface Props {
  onContactClick: () => void;
  variant?: "default" | "static";
}

const links = [
  { label: "Home", href: "/#home" },
  { label: "The Benji House", href: "/#benji-house" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
];

export default function Navbar({ onContactClick, variant = "default" }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (variant === "static") return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`z-50 flex items-center justify-between transition-all duration-400 ${
          variant === "static"
            ? "relative bg-brown py-4 px-6 md:px-12"
            : scrolled
            ? "fixed top-0 inset-x-0 bg-brown/95 backdrop-blur-md py-3 px-6 md:px-12"
            : "fixed top-0 inset-x-0 bg-gradient-to-b from-brown/70 to-transparent py-5 px-6 md:px-12"
        }`}
      >
        <Link href="/" className="font-heading text-white text-lg tracking-[3px] uppercase font-medium">
          Benji Restoration
        </Link>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="font-body text-[13px] tracking-[1.5px] uppercase text-white/80 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-slate-blue-light after:transition-all hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={onContactClick}
              className="font-body text-[13px] tracking-[1.5px] uppercase text-white/80 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-slate-blue-light after:transition-all hover:after:w-full"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-[1.5px] bg-white" />
          <span className="block w-6 h-[1.5px] bg-white" />
          <span className="block w-4 h-[1.5px] bg-white" />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brown flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-6 text-white"
              aria-label="Close menu"
            >
              <X size={28} strokeWidth={1.5} />
            </button>
            <nav className="flex flex-col items-center gap-8">
              {links.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-heading text-white text-2xl tracking-wide"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.08 }}
              >
                <button
                  onClick={() => { setMobileOpen(false); onContactClick(); }}
                  className="font-heading text-slate-blue text-2xl tracking-wide"
                >
                  Contact
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
