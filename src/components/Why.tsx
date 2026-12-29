import { benefits } from "../data";
import { Eyebrow, delay } from "./ui";

export function Why() {
  return (
    <section id="why" className="section relative isolate overflow-hidden bg-coal">
      <div className="ember-glow -right-[20%] -top-[10%] -z-10 h-[70vh] w-[60vw]" aria-hidden="true" />
      <div className="wrap">
        <div data-reveal>
          <Eyebrow n="03">Почему мы</Eyebrow>
          <h2 className="display t-xl mt-7">
            Четыре причины <span className="fire">зайти</span>
          </h2>
        </div>

        <ol className="mt-14 border-t border-line-strong lg:mt-20">
          {benefits.map((b, i) => (
            <li key={b.title} data-reveal style={delay(i * 70)}>
              <div className="group grid gap-x-8 gap-y-3 border-b border-line-strong py-8 lg:grid-cols-12 lg:items-center lg:py-10">
                <span className="display fire text-[3rem] lg:col-span-2 lg:text-[4.5rem]">0{i + 1}</span>
                <h3 className="display t-md transition-[color,transform] duration-500 ease-out group-hover:text-accent lg:col-span-6 lg:group-hover:translate-x-2">
                  {b.title}
                </h3>
                <p className="max-w-[26rem] text-[1.0625rem] font-medium leading-relaxed text-ash lg:col-span-4 lg:col-start-9">
                  {b.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
