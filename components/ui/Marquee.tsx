import type { ReactNode } from "react";

export default function Marquee({
  children,
  duration = 30,
  reverse = false,
  className = "",
  pauseOnHover = true,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${
        pauseOnHover ? "marquee-track" : ""
      } ${className}`}
    >
      <div
        className={`animate-marquee flex w-max shrink-0 items-center gap-8 ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center gap-8">{children}</div>
        <div className="flex shrink-0 items-center gap-8 motion-reduce:hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
