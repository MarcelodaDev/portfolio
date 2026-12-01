"use client";

import { motion, useReducedMotion } from "framer-motion";

const icons = [
  { label: "</>", top: "8%", left: "6%", size: "text-6xl", duration: 7 },
  { label: "{ }", top: "18%", left: "82%", size: "text-7xl", duration: 9 },
  { label: "⚛", top: "62%", left: "88%", size: "text-8xl", duration: 8 },
  { label: "λ", top: "72%", left: "10%", size: "text-7xl", duration: 6 },
  { label: "TS", top: "40%", left: "2%", size: "text-5xl", duration: 10 },
  { label: "()", top: "85%", left: "60%", size: "text-6xl", duration: 7.5 },
  { label: "#", top: "5%", left: "45%", size: "text-6xl", duration: 8.5 },
  { label: "PY", top: "50%", left: "50%", size: "text-5xl", duration: 9.5 },
];

export default function FloatingIcons() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {icons.map((icon, i) => (
        <motion.span
          key={i}
          className={`absolute font-mono font-bold text-neutral-800/40 ${icon.size}`}
          style={{ top: icon.top, left: icon.left }}
          animate={reduceMotion ? undefined : { y: [0, -20, 0] }}
          transition={{
            duration: icon.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {icon.label}
        </motion.span>
      ))}
    </div>
  );
}
