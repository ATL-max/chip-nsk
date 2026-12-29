import { contacts } from "../data";
import { BrandLogo, Bull } from "./Logo";
import { delay } from "./ui";

// Настоящее фото входа подхватится само, если положить файл src/assets/img/facade.jpg (png, webp)
const photos = import.meta.glob<string>("../assets/img/facade.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const facadePhoto = Object.values(photos)[0];

/** Как выглядит наш вход: фото или нарисованная по нему вывеска */
export function Facade() {
  return (
    <figure data-reveal style={delay(80)}>
      {facadePhoto ? (
        <img
          src={facadePhoto}
          alt="Вход в Фабрику Бургеров на улице Гоголя: вывеска «Бургеры на углях» с логотипом"
          loading="lazy"
          className="block w-full"
        />
      ) : (
        <div
          className="overflow-hidden rounded-3xl"
          role="img"
          aria-label="Вывеска «Бургеры на углях» с логотипом Фабрики Бургеров"
        >
          <div className="facade-panels flex flex-col items-center justify-center gap-5 px-4 py-12 md:flex-row md:gap-8 lg:py-20">
            <span className="display sign-letters text-[clamp(1.9rem,4.6vw,4.25rem)]">Бургеры</span>
            <BrandLogo className="w-40 md:w-[clamp(9rem,17vw,15rem)]" />
            <span className="display sign-letters whitespace-nowrap text-[clamp(1.9rem,4.6vw,4.25rem)]">на углях</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-t-4 border-ink bg-[#3b2c25] px-4 py-6 sm:px-8">
            <Bull className="h-8 w-14 justify-self-center text-accent sm:h-12 sm:w-20" />
            <span className="display bulbs border-4 border-ink bg-ink/80 px-4 py-2 text-2xl tracking-[0.25em] sm:px-8 sm:text-4xl">
              Craft
            </span>
            <span className="label justify-self-center text-center text-accent">
              Est.
              <br className="sm:hidden" /> 2016
            </span>
          </div>
        </div>
      )}
      <figcaption className="label mt-4 flex flex-wrap justify-between gap-3 text-ash">
        <span>Ищи шестерню с быком</span>
        <span>{contacts.street}</span>
      </figcaption>
    </figure>
  );
}
