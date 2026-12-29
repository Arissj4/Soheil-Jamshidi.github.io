"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CountUp({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("prefers-reduced-motion: reduce").matches) return;

      const el = ref.current;
      if (!el) return;

      const counter = { n: 0 };
      el.textContent = `0${suffix}`;

      gsap.to(counter, {
        n: value,
        duration: 2,
        ease: "power2.out",
        snap: { n: 1 },
        onUpdate: () => {
          el.textContent = `${counter.n}${suffix}`;
        },
        scrollTrigger: { trigger: el, start: "top 100%", once: true },
      });
    },
    { scope: ref },
  );

  return <span ref={ref}>{`${value}${suffix}`}</span>;
}
