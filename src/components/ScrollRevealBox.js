"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollRevealBox({ children, className = "" }) {
  const boxRef = useRef(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          {
            opacity: 0.28,
            y: 24,
            filter: "grayscale(100%) contrast(0.78) brightness(1.15)",
          },
          {
            opacity: 1,
            y: 0,
            filter: "grayscale(0%) contrast(1) brightness(1)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "top 42%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, {
          opacity: 1,
          y: 0,
          filter: "none",
        });
      });
    }, el);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <article
      ref={boxRef}
      className={className}
      style={{
        opacity: 0.28,
        filter: "grayscale(100%) contrast(0.78) brightness(1.15)",
      }}
    >
      {children}
    </article>
  );
}
