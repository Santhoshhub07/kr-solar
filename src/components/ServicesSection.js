"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SERVICES = [
  {
    id: "residential-installation",
    index: "01",
    title: "Residential Solar Installation",
    tag: "Homes & Villas",
    heading: "Tailored Clean Power for Modern Homes",
    subheading:
      "Custom-engineered rooftop solar systems designed around your household energy profile, roofline architecture, and long-term electricity savings.",
    imageSrc: "/Services/residential-service.jpg",
    imageAlt:
      "Contemporary limestone and cedar residential villa with flush-mounted black solar panels under warm afternoon sunlight",
  },
  {
    id: "commercial-solutions",
    index: "02",
    title: "Commercial Solar Solutions",
    tag: "Offices & Facilities",
    heading: "Scalable Energy for High-Demand Facilities",
    subheading:
      "High-output flat-roof solar arrays that lower peak operating costs and power offices, warehouses, and industrial sites with dependable clean energy.",
    imageSrc: "/Services/commercial-service.jpg",
    imageAlt:
      "Elevated aerial view of a modern glass commercial office and industrial facility with rooftop solar panel arrays",
  },
  {
    id: "design-engineering",
    index: "03",
    title: "System Design & Engineering",
    tag: "Layout & Structure",
    heading: "Precision Layout & Structural Integrity",
    subheading:
      "Detailed site assessments, shading analysis, and durable racking engineering crafted to protect your roof while maximizing annual solar yield.",
    imageSrc: "/Services/engineering-service.jpg",
    imageAlt:
      "Architectural drafting table displaying solar rooftop blueprints, aluminum mounting rail samples, caliper, and CAD tablet",
  },
  {
    id: "monitoring-maintenance",
    index: "04",
    title: "Monitoring & Maintenance",
    tag: "Ongoing Support",
    heading: "Lasting Output Backed by Proactive Care",
    subheading:
      "Continuous performance checks, preventive inspections, and responsive servicing that keep every panel performing smoothly year after year.",
    imageSrc: "/Services/maintenance-service.jpg",
    imagePosition: "object-[center_22%]",
    imageAlt:
      "Solar engineer wearing a safety helmet and high-visibility vest inspecting rooftop solar panels with a tablet",
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const progressBarRef = useRef(null);
  const panelRefs = useRef([]);
  const triggerRef = useRef(null);
  const activeIndexRef = useRef(0);
  const hasEnteredRef = useRef(false);

  const animateToIndex = (nextIndex, prevIndex) => {
    const panels = panelRefs.current;
    const direction = nextIndex >= prevIndex ? 1 : -1;

    panels.forEach((panel, idx) => {
      if (!panel) return;
      gsap.killTweensOf(panel);

      if (idx === nextIndex) {
        gsap.fromTo(
          panel,
          { autoAlpha: 0, y: direction * 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      } else if (idx === prevIndex) {
        gsap.to(panel, {
          autoAlpha: 0,
          y: -direction * 16,
          duration: 0.28,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      } else {
        gsap.set(panel, { autoAlpha: 0, y: 0 });
      }
    });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Initial visible state for panel 0 and progress bar so reduced-motion & desktop never flash
      panelRefs.current.forEach((panel, idx) => {
        if (!panel) return;
        gsap.set(panel, {
          autoAlpha: idx === activeIndexRef.current ? 1 : 0,
          y: 0,
        });
      });

      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, {
          scaleY: (activeIndexRef.current + 1) / SERVICES.length,
          transformOrigin: "top center",
        });
      }

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const totalSteps = SERVICES.length;
          const scrollPerStep = 420;

          // One-time entrance reveal when the section first enters the viewport
          const headerEl = sectionRef.current?.querySelector(
            "[data-services-header]"
          );
          const leftItems = sectionRef.current?.querySelectorAll(
            "[data-services-item]"
          );
          const rightEl = sectionRef.current?.querySelector(
            "[data-services-right]"
          );

          if (!hasEnteredRef.current && (headerEl || rightEl)) {
            if (headerEl) {
              gsap.set(headerEl, {
                opacity: 0,
                y: 28,
                filter: "blur(8px)",
              });
            }
            if (leftItems?.length) {
              gsap.set(leftItems, { opacity: 0, y: 22 });
            }
            if (rightEl) {
              gsap.set(rightEl, { opacity: 0, y: 32, scale: 0.97 });
            }

            const playEntrance = () => {
              if (hasEnteredRef.current) return;
              hasEnteredRef.current = true;

              const tl = gsap.timeline();
              if (headerEl) {
                tl.to(headerEl, {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  duration: 0.65,
                  ease: "power3.out",
                  clearProps: "filter,transform",
                });
              }
              if (leftItems?.length) {
                tl.to(
                  leftItems,
                  {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: "power3.out",
                    stagger: 0.08,
                    clearProps: "transform",
                  },
                  "-=0.4"
                );
              }
              if (rightEl) {
                tl.to(
                  rightEl,
                  {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.65,
                    ease: "power3.out",
                    clearProps: "transform",
                  },
                  "-=0.45"
                );
              }
            };

            ScrollTrigger.create({
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
              onEnter: playEntrance,
              onRefresh: (self) => {
                if (self.progress > 0) playEntrance();
              },
            });
          }

          triggerRef.current = ScrollTrigger.create({
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${totalSteps * scrollPerStep}`,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                const filled =
                  1 / totalSteps + self.progress * (1 - 1 / totalSteps);
                gsap.set(progressBarRef.current, { scaleY: filled });
              }

              const nextIndex = Math.min(
                totalSteps - 1,
                Math.floor(self.progress * totalSteps)
              );

              if (nextIndex !== activeIndexRef.current) {
                const prevIndex = activeIndexRef.current;
                activeIndexRef.current = nextIndex;
                setActiveIndex(nextIndex);
                animateToIndex(nextIndex, prevIndex);
              }
            },
          });

          return () => {
            triggerRef.current?.kill();
            triggerRef.current = null;
          };
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleSelectService = (index) => {
    const trigger = triggerRef.current;

    if (trigger) {
      const targetProgress = (index + 0.5) / SERVICES.length;
      const targetScroll =
        trigger.start + (trigger.end - trigger.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
      return;
    }

    if (index === activeIndexRef.current) return;
    const prevIndex = activeIndexRef.current;
    activeIndexRef.current = index;
    setActiveIndex(index);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      panelRefs.current.forEach((panel, idx) => {
        if (!panel) return;
        gsap.set(panel, { autoAlpha: idx === index ? 1 : 0, y: 0 });
      });
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, {
          scaleY: (index + 1) / SERVICES.length,
          transformOrigin: "top center",
        });
      }
    } else {
      animateToIndex(index, prevIndex);
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleY: (index + 1) / SERVICES.length,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="-mt-px w-full bg-[#F5F1E9]"
    >
      {/* Full-width pinned wrapper avoids margin-auto horizontal shift in GSAP pin-spacer */}
      <div
        ref={pinRef}
        className="w-full bg-[#F5F1E9] lg:flex lg:min-h-svh lg:items-center"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col px-6 py-20 sm:px-10 sm:py-24 lg:px-12 lg:py-8">
          {/* Centered Heading & Sub-heading (uniform brand palette) */}
          <div
            data-services-header
            className="mx-auto max-w-3xl text-center"
          >
            <p className="mb-1.5 font-display text-sm tracking-[0.14em] text-[#B90301] uppercase sm:text-base">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-[2.5rem]"
            >
              <span className="block text-[#E9BF2C]">End-to-End</span>
              <span className="block text-[#B90301]">Solar Expertise</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              From initial site engineering to long-term performance care, explore
              how we deliver dependable solar power at every stage.
            </p>
          </div>

          {/* Desktop interactive split layout */}
          <div className="mt-8 hidden lg:flex lg:w-full lg:items-center lg:gap-12">
            {/* Left side: 35% width enhanced service list */}
            <div className="flex w-[35%] shrink-0 flex-col">
              {/* Step counter header */}
              <div className="mb-4 flex items-center justify-between border-b border-stone-300/70 pb-3">
                <span className="text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
                  What we deliver
                </span>
                <span className="font-display text-base tracking-[0.14em] tabular-nums">
                  <span className="text-[#B90301]">
                    {SERVICES[activeIndex].index}
                  </span>
                  <span className="text-slate-300"> / 0{SERVICES.length}</span>
                </span>
              </div>

              <div className="relative">
                {/* Vertical scroll progress track */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-stone-300/60"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-top rounded-full bg-linear-to-b from-[#E9BF2C] to-[#B90301]"
                  />
                </div>

                <ul className="flex flex-col gap-2 pl-5">
                  {SERVICES.map((service, index) => {
                    const isActive = index === activeIndex;

                    return (
                      <li key={service.id} data-services-item>
                        <button
                          type="button"
                          onClick={() => handleSelectService(index)}
                          aria-current={isActive ? "true" : undefined}
                          className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90301] ${
                            isActive
                              ? "translate-x-1 border-[#B90301]/20 bg-white/95 shadow-sm shadow-stone-900/5"
                              : "border-transparent bg-transparent hover:bg-white/60"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-base leading-none tracking-wider transition-colors duration-300 ${
                                isActive
                                  ? "bg-[#B90301] text-white"
                                  : "bg-white/80 text-stone-500 group-hover:bg-white group-hover:text-slate-700"
                              }`}
                            >
                              {service.index}
                            </span>

                            <div className="min-w-0">
                              <span
                                className={`block text-base leading-snug font-semibold tracking-tight transition-colors duration-300 xl:text-[1.08rem] ${
                                  isActive
                                    ? "text-slate-950"
                                    : "text-slate-500 group-hover:text-slate-800"
                                }`}
                              >
                                {service.title}
                              </span>
                              <span
                                className={`mt-0.5 block text-[11px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 ${
                                  isActive
                                    ? "text-[#B90301]"
                                    : "text-slate-400 group-hover:text-slate-500"
                                }`}
                              >
                                {service.tag}
                              </span>
                            </div>
                          </div>

                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                              isActive
                                ? "translate-x-0 text-[#B90301] opacity-100"
                                : "-translate-x-1.5 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                            }`}
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right side: Remaining 65% width detailed service view */}
            <div
              data-services-right
              className="grid min-w-0 flex-1 grid-cols-1 grid-rows-1"
            >
              {SERVICES.map((service, index) => {
                const isActive = index === activeIndex;

                return (
                  <article
                    key={service.id}
                    ref={(el) => {
                      panelRefs.current[index] = el;
                    }}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 flex flex-col ${isActive ? "pointer-events-auto" : "pointer-events-none"
                      }`}
                  >
                    <div className="relative h-[clamp(220px,38svh,340px)] w-full overflow-hidden rounded-sm bg-slate-100">
                      <Image
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        fill
                        sizes="58vw"
                        className={`object-cover ${service.imagePosition ?? "object-center"}`}
                      />
                    </div>
                    <div className="mt-4">
                      <h3 className="text-xl leading-snug font-bold tracking-tight text-slate-900 xl:text-[1.6rem]">
                        {service.heading}
                      </h3>
                      <p className="mt-1.5 max-w-[64ch] text-sm leading-relaxed text-slate-600 xl:text-[0.95rem]">
                        {service.subheading}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet natural scroll stack showing each service one by one */}
          <div className="mt-12 flex flex-col gap-14 sm:mt-14 lg:hidden">
            {SERVICES.map((service) => (
              <article key={service.id} className="flex flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className={`object-cover ${service.imagePosition ?? "object-center"}`}
                  />
                </div>
                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="font-display text-lg tracking-wider text-[#B90301]">
                      {service.index}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      {service.title}
                    </span>
                  </div>
                  <h3 className="text-xl leading-snug font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {service.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.subheading}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
