
"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "./ui";

type Fields = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(f: Fields): Errors {
  const e: Errors = {};

  if (f.name.trim().length < 2)
    e.name = "Please enter your name.";

  if (!EMAIL_RE.test(f.email.trim()))
    e.email = "Please enter a valid email address.";

  if (f.message.trim().length < 20)
    e.message =
      "Please write at least 20 characters so I can understand your request.";

  return e;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function clearError(key: keyof Fields) {
    if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();

    const form = ev.currentTarget;

    const data = new FormData(form);

    const fields: Fields = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    // Existing validation
    const found = validate(fields);

    setErrors(found);
    setSent(false);
    setSubmitError("");

    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const accessKey =
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        throw new Error("Contact form configuration is missing.");
      }

      // Web3Forms submission
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: new URLSearchParams({
            access_key: accessKey,
            name: fields.name.trim(),
            email: fields.email.trim(),
            subject: `${fields.topic} — from ${fields.name.trim()}`,
            message: fields.message.trim(),
            from_name: "Saqib Jamil Portfolio",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      // Success
      setSent(true);
      form.reset();
      setErrors({});

    } catch (error) {
      console.error("Contact form submission failed:", error);

      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  }

  const input =
    "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";

  const errorText = (key: keyof Fields) =>
    errors[key] && (
      <p
        id={`contact-${key}-error`}
        role="alert"
        className="mt-1.5 text-sm text-red-700 dark:text-red-400"
      >
        {errors[key]}
      </p>
    );

  const a11y = (key: keyof Fields) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key]
      ? `contact-${key}-error`
      : undefined,
    onInput: () => clearError(key),
  });

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Contact form"
      data-testid="contact-form"
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            className={input}
            {...a11y("name")}
          />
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
        <select
          id="contact-topic"
          name="topic"
          defaultValue="Full-time role"
          className={input}
        >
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
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          className={`${input} resize-y`}
          {...a11y("message")}
        />
        {errorText("message")}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="accent"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Send message"}
          <Send className="size-4" aria-hidden="true" />
        </Button>

        <p className="text-sm text-faint">
          {isSubmitting
            ? "Sending your message..."
            : "I'll get back to you as soon as possible."}
        </p>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="text-sm text-pass"
      >
        {sent && "Your message has been sent successfully. Thank you for reaching out!"}
      </p>

      {submitError && (
        <p
          role="alert"
          className="text-sm text-red-700 dark:text-red-400"
        >
          {submitError}
        </p>
      )}
    </form>
  );
}
