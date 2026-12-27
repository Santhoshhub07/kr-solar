"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const faqs = [
  {
    id: "faq-savings",
    question: "How much can I save on electricity bills with rooftop solar?",
    answer:
      "Most homeowners and businesses reduce monthly electricity bills by 60% to 90%, depending on roof size, sunlight exposure, and daytime energy usage. We calculate a tailored savings estimate during your site assessment.",
  },
  {
    id: "faq-timeline",
    question: "How long does a typical solar panel installation take?",
    answer:
      "A standard residential installation takes 1 to 3 days on-site once approvals are ready. Commercial projects vary by system capacity, and we share a clear milestone schedule before work begins.",
  },
  {
    id: "faq-warranty",
    question: "What warranty comes with your panels and installation?",
    answer:
      "Our Tier-1 solar panels carry a 25-year linear performance warranty, backed by manufacturer inverter warranties and our dedicated workmanship coverage for lasting peace of mind.",
  },
  {
    id: "faq-weather",
    question: "Do solar panels still generate power on cloudy or rainy days?",
    answer:
      "Yes. Solar panels capture diffused sunlight even under cloud cover, continuing to produce power at reduced efficiency. Pairing with battery storage or net metering keeps your supply steady around the clock.",
  },
  {
    id: "faq-maintenance",
    question: "How much maintenance does a solar system require?",
    answer:
      "Solar systems require minimal upkeep—periodic panel cleaning and routine annual inspections help maintain peak output. Our support team also tracks performance and handles servicing whenever needed.",
  },
];

export default function FaqSection() {
  const sectionRef = useRef(null);
  const hasPlayedRef = useRef(false);
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const leftEls = section.querySelectorAll("[data-faq-left]");
      const itemEls = section.querySelectorAll("[data-faq-item]");

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (hasPlayedRef.current) {
          if (leftEls.length) gsap.set(leftEls, { opacity: 1, y: 0, filter: "none" });
          if (itemEls.length) gsap.set(itemEls, { opacity: 1, y: 0 });
          return;
        }

        if (leftEls.length) {
          gsap.set(leftEls, { opacity: 0, y: 24, filter: "blur(6px)" });
        }
        if (itemEls.length) {
          gsap.set(itemEls, { opacity: 0, y: 20 });
        }

        const revealOnce = () => {
          if (hasPlayedRef.current) return;
          hasPlayedRef.current = true;
          const tl = gsap.timeline();
          if (leftEls.length) {
            tl.to(leftEls, {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.1,
              clearProps: "filter,transform",
            });
          }
          if (itemEls.length) {
            tl.to(
              itemEls,
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power3.out",
                stagger: 0.08,
                clearProps: "transform",
              },
              "-=0.45"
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
        if (leftEls.length) gsap.set(leftEls, { opacity: 1, y: 0, filter: "none" });
        if (itemEls.length) gsap.set(itemEls, { opacity: 1, y: 0 });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
        {/* Left column (30%): Heading, sub-heading, and rectangle query box */}
        <div className="flex w-full flex-col gap-6 lg:w-[30%]">
          <div data-faq-left>
            <p className="mb-1.5 font-display text-sm tracking-[0.14em] text-[#B90301] uppercase sm:text-base">
              FAQ
            </p>

            <h2
              id="faq-heading"
              className="text-3xl leading-[1.1] font-bold tracking-tight sm:text-4xl lg:text-[44px]"
            >
              <span className="block text-[#E9BF2C]">Frequently Asked</span>
              <span className="block text-[#B90301]">Questions</span>
            </h2>
          </div>

          <p
            data-faq-left
            className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            Clear answers about solar savings, installation timelines,
            warranties, and long-term care for your home or business.
          </p>

          {/* Still have questions? rectangle box */}
          <div
            data-faq-left
            className="flex w-full flex-col items-start gap-4 border border-stone-200/80 bg-white p-6 shadow-sm shadow-stone-900/5 sm:p-7"
          >
            <h3 className="text-xl leading-snug font-bold tracking-tight text-slate-900">
              Still have questions?
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
              Have something specific in mind? We&apos;re here to help with all
              your solar needs.
            </p>
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-[#B90301] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9c0201] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90301]"
            >
              Drop Queries
            </a>
          </div>
        </div>

        {/* Right column (60%, leaving 10% gap): Smooth CSS grid accordion */}
        <div className="w-full divide-y divide-stone-200/80 overflow-hidden border border-stone-200/80 bg-white shadow-sm shadow-stone-900/5 lg:w-[60%]">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                data-faq-item
                className={`border-l-[3px] transition-colors duration-300 motion-reduce:transition-none ${
                  isOpen
                    ? "border-l-[#B90301] bg-[#FAF7F2]/70"
                    : "border-l-transparent bg-white hover:bg-[#FAF7F2]/50"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#B90301] sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 motion-reduce:transition-none ${
                      isOpen
                        ? "rotate-45 border-[#B90301] bg-[#B90301] text-white"
                        : "border-[#B90301]/30 bg-[#B90301]/[0.06] text-[#B90301]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-3.5 w-3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M8 3.25v9.5" />
                      <path d="M3.25 8h9.5" />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[0.95rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
