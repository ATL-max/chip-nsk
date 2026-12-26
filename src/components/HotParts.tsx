import { useState } from "react";
import { Flame, Eye, EyeOff, ArrowUpRight } from "lucide-react";
import { parts, quickStockTabs, WA_BASE } from "../data/content";
import { cn } from "../utils/cn";

interface HotPartsProps {
  spicy: boolean;
}

export default function HotParts({ spicy }: HotPartsProps) {
  const [revealed, setRevealed] = useState<number[]>([2, 3]);
  const [stockTab, setStockTab] = useState(quickStockTabs[0].id);

  const allRevealed = revealed.length === parts.length;

  const toggleCard = (id: number) => {
    setRevealed((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setRevealed(allRevealed ? [] : parts.map((p) => p.id));
  };

  const currentTab =
    quickStockTabs.find((t) => t.id === stockTab) ?? quickStockTabs[0];

  return (
    <section id="catalog" className="noise relative bg-carbon py-10 sm:py-12">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Compact heading */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-hot">
              <Flame className="h-3.5 w-3.5" />
              {spicy
                ? "Горячий каталог · Жми, чтобы снять цензуру"
                : "Каталог в наличии"}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight text-bone sm:text-3xl">
              {spicy ? (
                <>
                  Живые запчасти{" "}
                  <span className="text-outline">без цензуры</span>
                </>
              ) : (
                "Популярные позиции"
              )}
            </h2>
          </div>

          {spicy && (
            <button
              onClick={toggleAll}
              className="inline-flex items-center gap-1.5 border border-line bg-smoke/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest text-bone transition-colors hover:border-hot hover:text-hot"
            >
              {allRevealed ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-hot" />
                  Прикрыть всё
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-hot" />
                  Раздеть всё
                </>
              )}
            </button>
          )}
        </div>

        {/* Single tight 4-card row with bespoke cohesive dark-neon photos */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((p) => {
            const isOpen = !spicy || revealed.includes(p.id);
            return (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden border border-line bg-smoke/60 transition-all duration-200 hover:border-hot/60 hover:bg-smoke"
              >
                <div
                  onClick={() => spicy && toggleCard(p.id)}
                  role={spicy ? "button" : undefined}
                  tabIndex={spicy ? 0 : undefined}
                  onKeyDown={(e) =>
                    spicy &&
                    (e.key === "Enter" || e.key === " ") &&
                    toggleCard(p.id)
                  }
                  className={cn(
                    "relative h-40 overflow-hidden",
                    spicy && "cursor-pointer"
                  )}
                >
                  <img
                    src={p.image}
                    alt={spicy ? p.title : p.sfwTitle}
                    className={cn(
                      "h-full w-full object-cover transition-all duration-500",
                      isOpen
                        ? "group-hover:scale-105"
                        : "scale-110 blur-lg brightness-50"
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-smoke via-transparent to-carbon/20" />

                  <span className="absolute left-2.5 top-2.5 border border-line bg-carbon/85 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-bone backdrop-blur-sm">
                    {p.badge}
                  </span>

                  {!isOpen && (
                    <div className="censor-tape absolute inset-x-0 top-1/2 -translate-y-1/2 -rotate-6 border-y border-hot py-1.5 text-center">
                      <span className="font-display text-[10px] font-black uppercase tracking-[0.2em] text-hot">
                        {p.censorLabel} · 18+
                      </span>
                    </div>
                  )}

                  {spicy && (
                    <span className="absolute bottom-2 right-2 flex items-center gap-1 bg-carbon/85 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-fog backdrop-blur-sm">
                      {isOpen ? (
                        <EyeOff className="h-2.5 w-2.5" />
                      ) : (
                        <Eye className="h-2.5 w-2.5 text-hot" />
                      )}
                      {isOpen ? "скрыть" : "открыть"}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="font-display text-sm font-bold uppercase leading-tight text-bone">
                    {spicy ? p.title : p.sfwTitle}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-snug text-fog">
                    {spicy ? p.desc : p.sfwDesc}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                    <span className="font-display text-xs font-extrabold text-hot">
                      {p.price}
                    </span>
                    <a
                      href={`${WA_BASE}${encodeURIComponent(p.waText)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-bone transition-colors hover:text-hot"
                    >
                      {spicy ? "Хочу это" : "Уточнить"}
                      <ArrowUpRight className="h-3 w-3 text-hot" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Ultra-compact tabbed price strip */}
        <div className="mt-4 border border-line bg-smoke/50">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {quickStockTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStockTab(tab.id)}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors",
                    tab.id === stockTab
                      ? "bg-hot text-carbon"
                      : "text-fog hover:bg-carbon hover:text-bone"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-wider text-fog/70">
              Склад обновляется ежедневно
            </span>
          </div>
          <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {currentTab.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between bg-carbon px-3.5 py-2.5"
              >
                <span className="text-xs text-bone/90">{item.name}</span>
                <span className="mt-1 font-display text-[11px] font-bold text-hot">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
