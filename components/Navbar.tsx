"use client";

import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { links as contact } from "../data/social";

const links = [
  ["Work", "/#work"],
  ["About", "/#about"],
  ["Skills", "/#skills"],
  ["Principles", "/#principles"],
  ["Projects", "/projects"],
  ["Journey", "/journey"],
  ["Teaching", "/teaching"],
  ["Contact", "/#contact"],
] as const;

/** Page links (not home-page anchors) are marked active on their own route. */
const isActive = (href: string, path: string) =>
  !href.startsWith("/#") && (path === href || path.startsWith(`${href}/`));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  // Drawer open: lock page scroll, move focus in, close on Escape or when
  // the viewport grows past the mobile breakpoint; give focus back on close.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      toggleRef.current?.focus({ preventScroll: true });
    };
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
          {links.map(([name, href]) => {
            const active = isActive(href, path);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {name}
              </Link>
            );
          })}
        </div>

        <a className="nav-cta" href={cta}>
          <span>Get in touch</span>
          <span className="nav-cta__icon" aria-hidden="true">
            <ArrowUpRight size={14} strokeWidth={2.4} />
          </span>
        </a>

        <button
          ref={toggleRef}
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

      <div
        className="drawer-backdrop"
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <aside
        id="mobile-nav"
        className="mobile-nav"
        aria-label="Menu"
        inert={!open}
      >
        <div className="mobile-nav__head">
          <span className="mobile-nav__title">Menu</span>
          <button
            ref={closeRef}
            className="nav-toggle mobile-nav__close"
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mobile-nav__links">
          {links.map(([name, href], i) => {
            const active = isActive(href, path);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={active ? "is-active" : undefined}
                aria-current={active ? "page" : undefined}
                style={{ "--i": i } as CSSProperties}
              >
                {name}
              </Link>
            );
          })}
        </div>

        <a className="mobile-nav__cta" href={cta} onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={15} />
        </a>
      </aside>
    </header>
  );
}
