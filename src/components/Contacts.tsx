import { useEffect, useState, type FormEvent } from "react";
import { CONTACTS, SERVICE_OPTIONS } from "../data";
import type { ContactRequest } from "../types";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Ticker";
import { PrivacyModal } from "./PrivacyModal";
import { SocialList, SocialRow } from "./Social";
import { cn } from "../utils/cn";
import {
  IconCheck,
  IconCheckCircle,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
  IconRoute,
  IconSend,
} from "./Icons";

type FormState = {
  name: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
};

type FormErrors = Partial<Record<"name" | "phone" | "consent", string>>;
type Status = "idle" | "sending" | "success";

const INITIAL_FORM: FormState = { name: "", phone: "", service: "", message: "", consent: true };

export function formatPhoneInput(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (digits.length > 0 && !digits.startsWith("7")) digits = "7" + digits;
  digits = digits.slice(0, 11);
  const p = digits.slice(1);
  let out = "+7";
  if (p.length >= 1) out += " (" + p.slice(0, 3);
  if (p.length >= 3) out += ") " + p.slice(3, 6);
  if (p.length >= 6) out += "-" + p.slice(6, 8);
  if (p.length >= 8) out += "-" + p.slice(8, 10);
  return out;
}

export function Contacts({ pending }: { pending: ContactRequest | null }) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [privacy, setPrivacy] = useState(false);

  useEffect(() => {
    if (!pending) return;
    setStatus("idle");
    setErrors({});
    setForm((prev) => ({
      ...prev,
      service:
        pending.service && SERVICE_OPTIONS.includes(pending.service) ? pending.service : prev.service,
      message: pending.message ?? prev.message,
    }));
  }, [pending]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "name" || key === "phone" || key === "consent") {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = "Представьтесь, пожалуйста";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length !== 11) next.phone = "Введите номер полностью";
    if (!form.consent) next.consent = "Подтвердите согласие на обработку данных";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;
    setStatus("sending");

    // Сохраняем обращение локально (для демо-версии сайта)
    try {
      const key = "chip-nsk-leads";
      const leads = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
      leads.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(leads));
    } catch {
      /* localStorage недоступен — не блокируем заявку */
    }

    window.setTimeout(() => setStatus("success"), 1150);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus("idle");
  };

  return (
    <section id="contacts" className="section relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-500/40 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-accent-700/14 blur-[140px]" aria-hidden="true" />

      <div className="container-x relative">
        <SectionHeading
          center
          eyebrow="Контакты"
          title={
            <>
              Запишитесь на диагностику <span className="text-gradient">или задайте вопрос</span>
            </>
          }
          description="Позвоните напрямую или оставьте заявку — в рабочее время перезваниваем в течение 15 минут и сразу ориентируем по стоимости."
        />

        <div className="mt-8 grid gap-6 lg:mt-7 lg:grid-cols-12">
          {/* ---------- Info column ---------- */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal className="h-full">
              <div className="card-base flex h-full flex-col p-6 sm:p-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-slate-500">
                  Телефон и мессенджеры
                </p>
                <a
                  href={CONTACTS.phoneHref}
                  className="mt-4 block font-mono text-[clamp(1.55rem,3vw,2.05rem)] font-bold leading-none tracking-tight text-white transition-colors hover:text-accent-300"
                >
                  {CONTACTS.phoneDisplay}
                </a>
                <p className="mt-3 text-[13.5px] text-slate-400">
                  Отвечаем на звонки в часы работы. Для заявок с сайта — приоритетная линия.
                </p>
                <div className="mt-5 flex gap-2.5">
                  <a href={CONTACTS.phoneHref} className="btn btn-primary flex-1 py-3">
                    <IconPhone className="h-[18px] w-[18px]" />
                    Позвонить
                  </a>
                  <SocialRow />
                </div>
                <div className="mt-5 border-t border-white/[0.07] pt-5">
                  <SocialList />
                </div>
              </div>
            </Reveal>

            <Reveal delay={110} className="h-full">
              <div className="card-base h-full p-6 sm:p-6">
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent-500/28 bg-accent-500/12 text-accent-300">
                      <IconMapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-slate-500">Адрес бокса</p>
                      <p className="mt-1.5 text-[15.5px] font-bold leading-snug text-white">{CONTACTS.address}</p>
                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                        <a
                          href={CONTACTS.mapsRoute}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-accent-300 transition-colors hover:text-electric-300"
                        >
                          <IconRoute className="h-4 w-4" />
                          Построить маршрут
                        </a>
                        <a
                          href={CONTACTS.mapsYandex}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-slate-400 transition-colors hover:text-electric-300"
                        >
                          <IconMapPin className="h-4 w-4" />
                          Яндекс.Карты
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent-500/28 bg-accent-500/12 text-accent-300">
                      <IconMail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-slate-500">Почта</p>
                      <a href={CONTACTS.emailHref} className="mt-1.5 block truncate text-[15.5px] font-bold text-white transition-colors hover:text-accent-300">
                        {CONTACTS.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-accent-500/28 bg-accent-500/12 text-accent-300">
                      <IconClock className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-slate-500">Режим работы</p>
                      <ul className="mt-2 space-y-1.5">
                        {CONTACTS.schedule.map((row) => (
                          <li key={row.days} className="flex items-baseline justify-between gap-3 text-[14px]">
                            <span className="min-w-0 font-semibold text-slate-300">{row.days}</span>
                            <span className="hidden h-px flex-1 border-b border-dotted border-white/12 sm:block" />
                            <span
                              className={cn(
                                "shrink-0 whitespace-nowrap font-mono text-[13px] font-bold sm:text-[14px]",
                                row.hours === "выходной" ? "text-slate-500" : "text-white",
                              )}
                            >
                              {row.hours}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* ---------- Form column ---------- */}
          <Reveal delay={160} className="lg:col-span-7">
            <div className="card-base relative h-full overflow-hidden p-6 sm:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent-600/18 blur-[90px]" aria-hidden="true" />

              {status === "success" ? (
                <div className="overlay-in relative flex min-h-[480px] flex-col items-center justify-center text-center">
                  <span className="pop-in grid h-18 w-18 place-items-center rounded-full border border-emerald-400/40 bg-emerald-400/12 text-emerald-400 shadow-[0_0_50px_-8px_rgba(52,211,153,0.6)]">
                    <IconCheckCircle className="h-10 w-10" />
                  </span>
                  <h3 className="mt-7 text-[26px] font-bold tracking-[-0.02em] text-white">Заявка отправлена!</h3>
                  <p className="lead mt-3 max-w-md">
                    Спасибо, <span className="font-bold text-white">{form.name.trim()}</span>! Мы свяжемся с вами по
                    номеру <span className="font-mono font-bold text-electric-300">{form.phone}</span> в ближайшее
                    рабочее время.
                  </p>
                  {form.service && (
                    <span className="mt-5 inline-flex items-center gap-2 rounded-xl border border-accent-500/25 bg-accent-500/[0.08] px-4 py-2.5 text-[13px] font-bold text-accent-200">
                      <IconCheck className="h-4 w-4 text-electric-400" strokeWidth={2.6} />
                      {form.service}
                    </span>
                  )}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a href={CONTACTS.phoneHref} className="btn btn-primary">
                      <IconPhone className="h-[18px] w-[18px]" />
                      Позвонить сейчас
                    </a>
                    <button type="button" onClick={resetForm} className="btn btn-ghost">
                      Отправить ещё одну заявку
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative">
                  <h3 className="text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[25px]">
                    Форма обратной связи
                  </h3>
                  <p className="mt-2 text-[14px] text-slate-400">
                    Заполните поля — инженер перезвонит, ответит на вопросы и подберёт время визита.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Ваше имя <span className="text-accent-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Например, Александр"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className="field"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-2 text-[12.5px] font-semibold text-[#ff7c8c]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="field-label">
                        Телефон <span className="text-accent-400">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={form.phone}
                        onChange={(e) => update("phone", formatPhoneInput(e.target.value))}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                        className="field font-mono"
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" className="mt-2 text-[12.5px] font-semibold text-[#ff7c8c]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="contact-service" className="field-label">
                      Интересующая услуга
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => update("service", e.target.value)}
                      className="field"
                    >
                      <option value="">Выберите услугу или оставьте «Консультация»</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="contact-message" className="field-label">
                      Сообщение / модель автомобиля и задача
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Например: Toyota Prado 150, 2.8D, 2019 — хотим отключить EGR и DPF, сделать Stage 1…"
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className="field resize-y"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => update("consent", e.target.checked)}
                        className="peer sr-only"
                        aria-invalid={Boolean(errors.consent)}
                      />
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-electric-400/60",
                          form.consent
                            ? "border-accent-500 bg-accent-500 shadow-[0_4px_12px_-4px_rgba(224,31,61,0.8)]"
                            : "border-white/22 bg-ink-900/70",
                        )}
                      >
                        <IconCheck
                          className={cn("h-3.5 w-3.5 text-white transition-opacity", form.consent ? "opacity-100" : "opacity-0")}
                          strokeWidth={3.2}
                        />
                      </span>
                      <span className="text-[12.5px] leading-relaxed text-slate-500">
                        Я согласен на обработку персональных данных и ознакомлен с{" "}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setPrivacy(true);
                          }}
                          className="font-bold text-accent-300 underline-offset-2 transition-colors hover:text-electric-300 hover:underline"
                        >
                          политикой конфиденциальности
                        </button>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-2 text-[12.5px] font-semibold text-[#ff7c8c]">{errors.consent}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary mt-7 w-full py-3.5 text-[16px] disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === "sending" ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                        Отправляем заявку…
                      </>
                    ) : (
                      <>
                        <IconSend className="h-5 w-5" />
                        Отправить заявку
                      </>
                    )}
                  </button>
                  <p className="mt-4 text-center text-[12px] text-slate-600">
                    Или звоните: <a href={CONTACTS.phoneHref} className="font-mono font-bold text-slate-400 transition-colors hover:text-electric-300">{CONTACTS.phoneDisplay}</a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* ---------- Map ---------- */}
        <Reveal delay={120} className="mt-6">
          <div className="relative h-[300px] overflow-hidden rounded-[1.5rem] border border-white/10 shadow-card sm:h-[380px]">
            <iframe
              title="Карта проезда: Новосибирск, улица Тайгинская, 13/5 к1 — Чип-НСК"
              src={CONTACTS.osmEmbed}
              className="map-dark absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="glass absolute left-4 top-4 z-10 max-w-[calc(100%-2rem)] rounded-2xl p-5 sm:left-6 sm:top-6 sm:max-w-xs">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-electric-400">Мы на карте</p>
              <p className="mt-2 text-[16px] font-bold leading-snug text-white">{CONTACTS.address}</p>
              <p className="mt-1 text-[12.5px] text-slate-400">Въезд со стороны Тайгинской улицы, парковка у бокса</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a href={CONTACTS.mapsRoute} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  <IconRoute className="h-4 w-4" />
                  Маршрут
                </a>
                <a href={CONTACTS.mapsYandex} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  Яндекс.Карты
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <PrivacyModal open={privacy} onClose={() => setPrivacy(false)} />
    </section>
  );
}
