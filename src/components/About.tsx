import bullImg from "../assets/img/bull.webp";
import bunsImg from "../assets/img/buns.webp";
import coalsImg from "../assets/img/coals.webp";
import { Eyebrow, delay } from "./ui";

const pillars = [
  {
    title: "Быки",
    text: "Мы верим в\u00A0мясо. Только качественная говядина\u00A0— толстая, сочная котлета, главный герой каждого бургера.",
    image: bullImg,
    alt: "Чёрный бык на чёрном фоне",
  },
  {
    title: "Булки",
    text: "Свежие и\u00A0поджаристые. Держат сок, не\u00A0разваливаются в\u00A0руках и\u00A0не\u00A0спорят со\u00A0вкусом мяса.",
    image: bunsImg,
    alt: "Поджаренные булочки для бургеров",
  },
  {
    title: "Угли",
    text: "Эксклюзивный угольный гриль: живой жар, хрустящая корочка и\u00A0тот самый дымок.",
    image: coalsImg,
    alt: "Раскалённые угли",
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-6" data-reveal>
            <Eyebrow n="01">О нас</Eyebrow>
            <h2 className="display t-lg mt-7">
              Мы верим <span className="fire">в&nbsp;мясо</span>
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5 lg:col-start-8" data-reveal style={delay(120)}>
            <p className="text-xl leading-relaxed text-bone">
              Мы готовим бургеры на&nbsp;эксклюзивном угольном гриле. Только качественное мясо, свежие ингредиенты
              и&nbsp;честный вкус.
            </p>
            <p className="text-[1.0625rem] leading-relaxed text-ash">
              Это не&nbsp;просто фастфуд, а&nbsp;настоящая бургерная с&nbsp;характером. Всё держится на&nbsp;трёх вещах.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:mt-20 lg:gap-x-8">
          {pillars.map((p, i) => (
            <li key={p.title} data-reveal style={delay(i * 120)}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-coal">
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={760}
                    height={950}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/10 to-transparent" />
                  <h3 className="display absolute bottom-5 left-5 text-[2.75rem] lg:bottom-6 lg:left-6 lg:text-[3.5rem]">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-5 max-w-[36ch] text-[1.0625rem] font-medium leading-relaxed text-ash">{p.text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
