"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section empty">
      <p className="eyebrow">Something went wrong</p>
      <h1>An unexpected error occurred.</h1>
      <p style={{ color: "var(--muted)", fontSize: ".9rem", margin: ".5rem 0 1.5rem" }}>
        You can try again or return to the homepage.
      </p>
      <div style={{ display: "flex", gap: ".8rem", flexWrap: "wrap" }}>
        <button className="button gold" onClick={reset}>
          Try again
        </button>
        <Link className="button" href="/">
          Back home →
        </Link>
      </div>
    </section>
  );
}
