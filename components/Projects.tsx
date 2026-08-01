"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionLabel from "./SectionLabel";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative px-6 py-32 md:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionLabel label={t.projects.index} />

        <h2 className="mb-16 text-4xl font-bold tracking-tight text-white md:text-6xl">
          {t.projects.title}
        </h2>

        <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
          {t.projects.items.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-1 items-center gap-4 py-10 transition-colors hover:bg-neutral-900/60 md:grid-cols-[auto_1fr_auto] md:gap-10 md:px-6"
            >
              <span className="font-mono text-sm text-muted transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-2xl font-semibold text-white transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-2 font-mono text-xs tracking-wide text-muted">
                  {project.stack}
                </p>
                <p className="mt-3 max-w-2xl text-sm text-foreground/70 md:text-base">
                  {project.description}
                </p>
              </div>

              <span className="hidden items-center gap-2 text-xs tracking-widest text-foreground/60 transition-colors group-hover:text-accent md:flex">
                {t.projects.viewProject}
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
