"use client";

import { motion, useReducedMotion } from "framer-motion";

// Cada icono vive en la franja de relleno superior o inferior de la sección
// (py-20 en móvil, py-32 desde md), así nunca queda detrás del texto.
const icons = [
  { label: "</>", position: "top-4 left-[6%]", size: "md:text-6xl", duration: 7 },
  { label: "#", position: "top-3 left-[34%]", size: "md:text-6xl", duration: 8.5 },
  { label: "TS", position: "top-6 left-[60%]", size: "md:text-5xl", duration: 10 },
  { label: "{ }", position: "top-3 left-[80%]", size: "md:text-7xl", duration: 9 },
  { label: "λ", position: "bottom-4 left-[9%]", size: "md:text-7xl", duration: 6 },
  { label: "PY", position: "bottom-6 left-[36%]", size: "md:text-5xl", duration: 9.5 },
  { label: "()", position: "bottom-3 left-[62%]", size: "md:text-6xl", duration: 7.5 },
  { label: "⚛", position: "bottom-3 left-[84%]", size: "md:text-8xl", duration: 8 },
];

export default function FloatingIcons() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none overflow-hidden">
      {icons.map((icon, i) => (
        <motion.span
          key={icon.label}
          className={`absolute font-mono text-3xl font-bold text-neutral-700/60 ${icon.position} ${icon.size}`}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span
            className="block"
            animate={reduceMotion ? undefined : { y: [0, -10, 0], rotate: [0, i % 2 ? -7 : 7, 0] }}
            transition={{ duration: icon.duration, repeat: Infinity, ease: "easeInOut" }}
          >
            {icon.label}
          </motion.span>
        </motion.span>
      ))}
    </div>
  );
}
