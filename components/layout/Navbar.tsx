"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/staffing-contracts", label: "Staffing Contracts" },
  { href: "/careers", label: "Careers" },
  { href: "/contact-us", label: "Contact Us" },
];

const OPEN_JOBS_URL =
  "https://jobs.gusto.com/boards/caliber-tech-8f246dbd-b571-41dd-ad75-fdd5bb31d8ae";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  function handleNavClick(e: React.MouseEvent, href: string) {
    if (isActive(href)) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-brand-border bg-white/85 px-5 py-3 shadow-lg backdrop-blur-xl">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary font-mono text-lg font-bold text-white shadow-md shadow-brand-primary/40">
            C
          </span>
          <span className="text-lg font-bold tracking-tight text-brand-ink">
            CALIBER TECH{" "}
            <span className="text-shimmer">LLC</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative text-sm font-semibold transition-colors ${
                  active ? "text-brand-primary" : "text-brand-ink/70 hover:text-brand-primary"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-brand-primary transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="group flex items-center gap-1 text-sm font-semibold text-brand-ink/70 transition-colors hover:text-brand-primary"
            >
              More
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              role="menu"
              className={`absolute top-full right-0 mt-3 w-48 origin-top-right rounded-2xl border border-brand-border bg-white/95 p-2 shadow-lg backdrop-blur-xl transition-all duration-200 ${
                moreOpen
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
            >
              <a
                href={OPEN_JOBS_URL}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setMoreOpen(false)}
                className="block rounded-xl px-3 py-2 text-sm font-semibold text-brand-ink/70 transition-colors hover:bg-brand-surface hover:text-brand-primary"
              >
                Open Jobs
              </a>
            </div>
          </div>
        </div>

        <Link
          href="/request-for-quote"
          className="btn-primary hidden xl:inline-flex"
        >
          Request a Quote
        </Link>

        <button
          type="button"
          className="text-brand-ink transition-transform duration-200 active:scale-90 xl:hidden"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      <div
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-brand-border bg-white/95 shadow-lg backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out xl:hidden ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-2 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-surface text-brand-primary"
                    : "text-brand-ink/70 hover:bg-brand-surface hover:text-brand-primary"
                }`}
                onClick={(e) => {
                  handleNavClick(e, link.href);
                  setOpen(false);
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={OPEN_JOBS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl px-2 py-2 text-sm font-semibold text-brand-ink/70 transition-colors hover:bg-brand-surface hover:text-brand-primary"
            onClick={() => setOpen(false)}
          >
            Open Jobs
          </a>
          <Link
            href="/request-for-quote"
            className="btn-primary mt-2 justify-center"
            onClick={() => setOpen(false)}
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
