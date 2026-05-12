"use client";

import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-brown/80 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-cream w-full max-w-lg rounded-sm shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brown px-8 py-6 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-white text-2xl">Start a Project</h3>
                <p className="font-body text-white/50 text-sm mt-1">We'd love to hear about it.</p>
              </div>
              <button onClick={onClose} className="text-white/60 hover:text-white transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Form */}
            <div className="p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-body text-[11px] tracking-[1.5px] uppercase text-brown/60 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-brown/20 py-2 font-body text-brown focus:border-slate-blue outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-body text-[11px] tracking-[1.5px] uppercase text-brown/60 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-brown/20 py-2 font-body text-brown focus:border-slate-blue outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-body text-[11px] tracking-[1.5px] uppercase text-brown/60 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-brown/20 py-2 font-body text-brown focus:border-slate-blue outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-body text-[11px] tracking-[1.5px] uppercase text-brown/60 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full bg-transparent border-b border-brown/20 py-2 font-body text-brown focus:border-slate-blue outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block font-body text-[11px] tracking-[1.5px] uppercase text-brown/60 mb-2">
                  Tell us about your project
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-brown/20 py-2 font-body text-brown focus:border-slate-blue outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <Button variant="primary" className="w-full text-center">
                  Send Message
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
