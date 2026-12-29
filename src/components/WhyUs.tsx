import { ADVANTAGES, type Advantage } from "../data";
import { SectionHeading } from "./Ticker";
import { Reveal } from "./Reveal";
import { IconAward, IconShieldCheck, IconSliders, IconTarget } from "./Icons";

function AdvantageIcon({ name, className }: { name: Advantage["icon"]; className?: string }) {
  if (name === "award") return <IconAward className={className} />;
  if (name === "sliders") return <IconSliders className={className} />;
  if (name === "shield") return <IconShieldCheck className={className} />;
  return <IconTarget className={className} />;
}

export function WhyUs() {
  return (
    <section id="why" className="section relative">
      <div className="pointer-events-none absolute -left-24 bottom-24 h-96 w-96 rounded-full bg-electric-500/[0.07] blur-[130px]" aria-hidden="true" />

      <div className="container-x relative">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Почему выбирают нас"
              title={
                <>
                  Надёжность, подтверждённая <span className="text-gradient">гарантией и тест-драйвом</span>
                </>
              }
              description="Мы отвечаем за каждую прошивку и доводим каждую машину до результата. Вот четыре принципа, по которым работаем уже больше десяти лет."
            />
            <Reveal delay={220}>
              <div className="glass mt-7 flex items-center gap-5 rounded-2xl p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-electric-400/30 bg-electric-400/10 text-electric-300">
                  <IconShieldCheck className="h-8 w-8" />
                </span>
                <div>
                  <p className="text-[16px] font-bold text-white">Что-то не понравилось после работ?</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-slate-400">
                    В течение двух недель тест-драйва корректируем калибровку или возвращаем исходную прошивку —
                    бесплатно.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {ADVANTAGES.map((advantage, i) => (
              <Reveal key={advantage.index} delay={i * 110} className="h-full">
                <article className="card-base card-hover group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid h-13 w-13 place-items-center rounded-2xl border border-accent-500/30 bg-gradient-to-b from-accent-500/22 to-accent-700/[0.08] p-3 text-accent-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-500 group-hover:scale-105 group-hover:text-electric-300">
                      <AdvantageIcon name={advantage.icon} className="h-7 w-7" />
                    </span>
                    <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-slate-600 transition-colors duration-300 group-hover:text-accent-500">
                      {advantage.index} / 04
                    </span>
                  </div>
                  <h3 className="mt-6 text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-white">
                    {advantage.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-400">{advantage.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
