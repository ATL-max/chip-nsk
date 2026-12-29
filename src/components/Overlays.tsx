import { useEffect, useState } from "react";
import { CONTACTS, SOCIALS } from "../data";
import { cn } from "../utils/cn";
import { IconArrowUp, IconPhone, IconTelegram, IconVk, IconWhatsapp } from "./Icons";

export function MobileCallBar({ onOrder }: { onOrder: () => void }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden" role="region" aria-label="Быстрые действия">
      <div className="border-t border-white/10 bg-ink-950/92 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-18px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <a href={CONTACTS.phoneHref} className="btn btn-ghost h-12 flex-1 gap-2 px-3 text-[14px]">
            <IconPhone className="h-[18px] w-[18px] text-electric-400" />
            Позвонить
          </a>
          <button type="button" onClick={onOrder} className="btn btn-primary h-12 flex-[1.25] px-3 text-[14px]">
            Заказать услугу
          </button>
        </div>
      </div>
    </div>
  );
}

/** Плавающий стек мессенджеров (десктоп): WhatsApp, VK, Telegram */
export function SocialFab() {
  const FAB = [
    { href: SOCIALS[0].href, label: "WhatsApp", color: "#25D366", Icon: IconWhatsapp },
    { href: SOCIALS[1].href, label: "ВКонтакте", color: "#0077FF", Icon: IconVk },
    { href: SOCIALS[2].href, label: "Telegram", color: "#229ED9", Icon: IconTelegram },
  ];

  return (
    <div className="fixed bottom-7 left-6 z-40 hidden flex-col gap-2.5 md:flex">
      {FAB.map(({ href, label, color, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Написать в ${label}`}
          className="group relative grid h-11 w-11 place-items-center rounded-full text-white transition-transform duration-300 hover:scale-110"
          style={{ backgroundColor: color, boxShadow: `0 12px 30px -10px ${color}` }}
        >
          <Icon className="relative h-[22px] w-[22px]" />
          <span className="pointer-events-none absolute left-[54px] -translate-x-2 whitespace-nowrap rounded-lg border border-white/10 bg-ink-900/95 px-3 py-1.5 text-[12px] font-bold text-white opacity-0 shadow-card backdrop-blur transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Вернуться наверх"
      className={cn(
        "fixed bottom-8 right-6 z-40 hidden h-12 w-12 place-items-center rounded-xl border border-accent-500/35 bg-ink-900/92 text-accent-300 shadow-glow backdrop-blur transition-all duration-500 hover:bg-accent-500 hover:text-white md:grid",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-5 opacity-0",
      )}
    >
      <IconArrowUp className="h-5 w-5" />
    </button>
  );
}
