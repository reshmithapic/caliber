import type { Metadata } from "next";
import AnimatedText from "@/components/AnimatedText";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers | Caliber Tech LLC",
  description:
    "Open jobs at Caliber Tech LLC, including the Information Security Analyst role in Dunwoody, GA.",
};

export default function CareersPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <span className="eyebrow animate-fade-in-up">Careers</span>
          <AnimatedText
            as="h1"
            text="Open Jobs"
            className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl"
          />
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-4xl px-6 py-10 lg:px-8">
          <Reveal className="glass-card">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-t-3xl border-b border-white/50 bg-white/20 px-8 py-6">
              <div>
                <h2 className="text-2xl font-extrabold text-brand-ink">
                  Information Security Analyst
                </h2>
                <p className="mt-1 text-sm text-brand-ink/50">
                  Posted 06/02/2026
                </p>
              </div>
              <span className="rounded-full bg-brand-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-primary-dark">
                1 Opening
              </span>
            </div>

            <div className="grid gap-6 border-b border-white/50 px-8 py-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/40">
                  Employment Type
                </p>
                <p className="mt-1 font-semibold text-brand-ink">
                  Full-time, 40 hours/week
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/40">
                  Compensation
                </p>
                <p className="mt-1 font-semibold text-brand-ink">
                  $149,968.00/year
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/40">
                  Location
                </p>
                <p className="mt-1 font-semibold text-brand-ink">
                  Caliber Tech LLC, 5591 Chamblee Dunwoody Rd, Building 1300,
                  Suite 314, Dunwoody, GA 3033
                </p>
              </div>
            </div>

            <div className="space-y-6 px-8 py-8">
              <div>
                <h3 className="font-bold text-brand-ink">
                  Key Responsibilities
                </h3>
                <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                  Conduct security investigations using Splunk Enterprise
                  Security, design detection searches and dashboards,
                  implement custom alerts based on threat intelligence,
                  utilize advanced query languages for forensic analysis, and
                  integrate new data sources. Candidates must be prepared for
                  travel and/or relocation to various unanticipated client
                  sites throughout the USA.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-brand-ink">
                  Required Education
                </h3>
                <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                  Master&apos;s degree in Computer Science / Information
                  Technology / Information Systems or a closely related
                  field.
                </p>
              </div>

              <div className="glass-chip p-6">
                <h3 className="font-bold text-brand-ink">How to Apply</h3>
                <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                  Interested applicants should email it to{" "}
                  <a
                    href="mailto:HR@calibertechllc.com"
                    className="font-bold text-brand-primary-dark transition-colors hover:text-brand-secondary hover:underline"
                  >
                    HR@calibertechllc.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
