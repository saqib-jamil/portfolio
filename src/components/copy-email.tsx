"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Copies the email address — works for recruiters on webmail, where a mailto:
 * link does nothing. Falls back to a hidden textarea when the Clipboard API is blocked.
 */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      setState(ok ? "copied" : "failed");
    }
  }

  return (
    <div className="mt-3 flex items-center gap-3">
      <button
        type="button"
        onClick={copy}
        data-testid="copy-email"
        className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line px-3.5 text-sm transition-colors hover:border-ink"
      >
        {state === "copied" ? (
          <Check className="size-4 text-pass" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        Copy email
      </button>
      <span role="status" aria-live="polite" className="text-sm text-muted">
        {state === "copied" && "Copied to clipboard"}
        {state === "failed" && "Couldn't copy. Please select the address above."}
      </span>
    </div>
  );
}
