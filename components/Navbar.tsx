"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { nav, contact } from "@/lib/content";

export default function Navbar({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = alwaysSolid || scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* top info strip */}
      <div
        className={`hidden overflow-hidden bg-navy text-white/80 transition-all duration-300 md:block ${
          scrolled && !alwaysSolid ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-5 text-xs lg:px-8">
          <span className="flex items-center gap-2">
            <span className="pulse-dot size-1.5 rounded-full bg-brand-hi" />
            Now hiring CDL-A team &amp; solo drivers
          </span>
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-3.5" /> Dispatch 24/7: {contact.dispatchPhone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-3.5" /> {contact.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`transition-all duration-300 ${
          solid ? "border-b border-line bg-white shadow-soft" : "border-b border-white/15 bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
          <Link href="/" className="relative shrink-0" aria-label="Vanguard Truckers home">
            <Image
              src="/img/logo-white.png"
              alt="Vanguard Truckers LLC"
              width={160}
              height={40}
              preload
              className={`transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src="/img/logo-dark.png"
              alt=""
              width={160}
              height={40}
              className={`absolute inset-0 transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-semibold transition ${
                  solid ? "text-fg/75 hover:text-brand-dark" : "text-white/85 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={contact.phoneHref}
              className={`inline-flex items-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold whitespace-nowrap transition ${
                solid ? "border-line text-fg hover:border-fg/30" : "border-white/40 text-white hover:bg-white/10"
              }`}
            >
              <Phone className="size-4" />
              <span className="xl:hidden">Call Us</span>
              <span className="hidden xl:inline">{contact.phone}</span>
            </a>
            <Link
              href="/apply/"
              className="rounded-md bg-brand-dark px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-darker"
            >
              Apply Now
            </Link>
          </div>

          <button
            className={`grid size-11 place-items-center rounded-md border lg:hidden ${
              solid ? "border-line text-fg" : "border-white/40 text-white"
            }`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <nav className="border-t border-line bg-white px-5 pb-6 lg:hidden" aria-label="Mobile">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-display text-lg font-semibold"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={contact.phoneHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-line py-4 text-sm font-semibold whitespace-nowrap"
              >
                <Phone className="size-4 shrink-0" />
                {contact.phone}
              </a>
              <Link
                href="/apply/"
                onClick={() => setOpen(false)}
                className="rounded-md bg-brand-dark py-4 text-center font-semibold text-white"
              >
                Apply Now
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
