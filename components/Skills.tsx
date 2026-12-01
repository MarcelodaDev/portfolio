"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionLabel from "./SectionLabel";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative px-6 py-20 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionLabel label={t.skills.index} />

        <h2 className="mb-16 text-4xl font-bold tracking-tight text-white md:text-6xl">
          {t.skills.title}
        </h2>

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
          {t.skills.groups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-background p-8 transition-colors hover:bg-neutral-900 md:p-10"
            >
              <h3 className="mb-6 font-mono text-sm tracking-widest text-accent">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-3 text-base text-foreground/80 md:text-lg">
                {group.items.map((item, idx) => (
                  <li key={item} className="flex items-center">
                    <span>{item}</span>
                    {idx !== group.items.length - 1 && (
                      <span className="ml-2 text-muted">/</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
