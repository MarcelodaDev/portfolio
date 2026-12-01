"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionLabel from "./SectionLabel";
import StackTags from "./StackTags";
import type { ProjectItem } from "@/lib/translations";

// <dialog> con showModal() deja inerte el resto de la página y cierra con Escape.
function ProjectDialog({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  // false mientras corre la animación de salida: el dialog sigue abierto y modal.
  const isPresent = useIsPresent();
  const reduceMotion = useReducedMotion();
  const offset = (y: number, scale: number) => (reduceMotion ? {} : { y, scale });

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, []);

  return (
    <motion.dialog
      ref={ref}
      initial={{ opacity: 0, ...offset(32, 0.96) }}
      animate={{ opacity: 1, ...offset(0, 1) }}
      exit={{ opacity: 0, ...offset(24, 0.97), transition: { duration: 0.22, ease: "easeIn" } }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      aria-label={project.name}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`project-dialog m-auto max-h-[85vh] w-[calc(100%-3rem)] max-w-2xl overflow-y-auto border border-white/10 bg-neutral-950 p-0 text-foreground backdrop:bg-black/80 backdrop:backdrop-blur-sm ${isPresent ? "" : "closing"}`}
    >
      <div className="p-8 md:p-10">
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              autoFocus
              onClick={onClose}
              className="min-h-11 px-2 text-xs tracking-widest text-muted transition-colors hover:text-white"
            >
              {t.projects.close} ✕
            </button>
          </div>

          <StackTags stack={project.stack} />
          <h3 className="mt-4 text-3xl font-bold text-white">
            {project.name}
          </h3>
          <p className="mt-4 text-sm text-foreground/70 md:text-base">
            {project.description}
          </p>

          <div className="mt-8 space-y-6">
            {(["phases", "challenges", "solutions"] as const).map((key) => {
              const list = project.details[key];
              if (!list?.length) return null;
              return (
                <div key={key}>
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
                    {t.projects.detailLabels[key]}
                  </h4>
                  <ul className="space-y-2">
                    {list.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-foreground/80">
                        <span className="text-muted">·</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            <div>
              <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
                {t.projects.detailLabels.result}
              </h4>
              <p className="text-sm text-foreground/80">
                {project.details.result}
              </p>
            </div>
          </div>
      </div>
    </motion.dialog>
  );
}

function ProjectActions({ project, onMore }: { project: ProjectItem; onMore: () => void }) {
  const { t } = useLanguage();
  const link =
    "flex min-h-11 items-center gap-2 text-sm tracking-wider text-foreground/70 transition-colors hover:text-accent";

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
      {project.demoLink ? (
        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className={link}>
          {t.projects.viewProject}
          <span aria-hidden className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">
            →
          </span>
        </a>
      ) : project.githubLink ? null : (
        <span className="text-sm tracking-wider text-muted">{t.projects.comingSoon}</span>
      )}

      {project.githubLink && (
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={link}>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.82 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.42.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .32.21.67.8.56A11.51 11.51 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" />
        </svg>
          {t.projects.viewCode}
        </a>
      )}

      <button
        type="button"
        onClick={onMore}
        className="min-h-11 text-sm tracking-wider text-accent underline-offset-4 transition-colors hover:text-white hover:underline"
      >
        {t.projects.moreInfo}
      </button>
    </div>
  );
}

const reveal = (i: number) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] as const },
});

export default function Projects() {
  const { t } = useLanguage();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const featured = t.projects.items.filter((p) => p.featured);
  const others = t.projects.items.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel label={t.projects.index} />

        <h2 className="mb-16 text-4xl font-bold tracking-tight text-white md:text-6xl">
          {t.projects.title}
        </h2>

        <div className="flex flex-col gap-8">
          {featured.map((project, i) => (
            <motion.article
              key={project.name}
              {...reveal(i)}
              className="group grid grid-cols-1 border border-white/10 transition-colors hover:border-white/25 lg:grid-cols-[1.25fr_1fr]"
            >
              {project.image && (
                <div className="overflow-hidden">
                  <Image
                  src={project.image}
                  alt={project.name}
                  width={1280}
                  height={800}
                  sizes="(min-width: 1024px) 40rem, 100vw"
                    className="h-full w-full object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-col justify-center p-6 md:p-8">
                <h3 className="text-2xl font-semibold text-white transition-transform duration-300 motion-safe:group-hover:translate-x-2 md:text-3xl">{project.name}</h3>
                <p className="mb-4 mt-3 text-sm text-foreground/80 md:text-base">{project.description}</p>
                <StackTags stack={project.stack} />
                <ProjectActions project={project} onMore={() => setActiveProject(project)} />
              </div>
            </motion.article>
          ))}
        </div>

        <h3 className="mb-4 mt-16 font-mono text-sm tracking-widest text-accent">{t.projects.others}</h3>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {others.map((project, i) => (
            <motion.li key={project.name} {...reveal(i)} className="group py-8 transition-colors hover:bg-neutral-900/60 md:px-4">
              <h4 className="text-xl font-semibold text-white transition-transform duration-300 motion-safe:group-hover:translate-x-2">{project.name}</h4>
              <p className="mb-4 mt-2 max-w-3xl text-sm text-foreground/80 md:text-base">{project.description}</p>
              <StackTags stack={project.stack} />
              <ProjectActions project={project} onMore={() => setActiveProject(project)} />
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectDialog
            key={activeProject.name}
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
