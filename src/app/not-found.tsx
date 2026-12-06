import { ButtonLink } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70dvh] flex-col justify-center py-24">
      <p className="font-mono text-sm text-muted">
        <span className="text-red-700 dark:text-red-400">✕ 1 failed</span>{"  "}expect(page).toExist()
      </p>
      <h1 className="mt-6 font-serif text-[clamp(4rem,14vw,9rem)] leading-none tracking-tight">404</h1>
      <p className="mt-6 max-w-md text-lg text-muted">
        This page doesn&apos;t exist — a bug I didn&apos;t catch, or a link that moved. Either way, here&apos;s a
        way back.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/#work" variant="outline">See my work</ButtonLink>
      </div>
    </section>
  );
}
