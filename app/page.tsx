import Image from "next/image";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";
import Counter from "@/components/Counter";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import {
  BriefcaseIcon,
  CheckIcon,
  SearchIcon,
  StarIcon,
  UsersIcon,
} from "@/components/icons";

const PARTNERS = ["/tex.jpg", "/our2.jpg", "/our3.jpg", "/our4.jpg", "/our5.jpg"];

const TICKER_ITEMS = [
  "Managed IT Services",
  "Cloud & DevOps Engineering",
  "Cybersecurity & Networking",
  "IT Staffing & Placements",
  "Authorized Technology Reseller",
  "Data Backup & Recovery",
];

const STATS = [
  { value: 15000, suffix: "+", label: "Active Jobs" },
  { value: 20000, suffix: "+", label: "Placed Talents" },
  { value: 500, suffix: "+", label: "Trusted Companies" },
  { value: 98, suffix: "%", label: "Success Rate" },
];

const EMPLOYER_POINTS = [
  "Access to top-tier talent pool",
  "Reduce time-to-hire by 60%",
  "Flexible hiring solutions",
  "Dedicated account support",
];

const CANDIDATE_POINTS = [
  "Personalized job recommendations",
  "Career growth opportunities",
  "Resume optimization",
  "Interview preparation",
];

const SERVICES = [
  {
    title: "DevOps & Cloud Engineering",
    body: "Consultants who design, automate, and scale cloud infrastructure so your delivery pipeline keeps pace with your business.",
    image: "/dev.avif",
  },
  {
    title: "Java / Full Stack & Data Science",
    body: "Full stack and data-driven engineering talent who build and ship the applications and insights that move your roadmap forward.",
    image: "/javaa.png",
  },
  {
    title: "Cyber Security & Networking",
    body: "Security and networking specialists who protect your infrastructure and keep your organization resilient.",
    image: "/Cyber.png",
  },
  {
    title: "Contract & Contract-to-Hire Staffing",
    body: "Flexible short- and long-term IT talent, with the option to convert your top performers to full-time.",
    image: "/contract-staffing.jpg",
  },
  {
    title: "Direct Hire & Permanent Placement",
    body: "Full-time placements connecting your business with high-quality, thoroughly vetted IT professionals.",
    image: "/dir2.jpg",
    imagePosition: "translate-y-4",
  },
  {
    title: "Executive Search",
    body: "Specialized recruiting for senior-level and leadership IT roles that shape your organization's technology direction.",
    image: "/exe.jpg",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Caliber Tech LLC helped us fill three critical DevOps roles in under three weeks. Their vetting process saved us months of interviewing.",
    name: "Hiring Manager",
    role: "Enterprise Technology Team",
  },
  {
    quote:
      "The recruiter took the time to understand exactly what we needed and matched us with a security analyst who fit perfectly from day one.",
    name: "IT Director",
    role: "Healthcare Services Client",
  },
  {
    quote:
      "As a candidate, the team kept me informed at every step and negotiated an offer that matched my experience. The whole process felt personal.",
    name: "Placed Candidate",
    role: "Full Stack Developer",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen flex-col overflow-hidden">
        <div className="absolute inset-0 -z-10">
            <Image
            src="/bgd.jpeg"
            alt="Caliber Tech LLC team collaborating in the office"
            fill
            priority
            className="object-cover object-right"
            ></Image>
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)]/95 via-[var(--background)]/45 to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="eyebrow animate-fade-in-up">Impossible is always possible with us</span>
            <h1 className="animate-fade-in-up mt-6 text-4xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-5xl lg:text-6xl [animation-delay:100ms]">
              Professional{" "}
              <span className="text-shimmer">IT Technology</span> Assistance
            </h1>
            <div className="animate-fade-in-up mt-10 flex flex-wrap gap-4 [animation-delay:250ms]">
              <Link href="/request-for-quote" className="btn-primary">
                Schedule Now
              </Link>
              <Link href="/services" className="btn-outline">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="hidden lg:block" />
        </div>

        <div className="relative border-t border-white/40 bg-white/40 py-4 backdrop-blur-md">
          <Marquee duration={26}>
            {TICKER_ITEMS.map((item) => (
              <span
                key={item}
                className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-brand-ink/70"
              >
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <Reveal className="glass-panel p-8 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <AnimatedText
                  as="h2"
                  text="Transform Your Business with Caliber Tech LLC IT Services"
                  className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl"
                />
                <p className="mt-6 text-lg leading-8 text-brand-ink/70">
                  At Caliber Tech LLC IT Services, we believe that technology
                  is the key to unlocking your business&apos;s full
                  potential. That&apos;s why we offer a comprehensive range
                  of IT services designed to help you streamline your
                  operations, boost productivity, and increase
                  profitability. From managed IT services to data backup and
                  recovery, we have the tools and expertise you need to take
                  your business to the next level. Contact us today to learn
                  more about how we can help you achieve your goals.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-brand-border shadow-md">
                <video
                  src="/1.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-wash-b">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">By The Numbers</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Trusted staffing results backed by real numbers
            </h2>
            <p className="mt-4 text-brand-ink/70">
              We help companies hire faster and candidates find better career
              opportunities through a reliable, people-first recruitment
              process.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80} className="glass-card p-8 text-center">
                <p className="text-4xl font-extrabold text-brand-primary sm:text-5xl">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-brand-ink/70">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <Reveal className="glass-card relative overflow-hidden p-10 lg:p-12">
            <video
              src="/bgvv.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full scale-100 object-cover blur-[2px]"
            />
            <div className="absolute inset-0 bg-white/55" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10">
              <div className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="icon-badge">
                    <BriefcaseIcon />
                  </span>
                  <span className="eyebrow w-fit">For Employers</span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold text-brand-ink">
                  Build Your Dream Team
                </h3>
                <p className="mt-3 text-brand-ink/70">
                  Access pre-screened, highly qualified candidates and
                  streamline your hiring process.
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {EMPLOYER_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-brand-ink/70">
                      <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href="/request-for-quote" className="btn-primary mt-8 w-fit">
                  Hire Top Talent
                </Link>
              </div>

              <div className="relative mx-auto h-64 w-64 shrink-0">
                <Image
                  src="/pro2.jpg"
                  alt="Caliber Tech LLC connecting employers and candidates"
                  fill
                  sizes="256px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="icon-badge">
                    <SearchIcon />
                  </span>
                  <span className="eyebrow w-fit">For Candidates</span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold text-brand-ink">
                  Find Your Career Match
                </h3>
                <p className="mt-3 text-brand-ink/70">
                  Explore opportunities that match your skills and career
                  aspirations.
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {CANDIDATE_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-brand-ink/70">
                      <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href="/careers" className="btn-primary mt-8 w-fit">
                  Find Your Dream Job
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-wash-b">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow animate-fade-in-up">What We Do</span>
            <AnimatedText
              as="h2"
              text="Services We Offer"
              className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl"
            />
            <p className="animate-fade-in-up mt-4 text-brand-ink/70 [animation-delay:200ms]">
              From technical talent to full-cycle staffing programs, here is
              how Caliber Tech LLC supports your business.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <Reveal
                key={service.title}
                delay={(i % 3) * 100}
                className="glass-card overflow-hidden"
              >
                <div className="img-zoom relative h-40 w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className={`object-cover ${service.imagePosition ?? ""}`}
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-lg font-extrabold text-brand-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                    {service.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <Reveal className="glass-panel p-8 text-center lg:p-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Our Partners
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-brand-ink/70">
              We work with best-in-class technology manufacturers so we can
              bring you authorized, enterprise-grade solutions.
            </p>
            <div className="mt-10">
              <Marquee duration={22}>
                {PARTNERS.map((partner) => (
                  <div
                    key={partner}
                    className="glass-chip relative flex h-24 w-48 shrink-0 items-center justify-center overflow-hidden bg-white/70 p-4"
                  >
                    <Image
                      src={partner}
                      alt="Partner logo"
                      fill
                      sizes="200px"
                      className="object-contain p-4 transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-wash-b">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Testimonials</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              What Clients & Candidates Say
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((testimonial, i) => (
              <Reveal
                key={testimonial.name}
                delay={i * 100}
                className="glass-card flex flex-col p-8"
              >
                <div className="flex gap-1 text-brand-primary">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <StarIcon key={idx} />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-brand-ink/70">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="icon-badge h-10 w-10">
                    <UsersIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-brand-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-brand-ink/50">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
