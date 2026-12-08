import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApplicationWizard from "@/components/apply/ApplicationWizard";

export const metadata: Metadata = {
  title: "Driver Application | Vanguard Truckers",
  description: "Apply to drive with Vanguard Truckers. CDL-A team and solo positions, paid every Friday, home time every 4 weeks.",
};

export default function ApplyPage() {
  return (
    <>
      <Navbar alwaysSolid />
      <main className="bg-soft pt-32 pb-24 md:pt-40">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <span className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-brand-dark uppercase">
              <span className="h-0.5 w-8 bg-current" />
              Online Application
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Driver Employment Application</h1>
            <p className="mt-4 text-lg text-muted">
              Complete all sections to apply for a CDL-A driving position with Vanguard Truckers. A recruiter reviews every application
              and calls you back within 24 hours.
            </p>
          </div>
          <ApplicationWizard />
        </div>
      </main>
      <Footer />
    </>
  );
}
