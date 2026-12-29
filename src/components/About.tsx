import workshop from "../assets/workshop.jpg";
import { ABOUT_POINTS, CONTACTS } from "../data";
import { BrandTicker, SectionHeading } from "./Ticker";
import { Reveal } from "./Reveal";
import { IconArrowRight, IconCheck, IconDiagnostic } from "./Icons";

export function About({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="about" className="section overflow-hidden">
      <div className="pointer-events-none absolute left-[-15%] top-24 h-96 w-96 rounded-full bg-accent-700/14 blur-[130px]" aria-hidden="true" />

      <div className="container-x relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-5 -z-10 rounded-[2.4rem] bg-gradient-to-tr from-accent-600/25 via-accent-500/5 to-electric-500/12 blur-2xl" />
              <div className="ticks relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-card">
                <img
                  src={workshop}
                  alt="Специалист «Чип-НСК» подключает ноутбук к диагностическому разъёму автомобиля в боксе"
                  className="aspect-square w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/5 to-transparent" />
                <div className="glass absolute inset-x-4 bottom-4 flex items-center gap-3.5 rounded-2xl p-4 sm:inset-x-5 sm:bottom-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-500/18 text-electric-400 ring-1 ring-accent-500/30">
                    <IconDiagnostic className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-white">Диагностика дилерского уровня</p>
                    <p className="mt-0.5 text-[12px] leading-snug text-slate-400">
                      Читаем живые параметры и находим причину, а не просто сбрасываем ошибки
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="animate-float absolute -right-2 -top-7 rounded-2xl border border-accent-500/30 bg-ink-900/92 px-5 py-3.5 shadow-glow backdrop-blur-xl sm:-right-7">
                <p className="text-gradient font-display text-[32px] font-bold leading-none">10+</p>
                <p className="mt-2 max-w-[128px] text-[11px] font-semibold leading-snug text-slate-400">
                  лет опыта в чип-тюнинге и автоэлектрике
                </p>
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="О компании"
              title={
                <>
                  Команда инженеров, для которых результат — <span className="text-gradient">это репутация</span>
                </>
              }
            />
            <Reveal delay={220}>
              <p className="lead mt-6">
                «Чип-НСК» — команда специалистов по диагностике и программированию автомобилей с опытом более
                десяти лет. Отключаем любые экологические системы на любых марках авто, переводим на Евро-2 /
                Евро-3, уменьшаем расход топлива и увеличиваем мощность без роста расхода.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-4">
              {ABOUT_POINTS.map((point, i) => (
                <Reveal as="li" delay={260 + i * 80} key={point} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-accent-500/15 text-accent-300 ring-1 ring-accent-500/30">
                    <IconCheck className="h-3.5 w-3.5" strokeWidth={2.8} />
                  </span>
                  <span className="text-[15px] font-medium leading-relaxed text-slate-300">{point}</span>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={620}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button type="button" onClick={onOrder} className="btn btn-primary">
                  Получить консультацию
                  <IconArrowRight className="h-[18px] w-[18px]" />
                </button>
                <a href={CONTACTS.phoneHref} className="btn btn-ghost">
                  {CONTACTS.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Brands */}
        <Reveal className="mt-7 lg:mt-8">
          <p className="text-center font-mono text-[10.5px] font-semibold uppercase tracking-[0.32em] text-slate-500 sm:text-[11px]">
            Работаем с легковой, коммерческой, спец- и сельхозтехникой любых производителей
          </p>
          <div className="mt-8">
            <BrandTicker />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
