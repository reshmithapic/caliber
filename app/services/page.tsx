import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services | Caliber Tech LLC",
  description:
    "Caliber Tech LLC's top-tier talent acquisitions and placements across DevOps & Cloud engineering, Java / Full Stack & Data Science, and Cyber Security & Networking.",
};

const SERVICE_AREAS = [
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
];

const ABOUT_US = [
  {
    image: "/team.avif",
    body: "We collaborate, execute and support each consultant individually and assign dedicated leaders for continuous improvement.",
  },
  {
    image: "/proc.avif",
    body: "We value your talent and focus on landing you on your dream job.",
  },
  {
    image: "/We.avif",
    body: "We work with all prime vendors and direct clients in the market.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <span className="eyebrow animate-fade-in-up">Services</span>
          <AnimatedText
            as="h1"
            text="Our Top Tier Talent Acquisitions and Placements"
            className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl"
          />
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {SERVICE_AREAS.map((area, i) => (
              <Reveal key={area.title} delay={i * 100} className="glass-card img-zoom overflow-hidden">
                <div className="relative h-44 w-full">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h2 className="text-xl font-extrabold text-brand-ink">
                    {area.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-brand-ink/70">
                    {area.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wash-b">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              About Us
            </h2>
          </Reveal>
          <div className="mt-10">
            <Marquee duration={28}>
              {ABOUT_US.map((item) => (
                <div
                  key={item.image}
                  className="glass-card img-zoom flex h-full w-80 shrink-0 flex-col overflow-hidden sm:w-96"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={item.image}
                      alt="Caliber Tech LLC"
                      fill
                      sizes="384px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 items-center p-8">
                    <p className="text-sm leading-6 text-brand-ink/70">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      <section className="section-wash-c">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <Reveal className="glass-card p-10 text-center lg:p-14">
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Looking for the right IT talent or role?
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/request-for-quote" className="btn-primary">
                Request for Quote
              </Link>
              <Link href="/careers" className="btn-outline">
                View Open Roles
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
