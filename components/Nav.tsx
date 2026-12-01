"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Nav() {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-12">
        <a href="#hero" className="flex min-h-11 items-center gap-3">
          <span className="whitespace-nowrap text-sm font-medium tracking-wide">Marcelo Orozco</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full motion-reduce:animate-none bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="whitespace-nowrap text-[10px] tracking-widest text-muted">
              {t.nav.available}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <ul className="hidden gap-6 text-xs tracking-widest text-foreground/80 lg:flex lg:gap-8">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={toggleLang}
            className="flex min-h-11 items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-[11px] tracking-widest transition-colors hover:border-accent hover:text-accent"
            aria-label="Toggle language"
          >
            <span className={lang === "es" ? "text-accent" : ""}>ES</span>
            <span className="text-muted">/</span>
            <span className={lang === "en" ? "text-accent" : ""}>EN</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.nav.menu}
            className="flex h-11 w-11 items-center justify-center text-xl leading-none lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-white/10 bg-background px-6 py-2 text-xs tracking-widest lg:hidden">
          {t.nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block py-3 hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
