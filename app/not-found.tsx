import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section empty">
      <p className="eyebrow">404</p>
      <h1>That page took a different path.</h1>
      <p style={{ color: "var(--muted)", fontSize: ".9rem", margin: ".5rem 0 1.5rem" }}>
        The page you&apos;re looking for doesn&apos;t exist — it may have moved
        or never existed.
      </p>
      <Link className="button gold" href="/">
        Back home →
      </Link>
    </section>
  );
}
