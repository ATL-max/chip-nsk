import { useCallback, useEffect, useRef, useState } from "react";
import { REVIEWS } from "../data";
import { SectionHeading } from "./Ticker";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";
import { IconChevronLeft, IconChevronRight, IconCpu, IconStar } from "./Icons";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

export function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = REVIEWS.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 7500);
    return () => window.clearInterval(id);
  }, [paused, count]);

  return (
    <section id="reviews" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute right-[-10%] top-1/3 h-[28rem] w-[28rem] rounded-full bg-accent-700/14 blur-[140px]" aria-hidden="true" />

      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Отзывы"
            title={
              <>
                Клиенты говорят <span className="text-gradient">лучше любых обещаний</span>
              </>
            }
            description="Истории автомобилей, которые прошли через наш бокс. Отзывы составлены на основе реальных обращений, некоторые имена изменены по просьбе клиентов."
          />

          <Reveal delay={150} className="shrink-0">
            <div className="flex items-center gap-6">
              <div className="text-left lg:text-right">
                <div className="flex gap-1 text-accent-400 lg:justify-end">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <IconStar key={i} className="h-[18px] w-[18px]" />
                  ))}
                </div>
                <p className="mt-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  5.0 из 5 · {count} отзывов
                </p>
              </div>
              <div className="hidden gap-2.5 sm:flex">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Предыдущий отзыв"
                  className="grid h-12 w-12 place-items-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 hover:border-accent-500/55 hover:bg-accent-500/15 hover:text-electric-300 active:scale-95"
                >
                  <IconChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Следующий отзыв"
                  className="grid h-12 w-12 place-items-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 hover:border-accent-500/55 hover:bg-accent-500/15 hover:text-electric-300 active:scale-95"
                >
                  <IconChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-7 lg:mt-8">
          <div
            role="region"
            aria-roledescription="карусель отзывов"
            aria-label="Отзывы клиентов"
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(delta) > 55) go(index + (delta < 0 ? 1 : -1));
              touchX.current = null;
            }}
          >
            <div className="overflow-hidden rounded-[1.75rem]">
              <div
                className="flex transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {REVIEWS.map((review) => (
                  <figure key={review.name} className="w-full shrink-0">
                    <div className="card-base relative grid gap-8 overflow-hidden p-6 sm:p-9 lg:grid-cols-12 lg:gap-8 lg:p-10">
                      <span
                        className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[190px] font-bold leading-none text-accent-500/[0.07]"
                        aria-hidden="true"
                      >
                        &rdquo;
                      </span>

                      <div className="relative lg:col-span-8">
                        <div className="flex gap-1 text-accent-400">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <IconStar key={i} className="h-5 w-5" />
                          ))}
                        </div>
                        <blockquote className="mt-6 text-[16.5px] font-medium leading-[1.78] text-slate-200 sm:text-[17.5px]">
                          {review.text}
                        </blockquote>
                        <span className="mt-7 inline-flex max-w-full items-center gap-2.5 rounded-xl border border-accent-500/25 bg-accent-500/[0.08] px-4 py-2.5 text-[12.5px] font-bold text-accent-200">
                          <IconCpu className="h-4 w-4 shrink-0 text-electric-400" />
                          {review.service}
                        </span>
                      </div>

                      <figcaption className="relative flex flex-row items-center gap-5 border-t border-white/[0.08] pt-8 lg:col-span-4 lg:flex-col lg:items-start lg:justify-center lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-accent-400 to-accent-700 font-display text-[19px] font-bold text-white shadow-glow">
                          {initials(review.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[17px] font-bold text-white">{review.name}</p>
                          <p className="mt-1 text-[13px] font-bold leading-snug text-accent-300">{review.car}</p>
                          <p className="mt-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {review.date}
                          </p>
                        </div>
                      </figcaption>
                    </div>
                  </figure>
                ))}
              </div>
            </div>

            {/* Mobile arrows */}
            <div className="mt-6 flex items-center justify-between sm:hidden">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Предыдущий отзыв"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.04] text-white active:scale-95"
              >
                <IconChevronLeft className="h-5 w-5" />
              </button>
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-slate-500">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Следующий отзыв"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.04] text-white active:scale-95"
              >
                <IconChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Dots */}
        <div className="mt-8 hidden items-center justify-center gap-2.5 sm:flex">
          {REVIEWS.map((review, i) => (
            <button
              key={review.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Перейти к отзыву ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "h-2 rounded-full transition-all duration-500",
                i === index
                  ? "w-9 bg-gradient-to-r from-accent-500 to-electric-400 shadow-[0_0_12px_rgba(224,31,61,0.7)]"
                  : "w-2 bg-white/15 hover:bg-white/35",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
