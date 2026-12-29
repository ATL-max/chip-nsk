import { useEffect, useState } from "react";
import { contacts, nav } from "../data";
import { useOpenStatus, useScrolled } from "../hooks";
import { cn } from "../utils/cn";
import { Arrow, Logo, StatusBadge } from "./ui";

export function Header() {
  const scrolled = useScrolled();
  const status = useOpenStatus();
  const [open, setOpen] = useState(false);

  // Блокируем прокрутку под открытым меню, закрываем по Esc и при переходе на десктоп
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500",
          open
            ? "border-line bg-ink"
            : scrolled
              ? "border-line bg-ink/85 backdrop-blur-md"
              : "border-transparent bg-transparent",
        )}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5rem]">
          <Logo />

          <nav aria-label="Основная навигация" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="py-3 text-[0.9375rem] font-semibold text-bone/70 transition-colors duration-300 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-6">
            <a
              href={contacts.phoneHref}
              className="hidden text-[0.9375rem] font-bold text-bone transition-colors hover:text-accent xl:block"
            >
              {contacts.phone}
            </a>
            <a
              href="#order"
              className="btn btn-primary hidden !min-h-12 !rounded-xl !px-6 !text-[0.875rem] sm:inline-flex"
            >
              Заказать
            </a>
            <button
              type="button"
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-6 bg-bone transition-transform duration-300",
                    open && "translate-y-[5.25px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] w-6 bg-bone transition-transform duration-300",
                    open && "-translate-y-[5.25px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню — вне <header>: backdrop-filter шапки иначе ломает position: fixed */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto overscroll-contain bg-ink transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-10 pb-8 pt-8">
          <nav aria-label="Мобильная навигация">
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 transition-colors active:text-accent"
                  >
                    <span className="display text-[2rem]">{item.label}</span>
                    <span className="label text-accent">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5">
            <div className="space-y-1.5 text-[15px] text-ash">
              <p>{contacts.address}</p>
              <p>{contacts.hours}</p>
              <StatusBadge status={status} className="text-[0.9375rem] font-semibold text-bone" />
            </div>
            <a href={contacts.phoneHref} onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Позвонить и заказать
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
