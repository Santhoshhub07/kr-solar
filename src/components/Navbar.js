"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "#solutions" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about-us" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? "border-b border-stone-200/80 bg-[#F5F1E9]/92 shadow-sm shadow-stone-900/5 backdrop-blur-md"
        : "border-b border-white/15 bg-transparent"
        }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-12"
      >
        {/* Left: Brand Logo + Wordmark */}
        <Link
          href="/"
          aria-label="KR Solar Home"
          className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9BF2C]"
        >
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full p-1 transition-colors duration-300 ${scrolled ? "bg-transparent" : "bg-white/95 shadow-sm"
              }`}
          >
            <Image
              src="/logo.png"
              alt="KR logo"
              width={40}
              height={40}
              preload
              className="h-full w-full object-contain"
            />
          </span>
          <span
            className={`font-display text-xl leading-none tracking-[0.12em] uppercase transition-colors duration-300 ${scrolled ? "text-slate-950" : "text-white drop-shadow-xs"
              }`}
          >
            KR <span className={scrolled ? "text-[#B90301]" : "text-[#E9BF2C]"}>Solar</span>
          </span>
        </Link>

        {/* Center: Clean Open Navigation Links */}
        <ul className="hidden items-center gap-8 md:flex lg:gap-10">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`group relative py-1 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9BF2C] ${scrolled
                  ? "text-slate-700 hover:text-[#B90301]"
                  : "text-white/90 hover:text-white"
                  }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${scrolled ? "bg-[#B90301]" : "bg-[#E9BF2C]"
                    }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Minimal Action CTA */}
        <div className="hidden md:block">
          <Link
            href="#quote"
            className={`group inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold tracking-[0.08em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BF2C] ${scrolled
              ? "bg-[#B90301] text-white hover:bg-[#9c0201]"
              : "border border-white/40 bg-white/15 text-white backdrop-blur-sm hover:border-[#E9BF2C] hover:bg-[#E9BF2C] hover:text-slate-950"
              }`}
          >
            <span>Get a Quote</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BF2C] md:hidden ${scrolled
            ? "border-stone-300 bg-white text-slate-900"
            : "border-white/30 bg-slate-950/25 text-white backdrop-blur-md hover:bg-slate-950/40"
            }`}
        >
          {menuOpen ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Panel */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="mx-6 mt-2 mb-4 rounded-2xl border border-stone-200/80 bg-[#F5F1E9]/96 p-5 shadow-xl backdrop-blur-lg sm:mx-10 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold tracking-wide text-slate-800 transition-colors hover:bg-white hover:text-[#B90301]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#quote"
            onClick={() => setMenuOpen(false)}
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#B90301] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#9c0201]"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}

