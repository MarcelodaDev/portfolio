"use client";

import { motion } from "framer-motion";

export default function SectionLabel({ label }: { label: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mb-10 flex items-center gap-4"
    >
      <span className="font-mono text-xs tracking-widest text-accent">
        {label}
      </span>
      <motion.span
        aria-hidden
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          visible: { clipPath: "inset(0 0% 0 0)" },
        }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="h-px flex-1 bg-white/10"
      />
    </motion.div>
  );
}
