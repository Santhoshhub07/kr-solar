"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const highlights = [
  {
    stat: "500+",
    heading: "Systems Installed",
    description: "Powering homes and businesses reliably.",
  },
  {
    stat: "12 MW",
    heading: "Clean Capacity",
    description: "Consistent output engineered for decades.",
  },
  {
    stat: "98%",
    heading: "Client Satisfaction",
    description: "Dedicated care from survey to support.",
  },
];

export default function AboutUsSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const cardEl = section.querySelector("[data-about-card]");
      const introEls = section.querySelectorAll("[data-about-intro]");
      const statEls = section.querySelectorAll("[data-about-stat]");
      const mediaEl = section.querySelector("[data-about-media]");

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (imageRef.current) {
          gsap.fromTo(
            imageRef.current,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (hasPlayedRef.current) {
          if (cardEl) gsap.set(cardEl, { opacity: 1, y: 0, scale: 1 });
          if (introEls.length) gsap.set(introEls, { opacity: 1, y: 0, filter: "none" });
          if (statEls.length) gsap.set(statEls, { opacity: 1, y: 0, filter: "none" });
          if (mediaEl) gsap.set(mediaEl, { opacity: 1, y: 0 });
          return;
        }

        if (cardEl) gsap.set(cardEl, { opacity: 0, y: 36, scale: 0.985 });
        if (introEls.length) {
          gsap.set(introEls, { opacity: 0, y: 20, filter: "blur(6px)" });
        }
        if (statEls.length) {
          gsap.set(statEls, { opacity: 0, y: 24, filter: "blur(6px)" });
        }
        if (mediaEl) gsap.set(mediaEl, { opacity: 0, y: 24 });

        const revealOnce = () => {
          if (hasPlayedRef.current) return;
          hasPlayedRef.current = true;
          const tl = gsap.timeline();
          if (cardEl) {
            tl.to(cardEl, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform",
            });
          }
          if (introEls.length) {
            tl.to(
              introEls,
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.55,
                ease: "power3.out",
                stagger: 0.1,
                clearProps: "filter,transform",
              },
              "-=0.4"
            );
          }
          if (statEls.length) {
            tl.to(
              statEls,
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.5,
                ease: "power3.out",
                stagger: 0.12,
                clearProps: "filter,transform",
              },
              "-=0.35"
            );
          }
          if (mediaEl) {
            tl.to(
              mediaEl,
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform",
              },
              "-=0.5"
            );
          }
        };

        ScrollTrigger.create({
          trigger: section,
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
        if (cardEl) gsap.set(cardEl, { opacity: 1, y: 0, scale: 1 });
        if (introEls.length) gsap.set(introEls, { opacity: 1, y: 0, filter: "none" });
        if (statEls.length) gsap.set(statEls, { opacity: 1, y: 0, filter: "none" });
        if (mediaEl) gsap.set(mediaEl, { opacity: 1, y: 0 });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about-us"
      aria-labelledby="about-us-heading"
      className="w-full px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div
        data-about-card
        className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 rounded-2xl border border-[#B90301]/20 bg-[#171212] p-6 text-white shadow-xl shadow-stone-900/10 sm:p-8 lg:p-10"
      >
        {/* First Row: Left (Eyebrow + Title) & Right (Paragraph + CTA Pill) */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div data-about-intro className="md:max-w-lg">
            <p className="mb-1.5 font-display text-sm tracking-[0.14em] text-[#E9BF2C] uppercase sm:text-base">
              About Us
            </p>

            <h2
              id="about-us-heading"
              className="text-4xl leading-[1.1] font-bold tracking-tight sm:text-[44px] lg:text-[50px]"
            >
              <span className="block text-[#E9BF2C]">Clean Solar</span>
              <span className="block text-white">Built With Purpose</span>
            </h2>
          </div>

          <div data-about-intro className="md:max-w-[440px]">
            <p className="text-sm leading-relaxed text-stone-300 sm:text-[15px]">
              We deliver high-efficiency solar systems engineered for homes and
              commercial spaces. From detailed site assessment and structural
              design to safe installation and ongoing monitoring, we turn
              everyday sunlight into dependable power that lowers bills for
              decades.
            </p>
            <a
              href="#services"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#E9BF2C] px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-[#f2cc40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BF2C]"
            >
              Explore Services
            </a>
          </div>
        </div>

        {/* Second Row: Left (3 Stat Cards inside crimson-accented frame) & Right (Solar Image with Overlay) */}
        <div className="flex flex-1 flex-col items-stretch gap-6 md:flex-row">
          <div className="flex w-full md:w-[30%]">
            <div className="flex w-full flex-col gap-1.5 rounded-xl border border-[#B90301]/25 bg-[#B90301]/15 p-2.5">
              {highlights.map((item) => (
                <div
                  key={item.heading}
                  data-about-stat
                  className="flex flex-1 flex-col justify-center rounded-lg bg-[#0d0a0a] px-5 py-6"
                >
                  <div className="font-display text-4xl leading-none tracking-wide text-white lg:text-[46px]">
                    {item.stat}
                  </div>
                  <div className="my-3 h-px w-full bg-white/15" />
                  <h3 className="text-sm font-semibold text-white">
                    {item.heading}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[#E9BF2C] sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div data-about-media className="flex w-full md:flex-1">
            <div className="relative min-h-[360px] w-full overflow-hidden rounded-xl md:min-h-full">
              <Image
                ref={imageRef}
                src="/Solutions/commercial-solar.jpg"
                alt="Symmetrical rows of high-efficiency solar panels across a sunlit commercial rooftop"
                fill
                sizes="(max-width: 768px) 100vw, 70vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-[#171212]/85 via-[#171212]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-6 text-center sm:p-8">
                <span className="inline-block rounded-full border border-[#E9BF2C]/50 bg-[#171212]/50 px-4 py-1 text-xs font-medium tracking-wide text-[#E9BF2C] backdrop-blur-sm">
                  Tier-1 Solar Technology
                </span>
                <div className="font-display mt-2 text-5xl leading-none tracking-wide text-white sm:text-6xl">
                  25 Yrs
                </div>
                <p className="mt-2 max-w-xl text-sm text-white/95 sm:text-base">
                  Performance warranty backed by durable panels, safe racking,
                  and precision engineering
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
