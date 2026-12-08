import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import { contact, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <Image src="/img/logo-white.png" alt="Vanguard Truckers LLC" width={160} height={40} />
          <p className="mt-5 max-w-xs leading-relaxed text-white/65">
            Family-run carrier moving drop-and-hook freight across all 48 states.
          </p>
          <div className="mt-6 flex gap-3">
            {["Fb", "Ig", "Tk"].map((s) => (
              <a
                key={s}
                href="#"
                className="grid size-10 place-items-center rounded-md border border-white/15 text-sm text-white/70 hover:border-brand hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.18em] text-brand-hi uppercase">Quick Links</h4>
          <ul className="mt-5 space-y-3">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/70 hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/apply/" className="text-white/70 hover:text-white">
                Apply Now
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-[0.18em] text-brand-hi uppercase">Contact</h4>
          <ul className="mt-5 space-y-4 text-white/70">
            <li>
              <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone className="size-4 shrink-0 text-white/50" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-start gap-3 break-all hover:text-white">
                <Mail className="mt-1 size-4 shrink-0 text-white/50" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-white/50" />
              <address className="not-italic">
                {contact.address[0]}
                <br />
                {contact.address[1]}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-white/45 md:flex-row lg:px-8">
          <span className="text-center md:text-left">
            © 2026 Vanguard Truckers LLC. All rights reserved. · Made by{" "}
            <a href="https://artlife-studio.uz" className="text-white/70 hover:text-white">
              ArtLife Web Studio
            </a>
          </span>
          <div className="flex items-center gap-4">
            <span>MC: {contact.mc}</span>
            <span className="h-4 w-px bg-white/20" />
            <span>USDOT: {contact.usdot}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
