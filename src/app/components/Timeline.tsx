"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("prefers-reduced-motion: reduced").matches) return;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative flex flex-col gap-10 pl-8">
      <div className="absolute left-0 top-0 h-full w-0.5 bg-[#232A31]" />
      <div
        ref={lineRef}
        className="absolute left-0 top-0 h-full w-0.5 origin-top bg-[#7CF5C8]"
      />
      {children}
    </div>
  );
}
