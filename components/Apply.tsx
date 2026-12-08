import Link from "next/link";
import { ArrowRight, Check, Clock, PhoneCall } from "lucide-react";
import { SECTIONS } from "@/lib/application";
import { Reveal, SectionHeader } from "./ui";

export default function Apply() {
  const perks = [
    "$0.90/mile team or $2,200/week guaranteed",
    "Home time every 4 weeks",
    "Paid every Friday, loaded or empty",
    "$1,000 referral bonus",
  ];
  return (
    <section id="apply" className="bg-soft py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            center={false}
            badge="Driver Application"
            title="Grab the Keys."
            text="Fill out the short application: contact details, CDL info and experience. A recruiter calls you back within 24 hours."
          />
          <Reveal delay={100} className="mt-8 space-y-3">
            {perks.map((p) => (
              <div key={p} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="size-3.5" />
                </span>
                <span className="font-medium">{p}</span>
              </div>
            ))}
          </Reveal>
          <Reveal delay={200} className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-line bg-white p-5">
              <Clock className="size-5 text-brand" />
              <div className="mt-3 font-display text-xl font-bold">3 minutes</div>
              <div className="text-sm text-muted">to apply</div>
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <PhoneCall className="size-5 text-brand" />
              <div className="mt-3 font-display text-xl font-bold">24 hours</div>
              <div className="text-sm text-muted">recruiter callback</div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="rounded-lg border border-line bg-white p-6 shadow-soft md:p-10">
          <h3 className="font-display text-2xl font-extrabold">Driver Employment Application</h3>
          <p className="mt-2 text-muted">10 short sections. Have your license and 3-year address and work history handy.</p>
          <ol className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {SECTIONS.map((sec, i) => (
              <li key={sec} className="flex items-center gap-3 text-sm font-semibold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-xs text-brand-dark">{i + 1}</span>
                {sec}
              </li>
            ))}
          </ol>
          <Link
            href="/apply/"
            className="mt-8 flex items-center justify-center gap-2 rounded-md bg-brand-dark py-4 font-semibold text-white transition hover:bg-brand-darker"
          >
            Start Your Application <ArrowRight className="size-4" />
          </Link>
          <p className="mt-3 text-center text-xs text-muted">We never ask for your Social Security number online.</p>
        </Reveal>
      </div>
    </section>
  );
}
