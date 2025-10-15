// src/hooks/useRevealOnScroll.ts
import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

type Options = {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  threshold?: number; // porcentaje del viewport
};

export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(
  options: Options = {}
) {
  const {
    y = 40,
    duration = 0.8,
    stagger = 0.08,
    delay = 0,
  } = options;

  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    // Respeta "prefers-reduced-motion"
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current!.children, {
        opacity: 0,
        y,
        duration,
        delay,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [y, duration, stagger, delay]);

  return ref;
}
