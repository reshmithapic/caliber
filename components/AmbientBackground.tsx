"use client";

import { usePathname } from "next/navigation";

export default function AmbientBackground() {
  const pathname = usePathname();
  if (pathname.startsWith("/staffing-contracts")) return null;

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-float absolute -top-40 -left-32 h-96 w-96 rounded-full bg-brand-primary/[0.06] blur-3xl" />
      <div className="animate-float-slow absolute top-1/4 -right-40 h-[28rem] w-[28rem] rounded-full bg-brand-primary/[0.05] blur-3xl" />
      <div className="animate-float-slower absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-brand-primary/[0.04] blur-3xl" />
    </div>
  );
}
