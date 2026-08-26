"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#awards", label: "Awards" },
  { href: "#work", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 w-[min(1180px,calc(100%-2rem))] items-center justify-between gap-5">
        <Link
          href="#top"
          aria-label="Peter Adeoye home"
          className="font-heading text-3xl font-bold tracking-tight text-foreground no-underline sm:text-[2.2rem]"
        >
          Peter<span className="text-accent-purple">Adeoye</span>
        </Link>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-label="Open menu"
          onClick={() => setIsOpen((v) => !v)}
          className="ml-auto inline-block h-11 w-11 cursor-pointer rounded-xl border border-border bg-transparent md:hidden"
        >
          <span className="mx-auto my-[5px] block h-0.5 w-[18px] bg-foreground" />
          <span className="mx-auto my-[5px] block h-0.5 w-[18px] bg-foreground" />
          <span className="mx-auto my-[5px] block h-0.5 w-[18px] bg-foreground" />
        </button>

        <nav
          aria-label="Main navigation"
          className={`${
            isOpen ? "flex" : "hidden"
          } absolute left-4 right-4 top-full mt-2 flex-col items-start gap-2 rounded-2xl border border-border bg-white/95 p-4 md:static md:ml-auto md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[0.92rem] text-muted no-underline transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden shrink-0 rounded-[14px] bg-foreground px-5 py-3 text-sm font-semibold text-background no-underline shadow-[0_14px_30px_rgba(17,17,17,0.12)] transition-transform hover:-translate-y-px md:inline-flex"
        >
          Contact Me
        </a>
      </div>
    </header>
  );
}
