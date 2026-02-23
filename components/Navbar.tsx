"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/site.config";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/photobooth", label: "Photobooth" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Liên hệ" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/60 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6" aria-label="Main">
        <Link href="/" className="text-lg font-bold text-stone-900">
          {siteConfig.brandName}
        </Link>
        <button
          type="button"
          className="rounded-md border border-stone-300 px-3 py-2 text-sm text-stone-700 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          Menu
        </button>
        <ul className="hidden items-center gap-6 text-sm font-medium text-stone-700 md:flex">
          {links.map((item) => (
            <li key={item.href}>
              <Link className="transition hover:text-stone-900" href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div id="mobile-nav" className={`${open ? "block" : "hidden"} border-t border-stone-200 bg-white md:hidden`}>
        <ul className="mx-auto flex w-full max-w-6xl flex-col px-4 py-3">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                className="block rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
