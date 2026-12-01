"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionLabel from "./SectionLabel";

const EMAIL = "marcelodav2002@gmail.com";
const GITHUB = "github.com/MarcelodaDev";
const LINKEDIN = "https://www.linkedin.com/in/marcelo-orozco-26b188390/";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel label={t.contact.index} />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-5xl font-bold leading-tight tracking-tight text-white md:text-8xl"
        >
          {t.contact.message}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
        >
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex w-fit items-center gap-3 border border-accent px-8 py-4 text-sm font-medium tracking-widest text-accent transition-colors hover:bg-accent hover:text-background"
          >
            {t.contact.cta}
            <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">
              →
            </span>
          </a>

          <div className="flex flex-col text-sm text-foreground/70 md:text-right">
            <a href={`mailto:${EMAIL}`} className="flex min-h-11 items-center transition-colors hover:text-accent md:justify-end">
              {EMAIL}
            </a>
            <a
              href={`https://${GITHUB}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center transition-colors hover:text-accent md:justify-end"
            >
              {GITHUB}
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center transition-colors hover:text-accent md:justify-end">
              LinkedIn
            </a>
          </div>
        </motion.div>

        <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs tracking-widest text-muted md:flex-row">
          <span>© {new Date().getFullYear()} MARCELO OROZCO</span>
          <span>{t.contact.footer}</span>
        </div>
      </div>
    </section>
  );
}
