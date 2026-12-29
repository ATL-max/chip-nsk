import { Bull } from "./Logo";

function Group() {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="flex items-center gap-8 pr-8">
          <Bull className="h-6 w-10" />
          <span className="display whitespace-nowrap text-xl tracking-[0.02em] sm:text-2xl">Быки булки и угли</span>
        </span>
      ))}
    </div>
  );
}

/** Красная бегущая лента — такая же надпись идёт по столам у входа */
export function Tape({ tilt = -1.5 }: { tilt?: number }) {
  return (
    <div className="relative z-20 overflow-x-clip py-2" aria-hidden="true">
      <div
        className="relative overflow-hidden bg-gradient-to-r from-[#b3221a] via-brick to-[#e2361f] py-4 text-white shadow-[0_20px_50px_-20px_rgba(220,40,20,0.7)] sm:py-5"
        style={{ transform: `rotate(${tilt}deg) scale(1.04)` }}
      >
        <div className="tape-track">
          <Group />
          <Group />
        </div>
      </div>
    </div>
  );
}
