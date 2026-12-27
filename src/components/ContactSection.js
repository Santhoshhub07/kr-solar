"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROJECT_TYPES = [
  "Residential",
  "Commercial",
  "Industrial",
  "Battery Storage",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  projectType: "Residential",
  message: "",
};

export default function ContactSection() {
  const sectionRef = useRef(null);
  const hasPlayedRef = useRef(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const headerEl = section.querySelector("[data-contact-header]");
      const fieldEls = section.querySelectorAll("[data-contact-field]");

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (hasPlayedRef.current) {
          if (headerEl) gsap.set(headerEl, { opacity: 1, y: 0, filter: "none" });
          if (fieldEls.length) gsap.set(fieldEls, { opacity: 1, y: 0 });
          return;
        }

        if (headerEl) {
          gsap.set(headerEl, { opacity: 0, y: 26, filter: "blur(8px)" });
        }
        if (fieldEls.length) {
          gsap.set(fieldEls, { opacity: 0, y: 22 });
        }

        const revealOnce = () => {
          if (hasPlayedRef.current) return;
          hasPlayedRef.current = true;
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
          if (fieldEls.length) {
            tl.to(
              fieldEls,
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power3.out",
                stagger: 0.08,
                clearProps: "transform",
              },
              "-=0.35"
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
        if (headerEl) gsap.set(headerEl, { opacity: 1, y: 0, filter: "none" });
        if (fieldEls.length) gsap.set(fieldEls, { opacity: 1, y: 0 });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSelectType = (type) => {
    setFormData((prev) => ({ ...prev, projectType: type }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      ref={sectionRef}
      id="quote"
      aria-labelledby="contact-heading"
      className="w-full px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Open Editorial Header (no enclosing box) */}
        <div
          data-contact-header
          className="flex flex-col justify-between gap-6 border-b border-stone-300/80 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-1.5 font-display text-sm tracking-[0.14em] text-[#B90301] uppercase sm:text-base">
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[3.5rem]"
            >
              <span className="block text-[#E9BF2C]">Start Your</span>
              <span className="block text-[#B90301]">Solar Project</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Share a few quick details about your roof and energy goals. Our
            solar engineers will follow up with a clear, tailored estimate.
          </p>
        </div>

        {/* Box-free underline ledger form directly on #F5F1E9 */}
        <form onSubmit={handleSubmit} className="mt-12 flex flex-col gap-10">
          {/* Row 1: Name & Phone */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            <div data-contact-field className="flex flex-col">
              <label
                htmlFor="contact-name"
                className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase"
              >
                <span className="font-display text-base text-[#B90301]">01</span>
                <span>Full Name</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="mt-2 w-full border-0 border-b border-stone-400/70 bg-transparent px-0 py-3 text-lg text-slate-900 placeholder:text-stone-400 transition-colors focus:border-[#B90301] focus:outline-none sm:text-xl"
              />
            </div>

            <div data-contact-field className="flex flex-col">
              <label
                htmlFor="contact-phone"
                className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase"
              >
                <span className="font-display text-base text-[#B90301]">02</span>
                <span>Phone Number</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="mt-2 w-full border-0 border-b border-stone-400/70 bg-transparent px-0 py-3 text-lg text-slate-900 placeholder:text-stone-400 transition-colors focus:border-[#B90301] focus:outline-none sm:text-xl"
              />
            </div>
          </div>

          {/* Row 2: Email & Inline Underline Project Type Selector */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            <div data-contact-field className="flex flex-col">
              <label
                htmlFor="contact-email"
                className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase"
              >
                <span className="font-display text-base text-[#B90301]">03</span>
                <span>Email Address</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="mt-2 w-full border-0 border-b border-stone-400/70 bg-transparent px-0 py-3 text-lg text-slate-900 placeholder:text-stone-400 transition-colors focus:border-[#B90301] focus:outline-none sm:text-xl"
              />
            </div>

            <fieldset data-contact-field className="flex flex-col">
              <legend className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase">
                <span className="font-display text-base text-[#B90301]">04</span>
                <span>Project Type</span>
              </legend>
              <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-stone-400/70 py-3">
                {PROJECT_TYPES.map((type) => {
                  const isSelected = formData.projectType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectType(type)}
                      className={`relative cursor-pointer pb-1 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B90301] sm:text-lg ${
                        isSelected
                          ? "text-[#B90301] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#B90301]"
                          : "text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Row 3: Message */}
          <div data-contact-field className="flex flex-col">
            <label
              htmlFor="contact-message"
              className="flex items-baseline gap-3 text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase"
            >
              <span className="font-display text-base text-[#B90301]">05</span>
              <span>Tell Us About Your Project</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={2}
              value={formData.message}
              onChange={handleChange}
              placeholder="Location, approximate roof area, monthly electricity bill, or preferred callback time..."
              className="mt-2 w-full resize-none border-0 border-b border-stone-400/70 bg-transparent px-0 py-3 text-lg text-slate-900 placeholder:text-stone-400 transition-colors focus:border-[#B90301] focus:outline-none sm:text-xl"
            />
          </div>

          {/* Bottom Action Row */}
          <div
            data-contact-field
            className="flex flex-col gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm text-slate-600">
              Prefer speaking directly?{" "}
              <a
                href="tel:+919876543210"
                className="font-semibold text-slate-900 underline decoration-[#E9BF2C] decoration-2 underline-offset-4 transition-colors hover:text-[#B90301]"
              >
                +91 98765 43210
              </a>{" "}
              &middot;{" "}
              <a
                href="mailto:hello@krsolar.in"
                className="font-semibold text-slate-900 underline decoration-[#E9BF2C] decoration-2 underline-offset-4 transition-colors hover:text-[#B90301]"
              >
                hello@krsolar.in
              </a>
            </p>

            <button
              type="submit"
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 self-start rounded-full bg-[#B90301] px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#9c0201] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90301] sm:self-auto sm:text-base"
            >
              <span>Request Free Quote</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>

          {submitted && (
            <p
              role="status"
              className="border-l-2 border-[#B90301] pl-4 text-sm font-medium text-slate-900"
            >
              Thank you! Our solar team received your inquiry and will reach out
              shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
