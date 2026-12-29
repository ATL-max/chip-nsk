import { reviews } from "../data";
import { Eyebrow, delay } from "./ui";

export function Reviews() {
  return (
    <section id="reviews" className="section">
      <div className="wrap">
        <div data-reveal>
          <Eyebrow n="04">Отзывы</Eyebrow>
          <h2 className="display t-xl mt-7">Говорят гости</h2>
        </div>

        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-12">
          {reviews.map((r, i) => (
            <li key={r.name} data-reveal style={delay(i * 120)}>
              <figure className="flex h-full flex-col rounded-3xl bg-graphite p-7 ring-1 ring-white/[0.06] lg:p-9">
                <span className="flex items-center justify-between" aria-hidden="true">
                  <span className="display fire block h-12 text-[6rem] !leading-none">“</span>
                  <span className="text-lg tracking-[0.2em] text-accent">★★★★★</span>
                </span>
                <blockquote className="mt-5 text-[1.1875rem] font-semibold leading-[1.5] text-bone lg:text-[1.25rem]">
                  {r.text}
                </blockquote>
                <figcaption className="mt-auto flex items-baseline gap-3 pt-8">
                  <span className="display text-[1.375rem]">{r.name}</span>
                  <span className="label text-ash">{r.meta}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
