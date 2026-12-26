import { useState } from "react";
import {
  Dices,
  Flame,
  Copy,
  Check,
  Wrench,
  HandCoins,
  Cog,
  Camera,
} from "lucide-react";
import { theses, services } from "../data/content";
import { cn } from "../utils/cn";

const icons = {
  wrench: Wrench,
  coins: HandCoins,
  cog: Cog,
  camera: Camera,
} as const;

interface ThesesProps {
  spicy: boolean;
}

export default function Theses({ spicy }: ThesesProps) {
  const [spotlightId, setSpotlightId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const rollRandom = () => {
    setSpotlightId((prev) => {
      const pool = theses.filter((t) => t.id !== prev);
      return pool[Math.floor(Math.random() * pool.length)].id;
    });
  };

  const copyThesis = (id: number, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1400);
  };

  return (
    <section
      id="theses"
      className="relative border-b border-line bg-smoke/60 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Compact header row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-hot">
              {spicy ? "Перчинка 18+ · Нажми, чтобы скопировать" : "О сервисе"}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight text-bone sm:text-3xl">
              {spicy ? (
                <>
                  Тезисы <span className="text-outline">без цензуры</span>
                </>
              ) : (
                "Принципы работы"
              )}
            </h2>
          </div>

          <button
            onClick={rollRandom}
            className="group inline-flex items-center gap-2 border border-hot/60 bg-hot/10 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-hot transition-colors hover:bg-hot hover:text-carbon"
          >
            <Dices className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
            {spicy ? "Случайный с перчинкой" : "Выделить случайный"}
          </button>
        </div>

        {/* Tight 3x2 grid of ALL 6 theses */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {theses.map((t) => {
            const active = spotlightId === t.id;
            const copied = copiedId === t.id;
            const text = spicy ? t.text : t.sfwText;
            const tag = spicy ? t.tag : t.sfwTag;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => copyThesis(t.id, text)}
                className={cn(
                  "group relative flex h-full flex-col border p-4 text-left transition-all duration-200",
                  active
                    ? "border-hot bg-carbon spicy-glow -translate-y-0.5"
                    : "border-line bg-carbon/80 hover:border-hot/60 hover:bg-carbon"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-extrabold text-hot">
                      0{t.id}
                    </span>
                    <span className="border border-line px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-fog">
                      {tag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {spicy &&
                      Array.from({ length: t.spice }).map((_, idx) => (
                        <Flame
                          key={idx}
                          className="h-3 w-3 fill-hot/80 text-hot"
                        />
                      ))}
                    <span className="ml-1 text-fog/60 transition-colors group-hover:text-bone">
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-amberraw" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-[13px] leading-snug text-bone/95">
                  {text}
                </p>
                {copied && (
                  <span className="absolute right-3 bottom-2 text-[9px] font-bold uppercase tracking-widest text-amberraw">
                    Скопировано!
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tight single-row Services bar integrated right below */}
        <div className="mt-6 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
          {services.map((s) => {
            const Icon = icons[s.icon];
            return (
              <div
                key={s.id}
                className="group flex items-start gap-3 bg-carbon px-4 py-3.5 transition-colors hover:bg-smoke"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-hot/40 bg-hot/10 text-hot transition-colors group-hover:bg-hot group-hover:text-carbon">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs font-bold uppercase text-bone">
                    {spicy ? s.title : s.sfwTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-fog">
                    {spicy ? s.text : s.sfwText}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
