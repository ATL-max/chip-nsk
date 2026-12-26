import { useEffect, useState } from "react";
import { Menu, X, Phone, Flame, Briefcase } from "lucide-react";
import { cn } from "../utils/cn";
import { PHONE, PHONE_LINK } from "../data/content";

const links = [
  { href: "#theses", label: "Тезисы" },
  { href: "#catalog", label: "Каталог" },
  { href: "#buyout", label: "Выкуп" },
  { href: "#contacts", label: "Контакты" },
];

interface NavbarProps {
  spicy: boolean;
  onToggleSpicy: () => void;
}

export default function Navbar({ spicy, onToggleSpicy }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-line bg-carbon/90 backdrop-blur-md"
          : "border-line/40 bg-carbon/60 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <a href="#top" className="group flex items-center gap-2.5">
            <span
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-sm font-display text-[10px] font-black transition-all group-hover:rotate-6",
                spicy ? "bg-hot text-carbon" : "bg-line text-bone"
              )}
            >
              {spicy ? "18+" : "54"}
            </span>
            <span className="font-display text-base font-extrabold uppercase tracking-wide text-bone">
              CarHub<span className="text-hot">54</span>
            </span>
          </a>
          <span className="hidden items-center gap-1.5 border border-line/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-fog xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-hot animate-pulse-dot" />
            бокс 1113а · открыто
          </span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-medium uppercase tracking-wider text-fog transition-colors hover:text-hot"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSpicy}
            title={
              spicy
                ? "Включить строгий режим для работы"
                : "Вернуть режим 18+ без цензуры"
            }
            className={cn(
              "inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all",
              spicy
                ? "border-hot/60 bg-hot/15 text-hot hover:bg-hot hover:text-carbon"
                : "border-line bg-smoke text-fog hover:border-hot hover:text-hot"
            )}
          >
            {spicy ? (
              <>
                <Flame className="h-3 w-3" />
                <span className="hidden sm:inline">18+ Горячо</span>
                <span className="sm:hidden">18+</span>
              </>
            ) : (
              <>
                <Briefcase className="h-3 w-3" />
                <span className="hidden sm:inline">При начальнике</span>
                <span className="sm:hidden">SFW</span>
              </>
            )}
          </button>

          <a
            href={PHONE_LINK}
            className="hidden items-center gap-1.5 border border-line bg-smoke/70 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-bone transition-colors hover:border-hot hover:text-hot lg:inline-flex"
          >
            <Phone className="h-3 w-3 text-hot" />
            {PHONE}
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-8 w-8 items-center justify-center border border-line text-bone transition-colors hover:border-hot hover:text-hot md:hidden"
            aria-label="Меню"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-carbon/95 backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/50 py-2.5 font-display text-xs font-semibold uppercase tracking-wide text-bone last:border-0 hover:text-hot"
              >
                {l.label}
              </a>
            ))}
            <a
              href={PHONE_LINK}
              className="my-2 inline-flex items-center justify-center gap-2 bg-hot px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-carbon"
            >
              <Phone className="h-3.5 w-3.5" />
              {PHONE}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
