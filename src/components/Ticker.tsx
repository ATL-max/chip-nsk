import type { ReactNode } from "react";
import { BRAND_MARQUEE, TERM_MARQUEE } from "../data";
import { IconCpu } from "./Icons";
import { Reveal } from "./Reveal";

export function TermTicker() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {TERM_MARQUEE.map((term) => (
        <span key={term} className="group flex items-center">
          <span className="flex items-center gap-3.5 px-7 font-mono text-[12.5px] font-bold uppercase tracking-[0.28em] text-slate-400 transition-colors duration-300 hover:text-white sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rotate-45 bg-accent-500/80 shadow-[0_0_10px_rgba(224,31,61,0.9)] transition-transform duration-300 group-hover:rotate-[135deg]" />
            {term}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative border-y border-white/[0.07] bg-ink-900/70 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent sm:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent sm:w-40" />
      <div className="marquee-pause overflow-hidden">
        <div className="anim-marquee flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}

export function BrandTicker() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {BRAND_MARQUEE.map((brand) => (
        <span key={brand} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-[19px] font-bold tracking-[-0.01em] text-slate-600 transition-colors duration-300 hover:text-accent-300 sm:px-8 sm:text-[22px]">
            {brand}
          </span>
          <span className="h-1 w-1 rounded-full bg-accent-500/50" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-900 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-900 to-transparent sm:w-32" />
      <div className="marquee-pause overflow-hidden">
        <div className="anim-marquee-reverse flex w-max [animation-duration:48s]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  icon = true,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
  icon?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal className={center ? "flex justify-center" : undefined}>
        <span className={`eyebrow ${center ? "eyebrow--center justify-center" : ""}`}>
          {icon && <IconCpu className="h-3.5 w-3.5" />}
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="h2 mt-3.5">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={170}>
          <p className={`lead mt-3.5 ${center ? "mx-auto" : ""}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
