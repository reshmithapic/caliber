import Link from "next/link";

const QUICK_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/staffing-contracts", label: "Staffing Contracts" },
  { href: "/careers", label: "Careers" },
  { href: "/request-for-quote", label: "Request for Quote" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/40 bg-white/30 text-brand-ink backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary font-mono text-lg font-bold text-white shadow-md shadow-brand-primary/40 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              C
            </span>
            <span className="text-lg font-bold tracking-tight text-brand-ink">
              CALIBER TECH{" "}
              <span className="text-shimmer">LLC</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-brand-ink/60">
            Impossible is always possible with us. Professional IT technology
            assistance for businesses that mean to grow.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-ink/60">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors duration-200 hover:text-brand-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-ink/60">
            <li>6595 Roswell Road Suite G2201</li>
            <li>Atlanta, GA 30328, United States</li>
            <li>
              <a
                href="tel:+14692270797"
                className="transition-colors duration-200 hover:text-brand-primary"
              >
                +1 469 227 0797
              </a>
            </li>
            <li>
              <a
                href="mailto:hr@calibertechllc.com"
                className="transition-colors duration-200 hover:text-brand-primary"
              >
                hr@calibertechllc.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">
            Business Hours
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-brand-ink/60">
            <li>Monday - Friday: 9am - 5pm</li>
            <li>Saturday - Sunday: Closed</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/40 px-6 py-6 text-center text-xs text-brand-ink/50 lg:px-8">
        Copyright © 2026 Caliber Tech LLC - All Rights Reserved.
      </div>
    </footer>
  );
}
