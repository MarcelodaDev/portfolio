"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-28 pt-24 supports-[height:100svh]:min-h-[100svh] md:px-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="mb-4 flex items-center gap-2 text-xs tracking-widest text-muted sm:hidden">
          <span aria-hidden className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {t.nav.available}
        </p>
        <div className="overflow-hidden">
          <h1
            className="hero-rise [animation-delay:100ms] text-[16vw] font-bold leading-[0.85] tracking-tight text-white md:text-[min(13vw,11rem)]"
          >
            MARCELO
          </h1>
        </div>
        <div className="overflow-hidden">
          <span
            className="hero-rise block text-[16vw] [animation-delay:220ms] font-bold leading-[0.85] tracking-tight text-neutral-500 md:text-[min(13vw,11rem)]"
          >
            OROZCO
          </span>
        </div>
        <div className="mt-4 overflow-hidden md:mt-6">
          <p
            className="hero-rise text-sm tracking-[0.12em] [animation-delay:340ms] text-muted md:text-lg md:tracking-[0.3em]"
          >
            {t.hero.role}
          </p>
        </div>
        <p className="hero-fade-up mt-4 max-w-xl [animation-delay:550ms] text-base text-foreground/80 md:text-lg">
          {t.hero.tagline}
        </p>
        <div className="hero-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:700ms]">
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

      <div className="absolute inset-x-6 bottom-10 z-10 md:inset-x-12">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4">
          <div
            className="hero-fade-up ml-auto text-right [animation-delay:900ms]"
          >
            <p className="text-xs tracking-widest text-foreground/70 md:text-sm">
              {t.hero.subtitle}
            </p>
          </div>

          <div
            className="hero-fade-up order-first flex items-center gap-2 [animation-delay:1100ms]"
          >
            <span aria-hidden className="relative h-8 w-px overflow-hidden bg-accent/30">
              <span className="scroll-drop absolute inset-x-0 top-0 h-1/2 bg-accent" />
            </span>
            <p className="text-xs tracking-[0.3em] text-muted">
              {t.hero.scroll}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
