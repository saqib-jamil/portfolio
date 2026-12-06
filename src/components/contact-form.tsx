"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "./ui";

type Fields = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 20) e.message = "Please write at least 20 characters so I can understand your request.";
  return e;
}

/**
 * No backend: on submit, the form validates input and opens the visitor's
 * email app with a pre-filled message. See README to switch to a form service.
 *
 * Inputs are uncontrolled (values read on submit), so text typed before the
 * page finishes hydrating is never lost.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function clearError(key: keyof Fields) {
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const fields: Fields = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      setSent(false);
      return;
    }

    const subject = `${fields.topic} — from ${fields.name.trim()}`;
    const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`;
    const url = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.dataset.mailto = url;
    window.location.href = url;
    setSent(true);
  }

  const input =
    "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";

  const errorText = (key: keyof Fields) =>
    errors[key] && (
      <p id={`contact-${key}-error`} role="alert" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
        {errors[key]}
      </p>
    );

  const a11y = (key: keyof Fields) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    onInput: () => clearError(key),
  });

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Contact form" data-testid="contact-form" className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium">
            Name
          </label>
          <input id="contact-name" name="name" autoComplete="name" className={input} {...a11y("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            className={input}
            {...a11y("email")}
          />
          {errorText("email")}
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="text-sm font-medium">
          What is this about?
        </label>
        <select id="contact-topic" name="topic" defaultValue="Full-time role" className={input}>
          <option>Full-time role</option>
          <option>Part-time role</option>
          <option>Contract or freelance project</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <textarea id="contact-message" name="message" rows={5} className={`${input} resize-y`} {...a11y("message")} />
        {errorText("message")}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="accent">
          Send message
          <Send className="size-4" aria-hidden="true" />
        </Button>
        <p className="text-sm text-faint">Opens your email app with the message ready to send.</p>
      </div>

      <p role="status" aria-live="polite" className="text-sm text-pass">
        {sent && `Your email app should now be open. If it didn't open, email me directly at ${site.email}.`}
      </p>
    </form>
  );
}
