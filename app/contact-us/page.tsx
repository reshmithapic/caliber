import type { Metadata } from "next";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us | Caliber Tech LLC",
  description:
    "Contact Caliber Tech LLC in Atlanta, GA. Address, phone, email, and business hours, plus answers to frequently asked questions.",
};

const FAQS = [
  {
    question: "What IT staffing services does Caliber Tech LLC offer?",
    answer:
      "We provide temporary and contingent staffing, contract-to-hire, permanent placement, and project-based staffing across DevOps & cloud engineering, Java/full stack & data science, and cybersecurity & networking roles.",
  },
  {
    question: "How do I request a quote?",
    answer:
      "Fill out the Request for Quote form with your name, email, and phone number, and a member of our team will follow up with next steps.",
  },
  {
    question: "How can I apply for open positions?",
    answer:
      "Visit our Careers page, or use the \"More\" menu in the navigation to open our current job board, to view and apply for open roles.",
  },
  {
    question: "What are your business hours?",
    answer:
      "We're available Monday - Friday, 9am - 5pm. We're closed Saturday and Sunday.",
  },
  {
    question: "Where is Caliber Tech LLC located?",
    answer:
      "Our office is at 6595 Roswell Road Suite G2201, Atlanta, GA 30328, United States.",
  },
  {
    question: "Are you an equal opportunity employer?",
    answer:
      "Yes. All benefits are provided to our employees based on their employment opportunities with our firm and may vary for each individual. We are an equal opportunity employer and provide sponsorship if needed.",
  },
];

export default function ContactUsPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <span className="eyebrow animate-fade-in-up">Contact Us</span>
          <AnimatedText
            as="h1"
            text="A Faster Way to Reach the Right Staffing Team"
            className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl"
          />
          <p className="animate-fade-in-up mt-6 max-w-2xl text-lg leading-8 text-brand-ink/70 [animation-delay:200ms]">
            Connect with Caliber Tech LLC for hiring support, candidate
            questions, product quote help, or general business inquiries.
          </p>
          <div className="animate-fade-in-up mt-8 flex flex-wrap gap-4 [animation-delay:300ms]">
            <Link href="/request-for-quote" className="btn-primary">
              Request a Quote
            </Link>
            <Link href="/services" className="btn-outline">
              View Services
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <Reveal className="glass-chip p-6">
              <p className="text-3xl font-extrabold text-brand-primary">9-5</p>
              <p className="mt-1 text-sm font-semibold text-brand-ink/70">
                Weekday support
              </p>
            </Reveal>
            <Reveal delay={100} className="glass-chip p-6">
              <p className="text-3xl font-extrabold text-brand-primary">GA</p>
              <p className="mt-1 text-sm font-semibold text-brand-ink/70">
                Atlanta office
              </p>
            </Reveal>
            <Reveal delay={200} className="glass-chip p-6">
              <p className="text-3xl font-extrabold text-brand-primary">Fast</p>
              <p className="mt-1 text-sm font-semibold text-brand-ink/70">
                Response routing
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-wash-a">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <Reveal>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Answers to Common Questions
            </h2>
            <p className="mt-4 text-brand-ink/70">
              Can&apos;t find what you&apos;re looking for? Send us a
              request for a quote and our team will get back to you.
            </p>
          </Reveal>

          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            <Reveal className="glass-card p-8">
              <div className="h-1.5 w-10 rounded-full bg-brand-primary" />
              <h2 className="mt-4 text-lg font-extrabold text-brand-ink">
                Address
              </h2>
              <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                6595 Roswell Road Suite G2201
                <br />
                Atlanta, GA 30328, United States
              </p>
            </Reveal>

            <Reveal delay={100} className="glass-card p-8">
              <div className="h-1.5 w-10 rounded-full bg-brand-primary" />
              <h2 className="mt-4 text-lg font-extrabold text-brand-ink">
                Phone & Email
              </h2>
              <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                <a
                  href="tel:+14692270797"
                  className="transition-colors duration-200 hover:text-brand-primary"
                >
                  +1 469 227 0797
                </a>
                <br />
                <a
                  href="mailto:hr@calibertechllc.com"
                  className="transition-colors duration-200 hover:text-brand-primary"
                >
                  hr@calibertechllc.com
                </a>
              </p>
            </Reveal>

            <Reveal delay={200} className="glass-card p-8">
              <div className="h-1.5 w-10 rounded-full bg-brand-primary" />
              <h2 className="mt-4 text-lg font-extrabold text-brand-ink">
                Business Hours
              </h2>
              <p className="mt-2 text-sm leading-6 text-brand-ink/70">
                Monday - Friday: 9am - 5pm
                <br />
                Saturday - Sunday: Closed
              </p>
            </Reveal>
          </div>

          <Reveal className="glass-card mt-10 p-10 text-center lg:p-14">
            <h2 className="text-2xl font-extrabold text-brand-ink">
              Have a question or a project in mind?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-ink/70">
              Send us a request for a quote and our team will get back to you
              as soon as possible.
            </p>
            <Link href="/request-for-quote" className="btn-primary mt-6">
              Request for Quote
            </Link>
          </Reveal>

          <Reveal delay={100} className="glass-card mt-10 overflow-hidden p-3">
            <iframe
              title="Caliber Tech LLC office location"
              src="https://www.google.com/maps?q=6595+Roswell+Road+Suite+G2201,+Atlanta,+GA+30328&output=embed"
              className="h-96 w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
