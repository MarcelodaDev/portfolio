"use client";

import { motion, type Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const nameVariants: Variants = {
  hidden: { y: "100%", opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 md:px-12"
    >
      <div className="relative z-10">
        <div className="overflow-hidden">
          <motion.h1
            custom={0}
            initial="hidden"
            animate="visible"
            variants={nameVariants}
            className="text-[16vw] font-bold leading-[0.85] tracking-tight text-white md:text-[13vw]"
          >
            MARCELO
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.span
            custom={1}
            initial="hidden"
            animate="visible"
            variants={nameVariants}
            className="block text-[16vw] font-bold leading-[0.85] tracking-tight text-neutral-500 md:text-[13vw]"
          >
            OROZCO
          </motion.span>
        </div>
        <div className="mt-4 overflow-hidden md:mt-6">
          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={nameVariants}
            className="text-sm tracking-[0.3em] text-muted md:text-lg"
          >
            {t.hero.role}
          </motion.p>
        </div>
        <motion.a
          href="#projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mr-6 mt-8 inline-flex items-center gap-3 border border-accent px-6 py-3 text-xs font-medium tracking-widest text-accent transition-colors hover:bg-accent hover:text-background"
        >
          {t.hero.cta} <span aria-hidden>→</span>
        </motion.a>
        <a
          href="https://www.linkedin.com/in/marcelo-orozco-26b188390/"
          target="_blank"
          rel="noopener noreferrer"
          className="mr-6 mt-4 inline-block text-xs tracking-widest text-foreground/70 transition-colors hover:text-accent"
        >
          LINKEDIN
        </a>
        <a
          href="/cv/Marcelo_Orozco_CV.pdf"
          download
          className="mt-4 inline-block text-xs tracking-widest text-foreground/70 transition-colors hover:text-accent"
        >
          {t.hero.cv}
        </a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-10 right-6 z-10 text-right md:right-12"
      >
        <p className="text-xs tracking-widest text-foreground/70 md:text-sm">
          {t.hero.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute bottom-10 left-6 z-10 flex items-center gap-2 md:left-12"
      >
        <span className="h-8 w-px animate-pulse bg-accent motion-reduce:animate-none" />
        <p className="text-[10px] tracking-[0.3em] text-muted">
          {t.hero.scroll}
        </p>
      </motion.div>
    </section>
  );
}
