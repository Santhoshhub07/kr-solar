"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const MENU_LINKS = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "#solutions" },
  { label: "Why Us", href: "#why-us" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about-us" },
  { label: "FAQ", href: "#faq" },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#instagram",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#linkedin",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#x",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#facebook",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
      >
        <path d="M12 2a10 10 0 0 0-1.56 19.88v-6.96H7.9v-2.9h2.54V9.8c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v6.96A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative isolate flex w-full items-center justify-center overflow-hidden px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background solar energy photograph */}
      <Image
        src="/Footer/solar-footer.jpg"
        alt="Expansive solar panel array illuminated by golden twilight skies"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-slate-950/70 via-slate-950/45 to-slate-950/50"
      />

      {/* Centered Footer Box split into two equal halves */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 rounded-2xl border border-white/15 bg-[#171212]/90 p-8 text-white shadow-2xl shadow-black/35 backdrop-blur-md sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">
        {/* Left half: Logo, Heading, Subject, Input Field, Social Links */}
        <div className="flex flex-col gap-5">
          <Link
            href="/"
            aria-label="KR Solar Home"
            className="inline-flex w-fit items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9BF2C]"
          >
            <Image
              src="/logo.png"
              alt="KR logo"
              width={44}
              height={44}
              className="h-10 w-10 object-contain brightness-0 invert"
            />
            <span className="font-display text-sm tracking-[0.18em] text-[#E9BF2C] uppercase">
              Clean Solar Energy
            </span>
          </Link>

          <div>
            <h2 className="text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
              Stay Powered With{" "}
              <span className="text-[#E9BF2C]">KR Solar</span>
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-300">
              Get solar insights, installation updates, and clean energy offers
              delivered straight to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Enter your email address"
                className="h-11 w-full flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-stone-400 focus:border-[#E9BF2C] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#B90301] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#9c0201] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BF2C]"
              >
                Subscribe
              </button>
            </div>
            {submitted && (
              <p
                role="status"
                className="mt-2 text-xs font-medium text-[#E9BF2C]"
              >
                Thanks for subscribing! We&apos;ll keep you updated.
              </p>
            )}
          </form>

          {/* Social media icons & links in a row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition-colors hover:border-[#E9BF2C] hover:bg-[#E9BF2C] hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BF2C]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right half: Full-width single-row menus, contact strip, and legal bar */}
        <div className="flex flex-col justify-between gap-8 border-t border-white/10 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <div>
            <p className="mb-4 font-display text-xs tracking-[0.18em] text-[#E9BF2C] uppercase">
              Explore
            </p>
            <nav aria-label="Footer navigation" className="w-full">
              <ul className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-white/10 pb-5 text-sm lg:flex-nowrap">
                {MENU_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="whitespace-nowrap font-medium text-stone-200 transition-colors hover:text-[#E9BF2C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9BF2C]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-stone-400 uppercase">
                Email
              </p>
              <a
                href="mailto:hello@krsolar.in"
                className="mt-1 block text-stone-200 transition-colors hover:text-[#E9BF2C]"
              >
                hello@krsolar.in
              </a>
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-stone-400 uppercase">
                Phone
              </p>
              <a
                href="tel:+919876543210"
                className="mt-1 block text-stone-200 transition-colors hover:text-[#E9BF2C]"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; 2026 KR Solar. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a
                href="#privacy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="transition-colors hover:text-white"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
