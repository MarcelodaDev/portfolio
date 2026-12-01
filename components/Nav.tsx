"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Nav() {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    // La franja central de la pantalla decide qué sección está activa.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:text-background"
      >
        {t.nav.skip}
      </a>
      <nav className="px-6 py-3 md:px-12">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
        <a href="#hero" className="flex min-h-11 items-center gap-3">
          <span className="whitespace-nowrap text-sm font-medium tracking-wide">Marcelo Orozco</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full motion-reduce:animate-none bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="whitespace-nowrap text-xs tracking-widest text-muted">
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
                  aria-current={active === link.href ? "true" : undefined}
                  className="flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-accent aria-[current]:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={toggleLang}
            className="flex min-h-11 items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs tracking-widest transition-colors hover:border-accent hover:text-accent"
            aria-label={`ES / EN: ${t.nav.changeLang}`}
          >
            <span className={lang === "es" ? "text-accent" : ""}>ES</span>
            <span className="text-muted">/</span>
            <span className={lang === "en" ? "text-accent" : ""}>EN</span>
          </button>

          <button
            ref={menuButton}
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
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-white/10 bg-background px-6 py-2 text-xs tracking-widest lg:hidden">
          {t.nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} aria-current={active === link.href ? "true" : undefined} className="block py-3 hover:text-accent aria-[current]:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
