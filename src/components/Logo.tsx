import { BRAND_RED } from "../data";

/**
 * Логотип как на chip-nsk.ru: красная плашка с белой надписью «CHIP-NSK.RU».
 * Отрисован векторно (CSS + SVG-рамка), поэтому остаётся идеально чётким на любом масштабе.
 */
export function LogoBadge({ className }: { className?: string }) {
  return (
    <span
      className={[
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
        "rounded-[3px] px-2.5 py-1.5",
        "shadow-[0_6px_18px_-6px_rgba(224,31,61,0.85)]",
        className,
      ].join(" ")}
      style={{ backgroundColor: BRAND_RED }}
      aria-hidden="true"
    >
      {/* Блик сверху — как у оригинального изображения */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/22 to-transparent" />
      <span className="relative font-display text-[13.5px] font-bold uppercase leading-none tracking-[0.015em] text-white">
        CHIP-NSK.RU
      </span>
    </span>
  );
}

export function Logo({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="group flex shrink-0 items-center gap-2.5"
      aria-label="Чип-НСК — на главную"
    >
      <LogoBadge className="transition-transform duration-300 group-hover:scale-[1.03]" />
      {!compact && (
        <span className="hidden font-mono text-[9px] font-semibold uppercase leading-tight tracking-[0.2em] text-slate-500 lg:block">
          Чип-тюнинг
          <br />
          Новосибирск
        </span>
      )}
    </a>
  );
}
