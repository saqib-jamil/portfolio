"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-page flex min-h-[70dvh] flex-col justify-center py-24">
      <p className="font-mono text-sm text-muted">Unexpected error</p>
      <h1 className="mt-6 font-serif text-5xl tracking-tight sm:text-6xl">Something went wrong.</h1>
      <p className="mt-6 max-w-md text-lg text-muted">
        The page failed to load. Try again, or head back to the homepage.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button onClick={() => retry()}>Try again</Button>
        <ButtonLink href="/" variant="outline">Back to home</ButtonLink>
      </div>
    </section>
  );
}
