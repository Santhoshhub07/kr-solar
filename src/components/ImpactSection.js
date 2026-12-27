import Image from "next/image";

const STATS = [
  {
    id: "installations",
    value: "500+",
    label: "Installations Completed",
  },
  {
    id: "capacity",
    value: "12 MW",
    label: "Clean Capacity Delivered",
  },
  {
    id: "warranty",
    value: "25 Yrs",
    label: "Performance Warranty",
  },
  {
    id: "satisfaction",
    value: "98%",
    label: "Client Satisfaction",
  },
];

export default function ImpactSection() {
  return (
    <section
      id="projects"
      aria-labelledby="impact-heading"
      className="w-full bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* 15% horizontal space on both left and right sides on desktop */}
      <div className="w-full px-6 sm:px-10 lg:px-[10%]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          {/* Left half: Heading + 2x2 grid of 4 boxes */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="mb-3 font-display text-base tracking-[0.14em] text-amber-500 uppercase">
                Our Impact
              </p>
              <h2
                id="impact-heading"
                className="text-3xl leading-[1.15] font-bold tracking-tight text-balance text-slate-900 sm:text-4xl lg:text-[2.5rem]"
              >
                Built for Real-World Solar Performance
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6"
                >
                  <span className="font-display text-4xl leading-none tracking-wide text-slate-900 sm:text-5xl">
                    {stat.value}
                  </span>
                  <p className="mt-4 text-sm leading-snug font-medium text-slate-600 sm:text-[0.95rem]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right half: 2x2 bento grid with 3 image divs */}
          <div className="grid min-h-[360px] grid-cols-2 grid-rows-2 gap-4 sm:min-h-[420px] lg:h-full">
            {/* Div 1: Column 1, spans both rows */}
            <div className="relative col-start-1 row-span-2 row-start-1 overflow-hidden rounded-xl bg-slate-100">
              <Image
                src="/Solutions/solar-detail.png"
                alt="Angled rooftop solar panel array under a clear blue sky"
                fill
                sizes="(max-width: 1023px) 50vw, 18vw"
                className="object-cover"
              />
            </div>

            {/* Div 2: Column 2, Row 1 */}
            <div className="relative col-start-2 row-start-1 overflow-hidden rounded-xl bg-slate-100">
              <Image
                src="/Solutions/commercial-solar.jpg"
                alt="Rows of commercial solar panels installed on a flat rooftop"
                fill
                sizes="(max-width: 1023px) 50vw, 18vw"
                className="object-cover"
              />
            </div>

            {/* Div 3: Column 2, Row 2 */}
            <div className="relative col-start-2 row-start-2 overflow-hidden rounded-xl bg-slate-100">
              <Image
                src="/Solutions/array-closeup.jpg"
                alt="Close-up architectural view of ballasted solar mounting racks"
                fill
                sizes="(max-width: 1023px) 50vw, 18vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
