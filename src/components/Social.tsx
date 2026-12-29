import { SOCIALS, type Social } from "../data";
import { IconTelegram, IconVk, IconWhatsapp } from "./Icons";
import { cn } from "../utils/cn";

function SocialIcon({ id, className }: { id: Social["id"]; className?: string }) {
  if (id === "whatsapp") return <IconWhatsapp className={className} />;
  if (id === "vk") return <IconVk className={className} />;
  return <IconTelegram className={className} />;
}

const HOVER: Record<Social["id"], string> = {
  whatsapp: "hover:border-[#25D366]/70 hover:bg-[#25D366]/15 hover:text-[#3ddb7c]",
  vk: "hover:border-[#0077FF]/70 hover:bg-[#0077FF]/15 hover:text-[#4a9bff]",
  telegram: "hover:border-[#229ED9]/70 hover:bg-[#229ED9]/15 hover:text-[#4db6ec]",
};

/** Компактный ряд круглых иконок-ссылок на мессенджеры и соцсети */
export function SocialRow({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const icon = size === "sm" ? "h-[17px] w-[17px]" : "h-5 w-5";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {SOCIALS.map((s) => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${s.label} — Чип-НСК`}
          title={s.label}
          className={cn(
            "grid shrink-0 place-items-center rounded-xl border border-white/[0.11] bg-white/[0.04] text-slate-300",
            "transition-all duration-300 hover:-translate-y-0.5 active:scale-95",
            box,
            HOVER[s.id],
          )}
        >
          <SocialIcon id={s.id} className={icon} />
        </a>
      ))}
    </div>
  );
}

/** Расширенный блок: иконка + подпись (для карточки контактов) */
export function SocialList() {
  return (
    <div className="grid gap-2.5 sm:grid-cols-3">
      {SOCIALS.map((s) => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group flex items-center gap-2.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3 py-2.5",
            "transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]",
          )}
        >
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white transition-transform duration-300 group-hover:scale-105"
            style={{ backgroundColor: s.color }}
          >
            <SocialIcon id={s.id} className="h-[18px] w-[18px]" />
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-bold leading-tight text-white">{s.label}</span>
            <span className="block text-[10.5px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              Написать
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
