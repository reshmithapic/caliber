"use client";

import { useEffect, useState } from "react";
import { SparkleIcon } from "@/components/icons";

type Sparkle = {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
};

let idCounter = 0;

export default function CursorSparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastSpawn = 0;

    function handleMove(e: MouseEvent) {
      const now = e.timeStamp;
      if (now - lastSpawn < 70) return;
      lastSpawn = now;

      const sparkle: Sparkle = {
        id: idCounter++,
        x: e.clientX,
        y: e.clientY,
        size: 8 + Math.random() * 10,
        rotation: Math.random() * 360,
      };

      setSparkles((prev) => [...prev, sparkle]);
      window.setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== sparkle.id));
      }, 650);
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[999] overflow-hidden">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle absolute text-brand-primary"
          style={{
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            ["--r" as string]: `${s.rotation}deg`,
          }}
        >
          <SparkleIcon className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}
