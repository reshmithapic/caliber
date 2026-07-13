import type { Metadata } from "next";
import AnimatedText from "@/components/ui/AnimatedText";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Request for Quote | Caliber Tech LLC",
  description:
    "Drop us a line! Fill out the form to request a quote from Caliber Tech LLC and our team will get back to you as soon as possible.",
};

export default function RequestForQuotePage() {
  return (
    <section className="section-wash-a">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-32 pb-20 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="eyebrow animate-fade-in-up">Request for Quote</span>
          <AnimatedText
            as="h1"
            text="Drop Us a Line!"
            className="mt-6 text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl"
          />
          <p className="animate-fade-in-up mt-6 max-w-md text-lg leading-8 text-brand-ink/70 [animation-delay:200ms]">
            Please fill out the form to request a quote. Our team will review
            your information and get back to you as soon as possible.
          </p>

          <Reveal delay={150} className="glass-card mt-10 p-6">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-primary-dark">
              Caliber Tech LLC
            </p>
            <p className="mt-3 text-sm leading-6 text-brand-ink/70">
              6595 Roswell Road Suite G2201
              <br />
              Atlanta, GA 30328, United States
              <br />
              +1 469 227 0797
              <br />
              hr@calibertechllc.com
            </p>
          </Reveal>
        </div>

        <Reveal delay={100} className="glass-card p-8">
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
