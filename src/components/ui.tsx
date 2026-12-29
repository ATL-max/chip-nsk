import type { CSSProperties, ReactNode } from "react";
import type { OpenStatus } from "../hooks";
import { cn } from "../utils/cn";
import { BrandLogo } from "./Logo";

/** Задержка появления для data-reveal */
export function delay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      className={cn("arrow h-3 w-5 shrink-0", className)}
      viewBox="0 0 20 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M0 6h18M13 1l5 5-5 5" />
    </svg>
  );
}

/** Маленькая подпись секции: номер + линия + название */
export function Eyebrow({ n, children, className }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-3 text-ash", className)}>
      {n && (
        <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-accent px-2 text-[0.75rem] font-extrabold tracking-normal text-ink">
          {n}
        </span>
      )}
      <span className="text-bone">{children}</span>
      <span className="h-0.5 w-10 rounded-full bg-gradient-to-r from-accent to-transparent" aria-hidden="true" />
    </p>
  );
}

/** Логотип в шапке — тот же фирменный знак, что и везде */
export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn("block shrink-0 transition-transform duration-300 hover:rotate-[-6deg] hover:scale-105", className)}
      aria-label="Фабрика Бургеров — в начало страницы"
    >
      <BrandLogo className="h-[3.75rem] w-[3.75rem] lg:h-[4.25rem] lg:w-[4.25rem]" />
    </a>
  );
}

/** Индикатор «открыто / закрыто» по новосибирскому времени */
export function StatusBadge({ status, className }: { status: OpenStatus; className?: string }) {
  if (!status) return null;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          status.open ? "dot-live bg-accent" : "border border-ash bg-transparent",
        )}
      />
      <span>{status.text}</span>
    </span>
  );
}
