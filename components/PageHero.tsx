import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./ui";
import { SITE_URL } from "@/lib/seo";

/** Dark photo header used at the top of inner pages (About, Careers). */
export default function PageHero({
  img,
  alt,
  badge,
  title,
  text,
  crumb,
  path,
}: {
  img: string;
  alt: string;
  badge: string;
  title: string;
  text: string;
  /** Breadcrumb label, e.g. "About" */
  crumb: string;
  /** Page path, e.g. "/about/" */
  path: string;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${path}` },
    ],
  };

  return (
    <section className="relative isolate overflow-hidden bg-navy pt-40 pb-20 text-white md:pt-48 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Image src={img} alt={alt} fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/60">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden />
          <span className="text-white/90" aria-current="page">
            {crumb}
          </span>
        </nav>
        <Reveal className="mt-6 max-w-3xl">
          <span className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-brand-hi uppercase">
            <span className="h-0.5 w-8 bg-current" />
            {badge}
          </span>
          <h1 className="mt-4 font-display text-4xl leading-[1.08] font-extrabold tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{text}</p>
        </Reveal>
      </div>
    </section>
  );
}
