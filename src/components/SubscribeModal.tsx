import { useEffect } from "react";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { CONTACTS } from "../data/site";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SubscribeModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-deep/75 backdrop-blur-md animate-pop-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      onClick={onClose}
    >
      <div
        className="manga-panel relative w-full max-w-md rounded-2xl border-2 border-accent bg-ink p-6 sm:p-7 text-cream"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-panel border border-line2 text-fog hover:text-cream hover:border-accent transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="inline-flex items-center gap-2">
          <span className="rounded-[4px] bg-accent px-2 py-0.5 text-xs font-black tracking-[0.08em] text-deep">
            PREMIUM
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider text-fog">
            Клуб CarHub 54
          </span>
        </div>

        <h2
          id="subscribe-modal-title"
          className="font-display text-cream text-2xl sm:text-[26px] leading-tight mt-4 pr-8"
        >
          Выбери удобный канал
        </h2>

        <p className="text-fog text-sm font-medium mt-2">
          Подпишись там, где сидишь каждый день — свежие разборы и закрытые цены выходят сразу в обоих каналах.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          <a
            href={CONTACTS.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="manga-btn flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-accent text-deep font-black text-base border-2 border-deep"
          >
            <Send className="w-4 h-4 shrink-0" />
            Telegram
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
          <a
            href={CONTACTS.maxUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="manga-btn flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-panel text-cream font-black text-base border-2 border-accent hover:bg-cream hover:text-deep transition"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-accent" />
            MAX
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        <div className="mt-5 pt-4 border-t border-dashed border-line2 text-center">
          <p className="font-display text-accent text-lg leading-snug">
            Скидка для подписчиков — 5%
          </p>
          <p className="text-fog text-xs font-semibold mt-1">
            Выбирай любой канал и покажи подписку при покупке — скидка твоя.
          </p>
        </div>
      </div>
    </div>
  );
}
