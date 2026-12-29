import { useEffect } from "react";
import { CONTACTS } from "../data";
import { IconClose, IconShieldCheck } from "./Icons";

export function PrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-title"
    >
      <div className="overlay-in absolute inset-0 bg-ink-950/82 backdrop-blur-sm" onClick={onClose} />
      <div className="modal-in relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] border border-white/10 bg-ink-850 p-6 shadow-glow sm:rounded-[1.75rem] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition-colors hover:border-accent-500/50 hover:text-white"
        >
          <IconClose className="h-5 w-5" />
        </button>

        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-500/30 bg-accent-500/15 text-accent-300">
          <IconShieldCheck className="h-7 w-7" />
        </span>
        <h2 id="privacy-title" className="mt-6 pr-10 text-[22px] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[26px]">
          Политика обработки персональных данных
        </h2>

        <div className="mt-6 space-y-4 text-[14px] leading-[1.75] text-slate-400">
          <p>
            Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта
            «Чип-НСК» (далее — Оператор), индивидуального предпринимателя Яркова Е.А.
          </p>
          <p>
            <span className="font-bold text-slate-200">1. Какие данные мы получаем.</span> Имя, номер телефона,
            выбранная услуга и текст сообщения, которые вы добровольно указываете в формах обратной связи.
          </p>
          <p>
            <span className="font-bold text-slate-200">2. Цель обработки.</span> Данные используются исключительно
            для связи с вами, консультации, предварительной записи на диагностику и выполнения работ по чип-тюнингу
            и ремонту электроники автомобиля.
          </p>
          <p>
            <span className="font-bold text-slate-200">3. Хранение и защита.</span> Данные не передаются третьим
            лицам, за исключением случаев, предусмотренных законодательством РФ. Мы применяем организационные и
            технические меры для защиты информации.
          </p>
          <p>
            <span className="font-bold text-slate-200">4. Срок обработки.</span> Персональные данные хранятся до
            достижения целей обращения либо до отзыва согласия. Отозвать согласие можно, направив запрос на
            электронную почту {CONTACTS.email}.
          </p>
          <p>
            <span className="font-bold text-slate-200">5. Контакты Оператора.</span> {CONTACTS.requisites};
            {CONTACTS.address}; телефон {CONTACTS.phoneDisplay}.
          </p>
        </div>

        <button type="button" onClick={onClose} className="btn btn-primary mt-8 w-full sm:w-auto">
          Понятно и согласен
        </button>
      </div>
    </div>
  );
}
