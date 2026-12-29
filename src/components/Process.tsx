import truck from "../assets/truck.jpg";
import { CONTACTS, STEPS, type Step } from "../data";
import { SectionHeading } from "./Ticker";
import { Reveal } from "./Reveal";
import { IconArrowRight, IconFlag, IconPhone, IconTruck, IconWrench } from "./Icons";

function StepIcon({ name, className }: { name: Step["icon"]; className?: string }) {
  if (name === "phone") return <IconPhone className={className} />;
  if (name === "wrench") return <IconWrench className={className} />;
  return <IconFlag className={className} />;
}

export function Process({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="process" className="section relative overflow-hidden border-y border-white/[0.06] bg-ink-900/45">
      <div className="absolute inset-0 bg-grid opacity-30 mask-fade-y" aria-hidden="true" />

      <div className="container-x relative">
        <SectionHeading
          center
          eyebrow="Как мы работаем"
          title={
            <>
              Три простых шага <span className="text-gradient">до результата</span>
            </>
          }
          description="Прозрачный процесс без навязывания лишних работ: сначала разбираемся в задаче, затем решаем её и подтверждаем результат на дороге."
        />

        <div className="relative mt-8 grid gap-9 md:mt-14 md:grid-cols-3 md:gap-7">
          <div
            className="absolute left-[17%] right-[17%] top-9 hidden h-px bg-gradient-to-r from-transparent via-accent-500/55 to-transparent md:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <Reveal key={step.index} delay={i * 160} className="relative h-full">
              <div className="flex h-full flex-col items-center text-center">
                <div className="relative">
                  <span className="relative z-10 grid h-[72px] w-[72px] place-items-center rounded-[1.35rem] border border-accent-500/35 bg-ink-850 text-accent-300 shadow-glow">
                    <StepIcon name={step.icon} className="h-8 w-8" />
                  </span>
                  <span className="pop-in absolute -right-3 -top-3 z-20 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-b from-accent-400 to-accent-600 font-mono text-[12.5px] font-bold text-white shadow-blue-soft">
                    {i + 1}
                  </span>
                </div>
                <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-accent-400">
                  {step.index}
                </p>
                <h3 className="mt-3 text-[19px] font-bold tracking-[-0.02em] text-white">{step.title}</h3>
                <p className="lead mt-3 max-w-sm text-[14.5px]">{step.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-electric-300">
                  {step.meta}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Commercial banner */}
        <Reveal className="mt-20 md:mt-7">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-card">
            <img
              src={truck}
              alt="Грузовой автомобиль и фургон в тёмном сервисном центре с синей диагностической подсветкой"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-ink-950/82" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/92 to-ink-950/40" />
            <div className="pointer-events-none absolute -left-24 bottom-[-40%] h-80 w-80 rounded-full bg-accent-600/25 blur-[110px]" aria-hidden="true" />

            <div className="relative grid gap-9 p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-electric-400">
                  <IconTruck className="h-5 w-5" />
                  Коммерческий автотранспорт
                </span>
                <h3 className="mt-4 text-[clamp(1.55rem,3vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                  Обслуживаем автопарки и заключаем договоры с организациями
                </h3>
                <p className="lead mt-4 max-w-2xl">
                  Чип-тюнинг и отключение AdBlue / SCR, DPF, Speed Limit для грузовиков, фургонов, спец- и
                  сельхозтехники. Приоритетная запись, минимизация простоев и полный комплект закрывающих
                  документов.
                </p>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {["Грузовики", "Фургоны и микроавтобусы", "Спецтехника", "Сельхозтехника", "Корпоративные автопарки"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.12] bg-white/[0.05] px-4 py-2 text-[12.5px] font-bold text-slate-200 backdrop-blur transition-colors hover:border-accent-500/40 hover:text-white"
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4">
                <button type="button" onClick={onOrder} className="btn btn-primary w-full px-7 py-3.5 text-[15.5px]">
                  Обсудить автопарк
                  <IconArrowRight className="h-5 w-5" />
                </button>
                <a href={CONTACTS.phoneHref} className="btn btn-ghost w-full px-7 py-3.5 text-[15.5px]">
                  <IconPhone className="h-5 w-5 text-electric-400" />
                  <span className="font-mono font-bold">{CONTACTS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
