import Link from "next/link";
import { links } from "../data/social";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link className="brand" href="/" aria-label="Rakesh NV — home">
            <span className="brand-mark" aria-hidden="true">RN</span>
            <span className="brand-name">Rakesh NV</span>
          </Link>
          <p>Flutter developer &amp; software engineer.</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <Link href="/projects">Projects</Link>
          <Link href="/journey">Journey</Link>
          <Link href="/teaching">Teaching</Link>
          {links.github && (
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {links.linkedin && (
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {links.email && <a href={links.email}>Email</a>}
        </nav>
      </div>
      <div className="container footer-base">
        <small>© {year} Rakesh NV</small>
        <small>Built with Next.js · Designed with care</small>
      </div>
    </footer>
  );
}
