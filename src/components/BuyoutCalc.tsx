import { useState } from "react";
import { Armchair, ArrowRight, Flame } from "lucide-react";
import { buyoutOptions, steps, WA_BASE } from "../data/content";
import { cn } from "../utils/cn";

interface BuyoutCalcProps {
  spicy: boolean;
}

export default function BuyoutCalc({ spicy }: BuyoutCalcProps) {
  const [age, setAge] = useState("mid");
  const [mood, setMood] = useState("money");
  const [delivery, setDelivery] = useState("drive");

  const ageObj =
    buyoutOptions.age.find((a) => a.id === age) ?? buyoutOptions.age[1];
  const moodObj =
    buyoutOptions.mood.find((m) => m.id === mood) ?? buyoutOptions.mood[1];
  const delObj =
    buyoutOptions.delivery.find((d) => d.id === delivery) ??
    buyoutOptions.delivery[0];

  const base = 180000;
  const raw = Math.round((base * ageObj.mult * moodObj.mult + delObj.bonus) / 5000) * 5000;
  const low = Math.max(25000, Math.round((raw * 0.85) / 5000) * 5000);
  const high = Math.max(low + 20000, Math.round((raw * 1.15) / 5000) * 5000);

  const fmt = (n: number) => n.toLocaleString("ru-RU");

  const verdict = spicy
    ? mood === "bare"
      ? "Голый кузов — наш любимый формат. Деньги сразу."
      : mood === "friday"
        ? "Привози, пока не испортила ещё одну пятницу."
        : mood === "calm"
          ? "Достойная. Дадим цену, от которой не уйдёшь к другому."
          : "Сэкономим твои нервы и бюджет. Диван уже прогрет."
    : "Предварительный диапазон. Точная оценка за 15 минут в боксе 1113а.";

  const waMsg = spicy
    ? `Привет! Оценивал на сайте: ${ageObj.label}, «${moodObj.label}», ${delObj.label}. Вышло ${fmt(low)}–${fmt(high)} ₽. Запишете на кожаный диван?`
    : `Здравствуйте! Оценка на сайте: ${ageObj.sfw}, ${moodObj.sfw}, ${delObj.sfw}. Диапазон ${fmt(low)}–${fmt(high)} ₽. Хочу записаться на осмотр.`;

  return (
    <section
      id="buyout"
      className="relative border-y border-line bg-smoke/70 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 border border-hot/40 bg-carbon p-5 shadow-xl shadow-hot/5 lg:grid-cols-[1.35fr_1fr] lg:p-6">
          {/* Left: Compact interactive quiz */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-hot px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-carbon">
                <Armchair className="h-3 w-3" />
                {spicy ? "Кожаный диван" : "Выкуп авто"}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-fog">
                Экспресс-оценка за 10 секунд
              </span>
            </div>

            <h2 className="mt-2 font-display text-xl font-extrabold uppercase leading-tight text-bone sm:text-2xl">
              {spicy
                ? "Сколько дадим за твою бывшую?"
                : "Калькулятор выкупа автомобиля"}
            </h2>

            <div className="mt-4 space-y-3">
              {/* Age */}
              <div>
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-fog">
                  {spicy ? "Возраст и опыт" : "Год выпуска"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {buyoutOptions.age.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setAge(a.id)}
                      className={cn(
                        "border px-2.5 py-1.5 text-[11px] font-semibold transition-all",
                        age === a.id
                          ? "border-hot bg-hot/15 text-hot"
                          : "border-line bg-smoke/60 text-fog hover:border-bone/40 hover:text-bone"
                      )}
                    >
                      {spicy ? a.label : a.sfw}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood */}
              <div>
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-fog">
                  {spicy ? "Характер / поведение" : "Состояние"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {buyoutOptions.mood.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMood(m.id)}
                      className={cn(
                        "border px-2.5 py-1.5 text-[11px] font-semibold transition-all",
                        mood === m.id
                          ? "border-hot bg-hot/15 text-hot"
                          : "border-line bg-smoke/60 text-fog hover:border-bone/40 hover:text-bone"
                      )}
                    >
                      {spicy ? m.label : m.sfw}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery */}
              <div>
                <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-fog">
                  {spicy ? "Как доставим в бокс" : "Способ доставки"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {buyoutOptions.delivery.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDelivery(d.id)}
                      className={cn(
                        "border px-2.5 py-1.5 text-[11px] font-semibold transition-all",
                        delivery === d.id
                          ? "border-hot bg-hot/15 text-hot"
                          : "border-line bg-smoke/60 text-fog hover:border-bone/40 hover:text-bone"
                      )}
                    >
                      {spicy ? d.label : d.sfw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live price card + couch photo */}
          <div className="flex flex-col justify-between overflow-hidden border border-line bg-smoke">
            <div className="relative h-32 overflow-hidden sm:h-36">
              <img
                src="./images/couch.jpg"
                alt="Кожаный диван в боксе CarHub54"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-smoke via-smoke/20 to-transparent" />
              <span className="absolute right-2.5 top-2.5 flex items-center gap-1 bg-carbon/85 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-amberraw">
                <Flame className="h-3 w-3" />
                Оценка онлайн
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-fog">
                  Примерная цена выкупа
                </p>
                <p className="mt-1 font-display text-2xl font-black text-hot sm:text-[1.7rem]">
                  {fmt(low)} — {fmt(high)} ₽
                </p>
                <p className="mt-1.5 text-xs leading-snug text-bone/85">
                  {verdict}
                </p>
              </div>

              <a
                href={`${WA_BASE}${encodeURIComponent(waMsg)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-hot px-4 py-3 text-xs font-bold uppercase tracking-widest text-carbon transition-colors hover:bg-bone"
              >
                {spicy ? "Записаться на кожаный диван" : "Отправить на оценку"}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Ultra-slim 4-step process bar right underneath */}
        <div className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.id}
              className="flex items-center gap-3 bg-carbon px-3.5 py-2.5"
            >
              <span className="font-display text-sm font-black text-hot">
                {s.id}
              </span>
              <div className="leading-tight">
                <p className="font-display text-[11px] font-bold uppercase text-bone">
                  {s.title}
                </p>
                <p className="text-[10px] text-fog">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
