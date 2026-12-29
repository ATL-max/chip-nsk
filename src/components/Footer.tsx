import { contacts } from "../data";
import { BrandLogo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="wrap py-12 lg:py-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <a href="#top" aria-label="В начало страницы" className="self-start">
            <BrandLogo className="w-32" />
          </a>

          <ul className="grid gap-x-12 gap-y-6 text-[0.9375rem] leading-relaxed text-bone sm:grid-cols-2 lg:flex lg:gap-x-16">
            <li>
              <span className="label mb-1.5 block text-ash">Адрес</span>
              <a
                href={contacts.map}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {contacts.address}
              </a>
            </li>
            <li>
              <span className="label mb-1.5 block text-ash">Телефон</span>
              <a href={contacts.phoneHref} className="whitespace-nowrap transition-colors hover:text-accent">
                {contacts.phone}
              </a>
            </li>
            <li>
              <span className="label mb-1.5 block text-ash">Время работы</span>
              {contacts.hours}
            </li>
            <li>
              <span className="label mb-1.5 block text-ash">Соцсети</span>
              <span className="flex gap-5">
                <a
                  href={contacts.vk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  ВКонтакте
                </a>
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[0.8125rem] leading-relaxed text-ash ">
          <p>© {new Date().getFullYear()} Фабрика Бургеров. Бургеры на&nbsp;угольном гриле.</p>
        </div>
      </div>
    </footer>
  );
}
