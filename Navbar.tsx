"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/news-basics", label: "Basics" },
  { href: "/news", label: "Headlines" },
  { href: "/news-pagination", label: "Pagination" },
  { href: "/news-infinite", label: "Infinite scroll" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-[#0F2A43] text-white shadow-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
      >
        <Link
          href="/"
          className="flex items-center gap-3 font-bold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <Logo />
          <span className="text-lg">Daily Wire</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
                  isActive(link.href)
                    ? "bg-white/15 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/api/news?page=1&pageSize=5"
              className="ml-2 rounded-md bg-amber-400 px-3 py-2 text-sm font-semibold text-[#0F2A43] hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-white"
            >
              API
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 hover:bg-white/10 md:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="border-t border-white/10 px-4 pb-3 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`block rounded-md px-3 py-3 text-sm font-medium ${
                  isActive(link.href)
                    ? "bg-white/15"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/api/news?page=1&pageSize=5"
              className="mt-2 block rounded-md bg-amber-400 px-3 py-3 text-sm font-semibold text-[#0F2A43]"
            >
              API
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
