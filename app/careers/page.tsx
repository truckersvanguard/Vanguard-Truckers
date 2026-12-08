import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Truck, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { Pay, Drivers, Steps } from "@/components/Sections";
import { Reveal, SectionHeader } from "@/components/ui";
import { REQUIREMENTS } from "@/lib/application";
import { contact } from "@/lib/content";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

const title = "CDL-A Truck Driver Jobs | Careers at Vanguard Truckers";
const description =
  "Drive with Vanguard Truckers LLC. CDL-A team drivers earn $0.90/mile, solo drivers $0.75/mile, paid every Friday with home time every 4 weeks. Apply online in 3 minutes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/careers/" },
  openGraph: { url: "/careers/", title, description, images: [{ url: OG_IMAGE, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
};

const jobs = [
  {
    icon: Users,
    title: "CDL-A Team Truck Driver",
    pay: "$0.90 / mile",
    sub: "or $2,200/week guaranteed base for your first 6,000 miles",
    points: ["Run with a partner, more miles", "Solo? We'll match you with a co-driver", "Paid loaded and empty"],
  },
  {
    icon: Truck,
    title: "CDL-A Solo Truck Driver",
    pay: "$0.75 / mile",
    sub: "loaded and empty, paid every Friday",
    points: ["Your own assigned truck", "Steady drop-and-hook lanes", "Same home time as teams"],
  },
];

const benefits = [
  "Paid every Friday by direct deposit",
  "Empty miles paid at the same rate",
  "Home time every 4 weeks",
  "Drop & hook, preloaded trailers",
  "24/7 dispatch, a real person answers",
  "$1,000 referral bonus per team ($500 per solo driver)",
];

// Google for Jobs listings, one per open position.
const jobsJsonLd = jobs.map((j) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: j.title,
  description: `<p>${j.title} with Vanguard Truckers LLC. Pay: ${j.pay}, ${j.sub}.</p><ul>${[...j.points, ...benefits]
    .map((b) => `<li>${b}</li>`)
    .join("")}</ul><p>Requirements:</p><ul>${REQUIREMENTS.map((r) => `<li>${r}</li>`).join("")}</ul>`,
  datePosted: "2026-12-08",
  employmentType: "FULL_TIME",
  directApply: true,
  url: `${SITE_URL}/careers/`,
  hiringOrganization: {
    "@type": "Organization",
    name: "Vanguard Truckers LLC",
    sameAs: `${SITE_URL}/`,
    logo: `${SITE_URL}/img/logo-dark.png`,
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address[0],
      addressLocality: "Orange Beach",
      addressRegion: "AL",
      postalCode: "36561",
      addressCountry: "US",
    },
  },
}));

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobsJsonLd).replace(/</g, "\\u003c") }}
        />
        <PageHero
          img="/img/v2/driver.webp"
          alt="Vanguard Truckers driver in the cab of a modern truck"
          badge="Careers"
          title="CDL-A Driver Jobs at Vanguard Truckers"
          text="Team and solo positions with weekly pay, home time every 4 weeks and a dispatch team that picks up. All you need is a CDL-A and 2 years on the road."
          crumb="Careers"
          path="/careers/"
        />

        {/* Open positions */}
        <section className="py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeader badge="Now Hiring" title="Open Positions" text="Company driver jobs, running drop-and-hook freight across all 48 states." />
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {jobs.map((j, i) => (
                <Reveal key={j.title} delay={i * 100} className="flex flex-col rounded-lg border border-line bg-white p-8 shadow-soft md:p-10">
                  <span className="grid size-12 place-items-center rounded-md bg-mint text-brand-dark">
                    <j.icon className="size-6" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold">{j.title}</h2>
                  <div className="mt-3 font-display text-4xl font-extrabold tracking-tight text-brand-dark">{j.pay}</div>
                  <p className="mt-1 text-muted">{j.sub}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                    {j.points.map((p) => (
                      <li key={p} className="flex items-center gap-3">
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                          <Check className="size-3.5" />
                        </span>
                        <span className="font-medium">{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/apply/"
                    className="group mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-brand-dark py-4 font-semibold text-white transition hover:bg-brand-darker"
                  >
                    Apply Now <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits + requirements */}
        <section className="bg-soft py-24 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-2 lg:px-8">
            <Reveal className="rounded-lg border border-line bg-white p-8 md:p-10">
              <h2 className="font-display text-2xl font-bold">What You Get</h2>
              <ul className="mt-6 space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check className="size-3.5" />
                    </span>
                    <span className="font-medium">{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="rounded-lg border border-line bg-white p-8 md:p-10">
              <h2 className="font-display text-2xl font-bold">Requirements</h2>
              <ul className="mt-6 space-y-3">
                {REQUIREMENTS.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-brand text-brand">
                      <Check className="size-3.5" />
                    </span>
                    <span className="font-medium">{r}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-line pt-6 text-muted">
                Questions? Call a recruiter at{" "}
                <a href={contact.phoneHref} className="font-semibold text-fg hover:text-brand-dark">
                  {contact.phone}
                </a>
                .
              </p>
            </Reveal>
          </div>
        </section>

        <Pay />
        <Drivers />
        <Steps />
      </main>
      <Footer />
    </>
  );
}
