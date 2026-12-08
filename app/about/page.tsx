import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, FileBadge, Headset, Mail, MapPin, Phone, Route } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { About, Services, Fleet } from "@/components/Sections";
import { Reveal, SectionHeader } from "@/components/ui";
import { contact } from "@/lib/content";
import { OG_IMAGE } from "@/lib/seo";

const title = "About Vanguard Truckers LLC | Alabama Trucking Company";
const description =
  "Vanguard Truckers LLC is an Alabama-based trucking company established in 2025, running drop-and-hook freight across all 48 states with 24/7 dispatch. MC 1722697, USDOT 4391307.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/", title, description, images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
};

export default function AboutPage() {
  const facts = [
    { icon: Building2, label: "Legal name", value: "Vanguard Truckers LLC" },
    { icon: CalendarDays, label: "Established", value: "2025" },
    { icon: MapPin, label: "Headquarters", value: contact.address.slice(0, 2).join(", ") },
    { icon: Route, label: "Coverage", value: "All 48 contiguous states" },
    { icon: Headset, label: "Dispatch", value: "24/7, 365 days" },
    { icon: FileBadge, label: "Operating authority", value: `MC ${contact.mc} · USDOT ${contact.usdot}` },
  ];

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          img="/img/v2/dock.webp"
          alt="Vanguard Truckers semi-truck at a distribution center dock"
          badge="About Us"
          title="About Vanguard Truckers"
          text="Vanguard Truckers LLC is an Alabama-based carrier moving drop-and-hook freight across all 48 states. We run late-model trucks, keep dispatch open around the clock and treat our drivers the way we'd want to be treated."
          crumb="About"
          path="/about/"
        />

        <About />

        {/* Company facts */}
        <section className="bg-soft py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeader
              badge="Company Facts"
              title="Vanguard Truckers at a Glance"
              text="The details shippers, brokers and drivers ask us for most."
            />
            <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={(i % 3) * 80} className="flex items-start gap-4 bg-white p-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-mint text-brand-dark">
                    <f.icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{f.label}</span>
                    <span className="mt-1 block font-display text-lg font-bold">{f.value}</span>
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Services />
        <Fleet />

        {/* Contact strip */}
        <section className="py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid items-center gap-10 rounded-lg border border-line p-8 md:p-12 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">Work With Vanguard Truckers</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  Need freight moved or looking for your next driving job? Call us any time, day or night.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/careers/"
                    className="group inline-flex items-center gap-2 rounded-md bg-brand-dark px-7 py-4 font-semibold text-white transition hover:bg-brand-darker"
                  >
                    See Driver Jobs <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-md border border-line px-7 py-4 font-semibold transition hover:border-fg/30"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
              <ul className="space-y-4 text-fg/85">
                <li>
                  <a href={contact.phoneHref} className="flex items-center gap-3 font-semibold hover:text-brand-dark">
                    <Phone className="size-5 text-brand" /> {contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3 font-semibold break-all hover:text-brand-dark">
                    <Mail className="size-5 shrink-0 text-brand" /> {contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span>{contact.address.join(", ")}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
