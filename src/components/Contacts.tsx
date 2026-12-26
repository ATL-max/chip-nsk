import { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ExternalLink,
  Flame,
  Copy,
  Check,
  Camera,
} from "lucide-react";
import {
  ADDRESS,
  CITY,
  MAP_LINK,
  PHONE,
  PHONE_LINK,
  WA_BASE,
  WORK_HOURS,
} from "../data/content";

interface ContactsProps {
  spicy: boolean;
}

export default function Contacts({ spicy }: ContactsProps) {
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [timerSec, setTimerSec] = useState<number | null>(null);

  useEffect(() => {
    if (timerSec === null || timerSec <= 0) return;
    const id = setTimeout(() => setTimerSec((s) => (s ? s - 1 : 0)), 1000);
    return () => clearTimeout(id);
  }, [timerSec]);

  const copyAddress = () => {
    navigator.clipboard?.writeText(`${CITY}, ${ADDRESS}`).catch(() => {});
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 1600);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const startDoorTimer = () => {
    setTimerSec(240);
  };

  return (
    <section id="contacts" className="noise relative bg-carbon py-10 sm:py-12">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          {/* Compact Info Column */}
          <div className="flex flex-col justify-between gap-3 border border-line bg-smoke/60 p-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-hot">
                {spicy
                  ? "Контакты · Ждём тебя и её"
                  : "Контакты и режим работы"}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-extrabold uppercase leading-tight text-bone sm:text-2xl">
                  {ADDRESS}
                </h2>
                <button
                  onClick={copyAddress}
                  className="inline-flex items-center gap-1.5 border border-line bg-carbon px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-fog transition-colors hover:border-hot hover:text-bone"
                >
                  {copiedAddr ? (
                    <>
                      <Check className="h-3 w-3 text-amberraw" />
                      Скопировано
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Адрес
                    </>
                  )}
                </button>
              </div>
              <p className="mt-1 text-xs text-fog">
                {spicy
                  ? `${CITY}. Стучись смело — голая дверь тут никого не смущает.`
                  : `${CITY}. Вход и парковка со стороны бокса 1113а.`}
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <a
                href={PHONE_LINK}
                className="flex items-center gap-3 border border-line bg-carbon px-3.5 py-2.5 transition-colors hover:border-hot"
              >
                <Phone className="h-4 w-4 shrink-0 text-hot" />
                <div>
                  <p className="font-display text-sm font-bold text-bone">
                    {PHONE}
                  </p>
                  <p className="text-[10px] text-fog">
                    {spicy ? "стыд — за твой счёт" : "отвечаем быстро"}
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-3 border border-line bg-carbon px-3.5 py-2.5">
                <Clock className="h-4 w-4 shrink-0 text-hot" />
                <div>
                  <p className="font-display text-sm font-bold text-bone">
                    {WORK_HOURS}
                  </p>
                  <p className="text-[10px] text-fog">
                    {spicy ? "ежедневно, без цензуры" : "без выходных"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={PHONE_LINK}
                className="inline-flex flex-1 items-center justify-center gap-1.5 bg-hot px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-carbon transition-colors hover:bg-bone sm:flex-none"
              >
                <Phone className="h-3.5 w-3.5" />
                Позвонить
              </a>
              <a
                href={`${WA_BASE}${encodeURIComponent(
                  spicy
                    ? "Привет! Пишу из бокса 1113а — нужна живая деталь без цензуры."
                    : "Здравствуйте! Подскажите по наличию запчастей."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 border border-line bg-carbon px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-bone transition-colors hover:border-hot hover:text-hot sm:flex-none"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <button
                onClick={startDoorTimer}
                className="inline-flex flex-1 items-center justify-center gap-1.5 border border-hot/50 bg-hot/10 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-hot transition-colors hover:bg-hot hover:text-carbon sm:flex-auto"
              >
                <Camera className="h-3.5 w-3.5" />
                {timerSec === null
                  ? spicy
                    ? "Засечь 4 мин на фото двери"
                    : "Тест: фото за 4 мин"
                  : timerSec > 0
                    ? `Отсчёт: ${formatTimer(timerSec)} — успеем!`
                    : "Время вышло! Звони, уже шлём!"}
              </button>
            </div>
          </div>

          {/* Compact Blueprint Map */}
          <div className="relative min-h-[14rem] overflow-hidden border border-line bg-smoke/60">
            <div className="blueprint absolute inset-0 opacity-85" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_45%,rgba(255,61,31,0.16),transparent_58%)]" />
            <div className="absolute left-0 right-0 top-[35%] h-px bg-line" />
            <div className="absolute left-0 right-0 top-[68%] h-px bg-line" />
            <div className="absolute bottom-0 left-[28%] top-0 w-px bg-line" />
            <div className="absolute bottom-0 left-[68%] top-0 w-px bg-line" />
            <div className="absolute left-0 right-0 top-[47%] h-[3px] bg-hot/30" />

            <div className="absolute left-[58%] top-[47%]">
              <span className="animate-pin absolute -translate-x-1/2 -translate-y-full">
                <Flame className="h-7 w-7 fill-hot text-hot drop-shadow-[0_0_12px_rgba(255,61,31,0.75)]" />
              </span>
              <span className="absolute left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-hot" />
            </div>

            <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5 border border-line bg-carbon/90 px-2.5 py-1 backdrop-blur-sm">
              <MapPin className="h-3 w-3 text-hot" />
              <span className="font-display text-[10px] font-bold uppercase tracking-widest text-bone">
                Бокс 1113а
              </span>
            </div>

            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 border border-line bg-carbon/90 px-3 py-2 backdrop-blur-sm">
              <span className="text-[11px] font-semibold text-bone">
                {CITY}, {ADDRESS}
              </span>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-hot transition-colors hover:text-bone"
              >
                Карты
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
