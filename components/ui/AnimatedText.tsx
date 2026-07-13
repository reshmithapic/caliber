"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedText({
  text,
  as = "h1",
  className = "",
  wordClassName = "",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  wordClassName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const Tag = as;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1">
          <span
            className={`inline-block transition-all duration-700 ease-out motion-reduce:transition-none ${wordClassName} ${
              visible ? "translate-y-0 opacity-100" : "translate-y-[110%] opacity-0"
            }`}
            style={{ transitionDelay: visible ? `${i * 55}ms` : "0ms" }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
