"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HIGHLIGHTS = [
  {
    id: "quality-components",
    title: "Quality Components",
    description:
      "Premium solar panels and components selected for durability, efficiency, and long-lasting performance.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "high-efficiency",
    title: "High Efficiency",
    description:
      "Designed to maximize sunlight absorption and deliver better energy output while reducing electricity costs.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
      </svg>
    ),
  },
  {
    id: "expert-installation",
    title: "Expert Installation",
    description:
      "Professional installation with careful attention to quality, safety, and reliable performance.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
      </svg>
    ),
  },
  {
    id: "clean-energy",
    title: "Clean Energy",
    description:
      "Sustainable solar solutions that reduce carbon emissions and support a greener future.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const items = grid.querySelectorAll("[data-highlight-box]");
      if (!items.length) return;

      if (hasPlayedRef.current) {
        gsap.set(items, { opacity: 1, y: 0, filter: "none" });
        return;
      }

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (hasPlayedRef.current) {
          gsap.set(items, { opacity: 1, y: 0, filter: "none" });
          return;
        }

        gsap.set(items, {
          opacity: 0,
          y: 44,
          filter: "blur(12px)",
        });

        const revealOnce = () => {
          if (hasPlayedRef.current) return;
          hasPlayedRef.current = true;
          gsap.to(items, {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.16,
            clearProps: "filter,transform",
          });
        };

        ScrollTrigger.create({
          trigger: grid,
          start: "top 80%",
          once: true,
          onEnter: revealOnce,
          onRefresh: (self) => {
            if (self.progress > 0) revealOnce();
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        hasPlayedRef.current = true;
        gsap.set(items, {
          opacity: 1,
          y: 0,
          filter: "none",
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      aria-labelledby="why-us-heading"
      className="-mt-px w-full bg-[linear-gradient(180deg,#FAF6EE_0%,#F5F1E9_100%)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-8xl px-6 sm:px-10 lg:px-14">
        {/* Centered two-line dual-color heading + single-line sub-heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="why-us-heading"
            className="text-4xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="block text-[#E9BF2C]">
              Smart Solar
            </span>
            <span className="block text-[#B90301]">
              Built for Decades
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Thoughtful solar engineering designed for lasting output, safety,
            and everyday savings.
          </p>
        </div>

        {/* 4 borderless boxes separated by straight divider lines */}
        <div
          ref={gridRef}
          className="mt-14 grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:gap-y-10 sm:divide-y-0 lg:mt-16 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200"
        >
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              data-highlight-box
              className="flex flex-col items-center px-6 py-8 text-center sm:px-8 lg:px-7 lg:py-4"
            >
              {/* Brand icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B90301]/8 text-[#B90301]">
                {item.icon}
              </div>

              <h3 className="mt-6 text-xl leading-snug font-semibold tracking-tight text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
