import { useState } from "react";
import { CONTACTS, NAV_LINKS, SERVICES } from "../data";
import { Logo } from "./Logo";
import { PrivacyModal } from "./PrivacyModal";
import { SocialRow } from "./Social";
import { IconClock, IconFileText, IconMail, IconMapPin, IconPhone } from "./Icons";

export function Footer() {
  const [privacy, setPrivacy] = useState(false);
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-900/70">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-500/50 to-transparent" aria-hidden="true" />

      <div className="container-x py-14 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-md text-[14px] leading-[1.8] text-slate-400">
              Чип-тюнинг легковых и грузовых автомобилей в Новосибирске. Увеличиваем мощность, снижаем расход
              топлива и отключаем экологические системы с гарантией результата и тест-драйвом две недели.
            </p>
            <a href={CONTACTS.phoneHref} className="group mt-6 inline-flex items-center gap-3.5">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent-500/30 bg-accent-500/15 text-accent-300 transition-all duration-300 group-hover:bg-accent-500 group-hover:text-white group-hover:shadow-blue-soft">
                <IconPhone className="h-5 w-5" />
              </span>
              <span className="font-mono text-[19px] font-bold tracking-tight text-white transition-colors group-hover:text-accent-300">
                {CONTACTS.phoneDisplay}
              </span>
            </a>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Stage 1 / 2", "EGR OFF", "DPF OFF", "AdBlue / SCR OFF", "IMMO OFF"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9.5px] font-bold tracking-[0.16em] text-slate-500 transition-colors hover:border-accent-500/30 hover:text-accent-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="sm:grid sm:grid-cols-2 sm:gap-8 lg:col-span-4">
            <nav aria-label="Разделы сайта">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-slate-500">Разделы</p>
              <ul className="mt-5 space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="group inline-flex items-center gap-2.5 text-[14px] font-semibold text-slate-400 transition-colors hover:text-white"
                    >
                      <span className="h-px w-0 bg-gradient-to-r from-accent-500 to-electric-400 transition-all duration-300 group-hover:w-4" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="mt-8 sm:mt-0" aria-label="Услуги">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-slate-500">Услуги</p>
              <ul className="mt-5 space-y-3">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="group inline-flex items-center gap-2.5 text-[14px] font-semibold text-slate-400 transition-colors hover:text-white"
                    >
                      <span className="h-px w-0 bg-gradient-to-r from-accent-500 to-electric-400 transition-all duration-300 group-hover:w-4" />
                      {service.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#tuning"
                    className="group inline-flex items-center gap-2.5 text-[14px] font-semibold text-slate-400 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-gradient-to-r from-accent-500 to-electric-400 transition-all duration-300 group-hover:w-4" />
                    Отключение экологических систем
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-slate-500">Контакты</p>
            <ul className="mt-5 space-y-4 text-[13.5px] leading-relaxed text-slate-400">
              <li className="flex items-start gap-3">
                <IconMapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-400" />
                <span>{CONTACTS.address}</span>
              </li>
              <li>
                <a href={CONTACTS.emailHref} className="flex items-start gap-3 transition-colors hover:text-white">
                  <IconMail className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-400" />
                  {CONTACTS.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconClock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent-400" />
                <span>
                  Пн–Пт 10:00–20:00
                  <br />
                  Сб 10:00–16:00
                  <br />
                  Вс — выходной
                </span>
              </li>
            </ul>
            <a
              href={CONTACTS.mapsYandex}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm mt-4"
            >
              <IconMapPin className="h-4 w-4 text-electric-400" />
              Открыть на карте
            </a>
            <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Мы в мессенджерах
            </p>
            <SocialRow className="mt-3" />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.07] pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[12.5px] leading-relaxed text-slate-600">
            © {year} «Чип-НСК» · {CONTACTS.requisites}. Все права защищены.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] font-semibold text-slate-600">
            <button type="button" onClick={() => setPrivacy(true)} className="transition-colors hover:text-accent-300">
              Политика конфиденциальности
            </button>
            <span className="inline-flex items-center gap-2">
              <IconFileText className="h-4 w-4" />
              ИНН / ОГРНИП — по запросу
            </span>
          </div>
        </div>
      </div>

      <PrivacyModal open={privacy} onClose={() => setPrivacy(false)} />
    </footer>
  );
}
