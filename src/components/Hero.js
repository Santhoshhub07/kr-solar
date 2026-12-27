import Image from "next/image";

const HERO_METRICS = [
  { value: "500+", label: "Installations" },
  { value: "12 MW", label: "Clean Capacity" },
  { value: "25 Yrs", label: "Panel Warranty" },
];

export default function Hero() {
  return (
    <section
      aria-label="Hero"
      className="sticky top-0 z-0 isolate flex min-h-svh w-full overflow-hidden"
    >
      <Image
        src="/Hero/solar-pannel-123.png"
        alt="Rooftop solar panel array under a clear blue sky at sunset"
        fill
        sizes="100vw"
        preload
        fetchPriority="high"
        className="-z-20 object-cover object-[72%_bottom] md:object-center"
      />

      {/* Focused bottom & top scrims preserve the radiant blue sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[58%] bg-linear-to-t from-slate-950/80 via-slate-950/38 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-slate-950/40 to-transparent"
      />

      <div className="mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-end px-6 pt-28 pb-8 sm:px-10 sm:pb-10 lg:px-12 lg:pb-12">
        {/* Main bottom split */}
        <div className="flex w-full flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-14">
          {/* Left: Main Heading */}
          <div className="w-full lg:w-[54%]">
            <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance text-white drop-shadow-sm sm:text-5xl lg:text-[3.4rem] xl:text-[3.85rem]">
              <span className="whitespace-nowrap">
                P
                <span className="sr-only">o</span>
                <Image
                  src="/Hero/lightning.png"
                  alt=""
                  aria-hidden="true"
                  width={64}
                  height={64}
                  preload
                  className="mx-[0.02em] inline-block h-[0.72em] w-[0.72em] translate-y-[0.06em] object-contain align-baseline"
                />
                wer
              </span>{" "}
              Your Future With Clean{" "}
              <span className="whitespace-nowrap">
                S
                <span className="sr-only">o</span>
                <Image
                  src="/Hero/sun.png"
                  alt=""
                  aria-hidden="true"
                  width={64}
                  height={64}
                  preload
                  className="mx-[-0.03em] inline-block h-[0.92em] w-[0.92em] translate-y-[0.14em] object-contain align-baseline"
                />
                lar
              </span>{" "}
              Energy
            </h1>
          </div>

          {/* Right: Sub-heading + Dual CTAs */}
          <div className="flex w-full flex-col items-stretch lg:w-[42%]">
            <p className="text-sm leading-relaxed text-slate-100/95 sm:text-base lg:text-[1.05rem]">
              High-efficiency solar systems engineered for homes and businesses
              ready to harness clean energy and lower power costs.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:flex-nowrap">
              <a
                href="#quote"
                className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#E9BF2C] px-6 text-sm font-semibold text-slate-950 shadow-lg shadow-black/20 transition-colors hover:bg-[#f2cc40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BF2C] sm:h-13 sm:text-[0.95rem]"
              >
                Get Free Quote
              </a>
              <a
                href="#solutions"
                className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-13 sm:text-[0.95rem]"
              >
                <span>Discover more</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Minimal trust strip + scroll cue */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-5">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 sm:gap-x-12">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="flex items-baseline gap-2">
                <span className="font-display text-2xl leading-none tracking-wide text-[#E9BF2C] sm:text-[1.7rem]">
                  {metric.value}
                </span>
                <span className="text-xs font-medium tracking-[0.08em] text-white/80 uppercase">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#solutions"
            className="hidden items-center gap-2 text-xs font-medium tracking-[0.16em] text-white/80 uppercase transition-colors hover:text-[#E9BF2C] sm:inline-flex"
          >
            <span>Scroll</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-3.5 w-3.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
