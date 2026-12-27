"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollRevealParagraph({ text, className = "" }) {
  const paragraphRef = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = paragraphRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll("[data-reveal-word]");
      if (!wordNodes.length) return;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          wordNodes,
          { color: "#cbd5e1" },
          {
            color: "#000000",
            duration: 0.35,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "bottom 42%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(wordNodes, { color: "#000000" });
      });
    }, el);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <p ref={paragraphRef} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span data-reveal-word className="text-slate-300">
            {word}
          </span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
