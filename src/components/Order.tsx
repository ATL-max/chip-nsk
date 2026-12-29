import coalsImg from "../assets/img/coals.webp";
import { contacts } from "../data";
import { useOpenStatus } from "../hooks";
import { Facade } from "./Facade";
import { Arrow, Eyebrow, StatusBadge, delay } from "./ui";

export function Order() {
  const status = useOpenStatus();

  return (
    <section id="order" className="relative isolate overflow-hidden bg-ink">
      {/* Фон: тлеющие угли */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <img
          src={coalsImg}
          alt=""
          width={760}
          height={950}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/35 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/25 to-transparent" />
      </div>

      <div className="wrap section">
        <Facade />

        <div className="mt-20 lg:mt-28" data-reveal>
          <Eyebrow n="05">Заказать</Eyebrow>
          <h2 className="display t-xl mt-7 max-w-[11em]">
            Твой бургер уже <span className="fire">на&nbsp;углях</span>
          </h2>
        </div>

        <div data-reveal style={delay(120)}>
          <p className="mt-8 max-w-[30rem] text-xl font-semibold leading-relaxed text-bone">
            Позвони&nbsp;— приготовим к&nbsp;твоему приходу. Или просто заходи: гриль горит каждый день.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={contacts.phoneHref} className="btn btn-primary !min-h-[4.25rem] !px-10 !text-[0.9375rem]">
              Заказать сейчас
              <Arrow />
            </a>
            <a href={contacts.map} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-[4.25rem]">
              Как добраться
            </a>
          </div>
        </div>

        <dl
          className="mt-20 grid border-t border-line-strong sm:grid-cols-2 lg:mt-28 lg:grid-cols-4"
          data-reveal
          style={delay(200)}
        >
          <div className="border-b border-line-strong py-7 sm:pr-8 lg:border-b-0">
            <dt className="label text-ash">Адрес</dt>
            <dd className="mt-3 text-xl leading-snug">
              <a
                href={contacts.map}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {contacts.city},<br />
                {contacts.street}
              </a>
            </dd>
          </div>
          <div className="border-b border-line-strong py-7 sm:pr-8 lg:border-b-0">
            <dt className="label text-ash">Телефон</dt>
            <dd className="mt-3 text-xl leading-snug">
              <a href={contacts.phoneHref} className="whitespace-nowrap transition-colors hover:text-accent">
                {contacts.phone}
              </a>
              <span className="mt-1 block text-[0.9375rem] text-ash">Заказ и&nbsp;предзаказ</span>
            </dd>
          </div>
          <div className="border-b border-line-strong py-7 sm:border-b-0 sm:pr-8">
            <dt className="label text-ash">Время работы</dt>
            <dd className="mt-3 text-xl leading-snug">
              {contacts.hours}
              <StatusBadge status={status} className="mt-1 flex text-[0.9375rem] text-ash" />
            </dd>
          </div>
          <div className="py-7">
            <dt className="label text-ash">Соцсети</dt>
            <dd className="mt-3 flex flex-col items-start gap-1.5 text-xl leading-snug">
              <a href={contacts.vk} target="_blank" rel="noopener noreferrer" className="link-line">
                ВКонтакте
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
