"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "./Button";

const links = [
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/projects", label: "Projects" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/community", label: "Community" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-base/85 backdrop-blur">
      <div className="container-max section-pad flex h-16 items-center justify-between">
        <Link href="/" className="focus-ring font-display text-lg tracking-wide">
          VISAKH
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/community/ask" variant="secondary" className="text-xs px-4 py-2.5">
            Ask a Question
          </Button>
        </div>

        <button
          className="focus-ring md:hidden text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden border-t border-border bg-base px-6 pb-6 pt-2"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring block py-3 text-base text-ink-muted hover:text-ink border-b border-border/60"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/community/ask" variant="secondary" className="mt-4 w-full">
            Ask a Question
          </Button>
        </nav>
      )}
    </header>
  );
}
