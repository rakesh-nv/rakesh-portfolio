"use client";

import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links as contact } from "../data/social";

const links = [
  ["Work", "/#work"],
  ["About", "/#about"],
  ["Skills", "/#skills"],
  ["Principles", "/#principles"],
  ["Contact", "/#contact"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cta = contact.email ?? "/#contact";

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <nav className="nav-pill" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Rakesh NV — home">
          <span className="brand-mark" aria-hidden="true">RN</span>
          <span className="brand-name">Rakesh NV</span>
        </Link>

        <div className="nav-links">
          {links.map(([name, href]) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
        </div>

        <a className="nav-cta" href={cta}>
          <span>Get in touch</span>
          <span className="nav-cta__icon" aria-hidden="true">
            <ArrowUpRight size={14} strokeWidth={2.4} />
          </span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div id="mobile-nav" className="mobile-nav" hidden={!open}>
        {links.map(([name, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {name}
          </Link>
        ))}
        <a className="mobile-nav__cta" href={cta} onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}
