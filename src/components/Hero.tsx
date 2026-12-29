import heroCar from "../assets/hero-car.jpg";
import { CONTACTS, HERO_STATS } from "../data";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";
import {
  IconArrowRight,
  IconCpu,
  IconFuel,
  IconGauge,
  IconLeaf,
  IconPhone,
  IconShieldCheck,
  IconStar,
} from "./Icons";

function TelemetryCard() {
  const rows = [
    { label: "Прирост мощности", value: "до +30%", width: "92%", tone: "from-accent-500 to-electric-400" },
    { label: "Крутящий момент", value: "до +25%", width: "82%", tone: "from-accent-600 to-accent-400" },
    { label: "Расход на трассе", value: "до −10%", width: "68%", tone: "from-electric-500 to-electric-300" },
  ];
  return (
    <div className="modal-in relative mx-auto w-full max-w-sm xl:max-w-none" style={{ animationDelay: "350ms" }}>
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent-600/20 blur-3xl" />
      <div className="glass ticks relative overflow-hidden rounded-3xl p-5 shadow-glow">
        <div className="pointer-events-none absolute inset-x-0 h-px animate-scan bg-gradient-to-r from-transparent via-electric-400/70 to-transparent" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent-500/35 bg-accent-500/15 text-accent-300">
              <IconCpu className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="font-mono text-[12px] font-bold tracking-[0.18em] text-white">ECU · STAGE 1</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                calibrated in-house
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-electric-400/30 bg-electric-400/10 px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-electric-300">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400 animate-pulse-dot" />
            Live
          </span>
        </div>

        <div className="my-5 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />

        <div className="space-y-5">
          {rows.map((row, i) => (
            <div key={row.label}>
              <div className="mb-2 flex items-center justify-between text-[13px]">
                <span className="font-semibold text-slate-300">{row.label}</span>
                <span className="font-mono text-[12.5px] font-bold text-white">{row.value}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className={`animate-bar h-full rounded-full bg-gradient-to-r ${row.tone} shadow-[0_0_14px_rgba(255,106,61,0.45)]`}
                  style={{ width: row.width, animationDelay: `${700 + i * 220}ms` }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 border-t border-white/[0.07] pt-4 text-[11px] leading-relaxed text-slate-500">
          Демонстрация возможностей калибровки. Фактический результат зависит от двигателя, состояния и типа работ.
        </p>
      </div>
    </div>
  );
}

const SUBTITLE_ITEMS = [
  { icon: IconGauge, text: "Увеличиваем мощность" },
  { icon: IconFuel, text: "Снижаем расход топлива" },
  { icon: IconLeaf, text: "Отключаем экологические системы" },
];

export function Hero({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* ---------- Background ---------- */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={heroCar}
          alt="Чёрный автомобиль в высокотехнологичном боксе чип-тюнинга «Чип-НСК» в Новосибирске"
          className="h-full w-full object-cover object-[66%_center]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-ink-950/58" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/85" />
        <div className="absolute inset-0 bg-grid opacity-40 mask-fade-y" />
        <div className="absolute -left-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-accent-600/22 blur-[140px]" />
        <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-electric-500/12 blur-[150px]" />
      </div>

      {/* ---------- Content ---------- */}
      <div className="container-x relative z-10 w-full pb-14 pt-[6.4rem] sm:pt-[7rem] lg:pb-16">
        <div className="grid items-center gap-8 xl:grid-cols-12 xl:gap-9">
          <div className="xl:col-span-8">
            <Reveal>
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-accent-500/30 bg-accent-500/[0.09] py-1.5 pl-2.5 pr-4 shadow-[0_0_30px_-8px_rgba(224,31,61,0.6)]">
                <span className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-500/25">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-400 animate-pulse-dot" />
                </span>
                <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-200 sm:text-[11px] sm:tracking-[0.24em]">
                  Чип-тюнинг в Новосибирске · опыт 10+ лет
                </span>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <h1 className="mt-4 font-display text-balance text-[clamp(1.9rem,4.3vw,3.4rem)] font-bold uppercase leading-[1.06] tracking-[0.012em] text-white">
                Чип-тюнинг{" "}
                <span className="text-gradient">легковых и грузовых</span>{" "}
                автомобилей
              </h1>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-5 flex max-w-2xl flex-wrap items-center gap-x-3 gap-y-2.5">
                {SUBTITLE_ITEMS.map((item, i) => (
                  <span key={item.text} className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 text-[14px] font-bold tracking-[-0.01em] text-slate-100 sm:text-[15.5px]">
                      <item.icon className="h-[17px] w-[17px] text-electric-400" />
                      {item.text}
                    </span>
                    {i < SUBTITLE_ITEMS.length - 1 && (
                      <span className="hidden text-accent-500 sm:inline" aria-hidden="true">
                        •
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={330}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={onOrder} className="btn btn-primary px-6 py-3.5 text-[15px]">
                  Заказать услугу
                  <IconArrowRight className="h-[18px] w-[18px]" />
                </button>
                <a href={CONTACTS.phoneHref} className="btn btn-ghost px-6 py-3.5 text-[15px]">
                  <IconPhone className="h-[18px] w-[18px] text-electric-400" />
                  <span className="font-mono font-bold tracking-wide">{CONTACTS.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={440}>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-semibold text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <span className="flex text-accent-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStar key={i} className="h-4 w-4" />
                    ))}
                  </span>
                  Клиенты оценивают работу на 5.0
                </span>
                <span className="hidden h-4 w-px bg-white/12 sm:block" />
                <span className="inline-flex items-center gap-2">
                  <IconShieldCheck className="h-[18px] w-[18px] text-accent-400" />
                  Гарантия и тест-драйв 2 недели
                </span>
              </div>
            </Reveal>
          </div>

          {/* Telemetry */}
          <div className="hidden xl:col-span-4 xl:block">
            <TelemetryCard />
          </div>
        </div>

        {/* Stats */}
        <Reveal delay={200}>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-7 md:grid-cols-4 lg:mt-7">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="relative">
                <dd className="font-display text-[clamp(1.45rem,2.1vw,1.95rem)] font-bold leading-none text-white">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-2 block max-w-[26ch] text-[11.5px] font-medium leading-snug text-slate-500">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Прокрутить к разделу «О компании»"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-slate-500 transition-colors hover:text-accent-300 md:flex"
      >
        <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <span className="h-2 w-1 rounded-full bg-electric-400" style={{ animation: "float-y 1.8s ease-in-out infinite" }} />
        </span>
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.34em]">Scroll</span>
      </a>
    </section>
  );
}
