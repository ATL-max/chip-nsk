import { burgers, contacts } from "../data";
import { Arrow, Eyebrow, delay } from "./ui";

export function Menu() {
  return (
    <section id="menu" className="section border-t border-line">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end" data-reveal>
          <div>
            <Eyebrow n="02">Меню</Eyebrow>
            <h2 className="display t-xl mt-7">Хиты Фабрики</h2>
          </div>
          <p className="max-w-[26rem] text-[1.0625rem] leading-relaxed text-ash lg:pb-3 lg:text-right">
            Шесть бургеров, за&nbsp;которыми возвращаются чаще всего. Полное меню&nbsp;— в&nbsp;бургерной
            и&nbsp;в&nbsp;нашем{" "}
            <a href={contacts.vk} target="_blank" rel="noopener noreferrer" className="link-line text-bone">
              ВКонтакте
            </a>
            .
          </p>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-20">
          {burgers.map((b, i) => (
            <li key={b.name} data-reveal style={delay((i % 3) * 110)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-graphite ring-1 ring-white/[0.06] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(255,120,20,0.55)] hover:ring-accent/40">
                <div className="relative aspect-[6/5] overflow-hidden bg-coal">
                  <img
                    src={b.image}
                    alt={b.alt}
                    width={840}
                    height={704}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                  />
                  <span className="label absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 !text-[0.75rem] text-bone backdrop-blur-sm">
                    № {String(i + 1).padStart(2, "0")}
                  </span>
                  {b.tag && (
                    <span className="label absolute right-4 top-4 rounded-full bg-gradient-to-r from-[#ffc44d] to-[#ff7a1a] px-3 py-1.5 !text-[0.75rem] !font-extrabold text-[#1b0d02] shadow-lg shadow-orange-600/30">
                      {b.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="display text-[1.5rem] sm:text-[1.7rem]">{b.name}</h3>
                    <p className="display fire whitespace-nowrap text-[1.75rem]">
                      {b.price}&nbsp;<span className="text-[0.8em]">₽</span>
                    </p>
                  </div>
                  <p className="mb-6 mt-3 max-w-[40ch] text-[1rem] font-medium leading-relaxed text-ash">
                    {b.description}
                  </p>
                  <a
                    href="#order"
                    aria-label={`Заказать бургер «${b.name}»`}
                    className="btn btn-ghost mt-auto self-start !min-h-12 !rounded-xl !px-5 !text-[0.875rem] group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
                  >
                    Заказать
                    <Arrow />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
