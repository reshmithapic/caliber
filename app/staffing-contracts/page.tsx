import type { Metadata } from "next";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";
import CursorSparkles from "@/components/CursorSparkles";
import Reveal from "@/components/Reveal";
import {
  AdjustmentsIcon,
  BadgeCheckIcon,
  BookIcon,
  BriefcaseIcon,
  ClockIcon,
  FolderIcon,
  RefreshIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Staffing Contracts | Caliber Tech LLC",
  description:
    "Caliber Tech LLC's current IT staffing contracts, including the State of South Carolina and University of Arizona IT staffing contingent roles contracts.",
};

const CONTRACT_DETAILS = [
  { label: "Contract Number", value: "4400034683" },
  { label: "Solicitation Number", value: "5400024992" },
  { label: "Contract Period", value: "June 13th, 2024 - August 25th, 2028" },
  { label: "Scope", value: "IT Staffing Contingent Roles" },
  { label: "Client", value: "State of South Carolina" },
];

const SERVICES_OFFERED = [
  {
    title: "Temporary and Contingent Staffing",
    body: "Flexible staffing solutions for short-term projects and seasonal needs.",
    icon: <ClockIcon />,
    color: "",
  },
  {
    title: "Contract-to-Hire",
    body: "Opportunities to transition from contract roles to permanent positions.",
    icon: <RefreshIcon />,
    color: "icon-badge-teal",
  },
  {
    title: "Permanent Placement",
    body: "Identifying and placing top talent for long-term roles.",
    icon: <BriefcaseIcon />,
    color: "icon-badge-green",
  },
  {
    title: "Project-Based Staffing",
    body: "Specialized teams for specific projects, ensuring expertise and efficiency.",
    icon: <FolderIcon />,
    color: "",
  },
];

const WHY_US = [
  {
    title: "Extensive Talent Pool",
    body: "Access to a diverse and highly skilled network of IT professionals.",
    icon: <UsersIcon />,
    color: "icon-badge-teal",
  },
  {
    title: "Customized Staffing Solutions",
    body: "Tailored approaches to meet the specific needs of our clients.",
    icon: <AdjustmentsIcon />,
    color: "",
  },
  {
    title: "Proven Track Record",
    body: "A history of successful placements and satisfied clients.",
    icon: <TrophyIcon />,
    color: "icon-badge-green",
  },
  {
    title: "Industry Knowledge",
    body: "Deep understanding of the latest technology trends and market demands.",
    icon: <BookIcon />,
    color: "",
  },
];

export default function StaffingContractsPage() {
  return (
    <>
      <CursorSparkles />

      <section>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <span className="eyebrow animate-fade-in-up">Staffing Contracts</span>
          <AnimatedText
            as="h1"
            text="Caliber Tech LLC's Current Staffing Contracts"
            className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl"
          />
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Reveal className="glass-panel p-10 lg:p-12">
            <span className="icon-badge">
              <BriefcaseIcon />
            </span>
            <span className="eyebrow mt-4 block w-fit">1. Introduction</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink">
              Welcome to Caliber Tech LLC&apos;s Staffing Solutions
            </h2>
            <p className="mt-6 text-lg leading-8 text-brand-ink/70">
              At Caliber Tech LLC, we pride ourselves on delivering top-tier
              IT staffing services tailored to meet the unique needs of our
              clients. With our recent award from the State of South
              Carolina, and the University of Arizona for IT staffing
              contingent roles, we continue to demonstrate our commitment to
              excellence and client satisfaction.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-wash-b">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Reveal>
            <span className="eyebrow eyebrow-teal">2. About the Contract</span>
          </Reveal>
          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            <Reveal className="glass-card p-8">
              <span className="badge-teal inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide">
                <BadgeCheckIcon className="h-4 w-4" />
                Active Contract
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-brand-ink">
                State of South Carolina IT Staffing Contract
              </h3>
              <p className="mt-4 text-sm leading-6 text-brand-ink/70">
                We are honored to have been awarded the IT staffing
                contingent roles contract by the State of South Carolina.
                This contract underscores our capabilities and trust in
                providing highly qualified IT professionals to support the
                state&apos;s technology initiatives.
              </p>
            </Reveal>

            <Reveal delay={100} className="glass-card p-8">
              <span className="badge-green inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide">
                <BadgeCheckIcon className="h-4 w-4" />
                Active Contract
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-brand-ink">
                The University of Arizona IT Staffing Contract
              </h3>
              <p className="mt-4 text-sm leading-6 text-brand-ink/70">
                We are honored to have been awarded the IT staffing
                contingent roles contract by the University of Arizona. This
                partnership reflects our proven ability to deliver highly
                qualified IT professionals who support the
                university&apos;s technology and academic initiatives.
              </p>
            </Reveal>

            <Reveal delay={200} className="glass-card p-8">
              <span className="eyebrow eyebrow-green">Contract Details</span>
              <h3 className="mt-4 text-lg font-extrabold text-brand-ink">
                State of South Carolina
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                {CONTRACT_DETAILS.map((row) => (
                  <div key={row.label}>
                    <dt className="uppercase tracking-wide text-brand-ink/45">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-brand-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-6 text-brand-ink/70">
                Learn more on the{" "}
                <a
                  href="https://apps.sceis.sc.gov/SCContractWeb/contractDetail.do?solicitNumber=5400024992&contractNumber=4400034683"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-brand-primary-dark transition-colors hover:text-brand-secondary hover:underline"
                >
                  official contract page
                </a>
                .
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Reveal>
            <span className="eyebrow">3. Services Offered</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Comprehensive IT Staffing Solutions
            </h2>
            <p className="mt-4 max-w-2xl text-brand-ink/70">
              We provide a wide range of IT staffing services, including but
              not limited to:
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_OFFERED.map((service, i) => (
              <Reveal key={service.title} delay={i * 80} className="glass-chip p-6">
                <span className={`icon-badge ${service.color}`}>{service.icon}</span>
                <h4 className="mt-4 font-bold text-brand-ink">{service.title}</h4>
                <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                  {service.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wash-b">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Reveal>
            <span className="eyebrow eyebrow-teal">4. Our Expertise</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Why Choose Caliber Tech LLC?
            </h2>
            <p className="mt-4 max-w-2xl text-brand-ink/70">
              With years of experience in IT staffing, we offer:
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((point, i) => (
              <Reveal key={point.title} delay={i * 80} className="glass-chip p-6">
                <span className={`icon-badge ${point.color}`}>{point.icon}</span>
                <h4 className="mt-4 font-bold text-brand-ink">{point.title}</h4>
                <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                  {point.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wash-c">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <Reveal className="glass-card p-10 text-center lg:p-14">
            <span className="icon-badge mx-auto">
              <TrophyIcon />
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Partner with Us
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-brand-ink/70">
              Ready to find the right IT talent for your organization? Partner
              with Caliber Tech LLC today and experience the difference of
              working with industry experts.
            </p>
            <div className="mt-8">
              <Link href="/request-for-quote" className="btn-primary">
                Get in Touch
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
