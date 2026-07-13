import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedText from "@/components/ui/AnimatedText";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Products | Caliber Tech LLC",
  description:
    "Caliber Tech LLC's technology stack as an authorized partner of Checkpoint, Cisco, Extreme Networks, HPE, Logitech, and CrowdStrike.",
};

const PRODUCTS = [
  {
    name: "Checkpoint Technologies",
    status: "Authorized Partner",
    body: [
      "Welcome to Caliber Tech LLC, your trusted source for Checkpoint Technologies products. As an approved Checkpoint Technologies authorized reseller, we offer a comprehensive range of cutting-edge solutions to meet your security and network needs.",
      "Ready to elevate your security infrastructure with Checkpoint Technologies? Fill out the form below to request a quote, and one of our representatives will get back to you shortly.",
    ],
    logo: "/images/check.jpg",
    video: "/videos/bgvv.mp4",
  },
  {
    name: "Cisco",
    status: "Authorized Partner",
    body: [
      "Welcome to Caliber Tech LLC, your trusted source for Cisco products. As an approved Cisco-authorized reseller, we offer a comprehensive range of cutting-edge solutions to meet your security and network needs.",
      "Ready to elevate your security infrastructure with Cisco? Fill out the form below to request a quote, and one of our representatives will get back to you shortly.",
    ],
    logo: "/images/cisco.jpg",
    video: "/videos/bgvv.mp4",
  },
  {
    name: "Extreme Networks",
    status: "Authorized Partner",
    body: [
      "We are excited to announce that Caliber Tech LLC is now an Authorized Reseller of Extreme Networks, a global leader in cloud-driven networking solutions. As an authorized reseller, we can offer innovative and secure networking solutions that meet the growing demands of modern enterprises.",
      "From cloud-managed networks to secure and scalable infrastructure, our partnership with Extreme Networks enables us to provide cutting-edge technologies designed to optimize your business operations.",
      "Contact us today to learn more about how we can help you enhance your network capabilities with Extreme Networks!",
    ],
    logo: "/images/extreme.jpg",
    video: "/videos/bgvv.mp4",
  },
  {
    name: "HPE",
    status: "Authorized T2 Solutions Provider",
    body: [
      "Welcome to Caliber Tech LLC, your trusted source for HPE products. As an approved HPE-authorized reseller, we offer a comprehensive range of cutting-edge solutions to meet your security and network needs.",
      "Ready to elevate your security infrastructure with HPE? Fill out the form below to request a quote, and one of our representatives will get back to you shortly.",
    ],
    logo: "/images/hpe.jpg",
    video: "/videos/bgvv.mp4",
  },
  {
    name: "Logitech",
    status: "Authorized Reseller",
    body: [
      "Caliber Tech LLC has partnered with Logitech to bring you their innovative and high-quality products. From advanced peripherals to state-of-the-art technology solutions, our collaboration with Logitech ensures you receive the best in performance and reliability. Explore our range of Logitech products and experience unparalleled productivity and connectivity.",
      "Ready to elevate your infrastructure with Logitech? Fill out the form below to request a quote, and one of our representatives will get back to you shortly.",
    ],
    logo: "/images/logitech.jpg",
    video: "/videos/bgvv.mp4",
  },
  {
    name: "CrowdStrike",
    status: "Authorized Reseller",
    body: [
      "We are excited to announce that Caliber Tech LLC has been approved as an Authorized Reseller of CrowdStrike, a leader in cloud-delivered endpoint protection. As a trusted CrowdStrike partner, we can now offer advanced cybersecurity solutions that provide world-class protection for your business.",
      "Whether you need endpoint security, threat intelligence, or cloud security, we are here to help you leverage CrowdStrike's cutting-edge technologies to protect your organization's data and infrastructure.",
      "Contact us today to learn more about how we can enhance your cybersecurity posture with CrowdStrike!",
    ],
    logo: "/images/strick.jpg",
    video: "/videos/bgvv.mp4",
  },
];

export default function ProductsPage() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-20 lg:px-8">
          <span className="eyebrow animate-fade-in-up">Products</span>
          <AnimatedText
            as="h1"
            text="Caliber Tech LLC Technology Stack as an Authorized Partner"
            className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-ink sm:text-5xl"
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-6 pb-28 lg:px-8">
          {PRODUCTS.map((product, i) => {
            const reversed = i % 2 === 1;
            return (
              <div key={product.name}>
                <Reveal>
                  <div
                    className={`grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 ${
                      reversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="img-zoom relative mx-auto h-56 w-full max-w-sm overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm">
                      {product.video && (
                        <video
                          src={product.video}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                      <Image
                        src={product.logo}
                        alt={`${product.name} logo`}
                        fill
                        sizes="(min-width: 1024px) 40vw, 90vw"
                        className="object-contain p-10"
                      />
                    </div>

                    <div>
                      <span className="inline-block w-fit rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-primary-dark">
                        {product.status}
                      </span>
                      <h2 className="mt-4 text-2xl font-extrabold text-brand-ink sm:text-3xl">
                        {product.name}
                      </h2>
                      <div className="mt-4 space-y-3 text-sm leading-6 text-brand-ink/70">
                        {product.body.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                      <Link
                        href="/request-for-quote"
                        className="btn-primary mt-6 w-fit"
                      >
                        Request for Quote
                      </Link>
                    </div>
                  </div>
                </Reveal>
                {i < PRODUCTS.length - 1 && (
                  <div className="h-px w-full bg-brand-border" />
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
