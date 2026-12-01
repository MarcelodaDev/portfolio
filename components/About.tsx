"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import SectionLabel from "./SectionLabel";
import FloatingIcons from "./FloatingIcons";

export default function About() {
  const { t } = useLanguage();
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-20 md:px-12 md:py-32"
    >
      <FloatingIcons />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionLabel label={t.about.index} />

        <div className="grid grid-cols-1 gap-16 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="mb-8 text-4xl font-bold tracking-tight text-white md:text-6xl">
              {t.about.title}
            </h2>
            <div className="space-y-5 text-lg text-foreground/80 md:text-xl">
              {t.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex aspect-[4/5] w-full max-w-sm items-center justify-center overflow-hidden border border-white/10 bg-neutral-900"
          >
            {!photoError && (
              <Image
                src="/images/foto.jpg"
                width={900}
                height={1125}
                sizes="(min-width: 768px) 24rem, 100vw"
                alt={t.about.photoAlt}
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
              />
            )}
            {photoError && (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1}
                className="h-24 w-24 text-neutral-700"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8" />
              </svg>
            )}
            <div className="pointer-events-none absolute inset-0 border border-white/5" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
