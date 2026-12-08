"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/content";
import { submitForm } from "@/lib/forms";
import { Reveal, SectionHeader } from "./ui";

const input =
  "w-full rounded-md border border-line bg-white px-4 py-3 text-fg placeholder:text-fg/35 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      await submitForm("contact", Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v)])));
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  const details = [
    { icon: MapPin, label: "Head office", value: contact.address.join(", ") },
    { icon: Phone, label: "Dispatch & recruiting", value: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Clock, label: "Hours", value: "We are available 24/7, 365 days" },
  ];

  return (
    <section id="contact" className="py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <SectionHeader
            center={false}
            badge="Get in Touch"
            title="Need Freight Moved? Talk to Us."
            text="Shippers, brokers and drivers: send us a message and the right person gets back to you fast."
          />
          <Reveal delay={100} className="mt-10 divide-y divide-line border-y border-line">
            {details.map((d) => {
              const body = (
                <>
                  <d.icon className="size-5 shrink-0 text-brand" />
                  <div>
                    <div className="text-sm text-muted">{d.label}</div>
                    <div className="font-semibold">{d.value}</div>
                  </div>
                </>
              );
              return d.href ? (
                <a key={d.label} href={d.href} className="flex items-center gap-4 py-4 hover:text-brand-dark">
                  {body}
                </a>
              ) : (
                <div key={d.label} className="flex items-center gap-4 py-4">
                  {body}
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={150} className="rounded-lg border border-line bg-white p-6 shadow-soft md:p-10">
          {status === "done" ? (
            <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-14 text-brand" />
              <h3 className="mt-6 font-display text-2xl font-bold">Message sent</h3>
              <p className="mt-2 text-muted">We&apos;ll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-5">
              <h3 className="font-display text-2xl font-bold">Send us a message</h3>
              {/* spam trap: hidden from people, bots fill it in */}
              <input name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <label>
                <span className="mb-1.5 block text-sm font-medium text-fg/75">
                  Full name <span className="text-brand-dark">*</span>
                </span>
                <input name="name" required autoComplete="name" className={input} />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label>
                  <span className="mb-1.5 block text-sm font-medium text-fg/75">
                    Email address <span className="text-brand-dark">*</span>
                  </span>
                  <input name="email" type="email" required autoComplete="email" className={input} />
                </label>
                <label>
                  <span className="mb-1.5 block text-sm font-medium text-fg/75">Phone number</span>
                  <input name="phone" type="tel" autoComplete="tel" className={input} />
                </label>
              </div>
              <label>
                <span className="mb-1.5 block text-sm font-medium text-fg/75">
                  Message <span className="text-brand-dark">*</span>
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Lanes, freight type, pickup dates, or any question..."
                  className={input}
                />
              </label>
              {status === "failed" && (
                <p className="text-sm font-medium text-red-600">Couldn&apos;t send right now. Please call or email us.</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-dark py-4 font-semibold text-white transition hover:bg-brand-darker disabled:opacity-60"
              >
                {status === "sending" && <Loader2 className="size-4 animate-spin" />}
                Send Message
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
