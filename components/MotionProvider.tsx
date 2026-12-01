"use client";

import { MotionConfig } from "framer-motion";

// Con movimiento reducido, framer-motion quita desplazamiento, escala y giro, y conserva los fundidos.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
