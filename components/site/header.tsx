"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "./theme-toggle";

const nav = [
  { name: "Services", href: "#services" },
  { name: "Our work", href: "#work" },
  { name: "Get a quote", href: "#quote" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 h-16 border-b transition-colors duration-300",
          scrolled || open ? "border-line/70 bg-page/80 backdrop-blur-xl" : "border-transparent bg-page"
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-pill focus:bg-navy focus:px-4 focus:py-2 focus:text-white dark:focus:text-brand"
        >
          Skip to content
        </a>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <a href="#top" className="flex min-h-11 items-center gap-2.5" onClick={() => setOpen(false)}>
            <Image src="/img/logo-mark.png" alt="" width={32} height={32} className="h-8 w-8 rounded-lg" priority />
            <span className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">Fancy Printing Press</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {nav.slice(0, 3).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 text-[0.9375rem] text-sub transition-colors hover:text-ink"
              >
                {item.name}
              </a>
            ))}
            <ThemeToggle />
            <a href="#contact" className="btn btn-navy min-h-9 px-4 text-[0.9375rem]">
              Contact us
            </a>
          </nav>

          <div className="-mr-2 flex items-center md:hidden">
            <ThemeToggle />

          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-page md:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col pt-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="headline py-3 text-[2rem] text-ink"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
