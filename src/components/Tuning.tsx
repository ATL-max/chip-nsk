import { useMemo, useState } from "react";
import ecuChip from "../assets/ecu-chip.jpg";
import { CONTACTS, TUNE_CATEGORIES, TUNE_ITEMS, type TuneCategory, type TuneItem } from "../data";
import type { ContactRequestInput } from "../types";
import { SectionHeading } from "./Ticker";
import { Reveal } from "./Reveal";
import { cn } from "../utils/cn";
import {
  IconArrowRight,
  IconChevronRight,
  IconClose,
  IconCpu,
  IconGauge,
  IconLeaf,
  IconLock,
  IconPhone,
  IconSearch,
} from "./Icons";

type Filter = TuneCategory | "all";

function CategoryIcon({ id, className }: { id: Filter; className?: string }) {
  if (id === "power") return <IconGauge className={className} />;
  if (id === "eco") return <IconLeaf className={className} />;
  if (id === "other") return <IconLock className={className} />;
  return <IconCpu className={className} />;
}

const SHORT_CATEGORY: Record<TuneCategory, string> = {
  power: "Мощность",
  eco: "Экология",
  other: "Прочее",
};

function toRequest(item: TuneItem): ContactRequestInput {
  const t = item.title;
  let service = "Другая задача";
  if (t.startsWith("Stage")) service = "Чип-тюнинг Stage 1 / Stage 2";
  else if (t.includes("EGR")) service = "Отключение EGR";
  else if (t.includes("DPF")) service = "Отключение DPF (сажевый фильтр)";
  else if (t.includes("AdBlue")) service = "Отключение AdBlue / SCR";
  else if (t.includes("Катализатор")) service = "Отключение катализатора / Евро-2";
  else if (t.includes("Speed")) service = "Speed Limit OFF";
  else if (t.includes("IMMO")) service = "IMMO OFF";
  return {
    service,
    message: `Здравствуйте! Интересует услуга «${item.title}» (${item.code}). Подскажите стоимость и сроки для моего автомобиля.`,
  };
}

