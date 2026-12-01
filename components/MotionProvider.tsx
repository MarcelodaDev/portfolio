"use client";

import { useEffect } from "react";
import { MotionConfig, MotionGlobalConfig, useReducedMotion } from "framer-motion";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();

  // reducedMotion="user" solo quita desplazamientos; esto quita además los fundidos.
  useEffect(() => {
    MotionGlobalConfig.skipAnimations = !!reduceMotion;
  }, [reduceMotion]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
