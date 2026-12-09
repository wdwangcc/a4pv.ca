"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LangSwitch from "@/components/LangSwitch";
import type { Locale } from "@/lib/i18n";

interface NavLink {
  href: string;
  label: string;
}

export default function MobileNav({
  locale,
  navLinks,
  donateHref,
  donateLabel,
  langLabel,
}: {
  locale: Locale;
  navLinks: NavLink[];
  donateHref: string;
  donateLabel: string;
  langLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 text-foreground/70"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6l-12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full z-20 flex flex-col gap-1 border-b border-black/10 bg-background px-6 py-4 shadow-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-2 text-base text-foreground/80 transition hover:bg-black/5 hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={donateHref}
            className="mt-2 rounded-full bg-primary px-4 py-2 text-center text-base text-white transition hover:bg-primary-dark"
          >
            {donateLabel}
          </Link>
          <div className="mt-2">
            <LangSwitch locale={locale} label={langLabel} />
          </div>
        </nav>
      )}
    </div>
  );
}