export function Tuning({ onSelect }: { onSelect: (req: ContactRequestInput) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map: Record<Filter, number> = { all: TUNE_ITEMS.length, power: 0, eco: 0, other: 0 };
    TUNE_ITEMS.forEach((i) => {
      map[i.category] += 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TUNE_ITEMS.filter((item) => {
      const byCat = filter === "all" || item.category === filter;
      const byQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return byCat && byQuery;
    });
  }, [filter, query]);

  return (
    <section id="tuning" className="section relative overflow-hidden bg-ink-900/45">
      <div className="absolute inset-0 bg-grid-fine opacity-[0.35] mask-fade-y" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-500/40 to-transparent" aria-hidden="true" />

      <div className="container-x relative">
        <SectionHeading
          center
          eyebrow="Что мы отключаем и настраиваем"
          title={
            <>
              Популярные программные <span className="text-gradient">решения для ЭБУ</span>
            </>
          }
          description="От Stage 1 до полного отключения экологических систем — выберите нужную работу и отправьте заявку в один клик."
        />

        {/* Controls */}
        <Reveal delay={150} className="mt-7">
          <div className="flex flex-col gap-4 xl:mt-8 xl:flex-row xl:items-center xl:justify-between">
            <div role="tablist" aria-label="Категории услуг" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {TUNE_CATEGORIES.map((cat) => {
                const isActive = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setFilter(cat.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-[13.5px] font-bold transition-all duration-300",
                      isActive
                        ? "border-accent-500/60 bg-accent-500/18 text-white shadow-[0_10px_30px_-12px_rgba(224,31,61,0.8)]"
                        : "border-white/[0.09] bg-white/[0.025] text-slate-400 hover:border-accent-500/35 hover:text-white",
                    )}
                  >
                    <CategoryIcon id={cat.id} className={cn("h-4 w-4", isActive ? "text-electric-400" : "text-slate-500")} />
                    {cat.label}
                    <span
                      className={cn(
                        "rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold",
                        isActive ? "bg-accent-500/30 text-accent-200" : "bg-white/[0.06] text-slate-500",
                      )}
                    >
                      {counts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full xl:w-[19rem]">
              <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск: EGR, Stage, иммобилайзер…"
                aria-label="Поиск услуги"
                className="field pl-11 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Очистить поиск"
                  className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <IconClose className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div key={`${filter}-${query}`} className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <Reveal key={item.code + item.title} delay={(i % 6) * 65} className="h-full">
                <article className="card-base card-hover group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md border border-accent-500/25 bg-accent-500/[0.09] px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.2em] text-accent-300">
                      {item.code}
                    </span>
                    {item.popular && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-electric-400/25 bg-electric-400/[0.08] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-electric-300">
                        <span className="h-1 w-1 rounded-full bg-electric-400" />
                        Хит
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-[17.5px] font-bold tracking-[-0.015em] text-white transition-colors duration-300 group-hover:text-accent-200">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-400">{item.description}</p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      <CategoryIcon id={item.category} className="h-3.5 w-3.5 text-accent-500/80" />
                      {SHORT_CATEGORY[item.category]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelect(toRequest(item))}
                      className="inline-flex items-center gap-1 text-[13.5px] font-bold text-accent-300 transition-all duration-300 hover:gap-2 hover:text-electric-300"
                      aria-label={`Заказать: ${item.title}`}
                    >
                      Заказать
                      <IconChevronRight className="h-4 w-4" strokeWidth={2.4} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="overlay-in mt-7 flex flex-col items-center rounded-3xl border border-white/[0.08] bg-white/[0.02] px-6 py-16 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-500">
              <IconSearch className="h-7 w-7" />
            </span>
            <h3 className="mt-6 text-xl font-bold text-white">По запросу «{query}» ничего не найдено</h3>
            <p className="lead mt-2 max-w-md">
              Попробуйте изменить запрос или позвоните нам — многие работы решаются индивидуально.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
                className="btn btn-ghost btn-sm"
              >
                Сбросить фильтры
              </button>
              <a href={CONTACTS.phoneHref} className="btn btn-primary btn-sm">
                <IconPhone className="h-4 w-4" />
                Позвонить
              </a>
            </div>
          </div>
        )}

        {/* Custom task CTA */}
        <Reveal className="mt-7">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-accent-500/25 shadow-card">
            <img
              src={ecuChip}
              alt="Плата ЭБУ с подсвеченными электрическими дорожками — сложные калибровки и ремонт блоков"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-ink-950/82" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/92 to-ink-950/45" />
            <div className="absolute -right-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent-600/25 blur-[100px]" aria-hidden="true" />

            <div className="relative flex flex-col items-start gap-8 p-6 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:p-10">
              <div className="max-w-2xl">
                <span className="eyebrow">Индивидуальная задача</span>
                <h3 className="mt-4 text-[clamp(1.55rem,3vw,2.3rem)] font-bold leading-tight tracking-[-0.02em] text-white">
                  Не нашли нужную систему или случай нестандартный?
                </h3>
                <p className="lead mt-4">
                  Берёмся за работы любой сложности: редкие блоки управления, коммерческий транспорт, спец- и
                  сельхозтехника. Опишите задачу — инженер ответит по стоимости и срокам.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
                <button
                  type="button"
                  onClick={() =>
                    onSelect({
                      service: "Другая задача",
                      message:
                        "Здравствуйте! У меня нестандартная задача по чип-тюнингу или автоэлектрике. Опишу подробности после ответа.",
                    })
                  }
                  className="btn btn-primary px-7 py-3.5 text-[15.5px]"
                >
                  Описать задачу
                  <IconArrowRight className="h-5 w-5" />
                </button>
                <a href={CONTACTS.phoneHref} className="btn btn-ghost px-7 py-3.5 text-[15.5px]">
                  <IconPhone className="h-5 w-5 text-electric-400" />
                  {CONTACTS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
