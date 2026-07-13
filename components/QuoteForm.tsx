"use client";

import { useEffect, useState, type FormEvent } from "react";
import { COUNTRY_CODES } from "@/lib/countryCodes";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
};

const inputClass =
  "mt-2 w-full rounded-xl border-2 bg-white px-4 py-2.5 text-sm text-brand-ink shadow-sm outline-none transition-all duration-200 placeholder:text-brand-ink/40 focus:scale-[1.01] focus:ring-2 focus:ring-brand-primary/30";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [countryIndex, setCountryIndex] = useState(0);
  const country = COUNTRY_CODES[countryIndex];

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      setSubmitted(false);
      setErrors({});
      setCountryIndex(0);
    }, 10000);
    return () => clearTimeout(timer);
  }, [submitted]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const digits = phone.replace(/\D/g, "");

    const nextErrors: FieldErrors = {};
    if (!name) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email) {
      nextErrors.email = "Please enter your email.";
    } else if (!EMAIL_PATTERN.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone) {
      if (digits.length < country.minDigits || digits.length > country.maxDigits) {
        nextErrors.phone =
          country.minDigits === country.maxDigits
            ? `Enter a valid ${country.dial} number (${country.minDigits} digits).`
            : `Enter a valid ${country.dial} number (${country.minDigits}-${country.maxDigits} digits).`;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="animate-fade-in-up glass-chip p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-white shadow-lg shadow-brand-primary/40">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-extrabold text-brand-primary-dark">
          Thanks for reaching out!
        </h3>
        <p className="mt-2 text-sm leading-6 text-brand-ink/70">
          Our team will review your information and get back to you as soon
          as possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-bold text-brand-ink">
          Name*
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="John Doe"
          aria-invalid={Boolean(errors.name)}
          className={`${inputClass} ${
            errors.name
              ? "border-red-400 focus:border-red-500"
              : "border-brand-border focus:border-brand-primary"
          }`}
        />
        {errors.name && (
          <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-bold text-brand-ink">
          Email*
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="john@company.com"
          aria-invalid={Boolean(errors.email)}
          className={`${inputClass} ${
            errors.email
              ? "border-red-400 focus:border-red-500"
              : "border-brand-border focus:border-brand-primary"
          }`}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-bold text-brand-ink">
          Phone
        </label>
        <div className="mt-2 flex gap-2">
          <select
            aria-label="Country code"
            value={countryIndex}
            onChange={(e) => setCountryIndex(Number(e.target.value))}
            className="w-28 rounded-xl border-2 border-brand-border bg-white px-2 py-2.5 text-sm text-brand-ink shadow-sm outline-none transition-all duration-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30"
          >
            {COUNTRY_CODES.map((c, i) => (
              <option key={`${c.iso}-${c.dial}`} value={i}>
                {c.flag} {c.dial}
              </option>
            ))}
          </select>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="555 123 4567"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputClass} mt-0 flex-1 ${
              errors.phone
                ? "border-red-400 focus:border-red-500"
                : "border-brand-border focus:border-brand-primary"
            }`}
          />
        </div>
        {errors.phone && (
          <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.phone}</p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full">
        Send
      </button>

      <p className="text-xs leading-5 text-brand-ink/50">
        This site is protected by reCAPTCHA and the Google Privacy Policy and
        Terms of Service apply.
      </p>
    </form>
  );
}
