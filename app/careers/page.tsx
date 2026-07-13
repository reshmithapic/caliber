import type { Metadata } from "next";
import AnimatedText from "@/components/ui/AnimatedText";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Careers | Caliber Tech LLC",
  description:
    "Open jobs at Caliber Tech LLC, including the Information Security Analyst role in Dunwoody, GA.",
};

const HR_EMAIL = "HR@calibertechllc.com";

const JOBS = [
  {
    title: "Information Security Analyst",
    posted: "06/02/2026",
    openings: "1 Opening",
    employmentType: "Full-time, 40 hours/week",
    compensation: "$149,968.00/year",
    location:
      "Caliber Tech LLC, 5591 Chamblee Dunwoody Rd, Building 1300, Suite 314, Dunwoody, GA 3033",
    description:
      "We are looking for an Information Security Analyst to strengthen our security operations. In this role, you will conduct security investigations using Splunk Enterprise Security, design detection searches and dashboards, implement custom alerts based on threat intelligence, and support forensic analysis across the organization. Candidates must be prepared for travel and/or relocation to various unanticipated client sites throughout the USA.",
    skills: [
      "Splunk Enterprise Security",
      "SIEM detection search & dashboard design",
      "Threat intelligence-based alerting",
      "Advanced query languages for forensic analysis",
      "Security data source integration",
      "Master's degree in Computer Science, Information Technology, Information Systems, or a related field",
    ],
    requiredEducation:
      "Master's degree in Computer Science / Information Technology / Information Systems or a closely related field.",
  },
];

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
          {JOBS.map((job) => (
            <Reveal key={job.title} className="glass-card">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-t-3xl border-b border-white/50 bg-white/20 px-8 py-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-brand-ink">
                    {job.title}
                  </h2>
                  <p className="mt-1 text-sm text-brand-ink/50">
                    Posted {job.posted}
                  </p>
                </div>
                <span className="rounded-full bg-brand-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-primary-dark">
                  {job.openings}
                </span>
              </div>

              <div className="grid gap-6 border-b border-white/50 px-8 py-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/40">
                    Employment Type
                  </p>
                  <p className="mt-1 font-semibold text-brand-ink">
                    {job.employmentType}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/40">
                    Compensation
                  </p>
                  <p className="mt-1 font-semibold text-brand-ink">
                    {job.compensation}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-ink/40">
                    Location
                  </p>
                  <p className="mt-1 font-semibold text-brand-ink">
                    {job.location}
                  </p>
                </div>
              </div>

              <div className="space-y-6 px-8 py-8">
                <div>
                  <h3 className="font-bold text-brand-ink">Job Description</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                    {job.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-brand-ink">Skills Required</h3>
                  <ul className="mt-2 space-y-2">
                    {job.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2 text-sm leading-6 text-brand-ink/70"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                        >
                          <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-brand-ink">
                    Required Education
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                    {job.requiredEducation}
                  </p>
                </div>

                <div className="glass-chip p-6">
                  <h3 className="font-bold text-brand-ink">How to Apply</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                    Interested applicants should email it to{" "}
                    <a
                      href={`mailto:${HR_EMAIL}`}
                      className="font-bold text-brand-primary-dark transition-colors hover:text-brand-secondary hover:underline"
                    >
                      {HR_EMAIL}
                    </a>
                    .
                  </p>
                </div>

                <a
                  href={`mailto:${HR_EMAIL}?subject=${encodeURIComponent(
                    `Application for ${job.title}`
                  )}`}
                  className="btn-primary w-fit"
                >
                  Apply Now
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
