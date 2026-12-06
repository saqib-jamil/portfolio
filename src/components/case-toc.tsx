"use client";

import { useEffect, useState } from "react";

/** R2 — sticky "test steps" contents for case studies; steps tick as you scroll past. */
export function CaseToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let idx = 0;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      // At the very bottom, the last step is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = items.length - 1;
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <nav aria-label="Case study sections" className="sticky top-24" data-testid="case-toc">
      <p className="label-mono">Test steps</p>
      <ol className="mt-4 space-y-0.5 font-mono text-[0.8125rem]">
        {items.map((it, i) => {
          const state = i < active ? "done" : i === active ? "active" : "todo";
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={state === "active" ? "step" : undefined}
                data-state={state}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors ${
                  state === "active"
                    ? "bg-accent-soft text-accent"
                    : state === "done"
                      ? "text-ink hover:bg-surface-2"
                      : "text-muted hover:bg-surface-2 hover:text-ink"
                }`}
              >
                <span aria-hidden="true" className={`w-3 ${state === "done" ? "text-pass" : ""}`}>
                  {state === "done" ? "✓" : state === "active" ? "▸" : "○"}
                </span>
                <span className={state === "active" ? "" : "text-faint"}>{String(i + 1).padStart(2, "0")}</span>
                {it.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
