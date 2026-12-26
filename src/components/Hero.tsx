import { useState } from "react";
import { ArrowDown, Eye, EyeOff, Flame, HandCoins, MapPin } from "lucide-react";
import { ADDRESS, tickerItems, sfwTickerItems } from "../data/content";
import { cn } from "../utils/cn";

interface HeroProps {
  spicy: boolean;
}

export default function Hero({ spicy }: HeroProps) {
  const [heroExposed, setHeroExposed] = useState(true);
  const items = spicy ? tickerItems : sfwTickerItems;

  const row = (
    <>
      {items.map((item, i) => (
        <span key={i} className="flex shrink-0 items-center gap-5 pr-5">
          <span className="font-display text-[11px] font-bold uppercase tracking-wider text-carbon">
            {item}
          </span>
          <span className="text-carbon/50">●</span>
        </span>
      ))}
    </>
  );

  return (
    <section id="top" className="noise relative overflow-hidden bg-carbon pt-14">
      <div className="pointer-events-none absolute inset-0">
        <div className="blueprint absolute inset-0 opacity-70" />
        <div className="absolute -top-28 right-0 h-80 w-80 rounded-full bg-hot/15 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10 lg:pb-10 lg:pt-12">
        <div className="grid items-center gap-7 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          {/* Left: sharp compact copy */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]",
                  spicy
                    ? "border-hot/60 bg-hot/15 text-hot"
                    : "border-line bg-smoke text-fog"
                )}
              >
                <Flame className="h-3 w-3" />
                {spicy ? "18+ · без цензуры" : "CarHub54 · официально"}
              </span>
              <span className="inline-flex items-center gap-1.5 border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-fog">
                <MapPin className="h-3 w-3 text-hot" />
                {ADDRESS}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(1.75rem,4.2vw,3.35rem)] font-black uppercase leading-[1.06] tracking-tight text-bone">
              {spicy ? (
                <>
                  Раздеваем <span className="text-outline">авто</span>
                  <br />
                  до голого{" "}
                  <span className="text-hot animate-flicker">кузова.</span>
                </>
              ) : (
                <>
                  Авторазбор и{" "}
                  <span className="text-hot">оригинальные</span> б/у запчасти.
                </>
              )}
            </h1>

            <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-fog sm:text-[15px]">
              {spicy
                ? "Авторазбор, выкуп авто и горячие запчасти без цензуры. Пломба целая — с момента снятия к ней прикасались только наши тёплые руки."
                : "Разбор японских и европейских автомобилей, срочный выкуп и проверенные б/у узлы с маркировкой. Фотоотчёт за 4 минуты."}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="group inline-flex items-center gap-2 bg-hot px-5 py-3 text-xs font-bold uppercase tracking-widest text-carbon transition-colors hover:bg-bone"
              >
                {spicy ? "Снять цензуру" : "Каталог деталей"}
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#buyout"
                className="inline-flex items-center gap-2 border border-line bg-smoke/60 px-5 py-3 text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-hot hover:text-hot"
              >
                <HandCoins className="h-3.5 w-3.5 text-hot" />
                {spicy ? "Привезти бывшую" : "Оценить выкуп"}
              </a>
            </div>

            {/* Compact inline stats strip (no tall boxes) */}
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-line pt-4 sm:grid-cols-4">
              {[
                { val: "4 мин", lbl: spicy ? "фото голой двери" : "фотоотчёт" },
                { val: "0", lbl: spicy ? "лишних вопросов" : "накруток" },
                { val: "100%", lbl: spicy ? "тёплые руки" : "контроль" },
                { val: "1113а", lbl: "Игарская, 64 к3" },
              ].map((s) => (
                <div key={s.val} className="leading-tight">
                  <span className="font-display text-lg font-extrabold text-hot">
                    {s.val}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-fog">
                    {s.lbl}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: tight framed visual with interactive censor toggle */}
          <div className="relative">
            <div
              onClick={() => setHeroExposed((v) => !v)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") &&
                setHeroExposed((v) => !v)
              }
              className="group relative cursor-pointer overflow-hidden border border-line bg-smoke transition-colors hover:border-hot/60"
            >
              <img
                src="./images/hero-garage.jpg"
                alt="Голый кузов автомобиля в боксе CarHub54"
                className={cn(
                  "h-[17rem] w-full object-cover transition-all duration-500 sm:h-[20rem]",
                  !heroExposed
                    ? "scale-105 blur-md brightness-50"
                    : "group-hover:scale-105"
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon/85 via-transparent to-carbon/20" />

              {!heroExposed && (
                <div className="censor-tape absolute inset-x-0 top-1/2 -translate-y-1/2 -rotate-3 border-y border-hot/70 py-2 text-center backdrop-blur-xs">
                  <span className="font-display text-xs font-black uppercase tracking-[0.25em] text-hot">
                    ЦЕНЗУРА · НАЖМИ, ЧТОБЫ РАЗДЕТЬ
                  </span>
                </div>
              )}

              <div className="absolute right-3 top-3 flex items-center gap-1.5 border border-hot/60 bg-carbon/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-hot backdrop-blur-sm">
                {heroExposed ? (
                  <>
                    <EyeOff className="h-3 w-3" />
                    Прикрыть
                  </>
                ) : (
                  <>
                    <Eye className="h-3 w-3" />
                    Раздеть
                  </>
                )}
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs font-extrabold uppercase text-bone sm:text-sm">
                    {spicy ? "Без цензуры · 18+" : "Бокс разбора"}
                  </p>
                  <p className="text-[11px] text-fog">
                    {spicy
                      ? "Здесь автомобили теряют всё лишнее"
                      : "Новосибирск, ул. Игарская, 64 к3"}
                  </p>
                </div>
                <span className="shrink-0 bg-hot px-2 py-0.5 font-display text-[10px] font-black text-carbon">
                  ПЛОМБА ✓
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slim, flat ticker sealing hero */}
      <div className="overflow-hidden border-y border-hot/60 bg-hot py-1.5">
        <div className="flex w-max animate-marquee flex-nowrap">
          <div className="flex flex-nowrap">{row}</div>
          <div className="flex flex-nowrap" aria-hidden>
            {row}
          </div>
        </div>
      </div>
    </section>
  );
}
