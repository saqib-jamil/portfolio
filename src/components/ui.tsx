import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Button                                                              */
/* ------------------------------------------------------------------ */

type Variant = "primary" | "outline" | "accent" | "inverse" | "inverse-outline";

const base =
  "inline-flex w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-medium transition-[opacity,background-color,color,border-color] duration-150";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-bg hover:opacity-85",
  outline: "border border-ink text-ink hover:bg-ink hover:text-bg",
  accent: "bg-accent text-on-accent hover:opacity-90",
  inverse: "bg-bg text-ink hover:opacity-90",
  "inverse-outline": "border border-bg/30 text-bg hover:border-bg",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

/** Internal navigation styled as a button. */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}

/** Plain anchor (downloads, files, external) styled as a button. */
export function ButtonAnchor({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a {...props} className={buttonClass(variant, className)} />;
}

/** Real <button> (form submit, actions). */
export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} {...props} className={buttonClass(variant, className)} />;
}

/* ------------------------------------------------------------------ */
/* IconLink — external profile links (always new tab, always labelled) */
/* ------------------------------------------------------------------ */

export function IconLink({
  href,
  label,
  children,
  className = "",
}: {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className={`inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-ink ${className}`}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* StatusMark — the only place status colours are used                 */
/* ------------------------------------------------------------------ */

type Status = "pass" | "pending" | "fail" | "current";

const statusColour: Record<Status, { text: string; dot: string }> = {
  pass: { text: "text-pass", dot: "bg-pass" },
  pending: { text: "text-pending", dot: "bg-pending" },
  fail: { text: "text-red-700 dark:text-red-400", dot: "bg-red-700 dark:bg-red-400" },
  current: { text: "text-accent", dot: "bg-accent" },
};

export function StatusMark({
  status,
  children,
  pill = false,
  className = "",
}: {
  status: Status;
  children: ReactNode;
  pill?: boolean;
  className?: string;
}) {
  const c = statusColour[status];
  return (
    <span
      className={`inline-flex w-fit shrink-0 items-center gap-2 font-mono text-xs ${c.text} ${
        pill && status === "current" ? "rounded-full bg-accent-soft px-2.5 py-1" : ""
      } ${className}`}
    >
      <span className={`size-1.5 rounded-full ${c.dot}`} aria-hidden="true" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Label — small monospace annotation, sentence case                    */
/* ------------------------------------------------------------------ */

export function Label({ children, className = "", as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "h2" | "h3" | "span" | "dt" }) {
  return <Tag className={`label-mono ${className}`}>{children}</Tag>;
}
