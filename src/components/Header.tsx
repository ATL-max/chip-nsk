import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { CONTACTS, NAV_LINKS } from "../data";
import { Logo } from "./Logo";
import { SocialRow } from "./Social";
import { IconArrowRight, IconClose, IconClock, IconMapPin, IconMenu, IconPhone } from "./Icons";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

const HEADER_CONTAINER = "mx-auto flex w-full max-w-[88rem] px-5 sm:px-8";

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function PhonePill({ className }: { className?: string }) {
  return (
    <a
      href={CONTACTS.phoneHref}
      className={cn(
        "group items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pl-3 pr-4 transition-all duration-300 hover:border-accent-500/45 hover:bg-accent-500/10",
        className,
      )}
    >
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-500/15 text-accent-300 transition-colors group-hover:bg-accent-500 group-hover:text-white">
        <IconPhone className="h-4 w-4" />
      </span>
      <span className="font-mono text-[13.5px] font-bold tracking-wide text-white">
        {CONTACTS.phoneDisplay}
      </span>
    </a>
  );
}

export function Header({ onOrder }: { onOrder: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const goOrder = () => {
    setOpen(false);
    onOrder();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility top bar */}
      <div
        className={cn(
          "hidden overflow-hidden border-b border-white/[0.06] bg-ink-950/80 transition-all duration-500 lg:block",
          scrolled ? "max-h-0 border-b-0 opacity-0" : "max-h-12 opacity-100",
        )}
      >
        <div className={cn(HEADER_CONTAINER, "h-10 items-center justify-between text-[12.5px] text-slate-400")}>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <IconMapPin className="h-3.5 w-3.5 text-accent-400" />
              {CONTACTS.address}
            </span>
            <span className="inline-flex items-center gap-2">
              <IconClock className="h-3.5 w-3.5 text-accent-400" />
              Пн–Пт 10:00–20:00 · Сб 10:00–16:00
            </span>
          </div>
          <div className="flex items-center gap-4">
            <SocialRow size="sm" className="hidden 2xl:flex" />
            <a
              href={CONTACTS.phoneHref}
              className="inline-flex items-center gap-2 font-mono font-semibold tracking-wide text-slate-200 transition-colors hover:text-electric-400"
            >
              <IconPhone className="h-3.5 w-3.5 text-accent-400" />
              {CONTACTS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.07] bg-ink-950/85 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent backdrop-blur-[2px]",
        )}
      >
        <div className={cn(HEADER_CONTAINER, "h-[60px] items-center justify-between gap-2.5 lg:h-[66px]")}>
          <Logo onClick={() => setOpen(false)} />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Основная навигация">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={cn(
                  "relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-300 2xl:px-3",
                  active === link.id ? "text-white" : "text-slate-400 hover:text-white",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-accent-500 to-electric-400 transition-all duration-300 2xl:inset-x-3",
                    active === link.id ? "scale-x-100 opacity-100" : "scale-x-50 opacity-0",
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Телефон: планшет и нижняя граница десктопа (рядом с бургером) */}
            <PhonePill className="hidden md:inline-flex xl:hidden" />
            {/* Телефон-иконка: плотный десктоп xl–2xl */}
            <a
              href={CONTACTS.phoneHref}
              aria-label={`Позвонить ${CONTACTS.phoneDisplay}`}
              className="hidden h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-accent-300 transition-all duration-300 hover:border-accent-500/45 hover:bg-accent-500/10 hover:text-white xl:grid 2xl:hidden"
            >
              <IconPhone className="h-5 w-5" />
            </a>
            {/* Полный телефон: широкий десктоп 2xl+ */}
            <PhonePill className="hidden 2xl:inline-flex" />

            {/* CTA — виден с ≥640px, на мобильном его заменяет нижняя панель */}
            <div className="hidden sm:block">
              <button type="button" onClick={goOrder} className="btn btn-primary btn-sm">
                Заказать услугу
                <IconArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Mobile burger */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={open}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-accent-500/50 hover:text-accent-300 xl:hidden"
            >
              <IconMenu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile fullscreen menu */}
      {open && (
        <div className="overlay-in fixed inset-0 z-[60] flex flex-col bg-ink-950/[0.985] backdrop-blur-2xl xl:hidden">
          <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-60 mask-fade-y" />
          <div className="pointer-events-none absolute -top-32 right-[-10%] h-80 w-80 rounded-full bg-accent-600/25 blur-[110px]" />
          <div className="pointer-events-none absolute bottom-[-15%] left-[-10%] h-80 w-80 rounded-full bg-electric-500/10 blur-[110px]" />

          <div className={cn(HEADER_CONTAINER, "relative h-[60px] items-center justify-between")}>
            <Logo compact onClick={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-accent-500/50 hover:text-accent-300"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>

          <nav
            className={cn(HEADER_CONTAINER, "relative mt-4 flex flex-1 flex-col overflow-y-auto pb-6")}
            aria-label="Мобильная навигация"
          >
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="menu-item-in group flex items-center justify-between border-b border-white/[0.06] py-3.5"
                style={{ animationDelay: `${70 + i * 55}ms` }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] font-semibold text-accent-500">0{i + 1}</span>
                  <span className="font-display text-[27px] font-semibold uppercase leading-none tracking-[0.01em] text-white transition-colors group-hover:text-accent-300">
                    {link.label}
                  </span>
                </span>
                <IconArrowRight className="h-5 w-5 text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-400" />
              </a>
            ))}

            <div className="menu-item-in mt-7 space-y-4" style={{ animationDelay: "480ms" }}>
              <a href={CONTACTS.phoneHref} className="btn btn-primary w-full py-3.5 text-base">
                <IconPhone className="h-5 w-5" />
                {CONTACTS.phoneDisplay}
              </a>
              <button type="button" onClick={goOrder} className="btn btn-ghost w-full py-3.5 text-base">
                Заказать услугу
                <IconArrowRight className="h-5 w-5" />
              </button>
              <div className="grid gap-2.5 pt-1 text-sm text-slate-400">
                <p className="flex items-start gap-2.5">
                  <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                  {CONTACTS.address}
                </p>
                <p className="flex items-start gap-2.5">
                  <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                  Пн–Пт 10:00–20:00, Сб 10:00–16:00, Вс — выходной
                </p>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Мы в мессенджерах
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <SocialRow />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
