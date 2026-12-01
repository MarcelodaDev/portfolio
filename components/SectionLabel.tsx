"use client";

import { motion } from "framer-motion";

export default function SectionLabel({ label }: { label: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="font-mono text-xs tracking-widest text-accent">
        {label}
      </span>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="h-px flex-1 origin-left bg-white/10"
      />
    </div>
  );
}
