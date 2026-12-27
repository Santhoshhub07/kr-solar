import Image from "next/image";
import ScrollRevealParagraph from "@/components/ScrollRevealParagraph";
import ScrollRevealBox from "@/components/ScrollRevealBox";

const INTRO_TEXT =
  "Every roof, business, and energy profile is different. We design and install complete solar systems that pair high-efficiency hardware with thoughtful architecture—turning everyday sunlight into clean, reliable power built to perform for decades.";

const SOLUTIONS = [
  {
    id: "residential-solar",
    side: "right",
    index: "01",
    title: "Residential Solar Systems",
    description:
      "Tailored rooftop arrays engineered for clean architectural integration and dependable daily savings for modern homes.",
    imageSrc: "/Solutions/solar-detail.png",
    imageAlt:
      "Angled rooftop solar panel array mounted on a clean concrete terrace under a bright blue sky",
    wrapperClassName: "md:flex md:justify-end md:pr-[4%] lg:pr-[6%]",
    cardClassName: "w-full md:w-[39cqi] lg:w-[33cqi]",
  },
  {
    id: "commercial-solar",
    side: "left",
    index: "02",
    title: "Commercial Solar Arrays",
    description:
      "High-output flat-roof installations designed to cut peak operating costs and deliver measurable long-term returns for growing businesses.",
    imageSrc: "/performance/Golden Hour Rooftop Solar Array.png",
    imageAlt:
      "Symmetrical rows of high-efficiency solar panels on a clean flat commercial building rooftop in golden afternoon light",
    wrapperClassName:
      "mt-14 md:flex md:justify-start md:-mt-[calc(23cqi+6.2rem)] lg:-mt-[calc(20cqi+6.5rem)]",
    cardClassName: "w-full md:w-[39cqi] lg:w-[33cqi]",
  },
  {
    id: "battery-storage",
    side: "right",
    index: "03",
    title: "Precision Mounting & Storage",
    description:
      "Engineered racking and smart storage integration that maximize output, protect your roof, and keep power steady around the clock.",
    imageSrc: "/performance/Rooftop Solar Power at Sunrise.png",
    imageAlt:
      "Close-up architectural view of ballasted solar panel mounting racks on a gravel and concrete rooftop",
    wrapperClassName:
      "mt-14 md:flex md:justify-end md:pr-[10%] md:-mt-[calc(11.7cqi+3.1rem)] lg:pr-[22%] lg:-mt-[calc(9.9cqi+3.1rem)]",
    cardClassName: "w-full md:w-[39cqi] lg:w-[33cqi]",
  },
];

function SolutionCard({ item }) {
  const isLeft = item.side === "left";

  const imageBlock = (
    <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 39vw, 400px"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );

  const textBlock = (
    <div className={isLeft ? "mb-5" : "mt-5"}>
      <div className="mb-2 flex items-center gap-3">
        <span className="font-display text-lg tracking-wider text-amber-500">
          {item.index}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-slate-300" />
      </div>
      <h3 className="text-lg leading-snug font-bold tracking-tight text-slate-900 sm:text-xl">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
        {item.description}
      </p>
    </div>
  );

  return (
    <div className={item.wrapperClassName}>
      <ScrollRevealBox className={`group flex flex-col ${item.cardClassName}`}>
        {isLeft ? (
          <>
            {textBlock}
            {imageBlock}
          </>
        ) : (
          <>
            {imageBlock}
            {textBlock}
          </>
        )}
      </ScrollRevealBox>
    </div>
  );
}

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative z-10 w-full rounded-t-[28px] bg-[linear-gradient(180deg,#FFFFFF_0%,#FAF6EE_100%)] py-20 shadow-[0_-24px_40px_-16px_rgba(15,23,42,0.22)] sm:rounded-t-[36px] sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Left-aligned intro paragraph */}
        <div className="w-full lg:w-[58%]">
          <p className="mb-4 font-display text-base tracking-[0.14em] text-amber-500 uppercase">
            Built for lasting performance
          </p>
          <h2 id="solutions-heading" className="sr-only">
            Solar Solutions
          </h2>
          <ScrollRevealParagraph
            text={INTRO_TEXT}
            className="text-xl leading-[1.55] font-normal sm:text-2xl lg:text-[1.75rem] xl:text-[1.95rem]"
          />
        </div>

        {/* Zig-zag staggered editorial showcase */}
        <div className="@container mt-14 sm:mt-16 lg:mt-20">
          {SOLUTIONS.map((item) => (
            <SolutionCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
