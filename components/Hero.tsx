"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 md:px-12"
    >
      <div className="relative z-10">
        <div className="overflow-hidden">
          <h1
            className="hero-rise text-[16vw] font-bold leading-[0.85] tracking-tight text-white md:text-[13vw]"
          >
            MARCELO
          </h1>
        </div>
        <div className="overflow-hidden">
          <span
            className="hero-rise block text-[16vw] [animation-delay:80ms] font-bold leading-[0.85] tracking-tight text-neutral-500 md:text-[13vw]"
          >
            OROZCO
          </span>
        </div>
        <div className="mt-4 overflow-hidden md:mt-6">
          <p
            className="hero-rise text-sm tracking-[0.12em] [animation-delay:160ms] text-muted md:text-lg md:tracking-[0.3em]"
          >
            {t.hero.role}
          </p>
        </div>
        <p className="mt-4 max-w-xl text-base text-foreground/80 md:text-lg">
          {t.hero.tagline}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-11 items-center gap-3 border border-accent bg-accent px-6 py-3 text-xs font-semibold tracking-widest text-background transition-colors hover:border-accent-dark hover:bg-accent-dark"
          >
            {t.hero.cta} <span aria-hidden>→</span>
          </a>
          <a
            href="/cv/Marcelo_Orozco_CV.pdf"
            download
            className="inline-flex min-h-11 items-center border border-white/25 px-6 py-3 text-xs font-medium tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {t.hero.cv}
          </a>
          <a
            href="https://www.linkedin.com/in/marcelo-orozco-26b188390/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center px-2 py-3 text-xs tracking-widest text-foreground/70 transition-colors hover:text-accent"
          >
            LINKEDIN
          </a>
        </div>
      </div>

      <div
        className="absolute bottom-10 right-6 z-10 text-right md:right-12"
      >
        <p className="text-xs tracking-widest text-foreground/70 md:text-sm">
          {t.hero.subtitle}
        </p>
      </div>

      <div
        className="absolute bottom-10 left-6 z-10 flex items-center gap-2 md:left-12"
      >
        <span className="h-8 w-px animate-pulse bg-accent motion-reduce:animate-none" />
        <p className="text-xs tracking-[0.3em] text-muted">
          {t.hero.scroll}
        </p>
      </div>
    </section>
  );
}
