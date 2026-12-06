"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";
import { buttonClass } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus(); // return focus to the control that opened the menu
    };
    // Everything behind the full-screen menu is inert: not focusable, not read out.
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-line bg-bg" : "border-transparent bg-bg/0"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        {/* Accessible name matches the visible text ("Saqib Jamil"), as WCAG 2.5.3 requires. */}
        <Link href="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full bg-ink font-serif text-lg text-bg"
          >
            SJ
          </span>
          <span className="sr-only text-sm font-medium tracking-tight sm:not-sr-only">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.resumePath}
            download={site.resumeFileName}
            className={buttonClass("primary", "hidden px-4 py-2 sm:inline-flex")}
          >
            Resume
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            data-testid="menu-toggle"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Reading progress hairline */}
      <div
        aria-hidden="true"
        data-testid="scroll-progress"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent motion-reduce:hidden"
        style={{ transform: `scaleX(${progress})` }}
      />

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-bg lg:hidden"
        >
          <ul className="container-page flex flex-col py-6">
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-serif text-3xl"
                >
                  <span className="label-mono">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <a
                href={site.resumePath}
                download={site.resumeFileName}
                className={buttonClass("primary")}
              >
                Download resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
