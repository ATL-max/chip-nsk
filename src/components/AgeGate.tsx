import { useState } from "react";
import { ShieldAlert, Flame, Briefcase, ArrowLeft } from "lucide-react";

interface AgeGateProps {
  onConfirm: (spicy: boolean) => void;
}

export default function AgeGate({ onConfirm }: AgeGateProps) {
  const [denied, setDenied] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-carbon/95 px-4 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-hot/25 blur-[130px]" />
        <div className="blueprint absolute inset-0 opacity-50" />
      </div>

      <div className="relative w-full max-w-md animate-pop">
        <div className="border border-hot/40 bg-smoke p-6 shadow-2xl shadow-hot/15 sm:p-8">
          {denied ? (
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-hot/40 bg-hot/10">
                <ShieldAlert className="h-6 w-6 text-hot" />
              </div>
              <h2 className="font-display text-xl font-extrabold uppercase leading-tight text-bone">
                Возвращайся, когда
                <br />
                купишь первое ведро
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-fog">
                Мы подождём — вместе с кожаным диваном. А голая дверь никуда не
                денется.
              </p>
              <button
                onClick={() => setDenied(false)}
                className="mt-5 inline-flex items-center gap-2 border border-line px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-bone transition-colors hover:border-hot hover:text-hot"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Ой, мне есть 18
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-hot font-display text-sm font-black text-carbon spicy-glow">
                  18+
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-hot">
                    CarHub54 · Бокс 1113а
                  </p>
                  <p className="font-display text-lg font-extrabold uppercase leading-tight text-bone">
                    Как заходишь?
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-fog">
                Внутри — авторазбор, голые кузова, кожаный диван и горячие
                запчасти <span className="text-bone">без цензуры</span>.
                Переключать режим можно в любой момент в шапке сайта.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  onClick={() => onConfirm(true)}
                  className="group inline-flex w-full items-center justify-center gap-2 bg-hot px-5 py-3.5 text-xs font-bold uppercase tracking-widest text-carbon transition-colors hover:bg-bone"
                >
                  <Flame className="h-4 w-4 transition-transform group-hover:scale-110" />
                  Мне 18+ · Давай с перчинкой
                </button>
                <button
                  onClick={() => onConfirm(false)}
                  className="inline-flex w-full items-center justify-center gap-2 border border-line px-5 py-3 text-xs font-semibold uppercase tracking-widest text-bone/90 transition-colors hover:border-bone hover:text-bone"
                >
                  <Briefcase className="h-3.5 w-3.5 text-fog" />
                  Я при начальнике / с женой (SFW)
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-fog/70">
                <span>Шутки намеренные. Запчасти настоящие.</span>
                <button
                  onClick={() => setDenied(true)}
                  className="underline decoration-line underline-offset-4 transition-colors hover:text-hot"
                >
                  Нет 18
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
