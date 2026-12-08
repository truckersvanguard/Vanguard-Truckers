import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, Check, Phone, Quote, Star } from "lucide-react";
import { Reveal, CountUp, SectionHeader } from "./ui";
import { Icon } from "./icons";
import { heroStats, services, steps, faq, plans, fleetStats, join, contact, testimonials } from "@/lib/content";

/* ---------------- HERO (full photo) ---------------- */
export function Hero() {
  return (
    <section id="top" className="relative isolate">
      <div className="relative flex min-h-[640px] items-center overflow-hidden pt-32 pb-40 md:min-h-[100svh] md:pt-40 md:pb-48">
        <Image
          src="/img/v2/hero-b.webp"
          alt="Modern white Vanguard semi-truck on the interstate at sunset"
          fill
          preload
          sizes="100vw"
          className="hero-zoom -z-20 object-cover object-[72%_center] md:object-center"
        />
        {/* readability: darker on the left/bottom, clear over the truck */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/85 via-navy/55 to-navy/0" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy/60 to-transparent md:hidden" />

        <div className="mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl text-white">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-md bg-white/10 px-3.5 py-2 text-sm font-semibold backdrop-blur">
                <span className="pulse-dot size-2 rounded-full bg-brand-hi" />
                CDL-A Drivers Wanted · Coast to Coast
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-5xl leading-[1.04] font-extrabold tracking-tight md:text-7xl">
                <span className="sr-only">Vanguard Truckers: </span>
                Every Mile.
                <br />
                <span className="text-brand-hi">On Time.</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
                Family-run carrier moving drop-and-hook freight coast to coast. Honest pay every Friday, home time
                every 4 weeks, and dispatch that actually picks up.
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/apply/"
                className="group inline-flex items-center gap-2 rounded-md bg-brand-dark px-7 py-4 font-semibold text-white transition hover:bg-brand-darker"
              >
                Apply to Drive
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-md border border-white/40 bg-white/5 px-7 py-4 font-semibold tracking-wide text-white backdrop-blur transition hover:border-white/70 hover:bg-white/10"
              >
                <Phone className="size-4" />
                {contact.phone}
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* stat cards overlapping the photo */}
      <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-5 pb-6 lg:px-8">
        {/* phones: one compact row per card (icon left); sm+: 2 cols; lg+: 4 cols */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {heroStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="h-full">
              <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-lg border border-line bg-white p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:block sm:p-6 md:p-7">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-25 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon name={s.icon} className="size-5" />
                </div>
                <div className="min-w-0 flex-1 sm:mt-5">
                  {"split" in s && s.split ? (
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      {s.split.map((p) => (
                        <div key={p.label} className="whitespace-nowrap">
                          <span className="font-display text-2xl leading-tight font-extrabold text-fg md:text-3xl xl:text-4xl">
                            <CountUp value={p.value} prefix={p.prefix} decimals={p.decimals} />
                          </span>
                          <span className="ml-1 text-xs font-bold tracking-wide text-brand uppercase">{p.label}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="font-display text-2xl leading-tight font-extrabold whitespace-nowrap text-fg md:text-3xl xl:text-4xl">
                      {"kicker" in s && s.kicker && (
                        <span className="mr-1.5 font-sans text-xs font-bold tracking-wide text-brand uppercase">{s.kicker}</span>
                      )}
                      <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                    </div>
                  )}
                  <div className="mt-0.5 text-sm font-semibold text-fg/80 sm:mt-1">{s.label}</div>
                  <p className="mt-1 text-sm leading-snug text-muted sm:mt-3 sm:border-t sm:border-line sm:pt-3">{s.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
export function Services() {
  return (
    <section id="services" className="bg-soft py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-2">
          <SectionHeader center={false} badge="What We Do" title="We Plan for the Road Before You Hit It" />
          <Reveal delay={100}>
            <p className="text-lg leading-relaxed text-muted lg:text-right">
              That&apos;s what makes the difference between a load that&apos;s late and a load that&apos;s
              delivered.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 80} className="group relative bg-white p-8 transition hover:bg-mint/40">
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              <div className="grid size-12 place-items-center rounded-md bg-mint text-brand-dark">
                <Icon name={s.icon} />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SPLIT ROW (photo + text) ---------------- */
function SplitRow({
  id,
  img,
  alt,
  badge,
  title,
  text,
  reverse,
  tall,
  children,
}: {
  id?: string;
  img: string;
  alt: string;
  badge: string;
  title: ReactNode;
  text: string;
  reverse?: boolean;
  tall?: boolean;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className={`relative ${reverse ? "lg:order-2" : ""}`}>
          <div className={`relative overflow-hidden rounded-lg ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
            <Image src={img} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div
            className={`absolute -bottom-4 hidden h-24 w-24 border-b-4 border-brand md:block ${
              reverse ? "-right-4 border-r-4" : "-left-4 border-l-4"
            }`}
          />
        </Reveal>
        <div>
          <SectionHeader center={false} badge={badge} title={title} text={text} />
          {children}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const points = [
    "Pre-planned freight on dedicated lanes",
    "Preloaded trailers waiting when you arrive",
    "Inspected, late-model trucks",
    "A carrier shippers can count on",
  ];
  return (
    <SplitRow
      id="about"
      img="/img/v2/dock.webp"
      alt="Modern white semi-truck backing a trailer into a distribution center dock"
      badge="About Us"
      title="We Keep America Moving"
      text="Vanguard Truckers is a family-run carrier based in Alabama, running drop-and-hook freight across all 48 states since 2025. You drop a loaded trailer, hook the next one and roll."
    >
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {points.map((p, i) => (
          <Reveal as="li" key={p} delay={i * 70} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
              <Check className="size-3.5" />
            </span>
            <span className="font-medium">{p}</span>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={200} className="mt-10 flex items-center gap-8 border-t border-line pt-8">
        <div>
          <div className="font-display text-3xl font-extrabold">2025</div>
          <div className="text-sm text-muted">Established</div>
        </div>
        <div>
          <div className="font-display text-3xl font-extrabold">Alabama</div>
          <div className="text-sm text-muted">Headquarters</div>
        </div>
        <div>
          <div className="font-display text-3xl font-extrabold">48</div>
          <div className="text-sm text-muted">States served</div>
        </div>
      </Reveal>
    </SplitRow>
  );
}

export function Drivers() {
  return (
    <div className="bg-soft">
      <SplitRow
        id="drivers"
        reverse
        tall
        img="/img/v2/driver.webp"
        alt="Smiling Vanguard driver in the cab of a modern truck"
        badge="For Drivers"
        title="Straight Answers, No Fine Print"
        text="Ask any recruiter the same questions and you'll get the same answers. That's the point."
      >
        <dl className="mt-8 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 60} className="flex items-center justify-between gap-6 px-5 py-4">
              <dt className="text-muted">{f.q}</dt>
              <dd className="text-right font-display font-bold">{f.a}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal delay={200}>
          <Link
            href="/apply/"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-dark px-7 py-4 font-semibold text-white transition hover:bg-brand-darker"
          >
            Start Your Application <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </SplitRow>
    </div>
  );
}

export function Dispatch() {
  const points = [
    "24/7 dispatch, day and night",
    "A real person answers, not a voicemail",
    "Loads planned around your hours and home time",
    "Honest communication on every load",
  ];
  return (
    <SplitRow
      img="/img/v2/dispatch.webp"
      alt="Vanguard dispatchers with headsets working at route-map monitors"
      badge="Why Vanguard"
      title="Real People. Real Support."
      text="24/7 dispatch that knows your truck, your lanes and your home time."
    >
      <ul className="mt-8 space-y-3">
        {points.map((p, i) => (
          <Reveal as="li" key={p} delay={i * 70} className="flex items-center gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
              <Check className="size-3.5" />
            </span>
            <span className="text-lg font-medium">{p}</span>
          </Reveal>
        ))}
      </ul>
    </SplitRow>
  );
}

/* ---------------- PAY ---------------- */
export function Pay() {
  return (
    <section id="pay" className="bg-soft py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader badge="Pay Plans" title="Pick the Plan That Fits How You Run" text="Paid every Friday, for every mile, loaded or empty." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 80}
              className={`relative flex flex-col rounded-lg border bg-white p-8 ${
                p.featured ? "border-brand shadow-soft ring-1 ring-brand" : "border-line"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-md bg-brand-dark px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  Best for teams
                </span>
              )}
              <span className="text-xs font-bold tracking-[0.18em] text-muted uppercase">{p.tag}</span>
              <div className="mt-4 font-display text-5xl font-extrabold tracking-tight">
                {p.price}
                <span className="text-lg font-semibold text-muted">{p.unit}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{p.text}</p>
              <Link
                href="/apply/"
                className={`mt-8 rounded-md py-3.5 text-center font-semibold transition ${
                  p.featured ? "bg-brand-dark text-white hover:bg-brand-darker" : "border border-line hover:border-fg/30"
                }`}
              >
                {p.tag === "Bonus" ? "Refer a Driver" : "Apply Now"}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FLEET (full photo band) ---------------- */
export function Fleet() {
  return (
    <section id="fleet" className="relative isolate overflow-hidden py-28 md:py-36">
      <Image src="/img/v2/fleet.webp" alt="Three white Vanguard semi-trucks parked at a terminal at dusk" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-navy/70" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          light
          badge="Our Fleet"
          title="A Fleet That Never Stops"
          text="We own our trucks, we run full time, and our dispatch never closes."
        />
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-white/15 sm:grid-cols-3">
          {fleetStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-navy/60 p-8 text-center text-white backdrop-blur">
              <div className="font-display text-5xl font-extrabold md:text-6xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-white/75">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */
export function Steps() {
  return (
    <section className="py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader badge="How It Works" title="Behind the Wheel in 3 Simple Steps" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100} className="relative rounded-lg border border-line p-8">
              <div className="font-display text-6xl font-extrabold text-brand/20">{s.n}</div>
              <h3 className="mt-2 font-display text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute top-1/2 -right-5 z-10 hidden size-10 -translate-y-1/2 rounded-full border border-line bg-white p-2.5 text-brand md:block" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function ReviewCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="flex h-full w-[300px] flex-col rounded-lg border border-line bg-white p-7 shadow-soft sm:w-[380px] md:p-8">
      <Quote className="size-8 text-brand/25" strokeWidth={1.5} aria-hidden />
      <div className="mt-3 flex gap-1 text-brand" aria-label={`${t.rating} out of 5 stars`}>
        {Array.from({ length: t.rating }).map((_, s) => (
          <Star key={s} className="size-4 fill-current" aria-hidden />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-fg/85 sm:text-lg">“{t.text}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-line pt-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand/10 font-display font-bold text-brand-dark">
          {t.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </span>
        <span className="min-w-0">
          <span className="block font-display font-bold">{t.name}</span>
          <span className="block text-sm text-muted">Worked with Vanguard Truckers</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  // One looping row. The list is repeated so each half of the track is wider than
  // any screen; the track slides left by exactly half, then starts over seamlessly.
  const half = [...testimonials, ...testimonials];
  return (
    <section id="reviews" className="overflow-hidden bg-soft py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="Heard on the Road"
          text="What people who work with Vanguard Truckers say."
        />
      </div>
      <Reveal delay={100} className="marquee mt-14">
        <div className="marquee-track flex w-max py-2" style={{ animationDuration: `${testimonials.length * 12}s` }}>
          {[0, 1].map((copy) =>
            half.map((t, i) => (
              <div
                key={`${copy}-${i}`}
                className="pr-5"
                aria-hidden={copy === 1 || i >= testimonials.length ? true : undefined}
              >
                <ReviewCard t={t} />
              </div>
            )),
          )}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- JOIN ---------------- */
export function Join() {
  return (
    <section className="relative isolate overflow-hidden bg-navy py-24 text-white md:py-28">
      <Image src="/img/v2/highway.webp" alt="White semi-truck with trailer on a green interstate highway" fill sizes="100vw" className="-z-20 object-cover opacity-25" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader light badge="Join the Crew" title="Ready to Roll With Us?" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {join.map((j, i) => (
            <Reveal
              key={j.title}
              delay={i * 80}
              className="group flex flex-col rounded-lg bg-white p-8 text-fg transition hover:-translate-y-1"
            >
              <div className="grid size-14 place-items-center rounded-md bg-mint text-brand-dark transition group-hover:bg-brand group-hover:text-white">
                <Icon name={j.icon} className="size-7" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">{j.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{j.text}</p>
              <a href={j.href} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-dark transition group-hover:gap-3">
                {j.cta} <ArrowRight className="size-4" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

