"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "Our electricity bills dropped in the first season, and the rooftop finish blends right into our home.",
    name: "Arjun Mehta",
    role: "Homeowner · Bengaluru",
    initials: "AM",
  },
  {
    id: "t2",
    quote:
      "From inspection to grid connection, the crew stayed punctual, transparent, and remarkably neat.",
    name: "Priya Nair",
    role: "Homeowner · Kochi",
    initials: "PN",
  },
  {
    id: "t3",
    quote:
      "Powering our warehouse with solar cut peak costs while delivering steady daytime generation.",
    name: "Vikram Rao",
    role: "Facility Manager · Hyderabad",
    initials: "VR",
  },
  {
    id: "t4",
    quote:
      "Every question was answered clearly upfront, and output has stayed consistent month after month.",
    name: "Ananya Krishnan",
    role: "Homeowner · Chennai",
    initials: "AK",
  },
  {
    id: "t5",
    quote:
      "They engineered around our shaded roof, turning unused terrace space into clean daily power.",
    name: "Rohan Desai",
    role: "Architect · Pune",
    initials: "RD",
  },
  {
    id: "t6",
    quote:
      "Monitoring gave us complete peace of mind—we watch our energy savings climb every single month.",
    name: "Kavita Sharma",
    role: "Business Owner · Jaipur",
    initials: "KS",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);
  const bannerImageRef = useRef(null);
  const hasPlayedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const headingEl = section.querySelector("[data-testimonial-heading]");
      const stripEl = section.querySelector("[data-testimonial-strip]");
      const imgEl = bannerImageRef.current;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Subtle parallax on banner solar photograph
        if (imgEl) {
          gsap.fromTo(
            imgEl,
            { yPercent: -6, scale: 1.1 },
            {
              yPercent: 6,
              scale: 1.1,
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
          if (headingEl) gsap.set(headingEl, { opacity: 1, y: 0, filter: "none" });
          if (stripEl) gsap.set(stripEl, { opacity: 1, y: 0 });
          return;
        }

        if (headingEl) {
          gsap.set(headingEl, { opacity: 0, y: 26, filter: "blur(8px)" });
        }
        if (stripEl) {
          gsap.set(stripEl, { opacity: 0, y: 28 });
        }

        const revealOnce = () => {
          if (hasPlayedRef.current) return;
          hasPlayedRef.current = true;
          const tl = gsap.timeline();
          if (headingEl) {
            tl.to(headingEl, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.7,
              ease: "power3.out",
              clearProps: "filter,transform",
            });
          }
          if (stripEl) {
            tl.to(
              stripEl,
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform",
              },
              "-=0.35"
            );
          }
        };

        ScrollTrigger.create({
          trigger: section,
          start: "top 82%",
          once: true,
          onEnter: revealOnce,
          onRefresh: (self) => {
            if (self.progress > 0) revealOnce();
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        hasPlayedRef.current = true;
        if (headingEl) gsap.set(headingEl, { opacity: 1, y: 0, filter: "none" });
        if (stripEl) gsap.set(stripEl, { opacity: 1, y: 0 });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleScroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const isDesktop = window.innerWidth >= 768;
    const step = el.clientWidth / (isDesktop ? 2 : 1);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const handleTrackScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const isDesktop = window.innerWidth >= 768;
    const step = el.clientWidth / (isDesktop ? 2 : 1);
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(TESTIMONIALS.length - 1, Math.max(0, idx)));
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-[#F5F1E9] py-16 sm:py-20 lg:py-24 lg:pt-0"
    >
      <div className="w-full px-[15px]">
        <div className="w-full overflow-hidden rounded-lg shadow-sm shadow-stone-900/5">
          {/* 40% height background image box */}
          <div className="relative isolate flex min-h-[40svh] w-full items-center justify-center overflow-hidden px-6 py-12 sm:px-10">
            <Image
              ref={bannerImageRef}
              src="/Hero/solar-pannel-1.png"
              alt="Rooftop solar panel array against a bright blue sky"
              fill
              sizes="100vw"
              className="-z-20 object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-slate-950/75 via-slate-950/55 to-slate-950/45"
            />

            {/* Heading placed directly on the banner image without a box */}
            <div
              data-testimonial-heading
              className="flex w-full max-w-2xl flex-col items-center text-center"
            >
              <p className="mb-2 font-display text-sm tracking-[0.16em] text-amber-300 uppercase drop-shadow-xs sm:text-base">
                Customer Voices
              </p>
              <h2
                id="testimonials-heading"
                className="text-3xl leading-[1.1] font-bold tracking-tight drop-shadow-md sm:text-4xl lg:text-5xl"
              >
                <span className="block text-[#E9BF2C]">Real stories.</span>
                <span className="block text-[#B90301]">Real impact.</span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-100/95 sm:text-base">
                Hear how homeowners and businesses are turning everyday sunlight
                into lasting savings.
              </p>
            </div>
          </div>

          {/* Two-split rectangular testimonials flanked by 15%-width < and > controls */}
          <div
            data-testimonial-strip
            className="flex w-full items-stretch bg-white"
          >
            {/* Left control rectangle (15% width on desktop) */}
            <button
              type="button"
              onClick={() => handleScroll(-1)}
              aria-label="Scroll testimonials left"
              className="group flex w-12 shrink-0 cursor-pointer items-center justify-center border-r border-neutral-200 bg-white text-black transition-colors hover:bg-[#F5F1E9]/60 hover:text-[#B90301] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B90301] md:w-[15%]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 transition-transform duration-200 group-hover:-translate-x-1"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {/* Center scrollable testimonial strip (70% width on desktop, 2 side-by-side) */}
            <div
              ref={scrollRef}
              onScroll={handleTrackScroll}
              tabIndex={0}
              role="region"
              aria-label="Customer testimonials"
              className="flex min-w-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black"
            >
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="group relative flex w-full shrink-0 snap-start flex-col justify-between border-r border-neutral-200 bg-white px-7 py-10 text-black transition-colors hover:bg-neutral-50/60 sm:px-10 sm:py-12 md:w-1/2 lg:px-12 lg:py-14"
                >
                  {/* Subtle top accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-linear-to-r from-[#E9BF2C] to-[#B90301] transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        aria-hidden="true"
                        className="font-serif text-4xl leading-none text-[#E9BF2C]"
                      >
                        &ldquo;
                      </span>
                      <div
                        aria-label="5 out of 5 stars"
                        className="flex items-center gap-0.5 text-[#E9BF2C]"
                      >
                        {[0, 1, 2, 3, 4].map((star) => (
                          <svg
                            key={star}
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.11 5.06 16.7 6 11.2l-4-3.9 5.53-.8L10 1.5Z" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    <blockquote className="text-base leading-relaxed font-normal text-black sm:text-lg lg:text-[1.15rem]">
                      {item.quote}
                    </blockquote>
                  </div>

                  <div className="mt-8 flex items-center gap-3.5 pt-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F1E9] font-display text-sm tracking-wider text-black"
                    >
                      {item.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold tracking-wide text-black sm:text-base">
                        {item.name}
                      </p>
                      <p className="text-xs text-black/60">{item.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right control rectangle (15% width on desktop) */}
            <button
              type="button"
              onClick={() => handleScroll(1)}
              aria-label="Scroll testimonials right"
              className="group flex w-12 shrink-0 cursor-pointer items-center justify-center border-l border-neutral-200 bg-white text-black transition-colors hover:bg-[#F5F1E9]/60 hover:text-[#B90301] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B90301] md:w-[15%]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Minimal scroll progress indicator */}
          <div className="flex items-center justify-center gap-1.5 border-t border-neutral-100 bg-white py-3">
            {TESTIMONIALS.map((item, idx) => (
              <span
                key={item.id}
                aria-hidden="true"
                className={`h-1 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-6 bg-[#B90301]"
                    : "w-1.5 bg-neutral-200"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
